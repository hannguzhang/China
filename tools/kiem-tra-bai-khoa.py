#!/usr/bin/env python3
"""Kiểm tra bài khóa và câu hỏi bài khóa trong js/data-khoa.js.

- Mọi từ trong bài khóa, câu hỏi và lựa chọn đều đã học đến bài đó (số ghép như 十二, 一百零七 tính theo từng chữ số),
  hoặc là từ mở rộng đã khai trong EXT_WORDS (js/data-mo-rong.js). Đây là danh sách có kiểm soát: mỗi từ ở đó có pinyin,
  nghĩa, hiện gạch chấm khi bấm và không vào SRS; muốn dùng từ ngoài 506 từ thì phải khai ở đó trước (và qua
  tools/kiem-tra-tu-mo-rong.py), nếu không vẫn báo lỗi. Cuối báo cáo in số lần dùng từng từ mở rộng để theo dõi.
- Mọi từ mới của bài xuất hiện trong ít nhất một bài khóa của bài (chữ đơn như 们, 奶 được tính nếu nằm trong từ ghép).
- Đúng định dạng: dòng có 4 phần, vai A/B/trống, pinyin đủ số âm tiết; câu hỏi có 3 lựa chọn khác nhau, e trỏ đúng dòng có thật.
- Mỗi câu hỏi có giải thích x = {y: vì sao đúng, n: [vì sao lựa chọn 2 sai, vì sao lựa chọn 3 sai], g: từ vựng, ngữ pháp}.

Chạy: python3 tools/kiem-tra-bai-khoa.py   (thoát với mã 1 nếu có lỗi)
"""
import re, sys, json, pathlib

root = pathlib.Path(__file__).resolve().parent.parent / 'js'
units = re.findall(r'\["([^"]*)","[^"]*",`(.*?)`,`(.*?)`\]', (root / 'data-hsk1.js').read_text(encoding='utf8'), re.S)
first = {}
for i, (_, words, _) in enumerate(units, 1):
    for line in words.strip().splitlines():
        first.setdefault(line.split('|')[0].strip(), i)
ext_src = (root / 'data-mo-rong.js').read_text(encoding='utf8')
ext_block = re.search(r'window\.EXT_WORDS\s*=\s*`(.*?)`', ext_src, re.S).group(1)
EXT = {l.split('|')[0].strip() for l in ext_block.strip().splitlines() if '|' in l}
ext_used = {}
raw = (root / 'data-khoa.js').read_text(encoding='utf8')
K = json.loads(raw[raw.index('window.KHOA = ') + len('window.KHOA = '):].rstrip().rstrip(';'))

DIGITS = '零一二三四五六七八九十百'
VOWEL = re.compile('[aeiouüāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]+', re.I)
errors, ntext, nq = [], 0, 0
toks = lambda s: re.sub(r'[，。？！、：]', ' ', s).split()

def check(n, s, where):
    """Các từ trong chuỗi s phải đã học đến bài n."""
    for t in toks(s):
        if t not in first and all(c in DIGITS for c in t):
            late = [c for c in t if first[c] > n]
            if late: errors.append(f'Bài {n} ({where}): "{t}" có chữ số học ở bài {first[late[0]]}')
        elif t not in first and t in EXT:
            ext_used[t] = ext_used.get(t, 0) + 1
        elif t not in first:
            errors.append(f'Bài {n} ({where}): "{t}" không có trong danh sách 506 từ — {s}')
        elif first[t] > n:
            errors.append(f'Bài {n} ({where}): "{t}" là từ của bài {first[t]} — {s}')

def pinyin(n, han, py, where):
    """Số âm tiết pinyin phải bằng số chữ Hán (儿 viết liền vào âm tiết trước)."""
    chars = re.findall('[㐀-鿿]', re.sub('(?<=[哪那这会点孩块事条下玩])儿', '', han))
    syl = [s for w in re.split(r"[\s']+", py) for s in VOWEL.findall(w)]
    if '?' in re.sub(r'\?(?=\s|$)', '', py) or len(syl) != len(chars):
        errors.append(f'Bài {n} ({where}): {len(chars)} chữ nhưng {len(syl)} âm tiết — {han} / {py}')

for n in range(1, len(units) + 1):
    k = K.get(str(n))
    if not k or not k['texts']:
        errors.append(f'Bài {n}: chưa có bài khóa'); continue
    used = []
    for ti, t in enumerate(k['texts']):
        ntext += 1
        for li, line in enumerate(t['lines']):
            p = line.split('|'); where = f'bài khóa {ti + 1} dòng {li + 1}'
            if len(p) != 4 or p[0] not in ('A', 'B', '') or not all(x.strip() for x in p[1:]):
                errors.append(f'Bài {n} ({where}): sai định dạng — {line}'); continue
            check(n, p[1], where); pinyin(n, p[1], p[2], where); used += toks(p[1])
    used = set(used)
    missing = [w for w, u in first.items() if u == n and w not in used and not (len(w) == 1 and any(w in t for t in used))]
    if missing: errors.append(f'Bài {n}: từ mới chưa có trong bài khóa nào: ' + ' '.join(missing))
    for qi, q in enumerate(k['qs']):
        nq += 1; where = f'câu hỏi {qi + 1}'
        zh, py, vi = (q['q'].split('|') + ['', ''])[:3]
        check(n, zh, where)
        if zh: pinyin(n, zh, py, where)
        if not vi.strip(): errors.append(f'Bài {n} ({where}): thiếu nghĩa')
        opts = [o.split('|') for o in q['o']]
        if len(opts) != 3 or len({o[0] for o in opts}) != 3: errors.append(f'Bài {n} ({where}): cần 3 lựa chọn khác nhau')
        for o in opts: check(n, o[0], where); pinyin(n, o[0], o[1], where)
        x = q.get('x') or {}
        if not (isinstance(x.get('y'), str) and x['y'].strip() and isinstance(x.get('g'), str) and x['g'].strip()
                and isinstance(x.get('n'), list) and len(x['n']) == 2 and all(isinstance(t, str) and t.strip() for t in x['n'])):
            errors.append(f'Bài {n} ({where}): thiếu giải thích x (y, n gồm 2 ý, g)')
        a, b = q['e']
        if not (0 <= a < len(k['texts']) and 0 <= b < len(k['texts'][a]['lines'])):
            errors.append(f'Bài {n} ({where}): e = {q["e"]} không trỏ tới dòng nào')

print(f'{len(units)} bài, {ntext} bài khóa, {nq} câu hỏi')
if ext_used: print('Từ mở rộng (EXT_WORDS) đã dùng: ' + ', '.join(f'{w} ×{c}' for w, c in sorted(ext_used.items(), key=lambda a: -a[1])))
for e in errors: print('LỖI', e)
if errors: sys.exit(1)
print('OK: bài khóa và câu hỏi chỉ dùng từ đã học hoặc từ mở rộng đã khai, mọi từ mới đều có trong bài khóa của bài, mọi câu hỏi có giải thích.')
