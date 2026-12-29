#!/usr/bin/env python3
"""Kiểm tra js/data-cap30.js (cấp của thẻ theo đề cương thi HSK 2025, phương án B).

- mỗi thẻ của data-hsk1.js (506 thẻ gốc + các thẻ thêm ở B3, ghi ở MOI) có đúng một dòng cấp, không thừa, không trùng;
- thẻ ở MOI là thẻ có thật, cấp 1;
- cấp hợp lệ (0–7); dạng đề cương chỉ có ở thẻ cấp 1–2 và không trùng một thẻ HSK 1 khác;
- từ "chưa có thẻ" không trùng thẻ nào;
- số mục HSK 1 thi = số mục được thẻ phủ + số từ chưa có thẻ = 300 (đề cương HSK 1 có 300 từ);
  thẻ cấp 1 có căn cứ mà không có dạng đề cương (子 没 杯) là từ bổ trợ ngữ pháp, không tính vào 300;
- (08/12/2026) đúng 300 THẺ thi HSK 1 (cấp 1, không căn cứ), mỗi thẻ một mục đề cương, không mục nào hai thẻ;
  so1 = 300 = số thẻ thi; boTro liệt kê đúng các thẻ bổ trợ; thẻ bổ trợ không có dạng đề cương;
  thi + bổ trợ + mở rộng = số thẻ HSK 1; ../docs/HSK1-300-TU-DOI-CHIEU.csv khớp dữ liệu (STT 1–300 đủ, không trùng);
- HSK 2 (nếu có js/data-hsk2.js): mỗi thẻ ở MOI2 là thẻ của data-hsk2.js, cấp 2; số mục HSK 2 được phủ
  (thẻ cấp 2, tính theo dạng đề cương) + mục ở THEM2 = 200 (đề cương HSK 2 có 200 từ);
- HSK 3 (nếu có js/data-hsk3.js, 11/12/2026): MOI3 (từ thi, cấp 3), GT3 (theo giáo trình, cấp 0) và NP3 (theo đề cương ngữ pháp, cấp 0) chia đúng các thẻ của
  data-hsk3.js, không thẻ nào trùng chữ với thẻ HSK 1/2; số mục HSK 3 phủ được đếm và in ra (đủ 500 chỉ bắt buộc khi xong 18 bài,
  việc này do tools/tao-hsk3.py kiểm);
- nếu có thư mục docs/ cạnh web/: file khớp với bảng đối chiếu (tools/tao-cap30.py --kiem).

Chạy: python3 tools/kiem-tra-cap30.py
"""
import os, re, subprocess, sys, collections

WEB = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TONG_HSK1 = 300
TONG_HSK2 = 200
loi = []

src = open(os.path.join(WEB, 'js', 'data-hsk1.js'), encoding='utf-8').read()
the = []
for b in re.findall(r'`\n?(.*?)`', src, re.S):
    ls = [l.split('|') for l in b.strip().split('\n')]
    if ls and all(len(x) == 3 for x in ls) and not any(re.search(r'[。？！，]', x[0]) for x in ls):
        the += [x[0] for x in ls]
the2 = []
p2 = os.path.join(WEB, 'js', 'data-hsk2.js')
if os.path.exists(p2):
    for b in re.findall(r'\["[^"]*","[^"]*",`\n?(.*?)`,`', open(p2, encoding='utf-8').read(), re.S):
        the2 += [l.split('|')[0] for l in b.strip().split('\n')]
the3 = []
p3 = os.path.join(WEB, 'js', 'data-hsk3.js')
if os.path.exists(p3):
    for b in re.findall(r'\["[^"]*","[^"]*",`\n?(.*?)`,`', open(p3, encoding='utf-8').read(), re.S):
        the3 += [l.split('|')[0] for l in b.strip().split('\n')]
