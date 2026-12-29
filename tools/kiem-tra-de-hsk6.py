#!/usr/bin/env python3
"""Kiểm tra dữ liệu đề mô phỏng HSK 6 (js/data-exam-hsk6.js), bước 6 HSK 6.

  - mọi từ là thẻ HSK 1–6 của web, từ mở rộng đã khai trong EXT_WORDS, tên riêng, số đếm, hoặc ghép được từ các từ đó;
  - pinyin đủ số âm tiết, câu nào cũng có nghĩa;
  - Nghe P1: một đoạn 60–110 chữ, 4 câu chọn; P2: bài 200–280 chữ, 4 câu hỏi; P3: phỏng vấn 8 lượt nữ/nam xen kẽ, 230–320 chữ, 4 câu hỏi;
  - Đọc P1: 6 khúc, 5 chỗ trống, mỗi chỗ 4 từ khác nhau; P2: 5 vế lấy ra, 1 vế thừa, vế đầu không bị lấy ra, không lấy hai vế liền nhau; P3: 250–380 chữ, 4 câu hỏi;
  - Viết: bài mẫu P1 ít nhất 150 chữ, P2 ít nhất 300 chữ;
  - câu trích trong lời giải thích có thật trong bài; đoạn nghe của đề không trùng bài nghe trong bài học;
  - kho nào cũng đủ cho ít nhất một đề.
Chạy: python3 tools/kiem-tra-de-hsk6.py   (thoát mã 1 nếu có lỗi)
"""
import json, pathlib, re, sys
JS = pathlib.Path(__file__).resolve().parent.parent / 'js'
s = (JS / 'data-exam-hsk6.js').read_text(encoding='utf-8'); h = 'window.EXAM6'
D = json.JSONDecoder().raw_decode(s[s.index('{', s.index(h)):])[0]
s = (JS / 'data-nghe4-hsk6.js').read_text(encoding='utf-8')
NG = json.JSONDecoder().raw_decode(s[s.index('Object.assign(window.NGHE4, ') + 28:])[0]
WL = set()
for k in range(1, 7):
    for g in re.findall(r'\["[^"]*","[^"]*",`(.*?)`,`', (JS / f'data-hsk{k}.js').read_text(encoding='utf-8'), re.S): WL |= {l.split('|')[0].strip() for l in g.strip().splitlines()}
ext = re.search(r'window\.EXT_WORDS\s*=\s*`(.*?)`', (JS / 'data-mo-rong.js').read_text(encoding='utf8'), re.S).group(1)
WL |= {l.split('|')[0].strip() for l in ext.strip().splitlines() if '|' in l} | {'大明', '小文'}
NUM = re.compile('^[零一二三四五六七八九十百千万两]+$')
def ok_tu(t):
    ok = [True] + [False] * len(t)
    for i in range(1, len(t) + 1): ok[i] = any(ok[j] and (t[j:i] in WL or NUM.match(t[j:i])) for j in range(max(0, i - 5), i))
    return ok[-1]
VOWEL = re.compile('[aeiouüāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]+', re.I)
hz = lambda s: re.findall('[㐀-鿿]', s); nen = lambda s: re.sub(r'\s+', '', s)
err, la, cnt = [], {}, {}
def cau(x, cho):
    h, p = x[0], x[1]
    if not h.strip() or not p.strip() or (len(x) > 2 and not str(x[2]).strip()): err.append(f'{cho}: thiếu chữ, pinyin hoặc nghĩa: {h}'); return 0
    for t in re.sub(r'[，。？！、：]', ' ', h).split():
        if not ok_tu(t): la.setdefault(t, []).append(h)
    a = len(hz(re.sub('(?<=[哪那这会点孩块事条下玩活天份])儿', '', h))); b = sum(len(VOWEL.findall(w)) for w in re.split(r"[\s']+", p))
    if a != b: err.append(f'{cho}: {a} chữ nhưng {b} âm tiết: {h[:40]} / {p[:60]}')
    return len(hz(h))
def dapan(a, cho):
    if len(a) != 4 or len({nen(o[0]) for o in a}) != 4: err.append(f'{cho}: cần 4 đáp án khác nhau')
    for o in a: cau(o, cho)
