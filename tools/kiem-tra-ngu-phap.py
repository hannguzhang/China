#!/usr/bin/env python3
"""Kiểm tra thẻ ngữ pháp (window.GRAMMAR trong js/data-extra.js và js/data-gram2.js), phần chi tiết (js/data-gram-chitiet.js)
và cấp theo đề cương thi HSK 2025 (js/data-gram-cap.js, giai đoạn B4).

- tên thẻ không trùng; thẻ nào cũng có t, f, d, ít nhất 2 ví dụ, ít nhất 1 bài tập;
- bài tập: có chỗ trống ___ hoặc là câu "Câu nào đúng?", 3–4 lựa chọn khác nhau (đáp án đúng đứng đầu), có nghĩa;
- thẻ nào cũng có phần chi tiết (v, k, x, s), và chi tiết không ghi cho thẻ không có thật;
  q của chi tiết có đúng số câu bài tập, mỗi câu đủ lý do cho từng lựa chọn sai;
- thẻ nào cũng có đúng một dòng cấp hợp lệ trong GRAM_CAP, không có dòng thừa; thẻ có phần mở rộng phải ghi phần đó (mr).
- HSK 2 (js/data-gram-hsk2.js, bước 4 của HSK 2): thẻ lv:2 phải có cấp '2'; thẻ HSK 1 không có lv:2. Bảng GRAM_DC2 phải có đủ
  các mục ngữ pháp HSK 2 của đề cương; mỗi mục trỏ tới thẻ có thật, thẻ từ có thật ('tu:chữ', thẻ HSK 1 hoặc HSK 2),
  hoặc ghi 'cho:lý do' (chưa soạn, chờ kiểm duyệt; được liệt kê khi chạy). Thẻ HSK 2 nào cũng phải được bảng trỏ tới.
- HSK 3 (js/data-gram-hsk3.js, bước ngữ pháp HSK 3): thẻ lv:3 có cấp '3' (hoặc 'gt'), có bai (1–18, bài giáo trình) và hp
  (số mục tài liệu Hương Phạm, nếu là điểm của tài liệu). Bảng GRAM_DC3 kiểm tra như GRAM_DC2 (thẻ từ HSK 1–3);
  mục 'cho:' là phần chưa soạn của các đợt sau. Bài mà js/grammar.js xếp thẻ do tools/kiem-tra-cap3.js kiểm tra trên trình duyệt.
- HSK 4 (js/data-gram-hsk4.js, sinh từ docs/HSK4-NGUON-NGU-PHAP.txt): thẻ lv:4 có cấp '4' (hoặc 'gt'), bai 1–40; đủ 80 mục
  Hương Phạm; bảng GRAM_DC4 không còn mục trống (thẻ từ HSK 1–4).
Chữ Hán trong ví dụ, bài tập do tools/kiem-tra-tu-mo-rong.py kiểm tra; bài của từng thẻ do js/grammar.js tự tính.

Chạy: python3 tools/kiem-tra-ngu-phap.py   (thoát với mã 1 nếu có lỗi)
"""
import re, sys, json, pathlib, subprocess, tempfile, os

JS = pathlib.Path(__file__).resolve().parent.parent / 'js'
# đọc dữ liệu bằng JavaScriptCore (osascript) để không phải tự phân tích cú pháp JS
FILES = ['data-extra.js', 'data-gram2.js', 'data-gram-chitiet.js', 'data-gram-cap.js'] + [f for f in ('data-gram-hsk2.js', 'data-gram-hsk3.js', 'data-gram-hsk4.js', 'data-gram-hsk5.js', 'data-gram-hsk6.js') if (JS / f).exists()]
src = '\n'.join((JS / f).read_text(encoding='utf8') for f in FILES)
prog = 'var window=this;\n' + src + '\nJSON.stringify({G:GRAMMAR.map(function(g){return {t:g.t,f:g.f,d:g.d,ex:g.ex,q:g.q,lv:g.lv||1,bai:g.bai||null,hp:g.hp||null}}),D:GRAM_DETAIL,C:GRAM_CAP,DC2:this.GRAM_DC2||null,DC3:this.GRAM_DC3||null,DC4:this.GRAM_DC4||null,DC5:this.GRAM_DC5||null,DC6:this.GRAM_DC6||null})'
with tempfile.NamedTemporaryFile('w', suffix='.js', delete=False, encoding='utf8') as f:
    f.write(prog); tmp = f.name
