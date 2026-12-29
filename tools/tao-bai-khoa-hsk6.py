#!/usr/bin/env python3
"""Đưa bài khóa và câu hỏi bài khóa HSK 6 (bài 151–219, hiển thị Bài 1–69) từ ../docs/HSK6-NGUON-BAI-KHOA.txt vào js/data-khoa-hsk6.js
(bước 4 của HSK 6, 25/12/2026).

File nguồn (bài khóa và câu hỏi đi liền nhau, KHÔNG cần cách từ, KHÔNG cần pinyin):
  ## số bài (1–69)
  === Tiêu đề|chữ đại diện
  A|chữ|nghĩa                 vai A, B; đoạn văn thì để trống trước dấu | đầu tiên
  ? câu hỏi chữ|nghĩa|số dòng làm bằng chứng (đếm từ 1)
  + đáp án đúng
  - lựa chọn sai|vì sao sai   (hai hoặc ba dòng)
  y vì sao đúng
  g từ vựng, ngữ pháp
Từ được tách bằng thẻ HSK 1–6 đến bài đó và từ mở rộng (js/data-mo-rong.js), ưu tiên ít từ nhất. Tách sai thì chèn / vào chỗ cần cắt.
Pinyin ghép từ pinyin thẻ (hàm của tools/tao-hsk6.py). Âm khác thẻ thì ghi ngay sau chữ: 得{děi}找, 还{huán}书.

Không ghi file nếu: có chữ chưa học, từ mới của bài chưa xuất hiện trong bài khóa, câu hỏi thiếu phần, số dòng không có thật.

Chạy:  python3 tools/tao-bai-khoa-hsk6.py            (ghi js/data-khoa-hsk6.js)
       python3 tools/tao-bai-khoa-hsk6.py --kiem     (chỉ so, báo nếu lệch)
       python3 tools/tao-bai-khoa-hsk6.py --xem 1-10 (chỉ in câu đã tách từ và pinyin để soát)
"""
import unicodedata, importlib.util, json, os, re, sys

WEB = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
NGUON = os.path.join(os.path.dirname(WEB), 'docs', 'HSK6-NGUON-BAI-KHOA.txt')
RA = os.path.join(WEB, 'js', 'data-khoa-hsk6.js')
HEAD = 'Object.assign(window.KHOA, '
spec = importlib.util.spec_from_file_location('h6', os.path.join(WEB, 'tools', 'tao-hsk6.py'))
h6 = importlib.util.module_from_spec(spec); spec.loader.exec_module(h6)
h4 = h6.h4; h4.NGUON = os.path.join(h6.DOCS, 'HSK6-NGUON-THE.txt')   # đọc thẻ và ghép pinyin dùng hàm của tools/tao-hsk4.py

P, BAI = {}, {}          # pinyin thẻ; bài HSK 6 đầu tiên có từ (0 = HSK 1–5, từ mở rộng)
ext = re.search(r'window\.EXT_WORDS\s*=\s*`(.*?)`', open(os.path.join(WEB, 'js', 'data-mo-rong.js'), encoding='utf-8').read(), re.S).group(1)
EXT = set()
for l in ext.strip().splitlines():
    x = l.split('|')
    if len(x) > 2: P[x[0]] = x[1]; BAI[x[0]] = 0; EXT.add(x[0])
for h, v in h6.the_cu()[0].items(): P[h] = v; BAI[h] = 0
MOI, CANH = {}, []
for b in h4.doc_nguon():
    MOI[b['k']] = [x[0] for x in b['w']]
    for x in b['w']: P[x[0]] = x[1]; BAI[x[0]] = b['k']
P['大明'] = 'Dàmíng'; P['小文'] = 'Xiǎo_Wén'
DAU = '，。？！、：'

def tach(s, n):
    """Tách một đoạn không có dấu câu thành ít từ nhất; trả về danh sách từ hoặc chữ đầu tiên chưa học."""
    N = len(s); best = [None] * (N + 1); best[N] = (0, 0, [])
    for i in range(N - 1, -1, -1):
        for L in range(1, min(8, N - i) + 1):
            w = s[i:i + L]
            if BAI.get(w, 99) > n or best[i + L] is None: continue
            c = (best[i + L][0] + 1, -L * L + best[i + L][1], [w] + best[i + L][2])
            if best[i] is None or c[:2] < best[i][:2]: best[i] = c
    return best[0][2] if best[0] else None

