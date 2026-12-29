#!/usr/bin/env python3
"""Kiểm tra bài khóa và câu hỏi bài khóa trong js/data-khoa.js: HSK 1 (bài 1–22) và HSK 2 (bài 23 trở đi, js/data-hsk2.js).

- Mọi từ trong bài khóa, câu hỏi và lựa chọn đều đã học đến bài đó (số ghép như 十二, 一百零七 tính theo từng chữ số),
  hoặc là từ mở rộng đã khai trong EXT_WORDS (js/data-mo-rong.js). Đây là danh sách có kiểm soát: mỗi từ ở đó có pinyin,
  nghĩa, hiện gạch chấm khi bấm và không vào SRS; muốn dùng từ ngoài thẻ học thì phải khai ở đó trước (và qua
  tools/kiem-tra-tu-mo-rong.py), nếu không vẫn báo lỗi. Cuối báo cáo in số lần dùng từng từ mở rộng để theo dõi.
- Mọi từ mới của bài xuất hiện trong ít nhất một bài khóa của bài (chữ đơn như 们, 奶 được tính nếu nằm trong từ ghép).
- Đúng định dạng: dòng có 4 phần, vai A/B/trống, pinyin đủ số âm tiết.
- Mỗi bài khóa là một đơn vị độc lập có bộ câu hỏi riêng (texts[t].qs), không còn mảng câu hỏi chung của bài:
  1. mỗi bài khóa có id riêng, duy nhất, đúng dạng b01-k1 (bài 01, bài khóa 1);
  2. mỗi bài khóa có ít nhất một câu hỏi; bài học không còn khóa qs chung;
  3. mỗi câu hỏi có id riêng, duy nhất;
  4. 3–4 lựa chọn, không trùng nhau;
  5. đáp án đúng là lựa chọn đầu tiên (khi hiện thì xáo), nên luôn nằm trong phạm vi lựa chọn;
  6. câu hỏi không rỗng (có chữ Hán hoặc có nghĩa tiếng Việt), có nghĩa tiếng Việt;
  7. giải thích x = {y: vì sao đúng, n: [vì sao từng lựa chọn sai], g: từ vựng, ngữ pháp} không rỗng;
  8. không có hai bài khóa dùng chung một câu hỏi (cùng câu hỏi và cùng các lựa chọn);
  9. id câu hỏi bắt đầu bằng id của chính bài khóa chứa nó (b01-k1-c1), nên không có câu hỏi thuộc bài khóa khác;
  10. e là số dòng chứa bằng chứng, phải trỏ tới một dòng có thật trong chính bài khóa đó.
  Việc câu hỏi có thật sự đúng nội dung bài khóa hay không vẫn phải rà soát bằng tay.
- HSK 2: bài khóa dùng mọi thẻ HSK 1 và thẻ HSK 2 đến bài đó. Ở bài HSK 1, thẻ HSK 2 không tính là đã học: từ mở rộng
  nay là thẻ HSK 2 (鱼, 舒服…) vẫn là từ mở rộng như trước. Câu hỏi bài khóa HSK 2 soạn ở bước 3: khi chưa có, chỉ báo
  số bài khóa chưa có câu hỏi; chạy với --du để coi đó là lỗi.
- HSK 3 (js/data-hsk3.js, bước 2 của kế hoạch HSK 3, 11/12/2026): giống HSK 2, dùng thêm thẻ HSK 3 đến bài đó; bài HSK 1–2
  không thấy thẻ HSK 3. Bài khóa soạn theo đợt: bài HSK 3 chưa có bài khóa chỉ được liệt kê; --du coi đó là lỗi.
- HSK 4 (js/data-hsk4.js, bước 4 của kế hoạch HSK 4, 24/12/2026): như HSK 3, dùng thêm thẻ HSK 4 đến bài đó; bài HSK 1–3
  không thấy thẻ HSK 4. Ghép số còn dùng 千, 万, 亿.

- HSK 5, HSK 6 (js/data-khoa-hsk5.js, js/data-khoa-hsk6.js, 25/12/2026): như HSK 4, mỗi cấp một file riêng gộp vào window.KHOA.

Chạy: python3 tools/kiem-tra-bai-khoa.py   (thoát với mã 1 nếu có lỗi)
"""
import re, sys, json, pathlib

