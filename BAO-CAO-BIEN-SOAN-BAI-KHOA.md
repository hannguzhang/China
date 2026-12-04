# Báo cáo biên soạn lại bài khóa Hán Ngữ 3.0 (HSK 3.0 cấp 1, 22 bài)

Ngày làm: 03/12/2026. Chưa commit, chưa push, chưa deploy (chờ lệnh "Đưa lên GitHub"). Phần câu hỏi đã được làm lại: xem `BAO-CAO-CAU-HOI-RIENG.md` (85 bộ câu hỏi riêng, 334 câu).

## 1. Tóm tắt

| Mục | Trước | Sau |
|---|---|---|
| Số bài viết lại hoàn toàn | — | **22/22** (không bài nào chỉ sửa nhẹ) |
| Bài khóa | 81 (58 hội thoại + 23 đoạn văn) | **85** (65 hội thoại + 20 đoạn văn) |
| Câu hỏi | 87 | **106**, viết mới toàn bộ, câu nào cũng có giải thích |
| Độ dài hội thoại | 4–8 lượt | 6–11 lượt (đa số 7–9) |
| Độ dài đoạn văn | 4–5 câu | 6–7 câu |
| Nhân vật xuyên suốt | không có (0 dòng có tên) | 小文, 大明, 王老师 và gia đình 大明 |
| Từ ngoài 506 từ | — | 6 từ, đều đã khai trong `js/data-mo-rong.js` (xem mục 4) |

Mọi script kiểm tra đều đạt (xem mục 6). Kiểm tra trên giao diện ở 127.0.0.1:8768 cho cả 22 bài: bài khóa hiển thị đủ, câu hỏi chấm đúng, phần giải thích hiện đúng. Sau khi kiểm tra đã chạy `App.save=()=>{};localStorage.clear()`.

## 2. Cốt truyện và nhân vật

- **小文 Tiểu Văn**: nữ sinh viên Việt Nam, 19 tuổi, sang Trung Quốc từ tháng 7, sinh nhật 10/12. Bố là giáo viên, mẹ là bác sĩ. Anh trai 25 tuổi có một con gái 2 tuổi.
- **大明 Đại Minh**: bạn cùng lớp người Trung Quốc, 21 tuổi, sinh nhật 5/1. Bố là bác sĩ ở bệnh viện cạnh hiệu sách, mẹ là công nhân. Anh trai là công nhân, hơn Đại Minh 10 tuổi, có 3 con. Em gái 8 tuổi đang học tiểu học. Ông bà sống ở tầng dưới.
- **王老师 cô Vương**: cô giáo của lớp, có chồng và con.
- **Mạch truyện**: lần đầu gặp nhau (bài 1–2) → gia đình (3–4) → giờ giấc, ngày tháng, sinh nhật (5–6) → ăn uống, trường lớp (7–9) → nhà ở, phương hướng (10–11) → đi Bắc Kinh (12–13) → mua sắm, sở thích, một ngày bận rộn (14–16) → làm quen, ốm đau, so sánh (17–19) → thói quen, cái nhất (20–21) → nghỉ hè: Đại Minh cùng Tiểu Văn về Việt Nam (22).
- Các chi tiết được giữ khớp giữa các bài: tuổi, nghề nghiệp, nơi ở của ông bà, ngày trong tuần (9/10/2024 là thứ Tư, 31/12 là thứ Ba).

## 3. Rà soát từng bài (vòng 1) và kết quả (vòng 2)

"Vốn từ" là số từ đã học tính đến hết bài đó. Ngữ pháp lấy từ `A.gram.forUnit(n)`.