BO_NGU = {'到', '懂', '见', '完', '上', '下', '出', '住', '起', '开', '动', '好', '清楚', '出来', '起来', '下去', '下来', '进去', '出去', '回来', '过来', '了', '着', '干净', '习惯', '够', '准', '掉', '通'}
DONG_TU = set('看听找买吃想赶写睡学记做坐站说走跑用等分受放忘改洗拿搬关打修叫弄留停喝背修跟抬推举拉换租')
LAP = DONG_TU | set('试帮问尝聊谈查逛猜唱')   # động từ lặp lại: 看看, 试试 đọc nhẹ âm sau
SO = set('一二三四五六七八九十两几这那哪每多半')
def tach_lai(tk):
    """一个人: 个人 (cá nhân) đứng ngay sau số từ thì tách thành 个 | 人, như ở các cấp khác (29/12/2026)."""
    ra = []
    for t in tk:
        a = ra[-1][0] if ra and not ra[-1][2] else ''
        if t[0] == '个人' and (a in SO or a.startswith('第')) and a and not t[1]: ra += [['个', '', ''], ['人', '', t[2]]]
        else: ra.append(t)
    tk[:] = ra

def am(tk):
    """Ghi âm cho chữ nhiều âm theo từ đứng cạnh. tk: [từ, âm ghi sẵn, dấu]."""
    for i, t in enumerate(tk):
        a = tk[i - 1][0] if i and not tk[i - 1][2] else ''
        b = tk[i + 1][0] if i + 1 < len(tk) and not t[2] else ''
        if t[1]: continue
        w = t[0]
        if w == '只': t[1] = 'zhī' if a in SO else 'zhǐ'
        elif w == '里' and a: t[1] = 'li'
        elif w == a and w in LAP: t[1] = ''.join(c for c in unicodedata.normalize('NFD', P[w]) if c not in '\u0304\u0301\u030c\u0300')
        elif w == '过' and (a in ('日子', '时间', '大明', '能', '要', '会', '可以', '以前', '只能', '不', '也', '都', '就', '一起', '怎么', '没') or b in ('马路', '生日', '河', '桥', '夜', '节', '日子', '年')): t[1] = 'guò'
        elif w == '种': t[1] = 'zhǒng' if a in SO | {'各', '某', '同', '同一', '另'} else 'zhòng'
        elif w == '倒' and a in ('打', '就', '摔', '会', '吹', '跌', '墙', '推'): t[1] = 'dǎo'
        elif w == '卷' and a in SO: t[1] = 'juàn'
        elif w == '长' and (b in ('大', '高', '得', '出', '出来') or a in ('村', '船', '市', '校')): t[1] = 'zhǎng'
        elif w == '干' and a in ('又', '很', '太', '更', '晾'): t[1] = 'gān'
        elif w == '不' and b == '了' and (tk[i + 1][1] == 'liǎo' or a in ('来', '去')): t[1] = 'bu'
        elif w == '不' and a in DONG_TU and b in BO_NGU and tk[i - 1][0] != b: t[1] = 'bu'
        elif w == '着' and a == '不': t[1] = 'zháo'
        elif w == '了' and a == '得' and (b == '' or b == '吗') and i > 1 and tk[i - 2][0] in DONG_TU | {'来', '去', '做', '参加'}: t[1] = 'liǎo'
        elif w == '地' and (a == '把' or not b and a in ('扫', '擦')): t[1] = 'dì'
        elif w == '了' and a == '不' and i > 1 and tk[i - 2][0] in DONG_TU | {'来', '去'}: t[1] = 'liǎo'
        elif w == '得' and b == '了' and i + 2 < len(tk) and tk[i + 2][0].startswith('第'): t[1] = 'dé'
        elif w == '上' and b in ('周', '个', '星期', '次'): t[1] = 'shàng'
        elif w == '上' and a in ('我', '你', '他', '她', '我们', '在', '去', '来', '能', '想', '要', '没', '没有', '不用', '不'): t[1] = 'shàng'
    return tk

