#!/usr/bin/env python3
"""Kiểm tra dữ liệu 3 module HSK 2: Hội thoại (data-hoithoai-hsk2.js), Đọc hiểu (data-doc-hsk2.js), Shadowing (data-shadow-hsk2.js).
Với --cap 3: kiểm tra bản HSK 3 (data-hoithoai-hsk3.js, data-doc-hsk3.js, data-shadow-hsk3.js), từ được phép thêm thẻ HSK 3,
hội thoại 10–16 lượt lời, bài đọc 120–220 chữ, mỗi hội thoại và bài đọc dùng ít nhất 6 thẻ HSK 3 khác nhau,
mã bài h3hk-, h3doc-, h3sd- không trùng mã HSK 2. File nào chưa có thì bỏ qua (làm theo đợt).
Với --cap 4: bản HSK 4, được dùng thêm thẻ HSK 4, bài đọc 160–280 chữ, mỗi bài dùng ít nhất 8 thẻ HSK 4 khác nhau, mã h4…
Với --cap 5: bản HSK 5, được dùng thêm thẻ HSK 5, bài đọc 200–340 chữ, mỗi bài dùng ít nhất 8 thẻ HSK 5 khác nhau, mã h5…
Với --cap 6: bản HSK 6, được dùng thêm thẻ HSK 6, bài đọc 250–420 chữ, mỗi bài dùng ít nhất 10 thẻ HSK 6 khác nhau, mã h6…

- Mã bài không trùng, đúng tiền tố (h2hk-, h2doc-, h2sd-).
- Mọi chữ Hán (câu, câu hỏi, lựa chọn, giải thích, ghi chú ngữ pháp) tách được thành thẻ HSK 1, thẻ HSK 2, chữ số
  hoặc từ mở rộng đã khai trong data-mo-rong.js.
- Pinyin đủ số âm tiết (chữ 儿 cuối âm tiết có thể gộp: 这儿 zhèr).
- Hội thoại: 8–14 lượt lời, vai có tên, bài luyện hợp lệ (đáp án nằm trong lựa chọn, không trùng, câu căn cứ có thật).
- Đọc hiểu: 80–150 chữ Hán, ít nhất 5 câu hỏi gồm đủ 5 dạng, có giải thích và câu căn cứ.
- Shadowing: bài nguồn và câu có thật, không có hai bài trùng nhau.
Số bài so với mục tiêu (15 / 20 / 20) chỉ in ra để theo dõi, không tính là lỗi.

Chạy: python3 tools/kiem-tra-luyen-hsk2.py [--cap 3 | --cap 4 | --cap 5]   (thoát với mã 1 nếu có lỗi). Cần macOS (đọc file JS bằng osascript).
"""
import re, sys, json, pathlib, subprocess

js = pathlib.Path(__file__).resolve().parent.parent / 'js'
rd = lambda f: (js / f).read_text(encoding='utf8')

def load(*files):
    src = 'var window={};' + ''.join(rd(f) for f in files) + ';JSON.stringify(window)'
    out = subprocess.run(['osascript', '-l', 'JavaScript', '-e', src], capture_output=True, text=True)
    if out.returncode: sys.exit('Không đọc được dữ liệu: ' + out.stderr)
    return json.loads(out.stdout)

CAP = int(sys.argv[sys.argv.index('--cap') + 1]) if '--cap' in sys.argv else 2
if CAP not in (2, 3, 4, 5, 6): sys.exit('--cap phải là 2, 3, 4, 5 hoặc 6')
FILES = [f'data-{x}-hsk{CAP}.js' for x in ('hoithoai', 'doc', 'shadow')]
W = load(*[f for f in FILES if (js / f).exists()])
D, G, R, SH = W.get(f'DIALOGS{CAP}', []), W.get(f'DOC{CAP}_GROUPS', []), W.get(f'READINGS{CAP}', []), W.get(f'SHADOW{CAP}', [])
NL, NC, NT = {2: ((8, 14), (80, 150), 0), 3: ((10, 16), (120, 220), 6), 4: ((10, 16), (160, 280), 8), 5: ((10, 16), (200, 340), 8), 6: ((10, 16), (250, 420), 10)}[CAP]   # số lượt lời, số chữ bài đọc, số thẻ của cấp
TARGET = (15, 20, 20)

