#!/usr/bin/env python3
"""Kiểm tra js/data-am.js khớp với file trong audio/tu/ và với danh sách 506 từ. Chạy: python3 tools/kiem-tra-ghi-am.py"""
import re, sys, pathlib
R = pathlib.Path(__file__).resolve().parent.parent
src = (R / 'js/data-hsk1.js').read_text(encoding='utf8')
W = [l.split('|') for _, w, _ in re.findall(r'\["([^"]*)","[^"]*",`(.*?)`,`(.*?)`\]', src, re.S) for l in w.strip().splitlines()]
have = re.search(r'`(.*?)`', (R / 'js/data-am.js').read_text(encoding='utf8'), re.S).group(1).split()
files = {f.name for f in (R / 'audio/tu').glob('*.mp3')}; err = []
name = lambda h: '-'.join('%x' % ord(c) for c in h) + '.mp3'
words = {w[0].strip(): w[1].strip() for w in W}
for h in have:
    if h not in words: err.append(h + ': không có trong 506 từ')
    if name(h) not in files: err.append(h + ': thiếu file ' + name(h))
for f in files - {name(h) for h in have}: err.append(f + ': file thừa')
for f in (R / 'audio/tu').glob('*.mp3'):
    if f.stat().st_size < 2000 or f.read_bytes()[0] != 0xFF: err.append(f.name + ': file hỏng')
py = {f.stem for f in (R / 'audio/pinyin').glob('*.mp3')}
M = {c: (b, i + 1) for b, s in {'a': 'āáǎà', 'e': 'ēéěè', 'i': 'īíǐì', 'o': 'ōóǒò', 'u': 'ūúǔù', 'v': 'ǖǘǚǜ'}.items() for i, c in enumerate(s)}
def num(p): return ''.join(M[c][0] if c in M else 'v' if c == 'ü' else c for c in p) + str(next((M[c][1] for c in p if c in M), 5))
syl = [h for h, p in words.items() if h not in have and ' ' not in p and num(p) in py]
tts = [h for h in words if h not in have and h not in syl]
print(f'{len(words)} từ: {len(have)} ghi âm cả từ, {len(syl)} ghi âm âm tiết, {len(tts)} giọng máy')
print('Giọng máy:', ' '.join(tts))
for e in err: print('LỖI', e)
if err: sys.exit(1)
print('OK: danh sách ghi âm khớp file và khớp 506 từ.')
