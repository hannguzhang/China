#!/usr/bin/env python3
"""Đưa hình minh họa từ vựng vào web (macOS, dùng sips).

Cách dùng: python3 tools/them-hinh.py <thư mục hình>
Tên file nguồn: <số thứ tự>_<pinyin>.png|jpg|webp, ví dụ 027_hen3.png (số thứ tự xem img/tu/DANH-SACH.md).
Số 1–506 giữ theo thứ tự cũ của js/data-hsk1.js; 34 thẻ thêm ở B3 (CAP30.MOI trong js/data-cap30.js) mang số 507 trở đi,
nên hình đã đặt tên theo số cũ vẫn đúng. 104 thẻ HSK 2 (js/data-hsk2.js) mang số 541 trở đi, 448 thẻ HSK 3 (js/data-hsk3.js) mang số 645 trở đi,
968 thẻ HSK 4 (js/data-hsk4.js) mang số 1093 trở đi,
1575 thẻ HSK 5 (js/data-hsk5.js) mang số 2061 trở đi, thẻ HSK 6 (js/data-hsk6.js) mang số 3636 trở đi.
- Đối chiếu pinyin trong tên file với từ ở số đó (bỏ qua thanh điệu); lệch thì báo và không dùng.
- PNG, JPG: thu còn 800 px, lưu AVIF. WebP: giữ nguyên.
- Ghi js/data-hinh.js và img/tu/DANH-SACH.md (từ đã có, chưa có hình). Chạy lại nhiều lần được; hình mới đè hình cũ của cùng từ.
Không có tham số thì chỉ kiểm tra và ghi lại danh sách.
"""
import re, sys, subprocess, shutil, pathlib
R = pathlib.Path(__file__).resolve().parent.parent; OUT = R / 'img/tu'; OUT.mkdir(parents=True, exist_ok=True)
src = (R / 'js/data-hsk1.js').read_text(encoding='utf8')
W = [[c.strip() for c in l.split('|')[:3]] for _, w, _ in re.findall(r'\["([^"]*)","[^"]*",`(.*?)`,`(.*?)`\]', src, re.S) for l in w.strip().splitlines()]
U = [n for n, (_, w, _) in enumerate(re.findall(r'\["([^"]*)","[^"]*",`(.*?)`,`(.*?)`\]', src, re.S), 1) for _ in w.strip().splitlines()]
# thẻ thêm ở B3 xếp cuối để số 1–506 không đổi
_m = re.search(r'MOI: "(.*?)"', (R / 'js/data-cap30.js').read_text(encoding='utf8'))
_moi = set(_m.group(1).split()) if _m else set()
_ix = [i for i, w in enumerate(W) if w[0] not in _moi] + [i for i, w in enumerate(W) if w[0] in _moi]
W, U = [W[i] for i in _ix], [U[i] for i in _ix]
# thẻ HSK 2 (js/data-hsk2.js, bài 23–32) xếp sau 540 thẻ HSK 1, nên số 1–540 không đổi
if (R / 'js/data-hsk2.js').exists():
    for _n, (_w, _) in enumerate(re.findall(r'\["[^"]*","[^"]*",`(.*?)`,`(.*?)`(?:,"[^"]*")?\]', (R / 'js/data-hsk2.js').read_text(encoding='utf8'), re.S), 23):
        for l in _w.strip().splitlines(): W.append([c.strip() for c in l.split('|')[:3]]); U.append(_n)
# thẻ HSK 3 (js/data-hsk3.js, bài 33–50) xếp sau 104 thẻ HSK 2, nên số 1–644 không đổi
if (R / 'js/data-hsk3.js').exists():
    for _n, (_w, _) in enumerate(re.findall(r'\["[^"]*","[^"]*",`(.*?)`,`(.*?)`(?:,"[^"]*")?\]', (R / 'js/data-hsk3.js').read_text(encoding='utf8'), re.S), 33):
        for l in _w.strip().splitlines(): W.append([c.strip() for c in l.split('|')[:3]]); U.append(_n)
# thẻ HSK 4 (js/data-hsk4.js, bài 51–90) xếp sau 448 thẻ HSK 3, nên số 1–1092 không đổi
if (R / 'js/data-hsk4.js').exists():
    for _n, (_w, _) in enumerate(re.findall(r'\["[^"]*","[^"]*",`(.*?)`,`(.*?)`(?:,"[^"]*")?\]', (R / 'js/data-hsk4.js').read_text(encoding='utf8'), re.S), 51):
        for l in _w.strip().splitlines(): W.append([c.strip() for c in l.split('|')[:3]]); U.append(_n)
