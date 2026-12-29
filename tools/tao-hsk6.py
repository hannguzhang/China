#!/usr/bin/env python3
"""Kiểm tra ../docs/HSK6-NGUON-THE.txt và sinh js/data-hsk6.js, đối chiếu với ../docs/HSK6-DOI-CHIEU-TU-VUNG.csv
(1800 mục của tài liệu "Từ vựng HSK6", cô Trần Mỹ Hạnh, meidaychinese.com).

Dạng file nguồn và cách tạo pinyin câu giống HSK 4 (dùng lại tools/tao-hsk4.py).

Kiểm tra: pinyin, số mục và số bài khớp bảng; mỗi từ mới thuộc đúng một bài; câu chỉ dùng từ HSK 1–5 và từ HSK 6
của bài đó hoặc bài trước; từ nào cũng có câu; không có câu trùng;
chữ đa âm hay sai (只 地 还 上 得 过 长) phải được ghi âm.
Từ HSK 5 lấy từ js/data-hsk5.js; từ nào chưa có thẻ ở đó (HSK 5 làm theo đợt) thì lấy tạm ../docs/HSK6-TU-NEN-HSK5.txt.
Còn từ phải lấy tạm thì không cho ghi js/data-hsk6.js.

Chạy:  python3 tools/tao-hsk6.py --nguon   (chỉ kiểm tra file nguồn)
       python3 tools/tao-hsk6.py           (kiểm tra rồi ghi js/data-hsk6.js)
       python3 tools/tao-hsk6.py --kiem    (so js/data-hsk6.js với file nguồn)
       python3 tools/tao-hsk6.py --in 3    (in câu và pinyin của bài 3 để đọc duyệt)
"""
import csv, importlib.util, os, re, sys

TOOLS = os.path.dirname(os.path.abspath(__file__))
WEB = os.path.dirname(TOOLS)
DOCS = os.path.join(os.path.dirname(WEB), 'docs')
JS = os.path.join(WEB, 'js')
NGUON = os.path.join(DOCS, 'HSK6-NGUON-THE.txt')
BANG = os.path.join(DOCS, 'HSK6-DOI-CHIEU-TU-VUNG.csv')
NEN5 = os.path.join(DOCS, 'HSK6-TU-NEN-HSK5.txt')
RA = os.path.join(JS, 'data-hsk6.js')
SO_BAI, SO_MUC = 69, 1800

spec = importlib.util.spec_from_file_location('tao_hsk4', os.path.join(TOOLS, 'tao-hsk4.py'))
h4 = importlib.util.module_from_spec(spec); spec.loader.exec_module(h4)
py = lambda p: re.sub(r"[\s\-'’()]", '', p).lower()

def the_cu():
    """({chữ: pinyin} của HSK 1–5, số từ HSK 5 chưa có thẻ trên web)"""
    out = {}
    for k in '12345':
        f = os.path.join(JS, 'data-hsk%s.js' % k)
        if not os.path.exists(f): continue
        for u in re.findall(r'\["[^"]*","[^"]*",`(.*?)`,`', open(f, encoding='utf-8').read(), re.S):
            for l in u.strip().splitlines():
                x = l.split('|'); out.setdefault(x[0], x[1])
    tam = [l.split('|') for l in open(NEN5, encoding='utf-8').read().splitlines() if l and not l.startswith('//')]
    tam = [x for x in tam if x[0] not in out]
    out.update(tam)
    return out, len(tam)

# chữ đa âm hay bị lấy nhầm âm của thẻ: (mẫu trong câu nguồn, âm thường đúng)
NGO = [(r'(?:^| )只 (?:在|会|看|有|是|想|要|能|用|买|吃|知道|需要|剩|喜欢)(?= |$)', 'zhǐ'), (r'(?:在|把|从|到|^) ?地 (?:上|下|里)(?= |$)', 'dì'),
       (r' 还 (?:给|钱|书)(?= |$)', 'huán'), (r'(?:^| )上 (?:车|小学|大学|中学|学|山|楼|飞机|船|班)(?= |$)', 'shàng'), (r' 得 (?:了|过|病|奖)(?= |$)', 'dé'),
       (r'(?:^| )过 (?:马路|着|好|年|节|生日|河|桥|日子)(?= |$)', 'guò'), (r'(?:^| )长 (?:大|高|得)(?= |$)', 'zhǎng'),
       (r' (?:当选|选|称|成|变|作) 为(?= |$)', 'wéi')]