the4 = []
p4 = os.path.join(WEB, 'js', 'data-hsk4.js')
if os.path.exists(p4):
    for b in re.findall(r'\["[^"]*","[^"]*",`\n?(.*?)`,`', open(p4, encoding='utf-8').read(), re.S):
        the4 += [l.split('|')[0] for l in b.strip().split('\n')]
the5 = []
p5 = os.path.join(WEB, 'js', 'data-hsk5.js')
if os.path.exists(p5):
    for b in re.findall(r'\["[^"]*","[^"]*",`\n?(.*?)`,`', open(p5, encoding='utf-8').read(), re.S):
        the5 += [l.split('|')[0] for l in b.strip().split('\n')]
the6 = []
p6 = os.path.join(WEB, 'js', 'data-hsk6.js')
if os.path.exists(p6):
    for b in re.findall(r'\["[^"]*","[^"]*",`\n?(.*?)`,`', open(p6, encoding='utf-8').read(), re.S):
        the6 += [l.split('|')[0] for l in b.strip().split('\n')]
the1 = the[:]
the += the2 + the3 + the4 + the5 + the6
c30 = open(os.path.join(WEB, 'js', 'data-cap30.js'), encoding='utf-8').read()
m = re.search(r'MOI: "(.*?)"', c30)
moi = m.group(1).split() if m else []
m = re.search(r'MOI2: "(.*?)"', c30)
moi2 = m.group(1).split() if m else []
TONG_THE = 506 + len(moi)
if len(the1) != TONG_THE or len(set(the1)) != TONG_THE:
    loi.append('data-hsk1.js phải có %d thẻ khác nhau (506 + %d thẻ B3), có %d (%d khác nhau)' % (TONG_THE, len(moi), len(the1), len(set(the1))))
if moi2 != the2: loi.append('MOI2 phải đúng là các thẻ của data-hsk2.js theo thứ tự (%d / %d thẻ)' % (len(moi2), len(the2)))
m3 = re.search(r'MOI3: "(.*?)"', c30); moi3 = m3.group(1).split() if m3 else []
m3 = re.search(r'GT3: "(.*?)"', c30); gt3 = m3.group(1).split() if m3 else []
m3 = re.search(r'NP3: "(.*?)"', c30); np3 = m3.group(1).split() if m3 else []
if sorted(moi3 + gt3 + np3) != sorted(the3) or [h for h in the3 if h in moi3] != moi3: loi.append('MOI3 + GT3 + NP3 phải chia đúng các thẻ của data-hsk3.js theo thứ tự (%d + %d + %d / %d thẻ)' % (len(moi3), len(gt3), len(np3), len(the3)))
if (set(the1) | set(the2)) & set(the3): loi.append('Thẻ HSK 3 trùng chữ với thẻ HSK 1/2 (khóa SRS): %s' % ' '.join(sorted((set(the1) | set(the2)) & set(the3))))
if len(set(the3)) != len(the3): loi.append('Thẻ HSK 3 bị trùng')
m4 = re.search(r'MOI4: "(.*?)"', c30); moi4 = m4.group(1).split() if m4 else []
if moi4 != the4: loi.append('MOI4 phải đúng là các thẻ của data-hsk4.js theo thứ tự (%d / %d thẻ)' % (len(moi4), len(the4)))
if len(set(the4)) != len(the4): loi.append('Thẻ HSK 4 bị trùng')
m = re.search(r'MOI5: "(.*?)"', c30)
moi5 = m.group(1).split() if m else []
if moi5 != the5: loi.append('MOI5 phải đúng là các thẻ của data-hsk5.js theo thứ tự (%d / %d thẻ)' % (len(moi5), len(the5)))
if len(set(the5)) != len(the5): loi.append('Thẻ HSK 5 bị trùng')
if set(the5) & set(the1 + the2 + the3 + the4): loi.append('Thẻ HSK 5 trùng chữ với thẻ HSK 1–4 (khóa SRS): %s' % ' '.join(sorted(set(the5) & set(the1 + the2 + the3 + the4))))
m = re.search(r'MOI6: "(.*?)"', c30)
moi6 = m.group(1).split() if m else []
if moi6 != the6: loi.append('MOI6 phải đúng là các thẻ của data-hsk6.js theo thứ tự (%d / %d thẻ)' % (len(moi6), len(the6)))
if len(set(the6)) != len(the6): loi.append('Thẻ HSK 6 bị trùng')
if set(the6) & set(the1 + the2 + the3 + the4 + the5): loi.append('Thẻ HSK 6 trùng chữ với thẻ HSK 1–5 (khóa SRS): %s' % ' '.join(sorted(set(the6) & set(the1 + the2 + the3 + the4 + the5))))
if set(the4) & (set(the1) | set(the2) | set(the3)): loi.append('Thẻ HSK 4 trùng chữ với thẻ HSK 1–3 (khóa SRS): %s' % ' '.join(sorted(set(the4) & (set(the1) | set(the2) | set(the3)))))
if set(the1) & set(the2): loi.append('Thẻ HSK 2 trùng chữ với thẻ HSK 1 (khóa SRS): %s' % ' '.join(sorted(set(the1) & set(the2))))
def khoi(ten):
    m = re.search(ten + r': `\n(.*?)\n`', c30, re.S)
    return [l for l in m.group(1).split('\n') if l] if m else []
