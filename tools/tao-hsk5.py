#!/usr/bin/env python3
"""Sinh js/data-hsk5.js (HSK 5) từ ../docs/HSK5-NGUON-THE.txt, đối chiếu với ../docs/HSK5-DOI-CHIEU-TU-VUNG.csv
(1600 mục của tài liệu "Từ vựng HSK5", cô Trần Mỹ Hạnh, meidaychinese.com).

File nguồn, mỗi bài:
  ## số bài|chủ đề|chữ đại diện|thẻ cấp trước ôn lại (cách nhau dấu cách)
  chữ|pinyin (cách âm tiết)|nghĩa|từ loại
  --
  câu: từ cách nhau dấu cách|nghĩa tiếng Việt
Bài chưa có câu chưa được đưa vào data-hsk5.js. Các bài có câu phải liền nhau từ bài 1.

Pinyin của câu được tạo từ pinyin thẻ, với biến điệu của 一, 不 và khinh thanh của 个, 了, 着, 过, 们.
Từ đọc khác thẻ thì ghi âm ngay sau từ trong ngoặc nhọn: 得{děi} 找 不{bu} 到.

Kiểm tra: pinyin và số mục khớp bảng; mỗi từ mới thuộc đúng một bài; đủ 60 bài phủ hết các mục "mới";
nghĩa thêm vào thẻ cũ (THEM5) có thật trong thẻ; thẻ ôn lại là thẻ HSK 1–4 thuộc danh sách HSK 5.

Chạy:  python3 tools/tao-hsk5.py          (ghi file)
       python3 tools/tao-hsk5.py --kiem   (chỉ so với file hiện có)
"""
import csv, os, re, sys, unicodedata

WEB = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DOCS = os.path.join(os.path.dirname(WEB), 'docs')
NGUON = os.path.join(DOCS, 'HSK5-NGUON-THE.txt')
BANG = os.path.join(DOCS, 'HSK5-DOI-CHIEU-TU-VUNG.csv')
RA = os.path.join(WEB, 'js', 'data-hsk5.js')
SO_BAI, SO_MUC = 60, 1600
# mục HSK 5 trùng chữ với thẻ cũ nhưng khác âm hoặc thêm nghĩa: nghĩa mới thêm vào thẻ cũ, giữ khóa SRS (cách làm của THEM3)
THEM5 = {'白': 'uổng công, vô ích', '背': 'bèi: lưng', '本': 'này, của mình (本店, 本校)', '别': 'chia tay', '才': 'tài năng', '当': 'dàng: coi là; tưởng là',
         '倒': 'dǎo: đổ, ngã; phá sản', '行': 'háng: hàng, dòng; ngành', '好': 'hào: thích, ham', '看': 'kān: trông, coi giữ', '量': 'liàng: lượng, mức',
         '面': 'khuôn mặt; mì', '省': 'tiết kiệm', '数': 'shǔ: đếm', '所': 'nơi, chỗ', '头': 'tou: hậu tố danh từ (木头, 石头)', '为': 'wéi: bị, được (为……所)', '喂': 'cho ăn'}

sach = lambda w: '要不然' if w.startswith('要不(') else w
py = lambda p: re.sub(r"[\s\-'’]", '', p).lower()

def the_cu():
    out = {}
    for f in ('data-hsk1.js', 'data-hsk2.js', 'data-hsk3.js', 'data-hsk4.js'):
        src = open(os.path.join(WEB, 'js', f), encoding='utf-8').read()
        for u in re.findall(r'\["[^"]*","[^"]*",`(.*?)`,`', src, re.S):
            for l in u.strip().splitlines():
                x = l.split('|'); out[x[0]] = (x[1], x[2])
    return out

def doc_nguon():
    bai = []
    for l in open(NGUON, encoding='utf-8').read().splitlines():
        if not l.strip() or l.startswith('//'): continue
        if l.startswith('## '):
            k, t, hz, on = l[3:].split('|')
            bai.append({'k': int(k), 't': t, 'hz': hz, 'on': on.split(), 'w': [], 's': [], 'phan': 'w'})
        elif l.strip() == '--': bai[-1]['phan'] = 's'
        else: bai[-1][bai[-1]['phan']].append(l.split('|'))
    return bai

# ---------- pinyin của câu ----------
def thanh(am):
    for c in unicodedata.normalize('NFD', am):
        if c in '\u0304\u0301\u030c\u0300': return '\u0304\u0301\u030c\u0300'.index(c) + 1
    return 0