def tao():
    rows = list(csv.DictReader(open(BANG, encoding='utf-8-sig')))
    cu, thieu5 = the_cu(); loi = []
    if len(rows) != SO_MUC: loi.append('Bảng phải có %d mục, có %d' % (SO_MUC, len(rows)))
    sach = lambda w: w.replace('(是)', '是')
    moi = {}
    for r in rows:
        if r['Trạng thái'] == 'mới': moi[sach(r['Mục từ'])] = r
    am = {}
    for r in rows: am.setdefault(sach(r['Mục từ']), set()).add(py(r['Pinyin']))
    P = dict(cu); h4.NGUON = NGUON
    bai, the, on, socau, cau = h4.doc_nguon(), {}, [], 0, set()
    if [b['k'] for b in bai] != list(range(1, SO_BAI + 1)): loi.append('Phải có đủ bài 1–%d theo thứ tự' % SO_BAI)
    for b in bai:
        for x in b['w']:
            if len(x) != 4 or not all(v.strip() for v in x): loi.append('Dòng từ sai: %s' % '|'.join(x)); continue
            h, p, m, l = x
            if h in cu: loi.append('%s trùng chữ với thẻ HSK 1–5' % h)
            if h not in moi: loi.append('%s không phải mục mới của bảng' % h); continue
            if py(p) not in am[h]: loi.append('%s: pinyin %s khác bảng %s' % (h, p, '/'.join(am[h])))
            n = len(p.split())
            if n != len(h) and not (h.endswith('儿') and p.endswith('r') and n == len(h) - 1): loi.append('%s: pinyin %s lệch số âm tiết' % (h, p))
            if moi[h]['Bài web HSK 6'] != str(b['k']): loi.append('%s ở bài %d, bảng ghi bài %s' % (h, b['k'], moi[h]['Bài web HSK 6']))
            if h in the: loi.append('%s có ở cả bài %d và %d' % (h, the[h], b['k']))
            the[h] = b['k']; P[h] = p
        for h in b['on']:
            if h not in cu or h in moi or h not in am: loi.append('Thẻ ôn lại %s không phải thẻ HSK 1–5 thuộc danh sách HSK 6' % h)
        on += b['on']
    if len(on) != len(set(on)): loi.append('Thẻ ôn lại bị trùng giữa các bài')
    thieu = [h for h in moi if h not in the]
    if thieu: loi.append('Chưa xếp bài: %s' % ' '.join(thieu))
    con = [h for h in am if h not in moi and h not in on]
    if con: loi.append('Mục trùng thẻ cũ chưa xếp ôn lại: %s' % ' '.join(con))
    xong = [b for b in bai if b['s']]
    if [b['k'] for b in xong] != list(range(1, len(xong) + 1)): loi.append('Các bài có câu phải liền nhau từ bài 1')
    dung = set()
    for b in xong:
        b['ra'] = []
        for s in b['s']:
            if len(s) != 2 or not s[1].strip(): loi.append('Dòng câu sai: %s' % '|'.join(s)); continue
            if s[0] in cau: loi.append('Câu trùng: %s' % s[0])
            cau.add(s[0])
            for mau, a in NGO:
                if re.search(mau, s[0]): loi.append('Bài %d: xem lại âm đa âm (thường là %s), ghi {âm} sau chữ — %s' % (b['k'], a, s[0]))
            try: h, p = h4.pinyin_cau(s[0], P)
            except KeyError as e: loi.append('Bài %d: từ %s không phải thẻ — %s' % (b['k'], e, s[0])); continue
            except ValueError as e: loi.append('Bài %d: %s' % (b['k'], e)); continue
            for t in re.sub(r'[，。？！、：]', ' ', h).split():
                dung.add(t)
                if the.get(t, 0) > b['k']: loi.append('Bài %d: "%s" là từ của bài %d — %s' % (b['k'], t, the[t], s[0]))
            b['ra'].append('%s|%s|%s' % (h, p, s[1])); socau += 1
    khong = [h for b in xong for h, *_ in b['w'] if h not in dung]
    if khong: loi.append('Từ chưa có câu: %s' % ' '.join(khong))
    if loi:
        print('LỖI:'); [print('  - ' + l) for l in loi]; sys.exit(1)
    print('%d/%d bài có câu · %d/%d thẻ mới · %d câu · %d thẻ ôn lại · %d từ HSK 5 chưa có thẻ trên web' % (
        len(xong), SO_BAI, sum(len(b['w']) for b in xong), len(the), socau, sum(len(b['on']) for b in xong), thieu5))
    out = ['/* HSK 6 — thẻ mới chia theo chủ đề, %d bài dự kiến; hiện có %d bài.' % (SO_BAI, len(xong)),
           '   TẠO BẰNG tools/tao-hsk6.py từ docs/HSK6-NGUON-THE.txt, không sửa tay.',
           '   Danh sách từ, pinyin, từ loại, nghĩa: tài liệu "Từ vựng HSK6" của cô Trần Mỹ Hạnh (meidaychinese.com), 1800 mục.',
           '   Mỗi dòng từ: chữ|pinyin (cách âm tiết)|nghĩa tiếng Việt|từ loại. Câu mẫu do web soạn, CHỜ NGƯỜI DUYỆT.',
           '   Phần tử thứ 5: thẻ cấp trước có sẵn thuộc danh sách HSK 6 ("ôn lại"); khóa SRS không đổi. */',
           'window.HSK6_RAW = [']
    for i, b in enumerate(xong):
        out.append('["%s","%s",`\n%s\n`,`\n%s\n`,"%s"]%s' % (b['t'], b['hz'], '\n'.join('|'.join(x) for x in b['w']), '\n'.join(b['ra']), ' '.join(b['on']), ',' if i < len(xong) - 1 else ''))
    out.append('];\n')
    return '\n'.join(out), thieu5, xong

if __name__ == '__main__':
    s, thieu5, xong = tao()
    if '--nguon' in sys.argv: print('OK: file nguồn hợp lệ')
    elif '--in' in sys.argv:
        k = int(sys.argv[sys.argv.index('--in') + 1]); print('\n'.join(xong[k - 1]['ra']))
    elif '--kiem' in sys.argv:
        if not os.path.exists(RA) or open(RA, encoding='utf-8').read() != s: sys.exit('js/data-hsk6.js lệch với docs/HSK6-NGUON-THE.txt: chạy lại tools/tao-hsk6.py')
        print('OK: data-hsk6.js khớp file nguồn')
    elif thieu5: sys.exit('Chưa ghi: còn %d từ HSK 5 chưa có thẻ trong js/data-hsk5.js nên chưa nối HSK 6 vào web.' % thieu5)
    else:
        open(RA, 'w', encoding='utf-8').write(s); print('Đã ghi', RA)