| Bài | Từ mới (vốn từ) | Ngữ pháp | Chủ đề cũ | Vấn đề của bản cũ | Chủ đề mới |
|---|---|---|---|---|---|
| 1 | 30 (30) | 吗 / 呢 / 很 | Chào hỏi, mời vào, của ai, xin lỗi | Hội thoại 4 lượt, nhân vật vô danh, không bối cảnh, đoạn văn 4 câu rời rạc | Tiểu Văn mới đến, gặp Đại Minh; đến chơi nhà Đại Minh |
| 2 | 34 (64) | 是, 的, 了, 几 / 多少 | Ở đâu có cái này, mấy tuổi, một nửa | Câu ngắn kiểu bài tập, không có mạch | Mua đồ, hỏi tuổi em gái Đại Minh, xếp hàng, chia táo |
| 3 | 31 (95) | 不 / 没有, 在, 有, 太…了 | Người nhà, bé bị lạc | Chỉ 3 bài khóa, câu hỏi ít | Gia đình Đại Minh, bé lạc mẹ, gia đình Tiểu Văn, bà nội hỏi chuyện |
| 4 | 29 (124) | 们, 这 / 那, 谁 / 什么 / 哪儿 / 怎么 | Ai đến, nghề của bố, bạn trên mạng | Nhân vật đổi liên tục | Buổi học đầu tiên với cô Vương, nghề của bố mẹ, ở bệnh viện, bạn trên mạng |
| 5 | 22 (146) | Câu hỏi chính phản, 二 / 两, 半, 吧 | Cô giáo khi nào đến, bạn chưa đến | 3 câu hỏi, hội thoại 6 lượt | Mấy giờ rồi, bạn đến muộn, hẹn gặp, lời nhắn |
| 6 | 21 (167) | 先 / 马上 / 有时, ngày tháng, 没有 + V | Hôm nay ngày mấy, năm mới | Ngày tháng không khớp nhau | Sinh nhật Tiểu Văn (10/12), sang đây khi nào, ngày cuối năm |
| 7 | 28 (195) | 在…呢, câu liên động, 了, 想 / 要 | Quán ăn, mua cốc, ba bữa | Đoạn văn 4 câu kiểu liệt kê | Gọi món, đói rồi, mua cốc tặng bạn, ba bữa trong ngày |
| 8 | 29 (224) | Trật tự từ | Ngày mai thi, trường đại học | Hai đoạn văn 4 câu | Nghe viết, em gái đi học, trường của tôi, quà sinh nhật em gái |
| 9 | 23 (247) | 会 / 能 | Biết nói tiếng Hán không | Hội thoại 6 lượt | Bà hỏi chuyện học, quên chữ, giờ học tiếng Trung, Đại Minh học tiếng Việt |
| 10 | 31 (278) | Lượng từ | Sống ở đâu, ví đâu | Ít tình huống | Mẹ đến thăm phòng, tìm ví, nhà tôi, gọi điện cho mẹ |
| 11 | 30 (308) | Phương vị, 一边 | Nhà vệ sinh, điện thoại, trường | Hội thoại 5–6 lượt | Hỏi đường trong trường, tìm điện thoại, trường của chúng tôi, chọn bàn ở quán |
| 12 | 23 (331) | 从…到, 和 / 跟, 过 | Từ đâu đến, mời vào | Ít câu, thiếu kết | Cậu từ đâu đến, ở nhà cô Vương, một ngày của Đại Minh, chào ra về |
| 13 | 30 (361) | Định ngữ | Đi Bắc Kinh, mua vé, quốc tịch | 5 bài khóa rời nhau | Chuyến đi Bắc Kinh: lên kế hoạch → ra sân bay → trên máy bay → hỏi đường |
| 14 | 21 (382) | 是 chỉ đặc điểm | Hoa quả, tìm túi, quà | Câu hỏi thiếu căn cứ rõ | Mua hoa quả, tìm túi, quà cho mẹ, thư viện ở đâu |
| 15 | 21 (403) | — | Sở thích, đùa, ngày nghỉ | Ngắn | Sở thích, chỉ đùa thôi, ngày nghỉ |
| 16 | 22 (425) | (可以 là từ mở rộng, không dùng) | Một ngày làm việc | Ít mạch | Bố mấy giờ dậy, họp lớp, giúp mẹ, dậy đi con |
| 17 | 16 (441) | — | Quen cô ấy không, khám bệnh | Ít câu hỏi | Muốn làm quen, đi khám ở bệnh viện của bố Đại Minh, gặp lại bạn cũ |
| 18 | 26 (467) | 比, 多 + tính từ, 没有 (so sánh) | Nhà mới, máy tính, bận | Đoạn văn 4 câu | Nhà mới của anh trai, mua máy tính, ai bận hơn, gia đình Đại Minh |
| 19 | 15 (482) | 请 / 别, 地, câu không chủ ngữ | Ốm, giận, mưa, núi | Đoạn văn 4 câu | Tiểu Văn ốm, Đại Minh giận em gái, ngày mưa, lên núi |
| 20 | 8 (490) | 也 / 还, 常 / 再 | Tìm điện thoại, quán quen | 3 câu hỏi | Đang tìm điện thoại, quán quen, anh trai Đại Minh |
| 21 | 8 (498) | 有的, 别的, 非常 / 真 / 最 | Món ngon nhất, lớp chúng tôi | 3 câu hỏi | Món ngon nhất, Bắc Kinh tháng nào đẹp nhất, lớp của chúng tôi (viết được hơn 500 chữ) |
| 22 | 8 (506) | 都 / 一起 / 一块儿, 还是 | Trà hay nước, xem phim, thư viện | Không có kết thúc | Trà hay nước (ở nhà bà), cùng xem phim, nghỉ hè đi đâu, nửa năm ở Trung Quốc: kết truyện |

