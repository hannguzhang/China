#!/usr/bin/env python3
"""Tạo dữ liệu Hội thoại, Đọc hiểu, Shadowing HSK 6 (bước 7 của HSK 6, 25/12/2026) từ ../docs/HSK6-NGUON-LUYEN.txt:
  js/data-hoithoai-hsk6.js (DIALOGS6), js/data-doc-hsk6.js (DOC6_GROUPS, READINGS6), js/data-shadow-hsk6.js (SHADOW6).
Cấu trúc dữ liệu giống ba file của HSK 6. Mã bài đánh theo thứ tự trong file nguồn: sau khi phát hành chỉ thêm bài ở CUỐI mỗi phần.

File nguồn (không cần cách từ, không cần pinyin; số dòng đếm từ 1; cách ghi âm riêng {…} và cắt từ / như tools/tao-bai-khoa-hsk6.py):
  ==== HOITHOAI
  === Tên|chữ Hán|chủ đề          s tình huống    m mục tiêu    v A=tên,B=tên
  A|chữ|nghĩa                     g điểm ngữ pháp|giải thích
  nghe câu hỏi|đúng|sai|sai|dòng  xep dòng đầu|số câu   dap dòng|câu sai|câu sai   dien dòng|từ|từ sai|từ sai
  ==== DOCHIEU
  === Tên|chữ Hán|chủ đề|nhóm|độ khó
  |chữ|nghĩa
  mc, y, sl câu hỏi|đúng|sai|sai|dòng|giải thích    ds câu chữ|Đ hoặc S|dòng|giải thích    dien câu có [từ]|từ sai|từ sai|dòng|giải thích
  ==== SHADOWING
  mã bài nguồn|dòng đầu-dòng cuối|điều nên chú ý

Chạy: python3 tools/tao-luyen-hsk6.py [--kiem | --xem]   (--kiem chỉ so với file đang có, --xem in chữ và pinyin)
"""
import importlib.util, json, os, re, sys
WEB = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
NGUON = os.path.join(os.path.dirname(WEB), 'docs', 'HSK6-NGUON-LUYEN.txt')
spec = importlib.util.spec_from_file_location('bk', os.path.join(WEB, 'tools', 'tao-bai-khoa-hsk6.py'))
bk = importlib.util.module_from_spec(spec); spec.loader.exec_module(bk)
loi = []
NHOM = [('song', 'Cuộc sống, sức khỏe'), ('hoc', 'Học tập, công việc'), ('xa', 'Xã hội, môi trường'), ('di', 'Du lịch, văn hóa')]
HAN = '[㐀-鿿]'
def d(s, cho):
    """Chữ cách từ và pinyin; động từ lặp lại (看看, 试试, 帮帮) âm sau đọc nhẹ."""
    h, p = bk.dich(s, 69, loi, cho)
    for a, b in (('kàn kàn', 'kàn kan'), ('shì shì', 'shì shi'), ('bāng bāng', 'bāng bang'), ('qīng qīng', 'qīngqīng')): p = p.replace(a, b)
    return h, p
def cach(t, cho):
    """Chữ Hán lẫn trong lời giải thích tiếng Việt: cách theo từ để chạm được từng từ."""
    def f(m):
        ra = []
        for x in re.split(r'([，。？！、：]+)', m.group(0)):
            if not re.search(HAN, x): ra.append(x); continue
            w = [bk.tach(y, 69) for y in x.replace(' ', '').split('/')]; w = None if None in w else sum(w, [])   # dấu / là chỗ cần cắt: 的/话
            if w: w = [[c, '', ''] for c in w]; bk.tach_lai(w); w = [c[0] for c in w]   # 三个人 → 三 个 人
            if w is None: loi.append('%s: chữ chưa học trong lời giải thích "%s"' % (cho, x)); w = [x]
            ra.append(' '.join(w))
        return re.sub(r'([，。？！、：])(?=%s)' % HAN, r'\1 ', ''.join(ra))
    return re.sub(r'%s(?:[㐀-鿿，。？！、： /]*%s)?' % (HAN, HAN), f, t)
