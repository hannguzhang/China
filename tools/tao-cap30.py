#!/usr/bin/env python3
"""Sinh js/data-cap30.js: cấp của mọi thẻ theo đề cương thi HSK 2025 (phương án B, duyệt 04/12/2026).

506 thẻ gốc lấy cấp từ bảng đối chiếu. Từ HSK 1 của đề cương chưa có trong bảng mà nay đã thành thẻ trong
js/data-hsk1.js (34 thẻ thêm ở giai đoạn B3) được ghi cấp 1 và liệt kê ở MOI; từ chưa có thẻ ghi ở THIEU.
104 thẻ HSK 2 mới của js/data-hsk2.js (bước 1b) được ghi cấp 2 và liệt kê ở MOI2; THEM2 ghi 3 mục HSK 2 phủ bằng thẻ có sẵn.

Nguồn: bảng đối chiếu ../docs/HSK3-0-DOI-CHIEU-506-TU.csv và ../docs/HSK3-0-TU-CAP1-MOI-CHUA-CO.csv
(thư mục docs nằm cạnh web/, không deploy). Các quyết định của người duyệt ghi ở QUYET_DINH bên dưới.
Không sửa tay js/data-cap30.js: sửa bảng hoặc QUYET_DINH rồi chạy lại.

Chạy:  python3 tools/tao-cap30.py           (ghi file)
       python3 tools/tao-cap30.py --kiem    (chỉ so với file hiện có, báo nếu lệch)
"""
import csv, os, re, sys

WEB = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DOCS = os.path.join(os.path.dirname(WEB), 'docs')
BANG = os.path.join(DOCS, 'HSK3-0-DOI-CHIEU-506-TU.csv')
THIEU = os.path.join(DOCS, 'HSK3-0-TU-CAP1-MOI-CHUA-CO.csv')
RA = os.path.join(WEB, 'js', 'data-cap30.js')
HSK1 = os.path.join(WEB, 'js', 'data-hsk1.js')
HSK2 = os.path.join(WEB, 'js', 'data-hsk2.js')

def the_hsk2():
    """Chữ của các thẻ trong data-hsk2.js (bước 1b của HSK 2), theo thứ tự; rỗng nếu chưa có file."""
    if not os.path.exists(HSK2): return []
    src = open(HSK2, encoding='utf-8').read()
    return [l.split('|')[0] for u in re.findall(r'\["[^"]*","[^"]*",`(.*?)`,`', src, re.S) for l in u.strip().splitlines()]

# HSK 2 (bước 1b, 04/12/2026): thẻ web ↔ mục đề cương viết có số; và các mục HSK 2 được phủ mà không có dòng cấp riêng
DANG2 = {'面': '面1', '过去': '过去1'}
THEM2 = [
    ('点2', '点', 'nghĩa "gọi (món)" thêm vào thẻ HSK 1 点 (quyết định B6)'),
    ('过 guo', '过', 'cùng thẻ 过 với mục 过 guò'),
    ('花2', '花', 'cùng thẻ 花 với mục 花1'),
]

def the_hoc():
    """Chữ của mọi thẻ trong data-hsk1.js, theo thứ tự."""
    src = open(HSK1, encoding='utf-8').read()
    return [l.split('|')[0] for u in re.findall(r'\["[^"]*","[^"]*",`(.*?)`,`', src, re.S) for l in u.strip().splitlines()]

# Quyết định 04/12/2026 (docs/KE-HOACH-PHUONG-AN-B.md §1)
QUYET_DINH = {
    # thẻ không có mục từ riêng, ghi cấp 1 kèm căn cứ. Từ 08/12/2026 (docs/BAO-CAO-FIX-HSK1-300-TU.md) đây là
    # "từ bổ trợ ngữ pháp": vẫn là thẻ học cấp 1 nhưng KHÔNG tính vào 300 từ thi HSK 1 (so1 không đếm, ghi ở boTro)
    '子': ('1', '', 'GF0025 cấp 1 mục 489 (hậu tố); 桌子, 杯子, 椅子 là từ HSK 1'),
    '没': ('1', '', '语法大纲 HSK 1: phó từ phủ định 没（有）'),
    '杯': ('1', '', '语法大纲 HSK 1: lượng từ mượn 杯'),
    # thẻ của web có dạng gần với mục của đề cương: tính cho mục đó, không thêm thẻ
    '玩儿': ('1', '玩', ''),
    '没事儿': ('1', '没事', ''),
    '一下儿': ('1', '一下', ''),
    '有时候': ('2', '有时', ''),
}
DANG_GAN = {v[1] for v in QUYET_DINH.values() if v[1]}

def cap(s):
    s = s.replace('HSK ', '').strip()
    return '0' if s in ('—', '') else ('7' if s.startswith('7') else s)

