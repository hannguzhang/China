#!/usr/bin/env python3
"""Kiểm tra từ ngoài danh sách thẻ học (js/data-mo-rong.js).

- Mọi chữ Hán trong Hội thoại, Shadowing, Lượng từ, Ngữ pháp (kể cả phần chi tiết), dữ liệu đề, Đọc hiểu, Bài khóa tách được thành:
  thẻ học, chữ số, hoặc từ đã khai trong EXT_WORDS.
- EXT_WORDS không trùng với thẻ học HSK 1, đủ 5 cột, pinyin đủ số âm tiết.
- WORD_NOTES chỉ ghi cho thẻ học.
- Từ mở rộng đã thành thẻ HSK 2 (js/data-hsk2.js, bước 1b) được giữ trong EXT_WORDS: khi học HSK 1 chúng vẫn là từ mở rộng
  (gạch chấm), khi học HSK 2 là thẻ. Pinyin của hai nơi phải khớp.
- Bài khóa HSK 2 (bài 23 trở đi trong data-khoa.js) và câu mẫu của data-hsk2.js được tách từ bằng thẻ HSK 1, thẻ HSK 2
  và từ mở rộng; mọi phần khác (nội dung HSK 1) chỉ bằng thẻ HSK 1 và từ mở rộng như trước.
(Phần Pinyin dùng chữ làm mẫu âm nên không tính.)

Chạy: python3 tools/kiem-tra-tu-mo-rong.py   (thoát với mã 1 nếu có lỗi)
"""
import re, sys, json, pathlib

js = pathlib.Path(__file__).resolve().parent.parent / 'js'
rd = lambda f: (js / f).read_text(encoding='utf8')
core = [l.split('|')[0] for u in re.findall(r'\["[^"]*","[^"]*",`(.*?)`,`', rd('data-hsk1.js'), re.S) for l in u.strip().splitlines()]
core2 = {}
if (js / 'data-hsk2.js').exists():
    for u in re.findall(r'\["[^"]*","[^"]*",`(.*?)`,`', rd('data-hsk2.js'), re.S):
        for l in u.strip().splitlines(): core2[l.split('|')[0]] = l.split('|')
# HSK 3 (bước 1b, 11/12/2026): từ mở rộng nâng thành thẻ HSK 3 cũng giữ trong EXT_WORDS; chỉ so pinyin
core3 = {}
if (js / 'data-hsk3.js').exists():
    for u in re.findall(r'\["[^"]*","[^"]*",`(.*?)`,`', rd('data-hsk3.js'), re.S):
        for l in u.strip().splitlines(): core3[l.split('|')[0]] = l.split('|')
# HSK 4 (24/12/2026): như HSK 3, chỉ so pinyin
core4 = {}
if (js / 'data-hsk4.js').exists():
    for u in re.findall(r'\["[^"]*","[^"]*",`(.*?)`,`', rd('data-hsk4.js'), re.S):
        for l in u.strip().splitlines(): core4[l.split('|')[0]] = l.split('|')
# HSK 5 (25/12/2026): như HSK 4, chỉ so pinyin
core5 = {}
if (js / 'data-hsk5.js').exists():
    for u in re.findall(r'\["[^"]*","[^"]*",`(.*?)`,`', rd('data-hsk5.js'), re.S):
        for l in u.strip().splitlines(): core5[l.split('|')[0]] = l.split('|')
# HSK 6 (25/12/2026): như HSK 5
core6 = {}
if (js / 'data-hsk6.js').exists():
    for u in re.findall(r'\["[^"]*","[^"]*",`(.*?)`,`', rd('data-hsk6.js'), re.S):
        for l in u.strip().splitlines(): core6[l.split('|')[0]] = l.split('|')