Điểm chung của bản cũ: không có nhân vật xuyên suốt, hội thoại thường chỉ 4–6 lượt, đoạn văn 4–5 câu và không có kết, mỗi câu hỏi chỉ có lời giải thích chung "Câu chứa thông tin không nói như vậy".

## 4. Từ mở rộng (ngoài 506 từ)

Chỉ dùng 6 từ, đều **đã có sẵn** trong `EXT_WORDS` của `js/data-mo-rong.js`. Khi bấm, các từ này hiện gạch chấm, có pinyin và nghĩa; chúng không nằm trong `ALLWORDS` nên không vào SRS. Không thêm từ mở rộng mới.

| Từ | Pinyin | Nghĩa | Số lần dùng | Lý do |
|---|---|---|---|---|
| 大明 | Dàmíng | Đại Minh (tên) | 89 | nhân vật chính |
| 小文 | Xiǎo Wén | Tiểu Văn (tên) | 76 | nhân vật chính |
| 王 | Wáng | họ Vương (王老师) | 40 | cô giáo |
| 越南 | Yuènán | Việt Nam | 22 | quê Tiểu Văn |
| 苹果 | píngguǒ | quả táo | 3 | bài 2 chưa có danh từ chỉ đồ vật |
| 公园 | gōngyuán | công viên | 2 | bài 13, địa điểm |

## 5. Thay đổi về mã

- **Dữ liệu** (`js/data-khoa.js`): giữ nguyên lược đồ cũ và thêm một trường **tùy chọn** `x` cho mỗi câu hỏi: `{y: vì sao đúng, n: [vì sao lựa chọn 2 sai, vì sao lựa chọn 3 sai], g: từ vựng, ngữ pháp liên quan}`.
- **Code đọc dữ liệu** được cập nhật theo:
  - `js/khoa.js`: truyền `x` và ghi lại vị trí gốc `i` của lựa chọn trước khi xáo.
  - `js/lesson-practice.js` (Nghe và hiểu): như trên.
  - `js/explain.js`: `E.read` nhận thêm tham số thứ 6 `x` (tùy chọn) và hiện các dòng "Vì sao đúng", "Vì sao sai" / "Bạn chọn" (đúng lý do của lựa chọn đã bấm), "Từ vựng, ngữ pháp". Chữ Hán trong lời giải thích bấm được, chữ Việt giữ nguyên dấu cách. Các chỗ gọi cũ như `js/doc.js` không truyền `x` thì hiển thị như trước.
  - Dùng lại các lớp có sẵn (`.xrow`), không đổi thiết kế.
- **index.html**: tăng đồng loạt 39 thẻ `?v=` từ 20261213b lên **20261214b**.
- **Script kiểm tra** (`tools/kiem-tra-bai-khoa.py`):
  - Từ nay chấp nhận thêm các từ có trong `EXT_WORDS`. Đây là danh sách có kiểm soát, đã được `kiem-tra-tu-mo-rong.py` kiểm (đủ pinyin, nghĩa, không trùng 506 từ). Mọi từ khác ngoài 506 từ vẫn báo lỗi.
  - Cuối báo cáo, script in số lần dùng từng từ mở rộng.
  - Kiểm tra mới, chặt hơn: câu hỏi nào thiếu `x` (đủ y, hai ý n, g) sẽ báo lỗi.
  - Docstring giải thích rõ quy tắc. Không nới quy tắc nào khác.
