#!/usr/bin/env python3
"""Tạo js/data-exam-hsk6.js (đề thi thử HSK 6) từ ../docs/HSK6-NGUON-DE-THI.txt (bước 6 của HSK 6, 25/12/2026).
Tách từ và ghép pinyin bằng tools/tao-bai-khoa-hsk6.py, nên file nguồn chỉ có chữ và nghĩa.

File nguồn, mỗi phần mở bằng "==== TÊN", mỗi khối mở bằng "##":
  NGAN     Nghe P1: |đoạn|nghĩa · + câu đúng với đoạn|nghĩa · - câu sai|nghĩa (ba dòng) · y vì sao đúng
  DAI      Nghe P2: một hoặc nhiều dòng |đoạn|nghĩa, rồi 4 câu hỏi (? + - - - y)
  PHONG    Nghe P3: phỏng vấn, lời ghi 女|chữ|nghĩa · 男|chữ|nghĩa; 4 câu hỏi
  DIEN     Đọc P1: |đoạn có 5 [từ] cần điền|nghĩa · rồi 5 dòng theo thứ tự: = sai sai sai|vì sao chọn từ đúng
  CHEN     Đọc P2: |câu|nghĩa, *|câu bị lấy ra|nghĩa (5 câu), x|câu thừa|nghĩa (1 câu), y cách nhận ra
  DOC      Đọc P3: một hoặc nhiều dòng |đoạn|nghĩa, rồi 4 câu hỏi
  VIET1    đề|nghĩa|gợi ý|bài mẫu|nghĩa   (văn bản thường dùng, từ 150 chữ)
  VIET2    như VIET1                        (nêu ý kiến, từ 300 chữ)
Tách sai thì chèn / vào chỗ cần cắt; âm khác thẻ thì ghi ngay sau chữ: 还{huán}书.
Chạy:  python3 tools/tao-de-hsk6.py           (ghi js/data-exam-hsk6.js)
       python3 tools/tao-de-hsk6.py --kiem    (chỉ so, báo nếu lệch)
       python3 tools/tao-de-hsk6.py --xem     (in chữ đã tách từ và pinyin để soát)
Kiểm tra nội dung: python3 tools/kiem-tra-de-hsk6.py
"""
import importlib.util, json, os, re, sys

WEB = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
NGUON = os.path.join(os.path.dirname(WEB), 'docs', 'HSK6-NGUON-DE-THI.txt')
RA = os.path.join(WEB, 'js', 'data-exam-hsk6.js')
spec = importlib.util.spec_from_file_location('bk', os.path.join(WEB, 'tools', 'tao-bai-khoa-hsk6.py'))
bk = importlib.util.module_from_spec(spec); spec.loader.exec_module(bk)
DAU_TEP = '''/* Dữ liệu đề thi thử HSK 6 (82 câu, js/exam-hsk6.js), bước 6 HSK 6 (25/12/2026).
   TẠO BẰNG tools/tao-de-hsk6.py từ docs/HSK6-NGUON-DE-THI.txt, không sửa tay. Kiểm tra: python3 tools/kiem-tra-de-hsk6.py
   Nội dung do web soạn, CHƯA có giáo viên bản ngữ duyệt. Chỉ dùng từ vựng HSK 1–6 của web, tên riêng và số đếm.
   Dạng đề theo《HSK（六级）笔试 考试结构与样题》(中外语言交流合作中心), không chép câu mẫu của tài liệu.
   Đáp án đầu tiên là đáp án đúng; web tự xáo. Mỗi chuỗi: [chữ cách từ, pinyin, nghĩa]. */
window.EXAM6 = '''
loi = []
PHAN = ('NGAN', 'DAI', 'PHONG', 'DIEN', 'CHEN', 'DOC', 'VIET1', 'VIET2')
def d(s, cho): return list(bk.dich(s, 69, loi, cho))
def tu(w, cho):
    h, p = d(w, cho); return [h, p[:1].lower() + p[1:]]

