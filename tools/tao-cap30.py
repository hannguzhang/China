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
HSK3 = os.path.join(WEB, 'js', 'data-hsk3.js')
BANG3 = os.path.join(DOCS, 'HSK3-DOI-CHIEU-TU-VUNG.csv')

# HSK 3: thẻ "theo đề cương ngữ pháp" (NP3 của tools/tao-hsk3.py, duyệt 11/12/2026): ngoài 500 từ thi, cấp 0
NP3 = ('不必', '盘', '所')

# HSK 4 (24/12/2026): thẻ mới của data-hsk4.js, cấp 4. Thẻ "theo giáo trình" / "theo đề cương ngữ pháp" của HSK 3 mà danh sách HSK 4 có
# (bảng docs/HSK4-DOI-CHIEU-TU-VUNG.csv) được ghi cấp 4 thay cho 0: khi học HSK 3 vẫn mang nhãn cũ (js/curriculum.js).
HSK4 = os.path.join(WEB, 'js', 'data-hsk4.js')
BANG4 = os.path.join(DOCS, 'HSK4-DOI-CHIEU-TU-VUNG.csv')
THEM4 = [
    ('啊 ā', '啊', 'thán từ ā thêm vào thẻ HSK 2 啊'),
    ('重 chóng', '重', 'chóng "lại, lần nữa" thêm vào thẻ HSK 1 重 zhòng'),
    ('等', '等', 'trợ từ "vân vân" thêm vào thẻ HSK 1 等'),
    ('干 gān', '干', 'gān "khô" thêm vào thẻ HSK 1 干 gàn'),
    ('两', '两', '"lạng" thêm vào thẻ HSK 1 两'),
    ('为 wéi', '为', 'wéi "là, làm" thêm vào thẻ HSK 3 为 wèi'),
    ('着 zháo', '着', 'zháo "cháy; trúng" thêm vào thẻ HSK 1 着 zhe'),
    ('种 zhòng', '种', 'zhòng "trồng" thêm vào thẻ HSK 3 种 zhǒng'),
]
def the_hsk4():
    if not os.path.exists(HSK4): return []
    src = open(HSK4, encoding='utf-8').read()
    return [l.split('|')[0] for u in re.findall(r'\["[^"]*","[^"]*",`(.*?)`,`', src, re.S) for l in u.strip().splitlines()]
def muc_hsk4():
    return {r['Mục từ'] for r in csv.DictReader(open(BANG4, encoding='utf-8-sig')) if r['Trạng thái trên web'].startswith('đã có thẻ')}

# HSK 5 (25/12/2026): như HSK 4. Thẻ GT3/NP3 có trong danh sách HSK 5 (mà không có ở HSK 4) được ghi cấp 5.
HSK5 = os.path.join(WEB, 'js', 'data-hsk5.js')
BANG5 = os.path.join(DOCS, 'HSK5-DOI-CHIEU-TU-VUNG.csv')
THEM5 = [
    ('白', '白', 'phó từ "uổng công" thêm vào thẻ HSK 1 白'),
    ('背 bèi', '背', 'bèi "lưng" thêm vào thẻ HSK 4 背 bēi'),
    ('本', '本', '"này, của mình" thêm vào thẻ HSK 1 本'),
    ('别', '别', '"chia tay" thêm vào thẻ HSK 1 别'),
    ('才', '才', '"tài năng" thêm vào thẻ HSK 3 才'),
    ('当 dàng', '当', 'dàng "coi là; tưởng là" thêm vào thẻ HSK 4 当 dāng'),
    ('倒 dǎo', '倒', 'dǎo "đổ, ngã; phá sản" thêm vào thẻ HSK 4 倒 dào'),
    ('行 háng', '行', 'háng "hàng, dòng; ngành" thêm vào thẻ HSK 1 行 xíng'),
    ('好 hào', '好', 'hào "thích, ham" thêm vào thẻ HSK 1 好 hǎo'),
    ('看 kān', '看', 'kān "trông, coi giữ" thêm vào thẻ HSK 1 看 kàn'),
    ('量 liàng', '量', 'liàng "lượng, mức" thêm vào thẻ HSK 4 量 liáng'),
    ('面', '面', '"khuôn mặt; mì" thêm vào thẻ HSK 2 面'),
    ('省', '省', '"tiết kiệm" thêm vào thẻ HSK 4 省'),
    ('数 shǔ', '数', 'shǔ "đếm" thêm vào thẻ HSK 4 数 shù'),
    ('所', '所', '"nơi, chỗ" thêm vào thẻ HSK 3 所'),
    ('头 tou', '头', 'tou hậu tố danh từ thêm vào thẻ HSK 2 头 tóu'),
    ('为 wéi (为……所)', '为', 'wéi "bị, được" thêm vào thẻ HSK 3 为 wèi'),
    ('喂', '喂', '"cho ăn" thêm vào thẻ HSK 1 喂'),
]
def the_hsk5():
    if not os.path.exists(HSK5): return []
    src = open(HSK5, encoding='utf-8').read()
    return [l.split('|')[0] for u in re.findall(r'\["[^"]*","[^"]*",`(.*?)`,`', src, re.S) for l in u.strip().splitlines()]
