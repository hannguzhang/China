#!/usr/bin/env python3
"""Đưa bài nghe cấp 4 của HSK 3 (bài 33 trở đi, hiển thị Bài 1–18) từ file nguồn ../docs/HSK3-NGUON-NGHE4.txt
vào js/data-nghe4.js (bước 6 của kế hoạch HSK 3, 11/12/2026). Bài 1–32 (HSK 1, HSK 2) giữ nguyên từng byte.

File nguồn:
  ## <số bài toàn cục>
  ### hoi | cau                  mở một câu nghe (id tự đánh: n33-1, n33-2…)
  A|chữ (cách từ)|pinyin|nghĩa   lượt nói (hoi: A rồi B, 2 hoặc 4 lượt; cau: một đoạn, vai trống)
  ? câu hỏi|pinyin|nghĩa
  @ số dòng chứa bằng chứng (đếm từ 1)
  + đáp án đúng|pinyin
  - lựa chọn sai|pinyin            (hai dòng)
  y vì sao đúng / n vì sao từng lựa chọn sai (hai dòng) / g ghi chú từ
Dòng bắt đầu bằng # (trừ ## và ###) là ghi chú.

Chạy:  python3 tools/tao-nghe4-hsk3.py          (ghi js/data-nghe4.js)
       python3 tools/tao-nghe4-hsk3.py --kiem   (chỉ so, báo nếu lệch)
"""
import json, os, sys

WEB = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
NGUON = os.path.join(os.path.dirname(WEB), 'docs', 'HSK3-NGUON-NGHE4.txt')
RA = os.path.join(WEB, 'js', 'data-nghe4.js')
HEAD = 'window.NGHE4 = '
DAU, CUOI = 33, 50

def doc():
    bai, n, t, q = {}, None, None, None
    def xong():
        if t is None: return
        if q is None or not (q['q'] and len(q['o']) == 3 and q['x']['y'] and q['x']['g'] and q['e'] is not None and len(q['x']['n']) == 2):
            sys.exit('Câu nghe thiếu phần (?, @, +, - ×2, y, n ×2, g): %s' % t['id'])
        t['qs'] = [q]; bai[n].append(t)
    for l in open(NGUON, encoding='utf-8').read().splitlines():
        if not l.strip(): continue
        if l.startswith('## '):
            xong(); t = q = None; n = l[3:].strip()
            if int(n) < DAU: sys.exit('File nguồn chỉ chứa bài HSK 3 (từ bài %d), gặp bài %s' % (DAU, n))
            bai[n] = []; continue
        if l.startswith('### '):
            xong(); q = None
            t = {'id': 'n%02d-%d' % (int(n), len(bai[n]) + 1), 'd': l[4:].strip(), 'lines': []}; continue
        if l.startswith('#'): continue
        if t is None: sys.exit('Dòng nằm ngoài câu nghe: ' + l)
        if q is None and l[:1] in 'AB|':
            t['lines'].append(l.strip()); continue
        k, v = l[:1], l[2:].strip()
        if k == '?': q = {'id': t['id'] + '-c1', 'q': v, 'o': [], 'e': None, 'x': {'y': '', 'n': [], 'g': ''}}
        elif q is None: sys.exit('Thiếu dòng ? trước: ' + l)
        elif k == '@': q['e'] = int(v) - 1
        elif k == '+':
            if q['o']: sys.exit('Đáp án đúng phải đứng đầu: %s' % q['id'])
            q['o'].append(v)
        elif k == '-': q['o'].append(v)
        elif k == 'y': q['x']['y'] = v
        elif k == 'n': q['x']['n'].append(v)
        elif k == 'g': q['x']['g'] = v
        else: sys.exit('Dòng không rõ loại: ' + l)
    xong()
    return bai

def tao():
    raw = open(RA, encoding='utf-8').read()
    i = raw.index(HEAD) + len(HEAD)
    body = raw[i:].rstrip().rstrip(';').rstrip()
    tail = raw[i + len(body):]
    D = json.loads(body)
    sau = {k: v for k, v in D.items() if int(k) > CUOI}      # bài HSK 4 (tools/tao-nghe4-hsk4.py) giữ nguyên
    D = {k: v for k, v in D.items() if int(k) < DAU}
    for n, texts in doc().items(): D[n] = {'texts': texts}
    D.update(sau)
    return raw[:i] + json.dumps(D, ensure_ascii=False, indent=1) + tail

if __name__ == '__main__':
    moi = tao()
    if '--kiem' in sys.argv:
        if moi != open(RA, encoding='utf-8').read(): sys.exit('LỆCH: data-nghe4.js khác file nguồn, chạy lại không có --kiem')
        print('OK: bài nghe cấp 4 HSK 3 trong data-nghe4.js khớp file nguồn')
    else:
        open(RA, 'w', encoding='utf-8').write(moi)
        print('Đã ghi', RA)
