#!/usr/bin/env python3
"""Sinh js/data-hsk3.js (HSK 3, phương án A duyệt 11/12/2026) từ file nguồn ../docs/HSK3-NGUON-THE.txt
và đối chiếu với bảng ../docs/HSK3-DOI-CHIEU-TU-VUNG.csv (giai đoạn 0 của HSK 3).

File nguồn giống HSK 2: mỗi bài bắt đầu bằng  ## Chủ đề|chữ đại diện|thẻ cũ ôn lại (cách nhau dấu cách),
rồi các dòng  chữ|pinyin|nghĩa , dòng  --  , rồi các dòng câu  từ cách nhau dấu cách|pinyin|nghĩa .

Mỗi thẻ mới phải là một trong hai loại:
- từ thi: mục của 500 từ HSK 3 trong đề cương, trạng thái "mới" hoặc "từ mở rộng" (từ mở rộng nâng thành thẻ).
  Pinyin phải khớp đề cương (bỏ dấu cách, gạch nối, chữ hoa). Từ loại lấy từ đề cương.
  Từ có bài trong giáo trình phải nằm đúng bài đó; từ chỉ có trong đề cương được xếp tự do.
- từ "theo giáo trình" (gt): từ chỉ có trong 487 từ giáo trình, chưa có thẻ, nằm đúng bài giáo trình.
- từ "theo đề cương ngữ pháp" (NP3, người dùng duyệt 11/12/2026, phương án a): từ có trong phần ngữ pháp của đề cương HSK 3
  nhưng không có trong 500 từ thi lẫn giáo trình; thẻ mở rộng, không tính vào 500 từ thi, nằm đúng bài ghi trong NP3.
Thẻ ôn lại phải là thẻ HSK 1/2 có sẵn và là mục HSK 3 của đề cương ("đã có thẻ").
Tám mục HSK 3 (bảy chữ) trùng chữ với thẻ cũ nhưng khác âm hoặc khác nghĩa (THEM3): nghĩa mới thêm vào thẻ cũ (phương án A).

Làm theo đợt (bài 1–6, 7–12, 13–18): chỉ khi đủ 18 bài mới bắt buộc phủ đủ 500 mục và 30 từ giáo trình.

Chạy:  python3 tools/tao-hsk3.py          (ghi file)
       python3 tools/tao-hsk3.py --kiem   (chỉ so với file hiện có)
"""
import csv, os, re, sys

WEB = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DOCS = os.path.join(os.path.dirname(WEB), 'docs')
NGUON = os.path.join(DOCS, 'HSK3-NGUON-THE.txt')
BANG = os.path.join(DOCS, 'HSK3-DOI-CHIEU-TU-VUNG.csv')
RA = os.path.join(WEB, 'js', 'data-hsk3.js')
SO_BAI = 18
# mục HSK 3 trùng chữ với thẻ HSK 1/2 nhưng khác âm hoặc thêm nghĩa: phương án A (duyệt 11/12/2026) thêm nghĩa vào thẻ cũ,
# giữ khóa SRS, như 点2 ở HSK 2. THEM3: mục → (thẻ, đoạn phải có trong nghĩa của thẻ). Ghi vào data-cap30.js bằng tools/tao-cap30.py.
THEM3 = {'长': ('长', 'zhǎng: mọc, lớn lên'), '只': ('只', 'zhǐ: chỉ'), '还': ('还', 'huán: trả lại'), '会2': ('会', 'cuộc họp'),
         '得': ('得', 'dé: được; děi: phải'), '地': ('地', 'dì: đất'), '过去2': ('过去', 'quá khứ')}
# từ giáo trình là nghĩa mới của thẻ HSK 1/2 có sẵn (không có STT đề cương): thêm nghĩa vào thẻ cũ (kế hoạch giai đoạn 0, §2)
NGHIA_GT = {'开': 'nở (hoa)', '回': 'lần, hồi', '点': 'điểm', '有些': 'hơi, có phần', '一会儿': 'lúc thì', '错': 'lỗi'}
# từ "theo đề cương ngữ pháp": chữ → (pinyin, từ loại, bài). 所 và 盘 (lượng từ, mục 名量词), 不必 (mục 否定副词 不必、不用)
NP3 = {'不必': ('bú bì', '副', 6), '盘': ('pán', '量', 13), '所': ('suǒ', '量', 15)}
# mục giáo trình được một thẻ khác phủ
GT_PHU = {'笔记本（电脑）': '笔记本'}
TU_LOAI_GT = {'dt.': '名', 'đgt.': '动', 'tt.': '形', 'ct.': '叹', 'dt. riêng': '名', 'phó.': '副'}

