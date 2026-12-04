# Báo cáo: tách bộ câu hỏi riêng cho từng bài khóa (Hán Ngữ 3.0)

Ngày làm: 04/12/2026. **Chưa commit, chưa push, chưa deploy.** Báo cáo này thay cho phần nói về câu hỏi trong `BAO-CAO-BIEN-SOAN-BAI-KHOA.md` (bản đó còn ghi 106 câu hỏi chung cho cả bài).

## 1. Tóm tắt

| | Trước | Sau |
|---|---|---|
| Bài học | 22 | 22 (không đổi) |
| Bài khóa | 85, không có id | 85, mỗi bài có id riêng `b01-k1` … `b22-k4` |
| Bộ câu hỏi | 22 bộ chung, mỗi bài một bộ dùng cho mọi bài khóa | **85 bộ riêng**, mỗi bài khóa một bộ |
| Câu hỏi | 106, gắn với cả bài | **334, viết mới toàn bộ** từ nội dung từng bài khóa |
| Bài khóa không đạt | | **0** |

Số câu mỗi bài khóa: 3 câu (8 bài khóa ngắn), 4 câu (75), 5 câu (2 bài khóa dài: `b03-k1`, `b13-k1`). Mỗi câu có 3 lựa chọn, đúng một đáp án. 96 câu hỏi bằng chữ Hán, 238 câu hỏi bằng tiếng Việt. Câu nào cũng có giải thích: vì sao đúng (dẫn dòng bằng chứng), vì sao từng lựa chọn sai, từ vựng và ngữ pháp liên quan.

Không đổi: chữ Hán, pinyin, bản dịch của bài khóa; SRS; Firebase; âm thanh; flashcard; streak; cấu trúc 22 bài; thiết kế giao diện.

## 2. Cấu trúc dữ liệu

**Cũ** (`js/data-khoa.js`):
```
KHOA[n] = { texts:[{t, hz, lines}], qs:[{q, o, e:[chỉ số bài khóa, dòng], x}] }
```
Câu hỏi nằm chung một mảng ở cấp bài, giao diện hiện cả bộ sau mọi bài khóa.

**Mới** (mở rộng lược đồ cũ, không tạo lược đồ khác):
```
KHOA[n] = { texts:[{ id:'b01-k1', t, hz, lines,
                     qs:[{ id:'b01-k1-c1', q, o:[đáp án đúng, …], e:dòng trong chính bài khóa này, x:{y, n, g} }] }] }
```
- Không còn `qs` ở cấp bài (công cụ kiểm tra báo lỗi nếu có).
- `e` chỉ còn là số dòng trong chính bài khóa đó, nên câu hỏi không thể trỏ sang bài khóa khác.

## 3. Logic hiển thị và tiến độ

- **Màn học theo bài**: đọc bài khóa 1 → câu hỏi bài khóa 1 → đọc bài khóa 2 → … → câu hỏi bài khóa cuối → xếp câu. Nhãn "Câu hỏi bài khóa 2/4". Bài khóa không có câu hỏi thì hiện "Bài khóa này chưa có câu hỏi." (hiện không có bài nào như vậy).
- **Trang Bài khóa** (Học → Bài khóa): chọn bài khóa nào thì chỉ hiện câu hỏi của bài khóa đó; đổi bài khóa thì trạng thái làm bài được làm mới hoàn toàn.
- **Luyện tập "Nghe và hiểu" và Kiểm tra cuối bài**: mỗi câu đi kèm đúng bài khóa của nó.
- **Tiến độ**: dùng lại `S.done` / `S.best` đã có, **không đổi lược đồ localStorage**:
  - khóa mới cho từng bài khóa: `done['khoa-n-t']` (số lần làm xong), `best['khoa-n-t']` (điểm cao nhất);
  - khóa cũ `khoa-n` vẫn giữ: khi xong mọi bài khóa thì `done['khoa-n'] = max(giá trị cũ, số lần ít nhất của các bài khóa)`, `best['khoa-n'] = max(giá trị cũ, trung bình điểm các bài khóa)`. Không bao giờ giảm, nên tiến độ cũ không mất; người đã xong bài khóa theo kiểu cũ vẫn tính là xong.
  - **XP**: `1 + số câu đúng`, chỉ cộng ở lần đầu làm xong mỗi bài khóa (đã được duyệt). Làm lại không cộng, không tính trùng.
  - Firebase đồng bộ `done` / `best` bằng phép gộp lấy giá trị lớn nhất, nên khóa mới tự đồng bộ, không phải sửa gì.

