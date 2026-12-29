#!/usr/bin/env python3
"""Tạo js/data-gram-hsk6.js từ docs/HSK6-NGUON-NGU-PHAP.txt (bước 2 của HSK 6, 25/12/2026).

Nguồn: mỗi thẻ một khối "# tên | bài 1–69 | hp hoặc - | mục đề cương ;; mục …" (mục "gt:lý do" = điểm giáo trình, ngoài đề cương),
rồi các dòng f: d: e: q: v: k: x: s: l:. Sau dòng "== ĐỀ CƯƠNG" là danh sách mục đề cương theo thứ tự, có thể kèm
"| tu:từ ;; tên thẻ cũ" cho mục do thẻ từ hoặc thẻ HSK 1–5 dạy.

Trước khi ghi, kiểm tra như js/grammar.js: ví dụ, công thức, câu bài tập và lựa chọn chỉ dùng từ đã dạy đến bài của thẻ
(từ trong danh sách thẻ hoặc trong câu mẫu của bài đó, bài trước). Có lỗi thì in ra và không ghi file.

Chạy: python3 tools/tao-ngu-phap-hsk6.py            (kiểm tra và ghi)
      python3 tools/tao-ngu-phap-hsk6.py --chi-xem  (chỉ kiểm tra)
      thêm --dot khi còn soạn dở: chưa đòi đủ 69 bài, đủ mục
"""
import re, sys, json, pathlib

W = pathlib.Path(__file__).resolve().parent.parent
JS, SRC = W / 'js', W.parent / 'docs' / 'HSK6-NGUON-NGU-PHAP.txt'
err = []

# ---- từ đã dạy theo bài ----
u, WU = 0, {}
UNITS = []
for f in ('data-hsk1.js', 'data-hsk2.js', 'data-hsk3.js', 'data-hsk4.js', 'data-hsk5.js', 'data-hsk6.js'):
    for ws, ss in re.findall(r'\["[^"]*","[^"]*",`(.*?)`,`(.*?)`', (JS / f).read_text(encoding='utf8'), re.S):
        UNITS.append(([l.split('|')[0].strip() for l in ws.strip().splitlines()], [l.split('|')[0] for l in ss.strip().splitlines()]))
for n, (ws, _) in enumerate(UNITS, 1):
    for w in ws: WU.setdefault(w, n)
for n, (_, ss) in enumerate(UNITS, 1):
    for s in ss:
        for t in s.split():
            t = re.sub('[^㐀-鿿]', '', t)
            if t in WU and WU[t] > n: WU[t] = n
LO = len(UNITS) - 68
if len(UNITS) != 219: err.append('cần 219 bài, đọc được %d' % len(UNITS))
EXT = {l.split('|')[0] for l in re.search(r'EXT_WORDS = `\n(.*?)`', (JS / 'data-mo-rong.js').read_text(encoding='utf8'), re.S).group(1).splitlines()}
ML = max(map(len, WU))

def thieu(s, N):
    """các chữ không tách được bằng từ của bài 1..N"""
    out = []
    for r in re.findall('[㐀-鿿]+', s):
        best = [(0, 0, ())] + [None] * len(r)
        for i in range(len(r)):
            m, k, p = best[i]
            c = [(i + 1, r[i], 1)] + [(i + L, r[i:i + L], 0) for L in range(1, min(ML, len(r) - i) + 1) if WU.get(r[i:i + L], 999) <= N or r[i:i + L] in EXT]
            for j, w, miss in c:
                x = (m + miss, k + 1, p + ((w,) if miss else ()))
                if best[j] is None or x[:2] < best[j][:2]: best[j] = x
        out += [w for w in best[-1][2] if w != '儿']   # 儿 hóa (早点儿) như kiem-tra-tu-mo-rong.py
    return out