def tao():
    rows = list(csv.DictReader(open(BANG, encoding='utf-8-sig')))
    if len(rows) != 506:
        sys.exit('Bảng đối chiếu phải có 506 dòng, có %d' % len(rows))
    dong = []
    for r in rows:
        h = r['Chữ Hán']
        lv, dg, gc = cap(r['Cấp HSK 3.0 mới']), '', ''
        if h in QUYET_DINH:
            lv, dg, gc = QUYET_DINH[h]
        dong.append('%s|%s|%s|%s' % (h, lv, dg, gc))
    the = the_hoc()
    co = set(the)
    thieu = [r for r in csv.DictReader(open(THIEU, encoding='utf-8-sig')) if r['Chữ Hán'] not in DANG_GAN]
    moi = [h for h in the if h in {r['Chữ Hán'] for r in thieu}]          # theo thứ tự thẻ
    dong += ['%s|1||' % h for h in moi]
    moi2 = the_hsk2()
    dong += ['%s|2|%s|' % (h, DANG2.get(h, '')) for h in moi2]
    t = ['%s|%s|%s' % (r['Chữ Hán'], r['Pinyin'], r['STT đề cương 2025']) for r in thieu if r['Chữ Hán'] not in co]
    so1 = sum(1 for d in dong if d.split('|')[1] == '1' and not d.split('|')[3])   # thẻ thi HSK 1, không đếm thẻ bổ trợ
    bo_tro = [d.split('|')[0] for d in dong if d.split('|')[1] == '1' and d.split('|')[3]]
    out = (
        '/* Cấp của %d thẻ theo đề cương thi HSK mới (phương án B, duyệt 04/12/2026).\n'
        '   TẠO BẰNG tools/tao-cap30.py từ docs/HSK3-0-DOI-CHIEU-506-TU.csv, không sửa tay.\n'
        '   Đề cương: 《中文水平考试 HSK 考试大纲》, 中外语言交流合作中心, phát hành 2025-11, áp dụng 2026-07,\n'
        '   https://www.chinesetest.cn/syllabus (PDF SHA-1 db81a43f7c0ec8caf9165a9f1f9af7e66030e0eb).\n'
        '   LV: chữ|cấp|dạng đề cương|căn cứ. Cấp 1–6, 7 = 7–9, 0 = không có mục riêng (từ mở rộng).\n'
        '   Thẻ cấp 1 có căn cứ là từ bổ trợ ngữ pháp (boTro): thẻ học, không tính vào 300 từ thi HSK 1.\n'
        '   so1: số thẻ thi HSK 1 (không đếm thẻ bổ trợ).\n'
        '   Dạng đề cương: thẻ web được tính cho mục viết khác của đề cương (玩儿 → 玩).\n'
        '   MOI: thẻ HSK 1 thêm ở giai đoạn B3 (04/12/2026), không có trong bảng đối chiếu 506 thẻ.\n'
        '   MOI2: thẻ HSK 2 mới của js/data-hsk2.js (bước 1b, 04/12/2026), cấp 2.\n'
        '   THEM2: mục HSK 2 của đề cương được phủ mà không có dòng cấp riêng: mục|thẻ|ghi chú.\n'
        '   THIEU: từ HSK 1 của đề cương web chưa có thẻ: chữ|pinyin|STT đề cương. */\n'
        'window.CAP30 = {\n'
        '  ten: "中文水平考试 HSK 考试大纲",\n'
        '  coQuan: "中外语言交流合作中心",\n'
        '  phatHanh: "2025-11",\n'
        '  apDung: "2026-07",\n'
        '  url: "https://www.chinesetest.cn/syllabus",\n'
        '  so1: %d,\n'
        '  boTro: "%s",\n'
        '  LV: `\n%s\n`,\n'
        '  MOI: "%s",\n'
        '  MOI2: "%s",\n'
        '  THEM2: `\n%s\n`,\n'
        '  THIEU: `\n%s\n`\n'
        '};\n'
    ) % (len(dong), so1, ' '.join(bo_tro), '\n'.join(dong), ' '.join(moi), ' '.join(moi2), '\n'.join('|'.join(x) for x in THEM2), '\n'.join(t))
    return out, so1, len(t), len(dong), len(moi)

if __name__ == '__main__':
    out, so1, nt, nd, nm = tao()
    if '--kiem' in sys.argv:
        cu = open(RA, encoding='utf-8').read() if os.path.exists(RA) else ''
        sys.exit(0 if cu == out else 'js/data-cap30.js lệch so với bảng: chạy lại tools/tao-cap30.py')
    open(RA, 'w', encoding='utf-8').write(out)
    print('Đã ghi js/data-cap30.js: %d thẻ (thêm %d ở B3), %d thẻ HSK 1 thi (không đếm thẻ bổ trợ), %d từ HSK 1 chưa có thẻ' % (nd, nm, so1, nt))
