# Hán Ngữ 3.0 Luyện Tập

Web tự học tiếng Trung cho người mới bắt đầu, sáu cấp **HSK 1** đến **HSK 6** theo đề cương thi HSK mới 《中文水平考试 HSK 考试大纲》 (中外语言交流合作中心, phát hành 11/2025, áp dụng 07/2026). Thẻ HSK 1 gốc soạn từ danh sách cấp 1 của tiêu chuẩn GF0025-2021. GF0025-2021 là bộ tham chiếu khác, không thay cho đề cương thi.

**Mở web:** https://hannguzhang.github.io/China/

## Số liệu (đếm lại 16/12/2026, HSK 4, 5, 6 đếm 25/12/2026, bằng script từ file dữ liệu, không nhập tay)

Từ vựng HSK 1 chia thành ba nhóm loại trừ nhau, gắn ở `js/curriculum.js` từ `js/data-cap30.js`. Bảng từng thẻ: `../docs/HSK1-300-TU-DOI-CHIEU.csv`, tạo bằng `tools/tao-doi-chieu-300.py`.

| HSK 1 | Số | Ghi chú |
|---|---:|---|
| Từ thi HSK 1 (`w.thi`) | 300 | Đủ 300 mục HSK 1 của đề cương (STT 1–300), mỗi mục một thẻ; 3 thẻ viết khác đề cương: 玩儿 → 玩, 没事儿 → 没事, 一下儿 → 一下 |
| Từ bổ trợ ngữ pháp (`w.boTro`) | 3 | 子, 没, 杯: không có mục từ riêng trong đề cương, vẫn là thẻ học, **không tính vào 300 từ thi**. Đã đối chiếu lại PDF đề cương ngày 09/12/2026: 没, 杯 có ở ngữ pháp HSK 1; hậu tố —子 ở ngữ pháp HSK 3, nhưng người duyệt quyết định giữ 子 ở nhóm bổ trợ |
| Từ mở rộng (`w.moRong`) | 237 | Thẻ GF0025-2021 ngoài HSK 1 của đề cương: 178 thẻ đề cương xếp HSK 2–5, 59 thẻ không có mục riêng |
| **Tổng thẻ học HSK 1** | **540** | 506 thẻ GF0025-2021 + 34 thẻ thêm ngày 04/12/2026 |

| Nội dung | HSK 1 | HSK 2 | HSK 3 | HSK 4 | HSK 5 | HSK 6 |
|---|---:|---:|---:|---:|---:|---:|
| Bài học | 22 (bài 1–22) | 10 (bài 23–32) | 18 (bài 33–50, hiển thị Bài 1–18) | 40 (bài 51–90, hiển thị Bài 1–40) | 60 (bài 91–150, hiển thị Bài 1–60) | 69 (bài 151–219, hiển thị Bài 1–69) |
| Thẻ từ vựng **mới** của cấp | 540 | 104 | 448 | 968 | 1575 | 1773 |
| Mục từ thi của đề cương ở cấp này | 300 (300 thẻ) | 200 | 500 | 1000 | 1600 | 1800 |
| … mục có thẻ mới ở chính cấp này | 300 | 104 | 416 | 968 thẻ mới | 1575 thẻ mới | 1773 thẻ mới |
| … mục kế thừa thẻ của cấp trước (ôn lại) | — | 96 (thẻ HSK 1 có sẵn) | 84 (80 thẻ HSK 1 + 4 thẻ HSK 2) | phần còn lại: có thẻ cũ, hoặc thêm nghĩa vào 8 thẻ cũ | phần còn lại: có thẻ cũ, hoặc thêm nghĩa vào thẻ cũ | phần còn lại: có thẻ cũ, hoặc thêm nghĩa vào thẻ cũ |
| Thẻ ngoài từ thi của cấp | 3 bổ trợ + 237 mở rộng | 0 | 32 (29 theo giáo trình 新HSK教程3 + 3 theo đề cương ngữ pháp) | 0 | 0 | 0 |
| Câu mẫu | 511 | 110 | 452 | 962 | 1571 | 1772 |
| Bài khóa | 98 | 30 | 54 | 80 | 120 | 138 |
| Câu hỏi bài khóa | 365 | 90 | 162 | 240 | 360 | 414 |
| Thẻ ngữ pháp | 56 (53 theo đề cương + 3 mở rộng theo giáo trình) | 35 (33 theo đề cương + 2 mở rộng theo giáo trình) | 82 (phủ 91/91 dòng ngữ pháp HSK 3 của đề cương) | 121 (156 mục đề cương, 80/80 điểm Hương Phạm) | 99 (127 mục tách từ tài liệu cô Trần Mỹ Hạnh) | 73 (81 mục, cùng nguồn) |
| Đọc hiểu | 15 đoạn, 51 câu hỏi | 20 bài, 120 câu hỏi (6 câu/bài, có dòng làm bằng chứng) | 20 bài, 120 câu hỏi | 20 bài, 120 câu hỏi | 20 bài, 120 câu hỏi | 20 bài, 120 câu hỏi |
| Hội thoại | 10 tình huống | 15 hội thoại, 105 bài luyện (7 bài/hội thoại), đóng vai theo từng nhân vật | 15 hội thoại, 105 bài luyện | 15 hội thoại, 105 bài luyện | 15 hội thoại, 105 bài luyện | 15 hội thoại, 105 bài luyện |
| Shadowing | dùng chung bộ câu HSK 1 | 20 bộ câu lấy từ hội thoại và bài đọc HSK 2 | 20 bộ câu lấy từ hội thoại và bài đọc HSK 3 | 20 bộ câu lấy từ hội thoại và bài đọc HSK 4 | 20 bộ câu lấy từ hội thoại và bài đọc HSK 5 | 20 bộ câu lấy từ hội thoại và bài đọc HSK 6 |
| Nghe cấp 4 (dạng câu đề thi) | 208 câu (bài 1–3: 6 câu, bài 4–22: 10 câu) | 100 câu (bài 23–32), đọc câu hỏi thành tiếng | 180 câu (bài 33–50) | 240 câu (bài 51–90), 4 đáp án | 240 câu (bài 91–150), 4 đáp án | 276 câu (bài 151–219), 4 đáp án |
| Kiểm tra tổng hợp | đề 40 câu (nghe 20, đọc 20) | đề mô phỏng 60 câu (nghe 25, đọc 25, viết 10) | đề mô phỏng 70 câu (nghe 30, đọc 30, viết 10; thang 65 điểm, mốc 39 do web đặt) | đề mô phỏng 70 câu (nghe 32, đọc 32, viết 6; máy chấm 64 câu, mốc 39 do web đặt) | đề mô phỏng 72 câu (nghe 35, đọc 35, viết 2; máy chấm 70 câu, mốc 42 do web đặt) | đề mô phỏng 82 câu (nghe 40, đọc 40, viết 2; máy chấm 80 câu, mốc 48 do web đặt) |
| Bài tập tổng hợp | — | — | — | 15 bộ, 180 câu có giải thích, theo tài liệu cô Trần Mỹ Hạnh | 17 bộ, 200 câu, cùng nguồn | 18 bộ, 220 câu, cùng nguồn |

