#!/usr/bin/env python3
"""Kiểm tra dữ liệu đề thi thử HSK 3 (js/data-exam-hsk3.js), bước 6 HSK 3 đợt 4.

Kiểm tra:
  - mọi từ trong câu thuộc từ vựng thi HSK 1–3 của đề cương (cấp 1, 2 hoặc 3 trong js/data-cap30.js),
    tên riêng 大明 小文 王, số đếm; từ ghép được nhận nếu tách được thành các từ đó;
  - 书写字 HSK 3 có đúng 150 chữ khác nhau, không trùng 100 chữ HSK 1–2 (EXAM2.SHUXIE);
  - Nghe P1: từ có hình thuộc từ vựng thi, có emoji, emoji không trùng; mỗi hội thoại chứa đúng một từ có hình của kho;
  - Nghe P2–P3 và Đọc P3: đúng số lượt, đúng một câu hỏi (hai với đoạn dài), 3 đáp án khác nhau,
    câu hỏi không dùng 他/她 đứng riêng;
  - Đọc P1: đủ 7 trường, có ít nhất 6 loại câu hỏi;
  - Đọc P2: đúng một chỗ [ ] ở chữ và pinyin, loại từ hợp lệ, ít nhất 6 loại; hội thoại có " ‖ " khớp ở chữ, pinyin, nghĩa;
  - Viết P1: đúng một chữ trong [ ] thuộc 150 书写字 HSK 3; Viết P2: câu mẫu chứa từ cho sẵn;
  - kho nào cũng đủ câu cho ít nhất một đề.
Chạy: python3 tools/kiem-tra-de-hsk3.py   (thoát mã 1 nếu có lỗi)
"""
import re, sys, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = (ROOT / 'js' / 'data-exam-hsk3.js').read_text(encoding='utf-8')
CAP = (ROOT / 'js' / 'data-cap30.js').read_text(encoding='utf-8')
EX2 = (ROOT / 'js' / 'data-exam-hsk2.js').read_text(encoding='utf-8')
EMO = (ROOT / 'js' / 'data-emoji.js').read_text(encoding='utf-8')

lv = re.search(r'LV:\s*`(.*?)`', CAP, re.S).group(1)
WL = {l.split('|')[0] for l in lv.strip().split('\n') if l.strip() and l.split('|')[1] in ('1', '2', '3')}
WL |= {'大明', '小文', '王'}
NUM = re.compile(r'^[零一二三四五六七八九十百千万两]+$')
PUNCT = re.compile(r'[。？！，、：；“”"‖]')
EMOJI = {}
for l in re.search(r'`(.*?)`', EMO, re.S).group(1).strip().split('\n'):
    p = l.split()
    if len(p) > 1: EMOJI[p[0]] = ' '.join(p[1:])

def ok_word(t): return t in WL or bool(NUM.match(t))
def ok_tok(t):
    if ok_word(t): return True
    ok = [True] + [False] * len(t)
    for i in range(1, len(t) + 1):
        for j in range(max(0, i - 4), i):
            if ok[j] and ok_word(t[j:i]): ok[i] = True; break
    return ok[len(t)]

err, cnt = [], {}
def check_text(sec, h):
    for t in PUNCT.sub(' ', re.sub(r'[\[\]]', '', h)).split():
        if not ok_tok(t): err.append(f'{sec}: "{t}" không thuộc từ vựng thi HSK 1–3 ({h})')
def check_line(sec, parts):
    if len(parts) < 3 or not all(x.strip() for x in parts[:3]):
        err.append(f'{sec}: thiếu chữ, pinyin hoặc nghĩa: {"|".join(parts)}'); return
    check_text(sec, parts[0])
def block(name):
    m = re.search(rf'\n{name}:\s*`(.*?)`', SRC, re.S)
    if not m: err.append(f'Không tìm thấy phần {name}'); return ''
    return m.group(1)
lines = lambda name: [l.strip() for l in block(name).strip().split('\n') if l.strip()]

# 书写字
sx = re.search(r"SHUXIE:\s*'([^']*)'", SRC).group(1)
SX = set(sx)
sx2 = set(re.search(r"SHUXIE:\s*'([^']*)'", EX2).group(1))
if len(sx) != 150 or len(SX) != 150: err.append(f'SHUXIE: có {len(SX)} chữ khác nhau, cần 150')
if SX & sx2: err.append(f'SHUXIE: trùng chữ HSK 1–2: {"".join(sorted(SX & sx2))}')