def lien(p):
    """'dá àn' → "dá'àn"."""
    a = p.split(); out = a[0]
    for x in a[1:]:
        b = unicodedata.normalize('NFD', x)[0].lower()
        out += (' ' if x[0].isupper() else "'" if b in 'aoe' else '') + x   # Zhōng huá Mín zú → Zhōnghuá Mínzú
    return out
SO = set('零一二三四五六七八九十百千万两几')
DAU = {'，': ',', '。': '.', '？': '?', '！': '!', '、': ',', '：': ':'}
def pinyin_cau(s, P):
    """(câu đã bỏ ghi âm, pinyin)"""
    tk = []
    for t in s.split():
        m = re.match(r'^([^{，。？！、：]+)(?:\{(.+?)\})?([，。？！、：]?)$', t)
        if not m: raise ValueError('không đọc được từ "%s"' % t)
        tk.append(m.groups())
    out = ''
    for i, (h, am, d) in enumerate(tk):
        truoc = tk[i - 1] if i and not tk[i - 1][2] else None
        sau = tk[i + 1] if i + 1 < len(tk) and not d else None
        p, dinh = am, False
        if not p:
            if h not in P: raise KeyError(h)
            goc = P[h]
            ts = thanh((sau[1] or P.get(sau[0], '')).split()[0]) if sau and (sau[1] or P.get(sau[0])) else None
            if h == '一' and truoc and sau and truoc[0] == sau[0]: p = 'yi'
            elif h == '一' and sau and not (truoc and truoc[0] in ('第', '十')) and sau[0] not in ('月', '号', '年级'):
                p = 'yí' if ts == 4 or sau[0] == '个' else 'yì'
            elif h == '不' and truoc and sau and truoc[0] == sau[0]: p = 'bu'
            elif h == '不' and ts == 4: p = 'bú'
            elif h == '个': p = 'ge'
            elif h == '过' and truoc: p, dinh = 'guo', True
            elif h == '上' and truoc: p = 'shang'
            else: p = lien(goc)
        if h == '着' and truoc and not am: dinh = True
        if h == '们': dinh = True
        # số hàng chục viết liền: 二 十 → èrshí, 十 一 → shíyī (như thẻ HSK 1–4)
        if truoc and ((h == '十' and truoc[0] in '二三四五六七八九') or (truoc[0] == '十' and h in '一二三四五六七八九')): dinh = True
        if h == '了' and truoc and sau and sau[0] not in ('吗', '吧', '呢'): dinh = True
        if dinh and unicodedata.normalize('NFD', p)[0] in 'aoe': p = "'" + p   # 十二 → shí'èr
        out += ('' if dinh or not out else ' ') + p + DAU.get(d, '')
    return re.sub(r'\{.+?\}', '', s), out