try:
    r = subprocess.run(['osascript', '-l', 'JavaScript', tmp], capture_output=True, text=True)
finally:
    os.unlink(tmp)
if r.returncode: sys.exit('Không đọc được dữ liệu ngữ pháp: ' + r.stderr.strip())
data = json.loads(r.stdout)
G, D, C = data['G'], data['D'], data['C']
err = []
names = [g['t'] for g in G]
for t in {t for t in names if names.count(t) > 1}: err.append('tên thẻ trùng: ' + t)
for g in G:
    t = g['t']
    if not (g.get('f') and g.get('d')): err.append(t + ': thiếu công thức hoặc giải thích')
    if len(g.get('ex') or []) < 2: err.append(t + ': cần ít nhất 2 ví dụ')
    for e in g.get('ex') or []:
        if len(e) != 2 or not all(x.strip() for x in e): err.append(t + ': ví dụ sai dạng ' + json.dumps(e, ensure_ascii=False))
    qs = g.get('q') or []
    if not qs: err.append(t + ': chưa có bài tập')
    for q in qs:
        if len(q) != 3: err.append(t + ': bài tập sai dạng'); continue
        cau, o, m = q
        if '___' not in cau and 'Câu nào' not in cau: err.append(t + ': bài tập không có chỗ trống — ' + cau)
        if not 3 <= len(o) <= 4 or len(set(o)) != len(o): err.append(t + ': cần 3–4 lựa chọn khác nhau — ' + cau)
        if not m.strip(): err.append(t + ': bài tập thiếu nghĩa — ' + cau)
    d = D.get(t)
    if not d: err.append(t + ': chưa có phần chi tiết')
    else:
        for k in 'vkxs':
            if not (d.get(k) or '').strip(): err.append(t + ': chi tiết thiếu ' + k)
        dq = d.get('q') or []
        if len(dq) != len(qs): err.append(t + ': chi tiết có %d lý do bài tập, thẻ có %d bài tập' % (len(dq), len(qs)))
        for i, (x, q) in enumerate(zip(dq, qs)):
            if len(x) != len(q[1]) - 1: err.append(t + ': bài tập %d cần %d lý do cho lựa chọn sai' % (i + 1, len(q[1]) - 1))
    c = C.get(t)
    if not c: err.append(t + ': chưa có cấp trong GRAM_CAP')
    else:
        if c.get('c') not in ('1', '1+', '2', '3', '2-3', '4', '5', '6', 'gt'): err.append(t + ': cấp không hợp lệ ' + str(c.get('c')))
        if not (c.get('dc') or '').strip(): err.append(t + ': chưa ghi mục đề cương (dc)')
        if c.get('c') != '1' and not (c.get('mr') or '').strip(): err.append(t + ': cấp %s nhưng chưa ghi phần ngoài HSK 1 (mr)' % c.get('c'))
for t in D:
    if t not in names: err.append('chi tiết cho thẻ không có: ' + t)
for t in C:
    if t not in names: err.append('GRAM_CAP có thẻ không có: ' + t)
# HSK 2
lv = {g['t']: g['lv'] for g in G}
for t, l in lv.items():
    c = (C.get(t) or {}).get('c')
    if l == 2 and c not in ('2', 'gt'): err.append(t + ': thẻ HSK 2 (lv:2) phải có cấp 2, đang là ' + str(c))
    if l == 3 and c not in ('3', 'gt'): err.append(t + ': thẻ HSK 3 (lv:3) phải có cấp 3, đang là ' + str(c))
    if l == 4 and c not in ('4', 'gt'): err.append(t + ': thẻ HSK 4 (lv:4) phải có cấp 4, đang là ' + str(c))
    if l == 5 and c not in ('5', 'gt'): err.append(t + ': thẻ HSK 5 (lv:5) phải có cấp 5, đang là ' + str(c))
    if l == 6 and c not in ('6', 'gt'): err.append(t + ': thẻ HSK 6 (lv:6) phải có cấp 6, đang là ' + str(c))
    if l not in (1, 2, 3, 4, 5, 6): err.append(t + ': lv không hợp lệ ' + str(l))
