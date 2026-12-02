# -*- coding: utf-8 -*-
"""Quản lý hình minh họa từ vựng: máy chủ nhỏ CHỈ chạy trên máy của chủ web (127.0.0.1), không đưa lên GitHub Pages.

Chạy: nháy đúp tools/quan-ly-hinh/Mo-quan-ly-hinh.command, hoặc
      python3 tools/quan-ly-hinh/may-chu.py [cổng, mặc định 8770]
Nguồn ảnh: Openverse (không cần khóa). Chỉ nhận giấy phép CC0, Public Domain Mark, CC BY, CC BY-SA.
- Tìm ảnh: gọi Openverse, lưu tạm kết quả 24 giờ ở ~/Library/Caches/hanngu-quan-ly-hinh (không nằm trong kho).
- Lưu ảnh: chỉ khi người dùng bấm Chọn và xác nhận. Tải ảnh gốc, thu còn tối đa 900 px, lưu AVIF vào img/vocab/hsk1-<mã Unicode>.avif,
  ghi nguồn, tác giả, giấy phép đúng như Openverse trả về vào img/vocab/nguon.json. Không ghi đè ảnh đang dùng nếu không có xác nhận thay.
- Trạng thái Bỏ qua / Không cần ảnh: tools/quan-ly-hinh/trang-thai.json.
Bảo vệ: chỉ nghe 127.0.0.1, kiểm tra Host, mọi thao tác ghi cần mã phiên ngẫu nhiên tạo lúc khởi động (trang khác không gửi lệnh thay được).
"""
import json, os, re, sys, time, hashlib, secrets, subprocess, tempfile, threading, pathlib, urllib.request, urllib.parse, urllib.error
from http.server import ThreadingHTTPServer, BaseHTTPRequestHandler

HERE = pathlib.Path(__file__).resolve().parent; ROOT = HERE.parent.parent
OUT = ROOT / 'img/vocab'; META = OUT / 'nguon.json'; STATE = HERE / 'trang-thai.json'; KW = HERE / 'tu-khoa.json'
CACHE = pathlib.Path.home() / 'Library/Caches/hanngu-quan-ly-hinh'; CACHE.mkdir(parents=True, exist_ok=True)
PORT = int(next((a for a in sys.argv[1:] if a.isdigit()), 8770))
TOKEN = secrets.token_urlsafe(24)
UA = {'User-Agent': 'hanngu-quan-ly-hinh/0.1 (local admin tool)'}
LICENSES = 'cc0,pdm,by,by-sa'
LOCK = threading.Lock()
FAKEPNG = re.compile(r'\bpng\b|transparent', re.I)
NOISE = re.compile(r'\b(map|maps|chart|diagram|election|primary|coat of arms|blason|flag|logo|icon theme|graph|rate \d|congressional|district)\b', re.I)

def load(p, d):
    try: return json.loads(p.read_text(encoding='utf8'))
    except Exception: return d
def save(p, o): p.write_text(json.dumps(o, ensure_ascii=False, indent=1) + '\n', encoding='utf8')
code = lambda h: '-'.join('%x' % ord(c) for c in h)
wid = lambda h: 'hsk1-' + code(h)

