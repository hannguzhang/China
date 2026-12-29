#!/usr/bin/env python3
"""Kiểm kê và kiểm tra ghi âm của mọi thẻ từ vựng, đối chiếu file thật (macOS: giải mã bằng afconvert).

Chạy: python3 tools/kiem-tra-ghi-am.py          kiểm tra, thoát mã 1 nếu có lỗi
      python3 tools/kiem-tra-ghi-am.py --ghi    ghi thêm js/data-am.js, audio/tu/KIEM-KE.csv, audio/tu/CAN-NGHE.md, tools/nghe-duyet.json
Kiểm tra: file tồn tại, đúng định dạng, không rỗng, giải mã được, thời lượng, âm lượng, vỡ tiếng, sát mép (có thể bị cắt), nền ồn, file thừa, tên ứng đúng từ.
KHÔNG kết luận thanh điệu đúng hay sai: các cờ chỉ để chọn từ cần người nghe. Kết quả nghe ghi ở audio/tu/duyet.json ({"từ": "dat" hoặc "sai"}).
"""
import csv, hashlib, json, math, multiprocessing, re, sys, tempfile, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import importlib; T = importlib.import_module('them-ghi-am')
R = pathlib.Path(__file__).resolve().parent.parent; A = R / 'audio/tu'; GHI = '--ghi' in sys.argv
units = re.findall(r'\["([^"]*)","[^"]*",`(.*?)`,`(.*?)`\]', (R / 'js/data-hsk1.js').read_text(encoding='utf8'), re.S)
W = [(u, *[c.strip() for c in l.split('|')[:3]]) for u, (_, w, _) in enumerate(units, 1) for l in w.strip().splitlines()]
# thẻ HSK 2 (js/data-hsk2.js, bài 23–32) đứng sau thẻ HSK 1
if (R / 'js/data-hsk2.js').exists():
    W += [(u, *[c.strip() for c in l.split('|')[:3]]) for u, (w, _) in enumerate(re.findall(r'\["[^"]*","[^"]*",`(.*?)`,`(.*?)`(?:,"[^"]*")?\]', (R / 'js/data-hsk2.js').read_text(encoding='utf8'), re.S), 23) for l in w.strip().splitlines()]
# thẻ HSK 3 (js/data-hsk3.js, bài 33–50) đứng sau thẻ HSK 2
if (R / 'js/data-hsk3.js').exists():
    W += [(u, *[c.strip() for c in l.split('|')[:3]]) for u, (w, _) in enumerate(re.findall(r'\["[^"]*","[^"]*",`(.*?)`,`(.*?)`(?:,"[^"]*")?\]', (R / 'js/data-hsk3.js').read_text(encoding='utf8'), re.S), 33) for l in w.strip().splitlines()]
# thẻ HSK 4 (js/data-hsk4.js, bài 51–90) đứng sau thẻ HSK 3
if (R / 'js/data-hsk4.js').exists():
    W += [(u, *[c.strip() for c in l.split('|')[:3]]) for u, (w, _) in enumerate(re.findall(r'\["[^"]*","[^"]*",`(.*?)`,`(.*?)`(?:,"[^"]*")?\]', (R / 'js/data-hsk4.js').read_text(encoding='utf8'), re.S), 51) for l in w.strip().splitlines()]
# thẻ HSK 5 (js/data-hsk5.js, bài 91 trở đi) đứng sau thẻ HSK 4
if (R / 'js/data-hsk5.js').exists():
    W += [(u, *[c.strip() for c in l.split('|')[:3]]) for u, (w, _) in enumerate(re.findall(r'\["[^"]*","[^"]*",`(.*?)`,`(.*?)`(?:,"[^"]*")?\]', (R / 'js/data-hsk5.js').read_text(encoding='utf8'), re.S), 91) for l in w.strip().splitlines()]
# thẻ HSK 6 (js/data-hsk6.js, bài 151 trở đi) đứng sau thẻ HSK 5
if (R / 'js/data-hsk6.js').exists():
    W += [(u, *[c.strip() for c in l.split('|')[:3]]) for u, (w, _) in enumerate(re.findall(r'\["[^"]*","[^"]*",`(.*?)`,`(.*?)`(?:,"[^"]*")?\]', (R / 'js/data-hsk6.js').read_text(encoding='utf8'), re.S), 151) for l in w.strip().splitlines()]
load = lambda f: json.load(open(f, encoding='utf8')) if f.exists() else {}
SRC, DUYET, CO = load(A / 'nguon.json'), load(A / 'duyet.json'), load(A / 'co.json')
TONE = {c: (b, i + 1) for b, s in {'a': 'āáǎà', 'e': 'ēéěè', 'i': 'īíǐì', 'o': 'ōóǒò', 'u': 'ūúǔù', 'v': 'ǖǘǚǜ'}.items() for i, c in enumerate(s)}
tone = lambda p: next((TONE[c][1] for c in p if c in TONE), 5)
num = lambda p: ''.join(TONE[c][0] if c in TONE else 'v' if c == 'ü' else c for c in p) + str(tone(p))
err, rows, files = [], [], {f.name: f for f in A.iterdir() if f.suffix in ('.mp3', '.m4a')}
used, kinds = set(), {}