## 4. Kết quả kiểm tra tự động

| Kiểm tra | Kết quả |
|---|---|
| `python3 tools/kiem-tra-bai-khoa.py` (10 nhóm kiểm tra mới + kiểm tra cấp độ từ, pinyin) | **OK**: 22 bài, 85 bài khóa, 85 bộ câu hỏi riêng, 334 câu hỏi |
| Thử cài lỗi vào dữ liệu (id trùng, thiếu bộ câu hỏi, `e` ra ngoài, đáp án rỗng, thiếu giải thích, `qs` cấp bài, câu trùng giữa hai bài khóa…) | Công cụ bắt đủ mọi lỗi; dữ liệu đã khôi phục |
| `osascript -l JavaScript tools/kiem-tra-tien-do.js` | **OK: 75/75** |
| `tools/kiem-tra-trinh-duyet.js` trên 127.0.0.1:8768 | **Phần 1: 42/42, phần 2: 2/2** (thêm mục 11–14 cho bộ câu hỏi riêng) |

10 kiểm tra trong `kiem-tra-bai-khoa.py`: id bài khóa không trùng; mỗi bài khóa có bộ câu hỏi; id câu hỏi không trùng; số lựa chọn hợp lệ, không trùng; đáp án nằm trong lựa chọn; không có câu hỏi rỗng; không có giải thích rỗng; không dùng chung mảng câu hỏi; không có câu thuộc bài khóa khác; không trỏ sai id/dòng.

## 5. Kiểm tra trên giao diện (127.0.0.1:8768)

- **Quét toàn bộ 85 bài khóa** (65 hội thoại, 20 đoạn văn; 73 bài khóa có từ mở rộng gạch chấm): số câu hiện ra đúng bằng bộ của bài khóa, đúng thứ tự, đúng nội dung câu hỏi. Làm cả 334 câu (câu chẵn chọn đúng, câu lẻ chọn sai): **334/334** câu có dòng bằng chứng, "Bài khóa X, câu Y" đúng, "Vì sao đúng", "Từ vựng, ngữ pháp", và đúng lý do riêng của lựa chọn sai. Mọi bài khóa hiện kết quả cuối. Không có lỗi.
- **Bài nhiều bài khóa** (bài 3): bài khóa 1 → 2 → quay lại 1, mỗi lần chỉ hiện đúng bộ của bài khóa đó, không sót trạng thái đã chọn.
- **Tải lại trang** giữa chừng (bài 4, đang ở câu hỏi bài khóa 5): mở lại đúng "Câu hỏi bài khóa 5/5", đúng 4 câu, nút "Tiếp: xếp câu".
- **Tiến độ và hoàn thành bài khóa**: làm xong bài khóa 1 thì có `khoa-1-1`, cộng XP, bài chưa tính xong; xong bài khóa cuối thì `khoa-1` = 1, hiện nút sang xếp câu. Làm lại bài khóa 1 không cộng XP. Dữ liệu cũ chỉ có `khoa-1` vẫn tính là đã xong.
- **Bài khóa cuối**: sau câu hỏi bài khóa cuối chuyển sang xếp câu; nút quay lại từ xếp câu về câu hỏi bài khóa cuối.
- **Ảnh chụp**: bài 2, bài khóa 4 (hội thoại có từ mở rộng 苹果): giải thích ghi "Bài khóa 4, câu 2", lý do sai riêng hiển thị đúng.
- **Luyện tập "Nghe và hiểu"** bài 13: 17 câu, câu nào cũng nêu tên bài khóa ("Nghe bài “Kế hoạch đi Bắc Kinh” rồi trả lời"), giải thích đầy đủ.
- Sau khi kiểm tra đã chạy `App.save=()=>{};localStorage.clear()`.

## 6. Các file đã đổi