def words():
    src = (ROOT / 'js/data-hsk1.js').read_text(encoding='utf8')
    units = re.findall(r'\["([^"]*)","[^"]*",`(.*?)`,`(.*?)`\]', src, re.S)
    sents = [(u, l.split('|')[0]) for u, (_, _, s) in enumerate(units, 1) for l in s.strip().splitlines()]
    old = json.loads(re.search(r'WORD_IMG=(\{.*?\});', (ROOT / 'js/data-hinh.js').read_text(encoding='utf8')).group(1))
    kw, st, meta = load(KW, {}), load(STATE, {}), load(META, {})
    out = []
    for u, (ut, w, _) in enumerate(units, 1):
        for l in w.strip().splitlines():
            h, p, m = [c.strip() for c in l.split('|')[:3]]
            k = kw.get(h)
            k = k or {'nhom': '?', 'tu_khoa': []}
            cur = f'img/tu/{code(h)}.{old[h]}' if h in old else (meta.get(wid(h), {}).get('image') or '')
            status = 'da-duyet' if wid(h) in meta else 'da-co' if h in old else st.get(wid(h), {}).get('trang_thai', 'chua-co')
            ex = next((s.replace(' ', '') for uu, s in sents if uu == u and h in s.split()), '')
            out.append(dict(id=wid(h), tu=h, pinyin=p, nghia=m, bai=u, chu_de=ut, nhom=k.get('nhom', '?'), tu_khoa=k.get('tu_khoa', []), goi_y=k.get('goi_y', ''),
                            vi_du=ex, anh=cur, trang_thai=status, nguon=meta.get(wid(h))))
    return out

def openverse(q, page=1, source=None, category=None):
    """Tìm ảnh, có lưu tạm 24 giờ. Trả về danh sách ứng viên đã lọc giấy phép."""
    params = dict(q=q, page=page, page_size=10, license=LICENSES, mature='false')
    if source: params['source'] = source
    if category: params['category'] = category
    key = hashlib.sha1(json.dumps(params, sort_keys=True).encode()).hexdigest(); f = CACHE / (key + '.json')
    if f.exists() and time.time() - f.stat().st_mtime < 86400: data = json.loads(f.read_text())
    else:
        req = urllib.request.Request('https://api.openverse.org/v1/images/?' + urllib.parse.urlencode(params), headers=UA)
        try: data = json.load(urllib.request.urlopen(req, timeout=25))
        except urllib.error.HTTPError as e:
            if e.code == 429: raise RuntimeError('Openverse báo đã hết lượt tìm (giới hạn 100 lần/phút, 1.000 lần/ngày khi không đăng ký). Thử lại sau.')
            raise RuntimeError(f'Openverse trả lỗi {e.code}.')
        except Exception as e: raise RuntimeError('Không kết nối được Openverse (kiểm tra mạng).')
        f.write_text(json.dumps(data))
    out = []
    for x in data.get('results', []):
        lic = (x.get('license') or '').lower()
        if lic not in LICENSES.split(',') or not x.get('url') or not x.get('foreign_landing_url'): continue   # không rõ quyền: bỏ
        if x.get('width') and x['width'] < 400: continue
        if NOISE.search(x.get('title') or ''): continue
        if (x.get('source') == 'rawpixel') and FAKEPNG.search(x.get('title') or ''): continue   # rawpixel trả bản JPG có nền ô caro giả cho ảnh "png / transparent"           # bản đồ, biểu đồ, huy hiệu, bầu cử: gần như không bao giờ đúng nghĩa
        out.append(dict(id=x['id'], title=x.get('title') or '', url=x['url'], thumb=x.get('thumbnail'), page=x['foreign_landing_url'],
                        creator=x.get('creator') or '', creator_url=x.get('creator_url') or '', license=lic, license_version=x.get('license_version') or '',
                        license_url=x.get('license_url') or '', attribution=x.get('attribution') or '', source=x.get('source') or '', provider=x.get('provider') or '',
                        width=x.get('width'), height=x.get('height')))
    return out

def search(h, q, page=1):
    """Ứng viên cho một từ: ưu tiên hình minh họa rawpixel (CC0), rồi hình minh họa chung, rồi ảnh chụp. Tối đa 5, không trùng."""
    seen, res = set(), []
    for src, cat in (('rawpixel', None), (None, 'illustration'), (None, None)):
        try: part = openverse(q, page, src, cat)
        except RuntimeError as e:
            if not res: raise
            break
        for x in part:
            k = (x['title'].strip().lower(), x['creator'].strip().lower()) if x['title'].strip() else x['id']
            if x['id'] in seen or k in seen: continue      # cùng tên, cùng tác giả thường là một ảnh đăng nhiều lần
            seen.update((x['id'], k)); res.append(x)
        if len(res) >= 5: break
    return res[:5]