ext_src = rd('data-mo-rong.js')
block = lambda n: re.search(n + r' = `\n(.*?)`', ext_src, re.S).group(1).strip().splitlines()
err, ext = [], {}
for l in block('EXT_WORDS'):
    c = l.split('|')
    if len(c) != 5 or c[4] not in ('mo', 'bo', 'np'): err.append('sai cột: ' + l); continue
    if c[0] in core: err.append('trùng thẻ học: ' + c[0])
    if c[0] in ext: err.append('khai hai lần: ' + c[0])
    if len(c[1].split()) != len(c[0]): err.append('pinyin lệch số âm tiết: ' + l)
    if c[0] in core2 and c[1].replace(' ', '') != core2[c[0]][1].replace(' ', ''):
        err.append('pinyin từ mở rộng %s (%s) khác thẻ HSK 2 (%s)' % (c[0], c[1], core2[c[0]][1]))
    if c[0] in core3 and c[1].replace(' ', '') != core3[c[0]][1].replace(' ', ''):
        err.append('pinyin từ mở rộng %s (%s) khác thẻ HSK 3 (%s)' % (c[0], c[1], core3[c[0]][1]))
    if c[0] in core4 and c[1].replace(' ', '') != core4[c[0]][1].replace(' ', ''):
        err.append('pinyin từ mở rộng %s (%s) khác thẻ HSK 4 (%s)' % (c[0], c[1], core4[c[0]][1]))
    if c[0] in core5 and c[1].replace(' ', '') != core5[c[0]][1].replace(' ', ''):
        err.append('pinyin từ mở rộng %s (%s) khác thẻ HSK 5 (%s)' % (c[0], c[1], core5[c[0]][1]))
    if c[0] in core6 and c[1].replace(' ', '') != core6[c[0]][1].replace(' ', ''):
        err.append('pinyin từ mở rộng %s (%s) khác thẻ HSK 6 (%s)' % (c[0], c[1], core6[c[0]][1]))
    ext[c[0]] = c
for l in block('WORD_NOTES'):
    if l.split('|')[0] not in core: err.append('ghi chú cho từ không phải thẻ học: ' + l.split('|')[0])
known = set(core) | set(ext)
known2 = known | set(core2)
DIG = set('零一二三四五六七八九十百')
used = set()

def seg(t, known=known):
    best = [(0, 0, [])] + [None] * len(t)
    for i in range(len(t)):
        if best[i] is None: continue
        m, n, w = best[i]
        opts = [(i + 1, t[i], 0 if t[i] in DIG or t[i] in known else 1)] + [(i + L, t[i:i + L], 0) for L in range(2, 6) if t[i:i + L] in known and i + L <= len(t)]
        for j, x, miss in opts:
            c = (m + miss, n + 1, w + [(x, miss)])
            if best[j] is None or c[:2] < best[j][:2]: best[j] = c
    return best[-1][2]

kraw = rd('data-khoa.js'); K = json.loads(kraw[kraw.index('window.KHOA = ') + 14:].rstrip().rstrip(';'))
khoa1 = json.dumps({n: k for n, k in K.items() if int(n) <= 22}, ensure_ascii=False)
khoa2 = json.dumps({n: k for n, k in K.items() if 22 < int(n) <= 32}, ensure_ascii=False)
khoa3 = json.dumps({n: k for n, k in K.items() if 32 < int(n) <= 50}, ensure_ascii=False)
khoa4 = json.dumps({n: k for n, k in K.items() if int(n) > 50}, ensure_ascii=False)
cau2 = '\n'.join(re.findall(r'`,`(.*?)`', rd('data-hsk2.js'), re.S)) if (js / 'data-hsk2.js').exists() else ''
extra = rd('data-extra.js')
between = lambda a, b: extra[extra.index(a):extra.index(b)]
shadow = rd('shadow.js'); shadow = shadow[shadow.index('const PASSAGES'):shadow.index('/* ---------- thư viện bài')]
parts = {'Lượng từ': between('window.MEASURE', '/* ===== Ngữ pháp'), 'Ngữ pháp': between('window.GRAMMAR', 'window.DIALOGS'), 'Hội thoại': between('window.DIALOGS', 'window.CHAR_RAD'),
         'Ngữ pháp 2': rd('data-gram2.js'), 'Ngữ pháp chi tiết': re.sub(r"'(Câu|Số|Đang|Tính)[^']*':\{", '', rd('data-gram-chitiet.js')), 'Shadowing': shadow,
         'Đề': rd('data-exam.js'), 'Bài khóa': khoa1, 'Đọc hiểu': rd('data-read.js'), 'Câu mẫu': '\n'.join(re.findall(r'`,`(.*?)`\]', rd('data-hsk1.js'), re.S)),
         'Ghi chú': re.search(r'WORD_NOTES = `(.*?)`', ext_src, re.S).group(1)}