bai = {g['t']: g for g in G}
for t, l in lv.items():
    g = bai[t]
    if l == 3:
        if not (isinstance(g['bai'], int) and 1 <= g['bai'] <= 18): err.append(t + ': thẻ HSK 3 thiếu bai (1–18)')
        if g['hp'] and not re.fullmatch(r'\d{1,2}\.\d', g['hp']): err.append(t + ': hp sai dạng ' + str(g['hp']))
        if g['hp'] and g['bai'] and g['hp'].split('.')[0] != str(g['bai']): err.append(t + ': hp %s không khớp bai %s' % (g['hp'], g['bai']))
    elif l == 4:   # hp của HSK 4 là mục trong tài liệu HSK 4, tách khỏi HSK 3; một thẻ có thể gộp hai mục ("19.3 19.4")
        if not (isinstance(g['bai'], int) and 1 <= g['bai'] <= 40): err.append(t + ': thẻ HSK 4 thiếu bai (1–40)')
        if g['hp'] and not re.fullmatch(r'\d{1,2}\.[1-4]( \d{1,2}\.[1-4])*', g['hp']): err.append(t + ': hp sai dạng ' + str(g['hp']))
    elif l == 5:
        if not (isinstance(g['bai'], int) and 1 <= g['bai'] <= 60): err.append(t + ': thẻ HSK 5 thiếu bai (1–60)')
    elif l == 6:
        if not (isinstance(g['bai'], int) and 1 <= g['bai'] <= 69): err.append(t + ': thẻ HSK 6 thiếu bai (1–69)')
    elif g['bai'] or g['hp']: err.append(t + ': chỉ thẻ HSK 3–6 mới có bai / hp')
hps = [bai[t]['hp'] for t in lv if bai[t]['hp'] and lv[t] == 3]
for h in {h for h in hps if hps.count(h) > 1}: err.append('hai thẻ cùng mục Hương Phạm ' + h)
DC2, cho = data.get('DC2'), []
if any(l == 2 for l in lv.values()):
    import re as _re
    the = set()
    for f in ('data-hsk1.js', 'data-hsk2.js'):
        for u in _re.findall(r'\["[^"]*","[^"]*",`(.*?)`,`', (JS / f).read_text(encoding='utf8'), _re.S):
            the |= {l.split('|')[0].strip() for l in u.strip().splitlines()}
    if not DC2: err.append('có thẻ HSK 2 nhưng thiếu bảng GRAM_DC2')
    else:
        dung = set()
        for muc, cover in DC2:
            if not cover: err.append('GRAM_DC2: mục chưa trỏ tới đâu: ' + muc)
            for x in cover:
                if x.startswith('tu:'):
                    if x[3:] not in the: err.append('GRAM_DC2 %s: không có thẻ từ %s' % (muc, x[3:]))
                elif x.startswith('cho:'): cho.append((muc, x[4:]))
                elif x not in lv: err.append('GRAM_DC2 %s: không có thẻ ngữ pháp "%s"' % (muc, x))
                else: dung.add(x)
        for t, l in lv.items():
            if l == 2 and t not in dung and (C.get(t) or {}).get('c') != 'gt': err.append(t + ': thẻ HSK 2 không được mục nào của GRAM_DC2 trỏ tới')
        n1 = sorted({x for _, cv in DC2 for x in cv if x in lv and lv[x] == 1})
        print('HSK 2: %d thẻ mới; bảng đề cương %d mục, trỏ tới %d thẻ HSK 1 đã có, %d mục chờ kiểm duyệt' % (
            sum(1 for l in lv.values() if l == 2), len(DC2), len(n1), len(cho)))
        for muc, ly in cho: print('  CHỜ KIỂM DUYỆT', muc, '—', ly)
