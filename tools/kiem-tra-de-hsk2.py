#!/usr/bin/env python3
"""Kiểm tra dữ liệu đề mô phỏng HSK 2 (js/data-exam-hsk2.js), bước 6 HSK 2.

Kiểm tra:
  - mọi từ trong câu soạn riêng thuộc từ vựng thi HSK 1 + HSK 2 của đề cương (cấp 1 hoặc 2 trong
    js/data-cap30.js), tên riêng 大明 小文 王, số đếm; từ ghép được nhận nếu tách được thành các từ đó;
  - mỗi câu có đủ chữ|pinyin|nghĩa; câu nghe P3 và đọc P4 có đúng 3 đáp án khác nhau;
  - 书写字 có đúng 100 chữ, khớp danh sách trong đề cương (đã chép tay vào file);
  - Viết P1: chữ thuộc 书写字, từ chứa chữ; Viết P2: đúng một chữ trong [ ] thuộc 书写字, pinyin có [ ];
  - Đọc P2: đúng một từ trong [ ] ở chữ và pinyin, loại từ hợp lệ, có ít nhất 6 loại.
Chạy: python3 tools/kiem-tra-de-hsk2.py   (thoát mã 1 nếu có lỗi)
"""
import re, sys, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = (ROOT / 'js' / 'data-exam-hsk2.js').read_text(encoding='utf-8')
CAP = (ROOT / 'js' / 'data-cap30.js').read_text(encoding='utf-8')

lv = re.search(r'LV:\s*`(.*?)`', CAP, re.S).group(1)
WL = {l.split('|')[0] for l in lv.strip().split('\n') if l.strip() and l.split('|')[1] in ('1', '2')}
WL |= {'大明', '小文', '王'}
NUM = re.compile(r'^[零一二三四五六七八九十百千万两]+$')
PUNCT = re.compile(r'[。？！，、：；“”"]')

def ok_word(t):
    return t in WL or bool(NUM.match(t))

def ok_tok(t):
    if ok_word(t):
        return True
    ok = [True] + [False] * len(t)
    for i in range(1, len(t) + 1):
        for j in range(max(0, i - 4), i):
            if ok[j] and ok_word(t[j:i]):
                ok[i] = True
                break
    return ok[len(t)]

err, cnt = [], {}

def check_text(sec, h):
    for t in PUNCT.sub(' ', re.sub(r'[\[\]]', '', h)).split():
        if not ok_tok(t):
            err.append(f'{sec}: "{t}" không thuộc từ vựng thi HSK 1–2 ({h})')

def check_line(sec, s, need_m=True):
    parts = s.split('|')
    if len(parts) < 2 or not parts[0].strip() or not parts[1].strip() or (need_m and (len(parts) < 3 or not parts[2].strip())):
        err.append(f'{sec}: thiếu chữ, pinyin hoặc nghĩa: {s}')
        return
    check_text(sec, parts[0])

def section(name, nxt):
    m = re.search(rf'\n{name}:\s*(.*?)(?=\n(?:{nxt}):|\n\}};)', SRC, re.S)
    if not m:
        err.append(f'Không tìm thấy phần {name}')
        return ''
    return m.group(1)

KEYS = 'SHUXIE|L3|R4|W1|W2|R2|DLG|SENT|QA'
quoted = lambda s: [x.replace("\\'", "'") for x in re.findall(r"'((?:[^'\\]|\\.)*)'", s)]
backtick = lambda s: (re.search(r'`(.*?)`', s, re.S) or [None, ''])[1]

# 书写字
SHUXIE = quoted(section('SHUXIE', KEYS))[0]
if len(SHUXIE) != 100 or len(set(SHUXIE)) != 100:
    err.append(f'SHUXIE: có {len(set(SHUXIE))} chữ khác nhau, cần 100')
SX = set(SHUXIE)

