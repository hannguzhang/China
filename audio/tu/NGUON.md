# Nguồn và giấy phép ghi âm từ vựng

Bảng đầy đủ từng từ: `KIEM-KE.csv`. File `.m4a` là nguồn bổ sung, chi tiết từng file trong `nguon.json`:

- **Wei Gao** (nam, Bắc Kinh): Shtooka `cmn-balm-hsk1`, CC-BY 2.0 FR, © 2006 Wei Gao, Vion Nicolas. Lấy từ bản lưu web.archive.org của packs.shtooka.net (trang gốc không còn), chọn đúng bản ghi theo pinyin trong `index.tags.txt` của gói (ví dụ 了 le, 地 de, 还 hái). 哪儿 lấy từ Wikimedia Commons `File:Zh-nǎr.ogg` (cùng người đọc, cùng giấy phép).
- **Congcong** (Thượng Hải): Shtooka `cmn-balm-congcong`, CC-BY 3.0 US, © 2010 Association Shtooka.
- **Luilui6666** (nữ, tự ghi là người bản ngữ tiếng Trung trên trang cá nhân Commons): Lingua Libre, CC-BY-SA 4.0.
- **CanonNi** (nam, tự ghi zh-N): Lingua Libre, CC0.
- Thay đổi: cắt khoảng lặng, chỉnh âm lượng, chuyển sang AAC 64 kbps (`tools/them-ghi-am.py`). Không lọc, không đổi cao độ hay tốc độ. Các file vẫn theo giấy phép gốc.

## Yue Tan (file .mp3)

- 419 file `.mp3`, lấy từ dự án **audio-cmn**: https://github.com/hugolpz/audio-cmn, thư mục `64k/hsk/` (bộ gốc Shtooka cmn-caen-tan).
- Giọng đọc: **Yue Tan**. Quản lý dự án, nén và đặt tên file: Hugo Lopez (PLIDAM, INALCO). Phần mềm ghi âm: Nicolas Vion.
- Giấy phép: **CC-BY-SA**, theo README của audio-cmn. Các file ở đây vẫn theo giấy phép này.
- Thay đổi: đổi tên file (mã Unicode từng chữ, 手机 → 624b-673a), cắt khoảng lặng đầu và cuối, chỉnh âm lượng theo bước 1,5 dB; không mã hóa lại (tools/chuan-hoa-ghi-am.py).
- Nguồn có 433 từ khớp danh sách 506. Không dùng 14 từ: 你 哪 来 跟 高 多 那 (đo cao độ thấy lệch thanh rõ), 的 了 着 地 还 都 行 (chữ nhiều âm đọc hoặc thanh nhẹ); 14 từ này nay dùng bản của Wei Gao. Bản lưu gói gốc ghi 还 = huàn, nên việc loại là đúng.
- Ngày tải: 01/12/2026. Cao độ được đo tự động; chưa có người nghe lại từng file.
