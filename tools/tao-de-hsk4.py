#!/usr/bin/env python3
"""Tạo js/data-exam-hsk4.js (đề thi thử HSK 4) từ ../docs/HSK4-NGUON-DE-THI.txt (bước 6 của HSK 4, 24/12/2026).
Tách từ và ghép pinyin bằng tools/tao-bai-khoa-hsk4.py, nên file nguồn chỉ có chữ và nghĩa.

File nguồn, mỗi phần mở bằng "==== TÊN":
  NGHE     ## hoi2 | hoi4 | ngan | dai (2 câu hỏi) | dai3 (3 câu hỏi); lời: A|chữ|nghĩa (đoạn: |chữ|nghĩa);
           ? câu hỏi|nghĩa · + đáp án đúng|nghĩa · - đáp án sai|nghĩa (ba dòng) · y vì sao đúng
  DOC      ## ngan (1 câu ★) | dai2 | dai3; viết như NGHE
  TUCAU    loại|câu với [từ]|nghĩa|từ khác trong kho cũng đặt được
  TUTHOAI  như TUCAU, hai lượt cách nhau bằng " ‖ " ở chữ và nghĩa
  CHEN     ## 3 | 4 (số câu bị lấy ra); |câu|nghĩa hoặc *|câu bị lấy ra|nghĩa; y giải thích
  DATCAU   từ|câu mẫu|nghĩa
  BAIVIET  đề|nghĩa|gợi ý|bài mẫu|nghĩa
Chạy:  python3 tools/tao-de-hsk4.py           (ghi js/data-exam-hsk4.js)
       python3 tools/tao-de-hsk4.py --kiem    (chỉ so, báo nếu lệch)
       python3 tools/tao-de-hsk4.py --xem     (in chữ đã tách từ và pinyin để soát)
Kiểm tra nội dung: python3 tools/kiem-tra-de-hsk4.py
"""
import importlib.util, json, os, re, sys

WEB = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
NGUON = os.path.join(os.path.dirname(WEB), 'docs', 'HSK4-NGUON-DE-THI.txt')
RA = os.path.join(WEB, 'js', 'data-exam-hsk4.js')
spec = importlib.util.spec_from_file_location('bk', os.path.join(WEB, 'tools', 'tao-bai-khoa-hsk4.py'))
bk = importlib.util.module_from_spec(spec); spec.loader.exec_module(bk)
NGHIA = {h: v[1] for h, v in bk.h4.the_cu().items()}
NGHIA.update({x[0]: x[2] for b in bk.h4.doc_nguon() for x in b['w']})
DAU_TEP = '''/* Dữ liệu đề thi thử HSK 4 (70 câu, js/exam-hsk4.js), bước 6 HSK 4 (24/12/2026).
   TẠO BẰNG tools/tao-de-hsk4.py từ docs/HSK4-NGUON-DE-THI.txt, không sửa tay. Kiểm tra: python3 tools/kiem-tra-de-hsk4.py
   Nội dung do web soạn, CHƯA có giáo viên bản ngữ duyệt. Chỉ dùng từ vựng thi HSK 1–4 của đề cương, tên riêng và số đếm.
   Dạng đề theo《HSK（四级）考试结构与样题》(中外语言交流合作中心, 2025), không chép câu mẫu của tài liệu.
   Đáp án đầu tiên là đáp án đúng; web tự xáo. Mỗi chuỗi: [chữ cách từ, pinyin, nghĩa]. */
window.EXAM4 = '''
loi = []
def d(s, cho): return list(bk.dich(s, 40, loi, cho))
def am_the(w): return re.sub(r'\s+', '', bk.P[w].replace('_', ' '))

