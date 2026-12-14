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

## HSK 2 (bước 5, 07/12/2026)

- **90 file `.mp3` của Yue Tan**, cùng nguồn audio-cmn `64k/hsk/`, cùng giấy phép và cách xử lý (`tools/chuan-hoa-ghi-am.py --theo-hien-co`: âm lượng theo mức giữa của bộ đang có, không ghi đè file cũ).
- audio-cmn có 93/104 từ HSK 2. Không dùng 3 từ, theo quy tắc chữ nhiều âm đọc hoặc thanh nhẹ ở trên:
  - 得 (de) và 啊 (a): thanh nhẹ. Dùng giọng máy.
  - 长: hai âm đọc, cháng / zhǎng. Dùng ghi âm âm tiết cháng của Chen Wang.
- **红色, 绿茶: Luilui6666** (Lingua Libre, CC-BY-SA 4.0), file `.m4a`. Chi tiết trong `nguon.json`.
- 9 từ không tìm thấy ở audio-cmn, Shtooka Congcong và Lingua Libre, nên dùng giọng máy: 小时候 白色 黑色 绿色 奶茶 公交车 出国 药店 快要.
- Ngày tải: 07/12/2026. Chưa có người nghe lại; danh sách cần nghe ở `CAN-NGHE.md`.

## HSK 3 (bước 5, 11/12/2026)

- **381 file `.mp3` của Yue Tan**, cùng nguồn audio-cmn `64k/hsk/`, cùng giấy phép và cách xử lý (`tools/chuan-hoa-ghi-am.py --theo-hien-co`, không ghi đè file cũ).
- audio-cmn có 393/448 từ HSK 3. Không dùng 12 chữ có nhiều cách đọc, vì bản ghi không cho biết đọc âm nào: 扫 更 角 种 卡 把 发 为 节 脏 查 可. Các chữ này dùng ghi âm âm tiết của Chen Wang, theo đúng pinyin trên thẻ (ví dụ 发 → fā, 为 → wèi), giống 长 ở HSK 2.
- **12 file Lingua Libre** (Wikimedia Commons), xử lý bằng `tools/them-ghi-am.py` (AAC `.m4a`). Chi tiết từng file trong `nguon.json`.
  - **CanonNi** (CC0): 冰激凌 冰箱 卫生间 信用卡 受到 网站 视频 黄河.
  - **Luilui6666** (CC-BY-SA 4.0): 分开 笔记本 英国 南京.
  - Không dùng 除了: bản duy nhất là của một người đọc chưa từng dùng ở đây, và 了 đọc thanh nhẹ.
- **43 từ dùng giọng máy**, vì không có ở audio-cmn và Lingua Libre (hoặc chưa tải được): 身高 服务台 方便面 外卖 小区 搬家 银行卡 除了 晚点 相机 收到 邮件 高铁 耳机 红绿灯 检票 路边 充电宝 北京南站 短裤 开机 得分 奥运会 刘长春 难听 休假 邮箱 老张 工作日 关注 开花 的话 姐妹 聊天儿 班级 电子书 怎么办 景点 大熊猫 国宝 关机 过节 矿泉水.
  - Lingua Libre có 矿泉水 (CanonNi), nhưng Commons chặn tải vì gửi quá nhiều yêu cầu (lỗi 429), nên tạm dùng giọng máy.
- Ngày tải: 11/12/2026. Chưa có người nghe lại; danh sách cần nghe ở `CAN-NGHE.md`.
