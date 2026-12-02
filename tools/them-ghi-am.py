#!/usr/bin/env python3
"""Thêm ghi âm người thật từ file nguồn (wav, flac, mp3) vào audio/tu/ dạng AAC .m4a. Chỉ chạy trên macOS (afconvert).

Cách dùng: python3 tools/them-ghi-am.py <thư mục nguồn> <danh-sach.json>
danh-sach.json: [[từ, người đọc, giấy phép, địa chỉ nguồn, đuôi file, mô tả nguồn], …]; file nguồn: <từ>.<đuôi>.
Không ghi đè từ đã có ghi âm. Cắt lặng (chừa 0,10 giây đầu, 0,16 giây cuối), cân âm lượng theo audio/tu hiện có, không lọc, không đổi cao độ hay tốc độ.
Ghi nguồn từng file vào audio/tu/nguon.json.
"""
import sys, os, json, math, wave, struct, subprocess, tempfile, pathlib
R = pathlib.Path(__file__).resolve().parent.parent; OUT = R / 'audio/tu'; SR = 24000
code = lambda h: '-'.join('%x' % ord(c) for c in h)
def pcm(f):
    with tempfile.TemporaryDirectory() as t:
        w = os.path.join(t, 'a.wav'); subprocess.run(['afconvert', '-f', 'WAVE', '-d', f'LEI16@{SR}', '-c', '1', str(f), w], check=True, capture_output=True)
        b = open(w, 'rb').read(); i = 12                       # tự đọc khối data: afconvert có lúc ghi dạng WAVE mở rộng mà module wave không nhận
        while b[i:i + 4] != b'data': i += 8 + struct.unpack('<I', b[i + 4:i + 8])[0]
        d = b[i + 8:i + 8 + struct.unpack('<I', b[i + 4:i + 8])[0]]; return [v / 32768 for v in struct.unpack('<%dh' % (len(d) // 2), d)]
def frames(x, n=240): return [math.sqrt(sum(v * v for v in x[i:i + n]) / n) for i in range(0, len(x) - n, n)]
def bounds(x):
    r = frames(x); pk = max(map(abs, x)); noise = sorted(r)[max(0, len(r) // 20)]; th = max(noise * 4, pk * .012)
    on = [i for i, v in enumerate(r) if v > th]; a = next((i for i in on if sum(j in on for j in range(i, i + 4)) >= 3), on[0]); b = next((i for i in reversed(on) if sum(j in on for j in range(i - 3, i + 1)) >= 3), on[-1])
    return a * 240, (b + 1) * 240, pk, noise
def vrms(x): v = [y for y in frames(x) if y > max(map(abs, x)) * .05]; return math.sqrt(sum(y * y for y in v) / len(v))
def main():
    src, J = pathlib.Path(sys.argv[1]), json.load(open(sys.argv[2], encoding='utf8'))
    db = json.load(open(OUT / 'nguon.json', encoding='utf8')) if (OUT / 'nguon.json').exists() else {}
    ref = sorted(vrms(pcm(f)) for f in sorted(OUT.glob('*.mp3'))[::8]); target = ref[len(ref) // 2]
    for h, who, lic, url, ext, note in J:
        f = src / f'{h}.{ext}'
        if not f.exists(): print('thiếu nguồn', h); continue
        if (OUT / (code(h) + '.mp3')).exists() or (OUT / (code(h) + '.m4a')).exists(): print('đã có', h); continue
        x = pcm(f); a, b, pk, noise = bounds(x); lead, tail = a / SR, (len(x) - b) / SR
        y = x[max(0, a - int(.10 * SR)):min(len(x), b + int(.16 * SR))]
        g = min(target / vrms(y), .97 / max(map(abs, y))); y = [v * g for v in y]
        for i in range(120): y[i] *= i / 120; y[-1 - i] *= i / 120
        with tempfile.TemporaryDirectory() as t:
            w = os.path.join(t, 'a.wav')
            with wave.open(w, 'wb') as o: o.setnchannels(1); o.setsampwidth(2); o.setframerate(SR); o.writeframes(struct.pack('<%dh' % len(y), *(int(max(-1, min(1, v)) * 32767) for v in y)))
            subprocess.run(['afconvert', '-f', 'm4af', '-d', 'aac', '-b', '64000', w, str(OUT / (code(h) + '.m4a'))], check=True, capture_output=True)
        db[h] = {'nguoi_doc': who, 'giay_phep': lic, 'nguon': url, 'ghi_chu': note}
        print(f'{h}\t{who}\tdài {(b - a) / SR:.2f}s\tlặng đầu {lead:.2f} cuối {tail:.2f}\tnền {20 * math.log10(max(noise, 1e-6) / pk):.0f} dB\tkhuếch đại {20 * math.log10(g):+.1f} dB', '' if lead > .03 and tail > .03 else 'SÁT MÉP')
    (OUT / 'nguon.json').write_text(json.dumps(db, ensure_ascii=False, indent=1) + '\n', encoding='utf8')
if __name__ == '__main__': main()