def tao():
    rows = list(csv.DictReader(open(BANG, encoding='utf-8-sig')))
    cu = the_cu(); loi = []
    if len(rows) != SO_MUC: loi.append('Bảng phải có %d mục, có %d' % (SO_MUC, len(rows)))
    moi = {sach(r['Mục từ']): r for r in reversed(rows) if r['Trạng thái trên web'] == 'mới'}
    da_co = {r['Mục từ'] for r in rows if r['Trạng thái trên web'].startswith('đã có thẻ')}
    P = {h: v[0] for h, v in cu.items()}
    bai, the, on, socau = doc_nguon(), [], [], 0
    if [b['k'] for b in bai] != list(range(1, SO_BAI + 1)): loi.append('Phải có đủ bài 1–%d theo thứ tự' % SO_BAI)
    for b in bai:
        for x in b['w']:
            if len(x) != 4: loi.append('Dòng từ sai: %s' % '|'.join(x)); continue
            h, p, m, l = x
            if h in cu: loi.append('%s trùng chữ với thẻ HSK 1–4' % h)
            if h not in moi: loi.append('%s không phải mục mới của bảng' % h); continue
            bp = moi[h]['Pinyin'].replace('(', '').replace(')', '')
            if py(p) != py(bp): loi.append('%s: pinyin %s khác bảng %s' % (h, p, bp))
            if len(p.split()) != len(h.replace('儿', '') if h.endswith('儿') and len(h) > 1 else h): loi.append('%s: pinyin %s lệch số âm tiết' % (h, p))
            if not m.strip(): loi.append('%s chưa có nghĩa' % h)
            if moi[h]['Bài web HSK 5'] != str(b['k']): loi.append('%s ở bài %d, bảng ghi bài %s' % (h, b['k'], moi[h]['Bài web HSK 5']))
            the.append(h); P[h] = p
        for h in b['on']:
            if h not in cu or h not in da_co: loi.append('Thẻ ôn lại %s không phải thẻ HSK 1–4 thuộc danh sách HSK 5' % h)
        on += b['on']
    if len(the) != len(set(the)): loi.append('Thẻ bị trùng: %s' % ' '.join(sorted({h for h in the if the.count(h) > 1})))
    if len(on) != len(set(on)): loi.append('Thẻ ôn lại bị trùng giữa các bài')
    thieu = [h for h in moi if h not in the]
    if thieu: loi.append('Chưa xếp bài: %s' % ' '.join(thieu))
    for h, doan in THEM5.items():
        if doan not in cu.get(h, ('', ''))[1]: loi.append('Thẻ %s chưa có nghĩa HSK 5 "%s"' % (h, doan))
    xong = [b for b in bai if b['s']]
    if [b['k'] for b in xong] != list(range(1, len(xong) + 1)): loi.append('Các bài có câu phải liền nhau từ bài 1')
    if len(xong) == SO_BAI:
        con = [h for h in da_co if h not in on and h not in THEM5]
        if con: loi.append('Thẻ cũ chưa xếp ôn lại: %s' % ' '.join(con))
    for b in xong:
        if not b['hz']: loi.append('Bài %d chưa có chữ đại diện' % b['k'])
        ra = []
        for s in b['s']:
            if len(s) != 2: loi.append('Dòng câu sai: %s' % '|'.join(s)); continue
            try: h, p = pinyin_cau(s[0], P)
            except KeyError as e: loi.append('Bài %d: từ %s không phải thẻ — %s' % (b['k'], e, s[0])); continue
            except ValueError as e: loi.append('Bài %d: %s' % (b['k'], e)); continue
            ra.append('%s|%s|%s' % (h, p, s[1])); socau += 1
        b['ra'] = ra
    if loi:
        print('LỖI:'); [print('  - ' + l) for l in loi]; sys.exit(1)
    nw = sum(len(b['w']) for b in xong)
    print('%d/%d bài có câu · %d/%d thẻ mới lên web · %d câu · %d thẻ ôn lại' % (len(xong), SO_BAI, nw, len(the), socau, sum(len(b['on']) for b in xong)))
    out = ['/* HSK 5 — thẻ mới chia theo chủ đề, %d bài dự kiến (bài 91 trở đi, hiển thị Bài 1–%d); hiện có %d bài.' % (SO_BAI, SO_BAI, len(xong)),
           '   TẠO BẰNG tools/tao-hsk5.py từ docs/HSK5-NGUON-THE.txt, không sửa tay. Kiểm tra câu: python3 tools/kiem-tra-cau-mau.py',
           '   Danh sách từ, pinyin, từ loại, nghĩa: tài liệu "Từ vựng HSK5" của cô Trần Mỹ Hạnh (meidaychinese.com), 1600 mục.',
           '   Mỗi dòng từ: chữ|pinyin (cách âm tiết)|nghĩa tiếng Việt|từ loại. Câu mẫu do web soạn, CHỜ NGƯỜI DUYỆT.',
           '   Phần tử thứ 5: thẻ HSK 1–4 có sẵn thuộc danh sách HSK 5 ("ôn lại"); khóa SRS không đổi. */',
           'window.HSK5_RAW = [']
    for i, b in enumerate(xong):
        out.append('["%s","%s",`\n%s\n`,`\n%s\n`,"%s"]%s' % (b['t'], b['hz'], '\n'.join('|'.join(x) for x in b['w']), '\n'.join(b['ra']), ' '.join(b['on']), ',' if i < len(xong) - 1 else ''))
    out.append('];\n')
    return '\n'.join(out)

if __name__ == '__main__':
    s = tao()
    if '--kiem' in sys.argv:
        if not os.path.exists(RA) or open(RA, encoding='utf-8').read() != s: sys.exit('js/data-hsk5.js lệch với docs/HSK5-NGUON-THE.txt: chạy lại tools/tao-hsk5.py')
        print('OK: data-hsk5.js khớp file nguồn')
    else:
        open(RA, 'w', encoding='utf-8').write(s); print('Đã ghi', RA)