def dien(s, cho):
    """Đoạn có [từ] → các khúc chữ quanh chỗ trống (mỗi khúc [chữ, pinyin]) và danh sách từ đúng."""
    K = []
    for k in re.split(r'\[.+?\]', s):
        dau = re.match(r'[%s]*' % re.escape(bk.DAU), k).group(); than = k[len(dau):]
        h, p = d(than, cho) if than else ['', '']
        q = ''.join({'，': ',', '。': '.', '？': '?', '！': '!', '、': ',', '：': ':'}[c] for c in dau)
        K.append([(dau + ' ' + h).strip(), (q + ' ' + p).strip()])
    return K, re.findall(r'\[(.+?)\]', s)

def doc():
    K = {k: [] for k in PHAN}; ten = t = None
    for so, l in enumerate(open(NGUON, encoding='utf-8').read().splitlines(), 1):
        if not l.strip() or l.startswith('//'): continue
        cho = 'dòng %d' % so
        if l.startswith('==== '): ten = l[5:].strip(); t = None; continue
        if ten not in PHAN: loi.append('%s: ngoài phần nào' % cho); continue
        x = l.split('|')
        if ten in ('VIET1', 'VIET2'):
            if len(x) != 5: loi.append('%s: cần 5 cột' % cho); continue
            K[ten].append({'q': d(x[0], cho) + [x[1]], 'g': x[2], 'ex': d(x[3], cho) + [x[4]]}); continue
        if l.startswith('##'): t = {'l': []}; K[ten].append(t); continue
        if t is None: loi.append('%s: thiếu ##' % cho); continue
        if l.startswith('y '):
            if ten in ('NGAN', 'CHEN'): t['y'] = l[2:].strip()
            else: t['qs'][-1]['y'] = l[2:].strip()
        elif l.startswith('= '):
            w = l[2:].split('|'); sai = w[0].split(); i = len(t['o'])
            if len(w) != 2 or len(sai) != 3 or i > 4: loi.append('%s: cần ba từ sai|giải thích' % cho); continue
            t['o'].append({'a': [tu(v, cho) for v in [t['w'][i]] + sai], 'y': w[1].strip()})
        elif l[:2] in ('? ', '+ ', '- '):
            y = l[2:].split('|')
            if len(y) != 2: loi.append('%s: cần chữ|nghĩa: %s' % (cho, l)); continue
            z = d(y[0], cho) + [y[1]]
            if l[0] == '?': t.setdefault('qs', []).append({'q': z, 'a': [], 'y': ''}); continue
            a = t.setdefault('a', []) if ten == 'NGAN' else t['qs'][-1]['a']
            if (l[0] == '+') != (not a): loi.append('%s: đáp án đúng phải đứng đầu, chỉ một' % cho)
            a.append(z)
        elif len(x) != 3: loi.append('%s: sai định dạng: %s' % (cho, l))
        elif ten == 'DIEN':
            t['s'], t['w'] = dien(x[1], cho); t['m'] = x[2]; t['o'] = []; t.pop('l')
        elif ten == 'CHEN': t['l'].append(d(x[1], cho) + [x[2], {'': 0, '*': 1, 'x': 2}[x[0]]])
        else: t['l'].append([x[0]] + d(x[1], cho) + [x[2]])
    for t in K['DIEN']: t.pop('w')
    return K

if __name__ == '__main__':
    K = doc()
    if '--xem' in sys.argv:
        def in_(o):
            if isinstance(o, dict): [in_(v) for v in o.values()]
            elif isinstance(o, list):
                s = [z for z in o if isinstance(z, str)]
                if len(s) >= 2 and re.search('[一-鿿]', ''.join(s[:2])): print(' | '.join(s[:3]))
                else: [in_(v) for v in o]
        in_(K)
    for l in loi: print('LỖI', l)
    print(' · '.join('%s %d' % (k, len(v)) for k, v in K.items()))
    if loi: sys.exit(1)
    s = DAU_TEP + '{\n' + ',\n'.join('"%s": [\n%s\n]' % (k, ',\n'.join(json.dumps(x, ensure_ascii=False) for x in v)) for k, v in K.items()) + '\n};\n'
    if '--kiem' in sys.argv:
        if open(RA, encoding='utf-8').read() != s: sys.exit('js/data-exam-hsk6.js lệch với docs/HSK6-NGUON-DE-THI.txt: chạy lại tools/tao-de-hsk6.py')
        print('OK: đề thi HSK 6 khớp file nguồn')
    elif '--xem' not in sys.argv: open(RA, 'w', encoding='utf-8').write(s); print('Đã ghi', RA)