**Cách đếm, không cộng trùng giữa các cấp:**
- Mỗi thẻ thuộc đúng một cấp (cấp nó được dạy lần đầu). Tổng thẻ học của cả chương trình là **5.408 thẻ** (540 + 104 + 448 + 968 + 1575 + 1773); `tools/kiem-tra-cau-mau.py` đếm độc lập ra cùng số này. Thẻ "ôn lại" ở HSK 2, HSK 3 là thẻ cũ được nhắc lại, không tạo thẻ mới và không tính lần hai.
- Mục từ thi của đề cương tính theo cấp của đề cương: HSK 1 có 300 mục, HSK 2 có 200 mục, HSK 3 có 500 mục, cộng lại 1.000 mục thi cấp 1–3, mỗi mục chỉ thuộc một cấp. Cả 1.000 mục đều có thẻ trên web (thẻ mới ở cấp đó hoặc thẻ của cấp trước). Ở HSK 3, 7 mục được phủ bằng cách thêm nghĩa vào thẻ cũ (长 只 还 会 得 地 过去).
- Không có con số "tổng từ" nào khác. Riêng HSK 1–3: 1.092 là số thẻ, 1.000 là số mục thi; hai số này không trừ cho nhau được, vì một mặt có thẻ không ứng với mục thi cấp 1–3 nào (3 thẻ bổ trợ, phần thẻ mở rộng HSK 1 thuộc cấp 4–6 hoặc không có mục riêng, 32 thẻ ngoài từ thi HSK 3), mặt khác có mục thi dùng chung thẻ của cấp trước hoặc được phủ bằng nghĩa thêm vào thẻ cũ.

**HSK 3** (phát hành 14/12/2026, phương án A: đề cương thi + giáo trình 新HSK教程3). **Toàn bộ nội dung tiếng Trung HSK 3 do web soạn, chưa có người bản ngữ duyệt.** Đã qua kiểm định nội dung bằng đọc và bằng máy (14/12 và 16/12/2026, xem `../docs/BAO-CAO-FINAL-POLISH-HSK3.md`); đây không phải duyệt bản ngữ. Chưa thử trên iPhone thật. Báo cáo: `../docs/BAO-CAO-HSK3-*.md` (tổng kết kiểm thử ở `BAO-CAO-HSK3-BUOC-8.md`).

**HSK 4** (25/12/2026). 1000 từ, nghĩa, từ loại và 180 câu bài tập theo tài liệu của cô Trần Mỹ Hạnh (meidaychinese.com); bài chia theo chủ đề. **Câu mẫu, bài khóa, bài nghe, đề thi, hội thoại, bài đọc do web soạn, chưa có người bản ngữ duyệt.** Ghi âm từ HSK 4 chưa có người nghe duyệt, chưa thử trên iPhone thật. Báo cáo: `../docs/BAO-CAO-HSK4-*.md` (tổng kết kiểm thử ở `BAO-CAO-HSK4-BUOC-8.md`).

**HSK 5 và HSK 6** (25/12/2026). Danh sách từ, nghĩa, từ loại, phần lớn điểm ngữ pháp và 200 + 220 câu bài tập theo tài liệu của cô Trần Mỹ Hạnh (meidaychinese.com); bài chia theo chủ đề. **Câu mẫu, bài khóa, bài nghe, đề thi, hội thoại, bài đọc do web soạn, chưa có người bản ngữ duyệt.** Ghi âm từ chưa có người nghe duyệt, chưa thử trên iPhone thật. Báo cáo: `../docs/BAO-CAO-HSK5-*.md`, `../docs/BAO-CAO-HSK6-*.md`.

Nguồn số liệu: `tools/kiem-tra-cap30.py`, `kiem-tra-cau-mau.py`, `kiem-tra-bai-khoa.py`, `kiem-tra-ngu-phap.py`, `kiem-tra-luyen-hsk2.py`, `kiem-tra-nghe-cap4.py` và đếm trực tiếp `js/data-read.js`, `js/data-extra.js`. Trên giao diện, mọi con số từ thi / bổ trợ / mở rộng lấy từ cùng một chỗ (`App.CURRICULUM.stats()`, `App.isThi`, `App.unitCap`).

**Mức hoàn thiện:**
- **Có trong mã nguồn và đã kiểm thử tự động:** mọi số liệu ở trên; phân loại 300 / 3 / 237; luồng học theo bài, SRS, đồng bộ (mô phỏng, cả sáu cấp); đổi cấp HSK 1 ↔ 2 ↔ 3; đề luyện HSK 1, HSK 2 và HSK 3.
- **Đã kiểm thử với Firebase thật:** đồng bộ hai máy HSK 1 + HSK 2 (bước 7, 08/12/2026). Đồng bộ có HSK 3 mới kiểm bằng mô phỏng (`tools/kiem-tra-dong-bo-hsk3.js`), chưa thử hai máy thật.
- **3 module luyện HSK 2** (Hội thoại, Đọc hiểu, Shadowing; `js/luyen-hsk2.js`): deploy commit `00bc610` (?v=20261224c). Kiểm định 09/12/2026 (`../docs/BAO-CAO-QA-3-MODULE-HSK2.md`): kiểm dữ liệu tự động, làm hết mọi bài trên trình duyệt, 5 khổ màn hình **giả lập** (375×667, 375×812, 390×844, 430×932, 1280×800). **Chưa thử trên iPhone thật**: âm thanh, micro, ghi âm trên Safari iOS còn chờ người dùng thử theo danh sách trong báo cáo.
- **Đã deploy lên GitHub Pages:** bản phát hành HSK 2 (commit `7a12b9d`, 08/12/2026). Bản sửa phân loại 300 từ thi / 3 bổ trợ / 237 mở rộng (`../docs/BAO-CAO-FIX-HSK1-300-TU.md`) deploy ngày 08/12/2026. Bản gần nhất trước đợt QA 10/12: commit `dbce8ba` (nghe cấp 4 HSK 2). Lịch sử thay đổi: mục **Lịch sử** cuối file.
- **QA ngày 10/12/2026** (`../docs/BAO-CAO-FINAL-QA-HAN-NGU-3.0-20261210.md`): rà lại 15 hội thoại, 20 bài đọc, 20 bộ shadowing, kiểm pinyin bằng máy (thanh điệu từng từ, biến điệu 一/不, chữ đa âm), kiểm kê ghi âm, sửa Shadowing (âm chồng khi ghi âm, dừng bản ghi, micro bị từ chối). Chỉ kiểm thử **giả lập**, chưa thử iPhone thật.
- **Còn hạn chế:**
  - Nội dung tiếng Trung chưa có giáo viên bản ngữ duyệt; 呢4 và 的2 trong ngữ pháp HSK 2 chờ duyệt.
  - 586 file ghi âm (579 ghi âm cả từ + 7 ghi âm âm tiết dùng cho từ) chưa có người nghe duyệt thanh điệu, cách đọc chữ đa âm và chất lượng. Kiểm bằng máy ngày 10/12/2026: không file nào thiếu, hỏng hay sai tên. Danh sách ưu tiên: `audio/tu/CAN-NGHE.md`. 58 từ chưa có ghi âm dùng giọng máy.
  - Nhiều từ HSK 2 chưa có hình vẽ. 15 hội thoại, 20 bài đọc, 20 bộ shadowing HSK 2 do web soạn, chưa có giáo viên bản ngữ duyệt (danh sách câu cần duyệt ở báo cáo QA).
  - Luyện nói chỉ đo độ khớp nhận diện và thanh điệu, không chấm phát âm đầy đủ. Ở Hội thoại và Shadowing HSK 2, con số % là **độ khớp văn bản** giữa câu trình duyệt nhận diện (Speech Recognition) và câu mẫu, không phải điểm phát âm; Shadowing chủ yếu là ghi âm để tự nghe lại và so với mẫu. Speech Recognition cần Chrome/Edge hoặc Safari và mạng; trình duyệt không hỗ trợ thì vẫn ghi âm tự nghe được.