- `js/data-khoa.js`: sinh lại, 85 bài khóa có id và bộ câu hỏi riêng
- `js/khoa.js`: hiển thị và chấm câu hỏi theo từng bài khóa, tiến độ theo bài khóa
- `js/lesson-study.js`: luồng đọc → câu hỏi cho từng bài khóa
- `js/lesson-practice.js`: luyện nghe / kiểm tra cuối bài lấy câu hỏi theo bài khóa
- `js/lesson.js`, `js/dashboard.js`: đếm số câu hỏi
- `index.html`: đổi đồng loạt `?v=` thành 20261215a
- `tools/kiem-tra-bai-khoa.py`, `tools/kiem-tra-tien-do.js`, `tools/kiem-tra-trinh-duyet.js`: kiểm tra theo lược đồ mới
- `BAO-CAO-CAU-HOI-RIENG.md`: báo cáo này

Nguồn biên soạn (bài khóa, câu hỏi, script `build.py`) đã sao lưu ở thư mục ghi chú `bai-khoa-nguon/`.

## 7. Xác nhận

- SRS, Firebase, âm thanh, flashcard, streak: không sửa.
- Lược đồ localStorage: không đổi; chỉ thêm khóa mới trong `done` / `best` đã có.
- Tiến độ cũ: giữ nguyên, không reset.
- Thay đổi duy nhất về điểm: XP bài khóa tính theo từng bài khóa (1 + số câu đúng, chỉ lần đầu).

## 8. Bảng từng bài khóa