root = pathlib.Path(__file__).resolve().parent.parent / 'js'
PAT = r'\["([^"]*)","[^"]*",`(.*?)`,`(.*?)`(?:,"[^"]*")?\]'
units = re.findall(PAT, (root / 'data-hsk1.js').read_text(encoding='utf8'), re.S)
N1 = len(units)
if (root / 'data-hsk2.js').exists():
    units += re.findall(PAT, (root / 'data-hsk2.js').read_text(encoding='utf8'), re.S)
N2 = len(units)
if (root / 'data-hsk3.js').exists():
    units += re.findall(PAT, (root / 'data-hsk3.js').read_text(encoding='utf8'), re.S)
N3 = len(units)
if (root / 'data-hsk4.js').exists():
    units += re.findall(PAT, (root / 'data-hsk4.js').read_text(encoding='utf8'), re.S)
N4 = len(units)   # HSK 5 (25/12/2026) đang biên soạn, bài khóa ở bước 4
if (root / 'data-hsk5.js').exists():
    units += re.findall(PAT, (root / 'data-hsk5.js').read_text(encoding='utf8'), re.S)
N5 = len(units)   # HSK 6 (25/12/2026) đang biên soạn
if (root / 'data-hsk6.js').exists():
    units += re.findall(PAT, (root / 'data-hsk6.js').read_text(encoding='utf8'), re.S)
DU = '--du' in sys.argv
first = {}
for i, (_, words, _) in enumerate(units, 1):
    for line in words.strip().splitlines():
        first.setdefault(line.split('|')[0].strip(), i)
def known(t, n):
    """Bài đầu tiên dạy thẻ t, nếu thẻ thuộc cấp mà bài n học được (bài HSK 1 không thấy thẻ HSK 2, bài HSK 1–2 không thấy thẻ HSK 3, bài HSK 1–3 không thấy thẻ HSK 4)."""
    u = first.get(t)
    cap = lambda x: 1 if x <= N1 else 2 if x <= N2 else 3 if x <= N3 else 4 if x <= N4 else 5 if x <= N5 else 6
    return u if u is not None and cap(u) <= cap(n) else None
ext_src = (root / 'data-mo-rong.js').read_text(encoding='utf8')
ext_block = re.search(r'window\.EXT_WORDS\s*=\s*`(.*?)`', ext_src, re.S).group(1)
EXT = {l.split('|')[0].strip() for l in ext_block.strip().splitlines() if '|' in l}
ext_used = {}
# Ngoại lệ có kiểm soát (QA 09/12/2026, phương án A cho lỗi K-1): bài khóa b02-k2 dùng sớm 家 (bài 10) và 人 (bài 4),
# vì câu hỏi số người trong nhà chỉ đúng ngữ pháp theo mẫu 你家有几口人？/ 我家有五口人。 Chỉ áp dụng cho bài khóa này và câu hỏi của nó.
SOM = {'b02-k2': {'家', '人'}}
som_used = {}
raw = (root / 'data-khoa.js').read_text(encoding='utf8')
K = json.loads(raw[raw.index('window.KHOA = ') + len('window.KHOA = '):].rstrip().rstrip(';'))
for c in (5, 6):   # HSK 5, HSK 6: file riêng, gộp vào window.KHOA bằng Object.assign (25/12/2026)
    f = root / f'data-khoa-hsk{c}.js'
    if not f.exists(): continue
    r = f.read_text(encoding='utf8'); h = 'Object.assign(window.KHOA, '
    them = json.loads(r[r.index(h) + len(h):].rstrip()[:-2])
    dau, cuoi = (N4, N5) if c == 5 else (N5, len(units))
    lac = [n for n in them if not dau < int(n) <= cuoi]
    if lac: sys.exit(f'LỖI data-khoa-hsk{c}.js: bài không thuộc HSK {c}: ' + ' '.join(lac))
    K.update(them)