# thẻ HSK 5 (js/data-hsk5.js, bài 91 trở đi) xếp sau thẻ HSK 4, nên số của các cấp trước không đổi
if (R / 'js/data-hsk5.js').exists():
    for _n, (_w, _) in enumerate(re.findall(r'\["[^"]*","[^"]*",`(.*?)`,`(.*?)`(?:,"[^"]*")?\]', (R / 'js/data-hsk5.js').read_text(encoding='utf8'), re.S), 91):
        for l in _w.strip().splitlines(): W.append([c.strip() for c in l.split('|')[:3]]); U.append(_n)
# thẻ HSK 6 (js/data-hsk6.js, bài 151 trở đi) xếp sau thẻ HSK 5, nên số của các cấp trước không đổi
if (R / 'js/data-hsk6.js').exists():
    for _n, (_w, _) in enumerate(re.findall(r'\["[^"]*","[^"]*",`(.*?)`,`(.*?)`(?:,"[^"]*")?\]', (R / 'js/data-hsk6.js').read_text(encoding='utf8'), re.S), 151):
        for l in _w.strip().splitlines(): W.append([c.strip() for c in l.split('|')[:3]]); U.append(_n)
# hình không dùng vì lệch nghĩa: tên file → lý do
BO = {'010_men5_old': 'nắm đấm, không diễn tả hậu tố số nhiều 们'}
plain = lambda s: re.sub('[^a-z]', '', ''.join({**{c: b for b, t in {'a': 'āáǎà', 'e': 'ēéěè', 'i': 'īíǐì', 'o': 'ōóǒò', 'u': 'ūúǔù', 'v': 'ǖǘǚǜü'}.items() for c in t}}.get(c, c) for c in s.lower()))
code = lambda h: '-'.join('%x' % ord(c) for c in h)
err = []
if len(sys.argv) > 1:
    for f in sorted(pathlib.Path(sys.argv[1]).iterdir()):
        m = re.match(r'0*(\d+)_(.+)$', f.stem)
        if f.suffix.lower() not in ('.png', '.jpg', '.jpeg', '.webp'): continue
        if f.stem in BO: print('bỏ qua', f.name, '—', BO[f.stem]); continue
        if not m or not 1 <= int(m[1]) <= len(W): err.append(f.name + ': tên không đúng mẫu'); continue
        h, p, vi = W[int(m[1]) - 1]
        if plain(m[2].replace('_old', '')) != plain(p): err.append(f'{f.name}: số {m[1]} là {h} {p}, không khớp tên'); continue
        for o in OUT.glob(code(h) + '.*'): o.unlink()
        if f.suffix.lower() == '.webp': shutil.copy(f, OUT / (code(h) + '.webp'))
        else: subprocess.run(['sips', '-s', 'format', 'avif', '-s', 'formatOptions', '62', '-Z', '800', str(f), '--out', str(OUT / (code(h) + '.avif'))], check=True, capture_output=True)
have = {}
names = {code(w[0]): w[0] for w in W}
for f in OUT.iterdir():
    if f.suffix in ('.avif', '.webp'):
        if f.stem not in names: err.append(f.name + ': không ứng với từ nào')
        else: have[names[f.stem]] = f.suffix[1:]
order = [w[0] for w in W if w[0] in have]
(R / 'js/data-hinh.js').write_text('/* Hình minh họa từ vựng (img/tu/). Tạo bằng tools/them-hinh.py, không sửa tay. */\nwindow.WORD_IMG={' + ','.join(f'"{h}":"{have[h]}"' for h in order) + '};\n', encoding='utf8')
rows = '\n'.join(f'| {i:03d} | {U[i-1]} | {h} | {p} | {vi} | {"có" if h in have else ""} |' for i, (h, p, vi) in enumerate(W, 1))
(OUT / 'DANH-SACH.md').write_text(f'# Hình minh họa từ vựng\n\nNguồn: tác giả web tạo bằng AI (Google Gemini). Tên file: mã Unicode từng chữ.\n\nĐã có **{len(order)}/{len(W)}** từ, còn thiếu **{len(W)-len(order)}**. Đặt tên hình mới theo cột Số: `<số>_<pinyin>.png`. Số 1–540 là HSK 1 (bài 1–22), từ 541 là HSK 2 (bài 23–32), từ 645 là HSK 3 (bài 33–50), từ 1093 là HSK 4 (bài 51–90), từ 2061 là HSK 5 (bài 91–150), từ 3636 là HSK 6 (bài 151 trở đi).\n\n| Số | Bài | Từ | Pinyin | Nghĩa | Hình |\n|---|---|---|---|---|---|\n{rows}\n', encoding='utf8')
size = sum((OUT / f'{code(h)}.{have[h]}').stat().st_size for h in order)
print(f'{len(order)}/{len(W)} từ có hình, {size//1024} KB')
for e in err: print('LỖI', e)
sys.exit(1 if err else 0)
