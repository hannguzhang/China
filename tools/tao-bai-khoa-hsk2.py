#!/usr/bin/env python3
"""Đưa bài khóa HSK 2 (bài 23 trở đi) từ file nguồn dễ đọc ../docs/HSK2-NGUON-BAI-KHOA.txt vào js/data-khoa.js,
cùng câu hỏi bài khóa từ ../docs/HSK2-NGUON-CAU-HOI.txt (bước 3; cách viết ghi ở đầu file đó).

File nguồn: dòng  ## <số bài toàn cục>  mở một bài; dòng  === Tiêu đề|chữ đại diện  mở một bài khóa;
các dòng sau là  vai|chữ (cách từ)|pinyin|nghĩa  (vai A, B hoặc trống cho đoạn văn), như data-khoa.js.

Bài 1–22 không bị đụng tới. Ở bài HSK 2, câu hỏi lấy từ file câu hỏi theo id bài khóa; bài khóa không có khối
câu hỏi thì giữ câu hỏi đang có trong data-khoa.js (hoặc rỗng). Đổi chữ của một bài khóa đã có câu hỏi thì phải
xem lại câu hỏi đó (python3 tools/kiem-tra-bai-khoa.py --du kiểm tra e còn trỏ tới dòng có thật).

Chạy:  python3 tools/tao-bai-khoa-hsk2.py          (ghi js/data-khoa.js)
       python3 tools/tao-bai-khoa-hsk2.py --kiem   (chỉ so, báo nếu lệch)
"""
import json, os, sys

WEB = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
NGUON = os.path.join(os.path.dirname(WEB), 'docs', 'HSK2-NGUON-BAI-KHOA.txt')
RA = os.path.join(WEB, 'js', 'data-khoa.js')
HEAD = 'window.KHOA = '
CAUHOI = os.path.join(os.path.dirname(WEB), 'docs', 'HSK2-NGUON-CAU-HOI.txt')

def doc_cau_hoi():
    """{id bài khóa: [câu hỏi theo định dạng data-khoa.js]}"""
    if not os.path.exists(CAUHOI): return {}
    out, tid, q = {}, None, None
    def xong():
        if q is None: return
        if not (q['q'] and q['o'] and q['x']['y'] and q['x']['g'] and q.get('e') is not None):
            sys.exit('Câu hỏi thiếu phần (?, @, +, y, g) ở %s' % q['id'])
        out[tid].append(q)
    for l in open(CAUHOI, encoding='utf-8').read().splitlines():
        if l.startswith('#') and not l.startswith('### '): continue
        if not l.strip(): continue
        if l.startswith('### '):
            xong(); q = None; tid = l[4:].strip(); out[tid] = []; continue
        k, v = l[:1], l[2:].strip()
        if k == '?':
            xong()
            q = {'id': '%s-c%d' % (tid, len(out[tid]) + 1), 'q': v, 'o': [], 'e': None, 'x': {'y': '', 'n': [], 'g': ''}}
        elif k == '@': q['e'] = int(v) - 1
        elif k == '+':
            if q['o']: sys.exit('Đáp án đúng phải đứng đầu: %s' % q['id'])
            q['o'].append(v)
        elif k == '-': q['o'].append(v)
        elif k == 'y': q['x']['y'] = v
        elif k == 'n': q['x']['n'].append(v)
        elif k == 'g': q['x']['g'] = v
        else: sys.exit('Dòng câu hỏi không rõ loại: ' + l)
    xong()
    for tid, qs in out.items():
        for q in qs: q['x'] = {'y': q['x']['y'], 'n': q['x']['n'], 'g': q['x']['g']}
    return out

def doc():
    bai, cur, t = {}, None, None
    for l in open(NGUON, encoding='utf-8').read().splitlines():
        if not l.strip(): continue
        if l.startswith('## '):
            cur = l[3:].strip(); bai[cur] = []; t = None
        elif l.startswith('=== '):
            ten, hz = l[4:].split('|')
            t = {'id': 'b%02d-k%d' % (int(cur), len(bai[cur]) + 1), 't': ten.strip(), 'hz': hz.strip(), 'lines': [], 'qs': []}
            bai[cur].append(t)
        else:
            if len(l.split('|')) != 4: sys.exit('Dòng sai định dạng: ' + l)
            t['lines'].append(l)
    return bai

def tao():
    raw = open(RA, encoding='utf-8').read()
    i = raw.index(HEAD) + len(HEAD)
    body = raw[i:].rstrip().rstrip(';').rstrip()
    tail = raw[i + len(body):]
    K = json.loads(body)
    CH = doc_cau_hoi()
    ids = {t['id'] for ts in doc().values() for t in ts}
    for tid in CH:
        if tid not in ids: sys.exit('Câu hỏi cho bài khóa không có: %s' % tid)
    for n, texts in doc().items():
        if int(n) <= 22: sys.exit('File nguồn chỉ chứa bài HSK 2 (từ bài 23), gặp bài %s' % n)
        cu = {t['id']: t.get('qs', []) for t in K.get(n, {}).get('texts', [])}
        for t in texts: t['qs'] = CH[t['id']] if t['id'] in CH else cu.get(t['id'], [])
        K[n] = {'texts': texts}
    return raw[:i] + json.dumps(K, ensure_ascii=False, indent=1) + tail

if __name__ == '__main__':
    s = tao()
    if '--kiem' in sys.argv:
        if open(RA, encoding='utf-8').read() != s: sys.exit('js/data-khoa.js lệch với docs/HSK2-NGUON-BAI-KHOA.txt: chạy lại tools/tao-bai-khoa-hsk2.py')
        print('OK: bài khóa HSK 2 trong data-khoa.js khớp file nguồn')
    else:
        open(RA, 'w', encoding='utf-8').write(s); print('Đã ghi', RA)
