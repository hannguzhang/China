#!/usr/bin/env python3
"""Kiểm tra bài nghe cấp 4 theo dạng đề HSK 1 (js/data-nghe4.js).

- Mọi từ trong câu nghe, câu hỏi, lựa chọn đều đã học đến bài đó, hoặc là tên riêng / từ mở rộng trong EXT_WORDS
  (cùng quy tắc với tools/kiem-tra-bai-khoa.py; số ghép như 五十 tính theo từng chữ số).
- Độ dài theo đề thật: tối đa 2 lượt nói; HSK 1 mỗi lượt tối đa 14 chữ Hán, HSK 2 (bài 23 trở đi) tối đa 22 chữ;
  câu hỏi tối đa 12 chữ (HSK 2: 16), mỗi lựa chọn tối đa 12 chữ.
- HSK 3 (bài 33 trở đi, bước 6 của HSK 3, 11/12/2026; nguồn ../docs/HSK3-NGUON-NGHE4.txt, tools/tao-nghe4-hsk3.py):
  dạng đề HSK 3 mới có hội thoại 2 lượt, hội thoại 4 lượt và đoạn độc thoại, nên 'hoi' có 2 hoặc 4 lượt A/B xen kẽ,
  'cau' là một đoạn tối đa 70 chữ; mỗi lượt hội thoại tối đa 30 chữ; câu hỏi tiếng Trung tối đa 16 chữ; không có dạng 'dap';
  câu hỏi không dùng 他/她 (web chỉ có một giọng đọc, người nghe không biết 他/她 là ai: gọi bằng tên hoặc 说话人).
  Bài HSK 3 dùng mọi thẻ HSK 1–2 và thẻ HSK 3 đến bài đó; bài HSK 1–2 không thấy thẻ HSK 3.
- HSK 4 (bài 51 trở đi, bước 6 của HSK 4, 24/12/2026; nguồn ../docs/HSK4-NGUON-NGHE4.txt, tools/tao-nghe4-hsk4.py): như HSK 3
  nhưng mỗi câu có 4 lựa chọn như đề HSK 4 mới, đoạn độc thoại dài 35–110 chữ; mỗi bài đủ 6 câu (2 hội thoại 2 lượt, 2 hội thoại 4 lượt, 2 đoạn).
- HSK 6 (bài 151 trở đi, bước 6 của HSK 6, 25/12/2026; js/data-nghe4-hsk6.js, nguồn ../docs/HSK6-NGUON-NGHE4.txt, tools/tao-nghe4-hsk6.py): như HSK 4
  nhưng mỗi bài 4 câu (2 hội thoại 4 lượt, 2 đoạn); HSK 5 (bài 91–150, bước 6 của HSK 5, 25/12/2026; js/data-nghe4-hsk5.js, nguồn ../docs/HSK5-NGUON-NGHE4.txt, tools/tao-nghe4-hsk5.py) cũng vậy.
- HSK 2: câu hỏi phải có chữ Hán (đề HSK 2 đọc câu hỏi thành tiếng sau lời nghe), không có dạng 'dap'.
- Bài HSK 2 dùng mọi thẻ HSK 1 và thẻ HSK 2 đến bài đó; bài HSK 1 không thấy thẻ HSK 2.
- Định dạng: id n01-1 / n01-1-c1 duy nhất, dạng d là dap | hoi | cau, mỗi câu nghe có đúng 1 câu hỏi, 3 lựa chọn khác nhau
  (đúng đứng đầu), pinyin đủ số âm tiết, e trỏ tới dòng có thật, giải thích x đủ y, n (mỗi lựa chọn sai một ý), g.
  Câu nghe 'hoi' có 2 lượt A/B; 'dap' và 'cau' có 1 lượt.
Việc câu tiếng Trung có tự nhiên, đúng ngữ cảnh hay không phải do người bản ngữ duyệt (docs/DUYET-NGHE-CAP4.md).
Chạy: python3 tools/kiem-tra-nghe-cap4.py   (thoát với mã 1 nếu có lỗi)
"""
import re, sys, json, pathlib
root = pathlib.Path(__file__).resolve().parent.parent / 'js'
PAT = r'\["([^"]*)","[^"]*",`(.*?)`,`(.*?)`(?:,"[^"]*")?\]'
units = re.findall(PAT, (root / 'data-hsk1.js').read_text(encoding='utf8'), re.S)
N1 = len(units)
units += re.findall(PAT, (root / 'data-hsk2.js').read_text(encoding='utf8'), re.S)
N2 = len(units)
if (root / 'data-hsk3.js').exists(): units += re.findall(PAT, (root / 'data-hsk3.js').read_text(encoding='utf8'), re.S)
N3 = len(units)
if (root / 'data-hsk4.js').exists(): units += re.findall(PAT, (root / 'data-hsk4.js').read_text(encoding='utf8'), re.S)
N4 = len(units)
for k in (5, 6):
    if (root / f'data-hsk{k}.js').exists(): units += re.findall(PAT, (root / f'data-hsk{k}.js').read_text(encoding='utf8'), re.S)
    if k == 5: N5 = len(units)
