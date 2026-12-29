#!/usr/bin/env python3
"""Đưa bài nghe cấp 4 của HSK 6 (bài 151–219, hiển thị Bài 1–69) từ ../docs/HSK6-NGUON-NGHE4.txt vào js/data-nghe4-hsk6.js
(bước 6 của HSK 6, 25/12/2026). File riêng, gộp vào window.NGHE4, nên không đụng js/data-nghe4.js.

Mỗi bài 4 câu: 2 hội thoại 4 lượt, 2 đoạn độc thoại; mỗi câu 4 lựa chọn.
File nguồn (KHÔNG cần cách từ, KHÔNG cần pinyin; tách từ và ghép pinyin bằng tools/tao-bai-khoa-hsk6.py):
  ## số bài (1–69)
  ### hoi | cau               mở một câu nghe
  A|chữ|nghĩa                 lượt nói (hoi: A, B xen kẽ, 4 lượt; cau: một đoạn, vai trống)
  ? câu hỏi|nghĩa|số dòng làm bằng chứng (đếm từ 1; đoạn độc thoại luôn là 1)
  + đáp án đúng
  - lựa chọn sai|vì sao sai   (ba dòng)
  y vì sao đúng
  g ghi chú từ                (có thể bỏ: công cụ tự lấy tối đa 4 từ của bài có trong lời nghe)
Tách sai thì chèn / vào chỗ cần cắt; âm khác thẻ thì ghi ngay sau chữ: 还{huán}书.

Chạy:  python3 tools/tao-nghe4-hsk6.py            (ghi js/data-nghe4-hsk6.js)
       python3 tools/tao-nghe4-hsk6.py --kiem     (chỉ so, báo nếu lệch)
       python3 tools/tao-nghe4-hsk6.py --xem 1-10 (in câu đã tách từ và pinyin để soát)
       python3 tools/tao-nghe4-hsk6.py --thu      (chỉ báo lỗi, không ghi; dùng khi mới soạn một phần)
"""
import importlib.util, json, os, re, sys

WEB = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
NGUON = os.path.join(os.path.dirname(WEB), 'docs', 'HSK6-NGUON-NGHE4.txt')
RA = os.path.join(WEB, 'js', 'data-nghe4-hsk6.js')
HEAD = 'Object.assign(window.NGHE4, '
spec = importlib.util.spec_from_file_location('bk', os.path.join(WEB, 'tools', 'tao-bai-khoa-hsk6.py'))
bk = importlib.util.module_from_spec(spec); spec.loader.exec_module(bk)
NGHIA = {x[0]: x[2] for b in bk.h4.doc_nguon() for x in b['w']}
DANG = ['hoi', 'hoi', 'cau', 'cau']; LUOT = [4, 4, 1, 1]