def trong(s, cho):
    """'câu [từ] …' → chữ và pinyin có [ ] quanh từ cần điền."""
    m = re.fullmatch(r'(.*?)\[(.+?)\](.*)', s)
    if not m: return d(s, cho) + ['']
    a, w, b = m.groups(); w0 = re.sub(r'\{.*?\}', '', w)
    h, p = d(a + ('/' if a and a[-1] not in bk.DAU else '') + w + ('/' if b and b[0] not in bk.DAU else '') + b, cho)
    i = len(d(a, cho)[0].split()) if a else 0
    t = h.split()
    if i >= len(t) or not t[i].startswith(w0): loi.append('%s: tách sai chỗ trống: %s' % (cho, h)); return [h, p, w0]
    t[i] = '[%s]%s' % (w0, t[i][len(w0):])
    k = [x for x in re.finditer(r'(?<![\w])%s(?![\w])' % re.escape(am_the(w0)), p, re.I)]
    if len(k) != 1: loi.append('%s: không tìm được pinyin %s trong %s' % (cho, am_the(w0), p)); return [h, p, w0]
    p = p[:k[0].start()] + '[' + k[0].group() + ']' + p[k[0].end():]
    return [' '.join(t), p, w0]

def doc():
    K = {k: [] for k in ('NGHE', 'DOC', 'TUCAU', 'TUTHOAI', 'CHEN', 'DATCAU', 'BAIVIET')}; ten = None; t = None
    for so, l in enumerate(open(NGUON, encoding='utf-8').read().splitlines(), 1):
        if not l.strip() or l.startswith('//'): continue
        cho = 'dòng %d' % so
        if l.startswith('==== '): ten = l[5:].strip(); t = None; continue
        x = l.split('|')
        if ten in ('NGHE', 'DOC', 'CHEN'):
            if l.startswith('## '): t = {'t': l[3:].strip(), 'l': []}; K[ten].append(t); continue
            if l.startswith('y '):
                if ten == 'CHEN': t['y'] = l[2:]
                else: t['qs'][-1]['y'] = l[2:]
                continue
            if ten == 'CHEN': t['l'].append(d(x[1], cho) + [x[2], 1 if x[0] == '*' else 0]); continue
            if l[:2] in ('? ', '+ ', '- '):
                y = l[2:].split('|')
                if len(y) != 2: loi.append('%s: cần chữ|nghĩa: %s' % (cho, l)); continue
                z = d(y[0], cho) + [y[1]]
                if l[0] == '?': t.setdefault('qs', []).append({'q': z, 'a': [], 'y': ''})
                else:
                    if (l[0] == '+') != (not t['qs'][-1]['a']): loi.append('%s: đáp án đúng phải đứng đầu, chỉ một' % cho)
                    t['qs'][-1]['a'].append(z)
                continue
            if len(x) != 3: loi.append('%s: sai định dạng: %s' % (cho, l)); continue
            t['l'].append([x[0]] + d(x[1], cho) + [x[2]])
        elif ten in ('TUCAU', 'TUTHOAI'):
            if len(x) != 4: loi.append('%s: cần 4 cột: %s' % (cho, l)); continue
            H = [trong(s.strip(), cho) for s in x[1].split('‖')]
            w = [h[2] for h in H if h[2]]
            K[ten].append({'c': x[0], 'w': w[0] if len(w) == 1 else '', 'wp': am_the(w[0]) if w else '', 'h': [h[0] for h in H], 'p': [h[1] for h in H], 'm': [s.strip() for s in x[2].split('‖')], 'x': x[3].split()})
        elif ten == 'DATCAU': K[ten].append({'w': x[0], 'p': am_the(x[0]), 'm': NGHIA[x[0]], 'ex': d(x[1], cho) + [x[2]]})
        elif ten == 'BAIVIET': K[ten].append({'q': d(x[0], cho) + [x[1]], 'g': x[2], 'ex': d(x[3], cho) + [x[4]]})
        else: loi.append('%s: ngoài phần nào' % cho)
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
        if open(RA, encoding='utf-8').read() != s: sys.exit('js/data-exam-hsk4.js lệch với docs/HSK4-NGUON-DE-THI.txt: chạy lại tools/tao-de-hsk4.py')
        print('OK: đề thi HSK 4 khớp file nguồn')
    elif '--xem' not in sys.argv: open(RA, 'w', encoding='utf-8').write(s); print('Đã ghi', RA)