cap = lambda x: 1 if x <= N1 else 2 if x <= N2 else 3 if x <= N3 else 4 if x <= N4 else 5 if x <= N5 else 6
first = {}
for i, (_, words, _) in enumerate(units, 1):
    for line in words.strip().splitlines(): first.setdefault(line.split('|')[0].strip(), i)
ext = re.search(r'window\.EXT_WORDS\s*=\s*`(.*?)`', (root / 'data-mo-rong.js').read_text(encoding='utf8'), re.S).group(1)
EXT = {l.split('|')[0].strip() for l in ext.strip().splitlines() if '|' in l}
raw = (root / 'data-nghe4.js').read_text(encoding='utf8')
D = json.loads(raw[raw.index('window.NGHE4 = ') + len('window.NGHE4 = '):].rstrip().rstrip(';'))
for f in sorted(root.glob('data-nghe4-hsk*.js')):   # các cấp để ở file riêng, gộp vào NGHE4 khi chạy trên web
    raw = f.read_text(encoding='utf8'); h = 'Object.assign(window.NGHE4, '
    them = json.loads(raw[raw.index(h) + len(h):].rstrip().rstrip(';').rstrip(')'))
    assert not set(them) & set(D), f'{f.name}: trùng bài với file khác'
    D.update(them)
DIGITS = '零一二三四五六七八九十百千'
VOWEL = re.compile('[aeiouüāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]+', re.I)
toks = lambda s: re.sub(r'[，。？！、：]', ' ', s).split()
nhz = lambda s: len(re.findall('[㐀-鿿]', s))
err, ids, ext_used, n_items = [], set(), {}, 0
def check(n, s, where):
    for t in toks(s):
        u = first.get(t)
        if u is not None and cap(u) > cap(n): u = None   # bài HSK 1 không thấy thẻ HSK 2, bài HSK 1–2 không thấy thẻ HSK 3
        if u is not None:
            if u > n: err.append(f'Bài {n} ({where}): "{t}" là từ của bài {u} — {s}')
        elif all(c in DIGITS for c in t):
            late = [c for c in t if first.get(c, 99) > n]
            if late: err.append(f'Bài {n} ({where}): "{t}" có chữ số học ở bài {first.get(late[0])}')
        elif t in EXT: ext_used[t] = ext_used.get(t, 0) + 1
        else: err.append(f'Bài {n} ({where}): "{t}" không có trong danh sách thẻ học — {s}')
def pinyin(n, han, py, where):
    chars = re.findall('[㐀-鿿]', re.sub('(?<=[哪那这会点孩块事条下玩天偷伙])儿', '', han))
    py = re.sub('(?<![a-z])ǹg(?![a-z])', 'èn', py)   # 嗯 ǹg: một âm tiết không có nguyên âm
    syl = [s for w in re.split(r"[\s']+", py) for s in VOWEL.findall(w)]
    if len(syl) != len(chars): err.append(f'Bài {n} ({where}): {len(chars)} chữ nhưng {len(syl)} âm tiết — {han} / {py}')
