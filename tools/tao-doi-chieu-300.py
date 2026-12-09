#!/usr/bin/env python3
"""Sinh ../docs/HSK1-300-TU-DOI-CHIEU.csv: mỗi thẻ HSK 1 (data-hsk1.js) một dòng, ghi thẻ thuộc nhóm nào (08/12/2026).

Ba nhóm loại trừ nhau, suy ra từ js/data-cap30.js giống js/curriculum.js:
  official_hsk2025_l1 = 1: có mục từ trong 300 từ HSK 1 của đề cương thi HSK 2025 (cấp 1, không có căn cứ);
  grammar_support = 1:     từ bổ trợ ngữ pháp (cấp 1 kèm căn cứ: 子 没 杯), không tính vào 300 từ thi;
  supplementary = 1:       từ mở rộng (GF0025-2021), ngoài HSK 1 của đề cương.
                           (= w.moRong; KHÁC cờ w.ngoaiThamChieuGF trong curriculum.js, trước đây tên isSupplementary)
syllabus_no: số thứ tự của mục trong danh sách HSK 1 của đề cương, lấy từ bảng đối chiếu ../docs/HSK3-0-*.csv.
Dừng với lỗi nếu 300 thẻ thi không phủ đúng STT 1–300 (không thiếu, không trùng) hoặc có chữ trùng.

Chạy:  python3 tools/tao-doi-chieu-300.py          (ghi file)
       python3 tools/tao-doi-chieu-300.py --kiem   (chỉ so với file hiện có)
"""
import csv, io, os, re, sys, collections

WEB = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DOCS = os.path.join(os.path.dirname(WEB), 'docs')
RA = os.path.join(DOCS, 'HSK1-300-TU-DOI-CHIEU.csv')

def tao():
    src = open(os.path.join(WEB, 'js', 'data-hsk1.js'), encoding='utf-8').read()
    cards = [tuple(l.split('|')[:3]) for u in re.findall(r'\["[^"]*","[^"]*",`(.*?)`,`', src, re.S) for l in u.strip().splitlines()]
    c30 = open(os.path.join(WEB, 'js', 'data-cap30.js'), encoding='utf-8').read()
    LV = {l.split('|')[0]: l.split('|') for l in re.search(r'LV: `(.*?)`', c30, re.S).group(1).strip().split('\n')}
    moi = set(re.search(r'MOI: "(.*?)"', c30).group(1).split())
    A = {r['Chữ Hán']: r for r in csv.DictReader(open(os.path.join(DOCS, 'HSK3-0-DOI-CHIEU-506-TU.csv'), encoding='utf-8-sig'))}
    B = {r['Chữ Hán']: r for r in csv.DictReader(open(os.path.join(DOCS, 'HSK3-0-TU-CAP1-MOI-CHUA-CO.csv'), encoding='utf-8-sig'))}
    rows, stt, dem = [], [], collections.Counter()
    for h, p, m in cards:
        _, lv, dg, cc = LV[h]
        gs, off = lv == '1' and bool(cc), lv == '1' and not cc
        sup = not off and not gs
        if h in moi: nguon = 'Đề cương HSK 2025 (thêm 04/12/2026, B3)'
        else: nguon = 'GF0025-2021 ' + re.sub(r'^HSK 1 \((GF0025-2021 )?|\)$', '', A[h]['Cấp hiện tại'])
        if off:
            no = A[h]['STT đề cương 2025'] if h in A and A[h]['Cấp HSK 3.0 mới'] == 'HSK 1' and A[h]['STT đề cương 2025'] else B[dg or h]['STT đề cương 2025']
            stt.append(int(no)); rs = 'đã đối chiếu đề cương' + (' (đề cương ghi %s)' % dg if dg else '')
        else:
            no = ''
            rs = ('đã duyệt 09/12/2026, bổ trợ ngữ pháp: ' + cc) if gs else ('mở rộng · đề cương xếp HSK ' + ('7–9' if lv == '7' else lv) if lv != '0' else 'mở rộng · không có mục riêng trong đề cương')
        dem['thi' if off else 'boTro' if gs else 'moRong'] += 1
        rows.append([h, p, m, int(off), int(gs), int(sup), nguon, rs, no])
    if len(stt) != 300 or set(stt) != set(range(1, 301)):
        sys.exit('300 thẻ thi phải phủ đúng STT 1–300: có %d thẻ, %d STT khác nhau' % (len(stt), len(set(stt))))
    if len({r[0] for r in rows}) != len(rows): sys.exit('Có chữ trùng trong data-hsk1.js')
    f = io.StringIO(); w = csv.writer(f, lineterminator='\r\n')
    w.writerow(['word', 'pinyin', 'meaning', 'official_hsk2025_l1', 'grammar_support', 'supplementary', 'source', 'review_status', 'syllabus_no'])
    w.writerows(rows)
    return '﻿' + f.getvalue(), dem, len(rows)

if __name__ == '__main__':
    out, dem, n = tao()
    if '--kiem' in sys.argv:
        cu = open(RA, encoding='utf-8', newline='').read() if os.path.exists(RA) else ''
        sys.exit(0 if cu == out else 'docs/HSK1-300-TU-DOI-CHIEU.csv lệch dữ liệu: chạy lại tools/tao-doi-chieu-300.py')
    open(RA, 'w', encoding='utf-8', newline='').write(out)
    print('Đã ghi docs/HSK1-300-TU-DOI-CHIEU.csv: %d thẻ = %d thi + %d bổ trợ + %d mở rộng' % (n, dem['thi'], dem['boTro'], dem['moRong']))