def measure(f):
    if f.stat().st_size < 1500: return None, ['rỗng hoặc quá nhỏ']
    h = f.read_bytes()[:12]
    if (f.suffix == '.mp3' and not (h[:3] == b'ID3' or h[0] == 0xFF and h[1] & 0xE0 == 0xE0)) or (f.suffix == '.m4a' and h[4:8] != b'ftyp'): return None, ['sai định dạng']
    try: x = T.pcm(f); a, b, pk, noise = T.bounds(x)
    except Exception as e: return None, ['không giải mã được']
    d, v = (b - a) / T.SR, 20 * math.log10(T.vrms(x)); bad, warn = [], []
    if not .1 <= d <= 2: bad.append(f'thời lượng {d:.2f}s')
    if pk < .15: bad.append('quá nhỏ')
    if sum(abs(y) > .995 for y in x) > 30: bad.append('vỡ tiếng')
    if a / T.SR < .01: warn.append('sát mép đầu')
    if (len(x) - b) / T.SR < .01: warn.append('sát mép cuối')
    if 20 * math.log10(max(noise, 1e-6) / pk) > -32: warn.append('nền ồn')
    return (d, v, warn), bad

# đo trước mọi file cùng lúc cho nhanh (kết quả như đo lần lượt)
# File có nội dung không đổi thì dùng lại kết quả đo lần trước (khóa: nội dung file + mã của hai công cụ đo, lưu ở thư mục tạm). Đo lại hết: --do-lai
_do = [files[n] for n in sorted(files)]
_ma = hashlib.sha256(b''.join((R / 'tools' / t).read_bytes() for t in ('kiem-tra-ghi-am.py', 'them-ghi-am.py'))).hexdigest()
_nho = pathlib.Path(tempfile.gettempdir()) / 'hanngu-do-ghi-am.json'
try: _cu = {} if '--do-lai' in sys.argv else json.loads(_nho.read_text(encoding='utf8'))
except (OSError, ValueError): _cu = {}
_khoa = {f: hashlib.sha256((_ma + f.suffix).encode() + f.read_bytes()).hexdigest() for f in _do}
_moi = [f for f in _do if _khoa[f] not in _cu]
if _moi: _cu.update(zip((_khoa[f] for f in _moi), multiprocessing.get_context('fork').Pool(6).map(measure, _moi, 8)))
DO = {f: _cu[_khoa[f]] for f in _do}
_nho.write_text(json.dumps({_khoa[f]: DO[f] for f in _do}), encoding='utf8')

for u, h, p, vi in W:
    syl = p.split(); cand = [T.code(h) + e for e in ('.mp3', '.m4a') if T.code(h) + e in files]
    if len(cand) > 1: err.append(h + ': có hai file')
    r = dict(bai=u, tu=h, pinyin=p, nghia=vi, file='', trang_thai='TTS', nguoi_doc='giọng máy của thiết bị', giay_phep='', nguon='', dai='', am_luong='', ghi_chu='', duyet='', muc='')
    if cand:
        f = files[cand[0]]; used.add(cand[0]); kinds[h] = f.suffix[1:]; s = SRC.get(h, {'nguoi_doc': 'Yue Tan', 'giay_phep': 'CC BY-SA 3.0 US', 'nguon': f'https://github.com/hugolpz/audio-cmn/blob/master/64k/hsk/cmn-{h}.mp3'})
        m, bad = DO[f]; r.update(file='audio/tu/' + cand[0], trang_thai='Human (cả từ)', nguoi_doc=s['nguoi_doc'], giay_phep=s['giay_phep'], nguon=s['nguon'])
        if bad: r['trang_thai'] = 'Invalid'; err.append(f'{h}: ' + ', '.join(bad)); r['ghi_chu'] = ', '.join(bad)
        else: r.update(dai=f'{m[0]:.2f}', am_luong=f'{m[1]:.1f}')
        why = (m[2] if m else []) + ([CO[h]] if h in CO else [])
        t = [tone(x) for x in syl]
        if h in SRC: why.append('file mới, người đọc khác')
        if '不' in h and len(syl) > 1 or '一' in h and len(syl) > 1: why.append('biến điệu 不 / 一')
        if any(a == b == 3 for a, b in zip(t, t[1:])): why.append('hai thanh 3 liền nhau')
        if 5 in t: why.append('có thanh nhẹ')
        if '儿' in h and len(h) > 1 and not h.startswith('儿'): why.append('âm cuốn lưỡi')
        r['ghi_chu'] = '; '.join(why); r['duyet'] = {'dat': 'đạt', 'sai': 'SAI'}.get(DUYET.get(h), 'chưa nghe')
        r['muc'] = 1 if h in SRC or h in CO or (m and m[2]) else 2 if why else 3
        if DUYET.get(h) == 'sai': err.append(h + ': đã nghe là SAI nhưng vẫn đang dùng')
    elif len(syl) == 1 and tone(p) < 5 and (R / 'audio/pinyin' / (num(p) + '.mp3')).exists():
        r.update(file=f'audio/pinyin/{num(p)}.mp3', trang_thai='Human (âm tiết)', nguoi_doc='Chen Wang', giay_phep='CC BY-SA', nguon='https://github.com/hugolpz/audio-cmn (64k/syllabs)', ghi_chu='từ một âm tiết, dùng ghi âm âm tiết', duyet=DUYET.get(h, 'chưa nghe'), muc=2)
        m, bad = measure(R / r['file']);
        if bad: err.append(f'{h}: âm tiết ' + ', '.join(bad))
        else: r.update(dai=f'{m[0]:.2f}', am_luong=f'{m[1]:.1f}')
    rows.append(r)