for ns, k in D.items():
    n = int(ns)
    if n > N4 and [(t.get('d'), len(t.get('lines', []))) for t in k['texts']] != [('hoi', 4)] * 2 + [('cau', 1)] * 2: err.append(f'Bài {n}: cần 2 hội thoại 4 lượt, 2 đoạn')
    if N3 < n <= N4 and [(t.get('d'), len(t.get('lines', []))) for t in k['texts']] != [('hoi', 2)] * 2 + [('hoi', 4)] * 2 + [('cau', 1)] * 2:
        err.append(f'Bài {n}: cần 2 hội thoại 2 lượt, 2 hội thoại 4 lượt, 2 đoạn')
    for ti, t in enumerate(k['texts']):
        n_items += 1; tid = t.get('id'); want = f'n{n:02d}-{ti + 1}'
        if tid != want: err.append(f'Bài {n} câu {ti + 1}: id = {tid!r}, cần {want!r}')
        if tid in ids: err.append(f'Bài {n}: id trùng {tid}')
        ids.add(tid)
        d, L = t.get('d'), t.get('lines', [])
        if d not in ('dap', 'hoi', 'cau'): err.append(f'{tid}: dạng d = {d!r}')
        H3 = n > N2
        if H3:
            if not ((d == 'hoi' and len(L) in (2, 4)) or (d == 'cau' and len(L) == 1)): err.append(f'{tid}: dạng {d} mà có {len(L)} lượt nói')
        elif (d == 'hoi') != (len(L) == 2) or not 1 <= len(L) <= 2: err.append(f'{tid}: dạng {d} mà có {len(L)} lượt nói')
        for li, line in enumerate(L):
            p = line.split('|')
            if len(p) != 4 or p[0] not in ('A', 'B', '') or not all(x.strip() for x in p[1:]): err.append(f'{tid} dòng {li + 1}: sai định dạng'); continue
            if d == 'hoi' and p[0] != 'AB'[li % 2]: err.append(f'{tid} dòng {li + 1}: hội thoại cần vai A rồi B')
            if d == 'cau' and H3 and p[0]: err.append(f'{tid}: đoạn độc thoại HSK 3 để vai trống')
            lim = ((110 if n > N3 else 70) if d == 'cau' else 30) if H3 else 22 if n > N1 else 14
            if n > N3 and d == 'cau' and nhz(p[1]) < 35: err.append(f'{tid}: đoạn độc thoại chỉ có {nhz(p[1])} chữ')
            if nhz(p[1]) > lim: err.append(f'{tid} dòng {li + 1}: {nhz(p[1])} chữ, dài hơn mức cho phép ({lim}) — {p[1]}')
            check(n, p[1], tid); pinyin(n, p[1], p[2], tid)
        qs = t.get('qs') or []
        if len(qs) != 1: err.append(f'{tid}: cần đúng 1 câu hỏi'); continue
        q = qs[0]
        if q.get('id') != tid + '-c1': err.append(f'{tid}: id câu hỏi cần {tid}-c1')
        zh, py, vi = (q.get('q', '').split('|') + ['', ''])[:3]
        if not vi.strip(): err.append(f'{tid}: câu hỏi thiếu nghĩa tiếng Việt')
        if zh: check(n, zh, tid); pinyin(n, zh, py, tid)
        if nhz(zh) > (16 if n > N1 else 12): err.append(f'{tid}: câu hỏi dài {nhz(zh)} chữ')
        if n > N1 and not zh.strip(): err.append(f'{tid}: câu hỏi HSK 2 cần có chữ Hán (đề đọc câu hỏi thành tiếng)')
        if n > N1 and d == 'dap': err.append(f'{tid}: đề HSK 2–3 không có dạng chọn câu đáp')
        if H3 and {'他', '她'} & set(toks(zh)): err.append(f'{tid}: câu hỏi HSK 3 không dùng 他/她 — {zh}')
        o = [x.split('|') for x in q.get('o', [])]
        so = 4 if n > N3 else 3
        if len(o) != so or len({x[0] for x in o}) != so: err.append(f'{tid}: cần {so} lựa chọn khác nhau')
        for x in o:
            if len(x) != 2 or not x[1].strip(): err.append(f'{tid}: lựa chọn thiếu pinyin — {x[0]}'); continue
            check(n, x[0], tid); pinyin(n, x[0], x[1], tid)
            if nhz(x[0]) > 12: err.append(f'{tid}: lựa chọn dài {nhz(x[0])} chữ — {x[0]}')
        e, x = q.get('e'), q.get('x') or {}
        if not (isinstance(e, int) and 0 <= e < len(L)): err.append(f'{tid}: e = {e!r} không trỏ tới dòng nào')
        if not (x.get('y', '').strip() and x.get('g', '').strip() and isinstance(x.get('n'), list) and len(x['n']) == len(o) - 1 and all(z.strip() for z in x['n'])):
            err.append(f'{tid}: thiếu giải thích x (y, n cho từng lựa chọn sai, g)')
print(f'{len(D)} bài, {n_items} câu nghe')
if ext_used: print('Từ mở rộng đã dùng: ' + ', '.join(f'{w} ×{c}' for w, c in ext_used.items()))
print('\n'.join(err) if err else 'OK: không có lỗi.')
sys.exit(1 if err else 0)