# Nghe P1
L1 = lines('L1'); cnt['L1'] = len(L1)
keys = [l.split('|')[0] for l in L1]
seenE = {}
for l in L1:
    f = l.split('|')
    if len(f) != 7: err.append(f'L1: sai số trường: {l}'); continue
    k = f[0]
    if not ok_word(k): err.append(f'L1: từ có hình {k} không thuộc từ vựng thi')
    e = EMOJI.get(k)
    if not e: err.append(f'L1: {k} chưa có emoji')
    elif e in seenE: err.append(f'L1: {k} và {seenE[e]} cùng hình {e}')
    else: seenE[e] = k
    check_line('L1', f[1:4]); check_line('L1', f[4:7])
    toks = PUNCT.sub(' ', f[1] + ' ' + f[4]).split()
    hit = {x for x in keys if x in toks}
    if hit != {k}: err.append(f'L1 ({k}): hội thoại cần chứa đúng một từ có hình của kho, thấy {sorted(hit)}')
if len(set(keys)) != len(keys): err.append('L1: từ có hình bị trùng')

# khối hỏi – đáp (NGHE, DOC)
def blocks(name, kinds):
    out = []
    for b in re.split(r'\n## ', '\n' + block(name).strip())[1:]:
        head, *rest = b.strip().split('\n')
        if head.strip() not in kinds: err.append(f'{name}: loại khối lạ "{head}"'); continue
        out.append((head.strip(), [x.strip() for x in rest if x.strip()]))
    return out
def check_qa(sec, rows, nq):
    qs = []
    for r in rows:
        if r[0] in '?+-':
            f = r[1:].strip().split('|')
            check_line(sec, f)
            if r[0] == '?': qs.append([f[0], []])
            elif qs: qs[-1][1].append((r[0], f[0]))
            else: err.append(f'{sec}: đáp án trước câu hỏi')
    if len(qs) != nq: err.append(f'{sec}: cần {nq} câu hỏi, có {len(qs)}')
    for q, a in qs:
        if [s for s, _ in a] != ['+', '-', '-'] or len({x for _, x in a}) != 3:
            err.append(f'{sec}: câu hỏi "{q}" cần 1 đáp án đúng rồi 2 đáp án sai, khác nhau')
        if re.search(r'(^|\s)[他她](\s|$)', q): err.append(f'{sec}: câu hỏi dùng 他/她: {q}')
    return [q for q, _ in qs]

NG = blocks('NGHE', ('hoi2', 'hoi4', 'cau'))
for k in ('hoi2', 'hoi4', 'cau'): cnt['NGHE ' + k] = sum(1 for h, _ in NG if h == k)
for i, (h, rows) in enumerate(NG, 1):
    sec = f'NGHE khối {i} ({h})'
    talk = [r for r in rows if r[0] not in '?+-']
    want = {'hoi2': 2, 'hoi4': 4, 'cau': 1}[h]
    if len(talk) != want: err.append(f'{sec}: cần {want} lượt lời, có {len(talk)}')
    for j, r in enumerate(talk):
        f = r.split('|')
        role = f[0]
        exp = '' if h == 'cau' else 'AB'[j % 2]
        if role != exp: err.append(f'{sec}: lượt {j+1} cần vai "{exp}", thấy "{role}"')
        check_line(sec, f[1:])
    check_qa(sec, rows, 1)

DOC = blocks('DOC', ('ngan', 'dai'))
for k in ('ngan', 'dai'): cnt['DOC ' + k] = sum(1 for h, _ in DOC if h == k)
for i, (h, rows) in enumerate(DOC, 1):
    sec = f'DOC khối {i} ({h})'
    body = [r for r in rows if r[0] not in '?+-']
    if len(body) != 1 or not body[0].startswith('|'): err.append(f'{sec}: cần đúng một dòng đoạn văn bắt đầu bằng "|"')
    else: check_line(sec, body[0][1:].split('|'))
    check_qa(sec, rows, 1 if h == 'ngan' else 2)

# Đọc P1
R1 = lines('R1'); cnt['R1'] = len(R1)
for l in R1:
    f = l.split('|')
    if len(f) != 7: err.append(f'R1: sai số trường: {l}'); continue
    check_line('R1', f[1:4]); check_line('R1', f[4:7])