DIGITS = '零一二三四五六七八九十百'
VOWEL = re.compile('[aeiouüāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]+|[ńňǹ]g', re.I)   # ǹg (嗯) không có nguyên âm
errors, ntext, nq, nset, chua_q, chua_k = [], 0, 0, 0, [], []
tids, qids, seen = set(), set(), {}
toks = lambda s: re.sub(r'[，。？！、：]', ' ', s).split()

def check(n, s, where, tid=None):
    """Các từ trong chuỗi s phải đã học đến bài n."""
    for t in toks(s):
        u = known(t, n)
        if u is None and all(c in DIGITS for c in t):
            late = [c for c in t if first[c] > n]
            if late: errors.append(f'Bài {n} ({where}): "{t}" có chữ số học ở bài {first[late[0]]}')
        elif u is None and t in EXT:
            ext_used[t] = ext_used.get(t, 0) + 1
        elif u is None:
            errors.append(f'Bài {n} ({where}): "{t}" không có trong danh sách thẻ học — {s}')
        elif u > n and t in SOM.get(tid, ()):
            som_used[f'{tid} {t}'] = som_used.get(f'{tid} {t}', 0) + 1
        elif u > n:
            errors.append(f'Bài {n} ({where}): "{t}" là từ của bài {u} — {s}')

def pinyin(n, han, py, where):
    """Số âm tiết pinyin phải bằng số chữ Hán (儿 viết liền vào âm tiết trước)."""
    chars = re.findall('[㐀-鿿]', re.sub('(?<=[哪那这会点孩块事条下玩天活法特偷伙])儿', '', han))
    syl = [s for w in re.split(r"[\s']+", py) for s in VOWEL.findall(w)]
    if '?' in re.sub(r'\?(?=\s|$)', '', py) or len(syl) != len(chars):
        errors.append(f'Bài {n} ({where}): {len(chars)} chữ nhưng {len(syl)} âm tiết — {han} / {py}')

