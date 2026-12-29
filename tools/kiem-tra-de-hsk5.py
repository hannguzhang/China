#!/usr/bin/env python3
"""Kiểm tra dữ liệu đề mô phỏng HSK 5 (js/data-exam-hsk5.js), bước 6 HSK 5.

  - mọi từ là thẻ HSK 1–5 của web, từ mở rộng đã khai trong EXT_WORDS, tên riêng, số đếm, hoặc ghép được từ các từ đó;
  - pinyin đủ số âm tiết, câu nào cũng có nghĩa;
  - Nghe P1: 4 lượt A/B 40–100 chữ, 1 câu hỏi; 6 lượt 90–170 chữ, 2–3 câu hỏi; P2: đoạn 95–170 chữ, 2–3 câu hỏi;
  - Đọc P1: 3–4 chỗ trống, mỗi chỗ 4 lựa chọn khác nhau; P2: 5 đoạn; P3: 180–330 chữ, 3–4 câu hỏi;
  - Viết: P1 bốn tranh, bài mẫu ít nhất 100 chữ; P2 bài mẫu ít nhất 200 chữ;
  - câu trích trong lời giải thích có thật trong bài; lời nghe của đề không trùng bài nghe trong bài học;
  - kho nào cũng đủ cho ít nhất một đề.
Chạy: python3 tools/kiem-tra-de-hsk5.py   (thoát mã 1 nếu có lỗi)
"""
import json, pathlib, re, sys
JS = pathlib.Path(__file__).resolve().parent.parent / 'js'
s = (JS / 'data-exam-hsk5.js').read_text(encoding='utf-8'); h = 'window.EXAM5'
D = json.JSONDecoder().raw_decode(s[s.index('{', s.index(h)):])[0]
s = (JS / 'data-nghe4-hsk5.js').read_text(encoding='utf-8')
NG = json.JSONDecoder().raw_decode(s[s.index('Object.assign(window.NGHE4, ') + 28:])[0]
WL = set()
for k in range(1, 6):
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
def bai(x, cho, a, b, luot=None, hoi=(4,)):
    n = sum(cau(l[1:], cho) for l in x['l']); full = ''.join(nen(l[1]) for l in x['l'])
    if not a <= n <= b: err.append(f'{cho}: {n} chữ, cần {a}–{b}')
    if luot and [l[0] for l in x['l']] != ['A', 'B'] * (luot // 2): err.append(f'{cho}: cần {luot} lượt A/B xen kẽ')
    if len(x['qs']) not in hoi: err.append(f'{cho}: có {len(x["qs"])} câu hỏi, cần {hoi}')
    if luot:
        for l in x['l']:
            if len(hz(l[1])) > 40: err.append(f'{cho}: lượt lời dài {len(hz(l[1]))} chữ')
    for q in x['qs']:
        cau(q['q'], cho); dapan(q['a'], cho); trich(q['y'], full + nen(q['q'][0]) + ''.join(nen(o[0]) for o in q['a']), cho + ' ' + nen(q['q'][0]))
for k, L in D.items(): cnt[k] = len(L)
for i, x in enumerate(D['HOI'], 1): bai(x, f'HOI {i}', 40, 100, 4, (1,))
for i, x in enumerate(D['HOIDAI'], 1): bai(x, f'HOIDAI {i}', 90, 170, 6, (2, 3))
for i, x in enumerate(D['DAI'], 1): bai(x, f'DAI {i}', 95, 170, None, (2, 3))
for i, x in enumerate(D['DOC'], 1): bai(x, f'DOC {i}', 180, 330, None, (3, 4))
for i, x in enumerate(D['DIEN'], 1):
    for z in x['s']:
        if hz(z[0]): cau(z, f'DIEN {i}')
    if len(x['o']) not in (3, 4) or len(x['s']) != len(x['o']) + 1 or not x['m'].strip(): err.append(f'DIEN {i}: cần 3–4 chỗ trống và nghĩa')
    for o in x['o']:
        dapan(o['a'], f'DIEN {i}')
        if not o['y'].strip(): err.append(f'DIEN {i}: thiếu giải thích')
for i, x in enumerate(D['SAP'], 1):
    if len(x['l']) != 5 or not x['y'].strip(): err.append(f'SAP {i}: cần 5 đoạn và cách nhận ra')
    for l in x['l']: cau(l, f'SAP {i}')
    trich(x['y'], ''.join(nen(l[0]) for l in x['l']), f'SAP {i}')
for i, x in enumerate(D['TRANH'], 1):
    n = cau(x['ex'], f'TRANH {i}')
    if n < 100 or len(x['t']) != 4 or not x['g'].strip(): err.append(f'TRANH {i}: bài mẫu có {n} chữ, cần 100, 4 tranh và gợi ý')
for i, x in enumerate(D['VIET'], 1):
    cau(x['q'], f'VIET {i}'); n = cau(x['ex'], f'VIET {i}')
    if n < 200 or not x['g'].strip(): err.append(f'VIET {i}: bài mẫu có {n} chữ, cần 200, và phải có gợi ý')
hoc = {''.join(nen(l.split('|')[1]) for l in t['lines']) for v in NG.values() for t in v['texts']}
for k in ('HOI', 'HOIDAI', 'DAI'):
    for x in D[k]:
        if ''.join(nen(l[1]) for l in x['l']) in hoc: err.append(f'{k}: lời nghe trùng bài học: {x["l"][0][1][:30]}')
sl = lambda k, n: sum(len(x['qs' if 'qs' in x else 'o']) == n for x in D[k])
for ten, co, can in [('HOI', cnt['HOI'], 10), ('HOIDAI 2 câu', sl('HOIDAI', 2), 3), ('HOIDAI 3 câu', sl('HOIDAI', 3), 1), ('DAI 2 câu', sl('DAI', 2), 2), ('DAI 3 câu', sl('DAI', 3), 4),
                     ('DIEN 3 chỗ', sl('DIEN', 3), 2), ('DIEN 4 chỗ', sl('DIEN', 4), 1), ('SAP', cnt['SAP'], 2), ('DOC 4 câu', sl('DOC', 4), 3), ('DOC 3 câu', sl('DOC', 3), 1), ('TRANH', cnt['TRANH'], 1), ('VIET', cnt['VIET'], 1)]:
    if co < can: err.append(f'{ten}: có {co}, một đề cần {can}')
for t, L in la.items(): err.append(f'"{t}" không phải thẻ HSK 1–5 hay từ mở rộng (×{len(L)}): {L[0][:60]}')
print('Dữ liệu đề mô phỏng HSK 5:', ', '.join(f'{k} {v}' for k, v in cnt.items()))
print('\n'.join(' - ' + e for e in err) if err else 'Không có lỗi.')
sys.exit(1 if err else 0)