sach = lambda w: re.sub(r'\d$', '', w)
py = lambda p: re.sub(r"[\s\-'’]", '', p).lower()

nghia_cu = {}
def the_cu():
    out = set()
    for f in ('data-hsk1.js', 'data-hsk2.js'):
        src = open(os.path.join(WEB, 'js', f), encoding='utf-8').read()
        for u in re.findall(r'\["[^"]*","[^"]*",`(.*?)`,`', src, re.S):
            for l in u.strip().splitlines():
                out.add(l.split('|')[0]); nghia_cu.setdefault(l.split('|')[0], l.split('|')[2])
    return out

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
    dc = {sach(r['Mục từ']): r for r in rows if r['STT đề cương 2025'] and not r['Trạng thái trên web'].startswith('đã có thẻ')}
    dc_co = {sach(r['Mục từ']): r for r in rows if r['STT đề cương 2025'] and r['Trạng thái trên web'].startswith('đã có thẻ')}
    gt = {r['Mục từ']: r for r in rows if not r['STT đề cương 2025'] and r['Trạng thái trên web'] == 'mới'}
    cu = the_cu()
    loi, the, on, loai = [], [], [], {'thi': 0, 'gt': 0, 'np': 0}
    bai = doc_nguon()
    if not 1 <= len(bai) <= SO_BAI: loi.append('Số bài phải từ 1 đến %d, có %d' % (SO_BAI, len(bai)))
    for k, b in enumerate(bai, 1):
        for x in b['w']:
            if len(x) != 3: loi.append('Dòng từ sai: %s' % '|'.join(x)); continue
            h, p, m = x
            if h in cu: loi.append('%s trùng chữ với thẻ HSK 1/2 có sẵn' % h)
            if h in dc:
                r = dc[h]; loai['thi'] += 1
                if py(p) != py(r['Pinyin']): loi.append('%s: pinyin %s khác đề cương %s' % (h, p, r['Pinyin']))
                if r['Bài giáo trình'] and r['Bài giáo trình'] != str(k): loi.append('%s ở bài %d, giáo trình xếp bài %s' % (h, k, r['Bài giáo trình']))
                x.append(re.sub(r'、?（.*?）', '', r['Từ loại']).strip('、'))
            elif h in gt:
                r = gt[h]; loai['gt'] += 1
                if r['Bài giáo trình'] != str(k): loi.append('%s (theo giáo trình) ở bài %d, giáo trình xếp bài %s' % (h, k, r['Bài giáo trình']))
                if py(p) != py(r['Pinyin']): loi.append('%s: pinyin %s khác giáo trình %s' % (h, p, r['Pinyin']))
                x.append(TU_LOAI_GT.get(r['Từ loại'], ''))
            elif h in NP3:
                loai['np'] += 1
                if NP3[h][2] != k: loi.append('%s (theo đề cương ngữ pháp) ở bài %d, NP3 xếp bài %d' % (h, k, NP3[h][2]))
                if py(p) != py(NP3[h][0]): loi.append('%s: pinyin %s khác NP3 %s' % (h, p, NP3[h][0]))
                if h in dc or h in gt: loi.append('%s trong NP3 nhưng đã là mục đề cương hoặc giáo trình' % h)
                x.append(NP3[h][1])
            else:
                loi.append('%s không phải từ mới HSK 3 (đề cương) hay từ theo giáo trình của bảng đối chiếu' % h)
            the.append(h)
        for s in b['s']:
            if len(s) != 3: loi.append('Dòng câu sai: %s' % '|'.join(s))
        for h in b['on']:
            if h not in cu: loi.append('Thẻ ôn lại %s không phải thẻ HSK 1/2' % h)
            elif h not in dc_co: loi.append('Thẻ ôn lại %s không phải mục HSK 3 của đề cương' % h)
        on += b['on']
    if len(the) != len(set(the)): loi.append('Thẻ mới bị trùng: %s' % ' '.join(sorted({h for h in the if the.count(h) > 1})))
    if len(on) != len(set(on)): loi.append('Thẻ ôn lại bị trùng giữa các bài')
    thieu_dc = [h for h in dc if h not in the]
    thieu_gt = [h for h in gt if h not in the and GT_PHU.get(h) not in the]
    thieu_np = [h for h in NP3 if h not in the and NP3[h][2] <= len(bai)]
    if thieu_np: loi.append('Còn %d từ theo đề cương ngữ pháp chưa có thẻ: %s' % (len(thieu_np), ' '.join(thieu_np)))
    for h, doan in NGHIA_GT.items():
        if doan not in nghia_cu.get(h, ''): loi.append('Thẻ %s chưa có nghĩa theo giáo trình "%s"' % (h, doan))
    THEM3_THE = {v[0] for v in THEM3.values()}
    thieu_on = [h for h in dc_co if h not in on and h not in THEM3_THE]
    for k, (h, doan) in THEM3.items():
        if doan not in nghia_cu.get(h, ''): loi.append('Thẻ %s chưa có nghĩa HSK 3 "%s" (mục %s)' % (h, doan, k))
    if len(bai) == SO_BAI:
        if thieu_dc: loi.append('Còn %d mục đề cương chưa có thẻ: %s' % (len(thieu_dc), ' '.join(thieu_dc)))
        if thieu_gt: loi.append('Còn %d từ giáo trình chưa có thẻ: %s' % (len(thieu_gt), ' '.join(thieu_gt)))
        if thieu_on: loi.append('Còn %d thẻ cũ chưa xếp ôn lại: %s' % (len(thieu_on), ' '.join(thieu_on)))
    if loi:
        print('LỖI:'); [print('  - ' + l) for l in loi]; sys.exit(1)
    print('%d/%d bài · %d thẻ mới (%d từ thi, %d theo giáo trình, %d theo đề cương ngữ pháp) · %d câu · %d thẻ ôn lại' % (
        len(bai), SO_BAI, len(the), loai['thi'], loai['gt'], loai['np'], sum(len(b['s']) for b in bai), len(on)))
    print('Chưa làm: %d mục đề cương, %d từ giáo trình, %d thẻ ôn lại · %d mục phủ bằng nghĩa thêm vào thẻ cũ: %s' % (len(thieu_dc), len(thieu_gt), len(thieu_on), len(THEM3), ' '.join(THEM3)))
    out = ['/* HSK 3 — thẻ mới chia theo 18 bài của giáo trình 新HSK教程3 (bài 33 trở đi, hiển thị Bài 1–18), phương án A (11/12/2026).',
           '   TẠO BẰNG tools/tao-hsk3.py từ docs/HSK3-NGUON-THE.txt, không sửa tay. Kiểm tra câu: python3 tools/kiem-tra-cau-mau.py',
           '   Mỗi dòng từ: chữ|pinyin (cách âm tiết)|nghĩa tiếng Việt|từ loại (đề cương; từ "theo giáo trình" lấy theo sách; 不必 盘 所 "theo đề cương ngữ pháp").',
           '   Câu mẫu chỉ dùng thẻ HSK 1, HSK 2 và thẻ HSK 3 của bài đó và các bài trước. Câu soạn ở bước 1b, CHỜ NGƯỜI DUYỆT.',
           '   Phần tử thứ 5: thẻ HSK 1/2 có sẵn thuộc đề cương HSK 3 ("ôn lại"); khóa SRS không đổi. */',
           'window.HSK3_RAW = [']
    for i, b in enumerate(bai):
        out.append('["%s","%s",`\n%s\n`,`\n%s\n`,"%s"]%s' % (b['t'], b['hz'], '\n'.join('|'.join(x) for x in b['w']),
                   '\n'.join('|'.join(s) for s in b['s']), ' '.join(b['on']), ',' if i < len(bai) - 1 else ''))
    out.append('];\n')
    return '\n'.join(out)

if __name__ == '__main__':
    s = tao()
    if '--kiem' in sys.argv:
        if not os.path.exists(RA) or open(RA, encoding='utf-8').read() != s: sys.exit('js/data-hsk3.js lệch với docs/HSK3-NGUON-THE.txt: chạy lại tools/tao-hsk3.py')
        print('OK: data-hsk3.js khớp file nguồn')
    else:
        open(RA, 'w', encoding='utf-8').write(s); print('Đã ghi', RA)