def fetch(url):
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=40) as r:
        data = r.read(15_000_001)
    if len(data) > 15_000_000: raise RuntimeError('Ảnh gốc quá lớn.')
    return data

def approve(item, word, replace):
    w = next((x for x in words() if x['id'] == word), None)
    if not w: raise RuntimeError('Không có từ này.')
    if w['anh'] and not replace: raise RuntimeError('Từ này đang có ảnh. Bấm "Thay ảnh hiện tại" nếu muốn đổi.')
    # lấy lại thông tin từ Openverse theo id, không tin dữ liệu trình duyệt gửi lên
    req = urllib.request.Request(f'https://api.openverse.org/v1/images/{urllib.parse.quote(item)}/', headers=UA)
    try: x = json.load(urllib.request.urlopen(req, timeout=25))
    except Exception: raise RuntimeError('Không lấy được thông tin ảnh từ Openverse.')
    lic = (x.get('license') or '').lower()
    if lic not in LICENSES.split(','): raise RuntimeError('Giấy phép ảnh không thuộc loại cho phép.')
    data = None
    for u in (x.get('url'), x.get('thumbnail')):
        try:
            if u: data = fetch(u); break
        except Exception: continue
    if not data: raise RuntimeError('Không tải được ảnh gốc.')
    sha = hashlib.sha256(data).hexdigest(); meta = load(META, {})
    dup = next((k for k, v in meta.items() if v.get('sha256') == sha and k != word), None)
    if dup: raise RuntimeError(f'Ảnh này đã dùng cho từ khác ({dup}).')
    with tempfile.TemporaryDirectory() as t:
        src = pathlib.Path(t) / 'goc'; src.write_bytes(data); dst = pathlib.Path(t) / 'ra.avif'
        r = subprocess.run(['sips', '-Z', '900', '-s', 'format', 'avif', '-s', 'formatOptions', '60', str(src), '--out', str(dst)], capture_output=True)
        if r.returncode or not dst.exists(): raise RuntimeError('Ảnh tải về không đọc được (có thể không phải ảnh).')
        info = subprocess.run(['sips', '-g', 'pixelWidth', '-g', 'pixelHeight', str(dst)], capture_output=True, text=True).stdout
        wpx, hpx = [int(v) for v in re.findall(r'pixel\w+: (\d+)', info)]
        if min(wpx, hpx) < 300: raise RuntimeError(f'Ảnh quá nhỏ ({wpx}×{hpx}).')
        name = f'{word}.avif'; OUT.mkdir(parents=True, exist_ok=True); (OUT / name).write_bytes(dst.read_bytes())
    meta[word] = dict(word_id=word, tu=w['tu'], image=f'img/vocab/{name}', width=wpx, height=hpx, source='openverse', openverse_id=x['id'],
                      provider=x.get('provider') or x.get('source') or '', source_url=x.get('foreign_landing_url') or '', original_url=x.get('url') or '',
                      title=x.get('title') or '', creator=x.get('creator') or '', creator_url=x.get('creator_url') or '', license=lic,
                      license_version=x.get('license_version') or '', license_url=x.get('license_url') or '', attribution=x.get('attribution') or '',
                      sha256=sha, approved=True, approved_at=time.strftime('%Y-%m-%d %H:%M'), kich_thuoc_kb=round((OUT / name).stat().st_size / 1024))
    save(META, meta)
    st = load(STATE, {}); st.pop(word, None); save(STATE, st); publish()
    return meta[word]

def set_state(word, state):
    st = load(STATE, {})
    if state: st[word] = {'trang_thai': state, 'luc': time.strftime('%Y-%m-%d %H:%M')}
    else: st.pop(word, None)
    save(STATE, st); publish()