def doc(loi):
    K, n, t, q = {}, None, None, None
    for so, l in enumerate(open(NGUON, encoding='utf-8').read().splitlines(), 1):
        if not l.strip() or l.startswith('//'): continue
        cho = 'dòng %d' % so
        if l.startswith('## '):
            n = int(l[3:]); K[n] = []; t = q = None; continue
        if l.startswith('### '):
            t = {'id': 'n%02d-%d' % (n + 150, len(K[n]) + 1), 'd': l[4:].strip(), 'lines': [], 'qs': []}; K[n].append(t); q = None; continue
        x = l[2:].split('|')
        if l[:2] == '? ':
            if len(x) != 3 or t is None or q is not None: loi.append('%s: câu hỏi phải có chữ|nghĩa|dòng, mỗi câu nghe một câu hỏi' % cho); continue
            c, p = bk.dich(x[0], n, loi, cho)
            q = {'id': t['id'] + '-c1', 'q': '%s|%s|%s' % (c, p, x[1]), 'o': [], 'e': int(x[2]) - 1, 'x': {'y': '', 'n': [], 'g': ''}}
            t['qs'].append(q)
        elif l[:2] in ('+ ', '- ') and q is not None:
            if (l[0] == '+') != (not q['o']): loi.append('%s: đáp án đúng phải đứng đầu và chỉ có một' % cho)
            c, p = bk.dich(x[0], n, loi, cho); q['o'].append('%s|%s' % (c, p))
            if l[0] == '-':
                if len(x) != 2 or not x[1].strip(): loi.append('%s: thiếu lý do sai' % cho)
                else: q['x']['n'].append(x[1].strip())
        elif l[:2] in ('y ', 'g ') and q is not None: q['x'][l[0]] = l[2:].strip()
        else:
            x = l.split('|')
            if len(x) != 3 or x[0] not in ('A', 'B', '') or t is None or q is not None: loi.append('%s: dòng sai định dạng: %s' % (cho, l)); continue
            c, p = bk.dich(x[1], n, loi, cho); t['lines'].append('%s|%s|%s|%s' % (x[0], c, p, x[2]))
    for n, T in K.items():
        if [t['d'] for t in T] != DANG or [len(t['lines']) for t in T] != LUOT:
            loi.append('Bài %d: cần 2 hội thoại 4 lượt, 2 đoạn; đang có %s' % (n, ' '.join('%s%d' % (t['d'], len(t['lines'])) for t in T)))
        for t in T:
            if len(t['qs']) != 1: loi.append('%s: cần đúng một câu hỏi' % t['id']); continue
            q = t['qs'][0]
            if len(q['o']) != 4 or len({o.split('|')[0] for o in q['o']}) != 4 or len(q['x']['n']) != 3 or not q['x']['y']: loi.append('%s: cần 4 lựa chọn khác nhau, 3 lý do sai, 1 lý do đúng' % q['id'])
            tu = []
            for l in t['lines'] + ['|' + q['q']]:
                for w in l.split('|')[1].split():
                    w = w.strip(bk.DAU)
                    if w in bk.MOI[n] and w not in tu: tu.append(w)
            if not tu: loi.append('%s: lời nghe chưa có từ mới nào của bài %d' % (t['id'], n))
            if not q['x']['g']: q['x']['g'] = ' · '.join('%s = %s' % (w, re.sub(r'\s*\(.*?\)', '', NGHIA[w]).split(';')[0].strip() or NGHIA[w]) for w in tu[:4])
            for s in [l.split('|')[1] for l in t['lines']] + [q['q'].split('|')[0]] + [o.split('|')[0] for o in q['o']]:
                w = s.split()
                for a, b in zip(w, w[1:]):
                    if bk.BAI.get(a + b.strip(bk.DAU), 0) > n: bk.CANH.append('%s: %s là thẻ bài %d — %s' % (t['id'], a + b.strip(bk.DAU), bk.BAI[a + b.strip(bk.DAU)], s))
    return K

def tao(K):
    return ('/* Bài nghe cấp 4 HSK 6 (bài 151–219, hiển thị Bài 1–69), bước 6 của HSK 6. TẠO BẰNG tools/tao-nghe4-hsk6.py từ docs/HSK6-NGUON-NGHE4.txt, không sửa tay.\n'
            '   Do web soạn, CHỜ NGƯỜI DUYỆT. Gộp vào window.NGHE4 (js/data-nghe4.js), nên phải nạp ngay sau file đó. */\n'
            + HEAD + json.dumps({str(n + 150): {'texts': K[n]} for n in sorted(K)}, ensure_ascii=False, indent=1) + ');\n')

if __name__ == '__main__':
    loi = []; K = doc(loi)
    if '--xem' in sys.argv:
        a, b = (sys.argv[sys.argv.index('--xem') + 1].split('-') * 2)[:2]
        for n in range(int(a), int(b) + 1):
            for t in K.get(n, []):
                print('##', t['id'])
                for l in t['lines']: x = l.split('|'); print(' ', x[0], x[1], '|', x[2])
                for q in t['qs']: print('  ?', ' || '.join('|'.join(z.split('|')[:2]) for z in [q['q']] + q['o']), '//', q['x']['g'])
    for l in bk.CANH: print('XEM LẠI', l)
    for l in loi: print('LỖI', l)
    print('%d/69 bài · %d câu nghe' % (len(K), sum(len(T) for T in K.values())))
    if loi: sys.exit(1)
    if '--thu' in sys.argv or '--xem' in sys.argv: sys.exit(0)
    if len(K) != 69: sys.exit('Chưa đủ 69 bài, chưa ghi')
    s = tao(K)
    if '--kiem' in sys.argv:
        if open(RA, encoding='utf-8').read() != s: sys.exit('js/data-nghe4-hsk6.js lệch với docs/HSK6-NGUON-NGHE4.txt: chạy lại tools/tao-nghe4-hsk6.py')
        print('OK: bài nghe HSK 6 trong data-nghe4-hsk6.js khớp file nguồn')
    else: open(RA, 'w', encoding='utf-8').write(s); print('Đã ghi', RA)