for n in range(1, len(units) + 1):
    k = K.get(str(n))
    if not k or not k['texts']:
        if n > N2 and not DU: chua_k.append(f'{n - N2} (HSK 3)' if n <= N3 else f'{n - N3} (HSK 4)' if n <= N4 else f'{n - N4} (HSK 5)' if n <= N5 else f'{n - N5} (HSK 6)'); continue
        errors.append(f'Bài {n}: chưa có bài khóa'); continue
    used = []
    for ti, t in enumerate(k['texts']):
        ntext += 1
        for li, line in enumerate(t['lines']):
            p = line.split('|'); where = f'bài khóa {ti + 1} dòng {li + 1}'
            if len(p) != 4 or p[0] not in ('A', 'B', '') or not all(x.strip() for x in p[1:]):
                errors.append(f'Bài {n} ({where}): sai định dạng — {line}'); continue
            check(n, p[1], where, t.get('id')); pinyin(n, p[1], p[2], where); used += toks(p[1])
    used = set(used)
    missing = [w for w, u in first.items() if u == n and w not in used and not (len(w) == 1 and any(w in t for t in used))]
    if missing: errors.append(f'Bài {n}: từ mới chưa có trong bài khóa nào: ' + ' '.join(missing))
    if 'qs' in k: errors.append(f'Bài {n}: còn mảng câu hỏi chung "qs" của cả bài (mỗi bài khóa phải có bộ câu hỏi riêng)')
    for ti, t in enumerate(k['texts']):
        tid = t.get('id'); want = f'b{n:02d}-k{ti + 1}'
        if tid != want: errors.append(f'Bài {n} bài khóa {ti + 1}: id = {tid!r}, cần {want!r}')
        if tid in tids: errors.append(f'Bài {n}: id bài khóa trùng {tid}')
        tids.add(tid)
        qs = t.get('qs')
        if not isinstance(qs, list) or not qs:
            if n > N1 and not DU and qs == []: chua_q.append(tid); continue
            errors.append(f'Bài {n} {tid}: bài khóa chưa có câu hỏi riêng'); continue
        nset += 1
        for qi, q in enumerate(qs):
            nq += 1; qid = q.get('id'); where = f'{qid or tid + " câu " + str(qi + 1)}'
            if not qid: errors.append(f'Bài {n} ({where}): câu hỏi thiếu id')
            elif qid in qids: errors.append(f'Bài {n} ({where}): id câu hỏi trùng')
            elif not qid.startswith(f'{tid}-c'): errors.append(f'Bài {n} ({where}): id câu hỏi không thuộc bài khóa {tid}')
            qids.add(qid)
            zh, py, vi = (q.get('q', '').split('|') + ['', ''])[:3]
            if not (zh.strip() or vi.strip()): errors.append(f'Bài {n} ({where}): câu hỏi rỗng')
            check(n, zh, where, tid)
            if zh: pinyin(n, zh, py, where)
            if not vi.strip(): errors.append(f'Bài {n} ({where}): thiếu nghĩa')
            opts = [o.split('|') for o in q.get('o', [])]
            if not 3 <= len(opts) <= 4 or len({o[0] for o in opts}) != len(opts) or not all(o[0].strip() for o in opts):
                errors.append(f'Bài {n} ({where}): cần 3–4 lựa chọn khác nhau, không rỗng')
            for o in opts: check(n, o[0], where, tid); pinyin(n, o[0], o[1] if len(o) > 1 else '', where)
            x = q.get('x') or {}
            if not (isinstance(x.get('y'), str) and x['y'].strip() and isinstance(x.get('g'), str) and x['g'].strip()
                    and isinstance(x.get('n'), list) and len(x['n']) == len(opts) - 1 and all(isinstance(z, str) and z.strip() for z in x['n'])):
                errors.append(f'Bài {n} ({where}): thiếu giải thích x (y, n đủ ý cho từng lựa chọn sai, g)')
            e = q.get('e')
            if not (isinstance(e, int) and 0 <= e < len(t['lines'])):
                errors.append(f'Bài {n} ({where}): e = {e!r} không trỏ tới dòng nào của bài khóa {tid}')
            sig = q.get('q', '') + '#' + '#'.join(q.get('o', []))
            if sig in seen and seen[sig] != tid: errors.append(f'Bài {n} ({where}): trùng câu hỏi của bài khóa {seen[sig]}')
            seen.setdefault(sig, tid)

print(f'{len(units)} bài (HSK 1: {N1}, HSK 2: {N2 - N1}, HSK 3: {N3 - N2}, HSK 4: {N4 - N3}, HSK 5: {N5 - N4}, HSK 6: {len(units) - N5}), {ntext} bài khóa, {nset} bộ câu hỏi riêng, {nq} câu hỏi')
if chua_q: print(f'Bài khóa HSK 2–6 chưa có câu hỏi: {len(chua_q)} — ' + ' '.join(chua_q))
if chua_k: print(f'Bài HSK 3–6 chưa có bài khóa (soạn theo đợt): {len(chua_k)} — Bài ' + ' '.join(map(str, chua_k)))
if ext_used: print('Từ mở rộng (EXT_WORDS) đã dùng: ' + ', '.join(f'{w} ×{c}' for w, c in sorted(ext_used.items(), key=lambda a: -a[1])))
if som_used: print('Ngoại lệ dùng sớm (SOM): ' + ', '.join(f'{k} ×{c}' for k, c in som_used.items()))
for e in errors: print('LỖI', e)
if errors: sys.exit(1)
print('OK: bài khóa và câu hỏi chỉ dùng từ đã học hoặc từ mở rộng đã khai, mọi từ mới đều có trong bài khóa của bài; mỗi bài khóa có id và bộ câu hỏi riêng, id không trùng, e trỏ đúng dòng của chính bài khóa, mọi câu hỏi có giải thích.')
