#!/usr/bin/env python3
"""Kiểm tra từ ngoài danh sách 506 từ (js/data-mo-rong.js).

- Mọi chữ Hán trong Hội thoại, Shadowing, Lượng từ, Ngữ pháp (kể cả phần chi tiết), dữ liệu đề, Đọc hiểu, Bài khóa tách được thành:
  từ trong 506 từ, chữ số, hoặc từ đã khai trong EXT_WORDS.
- EXT_WORDS không trùng với 506 từ, đủ 5 cột, pinyin đủ số âm tiết.
- WORD_NOTES chỉ ghi cho từ trong 506 từ.
(Phần Pinyin dùng chữ làm mẫu âm nên không tính.)

Chạy: python3 tools/kiem-tra-tu-mo-rong.py   (thoát với mã 1 nếu có lỗi)
"""
import re, sys, pathlib

js = pathlib.Path(__file__).resolve().parent.parent / 'js'
rd = lambda f: (js / f).read_text(encoding='utf8')
core = [l.split('|')[0] for u in re.findall(r'\["[^"]*","[^"]*",`(.*?)`,`', rd('data-hsk1.js'), re.S) for l in u.strip().splitlines()]
ext_src = rd('data-mo-rong.js')
block = lambda n: re.search(n + r' = `\n(.*?)`', ext_src, re.S).group(1).strip().splitlines()
err, ext = [], {}
for l in block('EXT_WORDS'):
    c = l.split('|')
    if len(c) != 5 or c[4] not in ('mo', 'bo', 'np'): err.append('sai cột: ' + l); continue
    if c[0] in core: err.append('trùng 506 từ: ' + c[0])
    if c[0] in ext: err.append('khai hai lần: ' + c[0])
    if len(c[1].split()) != len(c[0]): err.append('pinyin lệch số âm tiết: ' + l)
    ext[c[0]] = c
for l in block('WORD_NOTES'):
    if l.split('|')[0] not in core: err.append('ghi chú cho từ ngoài 506: ' + l.split('|')[0])
known = set(core) | set(ext)
DIG = set('零一二三四五六七八九十百')
used = set()

def seg(t):
    best = [(0, 0, [])] + [None] * len(t)
    for i in range(len(t)):
        if best[i] is None: continue
        m, n, w = best[i]
        opts = [(i + 1, t[i], 0 if t[i] in DIG or t[i] in known else 1)] + [(i + L, t[i:i + L], 0) for L in range(2, 6) if t[i:i + L] in known and i + L <= len(t)]
        for j, x, miss in opts:
            c = (m + miss, n + 1, w + [(x, miss)])
            if best[j] is None or c[:2] < best[j][:2]: best[j] = c
    return best[-1][2]

extra = rd('data-extra.js')
between = lambda a, b: extra[extra.index(a):extra.index(b)]
shadow = rd('shadow.js'); shadow = shadow[shadow.index('const PASSAGES'):shadow.index('/* ---------- thư viện bài')]
parts = {'Lượng từ': between('window.MEASURE', '/* ===== Ngữ pháp'), 'Ngữ pháp': between('window.GRAMMAR', 'window.DIALOGS'), 'Hội thoại': between('window.DIALOGS', 'window.CHAR_RAD'),
         'Ngữ pháp 2': rd('data-gram2.js'), 'Ngữ pháp chi tiết': re.sub(r"'(Câu|Số|Đang|Tính)[^']*':\{", '', rd('data-gram-chitiet.js')), 'Shadowing': shadow,
         'Đề': rd('data-exam.js'), 'Bài khóa': rd('data-khoa.js'), 'Đọc hiểu': rd('data-read.js'), 'Câu mẫu': '\n'.join(re.findall(r'`,`(.*?)`\]', rd('data-hsk1.js'), re.S)),
         'Ghi chú': re.search(r'WORD_NOTES = `(.*?)`', ext_src, re.S).group(1)}
for name, txt in parts.items():
    for run in re.findall('[㐀-鿿][㐀-鿿 ]*', txt):
        for w, miss in seg(run.replace(' ', '')):
            if miss and w != '儿': err.append(f'{name}: "{w}" chưa phân loại — {run.strip()}')
            elif w in ext: used.add(w)
print(f'{len(core)} từ cốt lõi, {len(ext)} từ ngoài danh sách, {len(block("WORD_NOTES"))} ghi chú')
for w in ext:
    if w not in used: err.append('khai nhưng không dùng ở đâu: ' + w)
for e in dict.fromkeys(err): print('LỖI', e)
if err: sys.exit(1)
print('OK: mọi từ xuất hiện đều đã phân loại, không từ mở rộng nào lẫn vào 506 từ.')
