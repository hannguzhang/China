#!/usr/bin/env python3
"""Tạo js/data-baitap-hsk6.js từ docs/HSK6-NGUON-BAI-TAP.txt (bước 3 của HSK 6, 25/12/2026).

Nguồn: "Bài tập tổng hợp HSK6 (HSK 3.0)", cô Trần Mỹ Hạnh, meidaychinese.com. Cách ghi từng dòng xem ở đầu file nguồn.
Kiểm tra trước khi ghi: đủ 220 câu đúng thứ tự, đáp án nằm trong lựa chọn, mỗi từ trong khung dùng đúng một lần, đáp án của
câu sắp xếp dùng hết các mảnh, đáp án mẫu khớp mẫu chấp nhận, mọi từ tách được bằng thẻ HSK 1–6 và từ mở rộng
(trừ các lựa chọn cố ý sai). Có lỗi thì in ra và không ghi file.

Chạy: python3 tools/tao-bai-tap-hsk6.py            (kiểm tra và ghi)
      python3 tools/tao-bai-tap-hsk6.py --chi-xem  (chỉ kiểm tra, và báo nếu file js chưa khớp nguồn)
"""
import re, sys, json, pathlib

W = pathlib.Path(__file__).resolve().parent.parent
JS, SRC, OUT = W / 'js', W.parent / 'docs' / 'HSK6-NGUON-BAI-TAP.txt', W / 'js' / 'data-baitap-hsk6.js'
err = []
TU = {l.split('|')[0].strip() for f in ('data-hsk1.js', 'data-hsk2.js', 'data-hsk3.js', 'data-hsk4.js', 'data-hsk5.js', 'data-hsk6.js')
      for ws in re.findall(r'\["[^"]*","[^"]*",`(.*?)`,`', (JS / f).read_text(encoding='utf8'), re.S) for l in ws.strip().splitlines()}
EXT = {l.split('|')[0] for l in re.search(r'EXT_WORDS = `\n(.*?)`', (JS / 'data-mo-rong.js').read_text(encoding='utf8'), re.S).group(1).splitlines()}
BIET = TU | EXT | set('零一二三四五六七八九十百')
CO_Y_SAI = set()   # lựa chọn sai có chủ ý của đề

def thieu(s):
    """chữ không tách được thành từ đã biết"""
    s = re.sub(r'([㐀-鿿])\1([㐀-鿿])\2', lambda m: m[1] + m[2] if m[1] + m[2] in BIET else m[0], s)   # 干干净净
    out = []
    for r in re.findall('[㐀-鿿]+', s):
        b = [(0, 0, ())] + [None] * len(r)
        for i in range(len(r)):
            m, k, p = b[i]
            for j, miss in [(i + 1, r[i] not in BIET)] + [(i + L, False) for L in range(2, 6) if i + L <= len(r) and r[i:i + L] in BIET]:
                x = (m + miss, k + 1, p + ((r[i],) if miss else ()))
                if b[j] is None or x[:2] < b[j][:2]: b[j] = x
        out += [(w, r) for w in b[-1][2] if w != '儿']
    return out

chuan = lambda s: re.sub(r'(点|会|天|玩|事)儿', r'\1', re.sub(r'[^㐀-鿿]', '', s))
def mau(p):   # [a/b/] thành biểu thức chính quy; giống ham mau() trong js/baitap-hsk4.js
    return ''.join('(?:' + '|'.join(chuan(y) for y in x[1:-1].split('/')) + ')' if x[0] == '[' else chuan(x) for x in re.findall(r'\[[^\]]*\]|[^\[]+', p))