def publish():
    """Ghi js/data-hinh-vocab.js (ảnh đã duyệt và từ không cần ảnh) và nguon-anh.html (ghi nguồn từng ảnh) cho web học."""
    meta, st = load(META, {}), load(STATE, {})
    order = {w: i for i, w in enumerate(x['tu'] for x in words())}
    img = {v['tu']: v['image'] for v in sorted(meta.values(), key=lambda v: order.get(v['tu'], 9999))}
    none = [k for k, v in st.items() if v.get('trang_thai') == 'khong-can']
    rev = {wid(x['tu']): x['tu'] for x in words()}
    js = '/* Ảnh từ vựng đã duyệt bằng tools/quan-ly-hinh (Openverse), và từ đánh dấu không cần ảnh. Tạo tự động, không sửa tay. */\n'
    js += 'window.WORD_IMG_V=' + json.dumps(img, ensure_ascii=False) + ';\nwindow.WORD_IMG_NONE=' + json.dumps([rev[k] for k in none if k in rev], ensure_ascii=False) + ';\n'
    (ROOT / 'js/data-hinh-vocab.js').write_text(js, encoding='utf8')
    W = words(); ST = {'da-co': 'Có hình Gemini', 'da-duyet': 'Ảnh đã duyệt', 'khong-can': 'Không cần ảnh', 'bo-qua': 'Bỏ qua', 'giu': 'Giữ ảnh hiện tại', 'chua-co': 'Chưa có ảnh'}
    md = '# Báo cáo ảnh từ vựng\n\nTạo tự động mỗi lần duyệt hoặc đánh dấu (tools/quan-ly-hinh). Ảnh chưa duyệt không bao giờ xuất hiện trên web học.\n\n'
    md += '| Trạng thái | Số từ |\n|---|---|\n' + ''.join(f'| {v} | {sum(x["trang_thai"] == k for x in W)} |\n' for k, v in ST.items())
    for k, v in ST.items():
        L = [x for x in W if x['trang_thai'] == k]
        if L and k != 'chua-co': md += f'\n## {v} ({len(L)})\n\n' + ' '.join(x['tu'] for x in L) + '\n'
    md += '\n## Chưa có ảnh theo nhóm\n\n' + ''.join(f'- Nhóm {g}: {sum(x["trang_thai"] == "chua-co" and x["nhom"] == g for x in W)}\n' for g in 'ABC')
    (HERE / 'BAO-CAO.md').write_text(md, encoding='utf8')
    e = lambda s: str(s or '').replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;').replace('"', '&quot;')
    LN = {'cc0': 'CC0', 'pdm': 'Public Domain Mark', 'by': 'CC BY', 'by-sa': 'CC BY-SA'}
    rows = ''.join(f'<tr><td class="hz">{e(v["tu"])}</td><td><img src="{e(v["image"])}" alt="" loading="lazy"></td><td><a href="{e(v["source_url"])}" rel="noopener">{e(v["title"] or "ảnh gốc")}</a><br>{e(v["creator"] or "không ghi tác giả")} · {e(v["provider"])}</td><td><a href="{e(v["license_url"])}" rel="noopener">{e(LN.get(v["license"], v["license"]))} {e(v["license_version"])}</a></td></tr>' for v in sorted(meta.values(), key=lambda v: order.get(v['tu'], 9999)))
    (ROOT / 'nguon-anh.html').write_text(f'''<!doctype html><html lang="vi"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Nguồn ảnh từ vựng</title>
<style>body{{font:15px/1.5 system-ui,sans-serif;max-width:900px;margin:0 auto;padding:16px;background:#fdf1eb;color:#2e2422}}table{{border-collapse:collapse;width:100%;background:#fff}}td{{border-bottom:1px solid #ead9d0;padding:8px;vertical-align:middle}}td img{{width:96px;height:72px;object-fit:contain}}.hz{{font-size:24px;font-weight:700}}a{{color:#24508f}}</style>
<h1>Nguồn ảnh minh họa từ vựng</h1><p>Ảnh tìm qua <a href="https://openverse.org">Openverse</a>, người quản trị chọn từng ảnh. Ảnh đã được thu nhỏ và đổi định dạng (AVIF), không sửa nội dung. Thông tin dưới đây lấy đúng như Openverse trả về. Các hình phong cách 3D ở bài 1 do tác giả web tạo bằng AI (Google Gemini).</p>
<p><a href="index.html">← Về trang học</a></p><table>{rows}</table></html>''', encoding='utf8')