# ---- từ được phép ----
core = [l.split('|')[0] for u in re.findall(r'\["[^"]*","[^"]*",`(.*?)`,`', rd('data-hsk1.js'), re.S) for l in u.strip().splitlines()]
core2 = [l.split('|')[0] for u in re.findall(r'\["[^"]*","[^"]*",`(.*?)`,`', rd('data-hsk2.js'), re.S) for l in u.strip().splitlines()]
ext = [l.split('|')[0] for l in re.search(r'EXT_WORDS = `\n(.*?)`', rd('data-mo-rong.js'), re.S).group(1).strip().splitlines()]
core3 = [l.split('|')[0] for u in re.findall(r'\["[^"]*","[^"]*",`(.*?)`,`', rd('data-hsk3.js'), re.S) for l in u.strip().splitlines()] if CAP >= 3 else []
core4 = [l.split('|')[0] for u in re.findall(r'\["[^"]*","[^"]*",`(.*?)`,`', rd('data-hsk4.js'), re.S) for l in u.strip().splitlines()] if CAP >= 4 else []
core5 = [l.split('|')[0] for u in re.findall(r'\["[^"]*","[^"]*",`(.*?)`,`', rd('data-hsk5.js'), re.S) for l in u.strip().splitlines()] if CAP >= 5 else []
core6 = [l.split('|')[0] for u in re.findall(r'\["[^"]*","[^"]*",`(.*?)`,`', rd('data-hsk6.js'), re.S) for l in u.strip().splitlines()] if CAP == 6 else []
known = set(core) | set(core2) | set(core3) | set(core4) | set(core5) | set(core6) | set(ext)
NEW3 = set(core6) - set(core) - set(core2) - set(core3) - set(core4) - set(core5) if CAP == 6 else set(core5) - set(core) - set(core2) - set(core3) - set(core4) if CAP == 5 else set(core4) - set(core) - set(core2) - set(core3) if CAP == 4 else set(core3) - set(core) - set(core2)
def lv3(txt):
    """các thẻ của cấp đang kiểm tra (HSK 3 đến HSK 6) dùng trong đoạn chữ đã cách theo từ"""
    return {re.sub(r'[，。？！、：；]', '', t) for t in txt.split()} & NEW3
DIG = set('零一二三四五六七八九十百')
HAN = re.compile('[㐀-鿿]')

def seg(t):
    best = [(0, 0, [])] + [None] * len(t)
    for i in range(len(t)):
        if best[i] is None: continue
        m, n, w = best[i]
        opts = [(i + 1, t[i], 0 if t[i] in DIG or t[i] in known else 1)] + [(i + L, t[i:i + L], 0) for L in range(2, 6) if i + L <= len(t) and t[i:i + L] in known]
        for j, x, miss in opts:
            c = (m + miss, n + 1, w + [(x, miss)])
            if best[j] is None or c[:2] < best[j][:2]: best[j] = c
    return best[-1][2]

err = []
def words(where, txt):
    for run in re.findall('[㐀-鿿][㐀-鿿 ]*', txt or ''):
        for w, miss in seg(run.replace(' ', '')):
            if miss and w != '儿': err.append(f'{where}: "{w}" không phải thẻ đã học hay từ mở rộng — {run.strip()}')

def tokens_ok(where, zh):
    """chữ đã cách theo từ: mỗi cụm phải là một từ biết (để chạm xem nghĩa đúng từ)"""
    for t in zh.split():
        t = re.sub(r'[，。？！、：；]', '', t)
        if t and HAN.search(t) and t not in known and not all(c in DIG for c in t):
            err.append(f'{where}: cụm "{t}" không phải một từ trong danh sách (nên cách ra)')