def muc_hsk5():
    if not os.path.exists(HSK5): return set()
    return {r['Mục từ'] for r in csv.DictReader(open(BANG5, encoding='utf-8-sig')) if r['Trạng thái trên web'].startswith('đã có thẻ')}

# HSK 6 (25/12/2026): như HSK 5.
HSK6 = os.path.join(WEB, 'js', 'data-hsk6.js')
BANG6 = os.path.join(DOCS, 'HSK6-DOI-CHIEU-TU-VUNG.csv')
THEM6 = [
    ('冲 chòng', '冲', 'chòng "hướng về" thêm vào thẻ HSK 5 冲 chōng'),
    ('待 dài', '待', 'dài "chờ; đối đãi" thêm vào thẻ HSK 4 待 dāi'),
    ('地方 dìfāng', '地方', 'dìfāng "địa phương" thêm vào thẻ HSK 1 地方 dìfang'),
    ('该', '该', '"này, đó" (văn viết) thêm vào thẻ HSK 3 该'),
    ('划 huà', '划', 'huà "vạch, phân chia" thêm vào thẻ HSK 5 划 huá'),
    ('结 jiē', '结', 'jiē "ra (quả)" thêm vào thẻ HSK 5 结 jié'),
    ('结果 jiēguǒ', '结果', 'jiēguǒ "ra quả" thêm vào thẻ HSK 4 结果 jiéguǒ'),
    ('落 là', '落', 'là "bỏ sót, để quên" thêm vào thẻ HSK 4 落 luò'),
    ('扇 shàn', '扇', 'shàn "cánh (lượng từ)" thêm vào thẻ HSK 5 扇 shān'),
    ('升', '升', '"lít" thêm vào thẻ HSK 5 升'),
    ('所', '所', 'trợ từ 所 + động từ thêm vào thẻ HSK 3 所'),
    ('炸 zhà', '炸', 'zhà "nổ" thêm vào thẻ HSK 5 炸 zhá'),
    ('支', '支', '"chống đỡ, chi trả" thêm vào thẻ HSK 5 支'),
    ('中 zhòng', '中', 'zhòng "trúng" thêm vào thẻ HSK 1 中 zhōng'),
    ('转 zhuàn', '转', 'zhuàn "xoay vòng" thêm vào thẻ HSK 4 转 zhuǎn'),
]
def the_hsk6():
    if not os.path.exists(HSK6): return []
    src = open(HSK6, encoding='utf-8').read()
    return [l.split('|')[0] for u in re.findall(r'\["[^"]*","[^"]*",`(.*?)`,`', src, re.S) for l in u.strip().splitlines()]
def muc_hsk6():
    if not os.path.exists(HSK6): return set()
    return {r['Mục từ'] for r in csv.DictReader(open(BANG6, encoding='utf-8-sig')) if r['Trạng thái'].startswith('đã có thẻ')}

def the_hsk3():
    """(từ thi, từ theo giáo trình, từ theo đề cương ngữ pháp) của data-hsk3.js theo thứ tự; từ theo giáo trình = từ không có STT đề cương trong bảng HSK 3."""
    if not os.path.exists(HSK3): return [], [], []
    src = open(HSK3, encoding='utf-8').read()
    the = [l.split('|')[0] for u in re.findall(r'\["[^"]*","[^"]*",`(.*?)`,`', src, re.S) for l in u.strip().splitlines()]
    gt = {r['Mục từ'] for r in csv.DictReader(open(BANG3, encoding='utf-8-sig')) if not r['STT đề cương 2025']}
    return [h for h in the if h not in gt and h not in NP3], [h for h in the if h in gt], [h for h in the if h in NP3]

def the_hsk2():
    """Chữ của các thẻ trong data-hsk2.js (bước 1b của HSK 2), theo thứ tự; rỗng nếu chưa có file."""
    if not os.path.exists(HSK2): return []
    src = open(HSK2, encoding='utf-8').read()
    return [l.split('|')[0] for u in re.findall(r'\["[^"]*","[^"]*",`(.*?)`,`', src, re.S) for l in u.strip().splitlines()]