DC3, cho3 = data.get('DC3'), []
if any(l == 3 for l in lv.values()):
    the3 = set()
    for f in ('data-hsk1.js', 'data-hsk2.js', 'data-hsk3.js'):
        for u in re.findall(r'\["[^"]*","[^"]*",`(.*?)`,`', (JS / f).read_text(encoding='utf8'), re.S):
            the3 |= {l.split('|')[0].strip() for l in u.strip().splitlines()}
    if not DC3: err.append('có thẻ HSK 3 nhưng thiếu bảng GRAM_DC3')
    else:
        dung3, muc3 = set(), [m for m, _ in DC3]
        for m in {m for m in muc3 if muc3.count(m) > 1}: err.append('GRAM_DC3: mục ghi hai lần: ' + m)
        for muc, cover in DC3:
            if not cover: err.append('GRAM_DC3: mục chưa trỏ tới đâu: ' + muc)
            for x in cover:
                if x.startswith('tu:'):
                    if x[3:] not in the3: err.append('GRAM_DC3 %s: không có thẻ từ %s' % (muc, x[3:]))
                elif x.startswith('cho:'): cho3.append((muc, x[4:]))
                elif x not in lv: err.append('GRAM_DC3 %s: không có thẻ ngữ pháp "%s"' % (muc, x))
                else: dung3.add(x)
        for t, l in lv.items():
            if l == 3 and t not in dung3 and (C.get(t) or {}).get('c') != 'gt': err.append(t + ': thẻ HSK 3 không được mục nào của GRAM_DC3 trỏ tới')
        cu = sorted({x for _, cv in DC3 for x in cv if x in lv and lv[x] < 3})
        xong = sum(1 for _, cv in DC3 if not any(x.startswith('cho:') for x in cv))
        hp_con = sorted({x[4:] for _, cv in DC3 for x in cv if x.startswith('cho:Hương Phạm')})
        print('HSK 3: %d thẻ mới; bảng đề cương %d mục (%d mục đã đủ, %d mục còn phần chờ soạn), trỏ tới %d thẻ HSK 1–2 đã có: %s' % (
            sum(1 for l in lv.values() if l == 3), len(DC3), xong, len(DC3) - xong, len(cu), ' · '.join(cu)))
        print('  Hương Phạm: %d điểm đã có thẻ, %d điểm còn chờ (bảng trỏ tới)' % (len(hps), len({h.split(' (')[0] for h in hp_con})))
        print('  %d chỗ ghi thẻ bổ sung theo đề cương (đợt 4)' % sum(1 for _, x in cho3 if x.startswith('thẻ bổ sung')))
DC4 = data.get('DC4')
if any(l == 4 for l in lv.values()):
    the4 = set()
    for f in ('data-hsk1.js', 'data-hsk2.js', 'data-hsk3.js', 'data-hsk4.js'):
        for u in re.findall(r'\["[^"]*","[^"]*",`(.*?)`,`', (JS / f).read_text(encoding='utf8'), re.S):
            the4 |= {l.split('|')[0].strip() for l in u.strip().splitlines()}
    hp4 = [h for t in lv if lv[t] == 4 and bai[t]['hp'] for h in bai[t]['hp'].split()]
    for h in {h for h in hp4 if hp4.count(h) > 1}: err.append('hai thẻ HSK 4 cùng mục Hương Phạm ' + h)
    thieu = ['%d.%d' % (b, m) for b in range(1, 21) for m in range(1, 5) if '%d.%d' % (b, m) not in hp4]
    if thieu: err.append('mục Hương Phạm HSK 4 chưa có thẻ: ' + ' '.join(thieu))
    if not DC4: err.append('có thẻ HSK 4 nhưng thiếu bảng GRAM_DC4')
    else:
        dung4, muc4, tu4 = set(), [m for m, _ in DC4], 0
        for m in {m for m in muc4 if muc4.count(m) > 1}: err.append('GRAM_DC4: mục ghi hai lần: ' + m)
        for muc, cover in DC4:
            if not cover: err.append('GRAM_DC4: mục chưa trỏ tới đâu: ' + muc)
            tu4 += all(x.startswith('tu:') for x in cover)
            for x in cover:
                if x.startswith('tu:'):
                    if x[3:] not in the4: err.append('GRAM_DC4 %s: không có thẻ từ %s' % (muc, x[3:]))
                elif x not in lv: err.append('GRAM_DC4 %s: không có thẻ ngữ pháp "%s"' % (muc, x))
                else: dung4.add(x)
        for t, l in lv.items():
            if l == 4 and t not in dung4 and (C.get(t) or {}).get('c') != 'gt': err.append(t + ': thẻ HSK 4 không được mục nào của GRAM_DC4 trỏ tới')
        print('HSK 4: %d thẻ mới (%d thẻ ngoài đề cương); %d/80 điểm Hương Phạm; bảng đề cương %d mục, %d mục do thẻ từ dạy' % (
            sum(1 for l in lv.values() if l == 4), sum(1 for t in lv if lv[t] == 4 and C[t]['c'] == 'gt'), len(hp4), len(DC4), tu4))
