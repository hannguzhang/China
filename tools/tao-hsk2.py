#!/usr/bin/env python3
"""Sinh js/data-hsk2.js (HSK 2 theo đề cương thi HSK 2025, bước 1b) từ file nguồn dễ đọc ../docs/HSK2-NGUON-THE.txt
và đối chiếu với bảng ../docs/HSK2-DE-CUONG-200-TU.csv (giai đoạn B6).

File nguồn: mỗi bài bắt đầu bằng dòng  ## Chủ đề|chữ đại diện|thẻ HSK 1 ôn lại (cách nhau dấu cách)
rồi các dòng từ  chữ|pinyin|nghĩa , dòng  --  , rồi các dòng câu  từ cách nhau dấu cách|pinyin|nghĩa .
Từ loại lấy từ bảng B6 (từ loại của đề cương; phần trong ngoặc là nghĩa phụ, bỏ).

Kiểm tra khi sinh (dừng nếu sai):
- 104 thẻ mới đúng như bảng B6 (93 từ chưa có + 11 từ mở rộng), đúng bài đề xuất;
- pinyin thẻ khớp đề cương (bỏ dấu cách);
- 93 thẻ ôn lại đúng là 93 thẻ HSK 2 có sẵn, mỗi thẻ ở đúng một bài.

Chạy:  python3 tools/tao-hsk2.py          (ghi file)
       python3 tools/tao-hsk2.py --kiem   (chỉ so với file hiện có)
"""
import csv, os, re, sys

WEB = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DOCS = os.path.join(os.path.dirname(WEB), 'docs')
NGUON = os.path.join(DOCS, 'HSK2-NGUON-THE.txt')
BANG = os.path.join(DOCS, 'HSK2-DE-CUONG-200-TU.csv')
RA = os.path.join(WEB, 'js', 'data-hsk2.js')
DANG = {'面': '面1', '过去': '过去1'}   # thẻ web ↔ mục đề cương có số phân biệt

def doc_nguon():
    bai = []
    for l in open(NGUON, encoding='utf-8').read().splitlines():
        if not l.strip(): continue
        if l.startswith('## '):
            t, hz, on = l[3:].split('|')
            bai.append({'t': t, 'hz': hz, 'on': on.split(), 'w': [], 's': [], 'phan': 'w'})
        elif l.strip() == '--': bai[-1]['phan'] = 's'
        else: bai[-1][bai[-1]['phan']].append(l.split('|'))
    return bai

def tao():
    rows = list(csv.DictReader(open(BANG, encoding='utf-8-sig')))
    loi = []
    moi = {r['Mục đề cương']: r for r in rows if r['Trạng thái trên web'].startswith(('chưa có', 'từ mở rộng'))}
    co = {}
    for r in rows:
        if r['Trạng thái trên web'].startswith('đã là thẻ'):
            co.setdefault(r['Thẻ web (bài HSK 1)'] and r['Mục đề cương'], r)
    bai = doc_nguon()
    if len(bai) != 10: loi.append('Phải có 10 bài, có %d' % len(bai))
    the, on = [], []
    for k, b in enumerate(bai, 1):
        for x in b['w']:
            if len(x) != 3: loi.append('Dòng từ sai: %s' % '|'.join(x)); continue
            h, p, m = x
            r = moi.get(DANG.get(h, h))
            if not r: loi.append('%s không phải từ mới HSK 2 của bảng B6' % h); continue
            if re.sub(r'\s', '', p) != re.sub(r'\s', '', r['Pinyin đề cương']):
                loi.append('%s: pinyin %s khác đề cương %s' % (h, p, r['Pinyin đề cương']))
            if '(bài %d)' % (22 + k) not in r['Bài HSK 2 đề xuất']:
                loi.append('%s ở bài %d, bảng B6 đề xuất %s' % (h, k, r['Bài HSK 2 đề xuất']))
            the.append(h)
            x.append(re.sub(r'、?（.*?）', '', r['Từ loại đề cương']))
        for s in b['s']:
            if len(s) != 3: loi.append('Dòng câu sai: %s' % '|'.join(s))
        on += b['on']
    if len(the) != 104 or len(set(the)) != 104: loi.append('Phải có 104 thẻ mới khác nhau, có %d' % len(set(the)))
    thieu = set(DANG.get(h, h) for h in the) ^ set(moi)
    if thieu: loi.append('Lệch với bảng B6: %s' % ' '.join(sorted(thieu)))
    # 93 thẻ ôn lại: chữ của thẻ web (cột "Mục đề cương" của dòng đã là thẻ, trừ 过/过 và 花1/花2 gộp một thẻ)
    the_co = set()
    for r in rows:
        if r['Trạng thái trên web'].startswith('đã là thẻ'):
            the_co.add(re.sub(r'\d$', '', r['Mục đề cương']))
    if len(on) != len(set(on)): loi.append('Thẻ ôn lại bị trùng giữa các bài')
    if set(on) != the_co: loi.append('Thẻ ôn lại lệch với bảng B6: thiếu %s · thừa %s' % (' '.join(sorted(the_co - set(on))), ' '.join(sorted(set(on) - the_co))))
    if loi:
        print('LỖI:'); [print('  - ' + l) for l in loi]; sys.exit(1)
    out = ['/* HSK 2 — 104 thẻ mới, chia 10 bài (bài 23–32, hiển thị Bài 1–10) theo đề cương thi HSK 2025 (phương án B, bước 1b, 04/12/2026).',
           '   TẠO BẰNG tools/tao-hsk2.py từ docs/HSK2-NGUON-THE.txt, không sửa tay. Kiểm tra câu: python3 tools/kiem-tra-cau-mau.py',
           '   Mỗi dòng từ: chữ|pinyin (cách âm tiết)|nghĩa tiếng Việt|từ loại đề cương.',
           '   Câu mẫu chỉ dùng thẻ HSK 1 và thẻ HSK 2 của bài đó và các bài trước. Câu tiếng Trung soạn ở bước 1b, chờ người duyệt.',
           '   Phần tử thứ 5: thẻ HSK 1 có sẵn thuộc đề cương HSK 2 (93 thẻ "ôn lại"), xếp vào bài theo chủ đề; khóa SRS không đổi. */',
           'window.HSK2_RAW = [']
    for i, b in enumerate(bai):
        out.append('["%s","%s",`\n%s\n`,`\n%s\n`,"%s"]%s' % (b['t'], b['hz'], '\n'.join('|'.join(x) for x in b['w']),
                   '\n'.join('|'.join(s) for s in b['s']), ' '.join(b['on']), ',' if i < len(bai) - 1 else ''))
    out.append('];\n')
    return '\n'.join(out)

if __name__ == '__main__':
    s = tao()
    if '--kiem' in sys.argv:
        if open(RA, encoding='utf-8').read() != s: sys.exit('js/data-hsk2.js lệch với docs/HSK2-NGUON-THE.txt: chạy lại tools/tao-hsk2.py')
        print('OK: data-hsk2.js khớp file nguồn')
    else:
        open(RA, 'w', encoding='utf-8').write(s); print('Đã ghi', RA)
