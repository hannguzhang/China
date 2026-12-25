#!/usr/bin/env python3
"""Kiểm tra dữ liệu đề thi thử HSK 4 (js/data-exam-hsk4.js), bước 6 HSK 4.

  - mọi từ thuộc từ vựng thi HSK 1–4 của đề cương (cấp 1–4 trong js/data-cap30.js), tên riêng (kể cả 北京 南京 春节) hoặc số đếm;
    từ ghép được nhận nếu tách được thành các từ đó (như công cụ của đề HSK 3);
  - pinyin đủ số âm tiết;
  - Nghe: đúng số lượt, số câu hỏi (hoi2, hoi4, ngan: 1 · dai: 2 · dai3: 3), 4 đáp án khác nhau, có giải thích, câu hỏi không dùng 他/她 đứng riêng;
    độ dài: lượt hội thoại ≤ 40 chữ, đoạn ngắn 40–90, đoạn dài 80–190;
  - Đọc P1: đúng một chỗ [ ], từ cần điền không xuất hiện lần nữa, ít nhất 5 loại từ; cột "từ khác cũng đặt được" có trong kho;
  - Đọc P2: đoạn ngắn 40–110 chữ, đoạn dài 110–260 chữ;
  - Đọc P3: đủ 3 hoặc 4 câu lấy ra, không hai câu lấy ra liền nhau, câu mở đầu không bị lấy ra;
  - Viết: câu mẫu chứa từ cho sẵn; bài mẫu ít nhất 80 chữ;
  - câu nghe của đề không trùng câu nghe cấp 4 trong bài học (js/data-nghe4.js);
  - kho nào cũng đủ cho ít nhất một đề.
Chạy: python3 tools/kiem-tra-de-hsk4.py   (thoát mã 1 nếu có lỗi)
"""
import json, pathlib, re, sys
JS = pathlib.Path(__file__).resolve().parent.parent / 'js'
def nap(f, bien):
    s = (JS / f).read_text(encoding='utf-8'); h = 'window.%s = ' % bien
    return json.loads(s[s.index(h) + len(h):].rstrip().rstrip(';'))
D, NG4 = nap('data-exam-hsk4.js', 'EXAM4'), nap('data-nghe4.js', 'NGHE4')
lv = re.search(r'LV:\s*`(.*?)`', (JS / 'data-cap30.js').read_text(encoding='utf-8'), re.S).group(1)
WL = {l.split('|')[0] for l in lv.strip().split('\n') if '|' in l and l.split('|')[1] in ('1', '2', '3', '4')}
WL |= {'大明', '小文', '王', '李', '林', '越南', '北京', '南京', '春节'}   # tên riêng
NUM = re.compile('^[零一二三四五六七八九十百千万两]+$')
def ok_tu(t):
    '''Từ thuộc danh sách, số đếm, hoặc tách được thành các từ đó (每天 = 每 + 天, 回家 = 回 + 家).'''
    ok = [True] + [False] * len(t)
    for i in range(1, len(t) + 1): ok[i] = any(ok[j] and (t[j:i] in WL or NUM.match(t[j:i])) for j in range(max(0, i - 4), i))
    return ok[len(t)]
VOWEL = re.compile('[aeiouüāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]+', re.I)
hz = lambda s: re.findall('[㐀-鿿]', s)
err, la = [], {}
def cau(x, cho):
    h, p, m = x[:3]
    if not (h.strip() and p.strip() and m.strip()): err.append(f'{cho}: thiếu chữ, pinyin hoặc nghĩa: {h}'); return
    for t in re.sub(r'[，。？！、：\[\]]', ' ', h).split():
        if not ok_tu(t): la.setdefault(t, []).append(h)
    a = len(hz(re.sub('(?<=[哪那这会点孩块事条下玩活天])儿', '', h))); b = sum(len(VOWEL.findall(w)) for w in re.split(r"[\s'\[\]]+", p))
    if a != b: err.append(f'{cho}: {a} chữ nhưng {b} âm tiết: {h} / {p}')
    return len(hz(h))
def hoi(qs, so, cho):
    if len(qs) != so: err.append(f'{cho}: có {len(qs)} câu hỏi, cần {so}')
    for q in qs:
        cau(q['q'], cho)
        if re.search(r'(^| )[他她](?= )', q['q'][0]): err.append(f'{cho}: câu hỏi dùng 他/她: {q["q"][0]}')
        if len(q['a']) != 4 or len({a[0] for a in q['a']}) != 4: err.append(f'{cho}: cần 4 đáp án khác nhau: {q["q"][0]}')
        for a in q['a']: cau(a, cho)
        if not q['y'].strip(): err.append(f'{cho}: thiếu giải thích: {q["q"][0]}')