def doc():
    phan, D, R, SH, x = '', [], [], [], None
    for so, l in enumerate(open(NGUON, encoding='utf-8').read().splitlines(), 1):
        if not l.strip() or l.startswith('//'): continue
        cho = 'dòng %d' % so
        try:
            if l.startswith('==== '): phan = l[5:].strip(); x = None; continue
            if phan == 'SHADOWING':
                src, ls, tip = l.split('|'); a, b = map(int, ls.split('-')); SH.append((src, list(range(a - 1, b)), cach(tip, cho), cho)); continue
            if l.startswith('=== '):
                c = l[4:].split('|')
                if phan == 'HOITHOAI': x = {'id': 'h6hk-%02d' % (len(D) + 1), 't': c[0], 'hz': c[1], 'chu': c[2], 'sit': '', 'goal': '', 'who': {}, 'lines': [], 'gram': [], 'ex': []}; D.append(x)
                else: x = {'id': 'h6doc-%02d' % (len(R) + 1), 'g': c[3], 'lv': int(c[4]), 't': c[0], 'hz': c[1], 'chu': c[2], 'lines': [], 'qs': []}; R.append(x)
                continue
            m = re.match(r'([A-D]?)\|', l)
            if m:
                w, h, n = l.split('|'); h, p = d(h, cho); x['lines'].append('|'.join(([w] if phan == 'HOITHOAI' else []) + [h, p, n])); continue
            k, v = l.split(' ', 1); c = v.split('|'); so_dong = lambda s: [int(i) - 1 for i in s.split(',')]
            if k == 's': x['sit'] = v
            elif k == 'm': x['goal'] = v
            elif k == 'v': x['who'] = dict(i.split('=') for i in v.split(','))
            elif k == 'g': x['gram'].append({'t': cach(c[0], cho), 'x': cach(c[1], cho)})
            elif k == 'nghe': x['ex'].append({'k': 'nghe', 'q': c[0], 'o': c[1:4], 'e': so_dong(c[4])})
            elif k == 'xep': x['ex'].append({'k': 'xep', 'from': int(c[0]) - 1, 'n': int(c[1])})
            elif k == 'dap': x['ex'].append({'k': 'dap', 'l': int(c[0]) - 1, 'o': ['|'.join(d(i, cho)) for i in c[1:]]})
            elif k == 'dien' and phan == 'HOITHOAI': x['ex'].append({'k': 'dien', 'l': int(c[0]) - 1, 'w': c[1], 'o': c[2:]})
            elif k == 'dien':
                q, tu = c[0], re.search(r'\[(.+?)\]', c[0]).group(1); h, p = d(q.replace('[', '/').replace(']', '/').replace('//', '/').strip('/'), cho)
                H, Q = h.split(' '), p.split(' '); trong = lambda t: re.sub('[，。？！、：]', '', t)
                i = next((j for j, t in enumerate(H) if trong(t) == tu), None); cao = d(tu, cho)[1]
                if i is None or len(re.findall(re.escape(cao), p, re.I)) != 1: loi.append('%s: không đặt được chỗ trống cho %s (%s)' % (cho, tu, p)); continue
                H[i] = H[i].replace(tu, '___'); x['qs'].append({'k': k, 'q': ' '.join(H) + '|' + re.sub(re.escape(cao), '___', p, flags=re.I), 'o': [tu] + c[1:3], 'e': so_dong(c[3]), 'x': cach(c[4], cho)})
            elif k == 'ds': x['qs'].append({'k': k, 'q': '|'.join(d(c[0], cho)), 'a': {'Đ': True, 'S': False}[c[1]], 'e': so_dong(c[2]), 'x': cach(c[3], cho)})
            elif k in ('mc', 'y', 'sl'): x['qs'].append({'k': k, 'q': c[0], 'o': c[1:4], 'e': so_dong(c[4]), 'x': cach(c[5], cho)})
            else: loi.append(cho + ': không hiểu dòng ' + l[:40])
        except (ValueError, KeyError, IndexError, AttributeError) as e: loi.append('%s: %r · %s' % (cho, e, l[:50]))
    NG = {i['id']: i for i in D + R}; S = []
    for src, ls, tip, cho in SH:
        if src not in NG or ls[-1] >= len(NG[src]['lines']): loi.append('%s: bài nguồn hoặc số dòng không có thật' % cho); continue
        S.append({'id': 'h6sd-%02d' % (len(S) + 1), 't': NG[src]['t'], 'hz': NG[src]['hz'], 'src': src, 'ls': ls, 'tip': tip})
    return D, R, S
def js(v): return '[\n' + ',\n'.join(' ' + json.dumps(i, ensure_ascii=False, indent=1).replace('\n', '\n ') for i in v) + '\n];\n'
DAU = '/* %s HSK 6 (js/luyen-hsk2.js). Tự soạn cho web này, CHƯA CÓ NGƯỜI BẢN NGỮ DUYỆT.\n   Tạo bằng tools/tao-luyen-hsk6.py từ docs/HSK6-NGUON-LUYEN.txt: sửa ở file nguồn rồi chạy lại, không sửa ở đây.\n   Cấu trúc giống data-%s-hsk6.js. Kiểm tra: python3 tools/kiem-tra-luyen-hsk2.py --cap 6 */\n'
if __name__ == '__main__':
    D, R, S = doc()
    if '--xem' in sys.argv:
        for i in D + R:
            print('##', i['id'], i['t'])
            for l in i['lines']: print('  ', l.split('|')[-3], '|', l.split('|')[-2])
    if loi: print('\n'.join('LỖI ' + i for i in loi)); print(len(loi), 'lỗi, không ghi file'); sys.exit(1)
    FS = {'data-hoithoai-hsk6.js': DAU % ('Hội thoại', 'hoithoai') + 'window.DIALOGS6 = ' + js(D),
          'data-doc-hsk6.js': DAU % ('Đọc hiểu', 'doc') + 'window.DOC6_GROUPS = ' + js([{'k': a, 'name': b} for a, b in NHOM]) + 'window.READINGS6 = ' + js(R),
          'data-shadow-hsk6.js': DAU % ('Shadowing', 'shadow') + 'window.SHADOW6 = ' + js(S)}
    if '--kiem' in sys.argv:
        lech = [f for f, t in FS.items() if not os.path.exists(os.path.join(WEB, 'js', f)) or open(os.path.join(WEB, 'js', f), encoding='utf-8').read() != t]
        print('LỆCH: ' + ' '.join(lech) if lech else 'OK: dữ liệu luyện HSK 6 khớp file nguồn'); sys.exit(1 if lech else 0)
    if '--xem' not in sys.argv:
        for f, t in FS.items(): open(os.path.join(WEB, 'js', f), 'w', encoding='utf-8').write(t)
    print('Hội thoại %d · Đọc hiểu %d · Shadowing %d' % (len(D), len(R), len(S)))