def dich(s, n, loi, cho):
    """'我去学校。' → ('我 去 学校。', pinyin)"""
    tk = []
    for doan, d in re.findall(r'([^%s]+)([%s]?)' % (DAU, DAU), s):
        for khuc in re.split(r'[/ ]', doan):
            # tách chỗ ghi âm {…}
            phan = re.split(r'\{(.+?)\}', khuc)
            for j in range(0, len(phan), 2):
                k = phan[j]
                if not k: continue
                am_ = phan[j + 1] if j + 1 < len(phan) else ''
                if am_ and len(k) > 1:
                    # âm ghi cho từ cuối: chữ đơn ngay trước ngoặc, trừ khi có / phía trước
                    dau, cuoi = k[:-1], k[-1]
                    ts = tach(dau, n); 
                    if ts is None: loi.append('Bài %d (%s): chữ chưa học trong "%s"' % (n, cho, dau)); return s, ''
                    tk += [[w, '', ''] for w in ts] + [[cuoi, am_, '']]
                    continue
                if am_: tk.append([k, am_, '']); continue
                ts = tach(k, n)
                if ts is None:
                    xau = [c for c in k if not any(c in w for w, b in BAI.items() if b <= n)] or [k]
                    muon = sorted({(w, b) for w, b in BAI.items() if b > n and w in k}, key=lambda x: -len(x[0]))[:4]
                    loi.append('Bài %d (%s): không tách được "%s"%s%s' % (n, cho, k, ' · chữ lạ: ' + ''.join(xau) if xau != [k] else '', ' · từ học sau: ' + ' '.join('%s(%d)' % x for x in muon) if muon else ''))
                    return s, ''
                tk += [[w, '', ''] for w in ts]
        if tk: tk[-1][2] = d
    if not tk: loi.append('Bài %d (%s): câu rỗng' % (n, cho)); return s, ''
    tach_lai(tk); am(tk)
    chu = ' '.join(w + d for w, _, d in tk)
    ghi = ' '.join(w + ('{%s}' % a if a else '') + d for w, a, d in tk)
    try: _, p = h4.pinyin_cau(ghi, P)
    except (KeyError, ValueError) as e: loi.append('Bài %d (%s): %s' % (n, cho, e)); return chu, ''
    # 慢慢 viết liền; 小 trước họ là một phần của tên gọi nên viết hoa (Xiǎo Lín)
    p = p.replace('XiǎoZhāng', 'Xiǎo Zhāng').replace('màn màn', 'mànmàn').replace('Màn màn', 'Mànmàn')
    p = re.sub(r'\bxiǎo (?=(Lǐ|Lín|Wáng)\b)', 'Xiǎo ', p)
    return chu, p.replace('_', ' ').replace('shíèr', "shí'èr")   # 十二 viết như ở HSK 1–3

