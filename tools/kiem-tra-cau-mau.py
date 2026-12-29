#!/usr/bin/env python3
"""Kiểm tra câu mẫu trong js/data-hsk1.js (bài 1–22), js/data-hsk2.js (HSK 2, bài 23 trở đi) js/data-hsk3.js (HSK 3), js/data-hsk4.js (HSK 4) và js/data-hsk5.js (HSK 5, nếu có).

- Mỗi câu chỉ dùng từ của bài đó và các bài trước (không dùng từ của bài sau, không dùng từ ngoài danh sách).
  Câu HSK 2 dùng được mọi thẻ HSK 1 (đã học ở cấp trước) và thẻ HSK 2 của bài đó và các bài trước; HSK 3 tương tự.
- Từ nào cũng có ít nhất một câu ví dụ (chữ đơn như 们, 爸 được tính nếu nằm trong một từ ghép của câu).

Chạy: python3 tools/kiem-tra-cau-mau.py   (thoát với mã 1 nếu có lỗi)
"""
import re, sys, pathlib

JS = pathlib.Path(__file__).resolve().parent.parent / 'js'
PAT = r'\["([^"]*)","[^"]*",`(.*?)`,`(.*?)`(?:,"[^"]*")?\]'
units = re.findall(PAT, (JS / 'data-hsk1.js').read_text(encoding='utf8'), re.S)
n1 = len(units)
n2 = 0
if (JS / 'data-hsk2.js').exists():
    units += re.findall(PAT, (JS / 'data-hsk2.js').read_text(encoding='utf8'), re.S)
    n2 = len(units) - n1
if (JS / 'data-hsk3.js').exists():
    units += re.findall(PAT, (JS / 'data-hsk3.js').read_text(encoding='utf8'), re.S)
n3 = len(units) - n1 - n2
if (JS / 'data-hsk4.js').exists():
    units += re.findall(PAT, (JS / 'data-hsk4.js').read_text(encoding='utf8'), re.S)
n4 = len(units) - n1 - n2 - n3
if (JS / 'data-hsk5.js').exists():
    units += re.findall(PAT, (JS / 'data-hsk5.js').read_text(encoding='utf8'), re.S)
n5 = len(units) - n1 - n2 - n3 - n4
if (JS / 'data-hsk6.js').exists():
    units += re.findall(PAT, (JS / 'data-hsk6.js').read_text(encoding='utf8'), re.S)
first, errors = {}, []
for i, (_, words, _) in enumerate(units, 1):
    for line in words.strip().splitlines():
        first.setdefault(line.split('|')[0].strip(), i)
tokens_all = []
for i, (title, _, sents) in enumerate(units, 1):
    for line in sents.strip().splitlines():
        s = line.split('|')[0]
        toks = re.sub(r'[，。？！、：]', ' ', s).split()
        tokens_all += toks
        for t in toks:
            if t not in first:
                errors.append(f'Bài {i}: "{t}" không có trong danh sách thẻ học — {s}')
            elif first[t] > i:
                errors.append(f'Bài {i}: "{t}" là từ của bài {first[t]} — {s}')
exact = set(tokens_all)
missing = [w for w in first if w not in exact and not (len(w) == 1 and any(w in t for t in exact))]
print(f'{len(units)} bài (HSK 1: {n1}, HSK 2: {n2}, HSK 3: {n3}, HSK 4: {n4}, HSK 5: {n5}, HSK 6: {len(units) - n1 - n2 - n3 - n4 - n5}), {len(first)} từ, {sum(len(u[2].strip().splitlines()) for u in units)} câu mẫu')
for e in errors: print('LỖI', e)
if missing: print('Từ chưa có câu ví dụ:', ' '.join(missing))
if errors or missing: sys.exit(1)
print('OK: mọi câu chỉ dùng từ đã học, mọi từ đều có câu ví dụ.')