- **Không đổi**: `js/data-hsk1.js`, SRS, Firebase, khóa localStorage `hanngu30-hsk-v2`, lưu tiến độ, logic hoàn thành bài, XP, thống kê, âm thanh, thiết kế giao diện.

## 6. Kết quả kiểm tra

| Kiểm tra | Kết quả |
|---|---|
| `python3 tools/kiem-tra-bai-khoa.py` | OK: 22 bài, 85 bài khóa, 106 câu hỏi. Từ đã học hoặc từ mở rộng đã khai; mọi từ mới của bài có trong bài khóa của bài; pinyin đủ âm tiết; 3 lựa chọn khác nhau; `e` trỏ đúng dòng; đủ giải thích |
| `python3 tools/kiem-tra-tu-mo-rong.py` | OK (lúc đầu báo một lỗi ở tiêu đề "我们坐哪边", đã đổi thành "我们坐哪儿") |
| `python3 tools/kiem-tra-cau-mau.py` | OK |
| `python3 tools/kiem-tra-ghi-am.py` | OK (không liên quan đến thay đổi) |
| `osascript -l JavaScript tools/kiem-tra-tien-do.js` | 75/75 đạt |
| `tools/kiem-tra-trinh-duyet.js` trên 8768 | Phần 1: 28/28 đạt, phần 2: 2/2 đạt |
| Kiểm tra giao diện 22 bài (script trên trang thật) | Mở từng bài khóa của 22 bài: không lỗi JS, có tiêu đề. Làm hết 106 câu hỏi (câu chẵn chọn đúng, câu lẻ chọn sai): lời giải thích nào cũng có "Vì sao đúng" và "Từ vựng, ngữ pháp", và đúng lý do riêng của lựa chọn sai. Từ mở rộng có gạch chấm. Console không có lỗi |
| Luyện tập "Nghe và hiểu" (bài 5) | Giải thích hiện đủ ba dòng, đúng lý do sai riêng |