# ---- đọc nguồn ----
txt = SRC.read_text(encoding='utf8')
than, dcuong = txt.split('== ĐỀ CƯƠNG', 1)
the = []
for no, line in enumerate(than.splitlines(), 1):
    l = line.strip()
    if not l or l.startswith('//'): continue
    if l.startswith('# '):
        p = [x.strip() for x in l[2:].split(' | ')]
        if len(p) != 4: err.append('dòng %d: đầu thẻ cần 4 cột — %s' % (no, l)); continue
        g = dict(t=p[0], bai=int(p[1]), hp='' if p[2] == '-' else p[2], muc=[x.strip() for x in p[3].split(';;')], ex=[], q=[], ly=[], l=[])
        the.append(g); continue
    k, v = l[:2], l[2:].strip()
    if k in ('f:', 'd:', 'v:', 'k:', 'x:', 's:'):
        if k[0] in g: err.append('%s: ghi %s hai lần' % (g['t'], k))
        g[k[0]] = v
    elif k == 'e:': g['ex'].append(v.split('|'))
    elif k == 'l:': g['l'].append(v.split('|'))
    elif k == 'q:':
        c = v.split('|')
        if len(c) != 7: err.append('%s: bài tập cần 7 cột, có %d — %s' % (g['t'], len(c), v)); continue
        g['q'].append([c[0], c[1:4], c[4]]); g['ly'].append(c[5:7])
    else: err.append('dòng %d: không hiểu — %s' % (no, l))

HOI = re.compile(r'Câu nào|đọc là|A：')
for g in the:
    t, N = g['t'], LO + g['bai'] - 1
    if not 1 <= g['bai'] <= 69: err.append(t + ': bài không hợp lệ')
    for k in 'fdvkxs':
        if not g.get(k): err.append(t + ': thiếu ' + k)
    if not 3 <= len(g['ex']) <= 4: err.append(t + ': cần 3–4 ví dụ, có %d' % len(g['ex']))
    if len(g['q']) != 2: err.append(t + ': cần 2 bài tập, có %d' % len(g['q']))
    if not g['l']: err.append(t + ': thiếu lỗi hay mắc')
    for x in g['ex']:
        if len(x) != 2: err.append(t + ': ví dụ sai cột ' + '|'.join(x))
    for x in g['l']:
        if len(x) != 3: err.append(t + ': lỗi hay mắc sai cột ' + '|'.join(x))
    kt = [('công thức', g.get('f', ''))] + [('ví dụ', x[0]) for x in g['ex']] + [('sửa lỗi', x[1]) for x in g['l'] if len(x) > 1]
    for s, o, m in g['q']:
        if len(set(o)) != 3: err.append(t + ': lựa chọn trùng — ' + s)
        if '___' not in s and 'Câu nào' not in s: err.append(t + ': bài tập thiếu ___ — ' + s)
        kt.append(('bài tập', s.replace('___', o[0]) if '___' in s else s)); kt += [('lựa chọn', x) for x in o]
    for loai, s in kt:
        m = thieu(s, N)
        if m:
            ro = []
            for r in re.findall('[㐀-鿿]+', s):
                for i in range(len(r)):
                    for L in range(1, ML + 1):
                        w = r[i:i + L]
                        if len(w) == L and 999 > WU.get(w, 999) > N and any(c in w for c in m): ro.append('%s=bài %d' % (w, WU[w] - LO + 1))
            err.append('%s (bài %d) %s: "%s" · %s — %s' % (t, g['bai'], loai, ' '.join(m), ' '.join(dict.fromkeys(ro)) or 'không có thẻ', s))
    for k in 'dvkxs':
        m = thieu(g.get(k, ''), 219)
        if m: err.append('%s %s: chữ ngoài thẻ "%s"' % (t, k, ' '.join(m)))
    for s in [x for q in g['ly'] for x in q] + [y for x in g['l'] for y in x]:
        m = thieu(s, 219)
        if m: err.append('%s: chữ ngoài thẻ "%s" — %s' % (t, ' '.join(m), s))
ten = [g['t'] for g in the]
for t in {t for t in ten if ten.count(t) > 1}: err.append('thẻ trùng tên ' + t)