lv = [l.split('|') for l in khoi('LV')]
thieu = [l.split('|') for l in khoi('THIEU')]
them2 = [l.split('|') for l in khoi('THEM2')]
so1 = re.search(r'so1: (\d+)', c30)
m = re.search(r'boTro: "(.*?)"', c30)
bo_tro = m.group(1).split() if m else None

dem = collections.Counter(x[0] for x in lv)
for h, n in dem.items():
    if n > 1: loi.append('Thẻ %s có %d dòng cấp' % (h, n))
for h in set(the) - set(dem): loi.append('Thẻ %s chưa có cấp' % h)
for h in set(dem) - set(the): loi.append('Dòng cấp %s không ứng với thẻ nào' % h)

S = set(the)
cap_cua = {x[0]: x[1] for x in lv if len(x) > 1}
for h in moi:
    if h not in S: loi.append('MOI có %s nhưng không có thẻ' % h)
    elif cap_cua.get(h) != '1': loi.append('Thẻ B3 %s phải là cấp 1' % h)
if len(set(moi)) != len(moi): loi.append('MOI bị trùng')
for h in moi2:
    if cap_cua.get(h) != '2': loi.append('Thẻ HSK 2 mới %s phải là cấp 2' % h)
phu, phu2 = set(), set()
theo_qd = []
for x in lv:
    if len(x) != 4: loi.append('Dòng sai định dạng: %s' % '|'.join(x)); continue
    h, c, dg, cc = x
    if c not in list('01234567'): loi.append('Cấp không hợp lệ: %s|%s' % (h, c))
    if dg:
        if c not in ('1', '2'): loi.append('%s có dạng đề cương nhưng cấp %s' % (h, c))
        if c == '1' and dg in S: loi.append('%s được tính cho %s, nhưng %s đã là thẻ riêng' % (h, dg, dg))
    if c == '1':
        if cc and not dg: theo_qd.append(h)   # HSK 1 theo quyết định, không phải mục từ của đề cương
        else: phu.add(dg or h)
    if c == '2': phu2.add(dg or h)

for x in thieu:
    if len(x) != 3: loi.append('Dòng chưa có thẻ sai định dạng: %s' % '|'.join(x)); continue
    if x[0] in S: loi.append('%s ghi là chưa có thẻ nhưng đã là thẻ' % x[0])
    if x[0] in phu: loi.append('%s ghi là chưa có thẻ nhưng đã được thẻ khác phủ' % x[0])
if len({x[0] for x in thieu}) != len(thieu): loi.append('Danh sách chưa có thẻ bị trùng')