# HSK 2 (bước 1b, 04/12/2026): thẻ web ↔ mục đề cương viết có số; và các mục HSK 2 được phủ mà không có dòng cấp riêng
DANG2 = {'面': '面1', '过去': '过去1'}
# HSK 3 (phương án A, duyệt 11/12/2026): mục HSK 3 trùng chữ với thẻ HSK 1/2, phủ bằng nghĩa thêm vào thẻ cũ (khóa SRS giữ nguyên)
THEM3 = [
    ('长', '长', 'zhǎng "mọc, lớn lên" thêm vào thẻ HSK 2 长 cháng'),
    ('只', '只', 'zhǐ "chỉ" thêm vào thẻ HSK 1 只 zhī'),
    ('还', '还', 'huán "trả lại" thêm vào thẻ HSK 1 还 hái'),
    ('会2', '会', 'danh từ "cuộc họp" thêm vào thẻ HSK 1 会'),
    ('得', '得', 'dé "được", děi "phải" thêm vào thẻ HSK 2 得 de'),
    ('地', '地', 'dì "đất, mặt đất" thêm vào thẻ HSK 1 地 de'),
    ('过去2', '过去', 'danh từ "quá khứ" thêm vào thẻ HSK 2 过去'),
]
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
    moi3, gt3, np3 = the_hsk3()
    m4 = muc_hsk4(); moi4 = the_hsk4(); m5 = muc_hsk5(); moi5 = the_hsk5(); m6 = muc_hsk6(); moi6 = the_hsk6()
    dong += ['%s|3||' % h for h in moi3] + ['%s|%d||' % (h, 4 if h in m4 else 5 if h in m5 else 6 if h in m6 else 0) for h in gt3 + np3]
    dong += ['%s|4||' % h for h in moi4] + ['%s|5||' % h for h in moi5] + ['%s|6||' % h for h in moi6]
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
        '   MOI3: thẻ HSK 3 mới (từ thi) của js/data-hsk3.js (bước 1b, 11/12/2026), cấp 3.\n'
        '   THEM3: mục HSK 3 trùng chữ với thẻ HSK 1/2, phủ bằng nghĩa thêm vào thẻ cũ: mục|thẻ|ghi chú.\n'
        '   GT3: thẻ HSK 3 "theo giáo trình" (新HSK教程3, ngoài đề cương), cấp 0, nhãn "Mở rộng · theo giáo trình".\n'
        '   NP3: thẻ HSK 3 "theo đề cương ngữ pháp" (có trong phần ngữ pháp của đề cương, ngoài 500 từ thi), cấp 0.\n'
        '   MOI4: thẻ HSK 4 mới của js/data-hsk4.js (24/12/2026), cấp 4. Thẻ GT3/NP3 có trong danh sách HSK 4 cũng ghi cấp 4.\n'
        '   THEM4: mục HSK 4 trùng chữ với thẻ cũ, phủ bằng nghĩa thêm vào thẻ cũ: mục|thẻ|ghi chú.\n'
        '   MOI5, THEM5: như MOI4, THEM4 cho HSK 5 (js/data-hsk5.js, 25/12/2026), cấp 5.\n'
        '   MOI6, THEM6: như trên cho HSK 6 (js/data-hsk6.js, 25/12/2026), cấp 6.\n'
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
        '  MOI3: "%s",\n'
        '  GT3: "%s",\n'
        '  NP3: "%s",\n'
        '  THEM3: `\n%s\n`,\n'
        '  MOI4: "%s",\n'
        '  THEM4: `\n%s\n`,\n'
        '  MOI5: "%s",\n'
        '  THEM5: `\n%s\n`,\n'
        '  MOI6: "%s",\n'
        '  THEM6: `\n%s\n`,\n'
        '  THIEU: `\n%s\n`\n'
        '};\n'
    ) % (len(dong), so1, ' '.join(bo_tro), '\n'.join(dong), ' '.join(moi), ' '.join(moi2), '\n'.join('|'.join(x) for x in THEM2), ' '.join(moi3), ' '.join(gt3), ' '.join(np3), '\n'.join('|'.join(x) for x in THEM3), ' '.join(moi4), '\n'.join('|'.join(x) for x in THEM4), ' '.join(moi5), '\n'.join('|'.join(x) for x in THEM5), ' '.join(moi6), '\n'.join('|'.join(x) for x in THEM6), '\n'.join(t))
    return out, so1, len(t), len(dong), len(moi)

if __name__ == '__main__':
    out, so1, nt, nd, nm = tao()
    if '--kiem' in sys.argv:
        cu = open(RA, encoding='utf-8').read() if os.path.exists(RA) else ''
        sys.exit(0 if cu == out else 'js/data-cap30.js lệch so với bảng: chạy lại tools/tao-cap30.py')
    open(RA, 'w', encoding='utf-8').write(out)
    print('Đã ghi js/data-cap30.js: %d thẻ (thêm %d ở B3), %d thẻ HSK 1 thi (không đếm thẻ bổ trợ), %d từ HSK 1 chưa có thẻ' % (nd, nm, so1, nt))