TONE = str.maketrans('āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜü', 'aaaaeeeeiiiioooouuuuvvvvv')
INI = ['', 'b', 'p', 'm', 'f', 'd', 't', 'n', 'l', 'g', 'k', 'h', 'j', 'q', 'x', 'zh', 'ch', 'sh', 'r', 'z', 'c', 's', 'y', 'w']
FIN = 'a o e ai ei ao ou an en ang eng ong er i ia ie iao iu ian in iang ing iong u ua uo uai ui uan un uang v ve van vn ue'.split()
SYL = {i + f for i in INI for f in FIN} - {''}
SYL |= {x + 'r' for x in SYL}                       # âm cuốn lưỡi: zhèr, nǎr, yìdiǎnr
def syllables(word):
    """số âm tiết ít nhất để tách một từ pinyin viết liền (xiānsheng = 2); None nếu không tách được"""
    w = word.lower().translate(TONE); best = [0] + [None] * len(w)
    for i in range(len(w)):
        if best[i] is None: continue
        for L in range(1, 7):
            if i + L <= len(w) and w[i:i + L] in SYL and (best[i + L] is None or best[i] + 1 < best[i + L]): best[i + L] = best[i] + 1
    return best[-1]

def pinyin_ok(where, zh, py):
    n = len(HAN.findall(zh)); er = zh.count('儿'); cnt = 0
    for wd in re.split(r"[\s\-']+", re.sub(r'[,.?!;:"“”…，。？！]|___', ' ', py)):
        if not wd: continue
        k = syllables(wd)
        if k is None: err.append(f'{where}: pinyin "{wd}" không tách được thành âm tiết'); return
        cnt += k
    if not (n - er <= cnt <= n): err.append(f'{where}: pinyin {cnt} âm tiết, chữ có {n} — {zh} | {py}')

def line(where, s, parts):
    c = s.split('|')
    if len(c) != parts: err.append(f'{where}: cần {parts} cột: {s}'); return None
    return c

ids = set()
def new_id(i, pre):
    if not str(i).startswith(pre): err.append(f'mã {i} phải bắt đầu bằng {pre}')
    if i in ids: err.append('trùng mã: ' + i)
    ids.add(i)