g2 = rd('data-gram-hsk2.js') if (js / 'data-gram-hsk2.js').exists() else ''
if 'const C2=[' in g2: g2 = g2[g2.index('const C2=['):g2.index('/* cấp theo đề cương')]   # chỉ thẻ và phần chi tiết; cấp và bảng đối chiếu chép nguyên văn đề cương, không phải nội dung học
# tính từ lặp AABB (高高兴兴, 干干净净) của thẻ AB được tách như thẻ AB
g2 = re.sub(r'([㐀-鿿])\1([㐀-鿿])\2', lambda m: m.group(1) + m.group(2) if m.group(1) + m.group(2) in known2 else m.group(0), g2)
parts2 = {'Bài khóa HSK 2': khoa2, 'Câu mẫu HSK 2': cau2, 'Ngữ pháp HSK 2': g2}
# 3 module luyện riêng HSK 2 (Hội thoại, Đọc hiểu, Shadowing): kiểm tra chi tiết ở tools/kiem-tra-luyen-hsk2.py
for f, n in (('data-hoithoai-hsk2.js', 'Hội thoại HSK 2'), ('data-doc-hsk2.js', 'Đọc hiểu HSK 2'), ('data-shadow-hsk2.js', 'Shadowing HSK 2')):
    if (js / f).exists(): parts2[n] = rd(f)
# HSK 3 (bước ngữ pháp HSK 3): thẻ ngữ pháp và phần chi tiết tách bằng thẻ HSK 1–3 (bài cụ thể của từng câu do js/grammar.js kiểm tra)
known3 = known2 | set(core3)
g3 = rd('data-gram-hsk3.js') if (js / 'data-gram-hsk3.js').exists() else ''
if 'const C3=[' in g3: g3 = g3[g3.index('const C3=['):g3.index('/* cấp theo đề cương')]
g3 = re.sub(r'([㐀-鿿])\1([㐀-鿿])\2', lambda m: m.group(1) + m.group(2) if m.group(1) + m.group(2) in known3 else m.group(0), g3)
parts3 = {'Ngữ pháp HSK 3': g3} if g3 else {}
parts3['Bài khóa HSK 3'] = khoa3   # bài khóa HSK 3 (bước 2): tách bằng thẻ HSK 1–3; bài cụ thể do tools/kiem-tra-bai-khoa.py kiểm
# 3 module luyện HSK 3 (kiểm tra chi tiết ở tools/kiem-tra-luyen-hsk2.py --cap 3)
for f, n in (('data-hoithoai-hsk3.js', 'Hội thoại HSK 3'), ('data-doc-hsk3.js', 'Đọc hiểu HSK 3'), ('data-shadow-hsk3.js', 'Shadowing HSK 3')):
    if (js / f).exists(): parts3[n] = rd(f)
# HSK 4 (bước 2): thẻ ngữ pháp và phần chi tiết tách bằng thẻ HSK 1–4 (bài cụ thể do tools/tao-ngu-phap-hsk4.py kiểm)
known4 = known3 | set(core4)
g4 = rd('data-gram-hsk4.js') if (js / 'data-gram-hsk4.js').exists() else ''
if 'const C4=[' in g4: g4 = g4[g4.index('const C4=['):g4.index('/* cấp theo đề cương')]
parts4 = {'Ngữ pháp HSK 4': g4} if g4 else {}
# 3 module luyện HSK 4 (bước 7; kiểm tra chi tiết ở tools/kiem-tra-luyen-hsk2.py --cap 4)
for f, n in (('data-hoithoai-hsk4.js', 'Hội thoại HSK 4'), ('data-doc-hsk4.js', 'Đọc hiểu HSK 4'), ('data-shadow-hsk4.js', 'Shadowing HSK 4')):
    if (js / f).exists(): parts4[n] = rd(f)
parts4['Bài khóa HSK 4'] = khoa4   # bước 4: bài cụ thể do tools/kiem-tra-bai-khoa.py kiểm
# bài tập HSK 4 (bước 3): bỏ dòng chú thích đầu file; lựa chọn cố ý sai của đề (一分之五, 一遍读) vẫn tách được
bt4 = rd('data-baitap-hsk4.js') if (js / 'data-baitap-hsk4.js').exists() else ''
if bt4:
    # mỗi câu một dòng JSON; bỏ đáp án chấp nhận thêm (m) vì không hiện trên trang
    bt4 = '\n'.join(json.dumps({k: v for k, v in json.loads(l.rstrip(',')).items() if k != 'm'}, ensure_ascii=False) if l.startswith('{"n"') else l
                    for l in bt4[bt4.index('window.BAITAP4'):].splitlines())
    parts4['Bài tập HSK 4'] = re.sub(r'([㐀-鿿])\1([㐀-鿿])\2', lambda m: m.group(1) + m.group(2) if m.group(1) + m.group(2) in known4 else m.group(0), bt4)