for n in set(files) - used: err.append(n + ': file thừa, không ứng với từ nào')
for h in SRC:
    if h not in kinds: err.append(h + ': có trong nguon.json nhưng không có file')
js = '/* Từ có ghi âm người thật trong audio/tu/. Tạo bằng tools/kiem-tra-ghi-am.py --ghi, không sửa tay. MP3 trừ các từ trong WORD_AUDIO_M4A. */\n'
L = [h for _, h, *_ in W if h in kinds]
js += 'window.WORD_AUDIO=`\n' + '\n'.join(' '.join(L[k:k + 25]) for k in range(0, len(L), 25)) + '\n`;\nwindow.WORD_AUDIO_M4A=`' + ' '.join(h for h in L if kinds[h] == 'm4a') + '`;\n'
if GHI:
    (R / 'js/data-am.js').write_text(js, encoding='utf8')
    with open(A / 'KIEM-KE.csv', 'w', encoding='utf-8-sig', newline='') as o: w = csv.DictWriter(o, rows[0].keys()); w.writeheader(); w.writerows(rows)
    todo = sorted((r for r in rows if r['file'] and r['duyet'] == 'chưa nghe'), key=lambda r: r['muc'])
    (R / 'tools/nghe-duyet.json').write_text(json.dumps([{k: r[k] for k in ('bai', 'tu', 'pinyin', 'nghia', 'file', 'nguoi_doc', 'ghi_chu', 'muc')} for r in todo], ensure_ascii=False, indent=0) + '\n', encoding='utf8')
    md = '# Ghi âm cần người nghe kiểm tra\n\nMức 1: file mới, hoặc có dấu hiệu cần xem. Mức 2: biến điệu, thanh nhẹ, âm cuốn lưỡi, âm tiết dùng cho từ. Mức 3: còn lại. Nghe bằng trang `tools/nghe-duyet.html`.\n'
    for k in (1, 2, 3):
        x = [r for r in todo if r['muc'] == k]; md += f'\n## Mức {k} ({len(x)})\n\n' + '\n'.join(f"- {r['tu']} {r['pinyin']} ({r['nguoi_doc']}){': ' + r['ghi_chu'] if r['ghi_chu'] else ''}" for r in x) + '\n'
    (A / 'CAN-NGHE.md').write_text(md, encoding='utf8')
elif (R / 'js/data-am.js').read_text(encoding='utf8') != js: err.append('js/data-am.js không khớp file thật, chạy lại với --ghi')
c = lambda s: sum(r['trang_thai'] == s for r in rows)
print(f"{len(rows)} từ: {c('Human (cả từ)')} ghi âm cả từ, {c('Human (âm tiết)')} ghi âm âm tiết, {c('TTS')} giọng máy, {c('Invalid')} file lỗi")
who = {}
for r in rows:
    if r['file']: k = r['nguoi_doc'] + ', ' + r['giay_phep']; who[k] = who.get(k, 0) + 1
print('Nguồn:', '; '.join(f'{k}: {n}' for k, n in sorted(who.items(), key=lambda x: -x[1])))
vol = sorted(float(r['am_luong']) for r in rows if r['am_luong'] and r['file'].startswith('audio/tu')); print(f'Âm lượng: {vol[0]:.1f} đến {vol[-1]:.1f} dB, giữa {vol[len(vol)//2]:.1f} dB')
print('Chưa nghe duyệt:', sum(r['duyet'] == 'chưa nghe' for r in rows), '| mức 1:', sum(r['muc'] == 1 and r['duyet'] == 'chưa nghe' for r in rows))
print('Giọng máy:', ' '.join(r['tu'] for r in rows if r['trang_thai'] == 'TTS'))
for e in err: print('LỖI', e)
if err: sys.exit(1)
print('OK: mọi file đúng định dạng, giải mã được và ứng đúng từ. Thanh điệu cần người nghe.')