# ---- Hội thoại ----
for d in D:
    w0 = d['id']; new_id(w0, f'h{CAP}hk-')
    for f in ('t', 'hz', 'sit', 'goal', 'who', 'lines', 'gram', 'ex'):
        if not d.get(f): err.append(f'{w0}: thiếu {f}')
    words(w0 + ' tên', d.get('hz'))
    L = []
    for k, s in enumerate(d['lines']):
        c = line(f'{w0} câu {k}', s, 4)
        if not c: L.append(None); continue
        if c[0] not in d['who']: err.append(f'{w0} câu {k}: vai {c[0]} chưa có tên trong who')
        words(f'{w0} câu {k}', c[1]); tokens_ok(f'{w0} câu {k}', c[1]); pinyin_ok(f'{w0} câu {k}', c[1], c[2])
        if not c[3].strip(): err.append(f'{w0} câu {k}: thiếu nghĩa')
        L.append(c)
    if not NL[0] <= len(L) <= NL[1]: err.append(f'{w0}: {len(L)} lượt lời (cần {NL[0]}–{NL[1]})')
    d['_3'] = lv3(' '.join(c[1] for c in L if c))
    if len(d['_3']) < NT: err.append(f'{w0}: chỉ dùng {len(d["_3"])} thẻ HSK {CAP} (cần ≥ {NT})')
    if len(set(c[1] for c in L if c)) != len(L): err.append(f'{w0}: có câu lặp lại')
    for g in d['gram']: words(w0 + ' ngữ pháp', g.get('t', '') + g.get('x', ''))
    kinds = set()
    for j, x in enumerate(d['ex']):
        wx = f'{w0} bài luyện {j + 1} ({x["k"]})'; kinds.add(x['k'])
        if x['k'] == 'nghe':
            if len(x['o']) < 3 or len(set(x['o'])) != len(x['o']): err.append(wx + ': cần ≥ 3 lựa chọn khác nhau')
            if not x.get('e') or any(not 0 <= e < len(L) for e in x['e']): err.append(wx + ': câu căn cứ không có thật')
        elif x['k'] == 'dap':
            if not 0 <= x['l'] < len(L) - 1: err.append(wx + ': câu hỏi phải có câu đáp phía sau'); continue
            right = L[x['l'] + 1][1]
            for o in x['o']:
                c = line(wx, o, 2)
                if not c: continue
                if c[0] == right: err.append(wx + ': lựa chọn sai trùng đáp án')
                words(wx, c[0]); tokens_ok(wx, c[0]); pinyin_ok(wx, c[0], c[1])
        elif x['k'] == 'dien':
            if not 0 <= x['l'] < len(L): err.append(wx + ': câu không có thật'); continue
            toks = [re.sub(r'[，。？！、：；]', '', t) for t in L[x['l']][1].split()]
            if toks.count(x['w']) != 1: err.append(f'{wx}: từ "{x["w"]}" phải xuất hiện đúng một lần trong câu')
            if x['w'] in x['o'] or len(set(x['o'])) != len(x['o']) or len(x['o']) < 2: err.append(wx + ': lựa chọn sai không hợp lệ')
            for o in x['o'] + [x['w']]:
                if o not in known: err.append(f'{wx}: "{o}" không phải từ trong danh sách')
        elif x['k'] == 'xep':
            if x['n'] < 3 or x['from'] < 0 or x['from'] + x['n'] > len(L): err.append(wx + ': đoạn sắp xếp không hợp lệ')
        else: err.append(wx + ': dạng bài lạ')
    for k in ('nghe', 'dap', 'dien', 'xep'):
        if k not in kinds: err.append(f'{w0}: thiếu dạng bài {k}')

# ---- Đọc hiểu ----
GK = [g['k'] for g in G]
for r in R:
    w0 = r['id']; new_id(w0, f'h{CAP}doc-')
    for f in ('t', 'hz', 'chu', 'lines', 'qs'):
        if not r.get(f): err.append(f'{w0}: thiếu {f}')
    if r.get('g') not in GK: err.append(f'{w0}: nhóm {r.get("g")} không có')
    if r.get('lv') not in (1, 2, 3): err.append(f'{w0}: độ khó phải là 1, 2 hoặc 3')
    words(w0 + ' tên', r.get('hz'))
    L = []
    for k, s in enumerate(r['lines']):
        c = line(f'{w0} câu {k}', s, 3)
        if not c: continue
        words(f'{w0} câu {k}', c[0]); tokens_ok(f'{w0} câu {k}', c[0]); pinyin_ok(f'{w0} câu {k}', c[0], c[1])
        L.append(c)
    n = sum(len(HAN.findall(c[0])) for c in L)
    if not NC[0] <= n <= NC[1]: err.append(f'{w0}: {n} chữ Hán (cần {NC[0]}–{NC[1]})')
    r['_3'] = lv3(' '.join(c[0] for c in L))
    if len(r['_3']) < NT: err.append(f'{w0}: chỉ dùng {len(r["_3"])} thẻ HSK {CAP} (cần ≥ {NT})')
    r['_n'] = n
    qs = r['qs']
    if len(qs) < 5: err.append(f'{w0}: {len(qs)} câu hỏi (cần ≥ 5)')
    if len(set(q['q'] for q in qs)) != len(qs): err.append(f'{w0}: có câu hỏi trùng')
    kinds = {q['k'] for q in qs}
    for k in ('mc', 'ds', 'dien', 'y', 'sl'):
        if k not in kinds: err.append(f'{w0}: thiếu dạng câu hỏi {k}')
    for j, q in enumerate(qs):
        wq = f'{w0} câu hỏi {j + 1} ({q["k"]})'
        if not q.get('x'): err.append(wq + ': thiếu giải thích')
        words(wq + ' giải thích', q.get('x'))
        if not q.get('e') or any(not 0 <= e < len(L) for e in q['e']): err.append(wq + ': câu căn cứ không có thật')
        if q['k'] in ('ds', 'dien'):
            c = line(wq, q['q'], 2)
            if c: words(wq, c[0]); pinyin_ok(wq, c[0].replace('___', ''), c[1])
        else: words(wq, q['q'])
        if q['k'] == 'ds':
            if not isinstance(q.get('a'), bool): err.append(wq + ': cần a: true/false')
        else:
            o = q.get('o') or []
            if len(o) < 3 or len(set(o)) != len(o): err.append(wq + ': cần ≥ 3 lựa chọn khác nhau')
            for x in o: words(wq + ' lựa chọn', x)
        if q['k'] == 'dien':
            if '___' not in q['q']: err.append(wq + ': thiếu chỗ trống ___')
            else:
                full = q['q'].split('|')[0].replace('___', q['o'][0]).replace(' ', '')
                txt = ''.join(c[0] for c in L).replace(' ', '')
                core_part = re.sub(r'[，。？！]', '', full)
                # đáp án đúng điền vào phải là một cụm có trong bài (bỏ chủ ngữ thay thế ở đầu câu hỏi)
                if not any(core_part[i:] and core_part[i:] in re.sub(r'[，。？！]', '', txt) for i in range(0, 4)):
                    err.append(f'{wq}: điền "{q["o"][0]}" vào không khớp câu nào trong bài')