# HSK 5 (bước 2): như HSK 4; bài cụ thể do tools/tao-ngu-phap-hsk5.py kiểm
known5 = known4 | set(core5)
g5 = rd('data-gram-hsk5.js') if (js / 'data-gram-hsk5.js').exists() else ''
if 'const C5=[' in g5: g5 = g5[g5.index('const C5=['):g5.index('/* cấp theo đề cương')]
parts5 = {'Ngữ pháp HSK 5': g5} if g5 else {}
# bài tập HSK 5 (bước 3): như HSK 4; lời giải thích của câu 31–40 nói về cách đọc từng chữ (似, 答, 角) nên không tách từ
bt5 = rd('data-baitap-hsk5.js') if (js / 'data-baitap-hsk5.js').exists() else ''
if bt5:
    parts5['Bài tập HSK 5'] = '\n'.join(json.dumps({k: v for k, v in json.loads(l.rstrip(',')).items() if k != 'm' and not (k == 'x' and '"o":["' in l and re.match(r'\{"n":(3[1-9]|40),', l))}, ensure_ascii=False) if l.startswith('{"n"') else l
                                        for l in bt5[bt5.index('window.BAITAP5'):].splitlines())
# 3 module luyện HSK 5 (bước 7; kiểm tra chi tiết ở tools/kiem-tra-luyen-hsk2.py --cap 5)
for f, n in (('data-hoithoai-hsk5.js', 'Hội thoại HSK 5'), ('data-doc-hsk5.js', 'Đọc hiểu HSK 5'), ('data-shadow-hsk5.js', 'Shadowing HSK 5')):
    if (js / f).exists(): parts5[n] = rd(f)
# bài khóa HSK 5, HSK 6 (bước 4): mỗi cấp một file riêng; bài cụ thể do tools/kiem-tra-bai-khoa.py kiểm
if (js / 'data-khoa-hsk5.js').exists():
    k5 = rd('data-khoa-hsk5.js'); parts5['Bài khóa HSK 5'] = k5[k5.index('Object.assign(window.KHOA'):]
# HSK 6 (bước 2): như HSK 5
known6 = known5 | set(core6)
g6 = rd('data-gram-hsk6.js') if (js / 'data-gram-hsk6.js').exists() else ''
if 'const C6=[' in g6: g6 = g6[g6.index('const C6=['):g6.index('/* cấp theo đề cương')]
parts6 = {'Ngữ pháp HSK 6': g6} if g6 else {}
# bài tập HSK 6 (bước 3): như HSK 5; lời giải thích của câu 36–45 nói về cách đọc từng chữ nên không tách từ
bt6 = rd('data-baitap-hsk6.js') if (js / 'data-baitap-hsk6.js').exists() else ''
if bt6:
    bt6 = '\n'.join(json.dumps({k: v for k, v in json.loads(l.rstrip(',')).items() if k != 'm' and not (k == 'x' and re.match(r'\{"n":(3[6-9]|4[0-5]),', l))}, ensure_ascii=False) if l.startswith('{"n"') else l
                    for l in bt6[bt6.index('window.BAITAP6'):].splitlines())
    parts6['Bài tập HSK 6'] = re.sub(r'([㐀-鿿])\1([㐀-鿿])\2', lambda m: m.group(1) + m.group(2) if m.group(1) + m.group(2) in known6 else m.group(0), bt6)
if (js / 'data-khoa-hsk6.js').exists():
    k6 = rd('data-khoa-hsk6.js'); parts6['Bài khóa HSK 6'] = k6[k6.index('Object.assign(window.KHOA'):]
for name, txt in list(parts.items()) + list(parts2.items()) + list(parts3.items()) + list(parts4.items()) + list(parts5.items()) + list(parts6.items()):
    kn = known6 if name in parts6 else known5 if name in parts5 else known4 if name in parts4 else known3 if name in parts3 else known2 if name in parts2 else known
    for run in re.findall('[㐀-鿿][㐀-鿿 ]*', txt):
        for w, miss in seg(run.replace(' ', ''), kn):
            if miss and w != '儿': err.append(f'{name}: "{w}" chưa phân loại — {run.strip()}')
            elif w in ext: used.add(w)
print(f'{len(core)} từ cốt lõi, {len(ext)} từ ngoài danh sách, {len(block("WORD_NOTES"))} ghi chú')
for w in ext:
    if w not in used: err.append('khai nhưng không dùng ở đâu: ' + w)
len2 = [h for h in ext if h in core2]
if len2: print(f'{len(len2)} từ mở rộng nay là thẻ HSK 2 (vẫn là từ mở rộng khi học HSK 1): ' + ' '.join(len2))
for e in dict.fromkeys(err): print('LỖI', e)
if err: sys.exit(1)
print('OK: mọi từ xuất hiện đều đã phân loại, không từ mở rộng nào lẫn vào thẻ học.')