class H(BaseHTTPRequestHandler):
    def log_message(self, *a): pass
    def send(self, code, body, ctype='application/json; charset=utf-8'):
        b = body if isinstance(body, bytes) else json.dumps(body, ensure_ascii=False).encode()
        self.send_response(code); self.send_header('Content-Type', ctype); self.send_header('Content-Length', str(len(b)))
        self.send_header('Cache-Control', 'no-store'); self.send_header('X-Content-Type-Options', 'nosniff'); self.end_headers(); self.wfile.write(b)
    def ok_host(self): return self.headers.get('Host') in (f'127.0.0.1:{PORT}', f'localhost:{PORT}')
    def do_GET(self):
        if not self.ok_host(): return self.send(403, {'loi': 'Sai địa chỉ'})
        u = urllib.parse.urlparse(self.path); q = dict(urllib.parse.parse_qsl(u.query))
        try:
            if u.path in ('/', '/index.html'):
                html = (HERE / 'index.html').read_text(encoding='utf8').replace('__TOKEN__', TOKEN)
                return self.send(200, html.encode(), 'text/html; charset=utf-8')
            if u.path == '/api/tu': return self.send(200, words())
            if u.path == '/api/tim':
                if self.headers.get('X-Token') != TOKEN: return self.send(403, {'loi': 'Thiếu mã phiên'})
                return self.send(200, search(q.get('tu', ''), q.get('q', '').strip()[:100], int(q.get('trang', 1))))
            if u.path.startswith('/img/') or u.path.startswith('/audio/'):
                f = (ROOT / u.path.lstrip('/')).resolve()
                if any((ROOT / d) in f.parents for d in ('img', 'audio')) and f.is_file():      # chỉ trả ảnh và âm thanh, không trả file khác
                    return self.send(200, f.read_bytes(), {'.avif': 'image/avif', '.webp': 'image/webp'}.get(f.suffix, 'application/octet-stream'))
            return self.send(404, {'loi': 'Không có'})
        except RuntimeError as e: return self.send(502, {'loi': str(e)})
    def do_POST(self):
        if not self.ok_host() or self.headers.get('X-Token') != TOKEN: return self.send(403, {'loi': 'Không được phép'})
        try:
            b = json.loads(self.rfile.read(min(int(self.headers.get('Content-Length', 0)), 10000)) or b'{}')
            with LOCK:
                if self.path == '/api/chon': return self.send(200, approve(str(b['anh']), str(b['tu']), bool(b.get('thay'))))
                if self.path == '/api/trang-thai':
                    if b.get('trang_thai') not in ('bo-qua', 'khong-can', 'giu', None): return self.send(400, {'loi': 'Trạng thái lạ'})
                    set_state(str(b['tu']), b.get('trang_thai')); return self.send(200, {'ok': True})
            return self.send(404, {'loi': 'Không có'})
        except RuntimeError as e: return self.send(400, {'loi': str(e)})
        except Exception as e: return self.send(500, {'loi': 'Lỗi: ' + type(e).__name__})

if __name__ == '__main__':
    s = ThreadingHTTPServer(('127.0.0.1', PORT), H)
    print(f'Quản lý hình đang chạy: http://127.0.0.1:{PORT}/  (đóng cửa sổ này để tắt)', flush=True)
    if '--khong-mo' not in sys.argv: subprocess.Popen(['open', f'http://127.0.0.1:{PORT}/'])
    s.serve_forever()