| Bài | Id | Tên | Loại | Số dòng | Số câu | Kiểm tra nội dung | Trạng thái |
|---|---|---|---|---|---|---|---|
| 1 | `b01-k1` | Lần đầu gặp nhau | Hội thoại | 7 | 3 | Đạt | Đạt |
| 1 | `b01-k2` | Đến chơi nhà Đại Minh | Hội thoại | 7 | 3 | Đạt | Đạt |
| 1 | `b01-k3` | Của ai vậy? | Hội thoại | 9 | 3 | Đạt | Đạt |
| 1 | `b01-k4` | Xin lỗi! | Hội thoại | 8 | 4 | Đạt | Đạt |
| 2 | `b02-k1` | Mua đồ | Hội thoại | 9 | 4 | Đạt | Đạt |
| 2 | `b02-k2` | Em mấy tuổi rồi? | Hội thoại | 7 | 3 | Đạt | Đạt |
| 2 | `b02-k3` | Xếp hàng | Hội thoại | 7 | 3 | Đạt | Đạt |
| 2 | `b02-k4` | Chia đôi | Hội thoại | 8 | 4 | Đạt | Đạt |
| 3 | `b03-k1` | Người nhà Đại Minh | Hội thoại | 11 | 5 | Đạt | Đạt |
| 3 | `b03-k2` | Bé bị lạc mẹ | Hội thoại | 10 | 4 | Đạt | Đạt |
| 3 | `b03-k3` | Gia đình Tiểu Văn | Đoạn văn | 6 | 3 | Đạt | Đạt |
| 3 | `b03-k4` | Bà nội hỏi chuyện | Hội thoại | 10 | 4 | Đạt | Đạt |
| 4 | `b04-k1` | Buổi học đầu tiên | Hội thoại | 8 | 4 | Đạt | Đạt |
| 4 | `b04-k2` | Bố bạn làm nghề gì? | Hội thoại | 8 | 4 | Đạt | Đạt |
| 4 | `b04-k3` | Ở bệnh viện | Hội thoại | 10 | 4 | Đạt | Đạt |
| 4 | `b04-k4` | Bạn trên mạng | Hội thoại | 9 | 4 | Đạt | Đạt |
| 4 | `b04-k5` | Bạn bè của tôi | Đoạn văn | 7 | 4 | Đạt | Đạt |
| 5 | `b05-k1` | Mấy giờ rồi? | Hội thoại | 8 | 4 | Đạt | Đạt |
| 5 | `b05-k2` | Bạn đến muộn | Hội thoại | 8 | 4 | Đạt | Đạt |
| 5 | `b05-k3` | Hẹn gặp | Hội thoại | 8 | 4 | Đạt | Đạt |
| 5 | `b05-k4` | Lời nhắn của Đại Minh | Đoạn văn | 7 | 4 | Đạt | Đạt |
| 6 | `b06-k1` | Sinh nhật Tiểu Văn | Hội thoại | 8 | 4 | Đạt | Đạt |
| 6 | `b06-k2` | Em sang đây khi nào? | Hội thoại | 9 | 4 | Đạt | Đạt |
| 6 | `b06-k3` | Mình đến ngay! | Hội thoại | 8 | 4 | Đạt | Đạt |
| 6 | `b06-k4` | Ngày cuối năm | Đoạn văn | 7 | 4 | Đạt | Đạt |
| 7 | `b07-k1` | Ở quán ăn | Hội thoại | 8 | 4 | Đạt | Đạt |
| 7 | `b07-k2` | Đói rồi! | Hội thoại | 8 | 4 | Đạt | Đạt |
| 7 | `b07-k3` | Mua cốc tặng bạn | Hội thoại | 9 | 4 | Đạt | Đạt |
| 7 | `b07-k4` | Ba bữa trong ngày | Đoạn văn | 7 | 4 | Đạt | Đạt |
| 8 | `b08-k1` | Ngày mai nghe viết | Hội thoại | 8 | 4 | Đạt | Đạt |
| 8 | `b08-k2` | Em gái Đại Minh đi học | Hội thoại | 8 | 4 | Đạt | Đạt |
| 8 | `b08-k3` | Trường của tôi | Đoạn văn | 7 | 4 | Đạt | Đạt |
| 8 | `b08-k4` | Quà của Đại Minh | Hội thoại | 8 | 4 | Đạt | Đạt |
| 9 | `b09-k1` | Bà hỏi chuyện học | Hội thoại | 8 | 4 | Đạt | Đạt |
| 9 | `b09-k2` | Em quên rồi à? | Hội thoại | 8 | 4 | Đạt | Đạt |
| 9 | `b09-k3` | Giờ học tiếng Trung | Đoạn văn | 7 | 4 | Đạt | Đạt |
| 9 | `b09-k4` | Học tiếng Việt | Hội thoại | 8 | 4 | Đạt | Đạt |
| 10 | `b10-k1` | Mẹ đến thăm phòng | Hội thoại | 9 | 4 | Đạt | Đạt |
| 10 | `b10-k2` | Ví của con đâu? | Hội thoại | 8 | 4 | Đạt | Đạt |
| 10 | `b10-k3` | Nhà của tôi | Đoạn văn | 7 | 4 | Đạt | Đạt |
| 10 | `b10-k4` | Gọi điện cho mẹ | Hội thoại | 8 | 4 | Đạt | Đạt |
| 11 | `b11-k1` | Hỏi đường trong trường | Hội thoại | 9 | 4 | Đạt | Đạt |
| 11 | `b11-k2` | Điện thoại đâu rồi? | Hội thoại | 8 | 4 | Đạt | Đạt |
| 11 | `b11-k3` | Trường của chúng tôi | Đoạn văn | 7 | 4 | Đạt | Đạt |
| 11 | `b11-k4` | Chọn bàn ở quán | Hội thoại | 9 | 4 | Đạt | Đạt |
| 12 | `b12-k1` | Cậu từ đâu đến? | Hội thoại | 8 | 4 | Đạt | Đạt |
| 12 | `b12-k2` | Ở nhà cô Vương | Hội thoại | 8 | 4 | Đạt | Đạt |
| 12 | `b12-k3` | Một ngày của Đại Minh | Đoạn văn | 7 | 4 | Đạt | Đạt |
| 12 | `b12-k4` | Chúng em về đây ạ | Hội thoại | 8 | 4 | Đạt | Đạt |
| 13 | `b13-k1` | Kế hoạch đi Bắc Kinh | Hội thoại | 9 | 5 | Đạt | Đạt |
| 13 | `b13-k2` | Trên đường ra sân bay | Đoạn văn | 7 | 4 | Đạt | Đạt |
| 13 | `b13-k3` | Trên máy bay | Hội thoại | 8 | 4 | Đạt | Đạt |
| 13 | `b13-k4` | Hỏi đường ở Bắc Kinh | Hội thoại | 9 | 4 | Đạt | Đạt |
| 14 | `b14-k1` | Mua hoa quả | Hội thoại | 9 | 4 | Đạt | Đạt |
| 14 | `b14-k2` | Tìm túi | Hội thoại | 8 | 4 | Đạt | Đạt |
| 14 | `b14-k3` | Quà cho mẹ | Đoạn văn | 7 | 4 | Đạt | Đạt |
| 14 | `b14-k4` | Thư viện ở đâu? | Hội thoại | 8 | 4 | Đạt | Đạt |
| 15 | `b15-k1` | Sở thích của cậu là gì? | Hội thoại | 9 | 4 | Đạt | Đạt |
| 15 | `b15-k2` | Chỉ đùa thôi! | Hội thoại | 9 | 4 | Đạt | Đạt |
| 15 | `b15-k3` | Ngày nghỉ | Đoạn văn | 7 | 4 | Đạt | Đạt |
| 16 | `b16-k1` | Bố ơi, mai bố mấy giờ dậy? | Hội thoại | 9 | 4 | Đạt | Đạt |
| 16 | `b16-k2` | Chuẩn bị buổi họp lớp | Hội thoại | 8 | 4 | Đạt | Đạt |
| 16 | `b16-k3` | Giúp mẹ | Đoạn văn | 7 | 4 | Đạt | Đạt |
| 16 | `b16-k4` | Dậy đi con! | Hội thoại | 8 | 4 | Đạt | Đạt |
| 17 | `b17-k1` | Mình muốn làm quen | Hội thoại | 9 | 4 | Đạt | Đạt |
| 17 | `b17-k2` | Đi khám bệnh | Hội thoại | 7 | 4 | Đạt | Đạt |
| 17 | `b17-k3` | Gặp lại bạn cũ | Đoạn văn | 7 | 4 | Đạt | Đạt |
| 18 | `b18-k1` | Nhà mới của anh trai | Hội thoại | 9 | 4 | Đạt | Đạt |
| 18 | `b18-k2` | Máy tính hỏng rồi | Hội thoại | 8 | 4 | Đạt | Đạt |
| 18 | `b18-k3` | Ai bận hơn? | Hội thoại | 7 | 4 | Đạt | Đạt |
| 18 | `b18-k4` | Đại Minh và gia đình | Đoạn văn | 7 | 4 | Đạt | Đạt |
| 19 | `b19-k1` | Mình bị ốm rồi | Hội thoại | 8 | 4 | Đạt | Đạt |
| 19 | `b19-k2` | Đừng giận nữa | Hội thoại | 8 | 4 | Đạt | Đạt |
| 19 | `b19-k3` | Ngày mưa | Đoạn văn | 7 | 4 | Đạt | Đạt |
| 19 | `b19-k4` | Lên núi chơi | Hội thoại | 7 | 4 | Đạt | Đạt |
| 20 | `b20-k1` | Cậu đang làm gì thế? | Hội thoại | 7 | 4 | Đạt | Đạt |
| 20 | `b20-k2` | Quán quen | Hội thoại | 7 | 4 | Đạt | Đạt |
| 20 | `b20-k3` | Anh trai của Đại Minh | Đoạn văn | 7 | 4 | Đạt | Đạt |
| 21 | `b21-k1` | Món nào ngon nhất? | Hội thoại | 8 | 4 | Đạt | Đạt |
| 21 | `b21-k2` | Đi Bắc Kinh tháng nào đẹp nhất? | Hội thoại | 7 | 4 | Đạt | Đạt |
| 21 | `b21-k3` | Lớp của chúng tôi | Đoạn văn | 7 | 4 | Đạt | Đạt |
| 22 | `b22-k1` | Trà hay nước? | Hội thoại | 6 | 3 | Đạt | Đạt |
| 22 | `b22-k2` | Cùng đi xem phim | Hội thoại | 6 | 3 | Đạt | Đạt |
| 22 | `b22-k3` | Nghỉ hè cậu đi đâu? | Hội thoại | 8 | 4 | Đạt | Đạt |
| 22 | `b22-k4` | Nửa năm ở Trung Quốc | Đoạn văn | 7 | 4 | Đạt | Đạt |
