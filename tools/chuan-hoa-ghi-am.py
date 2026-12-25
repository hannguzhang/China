#!/usr/bin/env python3
"""Chuẩn hóa ghi âm từ vựng (audio-cmn, 64k/hsk) thành audio/tu/: cắt khoảng lặng đầu, cuối và cân âm lượng. Chỉ chạy trên macOS (afconvert).

Không mã hóa lại: bỏ bớt khung MP3 (26 ms mỗi khung) và chỉnh trường global_gain (bước 1,5 dB), nên chất lượng giữ nguyên.
Chạy: python3 tools/chuan-hoa-ghi-am.py <thư mục nguồn, tên file là chữ Hán>.mp3 [--theo-hien-co]
--theo-hien-co: thêm vài file vào bộ đã có: lấy mức âm lượng giữa của các file MP3 đang có trong audio/tu làm đích
(thay vì mức giữa của riêng thư mục nguồn) và không ghi đè file đã có.
Tên file đích: mã Unicode của từng chữ, nối bằng dấu gạch (手机 → 624b-673a.mp3).
"""
import sys, os, multiprocessing, wave, struct, math, subprocess, tempfile, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
src, dst = pathlib.Path(sys.argv[1]), root / 'audio' / 'tu'
BR = [0, 8, 16, 24, 32, 40, 48, 56, 64, 80, 96, 112, 128, 144, 160]
SR = {0: 22050, 1: 24000, 2: 16000}

def frames(b):
    i = 0
    if b[:3] == b'ID3': i = 10 + (b[6] << 21 | b[7] << 14 | b[8] << 7 | b[9])
    out = []
    while i + 4 <= len(b):
        if b[i] != 0xFF or b[i + 1] & 0xE0 != 0xE0: i += 1; continue
        assert (b[i + 1] >> 3) & 3 == 2 and (b[i + 1] >> 1) & 3 == 1 and b[i + 1] & 1, 'chỉ nhận MPEG-2 lớp III, không CRC'
        n = 72 * BR[b[i + 2] >> 4] * 1000 // SR[(b[i + 2] >> 2) & 3] + ((b[i + 2] >> 1) & 1)
        out.append(bytearray(b[i:i + n])); i += n
    return out

def pcm(f):
    with tempfile.TemporaryDirectory() as t:
        w = os.path.join(t, 'a.wav'); subprocess.run(['afconvert', '-f', 'WAVE', '-d', 'LEI16', str(f), w], check=True, capture_output=True)
        with wave.open(w) as h: n = h.getnframes(); return [v / 32768 for v in struct.unpack('<%dh' % n, h.readframes(n))], h.getframerate()

def info(f):
    x, sr = pcm(f); pk = max(map(abs, x)); th = pk * .05
    a = next(i for i, v in enumerate(x) if abs(v) >= th); b = next(i for i in range(len(x) - 1, -1, -1) if abs(x[i]) >= th)
    v = x[a:b + 1]; return a / sr, (len(x) - b) / sr, pk, math.sqrt(sum(y * y for y in v) / len(v))

# đo nhiều file cùng lúc (kết quả như đo lần lượt)
do = lambda fs: multiprocessing.get_context('fork').Pool(6).map(info, fs, 8)
files = sorted(src.glob('*.mp3')); I = dict(zip(files, do(files)))
THEM = '--theo-hien-co' in sys.argv
if THEM:
    co = sorted(dst.glob('*.mp3')); target = sorted(i[3] for i in do(co))[len(co) // 2]
    files = [f for f in files if not (dst / ('-'.join('%x' % ord(c) for c in f.stem) + '.mp3')).exists()]
else:
    target = sorted(r for *_, r in I.values())[len(files) // 2]
dst.mkdir(parents=True, exist_ok=True)
tot = 0
# thư mục đích có thể đã có file của nguồn khác (.m4a): không đụng tới
for f in files:
    lead, tail, pk, rms = I[f]; fr = frames(f.read_bytes())
    if b'Xing' in fr[0] or b'Info' in fr[0]: fr = fr[1:]
    spf = 576 / 22050
    a = max(0, int((lead - .06) / spf)); z = max(0, int((tail - .15) / spf)); fr = fr[a:len(fr) - z]
    g = round(20 * math.log10(target / rms) / 1.505)
    while g > 0 and pk * 10 ** (1.505 * g / 20) > .97: g -= 1
    g = max(-6, min(6, g))
    for x in fr:
        s = int.from_bytes(x[4:9], 'big'); old = (s >> 2) & 255          # side info: 30 bit rồi tới global_gain 8 bit
        if old: s = (s & ~(255 << 2)) | (max(1, min(255, old + g)) << 2); x[4:9] = s.to_bytes(5, 'big')
    out = dst / ('-'.join('%x' % ord(c) for c in f.stem) + '.mp3'); data = b''.join(fr); out.write_bytes(data); tot += len(data)
print(len(files), 'file', tot // 1024, 'KB')