# ---- bảng đề cương ----
DC, co = [], {}
for g in the:
    for m in g['muc']:
        if not m.startswith('gt:'): co.setdefault(m, []).append(g['t'])
for l in dcuong.splitlines():
    l = l.strip()
    if not l or l.startswith('//') or l.startswith('='): continue
    m, _, them = l.partition(' | ')
    cover = co.pop(m, []) + [x.strip() for x in them.split(';;') if x.strip()]
    if not cover and '--dot' not in sys.argv: err.append('mục đề cương chưa có thẻ: ' + m)
    if m in [a for a, _ in DC]: err.append('mục đề cương ghi hai lần: ' + m)
    DC.append([m, cover])
for m, ts in co.items(): err.append('mục "%s" (%s) không có trong danh sách đề cương' % (m, ' · '.join(ts)))

the.sort(key=lambda g: g['bai'])
trong = [n for n in range(1, 70) if n not in {g['bai'] for g in the}]
if trong and '--dot' not in sys.argv: err.append('bài chưa có thẻ ngữ pháp: %s' % trong)
print('%d thẻ, %d mục đề cương' % (len(the), len(DC)))
for e in err: print('LỖI', e)
if err: sys.exit(1)
if '--chi-xem' in sys.argv: sys.exit(0)

J = lambda x: json.dumps(x, ensure_ascii=False)
o = ['''/* Thẻ ngữ pháp HSK 6 (bước 2 của HSK 6, 25/12/2026).
   TẠO BẰNG tools/tao-ngu-phap-hsk6.py từ docs/HSK6-NGUON-NGU-PHAP.txt, không sửa tay.
   Danh mục điểm ngữ pháp: tài liệu ngữ pháp HSK 6 của cô Trần Mỹ Hạnh (chưa có tài liệu Hương Phạm cho HSK 6, nên chưa thẻ nào có hp).
   Ví dụ ghi "(MH)" lấy từ tài liệu đó (có câu sửa nhẹ); các câu khác, giải thích, bài tập do web soạn, CHỜ NGƯỜI DUYỆT.
   lv:6 = thẻ cấp HSK 6; bai = Bài 1–69 của HSK 6 (bài chung 151–219). Kiểm tra: python3 tools/kiem-tra-ngu-phap.py */
(function(){
const C6=[''']
for g in the:
    o.append(' ' + J({k: v for k, v in dict(t=g['t'], bai=g['bai'], hp=g['hp'] or None, f=g['f'], d=g['d'], ex=g['ex'], q=g['q']).items() if v is not None}) + ',')
o.append('];\nC6.forEach(g=>{g.lv=6;window.GRAMMAR.push(g)});\nconst D6={')
for g in the: o.append(' ' + J(g['t']) + ':' + J(dict(v=g['v'], k=g['k'], x=g['x'], s=g['s'], l=g['l'], q=g['ly'])) + ',')
o.append("};\nObject.assign(window.GRAM_DETAIL=window.GRAM_DETAIL||{},D6);\n/* cấp theo đề cương: c '6' = HSK 6 thi; 'gt' = điểm của giáo trình, ngoài đề cương */\nconst CAP6={")
for g in the:
    gt = [m[3:] for m in g['muc'] if m.startswith('gt:')]
    o.append(' ' + J(g['t']) + ':' + J(dict(c='gt', dc='(ngoài đề cương)', mr=gt[0]) if gt else dict(c='6', dc=' · '.join(g['muc']), mr='Toàn thẻ thuộc HSK 6')) + ',')
o.append('};\nObject.assign(window.GRAM_CAP=window.GRAM_CAP||{},CAP6);\nC6.forEach(g=>{g.det=D6[g.t];g.cap=CAP6[g.t]});\n/* mục ngữ pháp HSK 6 của đề cương → thẻ dạy mục đó */\nwindow.GRAM_DC6=[')
o += [' ' + J(x) + ',' for x in DC]
o.append('];\n})();\n')
(JS / 'data-gram-hsk6.js').write_text('\n'.join(o), encoding='utf8')
print('Đã ghi js/data-gram-hsk6.js')