if len({l.split('|')[0] for l in R1}) < 6: err.append('R1: cần ít nhất 6 loại câu hỏi')
if len({l.split('|')[1] for l in R1}) != len(R1): err.append('R1: câu hỏi bị trùng')

# Đọc P2
CATS = {'n', 'v', 'a', 'm', 'adv', 'p', 'c', 't'}
for name, dlg in (('R2S', False), ('R2D', True)):
    R = lines(name); cnt[name] = len(R)
    for l in R:
        f = l.split('|')
        if len(f) != 5: err.append(f'{name}: sai số trường: {l}'); continue
        cat, h, p, m, x = f
        if cat not in CATS: err.append(f'{name}: loại {cat} không hợp lệ')
        if len(re.findall(r'\[[^\]]+\]', h)) != 1 or len(re.findall(r'\[[^\]]+\]', p)) != 1:
            err.append(f'{name}: cần đúng một từ trong [ ] ở chữ và pinyin: {h}')
        w = re.search(r'\[([^\]]+)\]', h)
        if w and re.sub(r'\[[^\]]+\]', '', h).replace(' ', '').find(w.group(1)) >= 0:
            err.append(f'{name}: từ cần điền {w.group(1)} còn xuất hiện ở chỗ khác trong câu: {h}')
        if dlg and not (h.count('‖') == p.count('‖') == m.count('‖') == 1):
            err.append(f'{name}: cần đúng một " ‖ " ở chữ, pinyin và nghĩa: {l}')
        check_line(name, [h, p, m])
        for t in x.split():
            if not ok_tok(t): err.append(f'{name}: từ {t} ở cột cuối không thuộc từ vựng thi')
    if len({l.split('|')[0] for l in R}) < 6: err.append(f'{name}: cần ít nhất 6 loại từ')
    ws = [re.search(r'\[([^\]]+)\]', l.split('|')[1]).group(1) for l in R if '[' in l]
    if len(set(ws)) != len(ws): err.append(f'{name}: từ cần điền bị trùng')

# Viết P1
W1 = lines('W1'); cnt['W1'] = len(W1)
for l in W1:
    f = l.split('|')
    b = re.findall(r'\[([^\]]+)\]', f[0])
    if len(b) != 1 or len(b[0]) != 1 or b[0] not in SX: err.append(f'W1: cần đúng một chữ trong [ ] thuộc 150 书写字 HSK 3: {f[0]}')
    if len(f) < 2 or len(re.findall(r'\[[^\]]+\]', f[1])) != 1: err.append(f'W1: pinyin cần đúng một chỗ [ ]: {l}')
    check_line('W1', f)
c1 = [re.findall(r'\[([^\]]+)\]', l)[0] for l in W1 if '[' in l]
if len(set(c1)) != len(c1): err.append('W1: chữ cần viết bị trùng')

# Viết P2
W2 = lines('W2'); cnt['W2'] = len(W2)
for l in W2:
    f = l.split('|')
    if len(f) != 6: err.append(f'W2: sai số trường: {l}'); continue
    if not ok_tok(f[0]): err.append(f'W2: từ {f[0]} không thuộc từ vựng thi')
    if f[0] not in f[3].replace(' ', ''): err.append(f'W2: câu mẫu không chứa {f[0]}: {f[3]}')
    check_line('W2', f[3:6])

# đủ cho một đề 70 câu
NEED = {'L1': 12, 'NGHE hoi2': 5, 'NGHE hoi4': 5, 'NGHE cau': 10, 'R1': 12, 'R2S': 6, 'R2D': 6,
        'DOC ngan': 6, 'DOC dai': 2, 'W1': 5, 'W2': 5}
for k, n in NEED.items():
    if cnt.get(k, 0) < n: err.append(f'{k}: có {cnt.get(k, 0)}, một đề cần ít nhất {n}')

print('Dữ liệu đề thi thử HSK 3:', ', '.join(f'{k} {v}' for k, v in cnt.items()), f'· 书写字 {len(SX)} chữ · danh sách từ {len(WL)} mục')
if err:
    print(f'{len(err)} lỗi:')
    for e in err: print(' -', e)
    sys.exit(1)
print('Không có lỗi.')
