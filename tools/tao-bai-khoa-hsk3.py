#!/usr/bin/env python3
"""Đưa bài khóa HSK 3 (bài 33 trở đi, hiển thị Bài 1–18) từ file nguồn dễ đọc ../docs/HSK3-NGUON-BAI-KHOA.txt vào js/data-khoa.js
(bước 2 của kế hoạch HSK 3, 11/12/2026). Câu hỏi bài khóa (bước 3) lấy từ ../docs/HSK3-NGUON-CAU-HOI.txt nếu có, cùng cách viết
với file câu hỏi HSK 2 (xem tools/tao-bai-khoa-hsk2.py).

File nguồn giống HSK 2: dòng  ## <số bài toàn cục>  mở một bài; dòng  === Tiêu đề|chữ đại diện  mở một bài khóa;
các dòng sau là  vai|chữ (cách từ)|pinyin|nghĩa  (vai A, B hoặc trống cho đoạn văn).

Bài 1–32 (HSK 1, HSK 2) không bị đụng tới. Bài khóa không có khối câu hỏi thì giữ câu hỏi đang có (hoặc rỗng).

Chạy:  python3 tools/tao-bai-khoa-hsk3.py          (ghi js/data-khoa.js)
       python3 tools/tao-bai-khoa-hsk3.py --kiem   (chỉ so, báo nếu lệch)
"""
import importlib.util, json, os, sys

WEB = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DOCS = os.path.join(os.path.dirname(WEB), 'docs')
spec = importlib.util.spec_from_file_location('bk2', os.path.join(WEB, 'tools', 'tao-bai-khoa-hsk2.py'))
bk2 = importlib.util.module_from_spec(spec); spec.loader.exec_module(bk2)
bk2.NGUON = os.path.join(DOCS, 'HSK3-NGUON-BAI-KHOA.txt')
bk2.CAUHOI = os.path.join(DOCS, 'HSK3-NGUON-CAU-HOI.txt')
DAU = 33

def tao():
    raw = open(bk2.RA, encoding='utf-8').read()
    i = raw.index(bk2.HEAD) + len(bk2.HEAD)
    body = raw[i:].rstrip().rstrip(';').rstrip()
    tail = raw[i + len(body):]
    K = json.loads(body)
    CH = bk2.doc_cau_hoi()
    bai = bk2.doc()
    ids = {t['id'] for ts in bai.values() for t in ts}
    for tid in CH:
        if tid not in ids: sys.exit('Câu hỏi cho bài khóa không có: %s' % tid)
    for n, texts in bai.items():
        if int(n) < DAU: sys.exit('File nguồn chỉ chứa bài HSK 3 (từ bài %d), gặp bài %s' % (DAU, n))
        cu = {t['id']: t.get('qs', []) for t in K.get(n, {}).get('texts', [])}
        for t in texts: t['qs'] = CH[t['id']] if t['id'] in CH else cu.get(t['id'], [])
        K[n] = {'texts': texts}
    return raw[:i] + json.dumps(K, ensure_ascii=False, indent=1) + tail

if __name__ == '__main__':
    s = tao()
    if '--kiem' in sys.argv:
        if open(bk2.RA, encoding='utf-8').read() != s: sys.exit('js/data-khoa.js lệch với docs/HSK3-NGUON-BAI-KHOA.txt: chạy lại tools/tao-bai-khoa-hsk3.py')
        print('OK: bài khóa HSK 3 trong data-khoa.js khớp file nguồn')
    else:
        open(bk2.RA, 'w', encoding='utf-8').write(s); print('Đã ghi', bk2.RA)