bai, khung, n0 = [], None, 0
for no, l in enumerate(SRC.read_text(encoding='utf8').splitlines(), 1):
    l = l.strip()
    if not l or l.startswith('//'): continue
    if l.startswith('# '):
        p = [x.strip() for x in l[2:].split(' | ')]
        if len(p) != 4 or p[1] not in ('nhom', 'chon', 'ds', 'xep', 'viet'): sys.exit('LỖI dòng %d: đầu bài sai — %s' % (no, l))
        bai.append(dict(id=int(p[0]), k=p[1], p=p[2], t=p[3], q=[])); khung = None; continue
    b, m = bai[-1], re.match(r'([pgdk]): (.*)', l)
    if m:
        if m[1] == 'p': b.setdefault('doc', []).append(m[2])
        elif m[1] == 'g': b.setdefault('g', []).append(m[2].split('|'))
        elif m[1] == 'd': b['d'] = m[2]
        else: khung = [x.strip() for x in m[2].split(' ;; ')]; b.setdefault('kh', []).append(khung)
        continue
    c = l.split('|'); n = c[0]
    if n != str(n0 + 1): err.append('dòng %d: sau câu %d phải là câu %d, đang là %s' % (no, n0, n0 + 1, n))
    n0 += 1
    if len(c) != (6 if b['k'] == 'chon' else 5): err.append('câu %s: sai số cột (%d)' % (n, len(c))); continue
    q = dict(n=int(n), q=c[1])
    if b['k'] == 'nhom':
        if c[2] not in khung: err.append('câu %s: đáp án không có trong khung' % n); continue
        q.update(g=len(b['kh']) - 1, a=khung.index(c[2]))
    elif b['k'] == 'chon':
        o = [x.strip() for x in c[2].split(' ;; ')]
        if len(o) != 4 or len(set(o)) != 4 or c[3] not in 'ABCD': err.append('câu %s: cần 4 lựa chọn khác nhau và đáp án A–D' % n); continue
        q.update(o=o, a='ABCD'.index(c[3]))
        if b['id'] == 10:   # chọn câu sai: cột đề là câu đã sửa đúng
            q['s'], q['q'] = c[1], ''
            if c[1] == o[q['a']]: err.append('câu %s: câu sửa trùng câu sai' % n)
        if c[1] and '( )' not in c[1] and b['id'] in (6, 7): err.append('câu %s: thiếu chỗ trống ( )' % n)
    elif b['k'] == 'ds':
        if c[2] not in 'ĐS': err.append('câu %s: đáp án phải là Đ hoặc S' % n)
        q['a'] = 0 if c[2] == 'Đ' else 1
    else:
        x = c[2].split(' ++ '); q['a'] = [y.strip() for y in x[0].split(' ;; ')]; q['m'] = [y.strip() for y in x[1].split(' ;; ')] if len(x) > 1 else []
        if b['k'] == 'xep':
            q['o'] = [y.strip() for y in c[1].split(' / ')]; del q['q']
            for a in q['a'] + q['m']:
                if sorted(chuan(''.join(q['o']))) != sorted(chuan(a)): err.append('câu %s: đáp án không dùng đúng các mảnh — %s' % (n, a))
        else:
            for y in q['m']:
                try: re.compile(mau(y))
                except re.error as e: err.append('câu %s: mẫu sai — %s (%s)' % (n, y, e))
            for y in q['m']:
                if y.count('[') != y.count(']'): err.append('câu %s: thiếu ngoặc — %s' % (n, y))
    x, v = c[-2], c[-1]
    if x: q['x'] = x
    if v: q['v'] = v
    if not v and b['id'] not in (1, 3, 11): err.append('câu %s: thiếu nghĩa' % n)
    m = re.match(r'Trong bài: (.+)$', x)
    if m and chuan(m[1]) not in chuan(''.join(b['doc'])): err.append('câu %s: câu dẫn không có trong bài — %s' % (n, m[1]))
    b['q'].append(q)
    for s in [q['q'] if b['id'] != 11 and 'q' in q else q.get('s', '')] + (q.get('o', []) if b['id'] != 4 else []) + (q['a'] if b['k'] in ('viet', 'xep') else []):
        if s in CO_Y_SAI: continue
        for w, r in thieu(s): err.append('câu %s: "%s" chưa có trong thẻ HSK 1–6 hay từ mở rộng — %s' % (n, w, r))
for b in bai:
    for s in b.get('doc', []) + [y for x in b.get('kh', []) for y in x]:
        for w, r in thieu(s): err.append('bài %d: "%s" chưa có trong thẻ HSK 1–6 hay từ mở rộng — %s' % (b['id'], w, r))
    if b.get('doc'):
        if not b.get('d'): err.append('bài %d: thiếu bản dịch đoạn văn' % b['id'])
        for h, *_ in b.get('g', []):
            if not all(c in ''.join(b['doc']) for c in h): err.append('bài %d: từ chú thích %s không có trong đoạn' % (b['id'], h))
    for i, kh in enumerate(b.get('kh', [])):
        if sorted(q['a'] for q in b['q'] if q['g'] == i) != list(range(len(kh))): err.append('bài %d, khung %d: mỗi từ phải dùng đúng một lần' % (b['id'], i + 1))
    if b['id'] in (16, 17, 18):
        ds = [int(x) for x in re.findall(r'\((\d+)\)', ''.join(b['doc']))]
        if ds != [q['n'] for q in b['q']]: err.append('bài 16–18: chỗ trống trong đoạn không khớp số câu')
if [b['id'] for b in bai] != list(range(1, 19)) or n0 != 220: err.append('cần 18 bài, 220 câu; đọc được %d bài, %d câu' % (len(bai), n0))

for e in dict.fromkeys(err): print('LỖI', e)
if err: sys.exit(1)
js = '''/* TẠO TỰ ĐỘNG bằng tools/tao-bai-tap-hsk6.py từ docs/HSK6-NGUON-BAI-TAP.txt. Không sửa tay.
   Đề, đáp án, giải thích, bản dịch đoạn văn: "Bài tập tổng hợp HSK6 (HSK 3.0)", cô Trần Mỹ Hạnh, meidaychinese.com.
   Nghĩa từng câu và các đáp án chấp nhận thêm (m) do web soạn. s: câu sửa đúng (bài 10); k: kiểu bài; kh: khung từ; a: đáp án; x: giải thích; v: nghĩa. */
window.BAITAP6 = [
''' + ',\n'.join('{' + ','.join('%s:%s' % (k, json.dumps(v, ensure_ascii=False, separators=(',', ':'))) for k, v in b.items() if k != 'q') + ',q:[\n' + ',\n'.join(json.dumps(q, ensure_ascii=False, separators=(',', ':')) for q in b['q']) + '\n]}' for b in bai) + '\n];\n'
print('%d bài, %d câu' % (len(bai), n0))
if '--chi-xem' in sys.argv:
    if not OUT.exists() or OUT.read_text(encoding='utf8') != js: sys.exit('LỖI js/data-baitap-hsk6.js chưa khớp nguồn, chạy lại không kèm --chi-xem')
    print('OK')
else: OUT.write_text(js, encoding='utf8'); print('Đã ghi js/data-baitap-hsk6.js')