def trich(y, bai, cho):
    if not y.strip(): err.append(f'{cho}: thiếu giải thích')
    for c in re.findall('[㐀-鿿，、]{4,}', y):
        c = c.strip('，、')
        if len(hz(c)) >= 4 and c not in bai: err.append(f'{cho}: lời giải trích "{c}" không có trong bài')
def bai(x, cho, a, b, luot=None):
    n = sum(cau(l[1:], cho) for l in x['l']); full = ''.join(nen(l[1]) for l in x['l'])
    if not a <= n <= b: err.append(f'{cho}: {n} chữ, cần {a}–{b}')
    if luot and [l[0] for l in x['l']] != ['女', '男'] * (luot // 2): err.append(f'{cho}: cần {luot} lượt nữ/nam xen kẽ')
    if len(x['qs']) != 4: err.append(f'{cho}: cần 4 câu hỏi')
    for q in x['qs']:
        cau(q['q'], cho); dapan(q['a'], cho); trich(q['y'], full + nen(q['q'][0]) + ''.join(nen(o[0]) for o in q['a']), cho + ' ' + nen(q['q'][0]))
for k, L in D.items(): cnt[k] = len(L)
for i, x in enumerate(D['NGAN'], 1):
    n = cau(x['l'][0][1:], f'NGAN {i}'); dapan(x['a'], f'NGAN {i}'); trich(x['y'], nen(x['l'][0][1]) + ''.join(nen(o[0]) for o in x['a']), f'NGAN {i}')
    if len(x['l']) != 1 or not 60 <= n <= 110: err.append(f'NGAN {i}: {n} chữ')
for i, x in enumerate(D['DAI'], 1): bai(x, f'DAI {i}', 200, 280)
for i, x in enumerate(D['PHONG'], 1): bai(x, f'PHONG {i}', 230, 320, 8)
for i, x in enumerate(D['DOC'], 1): bai(x, f'DOC {i}', 250, 380)
for i, x in enumerate(D['DIEN'], 1):
    for z in x['s']:
        if hz(z[0]): cau(z, f'DIEN {i}')
    if len(x['s']) != 6 or len(x['o']) != 5 or not x['m'].strip(): err.append(f'DIEN {i}: cần 6 khúc, 5 chỗ trống và nghĩa')
    for o in x['o']:
        dapan(o['a'], f'DIEN {i}')
        if not o['y'].strip(): err.append(f'DIEN {i}: thiếu giải thích')
for i, x in enumerate(D['CHEN'], 1):
    b = [l[3] for l in x['l']]; c = [f for f in b if f != 2]
    if b.count(1) != 5 or b.count(2) != 1 or c[0] or any(p and q for p, q in zip(c, c[1:])) or not x['y'].strip(): err.append(f'CHEN {i}: sai số vế lấy ra, hoặc hai vế liền nhau, hoặc thiếu giải thích')
    for l in x['l']: cau(l[:3], f'CHEN {i}')
for k, m in (('VIET1', 150), ('VIET2', 300)):
    for i, x in enumerate(D[k], 1):
        cau(x['q'], f'{k} {i}'); n = cau(x['ex'], f'{k} {i}')
        if n < m or not x['g'].strip(): err.append(f'{k} {i}: bài mẫu có {n} chữ, cần {m}, và phải có gợi ý')
hoc = {nen(l.split('|')[1]) for v in NG.values() for t in v['texts'] if t['d'] == 'cau' for l in t['lines']}
for k in ('NGAN', 'DAI'):
    for x in D[k]:
        if ''.join(nen(l[1]) for l in x['l']) in hoc: err.append(f'{k}: đoạn nghe trùng bài học: {x["l"][0][1][:30]}')
for k, n in {'NGAN': 8, 'DAI': 5, 'PHONG': 3, 'DIEN': 2, 'CHEN': 2, 'DOC': 5, 'VIET1': 1, 'VIET2': 1}.items():
    if cnt.get(k, 0) < n: err.append(f'{k}: có {cnt.get(k, 0)}, một đề cần {n}')
for t, L in la.items(): err.append(f'"{t}" không phải thẻ HSK 1–6 hay từ mở rộng (×{len(L)}): {L[0][:60]}')
print('Dữ liệu đề mô phỏng HSK 6:', ', '.join(f'{k} {v}' for k, v in cnt.items()))
print('\n'.join(' - ' + e for e in err) if err else 'Không có lỗi.')
sys.exit(1 if err else 0)