tong = len(phu) + len(thieu)
if tong != TONG_HSK1: loi.append('HSK 1 thi: %d mục có thẻ + %d chưa có = %d, phải là %d' % (len(phu), len(thieu), tong, TONG_HSK1))
tong2 = len(phu2) + len(them2)
for x in them2:
    if len(x) != 3 or x[1] not in S: loi.append('Dòng THEM2 sai hoặc thẻ không có: %s' % '|'.join(x))
if the2 and tong2 != TONG_HSK2: loi.append('HSK 2: %d mục có thẻ cấp 2 + %d mục phủ thêm = %d, phải là %d' % (len(phu2), len(them2), tong2, TONG_HSK2))
the_thi = [x[0] for x in lv if len(x) == 4 and x[1] == '1' and not x[3]]
the_bt = [x[0] for x in lv if len(x) == 4 and x[1] == '1' and x[3]]
if len(the_thi) != TONG_HSK1: loi.append('Phải có đúng %d thẻ thi HSK 1, có %d' % (TONG_HSK1, len(the_thi)))
dang_thi = collections.Counter(next(x[2] or x[0] for x in lv if x[0] == h) for h in the_thi)
for d, n in dang_thi.items():
    if n > 1: loi.append('Mục đề cương %s được %d thẻ thi tính' % (d, n))
if not so1 or int(so1.group(1)) != len(the_thi): loi.append('so1 phải bằng số thẻ thi HSK 1 (%d), không đếm thẻ bổ trợ' % len(the_thi))
if bo_tro is None or bo_tro != the_bt: loi.append('boTro phải liệt kê đúng các thẻ bổ trợ: %s' % ' '.join(the_bt))
if sorted(the_bt) != sorted(theo_qd): loi.append('Thẻ bổ trợ không được có dạng đề cương: %s' % ' '.join(sorted(set(the_bt) - set(theo_qd))))
so_mr = sum(1 for h in the1 if cap_cua.get(h) != '1')
if len(the_thi) + len(the_bt) + so_mr != len(the1): loi.append('thi + bổ trợ + mở rộng phải bằng số thẻ HSK 1')

if os.path.isdir(os.path.join(os.path.dirname(WEB), 'docs')):
    r = subprocess.run([sys.executable, os.path.join(WEB, 'tools', 'tao-cap30.py'), '--kiem'], capture_output=True, text=True)
    if r.returncode: loi.append((r.stderr or r.stdout).strip())
    r = subprocess.run([sys.executable, os.path.join(WEB, 'tools', 'tao-doi-chieu-300.py'), '--kiem'], capture_output=True, text=True)
    if r.returncode: loi.append((r.stderr or r.stdout).strip())
    nguon = 'khớp bảng đối chiếu docs/ và docs/HSK1-300-TU-DOI-CHIEU.csv'
else:
    nguon = 'không có docs/ nên bỏ qua so với bảng đối chiếu'

cap = collections.Counter(x[1] for x in lv if len(x) > 1)
print('%d thẻ (thêm %d ở B3): HSK 1 thi %d + bổ trợ %d · HSK 2 %d · HSK 3 %d · HSK 4–6 %d · không có mục riêng %d' % (
    len(the), len(moi), len(the_thi), len(the_bt), cap['2'], cap['3'], cap['4'] + cap['5'] + cap['6'], cap['0']))
print('HSK 1 thi: %d mục đề cương có thẻ + %d chưa có thẻ = %d/%d (%s); %d thẻ bổ trợ ngữ pháp (không tính vào 300): %s' % (len(phu), len(thieu), tong, TONG_HSK1, nguon, len(theo_qd), ' '.join(theo_qd)))
if the2:
    print('HSK 2: %d thẻ mới ở data-hsk2.js; %d mục đề cương có thẻ cấp 2 + %d mục phủ thêm (%s) = %d/%d' % (len(the2), len(phu2), len(them2), ' '.join(x[0] for x in them2), tong2, TONG_HSK2))