## Chuyên mục

| Mục | Nội dung |
|---|---|
| Trang chủ | Bảng điều khiển học tập: chọn điểm bắt đầu (chưa biết gì / đã biết pinyin), nút “Bắt đầu bài học tiếp theo”, việc cần làm hôm nay, tổng quan tiến độ, lộ trình 7 chặng nối các mô-đun sẵn có, điểm cần cải thiện (từ hay quên, thanh điệu, cặp âm, câu nghe sai, bài sai nhiều) |
| Học theo bài | 22 bài, mỗi bài là một hành trình: học từng từ (nghe, ví dụ, ghi âm, kiểm tra thanh điệu) → bài khóa và kiểm tra ngắn → ngữ pháp từng điểm → luyện tập tùy chọn (6 trò chơi, nghe 4 cấp, nói, kiểm tra cuối bài) → tổng kết. Lưu vị trí đang dở, bắt buộc: từ vựng, bài khóa, ngữ pháp (bỏ qua được) |
| Học tự do | HSK 1: 540 thẻ chia 22 bài (hư từ cơ bản ở bài 1–3, động từ và từ chức năng hay dùng như 去 来 想 喜欢 会 能 được dạy sớm ở bài 4–12), 511 câu mẫu chỉ dùng từ đã học, từ nào cũng có câu ví dụ; thẻ từ có pinyin tô màu thanh điệu, flashcard ôn tập cách quãng (SRS: 4 mức Quên/Khó/Tốt/Rất dễ, hàng đợi từ quá hạn → đến hạn → từ mới, mặc định 10 từ mới/ngày), 3 game (Ghép cặp, Thử thách tốc độ, Bắt thanh điệu) và 3 bài luyện nghe |
| Bài khóa | Bài khóa tự soạn (số hiện tại ở bảng Số liệu), hội thoại và đoạn văn, bài nào cũng có ít nhất 1 đoạn văn, chỉ dùng từ đã học, mọi từ mới của bài đều có trong bài khóa, kèm từ mới, ngữ pháp, đóng vai và câu hỏi; nằm trong tab Bài khóa của Học từ vựng |
| Gõ từ theo nghĩa | Menu Luyện, dùng thẻ của cấp đang học (HSK 1 đến HSK 6). Nhìn nghĩa tiếng Việt và gợi ý pinyin (chữ cái đầu mỗi âm tiết, vd `l__ s__`), gõ chữ Hán (hoặc chọn 1 trong 4 khi máy chưa có bàn phím tiếng Trung) và gõ pinyin; pinyin không dấu, có dấu hay số thanh đều được, ü gõ v. Chọn bài, 10 / 20 / cả phạm vi. Điểm, chuỗi đúng, thưởng khi gõ đúng thanh điệu. Từ sai vào danh sách “Từ cần ôn” (`S.gotu.sai`) đến khi làm đúng ngay; từ đã học làm sai vào hàng ôn SRS như các trò chơi khác. Thay cho game Mưa từ vựng (đã gỡ ngày 10/12/2026; kỷ lục cũ `S.best['rain-*']` vẫn giữ trong dữ liệu). Dùng thẻ từ của web; cách chơi lấy ý tưởng từ một bảng tự kiểm tra từ vựng dạng Excel, không dùng nội dung của bảng đó |
| Luyện viết | Xem thứ tự nét và tự viết trên ô Mễ tự cách, báo nét sai (dùng thư viện Hanzi Writer) |
| Pinyin | Thanh điệu, 23 thanh mẫu, 36 vận mẫu có âm thanh; luyện nghe thanh điệu và cặp âm dễ nhầm |
| Luyện nói | Đọc to câu/từ: hiện câu trình duyệt nhận diện được, từ nào chưa nhận diện và *độ khớp nhận diện văn bản (tham khảo)*, không phải điểm phát âm. Luyện phát âm thanh 1–4, cặp âm dễ nhầm, biến điệu (thanh 3, 不, 一) bằng ghi âm tự nghe lại (không lưu, không gửi đi) |
| Hội thoại | 10 tình huống, nghe cả bài, đóng vai A/B có chấm điểm, luyện xếp câu |
| Ngữ pháp | HSK 1: 56 thẻ, gồm 3 thẻ mở rộng theo giáo trình (ban đầu 47 thẻ: 42 thẻ phủ 48 điểm cấp 1 của GF0025-2021, 5 thẻ tách hoặc bổ sung; thêm 6 thẻ ở B4) (了 sau động từ, 想/要, 没有 + động từ, 过, 可以 ghi nhãn mở rộng); mỗi thẻ có vị trí, khi nào dùng / không dùng, dễ nhầm, lỗi hay gặp (đối chiếu qua bản chép phụ lục của AllSet Learning), lọc theo bài, 20 lượng từ, bài tập điền từ và sắp xếp câu |
| Kho từ | Tra từ của cấp đang học theo chữ Hán, pinyin hoặc nghĩa; lọc Từ thi / Bổ trợ ngữ pháp / Từ mở rộng; trang từng từ có câu ví dụ, bộ thủ, thứ tự nét, từ cùng chữ, lượng từ |
| Mini quiz | 6 dạng bài và chế độ tổng hợp, chọn phạm vi và số câu; chỉ để luyện, không đổi mức nhớ SRS |
| Đọc hiểu | 15 đoạn văn tự soạn chỉ dùng từ cấp 1, kèm câu hỏi; nghe từng câu, chạm từ xem nghĩa |
| Chép chính tả | Nghe câu mẫu rồi gõ lại bằng chữ Hán hoặc pinyin không dấu, so từng chữ |
| Sơ đồ từ ghép | Chữ Hán có mặt trong từ 4 từ trở lên, kèm bài điền chữ còn thiếu |
| Bộ thủ | 214 bộ thủ lọc theo số nét, ví dụ chữ HSK 1, trò chơi đoán nghĩa |
| Shadowing | Nghe từng câu rồi nói đuổi theo: nhại theo có ngắt chờ, lặp câu, nghe chay, chấm độ khớp |
| Luyện HSK 2 đến HSK 6 (menu Luyện khi chọn cấp đó; số bài ở bảng Số liệu) | **Hội thoại** 15 bài: nghe cả bài hoặc từng câu, 3 tốc độ, bật/tắt pinyin và nghĩa, chạm từ xem nghĩa, 7 bài luyện, đóng vai từng nhân vật (nói theo lượt, % là độ khớp văn bản). **Đọc hiểu** 20 bài: đọc, nghe, đánh dấu từ mới, 6 câu hỏi có giải thích và tô dòng bằng chứng. **Shadowing** 20 bộ: nghe → nghe chậm đọc theo → ghi âm → nghe lại bản của mình và mẫu → làm lại; mẹo ngắt hơi, biến điệu, thanh nhẹ. Điểm lưu ở `S.best`, tùy chọn và vị trí ở `S.h2l`, đồng bộ cùng tiến độ |
| Kiểm tra tổng hợp | HSK 1: đề luyện tập nội bộ 40 câu nghe + đọc, 30 phút; ô "Chỉ từ thi HSK 1" thì câu hỏi từ vựng chỉ dùng 300 từ thi, câu ví dụ có thể có 3 từ bổ trợ. HSK 2: đề mô phỏng 60 câu. HSK 3 và HSK 4: đề mô phỏng 70 câu. HSK 5: 72 câu. HSK 6: 82 câu. Chấm điểm và xem lại câu sai (không phải đề thi HSK chính thức) |
| Lịch sử | Lịch học, phút học, nhật ký, sao lưu/khôi phục, đồng bộ giữa máy tính và điện thoại (Firebase) |

