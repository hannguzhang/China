/* Từ NGOÀI danh sách thẻ học (data-hsk1.js) xuất hiện trong hội thoại, Shadowing, lượng từ, ngữ pháp. Không phải thẻ từ vựng, không vào SRS, không tính vào số thẻ.
   04/12/2026 (B3): 12 từ 苹果 猫 分钟 怎么样 公司 便宜 出租车 大家 件 只 些 可以 đã thành thẻ HSK 1 nên bỏ khỏi đây.
   Mỗi dòng: chữ|pinyin (cách âm tiết)|nghĩa|loại từ|nhóm — nhóm: mo = từ mở rộng · bo = từ bổ sung để hiểu câu (tên riêng, từ cảm thán) · np = từ thuộc kiến thức ngữ pháp.
   Kiểm tra: python3 tools/kiem-tra-tu-mo-rong.py */
window.EXT_WORDS = `
鱼|yú|con cá|danh từ|mo
鞋|xié|giày|danh từ|mo
最近|zuì jìn|dạo này, gần đây|danh từ chỉ thời gian|mo
一共|yí gòng|tổng cộng|phó từ|mo
舒服|shū fu|dễ chịu, thoải mái|tính từ|mo
有意思|yǒu yì si|thú vị|cụm tính từ|mo
音乐|yīn yuè|âm nhạc|danh từ|mo
公园|gōng yuán|công viên|danh từ|mo
饭馆|fàn guǎn|quán ăn|danh từ|mo
服务员|fú wù yuán|người phục vụ|danh từ|mo
自我|zì wǒ|bản thân, tự mình|đại từ|mo
拍|pāi|chụp (ảnh), quay (phim); từ 拍照 (thẻ HSK 3) tách ra|động từ|mo
日出|rì chū|mặt trời mọc, bình minh|danh từ|mo
部|bù|bộ (lượng từ cho phim, sách dài)|lượng từ|mo
份|fèn|phần, suất (lượng từ cho món ăn)|lượng từ|mo
越南|Yuè nán|Việt Nam|tên riêng|bo
上海|Shàng hǎi|Thượng Hải|tên riêng|bo
小文|Xiǎo Wén|Tiểu Văn (tên người)|tên riêng|bo
大明|Dà Míng|Đại Minh (tên người)|tên riêng|bo
王|Wáng|Vương (họ)|tên riêng|bo
啊|a|à, nhé (trợ từ cuối câu)|trợ từ|bo
张|zhāng|tấm, chiếc (vật mỏng, phẳng)|lượng từ|np
位|wèi|vị (người, lịch sự)|lượng từ|np
条|tiáo|con, sợi, chiếc (vật dài)|lượng từ|np
辆|liàng|chiếc (xe)|lượng từ|np
双|shuāng|đôi|lượng từ|np
碗|wǎn|bát|lượng từ; danh từ|np
斤|jīn|cân Trung Quốc (nửa kg)|lượng từ|np
所|suǒ|ngôi, trường (lượng từ cho trường học, bệnh viện)|lượng từ|np
每天|měi tiān|mỗi ngày|cụm từ|np
但是|dàn shì|nhưng|liên từ|np
一下|yí xià|một chút, thử|lượng từ|np
更|gèng|càng, còn … hơn|phó từ|np
又|yòu|lại (việc đã lặp lại)|phó từ|np
盒|hé|hộp (lượng từ, mượn từ 盒子)|lượng từ|np
袋|dài|túi, bao (lượng từ, mượn từ 袋子)|lượng từ|np
散|sàn|tan, giải tán (trong 不见不散)|động từ|np
亚|yà|kém một bậc, thứ hai (trong 亚健康, 亚军)|tiền tố|np
型|xíng|loại, kiểu (trong 新型, 大型)|hậu tố|np
偏偏|piān piān|lại cứ, lại đúng lúc (trái ý muốn)|phó từ|np
玩|wán|chơi (cách viết khác của 玩儿)|động từ|mo
李|Lǐ|Lý (họ)|tên riêng|bo
林|Lín|Lâm (họ)|tên riêng|bo
现|xiàn|hiện, hiện nay (văn viết)|phó từ|mo
优先|yōu xiān|ưu tiên|động từ|mo
简历|jiǎn lì|lý lịch, CV|danh từ|mo
越南语|Yuè nán yǔ|tiếng Việt|danh từ|mo
至|zhì|đến (văn viết)|động từ|mo
根本|gēn běn|hoàn toàn, căn bản|phó từ|mo
捡|jiǎn|nhặt|động từ|mo
顺手|shùn shǒu|tiện tay|phó từ|mo
废纸|fèi zhǐ|giấy vụn|danh từ|mo
抽|chōu|hút (thuốc); rút|động từ|mo
戒|jiè|cai, bỏ (thuốc, rượu)|động từ|mo
觉|jiào|giấc ngủ (trong 睡觉, 睡不着觉)|danh từ|mo
于|yú|ở, vào, tại (văn viết)|giới từ|mo
露出|lù chū|lộ ra, để lộ|động từ|mo
写成|xiě chéng|viết thành|động từ|mo
晕|yūn|choáng, ngất|động từ|mo
工|gōng|công, việc làm (trong 打两份工; từ 打工 tách ra)|danh từ|mo
房价|fáng jià|giá nhà|danh từ|mo
圈|quān|vòng tròn; khoanh tròn|danh từ, động từ|mo
扣|kòu|trừ (tiền, điểm)|động từ|mo
一时|yì shí|nhất thời, trong chốc lát|phó từ|mo
糊涂|hú tu|hồ đồ, lẫn lộn|tính từ|mo
户|hù|hộ (gia đình)|lượng từ|mo
指定|zhǐ dìng|chỉ định|động từ|mo
一辈子|yí bèi zi|cả đời|danh từ|mo
班长|bān zhǎng|lớp trưởng|danh từ|mo
冲动|chōng dòng|bốc đồng, nông nổi|tính từ|mo
单车|dān chē|xe đạp|danh từ|mo
小张|Xiǎo Zhāng|Tiểu Trương (gọi người họ Trương)|tên riêng|bo
输入|shū rù|nhập (dữ liệu, mật khẩu)|động từ|mo
树叶|shù yè|lá cây|danh từ|mo
水珠|shuǐ zhū|giọt nước|danh từ|mo
扩散|kuò sàn|lan ra, khuếch tán|động từ|mo
始建|shǐ jiàn|bắt đầu xây dựng (văn viết)|động từ|mo
账|zhàng|sổ sách, khoản tiền cần tính|danh từ|mo
蓝色|lán sè|màu xanh lam|danh từ|mo
责备|zé bèi|trách mắng|động từ|mo
若干|ruò gān|một số, vài|số từ|mo
巷|xiàng|ngõ|danh từ|mo
巷子|xiàng zi|con ngõ|danh từ|mo
京城|jīng chéng|kinh thành, thủ đô|danh từ|mo
大意|dà yì|ý chính, đại ý|danh từ|mo
惭愧|cán kuì|hổ thẹn|tính từ|mo
告|gào|kiện, thưa kiện|động từ|mo
来访|lái fǎng|đến thăm|động từ|mo
茶饮|chá yǐn|đồ uống từ trà|danh từ|mo
话语|huà yǔ|lời nói|danh từ|mo
旁|páng|bên cạnh|danh từ chỉ vị trí|mo
究其原因|jiū qí yuán yīn|xét nguyên nhân của việc đó|cụm từ|mo
张英|Zhāng Yīng|Trương Anh (tên người)|tên riêng|bo
吴|Wú|Ngô (họ)|tên riêng|bo
秦始皇|Qín shǐ huáng|Tần Thủy Hoàng|tên riêng|bo
清朝|Qīng cháo|nhà Thanh (1644–1912)|tên riêng|bo
长城|Cháng chéng|Vạn Lý Trường Thành|tên riêng|bo
社交|shè jiāo|giao tiếp xã hội|danh từ|mo
有待|yǒu dài|còn chờ, còn cần (làm)|động từ|mo
让步|ràng bù|nhượng bộ|động từ|mo
退让|tuì ràng|nhượng bộ, nhường|động từ|mo
逃避|táo bì|trốn tránh|động từ|mo
跟团游|gēn tuán yóu|du lịch theo đoàn|danh từ|mo
`;
/* Ghi chú ngắn cho các thẻ học mà người mới hay nhầm (hiện ở mục "Ghi nhớ") */
window.WORD_NOTES = `
喂|Đề cương ghi wèi. Khi nghe điện thoại, nhiều người đọc thành wéi.
只|Lượng từ zhī: 一只狗, 两只猫. Cùng chữ với phó từ 只 zhǐ "chỉ" (học sau).
边|Chỉ phía, bên: 两边 (hai bên). Hay đi sau từ phương hướng: 左边, 北边, 旁边.
有点儿|有点儿 + tính từ: hơi (thường điều không như ý): 有点儿冷. Còn 一点儿 đi sau tính từ hoặc trước danh từ: 快一点儿.
不要|不要 + động từ = đừng, giống 别: 不要走 = 别走.
可以|Xin phép hoặc được phép: 我可以进来吗？ Khác 会 (biết làm nhờ học) và 能 (có khả năng, điều kiện).
二|Đếm số, số thứ tự, số ghép dùng 二 (十二, 第二). Trước lượng từ dùng 两.
两|Dùng trước lượng từ: 两个, 两本; và 两点 (2 giờ).
不|Phủ định ý muốn, thói quen, hiện tại, tương lai và 是. Phủ định 有 và việc đã không xảy ra thì dùng 没.
没|没 = 没有. Phủ định 有, hoặc việc đã không / chưa xảy ra.
没有|Trước danh từ: không có. Trước động từ: chưa, đã không.
很|Nối chủ ngữ với tính từ (我很好). Nhiều khi không mang nghĩa "rất".
是|Nối hai danh từ. Không dùng trước tính từ để tả.
有|Có. Phủ định là 没有, không nói 不有.
在|在 + nơi chốn: ở. 在 + động từ: đang. Đọc giống 再 (lại).
再|Lại, lần nữa (sẽ làm). Đọc giống 在 (ở).
的|Đọc nhẹ de. Đứng trước danh từ. Trước động từ viết 地.
地|Khi đọc de: đứng trước động từ. Đọc dì nghĩa là đất (地上).
了|Cuối câu: tình huống đã khác. Sau động từ: việc đã xong. Không đồng nghĩa với quá khứ.
吗|Cuối câu hỏi có / không. Đã có từ để hỏi thì không dùng.
呢|Hỏi lại "còn … thì sao?", hoặc "… đâu rồi?".
吧|Cuối câu rủ, đề nghị, hoặc đoán.
过|Sau động từ, đọc nhẹ guo: đã từng. 过马路 đọc guò: đi qua.
着|Sau động từ, đọc zhe: trạng thái đang giữ nguyên (门开着).
他|他 (nam) và 她 (nữ) đọc giống nhau, chỉ khác chữ.
她|她 (nữ) và 他 (nam) đọc giống nhau, chỉ khác chữ.
他们|Nhóm có nam dùng 他们; toàn nữ dùng 她们. Đọc giống nhau.
她们|Chỉ nhóm toàn nữ. Đọc giống 他们.
您|Bản lịch sự của 你, dùng với người lớn tuổi, khách.
们|Chỉ đi với người, không dùng khi đã có số đếm.
想|想 + động từ: muốn. 想 + người: nhớ. Nhẹ hơn 要.
要|要 + động từ: muốn, cần, sắp. 要 + danh từ: lấy, gọi món.
喜欢|Thích (sở thích). Muốn làm ngay bây giờ thì dùng 想.
爱|Yêu; 爱 + động từ: thích làm (thói quen).
会|Biết làm do học; hoặc sẽ (đoán).
能|Làm được vì có điều kiện, khả năng.
知道|Biết một thông tin. Biết kỹ năng là 会, quen người là 认识.
认识|Quen người, nhận ra chữ, đường. Biết thông tin là 知道.
几|Số nhỏ, phải có lượng từ. Số lớn hoặc giá tiền dùng 多少.
多少|Hỏi số bất kỳ, không cần lượng từ.
多|Nhiều; trước tính từ để hỏi mức độ: 多大.
哪|Nào. Thêm lượng từ: 哪个. Đọc thanh 3, khác 那 (thanh 4).
那|Kia, đó. Đọc thanh 4, khác 哪 (thanh 3).
哪儿|Ở đâu (khẩu ngữ miền Bắc). 哪里 cùng nghĩa.
哪里|Ở đâu. Cùng nghĩa với 哪儿.
这儿|Cùng nghĩa với 这里.
这里|Cùng nghĩa với 这儿.
那儿|Cùng nghĩa với 那里.
那里|Cùng nghĩa với 那儿.
这些|Những … này; không thêm 个.
那些|Những … kia; không thêm 个.
去|Đi (rời chỗ người nói). 来 là đến (về phía người nói).
来|Đến phía người nói. Ngược với 去.
走|Đi bộ, rời đi. 去 phải hoặc có thể kèm nơi đến.
到|Đến nơi; cũng là điểm cuối trong 从…到….
回|Về nơi vốn của mình: 回家, 回国.
看|Nhìn, xem, đọc. Kết quả "thấy" là 看见, 看到.
看见|Kết quả: nhìn thấy. 看 chỉ hành động nhìn.
看到|Kết quả: nhìn thấy, gần nghĩa 看见.
听|Nghe (hành động). Nghe thấy là 听见, 听到.
听见|Kết quả: nghe thấy.
听到|Kết quả: nghe thấy, gần nghĩa 听见.
说|Nói. 说话: nói chuyện (đã có tân ngữ 话).
说话|Đã có tân ngữ 话. Nói một thứ tiếng: 说汉语.
吃饭|吃 + 饭: ăn cơm, ăn bữa nói chung. Ăn món cụ thể: 吃 + món.
睡觉|Đi ngủ. 睡 là ngủ, dùng gọn.
唱歌|Hát; đã có tân ngữ 歌.
做|Làm, chế biến. Đọc giống 坐 (ngồi).
坐|Ngồi; đi bằng xe, tàu, máy bay: 坐车. Đọc giống 做 (làm).
干|干 (gàn) làm, khẩu ngữ hơn 做.
买|Mua, thanh 3.
学|Học. 学习 trang trọng hơn, có thể đứng một mình.
学习|Học tập. 学 thường cần nội dung học phía sau.
问|Hỏi. Mời, nhờ là 请; xin hỏi là 请问.
给|Cho; 给 + người + động từ: làm cho ai.
找|Tìm. Tìm thấy là 找到.
和|Nối danh từ, đại từ. Không nối hai câu.
跟|Với: 跟 + người + động từ.
从|Từ. 从 + nơi phải đứng trước động từ.
比|So sánh hơn: A 比 B + tính từ, không thêm 很.
别|别 + động từ: đừng. Đọc bié.
别的|Cái khác. Người khác là 别人.
别人|Người khác nói chung.
也|Cũng; đứng sau chủ ngữ, trước động từ.
都|Đều; gộp những gì đứng trước nó.
还|Đọc hái: còn, vẫn.
还是|Trong câu hỏi: hay là. Trong câu kể: vẫn.
就|Thì, liền: việc sau xảy ra ngay hoặc dễ dàng.
最|Nhất. 最好 + động từ: tốt nhất là nên.
真|Thật là (cảm thán).
真的|Thật sự; 真的吗？ thật à?
非常|Vô cùng, mạnh hơn 很.
太|太…了: quá. 不太: không … lắm.
常|Phủ định là 不常.
先|Trước; đứng trước động từ.
一点儿|Một chút (lượng ít), sau động từ hoặc tính từ.
一下儿|Một chút (làm thử, làm nhanh), sau động từ. Đề cương thi HSK ghi dạng không có 儿, cùng nghĩa.
子|Đọc nhẹ zi khi làm hậu tố danh từ: 儿子, 孩子, 桌子, 杯子. Khi là chữ có nghĩa (con, ít dùng một mình) đọc zǐ.
玩儿|Đề cương thi HSK ghi dạng không có 儿, cùng nghĩa. 儿 hay dùng trong khẩu ngữ phía Bắc.
没事儿|Đề cương thi HSK ghi dạng không có 儿, cùng nghĩa.
有时候|Đề cương thi HSK ghi 有时 (cấp 2), cùng nghĩa.
一会儿|Một lát (thời gian).
一些|Một vài, một ít.
一起|Cùng nhau; đứng trước động từ.
点|Giờ đồng hồ (mấy giờ). Khoảng thời gian là 小时.
小时|Khoảng thời gian bao nhiêu tiếng. Mấy giờ là 点.
分|Phút trên đồng hồ.
号|Ngày trong tháng (khẩu ngữ); số.
日|Ngày (văn viết). Khẩu ngữ: 号.
天|Ngày (đếm số ngày): 三天.
月|Tháng; không thêm lượng từ khi nói tên tháng: 五月. Đếm số tháng: 五个月.
年|Năm; không thêm 个: 两年.
岁|Tuổi; không dùng 是 hay 有: 我十岁.
块|Đồng (khẩu ngữ). Khi viết: 元.
元|Đồng (viết). Khi nói: 块.
本|Lượng từ cho sách vở.
口|Lượng từ đếm người trong gia đình, thường đi với 人: 你家有几口人？ 我家有五口人。
个|Lượng từ chung; đọc nhẹ ge.
半|Rưỡi đứng sau: 两点半. Nửa đứng trước: 半天.
差|Chê: 他的汉语很差 (kém). Khen "không tệ" người Trung hay nói 不错 (học ở HSK 2) hơn 不差.
里|Trong; đứng sau danh từ: 房间里.
上|Trên; đứng sau danh từ: 桌子上.
对不起|Xin lỗi. Đáp: 没关系.
没关系|Đáp lại lời xin lỗi.
不客气|Đáp lại lời cảm ơn.
小姐|Cách gọi này tùy nơi có thể không lịch sự, nên cẩn thận.
不大|不大 + động từ / tính từ: không … lắm. Khi 大 là "to" thì 不大 là "không to".
`;