DC5 = data.get('DC5')
if any(l == 5 for l in lv.values()):
    the5 = set()
    for n in range(1, 6):
        for u in re.findall(r'\["[^"]*","[^"]*",`(.*?)`,`', (JS / ('data-hsk%d.js' % n)).read_text(encoding='utf8'), re.S):
            the5 |= {l.split('|')[0].strip() for l in u.strip().splitlines()}
    if not DC5: err.append('có thẻ HSK 5 nhưng thiếu bảng GRAM_DC5')
    else:
        dung5, muc5 = set(), [m for m, _ in DC5]
        for m in {m for m in muc5 if muc5.count(m) > 1}: err.append('GRAM_DC5: mục ghi hai lần: ' + m)
        for muc, cover in DC5:
            if not cover: err.append('GRAM_DC5: mục chưa trỏ tới đâu: ' + muc)
            for x in cover:
                if x.startswith('tu:'):
                    if x[3:] not in the5: err.append('GRAM_DC5 %s: không có thẻ từ %s' % (muc, x[3:]))
                elif x not in lv: err.append('GRAM_DC5 %s: không có thẻ ngữ pháp "%s"' % (muc, x))
                else: dung5.add(x)
        for t, l in lv.items():
            if l == 5 and t not in dung5 and (C.get(t) or {}).get('c') != 'gt': err.append(t + ': thẻ HSK 5 không được mục nào của GRAM_DC5 trỏ tới')
        print('HSK 5: %d thẻ mới; bảng đề cương %d mục' % (sum(1 for l in lv.values() if l == 5), len(DC5)))
DC6 = data.get('DC6')
if any(l == 6 for l in lv.values()):
    the6 = set()
    for n in range(1, 7):
        for u in re.findall(r'\["[^"]*","[^"]*",`(.*?)`,`', (JS / ('data-hsk%d.js' % n)).read_text(encoding='utf8'), re.S):
            the6 |= {l.split('|')[0].strip() for l in u.strip().splitlines()}
    if not DC6: err.append('có thẻ HSK 6 nhưng thiếu bảng GRAM_DC6')
    else:
        dung6, muc6 = set(), [m for m, _ in DC6]
        for m in {m for m in muc6 if muc6.count(m) > 1}: err.append('GRAM_DC6: mục ghi hai lần: ' + m)
        for muc, cover in DC6:
            if not cover: err.append('GRAM_DC6: mục chưa trỏ tới đâu: ' + muc)
            for x in cover:
                if x.startswith('tu:'):
                    if x[3:] not in the6: err.append('GRAM_DC6 %s: không có thẻ từ %s' % (muc, x[3:]))
                elif x not in lv: err.append('GRAM_DC6 %s: không có thẻ ngữ pháp "%s"' % (muc, x))
                else: dung6.add(x)
        for t, l in lv.items():
            if l == 6 and t not in dung6 and (C.get(t) or {}).get('c') != 'gt': err.append(t + ': thẻ HSK 6 không được mục nào của GRAM_DC6 trỏ tới')
        print('HSK 6: %d thẻ mới; bảng đề cương %d mục' % (sum(1 for l in lv.values() if l == 6), len(DC6)))
dem = {}
for t in names:
    if lv.get(t) in (2, 3, 4, 5, 6): continue
    k = (C.get(t) or {}).get('c', '?'); dem[k] = dem.get(k, 0) + 1
moi = sum(1 for t in names if (C.get(t) or {}).get('moi'))
gt = [t for t in names if (C.get(t) or {}).get('c') == 'gt']
print('Mở rộng theo giáo trình (ngoài đề cương, cấp gt): %d thẻ: %s' % (len(gt), ' · '.join(gt)))
print('HSK 1: %d thẻ ngữ pháp (%d thẻ thêm ở B4): HSK 1 thi %d · HSK 1 + phần mở rộng %d · mở rộng HSK 2 %d · HSK 3 %d · HSK 2–3 %d' % (
    sum(1 for l in lv.values() if l == 1), moi, dem.get('1', 0), dem.get('1+', 0), dem.get('2', 0), dem.get('3', 0), dem.get('2-3', 0)))
for e in err: print('LỖI', e)
if err: sys.exit(1)
print('OK: thẻ nào cũng đủ ví dụ, bài tập, phần chi tiết và có cấp theo đề cương.')