if the3:
    phu3 = {x[0] for x in lv if len(x) == 4 and x[1] == '3'}
    print('HSK 3: %d thẻ mới ở data-hsk3.js (%d từ thi + %d theo giáo trình + %d theo đề cương ngữ pháp); %d mục cấp 3 có thẻ (gồm thẻ HSK 1 có sẵn), đề cương có 500' % (len(the3), len(moi3), len(gt3), len(np3), len(phu3)))
    them3 = [l.split('|') for l in khoi('THEM3')]
    for x in them3:
        if len(x) != 3 or x[1] not in S or x[1] in the3: loi.append('Dòng THEM3 sai hoặc không trỏ tới thẻ HSK 1/2: %s' % '|'.join(x))
    print('HSK 3: %d mục phủ bằng nghĩa thêm vào thẻ cũ: %s' % (len(them3), ' '.join(x[0] for x in them3)))
    for h in gt3 + np3:
        if cap_cua.get(h) not in ('0', '4', '5', '6'): loi.append('Thẻ theo giáo trình / đề cương ngữ pháp %s phải là cấp 0 (hoặc 4 nếu thuộc danh sách HSK 4)' % h)
    for h in moi3:
        if cap_cua.get(h) != '3': loi.append('Thẻ HSK 3 mới %s phải là cấp 3' % h)
if the4:
    for h in moi4:
        if cap_cua.get(h) != '4': loi.append('Thẻ HSK 4 mới %s phải là cấp 4' % h)
    them4 = [l.split('|') for l in khoi('THEM4')]
    for x in them4:
        if len(x) != 3 or x[1] not in S or x[1] in the4: loi.append('Dòng THEM4 sai hoặc không trỏ tới thẻ cấp trước: %s' % '|'.join(x))
    print('HSK 4: %d thẻ mới ở data-hsk4.js; %d thẻ cấp 4 trên web; %d mục phủ bằng nghĩa thêm vào thẻ cũ: %s' % (len(the4), cap['4'], len(them4), ', '.join(x[0] for x in them4)))
if the5:
    for h in moi5:
        if cap_cua.get(h) != '5': loi.append('Thẻ HSK 5 mới %s phải là cấp 5' % h)
    them5 = [l.split('|') for l in khoi('THEM5')]
    for x in them5:
        if len(x) != 3 or x[1] not in S or x[1] in the5: loi.append('Dòng THEM5 sai hoặc không trỏ tới thẻ cấp trước: %s' % '|'.join(x))
    print('HSK 5: %d thẻ mới ở data-hsk5.js; %d thẻ cấp 5 trên web; %d mục phủ bằng nghĩa thêm vào thẻ cũ' % (len(the5), cap['5'], len(them5)))
if the6:
    for h in moi6:
        if cap_cua.get(h) != '6': loi.append('Thẻ HSK 6 mới %s phải là cấp 6' % h)
    them6 = [l.split('|') for l in khoi('THEM6')]
    for x in them6:
        if len(x) != 3 or x[1] not in S or x[1] in the6: loi.append('Dòng THEM6 sai hoặc không trỏ tới thẻ cấp trước: %s' % '|'.join(x))
    print('HSK 6: %d thẻ mới ở data-hsk6.js; %d thẻ cấp 6 trên web; %d mục phủ bằng nghĩa thêm vào thẻ cũ' % (len(the6), cap['6'], len(them6)))
if loi:
    print('LỖI:'); [print('  - ' + l) for l in loi]; sys.exit(1)
print('HSK 1 (%d thẻ): %d thi + %d bổ trợ + %d mở rộng' % (len(the1), len(the_thi), len(the_bt), so_mr))
print('OK: mọi thẻ có đúng một cấp, đúng 300 thẻ / 300 mục HSK 1 thi' + (', đủ 200 mục HSK 2' if the2 else '') + ', không trùng.')