def doc(loi):
    K, n, t, q = {}, None, None, None
    for so, l in enumerate(open(NGUON, encoding='utf-8').read().splitlines(), 1):
        if not l.strip() or l.startswith('//'): continue
        cho = 'dòng %d' % so
        if l.startswith('## '):
            n = int(l[3:]); K[n] = []; t = q = None
            if n not in MOI: loi.append('%s: không có bài %d' % (cho, n))
        elif l.startswith('=== '):
            ten, hz = l[4:].split('|')
            t = {'id': 'b%02d-k%d' % (n + 150, len(K[n]) + 1), 't': ten.strip(), 'hz': hz.strip(), 'lines': [], 'qs': []}; K[n].append(t); q = None
        elif l[:2] == '? ':
            x = l[2:].split('|')
            if len(x) != 3: loi.append('%s: câu hỏi phải có chữ|nghĩa|dòng' % cho); continue
            c, p = dich(x[0], n, loi, cho)
            q = {'id': '%s-c%d' % (t['id'], len(t['qs']) + 1), 'q': '%s|%s|%s' % (c, p, x[1]), 'o': [], 'e': int(x[2]) - 1, 'x': {'y': '', 'n': [], 'g': ''}}
            t['qs'].append(q)
        elif l[:2] in ('+ ', '- ') and q is not None:
            x = l[2:].split('|')
            if (l[0] == '+') != (not q['o']): loi.append('%s: đáp án đúng phải đứng đầu và chỉ có một' % cho)
            c, p = dich(x[0], n, loi, cho); q['o'].append('%s|%s' % (c, p))
            if l[0] == '-':
                if len(x) != 2 or not x[1].strip(): loi.append('%s: thiếu lý do sai' % cho)
                else: q['x']['n'].append(x[1].strip())
        elif l[:2] in ('y ', 'g ') and q is not None: q['x'][l[0]] = l[2:].strip()
        else:
            x = l.split('|')
            if len(x) != 3 or x[0] not in ('A', 'B', '') or t is None or q is not None: loi.append('%s: dòng sai định dạng: %s' % (cho, l)); continue
            c, p = dich(x[1], n, loi, cho); t['lines'].append('%s|%s|%s|%s' % (x[0], c, p, x[2]))
    for n, T in K.items():
        dung = {w.strip(DAU) for t in T for l in t['lines'] for w in l.split('|')[1].split()}
        thieu = [w for w in MOI.get(n, []) if w not in dung and not (len(w) == 1 and any(w in x for x in dung))]
        for t in T:   # hai từ đứng cạnh nhau ghép lại thành một thẻ học sau: dễ là từ chưa học bị tách rời
            for l in [x.split('|')[1] for x in t['lines']] + [z.split('|')[0] for q in t['qs'] for z in [q['q']] + q['o']]:
                w = l.split()
                for a, b in zip(w, w[1:]):
                    if BAI.get(a + b.strip(DAU), 0) > n: CANH.append('Bài %d: %s là thẻ bài %d — %s' % (n, a + b.strip(DAU), BAI[a + b.strip(DAU)], l))
        if thieu: loi.append('Bài %d: từ mới chưa có trong bài khóa: %s' % (n, ' '.join(thieu)))
        for t in T:
            if len(t['qs']) < 3: loi.append('%s: mới có %d câu hỏi' % (t['id'], len(t['qs'])))
            for q in t['qs']:
                if not (len(q['o']) in (3, 4) and len(q['x']['n']) == len(q['o']) - 1 and q['x']['y'] and q['x']['g']): loi.append('%s: thiếu lựa chọn hoặc giải thích' % q['id'])
                if not 0 <= q['e'] < len(t['lines']): loi.append('%s: không có dòng %d' % (q['id'], q['e'] + 1))
    return K

def tao(K):
    return ('/* Bài khóa và câu hỏi HSK 6 (bài 151–219, hiển thị Bài 1–69), bước 4 của HSK 6. TẠO BẰNG tools/tao-bai-khoa-hsk6.py từ docs/HSK6-NGUON-BAI-KHOA.txt, không sửa tay.\n'
            '   Do web soạn, CHỜ NGƯỜI DUYỆT. Gộp vào window.KHOA (js/data-khoa.js), nên phải nạp ngay sau file đó. */\n'
            + HEAD + json.dumps({str(n + 150): {'texts': K[n]} for n in sorted(K)}, ensure_ascii=False, indent=1) + ');\n')

if __name__ == '__main__':
    loi = []; K = doc(loi)
    if '--xem' in sys.argv:
        a, b = (sys.argv[sys.argv.index('--xem') + 1].split('-') * 2)[:2]
        for n in range(int(a), int(b) + 1):
            for t in K.get(n, []):
                print('##', t['id'], t['hz'])
                for l in t['lines']: x = l.split('|'); print(' ', x[0], x[1], '|', x[2])
                for q in t['qs']: print('  ?', ' || '.join('|'.join(z.split('|')[:2]) for z in [q['q']] + q['o']))
    for l in CANH: print('XEM LẠI', l)
    for l in loi: print('LỖI', l)
    if loi: sys.exit(1)
    T = [t for x in K.values() for t in x]
    print('%d/69 bài · %d bài khóa · %d câu · %d câu hỏi' % (len(K), len(T), sum(len(t['lines']) for t in T), sum(len(t['qs']) for t in T)))
    s = tao(K)
    if '--kiem' in sys.argv:
        if not os.path.exists(RA) or open(RA, encoding='utf-8').read() != s: sys.exit('js/data-khoa-hsk6.js lệch với docs/HSK6-NGUON-BAI-KHOA.txt: chạy lại tools/tao-bai-khoa-hsk6.py')
        print('OK: bài khóa HSK 6 trong data-khoa-hsk6.js khớp file nguồn')
    elif '--xem' not in sys.argv:
        open(RA, 'w', encoding='utf-8').write(s); print('Đã ghi', RA)