# Nghe P3 và Đọc P4: mỗi mục là một object {d/s, q, a}
for name, body_key in (('L3', 'd'), ('R4', 's')):
    body = section(name, KEYS)
    items = re.findall(r'\{(.*?)\}\s*(?:,|\n\])', body, re.S)
    cnt[name] = len(items)
    for k, it in enumerate(items, 1):
        sec = f'{name} mục {k}'
        main = re.search(rf'{body_key}:\s*(\[.*?\]|\'(?:[^\'\\]|\\.)*\')', it, re.S).group(1)
        q = re.search(r"q:\s*'((?:[^'\\]|\\.)*)'", it).group(1)
        a = quoted(re.search(r'a:\s*\[(.*?)\]', it, re.S).group(1))
        for s in quoted(main):
            check_line(sec, s)
        check_line(sec, q)
        for s in a:
            check_line(sec, s)
        if len(a) != 3 or len({x.split('|')[0] for x in a}) != 3:
            err.append(f'{sec}: cần đúng 3 đáp án khác nhau')

# Viết P1
W1 = [l.strip() for l in backtick(section('W1', KEYS)).strip().split('\n') if l.strip()]
cnt['W1'] = len(W1)
for l in W1:
    f = l.split('|')
    if len(f) != 6:
        err.append(f'W1: sai số trường: {l}'); continue
    c, g, x, pos, w, p = f
    if c not in SX: err.append(f'W1: {c} không thuộc 100 书写字')
    if c not in w: err.append(f'W1: từ {w} không chứa {c}')
    if pos not in ('R', 'B', 'I'): err.append(f'W1: vị trí {pos} không hợp lệ ({l})')
    if not g or not x: err.append(f'W1: thiếu bộ phận ({l})')
    check_text('W1', w)
if len({l.split('|')[2] for l in W1}) < 6:
    err.append('W1: cần ít nhất 6 bộ phận khác nhau')

# Viết P2
W2 = [l.strip() for l in backtick(section('W2', KEYS)).strip().split('\n') if l.strip()]
cnt['W2'] = len(W2)
for l in W2:
    h, p, *m = l.split('|')
    b = re.findall(r'\[([^\]]+)\]', h)
    if len(b) != 1 or len(b[0]) != 1 or b[0] not in SX:
        err.append(f'W2: cần đúng một chữ trong [ ] thuộc 书写字: {h}')
    if len(re.findall(r'\[[^\]]+\]', p)) != 1:
        err.append(f'W2: pinyin cần đúng một chỗ [ ]: {p}')
    check_line('W2', l)

# Đọc P2
CATS = {'n', 'v', 'a', 'm', 'adv', 'p', 'c', 't'}
R2 = [l.strip() for l in backtick(section('R2', KEYS)).strip().split('\n') if l.strip()]
cnt['R2'] = len(R2)
for l in R2:
    f = l.split('|')
    if len(f) != 5:
        err.append(f'R2: sai số trường: {l}'); continue
    cat, h, p, m, x = f
    if cat not in CATS: err.append(f'R2: loại {cat} không hợp lệ')
    if len(re.findall(r'\[[^\]]+\]', h)) != 1 or len(re.findall(r'\[[^\]]+\]', p)) != 1:
        err.append(f'R2: cần đúng một từ trong [ ] ở chữ và pinyin: {h}')
    check_line('R2', '|'.join([h, p, m]))
    for t in x.split():
        if not ok_tok(t): err.append(f'R2: từ {t} ở cột cuối không thuộc từ vựng thi')
if len({l.split('|')[0] for l in R2}) < 6:
    err.append('R2: cần ít nhất 6 loại từ')

# hội thoại, câu đơn, hỏi – đáp bổ sung
for name in ('DLG', 'SENT', 'QA'):
    body = section(name, KEYS)
    lines = [s for s in quoted(body) if '|' in s]
    cnt[name] = len(lines)
    for s in lines:
        check_line(name, s)

print('Dữ liệu đề mô phỏng HSK 2:', ', '.join(f'{k} {v}' for k, v in cnt.items()), f'· 书写字 {len(SX)} chữ · danh sách từ {len(WL)} mục')
if err:
    print(f'{len(err)} lỗi:')
    for e in err: print(' -', e)
    sys.exit(1)
print('Không có lỗi.')