# ---- Shadowing ----
SRC = {d['id']: len(d['lines']) for d in D} | {r['id']: len(r['lines']) for r in R}
seen = set()
for s in SH:
    w0 = s['id']; new_id(w0, f'h{CAP}sd-')
    for f in ('t', 'hz', 'src', 'ls', 'tip'):
        if not s.get(f): err.append(f'{w0}: thiếu {f}')
    words(w0, s.get('hz', '') + s.get('tip', ''))
    if s['src'] not in SRC: err.append(f'{w0}: bài nguồn {s["src"]} không có'); continue
    if any(not 0 <= i < SRC[s['src']] for i in s['ls']) or len(set(s['ls'])) != len(s['ls']): err.append(f'{w0}: số câu không hợp lệ')
    key = (s['src'], tuple(s['ls']))
    if key in seen: err.append(f'{w0}: trùng với một bài shadowing khác')
    seen.add(key)

# ---- không đè mã cũ ----
old = set(re.findall(r'"id":\s*"([^"]+)"', rd('data-read.js')))
for c in range(2, CAP):
    W2 = load(*[f'data-{x}-hsk{c}.js' for x in ('hoithoai', 'doc', 'shadow')])
    old |= {x['id'] for k in ('DIALOGS', 'READINGS', 'SHADOW') for x in W2[k + str(c)]}
for i in ids & old: err.append('trùng mã với dữ liệu cũ: ' + i)

print(f'HSK {CAP}: Hội thoại {len(D)}/{TARGET[0]} · Đọc hiểu {len(R)}/{TARGET[1]} · Shadowing {len(SH)}/{TARGET[2]} (mục tiêu)')
for g in G: print(f'  nhóm {g["name"]}: {sum(r["g"] == g["k"] for r in R)} bài')
for r in R: print(f'  {r["id"]}: {r["_n"]} chữ Hán, {len(r["qs"])} câu hỏi' + (f', {len(r["_3"])} thẻ HSK {CAP}' if CAP >= 3 else ''))
for d in D: print(f'  {d["id"]}: {len(d["lines"])} lượt lời, {len(d["ex"])} bài luyện' + (f', {len(d["_3"])} thẻ HSK {CAP}' if CAP >= 3 else ''))
if err:
    print('\nLỖI:'); [print(' -', e) for e in err]; sys.exit(1)
print('Không có lỗi.')