## Ghi chú

- **Luồng học theo bài** (`js/lesson*.js`): `S.lesson[n]` chỉ giữ vị trí và từ đã xem / đã đánh dấu; hoàn thành đọc từ `S.done`, mức nhớ chỉ ở `S.review`. "Đã nhớ" với từ mới là một lần ôn mức Khó (hỏi lại ngày mai), ở chế độ Tự kiểm tra là mức Tốt (3 ngày); từ đang ôn chưa đến hạn giữ lịch. "Cần ôn lại": từ mới vào học lại sau 10 phút, từ đang ôn vào hàng ôn. Chỉ xem thẻ thì không đổi gì. Không đổi `schemaVersion`; máy cũ thiếu `S.lesson` vẫn chạy. Phần chưa đến lượt mở được sau khi xác nhận bỏ qua (`S.skipSteps`, ghi “Đã bỏ qua”). Hai máy đánh dấu cùng một từ: lấy lần đánh dấu mới hơn của chính từ đó.
- **Đồng bộ** (`js/sync.js`): mỗi lần gửi là một giao dịch Firestore đọc bản trên mây, gộp rồi mới ghi, nên hai máy cùng mở không ghi đè nhau. Ngoại tuyến thì dữ liệu nằm ở máy, có mạng lại sẽ gộp. Luyện HSK 2 (`S.h2l`, từ 09/12/2026): câu shadowing đã luyện và từ đánh dấu ở hai máy được hợp lại, lần học gần nhất lấy mốc mới hơn, tùy chọn (tốc độ, pinyin, nghĩa) theo máy đang dùng; điểm ở `S.best` lấy giá trị lớn nhất. Chỉ kiểm thử bằng mô phỏng (`tools/kiem-tra-tien-do.js`), chưa thử lại với Firebase thật. Gõ từ theo nghĩa (`S.gotu`, từ 10/12/2026): mỗi từ trong “Từ cần ôn” giữ lần sai và lần đúng mới nhất của hai máy; chế độ và số từ theo máy đang dùng (cũng chỉ thử bằng mô phỏng). Từ 29/12/2026 tiến độ trên mây được **nén** vào trường `z` để không vượt giới hạn của Firestore (1 MiB và 40.000 mục chỉ mục mỗi tài liệu); tiến độ còn nhỏ thì ghi kèm `state` dạng cũ. Bản nén đọc không được thì báo lỗi, không ghi đè. Đã thử bằng mô phỏng (`tools/kiem-tra-dong-bo-nen.js`) và trên Firebase thật với 5.408 từ (29/12/2026).
- **Âm thanh:** từ một âm tiết dùng ghi âm người thật, từ nhiều âm tiết dùng giọng máy đọc cả từ (không ghép từng âm).

- **So cao độ** (`js/pitch.js`): ở Luyện nói (từ 1–2 âm tiết, Thanh 1–4, Cặp âm, Biến điệu), web đo cao độ giọng đọc ngay trên máy, vẽ chồng lên đường của ghi âm người thật và báo giống thanh nào. Không cần tài khoản hay khóa, âm thanh không lưu và không gửi đi. Cần hiệu chỉnh giọng một lần trên mỗi máy (đọc mā má mǎ mà; hai con số ở localStorage `hanngu30-giong`). Chỉ chấm thanh điệu, không chấm phụ âm, nguyên âm, thanh nhẹ hay cả câu. Kiểm chứng khi làm (12/2026): mô hình học từ giọng máy nhận đúng thanh 359/408 (88%) ghi âm người thật, báo lệch nhầm 5,6%; thử chéo trên giọng chưa học: báo nhầm 2,5% và bắt được 91% thanh sai với âm đơn, khoảng 5–6% và 89% với từ hai chữ. Chưa thử với giọng người học thật.

- **Giải thích sau khi trả lời** (`js/explain.js`): mọi bài có đáp án hiện câu đúng, pinyin, nghĩa, vì sao đúng, vì sao đáp án kia không hợp, điều cần nhớ và một ví dụ tương tự. Trả lời đúng thì phần này thu gọn. Chỉ hiển thị, không ghi vào tiến độ hay SRS.
- **Từ ngoài 506** (`js/data-mo-rong.js`): hội thoại, Shadowing, lượng từ và thẻ 可以 có một số từ ngoài danh sách, gạch chấm, chạm để xem nghĩa và nhãn (mở rộng · bổ sung để hiểu câu · kiến thức ngữ pháp). Các từ này không thành thẻ, không vào SRS, không tính vào 506.
- Câu tiếng Trung, giải thích và ví dụ do web biên soạn, **chưa có giáo viên bản ngữ duyệt**. Thang điểm, mốc tự đánh giá của bài kiểm tra do web đặt, không phải tiêu chuẩn chính thức.