**Pinyin**:
- Pinyin được sinh tự động từ pinyin của danh sách 506 từ, theo đúng ngữ cảnh. 一 và 不 viết theo biến điệu, khớp với cách viết của dữ liệu cũ: 一个 yí ge, 一边 yìbiān, 一点 (1 giờ) yī diǎn, 第一 dì yī, 不是 bú shì, 好不好 hǎo bu hǎo.
- Thanh nhẹ: 个 ge, 过 guo sau động từ, 上 / 里 sau danh từ chỉ nơi chốn (shang / li), 看看 kàn kan.
- Tên riêng viết liền, có dấu nháy trước âm tiết bắt đầu bằng a, o, e (nǚ'ér).

**Ngữ pháp**: mỗi bài dùng điểm ngữ pháp của chính bài đó (mục 3), không dùng điểm của bài sau. Đã soát từng câu để tiếng Trung tự nhiên, tiếng Việt tự nhiên (xưng hô theo vai: cô – em, bà – cháu, bố – con, bạn bè: mình – cậu).

**Câu hỏi**: 106 câu, mỗi câu 3 lựa chọn, đúng một đáp án có căn cứ ở dòng `e`. Phương án sai lấy từ chi tiết có thật trong bài nhưng sai vị trí, hoặc từ chi tiết bài không nhắc đến; lời giải thích nói rõ từng trường hợp.

## 7. Chấm điểm (thang 100)

Thang điểm: nội dung 20, tiếng Trung 25, đúng cấp độ 15, pinyin 10, bản dịch 10, sư phạm 10, câu hỏi 10.

| Bài | ND | TT | CĐ | PY | Dịch | SP | CH | Tổng |
|---|---|---|---|---|---|---|---|---|
| 1 | 17 | 23 | 15 | 10 | 9 | 9 | 9 | **92** |
| 2 | 16 | 22 | 15 | 10 | 9 | 9 | 9 | **90** |
| 3 | 18 | 23 | 15 | 10 | 9 | 9 | 9 | **93** |
| 4 | 18 | 23 | 15 | 10 | 9 | 9 | 10 | **94** |
| 5 | 18 | 23 | 15 | 10 | 9 | 9 | 9 | **93** |
| 6 | 18 | 23 | 15 | 10 | 9 | 9 | 9 | **93** |
| 7 | 18 | 23 | 15 | 10 | 9 | 9 | 9 | **93** |
| 8 | 18 | 23 | 15 | 10 | 9 | 9 | 9 | **93** |
| 9 | 18 | 23 | 15 | 10 | 9 | 9 | 9 | **93** |
| 10 | 18 | 23 | 15 | 10 | 9 | 9 | 10 | **94** |
| 11 | 18 | 23 | 15 | 10 | 9 | 9 | 9 | **93** |
| 12 | 18 | 23 | 15 | 10 | 9 | 9 | 9 | **93** |
| 13 | 19 | 23 | 15 | 10 | 9 | 9 | 9 | **94** |
| 14 | 18 | 23 | 15 | 10 | 9 | 9 | 9 | **93** |
| 15 | 18 | 23 | 15 | 10 | 9 | 9 | 9 | **93** |
| 16 | 18 | 23 | 15 | 10 | 9 | 9 | 9 | **93** |
| 17 | 18 | 22 | 15 | 10 | 9 | 9 | 9 | **92** |
| 18 | 18 | 23 | 15 | 10 | 9 | 9 | 10 | **94** |
| 19 | 18 | 23 | 15 | 10 | 9 | 9 | 9 | **93** |
| 20 | 18 | 23 | 15 | 10 | 9 | 9 | 9 | **93** |
| 21 | 18 | 23 | 15 | 10 | 9 | 9 | 9 | **93** |
| 22 | 19 | 23 | 15 | 10 | 9 | 9 | 10 | **95** |

Không còn lỗi ngữ pháp nghiêm trọng, dịch sai hay đáp án sai đã biết. Điểm do người soạn tự chấm, nên có thêm một người đọc lại.

## 8. Vấn đề còn lại

1. **Bài 1–2 vốn từ rất ít.** Bài 1 chỉ có 是 làm động từ; bài 2 chưa có danh từ chỉ đồ vật, chưa có 家 / 人. Vì vậy:
   - bài 2 dùng 你们有几口？ / 我们有五口 (thiếu 家, 人 nên hơi cụt);
   - bài 2 dùng từ mở rộng 苹果.
2. **Biến điệu thanh 3** (nǐ hǎo → ní hǎo) không ghi, theo quy ước chung của từ điển và của dữ liệu cũ.
3. **知道** ghi zhīdào (theo danh sách 506 từ); khẩu ngữ hay đọc zhīdao.
4. Một số câu đơn giản hơn tiếng Trung đời thường vì phải giữ trong vốn từ: ví dụ 我身上没有钱 thay cho 我没带钱, vì 带 không có trong 506 từ.
5. Âm thanh bài khóa vẫn dùng giọng trình duyệt như trước. Bài mới chưa có file ghi âm riêng.
6. Nên có một người bản ngữ đọc lại toàn bộ trước khi đưa lên.

## 9. Các file đã đổi

- `js/data-khoa.js`: viết lại toàn bộ.
- `js/khoa.js`, `js/explain.js`, `js/lesson-practice.js`: hiện giải thích `x`.
- `index.html`: `?v=20261214b`.
- `tools/kiem-tra-bai-khoa.py`: danh sách từ mở rộng có kiểm soát, kiểm tra bắt buộc có giải thích.
- `BAO-CAO-BIEN-SOAN-BAI-KHOA.md`: báo cáo này.

Nguồn soạn (`src/01.txt`–`src/22.txt`) và công cụ sinh pinyin (`build.py`) không thuộc repo; bản sao nằm ở `~/Library/Application Support/Claude/side-session-notes/local_4d6e150e-8cac-43b4-99b4-e439d464338a/bai-khoa-nguon/`. Nếu muốn giữ lại để sửa về sau thì cần chép vào repo (ví dụ `tools/bai-khoa/`).