cnt = {}
for i, t in enumerate(D['NGHE'], 1):
    k, L, cho = t['t'], t['l'], f'NGHE {i} ({t["t"]})'; cnt['NGHE ' + k] = cnt.get('NGHE ' + k, 0) + 1
    if len(L) != {'hoi2': 2, 'hoi4': 4}.get(k, 1): err.append(f'{cho}: sai số lượt lời')
    for j, l in enumerate(L):
        n = cau(l[1:], cho) or 0
        if l[0] != ('AB'[j % 2] if k.startswith('hoi') else ''): err.append(f'{cho}: sai vai ở lượt {j + 1}')
        a, b = {'ngan': (40, 90), 'dai': (80, 190), 'dai3': (80, 190)}.get(k, (1, 40))
        if not a <= n <= b: err.append(f'{cho}: {n} chữ, cần {a}–{b}: {l[1]}')
    hoi(t['qs'], {'dai': 2, 'dai3': 3}.get(k, 1), cho)
for i, t in enumerate(D['DOC'], 1):
    k, cho = t['t'], f'DOC {i} ({t["t"]})'; cnt['DOC ' + k] = cnt.get('DOC ' + k, 0) + 1
    n = cau(t['l'][0][1:], cho) or 0; a, b = (40, 110) if k == 'ngan' else (110, 260)
    if len(t['l']) != 1 or not a <= n <= b: err.append(f'{cho}: {n} chữ, cần {a}–{b}')
    hoi(t['qs'], {'ngan': 1, 'dai2': 2, 'dai3': 3}[k], cho)
for ten, so in (('TUCAU', 1), ('TUTHOAI', 2)):
    kho = {x['w'] for x in D[ten]}; cnt[ten] = len(D[ten])
    if len(kho) != len(D[ten]): err.append(f'{ten}: từ cần điền bị trùng')
    if len({x['c'] for x in D[ten]}) < 5: err.append(f'{ten}: cần ít nhất 5 loại từ')
    for x in D[ten]:
        full = ' '.join(x['h'])
        if len(x['h']) != so or len(x['p']) != so or len(x['m']) != so or full.count('[') != 1 or ' '.join(x['p']).count('[') != 1: err.append(f'{ten}: sai dạng: {full}')
        if x['w'] in re.sub(r'\[.*?\]', '', full).replace(' ', ''): err.append(f'{ten}: {x["w"]} còn ở chỗ khác: {full}')
        for y in x['x']:
            if y not in kho: err.append(f'{ten}: {y} không có trong kho')
        for z in zip(x['h'], x['p'], x['m']): cau(z, ten)
for i, t in enumerate(D['CHEN'], 1):
    cho = f'CHEN {i}'; cnt['CHEN ' + t['t']] = cnt.get('CHEN ' + t['t'], 0) + 1; b = [x[3] for x in t['l']]
    if sum(b) != int(t['t']) or b[0] or any(x and y for x, y in zip(b, b[1:])) or not t.get('y'): err.append(f'{cho}: sai số câu lấy ra, hoặc câu lấy ra liền nhau, hoặc thiếu giải thích')
    for x in t['l']: cau(x, cho)
cnt['DATCAU'] = len(D['DATCAU']); cnt['BAIVIET'] = len(D['BAIVIET'])
for x in D['DATCAU']:
    cau([x['w'], x['p'], x['m']], 'DATCAU'); cau(x['ex'], 'DATCAU')
    if x['w'] not in x['ex'][0].replace(' ', ''): err.append(f'DATCAU: câu mẫu thiếu {x["w"]}')
for x in D['BAIVIET']:
    cau(x['q'], 'BAIVIET'); n = cau(x['ex'], 'BAIVIET') or 0
    if n < 80: err.append(f'BAIVIET: bài mẫu có {n} chữ')
nen = lambda s: re.sub(r'\s+', '', s)
trung = {nen(l.split('|')[1]) for k in NG4 for t in NG4[k]['texts'] for l in t['lines']} & {nen(l[1]) for t in D['NGHE'] for l in t['l']}
if trung: err.append('Câu nghe trùng bài học: ' + ' '.join(trung))
for k, n in {'NGHE hoi2': 7, 'NGHE hoi4': 7, 'NGHE ngan': 5, 'NGHE dai': 5, 'NGHE dai3': 1, 'TUCAU': 5, 'TUTHOAI': 5, 'DOC ngan': 8, 'DOC dai2': 2, 'DOC dai3': 1, 'CHEN 3': 1, 'CHEN 4': 1, 'DATCAU': 5, 'BAIVIET': 1}.items():
    if cnt.get(k, 0) < n: err.append(f'{k}: có {cnt.get(k, 0)}, một đề cần {n}')
for t, L in la.items(): err.append(f'"{t}" không thuộc từ vựng thi HSK 1–4 (×{len(L)}): {L[0][:60]}')
print('Dữ liệu đề thi thử HSK 4:', ', '.join(f'{k} {v}' for k, v in cnt.items()))
print('\n'.join(' - ' + e for e in err) if err else 'Không có lỗi.')
sys.exit(1 if err else 0)