- Âm thanh: phần Pinyin và 3 bài luyện nghe thanh điệu dùng ghi âm người thật (xem dưới). Câu và các từ chưa có ghi âm dùng giọng đọc có sẵn của thiết bị (Web Speech API), nên giọng và tốc độ có thể khác nhau giữa máy, hệ điều hành và trình duyệt; Safari trên iPhone/iPad không phải lúc nào cũng cho web dùng các giọng tải thêm trong Cài đặt. Web không bảo đảm có một giọng cụ thể. Luyện nói cần Chrome/Edge (máy tính, Android) hoặc Safari (iPhone) và quyền dùng micro.
- **Hình minh họa từ vựng:** 29/506 từ (bài 1) trong `img/tu/`, tác giả web tạo bằng AI (Google Gemini); danh sách và số thứ tự ở `img/tu/DANH-SACH.md`, thêm hình bằng `python3 tools/them-hinh.py <thư mục>`. Từ chưa có hình hiện khung chờ. Số 541–644 là 104 từ HSK 2 (bước 5 của HSK 2); từ HSK 2 chưa có hình vẽ dùng hình biểu tượng trong `js/data-emoji.js`.
- **Quản lý hình (chỉ chạy trên máy chủ web):** nháy đúp `tools/quan-ly-hinh/Mo-quan-ly-hinh.command`, trang mở ở `http://127.0.0.1:8770`. Tìm ảnh trên Openverse (CC0, Public Domain Mark, CC BY, CC BY-SA) theo từ khóa soạn sẵn (`tools/quan-ly-hinh/tu-khoa.json`, tạo lại bằng `tao-tu-khoa.py`), chủ web duyệt từng ảnh. Ảnh đã duyệt lưu ở `img/vocab/hsk1-<mã Unicode>.avif`, nguồn ở `img/vocab/nguon.json`, web đọc qua `js/data-hinh-vocab.js`, ghi nguồn ở `nguon-anh.html`, báo cáo ở `tools/quan-ly-hinh/BAO-CAO.md`. Hình Gemini luôn được ưu tiên.
- **Ghi âm từ vựng:** 455/506 từ có ghi âm người thật cả từ trong `audio/tu/`: Yue Tan 419 (audio-cmn, CC-BY-SA 3.0), Wei Gao 15 và Congcong 7 (Shtooka, CC-BY 2.0 / 3.0, lấy từ bản lưu của web.archive.org), Luilui6666 12 (CC-BY-SA 4.0) và CanonNi 2 (CC0) trên Wikimedia Commons / Lingua Libre. 6 từ một âm tiết (爸 妈 哥 姐 弟 妹) dùng ghi âm Pinyin, **45 từ vẫn dùng giọng máy**, mọi câu dùng giọng máy. Bảng từng từ (file, người đọc, giấy phép, nguồn, thời lượng, âm lượng, ghi chú): `audio/tu/KIEM-KE.csv`; danh sách cần người nghe: `audio/tu/CAN-NGHE.md`, nghe duyệt ở `tools/nghe-duyet.html`. Thêm file: `tools/them-ghi-am.py`; kiểm tra: `tools/kiem-tra-ghi-am.py` (`--ghi` để tạo lại `js/data-am.js` và các bảng). **HSK 2:** 92/104 từ có ghi âm người thật (Yue Tan 90, Luilui6666 2), 长 dùng âm tiết, 11 từ dùng giọng máy; chi tiết ở mục HSK 2 của `audio/tu/NGUON.md`.
- **Ghi âm pinyin (phần Pinyin, bảng ghép âm và các bài luyện nghe pinyin):** 408 âm tiết × 4 thanh (1.632 file) ghi âm người thật trong `audio/pinyin/` (tên file là pinyin có số thanh, ü viết là v: `ma3.mp3`, `nv3.mp3`). Nguồn: [audio-cmn](https://github.com/hugolpz/audio-cmn) (`64k/syllabs/`), giọng đọc **Chen Wang**, dự án do Hugo Lopez (PLIDAM, INALCO) quản lý, giấy phép **CC-BY-SA**. File chỉ đổi tên, không chỉnh sửa nội dung, và vẫn theo giấy phép CC-BY-SA. Âm tiết không có file (thanh nhẹ ma, de, le) dùng giọng trình duyệt.
- Danh sách từ: HSK 3.0 – GF0025-2021, cấp 1. Ngày 25/11/2026 đã đối chiếu với bộ dữ liệu cộng đồng [complete-hsk-vocabulary](https://github.com/drkameleon/complete-hsk-vocabulary) (`wordlists/exclusive/new/1.json`, commit 7ac65bf, bản số hóa của bên thứ ba): 506/506 thẻ có trong danh sách, 0 trùng, 0 mục bổ sung. 25 từ ghi pinyin theo cách đọc thực tế (biến điệu 一/不, khinh thanh) khác cách ghi thanh gốc của bộ tham chiếu. Chi tiết trong `js/curriculum.js`.
- Nghĩa tiếng Việt, câu mẫu, hội thoại và bài kiểm tra tổng hợp được biên soạn để tự học, không phải tài liệu chính thức.
- Tiến độ học lưu trong trình duyệt của từng người (localStorage). Đồng bộ giữa các máy là tùy chọn: bấm Đồng bộ và đăng nhập Google, dữ liệu được gộp với bản trên Firebase.
- Mức nhớ từ vựng và số từ "nhớ dài hạn" chỉ tính theo lịch ôn flashcard (SRS); trò chơi và bài kiểm tra chỉ ghi số liệu luyện tập, trả lời sai một từ đã học thì từ đó vào hàng ôn.
- Phần Pinyin chỉ tính hoàn thành khi làm bài kiểm tra đạt từ 80%, hoặc khi người học chủ động chọn "đã biết, bỏ qua" (hiển thị riêng là "đã bỏ qua").

## Cấu trúc

```
index.html
css/style.css
js/lesson.js, lesson-vocab.js, lesson-study.js, lesson-practice.js  luồng học theo bài
js/data-hsk1.js    HSK 1: 540 thẻ (506 + 34 thẻ B3) + 511 câu mẫu, 22 bài
js/data-hsk2.js    HSK 2: 104 thẻ mới, 10 bài (23–32), thẻ HSK 1 ôn lại của từng bài; tạo bằng tools/tao-hsk2.py, không sửa tay
js/data-cap30.js   cấp của mọi thẻ (506 + 34 thẻ B3 + 104 thẻ HSK 2) theo đề cương thi HSK 2025 (phương án B); tạo bằng tools/tao-cap30.py, không sửa tay
tools/tao-cap30.py      sinh js/data-cap30.js từ bảng đối chiếu ../docs/HSK3-0-DOI-CHIEU-506-TU.csv và thẻ của data-hsk2.js
tools/tao-hsk2.py       sinh js/data-hsk2.js từ ../docs/HSK2-NGUON-THE.txt, đối chiếu bảng ../docs/HSK2-DE-CUONG-200-TU.csv
tools/tao-bai-khoa-hsk2.py  đưa bài khóa HSK 2 từ ../docs/HSK2-NGUON-BAI-KHOA.txt và câu hỏi từ ../docs/HSK2-NGUON-CAU-HOI.txt vào js/data-khoa.js
tools/kiem-tra-cap30.py kiểm tra cấp đề cương: mỗi thẻ một cấp, đúng 300 thẻ / 300 mục HSK 1 thi, 3 thẻ bổ trợ, 237 mở rộng, bảng CSV khớp (python3 tools/kiem-tra-cap30.py)
tools/tao-doi-chieu-300.py sinh ../docs/HSK1-300-TU-DOI-CHIEU.csv (mỗi thẻ HSK 1 một dòng: thi / bổ trợ / mở rộng, STT đề cương); --kiem để chỉ so
tools/kiem-tra-300-tu.js  kiểm tra 300 từ thi, bổ trợ, mở rộng trên trang thật ở HSK 1: số liệu, nhãn, bộ lọc, Tra từ, trang chủ, Kiểm tra (chỉ ở 127.0.0.1:8768): await kiemTra300()
js/data-gram-cap.js cấp của từng thẻ ngữ pháp theo 语法大纲 của đề cương thi (B4); ghép theo tên thẻ
js/data-gram-hsk2.js 33 thẻ ngữ pháp HSK 2 (lv:2, chỉ hiện ở HSK 2, bài 23–32) kèm chi tiết, cấp và bảng GRAM_DC2: mỗi mục ngữ pháp HSK 2 của đề cương dạy ở thẻ nào
tools/kiem-tra-ngu-phap.py kiểm tra thẻ ngữ pháp: ví dụ, bài tập, phần chi tiết, cấp đề cương, bảng đối chiếu HSK 2 (python3 tools/kiem-tra-ngu-phap.py)
tools/kiem-tra-cau-mau.py  kiểm tra câu mẫu: chỉ dùng từ đã học, mọi từ có câu ví dụ (python3 tools/kiem-tra-cau-mau.py)
tools/kiem-tra-tien-do.js  kiểm tra tiến độ, ánh xạ SRS, gộp và đồng bộ hai máy (osascript -l JavaScript tools/kiem-tra-tien-do.js, hoặc node)
tools/kiem-tra-trinh-duyet.js  kiểm tra luồng học bằng cách bấm nút trên trang thật; chỉ chạy ở 127.0.0.1:8768 vì xóa dữ liệu học của địa chỉ đó
tools/them-hinh.py         thêm hình minh họa từ một thư mục (macOS)
tools/kiem-tra-hinh.js     kiểm tra hình (Gemini và ảnh đã duyệt) trên trang thật (chỉ ở 127.0.0.1:8768)
tools/kiem-tra-de-thi.js   kiểm tra đề luyện ở trang Kiểm tra, cả chế độ "Chỉ từ thi HSK 1" (chỉ ở 127.0.0.1:8768)
tools/kiem-tra-hoi-quy.js  so chữ hiển thị của 46 trang HSK 1 và số liệu với bản chụp chuẩn (chỉ ở 127.0.0.1:8768)
tools/kiem-tra-cap-do.js   kiểm tra chuyển cấp HSK 1 / HSK 2, cần bản sao thử có data-hsk2.js (chỉ ở 127.0.0.1:8769)
tools/kiem-tra-hoi-quy-hsk2.js  như kiem-tra-hoi-quy.js nhưng cho HSK 2 (trang phải ở HSK 2; bản chuẩn ở khóa riêng; chỉ ở 127.0.0.1:8768)
tools/kiem-tra-cap3.js     kiểm tra khung cấp 3, cần bản sao thử có js/data-hsk3.js, trang ở HSK 3 (chỉ ở 127.0.0.1:8769)
tools/kiem-tra-dong-bo-hsk5.js  mô phỏng đồng bộ hai máy với HSK 1 đến HSK 5 (osascript -l JavaScript tools/kiem-tra-dong-bo-hsk5.js)
tools/kiem-tra-dong-bo-hsk4.js  mô phỏng đồng bộ với HSK 1 đến HSK 4 (osascript -l JavaScript tools/kiem-tra-dong-bo-hsk4.js)
tools/kiem-tra-dong-bo-hsk3.js  mô phỏng đồng bộ hai máy với HSK 1 + 2 + 3, máy chạy bản cũ lấy code ở ../China-repo nếu có (osascript -l JavaScript tools/kiem-tra-dong-bo-hsk3.js)
js/data-hsk4.js    HSK 4: 968 thẻ, 40 bài (51–90); tạo bằng tools/tao-hsk4.py từ ../docs/HSK4-NGUON-THE.txt, không sửa tay
js/data-gram-hsk4.js   121 thẻ ngữ pháp HSK 4; tạo bằng tools/tao-ngu-phap-hsk4.py từ ../docs/HSK4-NGUON-NGU-PHAP.txt
js/data-baitap-hsk4.js, js/baitap-hsk4.js  180 câu bài tập và trang #baitap; tạo bằng tools/tao-bai-tap-hsk4.py từ ../docs/HSK4-NGUON-BAI-TAP.txt
js/data-exam-hsk4.js, js/exam-hsk4.js  đề mô phỏng dạng HSK 4 (70 câu) và trang Kiểm tra ở HSK 4; tạo bằng tools/tao-de-hsk4.py từ ../docs/HSK4-NGUON-DE-THI.txt
js/data-hoithoai-hsk4.js, js/data-doc-hsk4.js, js/data-shadow-hsk4.js  15 hội thoại (h4hk-), 20 bài đọc (h4doc-), 20 bộ shadowing (h4sd-); tạo bằng tools/tao-luyen-hsk4.py từ ../docs/HSK4-NGUON-LUYEN.txt
tools/tao-bai-khoa-hsk4.py, tao-nghe4-hsk4.py  ghi phần HSK 4 vào js/data-khoa.js, js/data-nghe4.js từ ../docs/HSK4-NGUON-BAI-KHOA.txt, HSK4-NGUON-NGHE4.txt
tools/kiem-tra-cap4.js, kiem-tra-bai-khoa-hsk4.js, kiem-tra-bai-tap-hsk4.js, kiem-tra-de-hsk4.py  kiểm tra HSK 4 (các file .js chạy trên trang ở HSK 4, chỉ ở 127.0.0.1:8769)
js/data-hsk5.js, js/data-hsk6.js    HSK 5: 1575 thẻ, 60 bài (91–150); HSK 6: 1773 thẻ, 69 bài (151–219); tạo bằng tools/tao-hsk5.py, tao-hsk6.py từ ../docs/HSK5-NGUON-THE.txt, HSK6-NGUON-THE.txt, không sửa tay
js/data-khoa-hsk5.js, data-gram-, data-baitap-, data-nghe4-, data-exam-, data-hoithoai-, data-doc-, data-shadow- (đuôi hsk5, hsk6)  bài khóa, ngữ pháp, bài tập, bài nghe, đề thi, ba phần luyện; mỗi file có một công cụ tools/tao-*-hsk5.py / -hsk6.py và một file nguồn ../docs/HSK5-NGUON-*.txt / HSK6-NGUON-*.txt
js/exam-hsk5.js, js/exam-hsk6.js  trang Kiểm tra ở HSK 5 và HSK 6; trang #baitap của HSK 4, 5, 6 dùng chung js/baitap-hsk4.js
tools/kiem-tra-cap5.js, kiem-tra-cap6.js, kiem-tra-bai-khoa-hsk5.js / -hsk6.js, kiem-tra-bai-tap-hsk5.js / -hsk6.js, kiem-tra-nghe-de-hsk5.js / -hsk6.js, kiem-tra-de-hsk5.py / -hsk6.py  kiểm tra HSK 5, HSK 6
tools/kiem-tra-dong-bo-hsk6.js  mô phỏng đồng bộ hai máy với HSK 1 đến HSK 6 (osascript -l JavaScript tools/kiem-tra-dong-bo-hsk6.js)
tools/ra-cach-doc.py  liệt kê các cặp chữ đứng liền nhau có hơn một cách đọc, để người soát xem từng cặp (python3 tools/ra-cach-doc.py js/data-khoa-hsk6.js …)
js/data-hsk3.js    HSK 3: 448 thẻ, 18 bài (33–50); tạo bằng tools/tao-hsk3.py, không sửa tay
js/data-gram-hsk3.js  thẻ ngữ pháp HSK 3 (lv:3) và bảng GRAM_DC3
js/data-exam-hsk3.js, js/exam-hsk3.js  đề mô phỏng dạng HSK 3 (70 câu) và trang Kiểm tra ở HSK 3
js/data-hoithoai-hsk3.js, js/data-doc-hsk3.js, js/data-shadow-hsk3.js  15 hội thoại (h3hk-), 20 bài đọc (h3doc-), 20 bộ shadowing (h3sd-) HSK 3, chạy bằng js/luyen-hsk2.js
js/data-exam-hsk2.js   nội dung soạn riêng của đề mô phỏng dạng HSK 2 (nghe P3, câu ★, ghép bộ phận chữ, viết chữ, điền từ) và 100 书写字 HSK 1–2 của đề cương
js/exam-hsk2.js        trang Kiểm tra ở HSK 2: đề mô phỏng 60 câu (nghe 25, đọc 25, viết 10), kiểm tra nhanh từ vựng; HSK 1 vẫn ở modules2.js
tools/kiem-tra-de-hsk2.py  kiểm tra dữ liệu đề HSK 2: từ vựng thi HSK 1–2, 书写字, định dạng (python3 tools/kiem-tra-de-hsk2.py)
tools/kiem-tra-de-hsk2.js  kiểm tra đề HSK 2 trên trình duyệt, trang ở HSK 2 (chỉ ở 127.0.0.1:8769): await kiemTraDeHsk2()
tools/kiem-tra-dong-bo-hsk2.js  mô phỏng đồng bộ hai máy với dữ liệu HSK 1 + HSK 2, cả máy chạy bản cũ (osascript -l JavaScript tools/kiem-tra-dong-bo-hsk2.js, hoặc node)
tools/kiem-tra-dong-bo-nen.js   lưu tiến độ dạng nén, Firebase giả có đúng giới hạn 1 MiB và 40.000 mục (osascript -l JavaScript tools/kiem-tra-dong-bo-nen.js)
tools/kiem-tra-hai-cap.js  mở mọi trang, 10 bài HSK 2 và các bài luyện tập ở cấp và khổ màn hình đang mở; báo lỗi JS, trang trống, tràn ngang (chỉ ở 127.0.0.1:8769): await kiemTraHaiCap()
tools/quan-ly-hinh/        công cụ tìm, duyệt, lưu ảnh từ vựng (chạy trên máy)
tools/kiem-tra-ghi-am.py   kiểm kê mọi từ HSK 1 và HSK 2 theo file thật: định dạng, giải mã, thời lượng, âm lượng, mapping
tools/them-ghi-am.py       thêm ghi âm (wav, flac, mp3, ogg) thành .m4a, ghi nguồn vào audio/tu/nguon.json
tools/nghe-duyet.html      trang nghe duyệt từng file, lưu kết quả trên trình duyệt
tools/kiem-tra-am-thanh.js kiểm tra bộ phát trên trang thật (chỉ ở 127.0.0.1:8768)
tools/chuan-hoa-ghi-am.py  cắt lặng, cân âm lượng ghi âm nguồn (macOS)
tools/kiem-tra-tu-mo-rong.py  kiểm tra mọi từ ngoài 506 từ đều đã phân loại, không lẫn vào 506 từ
tools/kiem-tra-bai-khoa.py  kiểm tra bài khóa và câu hỏi: chỉ dùng từ đã học, từ mới nào của bài cũng có trong bài khóa, đúng định dạng
js/data-extra.js   pinyin, 214 bộ thủ, lượng từ, ngữ pháp, hội thoại
js/data-gram2.js   26 thẻ ngữ pháp bổ sung
js/core.js         trạng thái, giọng nói, router, trang chủ
js/pinyin-audio.js phát ghi âm pinyin (playSyllable), dự phòng bằng giọng trình duyệt
audio/pinyin/      1.632 file ghi âm (408 âm tiết × 4 thanh) (audio-cmn, CC-BY-SA)
js/curriculum.js   phiên bản chương trình, nguồn đối chiếu, metadata từ vựng
js/srs.js          ôn tập cách quãng: lịch ôn, hàng đợi, chuyển dữ liệu cũ
js/dashboard.js    trang chủ bảng điều khiển, lộ trình, ghi nhận lỗi và điểm yếu
js/speech.js       giọng nói dùng chung: phản hồi nhận diện, quyền micro, ghi âm tự nghe lại
js/hoc.js          học từ vựng theo bài
js/modules.js      Luyện viết, Pinyin, Luyện nói
js/modules2.js     Kiểm tra tổng hợp, Bộ thủ, Hội thoại, Ngữ pháp
js/data-khoa.js    bài khóa 22 bài
js/khoa.js         tab Bài khóa
js/pybang.js       bảng ghép âm pinyin
js/modules3.js     Kho từ, Mini quiz, Chép chính tả, Sơ đồ từ ghép
js/data-read.js    đoạn văn đọc hiểu
js/doc.js          Đọc hiểu
js/shadow.js       Shadowing
js/history.js      Lịch sử học, sao lưu và khôi phục
js/sync.js         Đồng bộ (Firebase)
js/luyen-hsk2.js   3 module luyện HSK 2: Hội thoại, Đọc hiểu, Shadowing
js/gotu.js         Gõ từ theo nghĩa (game nhìn nghĩa, gõ chữ Hán và pinyin)
tools/kiem-tra-gotu.js  kiểm tra game Gõ từ trên trình duyệt ở cấp và khổ đang mở (chỉ ở 127.0.0.1:8768 / 8769): await kiemTraGotu()
tools/kiem-tra-hoc-tiep.js  kiểm tra nút "Học tiếp" ở trang chủ theo từng tình huống học (chỉ ở 127.0.0.1:8768 / 8769, cấp HSK 1): await kiemTraHocTiep()
tools/kiem-tra-nghe-cap4.py  kiểm tra bài nghe cấp 4 dạng đề HSK 1 và HSK 2 (js/data-nghe4.js): từ đã học, độ dài, pinyin, định dạng: python3 tools/kiem-tra-nghe-cap4.py
js/data-hoithoai-hsk2.js  15 hội thoại HSK 2 (h2hk-01…15) và bài luyện
js/data-doc-hsk2.js       20 bài đọc HSK 2 (h2doc-01…20), câu hỏi, dòng bằng chứng
js/data-shadow-hsk2.js    20 bộ shadowing HSK 2 (h2sd-01…20), lấy câu theo id và chỉ số câu nguồn
tools/kiem-tra-luyen-hsk2.py  kiểm dữ liệu 3 module HSK 2 (python3 tools/kiem-tra-luyen-hsk2.py)
tools/kiem-tra-luyen-hsk2.js  mở mọi màn của 3 module ở khổ đang mở, báo lỗi JS và tràn ngang (chỉ ở 127.0.0.1:8769)
```

## Lịch sử

| Ngày | Commit | Nội dung |
|---|---|---|
| 08/12/2026 | `7a12b9d` | Phát hành HSK 2 (10 bài, 104 thẻ, bài khóa, ngữ pháp, đề mô phỏng) |
| 08–09/12/2026 | `234fccc` … `680d9c0` | Phân loại 300 / 3 / 237 từ HSK 1, các đợt sửa QA nội dung và giao diện điện thoại, ngữ pháp theo giáo trình |
| 09/12/2026 | `00bc610`, `133ad38` | 3 module luyện HSK 2 (Hội thoại, Đọc hiểu, Shadowing) và đợt sửa QA của chúng |
| 10/12/2026 | `c2d206e` … `ad5e9d9` | Game Gõ từ theo nghĩa, gỡ Mưa từ vựng, sửa nút Học tiếp |
| 10/12/2026 | `aad6937`, `dbce8ba` | Nghe cấp 4 dạng đề HSK 1 (208 câu) và HSK 2 (100 câu); gỡ Nghe cả bài khóa |
| 10/12/2026 | `8019194` | QA cuối: 一所大学 / 一所中学, pinyin 睡不好 shuì bu hǎo, sửa âm thanh Shadowing, README |
| 14/12/2026 | `580b981` | Phát hành HSK 3: 18 bài, 448 thẻ, bài khóa, ngữ pháp, nghe cấp 4, đề mô phỏng, hội thoại, đọc hiểu, shadowing (chưa duyệt bản ngữ) |
| 14/12/2026 | `b463b61`, `3deafd0`, `b5c001a` | Sửa nội dung HSK 3 sau kiểm định (22 lỗi), thẻ 又…又…, mô tả trang, ghi chú chương trình HSK 2 |
| 16/12/2026 | `1842366` | Hoàn thiện nội dung trước phát hành: sửa câu HSK 3 (h3hk-01, h3doc-12, 天气新闻…), thẻ 又…又…, bảng số liệu HSK 1–3 (`../docs/BAO-CAO-FINAL-POLISH-HSK3.md`) |
| 16/12/2026 | `8171120` | Sửa nhỏ: h3doc-01 我住在十二楼, h3doc-12 拍日出 (thêm từ mở rộng 日出), bớt câu tuyệt đối trong 4 thẻ ngữ pháp HSK 3, câu hỏi b25 第一个裤子 → 先看的裤子 (`../docs/BAO-CAO-MICRO-FIX-HSK3.md`) |
| 16/12/2026 | `a19396a` | Sửa lượng từ: thẻ 一…也/都+不/没 我一部中国电影也没看过; b34-k2 我们要这份鸡肉 (thêm từ mở rộng 部, 份) (`../docs/BAO-CAO-MICRO-FIX-HSK3-20261216.md`) |
| 17/12/2026 | `fa9dc20` | Đối chiếu tài liệu giáo viên Trần Mỹ Hạnh HSK 1–3: nghĩa thẻ 过 ghi rõ guo (trợ từ): đã từng; GRAM_DC2 呢4, 的2 trỏ tới thẻ có sẵn theo tài liệu giáo viên (`../docs/BAO-CAO-DOI-CHIEU-TAI-LIEU-GIAO-VIEN-HSK1-3.md`) |
| 17/12/2026 | `91860ab` | Giao diện Modern Chinese Editorial (phương án A): lớp `css/editorial.css` phủ lên `style.css` (nền ngà, son đậm, ngọc bích, tiêu đề Noto Serif), trang chủ mở đầu kiểu tạp chí thay banner, logo 汉; font chữ Hán giữ nguyên, đo trước/sau bằng `tools/kiem-tra-font-chu-han.js`; ?v=20261226i (`../docs/BAO-CAO-REDESIGN-HAN-NGU-3.md`) |
| 17/12/2026 | `9759e6a` | Trang chủ sắp theo bố cục demo editorial: mở đầu, 4 ô số liệu, 3 thẻ chọn cấp HSK, cột Bài học của bạn + Hôm nay học gì? và 8 lối tắt; bỏ menu bên và thẻ hình nhiều màu (không mất tính năng); ?v=20261226j |
| 18/12/2026 | `b19d755` | Tinh chỉnh mobile: tiêu đề trang chủ 2 dòng, ô minh họa thấp hơn ~18%, ô số liệu không tràn, thanh trên gọn hơn ở màn ≤400px, cuối trang không bị thanh dưới che, ẩn thanh dưới khi đang gõ; desktop không đổi; ?v=20261226k |
| 18/12/2026 | `3709893` | Sửa sau rà soát: nhãn "Mở rộng" trong Kho từ xuống dòng, không tràn khỏi thẻ; Mini quiz tắt dạng Nhìn hình và Điền từ ở HSK 2–3 (hiện chỉ có dữ liệu ở HSK 1); thêm công cụ quét tools/kiem-tra-quet.js; ?v=20261226l |
| 21/12/2026 | `032088c` | Mini quiz: Đối đáp ở HSK 2–3 dùng kho hỏi – đáp của đề cấp đó (HSK 2: 102 cặp, HSK 3: 24 cặp), thêm lời giải cho các loại câu hỏi mới; Nhìn hình / Điền từ báo trước và khóa nút khi bài đang chọn không có dữ liệu; Điền từ theo bài luôn chạy được (lấy thẳng các chỗ trống hợp lệ của bài, quy tắc Đọc P3 tách thành fillSlot dùng chung); ?v=20261226m |
| 23/12/2026 | `416195d` | Sửa ba lỗi ghi tiến độ: mở web ở nhiều tab không còn đè mất tiến độ của nhau (js/core.js: save, takeStored; khôi phục hoặc xóa tiến độ thì các tab khác tải lại); chuỗi ngày hiện 0 khi đã nghỉ quá một ngày (streakNow); số "từ mới" đếm từ học lần đầu trong ngày, tính mọi cấp (days[ngày].nw, ms). Thêm tools/kiem-tra-nhieu-tab.js; ?v=20261226n |
| 25/12/2026 | `304b85e` | Phát hành HSK 4: 40 bài (51–90), 968 thẻ, 80 bài khóa, 121 thẻ ngữ pháp, 180 câu bài tập, 240 câu nghe, đề mô phỏng 70 câu, 15 hội thoại, 20 bài đọc, 20 shadowing (chưa duyệt bản ngữ); game Gõ từ chấm được 嗯; ?v=20261227a (`../docs/BAO-CAO-HSK4-BUOC-8.md`) |
| 25/12/2026 | `?v=20261227b` | Sửa 47 chỗ nội dung HSK 4 sau khi tự soát lại: câu hỏi có hơn một đáp án, nghĩa thẻ, câu gượng, dấu "/" lộ ở bài 38 (chưa duyệt bản ngữ) |
| 29/12/2026 | `?v=20261229e` | Phát hành HSK 5 (60 bài) và HSK 6 (69 bài); tiến độ lưu lên mây dạng nén để không vượt giới hạn Firestore (commit `d6153fb`, chưa duyệt bản ngữ) |
| 29/12/2026 | `?v=20261229f` | Thanh trên cùng xếp hai hàng khi màn hình hẹp hơn 768 px, sửa lỗi bị cắt bên phải ở khoảng 600 px vì có sáu nút cấp |
| 29/12/2026 | `?v=20261229g` | Tách 的 话 ("lời của ai đó") ở 37 chỗ bị dính thành 的话 ("nếu … thì") trong bài khóa, bài nghe và đề HSK 4–6; bộ tách tự động (js/explain.js) nhận ra "lời của ai" ở cuối vế; đổi 5 tiêu đề bài khóa HSK 6 cho khớp nội dung; bỏ dấu "/" lộ ra ở 10 lời giải thích HSK 5–6 |
