/* Dữ liệu cho "Đề mô phỏng dạng HSK 2 (mới)" (js/exam-hsk2.js), bước 6 HSK 2 (07/12/2026).
   Nội dung do web soạn, CHƯA có giáo viên bản ngữ duyệt. Chỉ dùng từ thuộc từ vựng thi HSK 1 + HSK 2 của đề cương
   (thẻ cap30 = 1 hoặc 2), tên riêng 大明, 小文, 王 và số đếm. Kiểm tra bằng tools/kiem-tra-de-hsk2.py.
   Dạng câu theo 《新版HSK（1-6级）考试结构与样题示例》 (汉考国际, 12/2025), phần cấp 2; không chép câu mẫu của tài liệu.
   Mỗi câu: chữ (các từ cách nhau bằng dấu cách)|pinyin|nghĩa. */
window.EXAM2 = {
/* 书写字 HSK 1–2 của đề cương (mục "HSK（一级）~（二级）书写字", 100 chữ). Viết P2 chỉ hỏi các chữ này. */
SHUXIE: '爱八爸百半比边不茶打大地的点对多儿二分哥个工口国过还汉好和很后会几家间叫姐今男九可来了两六妈吗么没们名那你年七去人日三少上什生十时是书说四岁他她天同为文我五午习下小现写学要也以有语月在长这中子女字一作',

/* Nghe P3: hội thoại + câu hỏi, chọn 1 trong 3. Đáp án đầu tiên là đáp án đúng (web tự xáo trộn).
   Đề nghe chỉ có một giọng đọc, nên câu hỏi không dựa vào "người nam / người nữ": dùng tên riêng. */
L3: [
 {d:['大明， 你 想 喝 什么？ 我们 有 咖啡、 红茶。|Dàmíng, nǐ xiǎng hē shénme? Wǒmen yǒu kāfēi, hóngchá.|Đại Minh, bạn muốn uống gì? Chỗ mình có cà phê, trà đen.','我 晚上 喝 咖啡 不 能 睡觉， 我 要 红茶。|Wǒ wǎnshang hē kāfēi bù néng shuìjiào, wǒ yào hóngchá.|Buổi tối uống cà phê mình không ngủ được, mình lấy trà đen.'],
  q:'大明 要 喝 什么？|Dàmíng yào hē shénme?|Đại Minh muốn uống gì?', a:['红茶|hóngchá|trà đen','咖啡|kāfēi|cà phê','牛奶|niúnǎi|sữa']},
 {d:['小文， 你 怎么 去 机场？|Xiǎowén, nǐ zěnme qù jīchǎng?|Tiểu Văn, bạn đi sân bay bằng gì?','坐 地铁， 地铁 比 出租车 快。|Zuò dìtiě, dìtiě bǐ chūzūchē kuài.|Đi tàu điện ngầm, tàu điện ngầm nhanh hơn taxi.'],
  q:'小文 怎么 去 机场？|Xiǎowén zěnme qù jīchǎng?|Tiểu Văn đi sân bay bằng gì?', a:['坐 地铁|zuò dìtiě|đi tàu điện ngầm','坐 出租车|zuò chūzūchē|đi taxi','坐 公交车|zuò gōngjiāochē|đi xe buýt']},
 {d:['王 老师 在 教室 吗？|Wáng lǎoshī zài jiàoshì ma?|Cô Vương có ở lớp học không?','不 在， 她 去 医院 了， 下午 回来。|Bú zài, tā qù yīyuàn le, xiàwǔ huílai.|Không có, cô ấy đi bệnh viện rồi, buổi chiều về.'],
  q:'王 老师 去 哪儿 了？|Wáng lǎoshī qù nǎr le?|Cô Vương đi đâu rồi?', a:['医院|yīyuàn|bệnh viện','教室|jiàoshì|lớp học','商场|shāngchǎng|trung tâm thương mại']},
 {d:['大明， 你 的 生日 是 几 月 几 号？|Dàmíng, nǐ de shēngrì shì jǐ yuè jǐ hào?|Đại Minh, sinh nhật bạn ngày mấy tháng mấy?','九 月 十 号。 你 呢？|Jiǔ yuè shí hào. Nǐ ne?|Ngày 10 tháng 9. Còn bạn?','我 的 是 五 月 二 号。|Wǒ de shì wǔ yuè èr hào.|Của mình là ngày 2 tháng 5.'],
  q:'大明 的 生日 是 哪 天？|Dàmíng de shēngrì shì nǎ tiān?|Sinh nhật Đại Minh là ngày nào?', a:['九 月 十 号|jiǔ yuè shí hào|ngày 10 tháng 9','五 月 二 号|wǔ yuè èr hào|ngày 2 tháng 5','十 月 九 号|shí yuè jiǔ hào|ngày 9 tháng 10']},
 {d:['这 件 衣服 多少 钱？|Zhè jiàn yīfu duōshao qián?|Cái áo này bao nhiêu tiền?','两 百 块。|Liǎng bǎi kuài.|Hai trăm tệ.','太 贵 了， 有 便宜 一点儿 的 吗？|Tài guì le, yǒu piányi yìdiǎnr de ma?|Đắt quá, có cái nào rẻ hơn một chút không?'],
  q:'这 件 衣服 多少 钱？|Zhè jiàn yīfu duōshao qián?|Cái áo này bao nhiêu tiền?', a:['两 百 块|liǎng bǎi kuài|hai trăm tệ','二 十 块|èrshí kuài|hai mươi tệ','一 百 块|yìbǎi kuài|một trăm tệ']},
 {d:['小文， 你 哪儿 不 舒服？|Xiǎowén, nǐ nǎr bù shūfu?|Tiểu Văn, bạn khó chịu ở đâu?','我 头 疼， 眼睛 不 疼。|Wǒ tóu téng, yǎnjing bù téng.|Mình đau đầu, mắt thì không đau.'],
  q:'小文 哪儿 不 舒服？|Xiǎowén nǎr bù shūfu?|Tiểu Văn khó chịu ở đâu?', a:['头|tóu|đầu','眼睛|yǎnjing|mắt','手|shǒu|tay']},
 {d:['大明， 你 每 天 怎么 去 公司？|Dàmíng, nǐ měi tiān zěnme qù gōngsī?|Đại Minh, hằng ngày bạn đến công ty bằng cách nào?','我 家 离 公司 很 近， 我 走路 去。|Wǒ jiā lí gōngsī hěn jìn, wǒ zǒulù qù.|Nhà mình gần công ty, mình đi bộ.'],
  q:'大明 怎么 去 公司？|Dàmíng zěnme qù gōngsī?|Đại Minh đến công ty bằng cách nào?', a:['走路|zǒulù|đi bộ','开车|kāichē|lái xe','坐 地铁|zuò dìtiě|đi tàu điện ngầm']},
 {d:['小文， 明天 我们 去 看 电影， 好 吗？|Xiǎowén, míngtiān wǒmen qù kàn diànyǐng, hǎo ma?|Tiểu Văn, ngày mai mình đi xem phim nhé?','明天 我 要 考试， 星期 六 去 吧。|Míngtiān wǒ yào kǎoshì, xīngqīliù qù ba.|Ngày mai mình phải thi, thứ bảy đi nhé.'],
  q:'小文 明天 要 做 什么？|Xiǎowén míngtiān yào zuò shénme?|Ngày mai Tiểu Văn phải làm gì?', a:['考试|kǎoshì|thi','看 电影|kàn diànyǐng|xem phim','上班|shàngbān|đi làm']},
 {d:['大明， 你 的 汉语 是 跟 谁 学 的？|Dàmíng, nǐ de Hànyǔ shì gēn shéi xué de?|Đại Minh, tiếng Trung của bạn là học với ai?','跟 我 奶奶， 她 是 中国 人。|Gēn wǒ nǎinai, tā shì Zhōngguó rén.|Với bà nội mình, bà là người Trung Quốc.'],
  q:'谁 教 大明 汉语？|Shéi jiāo Dàmíng Hànyǔ?|Ai dạy Đại Minh tiếng Trung?', a:['奶奶|nǎinai|bà nội','爷爷|yéye|ông nội','王 老师|Wáng lǎoshī|cô Vương']},
 {d:['你们 班 有 多少 学生？|Nǐmen bān yǒu duōshao xuésheng?|Lớp các bạn có bao nhiêu học sinh?','二 十 个， 男 学生 有 八 个。|Èrshí ge, nán xuésheng yǒu bā ge.|Hai mươi bạn, học sinh nam có tám bạn.'],
  q:'这 个 班 有 多少 学生？|Zhè ge bān yǒu duōshao xuésheng?|Lớp này có bao nhiêu học sinh?', a:['二 十 个|èrshí ge|hai mươi','八 个|bā ge|tám','十 二 个|shí\'èr ge|mười hai']},
 {d:['小文， 你 在 做 什么 呢？|Xiǎowén, nǐ zài zuò shénme ne?|Tiểu Văn, bạn đang làm gì thế?','我 在 网上 买 东西， 我 想 买 一 个 新 书包。|Wǒ zài wǎngshang mǎi dōngxi, wǒ xiǎng mǎi yí ge xīn shūbāo.|Mình đang mua đồ trên mạng, mình muốn mua một cái cặp sách mới.'],
  q:'小文 想 买 什么？|Xiǎowén xiǎng mǎi shénme?|Tiểu Văn muốn mua gì?', a:['书包|shūbāo|cặp sách','手机|shǒujī|điện thoại','衣服|yīfu|quần áo']},
 {d:['外面 下雨 了 吗？|Wàimiàn xià yǔ le ma?|Bên ngoài mưa rồi à?','没有 下雨， 但是 有点儿 冷， 你 多 穿 一点儿 衣服。|Méiyǒu xià yǔ, dànshì yǒudiǎnr lěng, nǐ duō chuān yìdiǎnr yīfu.|Không mưa, nhưng hơi lạnh, bạn mặc thêm áo vào.'],
  q:'外面 天气 怎么样？|Wàimiàn tiānqì zěnmeyàng?|Thời tiết bên ngoài thế nào?', a:['有点儿 冷|yǒudiǎnr lěng|hơi lạnh','很 热|hěn rè|rất nóng','下雨 了|xià yǔ le|mưa rồi']},
 {d:['请问， 洗手间 在 哪儿？|Qǐngwèn, xǐshǒujiān zài nǎr?|Xin hỏi, nhà vệ sinh ở đâu?','往 前 走， 在 右边。|Wǎng qián zǒu, zài yòubian.|Đi thẳng về phía trước, ở bên phải.'],
  q:'洗手间 在 哪儿？|Xǐshǒujiān zài nǎr?|Nhà vệ sinh ở đâu?', a:['右边|yòubian|bên phải','左边|zuǒbian|bên trái','后面|hòumiàn|phía sau']},
 {d:['大明， 你 喜欢 什么 运动？|Dàmíng, nǐ xǐhuan shénme yùndòng?|Đại Minh, bạn thích môn thể thao nào?','我 喜欢 游泳， 不 喜欢 跑步。|Wǒ xǐhuan yóuyǒng, bù xǐhuan pǎobù.|Mình thích bơi, không thích chạy bộ.'],
  q:'大明 喜欢 什么 运动？|Dàmíng xǐhuan shénme yùndòng?|Đại Minh thích môn thể thao nào?', a:['游泳|yóuyǒng|bơi','跑步|pǎobù|chạy bộ','打 篮球|dǎ lánqiú|chơi bóng rổ']},
 {d:['小文， 你 什么 时候 回 国？|Xiǎowén, nǐ shénme shíhou huí guó?|Tiểu Văn, khi nào bạn về nước?','下 个 星期 三， 我 已经 买 了 机票。|Xià ge xīngqīsān, wǒ yǐjīng mǎi le jīpiào.|Thứ tư tuần sau, mình đã mua vé máy bay rồi.'],
  q:'小文 哪 天 回 国？|Xiǎowén nǎ tiān huí guó?|Tiểu Văn về nước ngày nào?', a:['下 个 星期 三|xià ge xīngqīsān|thứ tư tuần sau','这 个 星期 三|zhè ge xīngqīsān|thứ tư tuần này','下 个 星期天|xià ge xīngqītiān|chủ nhật tuần sau']},
 {d:['你 好， 我 找 王 先生。|Nǐ hǎo, wǒ zhǎo Wáng xiānsheng.|Chào anh, tôi tìm ông Vương.','他 不 在， 他 在 楼下 吃 午饭。|Tā bú zài, tā zài lóu xià chī wǔfàn.|Ông ấy không có đây, ông ấy đang ăn trưa ở dưới tầng.'],
  q:'王 先生 在 做 什么？|Wáng xiānsheng zài zuò shénme?|Ông Vương đang làm gì?', a:['吃 午饭|chī wǔfàn|ăn trưa','上班|shàngbān|làm việc','睡觉|shuìjiào|ngủ']},
 {d:['大明， 你 家 有 几 口 人？|Dàmíng, nǐ jiā yǒu jǐ kǒu rén?|Đại Minh, nhà bạn có mấy người?','四 口： 爸爸、 妈妈、 姐姐 和 我。|Sì kǒu: bàba, māma, jiějie hé wǒ.|Bốn người: bố, mẹ, chị gái và mình.'],
  q:'大明 家 有 谁？|Dàmíng jiā yǒu shéi?|Nhà Đại Minh có những ai?', a:['姐姐|jiějie|chị gái','哥哥|gēge|anh trai','弟弟|dìdi|em trai']},
 {d:['这儿 的 鱼 好吃 吗？|Zhèr de yú hǎochī ma?|Cá ở đây có ngon không?','很 好吃， 但是 有点儿 贵。|Hěn hǎochī, dànshì yǒudiǎnr guì.|Rất ngon, nhưng hơi đắt.'],
  q:'这儿 的 鱼 怎么样？|Zhèr de yú zěnmeyàng?|Cá ở đây thế nào?', a:['很 好吃|hěn hǎochī|rất ngon','很 便宜|hěn piányi|rất rẻ','不 好吃|bù hǎochī|không ngon']},
 {d:['小文， 你 几 点 起床？|Xiǎowén, nǐ jǐ diǎn qǐchuáng?|Tiểu Văn, bạn dậy lúc mấy giờ?','我 每 天 六 点 半 起床， 七 点 去 跑步。|Wǒ měi tiān liù diǎn bàn qǐchuáng, qī diǎn qù pǎobù.|Hằng ngày mình dậy lúc sáu rưỡi, bảy giờ đi chạy bộ.'],
  q:'小文 几 点 起床？|Xiǎowén jǐ diǎn qǐchuáng?|Tiểu Văn dậy lúc mấy giờ?', a:['六 点 半|liù diǎn bàn|sáu giờ rưỡi','七 点|qī diǎn|bảy giờ','七 点 半|qī diǎn bàn|bảy giờ rưỡi']},
 {d:['你 认识 那 个 穿 红色 衣服 的 女孩儿 吗？|Nǐ rènshi nà ge chuān hóngsè yīfu de nǚháir ma?|Bạn có quen cô bé mặc áo đỏ kia không?','认识， 她 是 我 同学， 叫 小文。|Rènshi, tā shì wǒ tóngxué, jiào Xiǎowén.|Quen, bạn ấy là bạn học của mình, tên là Tiểu Văn.'],
  q:'穿 红色 衣服 的 女孩儿 是 谁？|Chuān hóngsè yīfu de nǚháir shì shéi?|Cô bé mặc áo đỏ là ai?', a:['同学|tóngxué|bạn học','老师|lǎoshī|cô giáo','妹妹|mèimei|em gái']},
 {d:['大明， 你 在 看 什么 书？|Dàmíng, nǐ zài kàn shénme shū?|Đại Minh, bạn đang đọc sách gì thế?','不 是 书， 是 我 的 汉语 本子， 明天 要 考试。|Bú shì shū, shì wǒ de Hànyǔ běnzi, míngtiān yào kǎoshì.|Không phải sách, là vở tiếng Trung của mình, mai phải thi.'],
  q:'大明 在 看 什么？|Dàmíng zài kàn shénme?|Đại Minh đang xem gì?', a:['本子|běnzi|vở','书|shū|sách','电视|diànshì|ti vi']},
 {d:['我们 坐 公交车 去 商场 吧。|Wǒmen zuò gōngjiāochē qù shāngchǎng ba.|Mình đi xe buýt đến trung tâm thương mại nhé.','公交车 太 慢 了， 我们 打车 吧。|Gōngjiāochē tài màn le, wǒmen dǎchē ba.|Xe buýt chậm quá, mình bắt taxi đi.','好。|Hǎo.|Được.'],
  q:'他们 怎么 去 商场？|Tāmen zěnme qù shāngchǎng?|Họ đến trung tâm thương mại bằng cách nào?', a:['打车|dǎchē|bắt taxi','坐 公交车|zuò gōngjiāochē|đi xe buýt','走路|zǒulù|đi bộ']},
 {d:['小文， 你 的 手机 呢？|Xiǎowén, nǐ de shǒujī ne?|Tiểu Văn, điện thoại của bạn đâu?','我 忘 在 教室 里 了。|Wǒ wàng zài jiàoshì li le.|Mình để quên trong lớp học rồi.'],
  q:'小文 的 手机 在 哪儿？|Xiǎowén de shǒujī zài nǎr?|Điện thoại của Tiểu Văn ở đâu?', a:['教室 里|jiàoshì li|trong lớp học','书包 里|shūbāo li|trong cặp sách','桌子 上|zhuōzi shang|trên bàn']},
 {d:['大明， 你 哥哥 比 你 高 吗？|Dàmíng, nǐ gēge bǐ nǐ gāo ma?|Đại Minh, anh trai bạn cao hơn bạn à?','不， 我 比 他 高。|Bù, wǒ bǐ tā gāo.|Không, mình cao hơn anh ấy.'],
  q:'谁 个子 高？|Shéi gèzi gāo?|Ai cao hơn?', a:['大明|Dàmíng|Đại Minh','大明 的 哥哥|Dàmíng de gēge|anh trai Đại Minh','大明 的 爸爸|Dàmíng de bàba|bố Đại Minh']},
 {d:['喂， 小文， 你 现在 在 哪儿？|Wèi, Xiǎowén, nǐ xiànzài zài nǎr?|Alô, Tiểu Văn, bây giờ bạn đang ở đâu?','我 在 路上， 十 分钟 就 到。|Wǒ zài lùshang, shí fēnzhōng jiù dào.|Mình đang trên đường, mười phút nữa là tới.'],
  q:'小文 还 要 多少 分钟 到？|Xiǎowén hái yào duōshao fēnzhōng dào?|Tiểu Văn còn bao nhiêu phút nữa mới tới?', a:['十 分钟|shí fēnzhōng|mười phút','五 分钟|wǔ fēnzhōng|năm phút','半 个 小时|bàn ge xiǎoshí|nửa tiếng']},
 {d:['大明， 你 的 爱好 是 什么？|Dàmíng, nǐ de àihào shì shénme?|Đại Minh, sở thích của bạn là gì?','我 喜欢 唱歌， 也 喜欢 画 画。|Wǒ xǐhuan chànggē, yě xǐhuan huà huà.|Mình thích hát, cũng thích vẽ tranh.'],
  q:'大明 的 爱好 是 什么？|Dàmíng de àihào shì shénme?|Sở thích của Đại Minh là gì?', a:['唱歌|chànggē|hát','跳舞|tiàowǔ|nhảy múa','踢 足球|tī zúqiú|đá bóng']},
 {d:['小文， 你 从小 就 住 在 这儿 吗？|Xiǎowén, nǐ cóngxiǎo jiù zhù zài zhèr ma?|Tiểu Văn, từ nhỏ bạn đã sống ở đây à?','不 是， 我 小时候 住 在 爷爷 奶奶 家。|Bú shì, wǒ xiǎoshíhou zhù zài yéye nǎinai jiā.|Không, lúc nhỏ mình sống ở nhà ông bà nội.'],
  q:'小文 小时候 住 在 哪儿？|Xiǎowén xiǎoshíhou zhù zài nǎr?|Lúc nhỏ Tiểu Văn sống ở đâu?', a:['爷爷 奶奶 家|yéye nǎinai jiā|nhà ông bà nội','学校 里|xuéxiào li|trong trường','这儿|zhèr|ở đây']},
 {d:['大明， 你 每 天 学习 几 个 小时 汉语？|Dàmíng, nǐ měi tiān xuéxí jǐ ge xiǎoshí Hànyǔ?|Đại Minh, mỗi ngày bạn học tiếng Trung mấy tiếng?','两 个 小时， 上午 一 个， 晚上 一 个。|Liǎng ge xiǎoshí, shàngwǔ yí ge, wǎnshang yí ge.|Hai tiếng, buổi sáng một tiếng, buổi tối một tiếng.'],
  q:'大明 每 天 学习 几 个 小时 汉语？|Dàmíng měi tiān xuéxí jǐ ge xiǎoshí Hànyǔ?|Mỗi ngày Đại Minh học tiếng Trung mấy tiếng?', a:['两 个 小时|liǎng ge xiǎoshí|hai tiếng','一 个 小时|yí ge xiǎoshí|một tiếng','三 个 小时|sān ge xiǎoshí|ba tiếng']},
 {d:['明天 天气 怎么样？|Míngtiān tiānqì zěnmeyàng?|Ngày mai thời tiết thế nào?','上午 阴， 下午 晴， 不 会 下雨。|Shàngwǔ yīn, xiàwǔ qíng, bú huì xià yǔ.|Buổi sáng âm u, buổi chiều nắng, không mưa đâu.'],
  q:'明天 下午 天气 怎么样？|Míngtiān xiàwǔ tiānqì zěnmeyàng?|Chiều mai thời tiết thế nào?', a:['晴|qíng|nắng','阴|yīn|âm u','下雨|xià yǔ|mưa']},
 {d:['小文， 你 姐姐 做 什么 工作？|Xiǎowén, nǐ jiějie zuò shénme gōngzuò?|Tiểu Văn, chị gái bạn làm nghề gì?','她 是 医生， 在 医院 工作。|Tā shì yīshēng, zài yīyuàn gōngzuò.|Chị ấy là bác sĩ, làm ở bệnh viện.'],
  q:'小文 的 姐姐 做 什么 工作？|Xiǎowén de jiějie zuò shénme gōngzuò?|Chị gái Tiểu Văn làm nghề gì?', a:['医生|yīshēng|bác sĩ','老师|lǎoshī|giáo viên','学生|xuésheng|học sinh']},
 {d:['大明， 你 已经 吃 完 饭 了 吗？|Dàmíng, nǐ yǐjīng chī wán fàn le ma?|Đại Minh, bạn ăn cơm xong chưa?','还 没 呢， 我 等 我 妹妹 一起 吃。|Hái méi ne, wǒ děng wǒ mèimei yìqǐ chī.|Chưa, mình đợi em gái cùng ăn.'],
  q:'大明 在 等 谁？|Dàmíng zài děng shéi?|Đại Minh đang đợi ai?', a:['妹妹|mèimei|em gái','弟弟|dìdi|em trai','妈妈|māma|mẹ']},
 {d:['这 个 题 你 会 做 吗？|Zhè ge tí nǐ huì zuò ma?|Câu này bạn có làm được không?','不 会， 我们 去 问 王 老师 吧。|Bú huì, wǒmen qù wèn Wáng lǎoshī ba.|Không, mình đi hỏi cô Vương đi.'],
  q:'他们 要 去 问 谁？|Tāmen yào qù wèn shéi?|Họ định đi hỏi ai?', a:['王 老师|Wáng lǎoshī|cô Vương','同学|tóngxué|bạn học','医生|yīshēng|bác sĩ']}
],

/* Đọc P4: đọc câu, chọn ý đúng cho câu ★. Đáp án đầu tiên đúng. */
R4: [
 {s:'我 每 天 早上 跑步， 晚上 游泳。|Wǒ měi tiān zǎoshang pǎobù, wǎnshang yóuyǒng.|Mỗi sáng tôi chạy bộ, buổi tối đi bơi.', q:'他：|Tā:|Anh ấy:', a:['喜欢 运动|xǐhuan yùndòng|thích thể thao','早上 游泳|zǎoshang yóuyǒng|bơi vào buổi sáng','不 会 游泳|bú huì yóuyǒng|không biết bơi']},
 {s:'我 家 离 学校 很 近， 走路 五 分钟 就 到 了。|Wǒ jiā lí xuéxiào hěn jìn, zǒulù wǔ fēnzhōng jiù dào le.|Nhà tôi gần trường, đi bộ năm phút là tới.', q:'他 家：|Tā jiā:|Nhà anh ấy:', a:['离 学校 不 远|lí xuéxiào bù yuǎn|không xa trường','在 学校 里面|zài xuéxiào lǐmiàn|ở trong trường','离 学校 很 远|lí xuéxiào hěn yuǎn|rất xa trường']},
 {s:'这 件 衣服 很 好看， 但是 太 贵 了， 我 没 买。|Zhè jiàn yīfu hěn hǎokàn, dànshì tài guì le, wǒ méi mǎi.|Cái áo này đẹp, nhưng đắt quá, tôi không mua.', q:'这 件 衣服：|Zhè jiàn yīfu:|Cái áo này:', a:['很 贵|hěn guì|rất đắt','很 便宜|hěn piányi|rất rẻ','不 好看|bù hǎokàn|không đẹp']},
 {s:'大明 的 哥哥 是 医生， 他 每 天 都 很 忙。|Dàmíng de gēge shì yīshēng, tā měi tiān dōu hěn máng.|Anh trai Đại Minh là bác sĩ, ngày nào anh ấy cũng rất bận.', q:'大明 的 哥哥：|Dàmíng de gēge:|Anh trai Đại Minh:', a:['工作 很 忙|gōngzuò hěn máng|công việc rất bận','是 老师|shì lǎoshī|là giáo viên','每 天 都 休息|měi tiān dōu xiūxi|ngày nào cũng nghỉ']},
 {s:'我 昨天 晚上 看 电视 看 到 十 二 点， 今天 早上 七 点 就 起床 了。|Wǒ zuótiān wǎnshang kàn diànshì kàn dào shí\'èr diǎn, jīntiān zǎoshang qī diǎn jiù qǐchuáng le.|Tối qua tôi xem ti vi đến mười hai giờ, sáng nay bảy giờ đã dậy.', q:'他：|Tā:|Anh ấy:', a:['昨天 睡觉 很 晚|zuótiān shuìjiào hěn wǎn|hôm qua ngủ rất muộn','今天 起床 很 晚|jīntiān qǐchuáng hěn wǎn|hôm nay dậy rất muộn','不 看 电视|bú kàn diànshì|không xem ti vi']},
 {s:'小文 的 汉语 说 得 很 好， 但是 汉字 写 得 不 太 好。|Xiǎowén de Hànyǔ shuō de hěn hǎo, dànshì Hànzì xiě de bú tài hǎo.|Tiểu Văn nói tiếng Trung rất tốt, nhưng viết chữ Hán chưa tốt lắm.', q:'小文：|Xiǎowén:|Tiểu Văn:', a:['汉语 说 得 不错|Hànyǔ shuō de búcuò|nói tiếng Trung khá tốt','汉字 写 得 很 好|Hànzì xiě de hěn hǎo|viết chữ Hán rất đẹp','不 会 说 汉语|bú huì shuō Hànyǔ|không biết nói tiếng Trung']},
 {s:'我 有 一 个 妹妹， 她 今年 八 岁， 是 小学生。|Wǒ yǒu yí ge mèimei, tā jīnnián bā suì, shì xiǎoxuéshēng.|Tôi có một em gái, năm nay tám tuổi, là học sinh tiểu học.', q:'他 的 妹妹：|Tā de mèimei:|Em gái anh ấy:', a:['在 上 小学|zài shàng xiǎoxué|đang học tiểu học','是 中学生|shì zhōngxuéshēng|là học sinh trung học','今年 十 八 岁|jīnnián shíbā suì|năm nay mười tám tuổi']},
 {s:'今天 下雨 了， 我 没 去 踢 足球， 在 家 看 书。|Jīntiān xià yǔ le, wǒ méi qù tī zúqiú, zài jiā kàn shū.|Hôm nay trời mưa, tôi không đi đá bóng, ở nhà đọc sách.', q:'他 今天：|Tā jīntiān:|Hôm nay anh ấy:', a:['在 家|zài jiā|ở nhà','去 踢 足球 了|qù tī zúqiú le|đi đá bóng rồi','去 商场 了|qù shāngchǎng le|đi trung tâm thương mại rồi']},
 {s:'我 不 喝 咖啡， 我 喜欢 喝 茶， 红茶、 绿茶 都 喜欢。|Wǒ bù hē kāfēi, wǒ xǐhuan hē chá, hóngchá, lǜchá dōu xǐhuan.|Tôi không uống cà phê, tôi thích uống trà, trà đen hay trà xanh đều thích.', q:'他：|Tā:|Anh ấy:', a:['爱 喝 茶|ài hē chá|thích uống trà','每 天 喝 咖啡|měi tiān hē kāfēi|ngày nào cũng uống cà phê','不 喜欢 红茶|bù xǐhuan hóngchá|không thích trà đen']},
 {s:'王 老师 教 我们 汉语， 她 的 课 很 有意思， 我们 都 喜欢 她。|Wáng lǎoshī jiāo wǒmen Hànyǔ, tā de kè hěn yǒu yìsi, wǒmen dōu xǐhuan tā.|Cô Vương dạy chúng tôi tiếng Trung, giờ học của cô rất thú vị, chúng tôi đều thích cô.', q:'王 老师：|Wáng lǎoshī:|Cô Vương:', a:['是 汉语 老师|shì Hànyǔ lǎoshī|là giáo viên tiếng Trung','上课 没意思|shàngkè méi yìsi|dạy học chán','是 学生|shì xuésheng|là học sinh']},
 {s:'我 的 手机 坏 了， 我 想 买 一 个 新 的。|Wǒ de shǒujī huài le, wǒ xiǎng mǎi yí ge xīn de.|Điện thoại của tôi hỏng rồi, tôi muốn mua một cái mới.', q:'他：|Tā:|Anh ấy:', a:['要 买 手机|yào mǎi shǒujī|định mua điện thoại','买 了 新 电脑|mǎi le xīn diànnǎo|đã mua máy tính mới','手机 很 好|shǒujī hěn hǎo|điện thoại rất tốt']},
 {s:'我们 坐 地铁 去 吧， 地铁 比 公交车 快。|Wǒmen zuò dìtiě qù ba, dìtiě bǐ gōngjiāochē kuài.|Chúng ta đi tàu điện ngầm nhé, tàu điện ngầm nhanh hơn xe buýt.', q:'地铁：|Dìtiě:|Tàu điện ngầm:', a:['比 公交车 快|bǐ gōngjiāochē kuài|nhanh hơn xe buýt','比 公交车 慢|bǐ gōngjiāochē màn|chậm hơn xe buýt','比 出租车 贵|bǐ chūzūchē guì|đắt hơn taxi']},
 {s:'大明 个子 很 高， 他 比 他 爸爸 还 高。|Dàmíng gèzi hěn gāo, tā bǐ tā bàba hái gāo.|Đại Minh rất cao, cậu ấy còn cao hơn bố.', q:'大明：|Dàmíng:|Đại Minh:', a:['比 爸爸 高|bǐ bàba gāo|cao hơn bố','个子 不 高|gèzi bù gāo|không cao','没有 爸爸 高|méiyǒu bàba gāo|không cao bằng bố']},
 {s:'我 已经 来 中国 两 年 了， 我 很 喜欢 这儿。|Wǒ yǐjīng lái Zhōngguó liǎng nián le, wǒ hěn xǐhuan zhèr.|Tôi đến Trung Quốc được hai năm rồi, tôi rất thích nơi này.', q:'他：|Tā:|Anh ấy:', a:['在 中国 两 年 了|zài Zhōngguó liǎng nián le|ở Trung Quốc hai năm rồi','不 喜欢 中国|bù xǐhuan Zhōngguó|không thích Trung Quốc','明天 去 中国|míngtiān qù Zhōngguó|mai đi Trung Quốc']},
 {s:'小文 生病 了， 今天 没 来 上课， 在 家 休息。|Xiǎowén shēngbìng le, jīntiān méi lái shàngkè, zài jiā xiūxi.|Tiểu Văn bị ốm, hôm nay không đến lớp, ở nhà nghỉ.', q:'小文：|Xiǎowén:|Tiểu Văn:', a:['身体 不 舒服|shēntǐ bù shūfu|người không khỏe','来 上课 了|lái shàngkè le|đã đến lớp','在 医院 工作|zài yīyuàn gōngzuò|làm ở bệnh viện']},
 {s:'这 个 饭馆 的 菜 很 好吃， 也 不 贵， 我 经常 来。|Zhè ge fànguǎn de cài hěn hǎochī, yě bú guì, wǒ jīngcháng lái.|Món ăn ở quán này rất ngon, cũng không đắt, tôi hay đến.', q:'这 个 饭馆：|Zhè ge fànguǎn:|Quán ăn này:', a:['菜 不 贵|cài bú guì|món ăn không đắt','人 很 少|rén hěn shǎo|rất ít người','菜 不 好吃|cài bù hǎochī|món ăn không ngon']},
 {s:'我 每 个 星期天 都 跟 爷爷 奶奶 一起 吃 午饭。|Wǒ měi ge xīngqītiān dōu gēn yéye nǎinai yìqǐ chī wǔfàn.|Chủ nhật nào tôi cũng ăn trưa cùng ông bà.', q:'他 星期天：|Tā xīngqītiān:|Chủ nhật anh ấy:', a:['跟 爷爷 奶奶 吃 午饭|gēn yéye nǎinai chī wǔfàn|ăn trưa với ông bà','去 上班|qù shàngbān|đi làm','一 个 人 吃饭|yí ge rén chīfàn|ăn cơm một mình']},
 {s:'我 喜欢 黑色， 我 的 衣服 和 裤子 都 是 黑色 的。|Wǒ xǐhuan hēisè, wǒ de yīfu hé kùzi dōu shì hēisè de.|Tôi thích màu đen, áo và quần của tôi đều màu đen.', q:'他 的 裤子：|Tā de kùzi:|Quần của anh ấy:', a:['是 黑色 的|shì hēisè de|màu đen','是 白色 的|shì báisè de|màu trắng','是 红色 的|shì hóngsè de|màu đỏ']},
 {s:'明天 我 要 去 机场 送 我 姐姐， 她 回 国。|Míngtiān wǒ yào qù jīchǎng sòng wǒ jiějie, tā huí guó.|Ngày mai tôi phải ra sân bay tiễn chị gái, chị ấy về nước.', q:'他 的 姐姐：|Tā de jiějie:|Chị gái anh ấy:', a:['明天 要 坐 飞机|míngtiān yào zuò fēijī|mai sẽ đi máy bay','明天 来 中国|míngtiān lái Zhōngguó|mai đến Trung Quốc','在 机场 工作|zài jīchǎng gōngzuò|làm ở sân bay']},
 {s:'我 在 学校 旁边 的 书店 买 了 两 本 书。|Wǒ zài xuéxiào pángbiān de shūdiàn mǎi le liǎng běn shū.|Tôi mua hai quyển sách ở hiệu sách cạnh trường.', q:'那 个 书店：|Nà ge shūdiàn:|Hiệu sách đó:', a:['在 学校 旁边|zài xuéxiào pángbiān|ở cạnh trường','在 学校 里面|zài xuéxiào lǐmiàn|ở trong trường','离 学校 很 远|lí xuéxiào hěn yuǎn|rất xa trường']},
 {s:'我 的 房间 不 大， 里面 有 床、 桌子 和 椅子。|Wǒ de fángjiān bú dà, lǐmiàn yǒu chuáng, zhuōzi hé yǐzi.|Phòng tôi không to, bên trong có giường, bàn và ghế.', q:'他 的 房间：|Tā de fángjiān:|Phòng anh ấy:', a:['有 桌子|yǒu zhuōzi|có bàn','很 大|hěn dà|rất to','没有 床|méiyǒu chuáng|không có giường']},
 {s:'大明 想 学 游泳， 我 说 星期 六 教 他。|Dàmíng xiǎng xué yóuyǒng, wǒ shuō xīngqīliù jiāo tā.|Đại Minh muốn học bơi, tôi nói thứ bảy sẽ dạy cậu ấy.', q:'大明：|Dàmíng:|Đại Minh:', a:['还 不 会 游泳|hái bú huì yóuyǒng|chưa biết bơi','游泳 游 得 很 快|yóuyǒng yóu de hěn kuài|bơi rất nhanh','是 游泳 老师|shì yóuyǒng lǎoshī|là thầy dạy bơi']},
 {s:'现在 是 下午 三 点， 我 已经 学习 了 两 个 小时。|Xiànzài shì xiàwǔ sān diǎn, wǒ yǐjīng xuéxí le liǎng ge xiǎoshí.|Bây giờ là ba giờ chiều, tôi đã học được hai tiếng.', q:'他：|Tā:|Anh ấy:', a:['一 点 开始 学习|yī diǎn kāishǐ xuéxí|bắt đầu học lúc một giờ','三 点 开始 学习|sān diǎn kāishǐ xuéxí|bắt đầu học lúc ba giờ','学习 了 三 个 小时|xuéxí le sān ge xiǎoshí|đã học ba tiếng']},
 {s:'这 个 词 我 不 懂， 我 想 问 一下儿 老师。|Zhè ge cí wǒ bù dǒng, wǒ xiǎng wèn yíxiàr lǎoshī.|Từ này tôi không hiểu, tôi muốn hỏi thầy một chút.', q:'他：|Tā:|Anh ấy:', a:['要 问 老师|yào wèn lǎoshī|định hỏi thầy','懂 这 个 词|dǒng zhè ge cí|hiểu từ này','是 老师|shì lǎoshī|là thầy giáo']},
 {s:'我 妈妈 做 的 饭 非常 好吃， 我 最 喜欢 她 做 的 鱼。|Wǒ māma zuò de fàn fēicháng hǎochī, wǒ zuì xǐhuan tā zuò de yú.|Mẹ tôi nấu cơm rất ngon, tôi thích nhất món cá mẹ làm.', q:'他：|Tā:|Anh ấy:', a:['爱 吃 妈妈 做 的 鱼|ài chī māma zuò de yú|thích ăn cá mẹ làm','不 喜欢 吃 鱼|bù xǐhuan chī yú|không thích ăn cá','每 天 做饭|měi tiān zuòfàn|ngày nào cũng nấu cơm']}
],

/* Viết P1: chọn bộ phận (A–F) để thành chữ đúng. chữ|bộ phận cho sẵn|bộ phận cần chọn|vị trí phần cần chọn (R: bên phải, B: bên dưới, I: bên trong)|từ chứa chữ|pinyin của từ.
   Chữ đều thuộc 100 书写字 HSK 1–2. Cách tách chữ là cách tách thông dụng khi dạy viết, chưa đối chiếu với bảng tách chữ chính thức. */
W1: `什|亻|十|R|什么|shén me
他|亻|也|R|他们|tā men
们|亻|门|R|我们|wǒ men
你|亻|尔|R|你好|nǐ hǎo
妈|女|马|R|妈妈|mā ma
姐|女|且|R|姐姐|jiě jie
她|女|也|R|她们|tā men
好|女|子|R|好吃|hǎo chī
吗|口|马|R|好吗|hǎo ma
汉|氵|又|R|汉字|hàn zì
语|讠|吾|R|汉语|hàn yǔ
说|讠|兑|R|说话|shuō huà
时|日|寸|R|时间|shí jiān
对|又|寸|R|对不起|duì bu qǐ
和|禾|口|R|和|hé
现|王|见|R|现在|xiàn zài
打|扌|丁|R|打车|dǎ chē
男|田|力|B|男孩儿|nán háir
字|宀|子|B|名字|míng zi
岁|山|夕|B|几岁|jǐ suì
爸|父|巴|B|爸爸|bà ba
点|占|灬|B|几点|jǐ diǎn
要|覀|女|B|不要|bú yào
哥|可|可|B|哥哥|gē ge
名|夕|口|B|名字|míng zi
多|夕|夕|B|多少|duō shao
分|八|刀|B|分钟|fēn zhōng
间|门|日|I|房间|fáng jiān
国|囗|玉|I|中国|zhōng guó
这|辶|文|I|这个|zhè ge
过|辶|寸|I|过来|guò lai
边|辶|力|I|旁边|páng biān`,

/* Viết P2: viết chữ Hán vào chỗ trống theo pinyin. Chữ cần viết đặt trong [ ], pinyin của chữ đó đặt trong [ ].
   Chữ cần viết thuộc 100 书写字; tránh chữ đồng âm dễ lẫn trong cùng ngữ cảnh (他/她, 在/再…). */
W2: `我 [爸]爸 是 医生。|wǒ [bà]ba shì yīshēng.|Bố tôi là bác sĩ.
你 今年 几 [岁]？|nǐ jīnnián jǐ [suì]?|Năm nay bạn mấy tuổi?
我 想 [去] 中国 旅游。|wǒ xiǎng [qù] Zhōngguó lǚyóu.|Tôi muốn đi Trung Quốc du lịch.
他 在 [学]校 等 你。|tā zài [xué]xiào děng nǐ.|Anh ấy đợi bạn ở trường.
我 家 有 [四] 口 人。|wǒ jiā yǒu [sì] kǒu rén.|Nhà tôi có bốn người.
这 本 [书] 很 有意思。|zhè běn [shū] hěn yǒu yìsi.|Quyển sách này rất hay.
我 每 天 [写] 汉字。|wǒ měi tiān [xiě] Hànzì.|Ngày nào tôi cũng viết chữ Hán.
现在 [几] 点？|xiànzài [jǐ] diǎn?|Bây giờ là mấy giờ?
小文 是 我 的 [同]学。|Xiǎowén shì wǒ de [tóng]xué.|Tiểu Văn là bạn học của tôi.
我 [爱] 我 的 家人。|wǒ [ài] wǒ de jiārén.|Tôi yêu gia đình tôi.
他 [说] 汉语 说 得 很 好。|tā [shuō] Hànyǔ shuō de hěn hǎo.|Anh ấy nói tiếng Trung rất giỏi.
我 [哥]哥 比 我 高。|wǒ [gē]ge bǐ wǒ gāo.|Anh trai tôi cao hơn tôi.
你 叫 什么 [名]字？|nǐ jiào shénme [míng]zi?|Bạn tên là gì?
我们 [中]午 一起 吃饭 吧。|wǒmen [zhōng]wǔ yìqǐ chīfàn ba.|Trưa nay chúng ta cùng ăn cơm nhé.
你 [会] 游泳 吗？|nǐ [huì] yóuyǒng ma?|Bạn có biết bơi không?
明天 是 星期 [六]。|míngtiān shì xīngqī[liù].|Ngày mai là thứ bảy.
我 [妈]妈 做 的 饭 很 好吃。|wǒ [mā]ma zuò de fàn hěn hǎochī.|Cơm mẹ tôi nấu rất ngon.
这 条 裤子 太 [长] 了。|zhè tiáo kùzi tài [cháng] le.|Cái quần này dài quá.
他 是 我 的 [男]朋友。|tā shì wǒ de [nán] péngyou.|Anh ấy là bạn trai của tôi.
你 [现]在 在 哪儿？|nǐ [xiàn]zài zài nǎr?|Bây giờ bạn đang ở đâu?
我 [今]天 很 忙。|wǒ [jīn]tiān hěn máng.|Hôm nay tôi rất bận.
你 [有] 几 个 姐姐？|nǐ [yǒu] jǐ ge jiějie?|Bạn có mấy chị gái?
我们 [下]午 去 商场。|wǒmen [xià]wǔ qù shāngchǎng.|Buổi chiều chúng tôi đi trung tâm thương mại.
他 [很] 喜欢 踢 足球。|tā [hěn] xǐhuan tī zúqiú.|Anh ấy rất thích đá bóng.
我 [没] 去 过 中国。|wǒ [méi] qù guo Zhōngguó.|Tôi chưa từng đến Trung Quốc.
这 个 [字] 怎么 写？|zhè ge [zì] zěnme xiě?|Chữ này viết thế nào?
我 [工]作 很 忙。|wǒ [gōng]zuò hěn máng.|Công việc của tôi rất bận.
你 说 得 [对]。|nǐ shuō de [duì].|Bạn nói đúng.
[为]什么 你 不 去？|[wèi] shénme nǐ bú qù?|Tại sao bạn không đi?
我 [可]以 进来 吗？|wǒ [kě]yǐ jìnlai ma?|Tôi vào được không?
我 在 [家] 休息。|wǒ zài [jiā] xiūxi.|Tôi nghỉ ở nhà.
爷爷 今年 [八] 十 岁 了。|yéye jīnnián [bā]shí suì le.|Năm nay ông nội tám mươi tuổi.`,

/* Đọc P2: chọn từ (A–F) điền vào chỗ trống. Từ cần điền đặt trong [ ] ở cả chữ và pinyin.
   loại|câu|pinyin|nghĩa|từ khác cũng đặt được vào chỗ trống (không cho vào cùng bộ đề).
   Sáu từ của một bộ đề thuộc sáu loại khác nhau để mỗi chỗ trống chỉ hợp một từ. */
R2: `n|我 头 疼， 想 去 [医院] 看病。|wǒ tóu téng, xiǎng qù [yīyuàn] kànbìng.|Tôi đau đầu, muốn đi bệnh viện khám.|
n|他 每 天 坐 [公交车] 去 上班。|tā měi tiān zuò [gōngjiāochē] qù shàngbān.|Hằng ngày anh ấy đi xe buýt đi làm.|
n|我 想 喝 一 杯 [咖啡]。|wǒ xiǎng hē yì bēi [kāfēi].|Tôi muốn uống một cốc cà phê.|
n|我 的 [手表] 是 妈妈 送 的。|wǒ de [shǒubiǎo] shì māma sòng de.|Đồng hồ của tôi là mẹ tặng.|
n|你 的 [眼睛] 很 漂亮。|nǐ de [yǎnjing] hěn piàoliang.|Mắt bạn rất đẹp.|
v|我 不 会 [游泳]， 你 能 教 我 吗？|wǒ bú huì [yóuyǒng], nǐ néng jiāo wǒ ma?|Tôi không biết bơi, bạn dạy tôi được không?|
v|你 [等] 我 一下儿， 我 五 分钟 就 来。|nǐ [děng] wǒ yíxiàr, wǒ wǔ fēnzhōng jiù lái.|Bạn đợi tôi một chút, năm phút nữa tôi tới.|
v|这 个 词 我 不 [懂]， 老师 再 说 一 次 吧。|zhè ge cí wǒ bù [dǒng], lǎoshī zài shuō yí cì ba.|Từ này em không hiểu, thầy nói lại lần nữa ạ.|
v|我 来 [介绍] 一下儿， 这 是 我 的 朋友 大明。|wǒ lái [jièshào] yíxiàr, zhè shì wǒ de péngyou Dàmíng.|Để tôi giới thiệu một chút, đây là bạn tôi Đại Minh.|
v|他 [送] 我 一 块 手表。|tā [sòng] wǒ yí kuài shǒubiǎo.|Anh ấy tặng tôi một chiếc đồng hồ.|
a|这 件 衣服 太 [贵] 了， 便宜 一点儿 吧。|zhè jiàn yīfu tài [guì] le, piányi yìdiǎnr ba.|Cái áo này đắt quá, rẻ hơn một chút đi.|
a|我 今天 很 [累]， 想 早 一点儿 睡觉。|wǒ jīntiān hěn [lèi], xiǎng zǎo yìdiǎnr shuìjiào.|Hôm nay tôi rất mệt, muốn đi ngủ sớm một chút.|
a|他 跑 得 很 [快]。|tā pǎo de hěn [kuài].|Anh ấy chạy rất nhanh.|
a|你 家 离 学校 [远] 吗？|nǐ jiā lí xuéxiào [yuǎn] ma?|Nhà bạn có xa trường không?|
m|我 买 了 一 [条] 裤子。|wǒ mǎi le yì [tiáo] kùzi.|Tôi mua một cái quần.|
m|我 去 过 中国 两 [次]。|wǒ qù guo Zhōngguó liǎng [cì].|Tôi đã đến Trung Quốc hai lần.|
m|我们 班 有 二 十 [名] 学生。|wǒmen bān yǒu èrshí [míng] xuésheng.|Lớp chúng tôi có hai mươi học sinh.|
m|王 老师 是 一 [位] 好 老师。|Wáng lǎoshī shì yí [wèi] hǎo lǎoshī.|Cô Vương là một cô giáo tốt.|
adv|我 [已经] 吃 完 饭 了。|wǒ [yǐjīng] chī wán fàn le.|Tôi đã ăn cơm xong rồi.|
adv|他 [经常] 去 那 个 饭馆 吃饭。|tā [jīngcháng] qù nà ge fànguǎn chīfàn.|Anh ấy hay đến quán đó ăn cơm.|
adv|我 [最] 喜欢 踢 足球。|wǒ [zuì] xǐhuan tī zúqiú.|Tôi thích đá bóng nhất.|
adv|你 [别] 走， 我们 一起 吃饭 吧。|nǐ [bié] zǒu, wǒmen yìqǐ chīfàn ba.|Bạn đừng đi, chúng ta cùng ăn cơm nhé.|
p|我 家 [离] 学校 很 近。|wǒ jiā [lí] xuéxiào hěn jìn.|Nhà tôi gần trường.|
p|你 [往] 前 走， 就 到 了。|nǐ [wǎng] qián zǒu, jiù dào le.|Bạn đi thẳng về phía trước là tới.|
p|我 想 [跟] 你 一起 去。|wǒ xiǎng [gēn] nǐ yìqǐ qù.|Tôi muốn đi cùng bạn.|等 送
p|他 [比] 我 高。|tā [bǐ] wǒ gāo.|Anh ấy cao hơn tôi.|
c|我 没 去 上课， [因为] 我 生病 了。|wǒ méi qù shàngkè, [yīnwèi] wǒ shēngbìng le.|Tôi không đi học vì tôi bị ốm.|
c|我 很 想 去， [但是] 我 没有 时间。|wǒ hěn xiǎng qù, [dànshì] wǒ méiyǒu shíjiān.|Tôi rất muốn đi, nhưng tôi không có thời gian.|
c|这 个 饭馆 [虽然] 很 小， 但是 菜 很 好吃。|zhè ge fànguǎn [suīrán] hěn xiǎo, dànshì cài hěn hǎochī.|Quán ăn này tuy nhỏ, nhưng món ăn rất ngon.|已经
t|今天 [下午] 我 有 课。|jīntiān [xiàwǔ] wǒ yǒu kè.|Chiều nay tôi có tiết học.|
t|现在 是 [晚上] 八 点。|xiànzài shì [wǎnshang] bā diǎn.|Bây giờ là tám giờ tối.|`,

/* Nghe P2 (hội thoại 2 lượt nối với hình A–F), bổ sung cho bài khóa HSK 2. Mỗi hội thoại có đúng một từ có hình. */
DLG: [
 ['你 喜欢 什么 运动？|nǐ xǐhuan shénme yùndòng?|Bạn thích môn thể thao nào?','我 喜欢 打 篮球。|wǒ xǐhuan dǎ lánqiú.|Tôi thích chơi bóng rổ.'],
 ['你 想 喝 什么？|nǐ xiǎng hē shénme?|Bạn muốn uống gì?','给 我 一 杯 奶茶 吧。|gěi wǒ yì bēi nǎichá ba.|Cho tôi một cốc trà sữa nhé.'],
 ['你 的 手表 真 好看！|nǐ de shǒubiǎo zhēn hǎokàn!|Đồng hồ của bạn đẹp quá!','谢谢， 是 我 爸爸 送 的。|xièxie, shì wǒ bàba sòng de.|Cảm ơn, là bố tôi tặng.'],
 ['你 怎么 去 公司？|nǐ zěnme qù gōngsī?|Bạn đến công ty bằng gì?','我 坐 地铁 去。|wǒ zuò dìtiě qù.|Tôi đi tàu điện ngầm.'],
 ['这 条 鱼 多少 钱？|zhè tiáo yú duōshao qián?|Con cá này bao nhiêu tiền?','三 十 块。|sānshí kuài.|Ba mươi tệ.'],
 ['你 哪儿 不 舒服？|nǐ nǎr bù shūfu?|Bạn khó chịu ở đâu?','我 眼睛 疼。|wǒ yǎnjing téng.|Tôi đau mắt.'],
 ['下午 我们 去 游泳 吧。|xiàwǔ wǒmen qù yóuyǒng ba.|Chiều nay chúng ta đi bơi nhé.','好 啊， 几 点 去？|hǎo a, jǐ diǎn qù?|Được đấy, mấy giờ đi?'],
 ['你 要 买 什么？|nǐ yào mǎi shénme?|Bạn muốn mua gì?','我 想 买 一 条 裤子。|wǒ xiǎng mǎi yì tiáo kùzi.|Tôi muốn mua một cái quần.'],
 ['你 看， 那 只 鸟 真 漂亮！|nǐ kàn, nà zhī niǎo zhēn piàoliang!|Bạn xem, con chim kia đẹp quá!','是 啊， 它 是 绿色 的。|shì a, tā shì lǜsè de.|Đúng thế, nó màu xanh lá.'],
 ['你 生病 了， 要 吃 药。|nǐ shēngbìng le, yào chī yào.|Bạn ốm rồi, phải uống thuốc.','好， 我 现在 就 吃。|hǎo, wǒ xiànzài jiù chī.|Được, tôi uống ngay bây giờ.'],
 ['明天 天气 怎么样？|míngtiān tiānqì zěnmeyàng?|Ngày mai thời tiết thế nào?','明天 是 晴 天。|míngtiān shì qíng tiān.|Ngày mai trời nắng.'],
 ['你 会 跳舞 吗？|nǐ huì tiàowǔ ma?|Bạn biết nhảy không?','会， 我 很 喜欢 跳舞。|huì, wǒ hěn xǐhuan tiàowǔ.|Biết, tôi rất thích nhảy.'],
 ['这 是 谁 的 笔？|zhè shì shéi de bǐ?|Đây là bút của ai?','是 我 的， 谢谢 你。|shì wǒ de, xièxie nǐ.|Của tôi, cảm ơn bạn.'],
 ['你 每 天 早上 做 什么？|nǐ měi tiān zǎoshang zuò shénme?|Mỗi sáng bạn làm gì?','我 去 跑步。|wǒ qù pǎobù.|Tôi đi chạy bộ.'],
 ['我们 坐 公交车 去 吧。|wǒmen zuò gōngjiāochē qù ba.|Chúng ta đi xe buýt nhé.','好， 车站 就 在 前面。|hǎo, chēzhàn jiù zài qiánmiàn.|Được, bến xe ở ngay phía trước.'],
 ['你 的 生日 是 哪 天？|nǐ de shēngrì shì nǎ tiān?|Sinh nhật bạn là ngày nào?','下 个 星期 六， 你 来 吧。|xià ge xīngqīliù, nǐ lái ba.|Thứ bảy tuần sau, bạn đến nhé.'],
 ['你 喜欢 踢 足球 吗？|nǐ xǐhuan tī zúqiú ma?|Bạn có thích đá bóng không?','很 喜欢， 我 每 个 星期天 都 踢。|hěn xǐhuan, wǒ měi ge xīngqītiān dōu tī.|Rất thích, chủ nhật nào tôi cũng đá.'],
 ['今天 天气 怎么样？|jīntiān tiānqì zěnmeyàng?|Hôm nay thời tiết thế nào?','阴 天， 有点儿 冷。|yīn tiān, yǒudiǎnr lěng.|Trời âm u, hơi lạnh.'],
 ['你们 住 在 哪儿？|nǐmen zhù zài nǎr?|Các bạn ở đâu?','住 在 前面 的 酒店。|zhù zài qiánmiàn de jiǔdiàn.|Ở khách sạn phía trước.'],
 ['你 喝 咖啡 吗？|nǐ hē kāfēi ma?|Bạn có uống cà phê không?','不 喝， 我 喝 了 晚上 睡 不 好。|bù hē, wǒ hē le wǎnshang shuì bu hǎo.|Không, tôi uống vào thì tối ngủ không ngon.'],
 ['这 是 你 的 新 手机 吗？|zhè shì nǐ de xīn shǒujī ma?|Đây là điện thoại mới của bạn à?','是， 昨天 买 的。|shì, zuótiān mǎi de.|Ừ, mua hôm qua.'],
 ['你 爷爷 身体 好 吗？|nǐ yéye shēntǐ hǎo ma?|Ông nội bạn có khỏe không?','很 好， 他 每 天 都 运动。|hěn hǎo, tā měi tiān dōu yùndòng.|Rất khỏe, ngày nào ông cũng tập thể dục.'],
 ['门票 贵 吗？|ménpiào guì ma?|Vé vào cửa có đắt không?','不 贵， 五 十 块。|bú guì, wǔshí kuài.|Không đắt, năm mươi tệ.']
],

/* Nghe P1 và Đọc P1: câu đơn có đúng một từ có hình, bổ sung cho câu mẫu và bài khóa HSK 2. */
SENT: [
 '我 每 个 星期 六 都 去 游泳。|wǒ měi ge xīngqīliù dōu qù yóuyǒng.|Thứ bảy nào tôi cũng đi bơi.',
 '大明 篮球 打 得 很 好。|Dàmíng lánqiú dǎ de hěn hǎo.|Đại Minh chơi bóng rổ rất giỏi.',
 '我 妈妈 送 我 一 块 手表。|wǒ māma sòng wǒ yí kuài shǒubiǎo.|Mẹ tặng tôi một chiếc đồng hồ.',
 '下 个 星期 我 坐 飞机 去 中国。|xià ge xīngqī wǒ zuò fēijī qù Zhōngguó.|Tuần sau tôi đi máy bay sang Trung Quốc.',
 '我 的 裤子 是 黑色 的。|wǒ de kùzi shì hēisè de.|Quần của tôi màu đen.',
 '他 头 疼， 要 去 医院 看病。|tā tóu téng, yào qù yīyuàn kànbìng.|Anh ấy đau đầu, phải đi bệnh viện khám.',
 '我 早上 喝 了 一 杯 牛奶。|wǒ zǎoshang hē le yì bēi niúnǎi.|Sáng nay tôi uống một cốc sữa.',
 '今天 下雨 了， 我们 别 出去 了。|jīntiān xià yǔ le, wǒmen bié chūqu le.|Hôm nay mưa rồi, chúng ta đừng ra ngoài nữa.',
 '我 家 的 猫 很 小， 是 白色 的。|wǒ jiā de māo hěn xiǎo, shì báisè de.|Con mèo nhà tôi rất nhỏ, màu trắng.',
 '我 早饭 吃 了 两 个 鸡蛋。|wǒ zǎofàn chī le liǎng ge jīdàn.|Bữa sáng tôi ăn hai quả trứng.',
 '他 每 天 坐 地铁 去 上班。|tā měi tiān zuò dìtiě qù shàngbān.|Hằng ngày anh ấy đi tàu điện ngầm đi làm.',
 '王 老师 在 教室 里 写 汉字。|Wáng lǎoshī zài jiàoshì li xiě Hànzì.|Cô Vương đang viết chữ Hán trong lớp.',
 '这 个 饭馆 的 饺子 很 好吃。|zhè ge fànguǎn de jiǎozi hěn hǎochī.|Sủi cảo ở quán này rất ngon.',
 '我 的 电脑 坏 了。|wǒ de diànnǎo huài le.|Máy tính của tôi hỏng rồi.',
 '那 个 小孩儿 在 跳舞。|nà ge xiǎoháir zài tiàowǔ.|Đứa bé kia đang nhảy.',
 '我 每 天 晚上 都 看 一会儿 电视。|wǒ měi tiān wǎnshang dōu kàn yíhuìr diànshì.|Tối nào tôi cũng xem ti vi một lúc.',
 '我 姐姐 是 医生。|wǒ jiějie shì yīshēng.|Chị gái tôi là bác sĩ.'
],

/* Đọc P3: câu hỏi – câu trả lời, bổ sung cho bài khóa HSK 2. Phần tử thứ ba là loại câu hỏi:
   hai câu hỏi cùng loại không vào cùng một nhóm, để mỗi câu hỏi chỉ hợp một câu trả lời. */
QA: [
 ['你 为什么 没 来 上课？|nǐ wèi shénme méi lái shàngkè?|Sao bạn không đến lớp?','因为 我 生病 了。|yīnwèi wǒ shēngbìng le.|Vì tôi bị ốm.','why'],
 ['你 会 游泳 吗？|nǐ huì yóuyǒng ma?|Bạn biết bơi không?','会， 我 游 得 很 快。|huì, wǒ yóu de hěn kuài.|Biết, tôi bơi rất nhanh.','state'],
 ['你 家 离 学校 远 吗？|nǐ jiā lí xuéxiào yuǎn ma?|Nhà bạn có xa trường không?','不 远， 走路 十 分钟。|bù yuǎn, zǒulù shí fēnzhōng.|Không xa, đi bộ mười phút.','state'],
 ['你 喜欢 什么 颜色？|nǐ xǐhuan shénme yánsè?|Bạn thích màu gì?','我 喜欢 红色。|wǒ xǐhuan hóngsè.|Tôi thích màu đỏ.','what'],
 ['这 条 裤子 怎么样？|zhè tiáo kùzi zěnmeyàng?|Cái quần này thế nào?','太 长 了。|tài cháng le.|Dài quá.','how2'],
 ['你 哪儿 不 舒服？|nǐ nǎr bù shūfu?|Bạn khó chịu ở đâu?','我 头 疼。|wǒ tóu téng.|Tôi đau đầu.','ill'],
 ['你 什么 时候 去 旅游？|nǐ shénme shíhou qù lǚyóu?|Khi nào bạn đi du lịch?','下 个 月。|xià ge yuè.|Tháng sau.','time'],
 ['你 的 爱好 是 什么？|nǐ de àihào shì shénme?|Sở thích của bạn là gì?','我 喜欢 画 画。|wǒ xǐhuan huà huà.|Tôi thích vẽ tranh.','what'],
 ['你 怎么 去 机场？|nǐ zěnme qù jīchǎng?|Bạn ra sân bay bằng gì?','我 打车 去。|wǒ dǎchē qù.|Tôi bắt taxi đi.','how'],
 ['你 吃 完 饭 了 吗？|nǐ chī wán fàn le ma?|Bạn ăn cơm xong chưa?','还 没 呢。|hái méi ne.|Chưa.','state'],
 ['你 去 过 中国 吗？|nǐ qù guo Zhōngguó ma?|Bạn đã từng đến Trung Quốc chưa?','去 过 两 次。|qù guo liǎng cì.|Đã đến hai lần.','state'],
 ['你 姓 什么？|nǐ xìng shénme?|Bạn họ gì?','我 姓 王。|wǒ xìng Wáng.|Tôi họ Vương.','name'],
 ['你 有 几 个 哥哥？|nǐ yǒu jǐ ge gēge?|Bạn có mấy anh trai?','我 有 一 个 哥哥。|wǒ yǒu yí ge gēge.|Tôi có một anh trai.','num'],
 ['你 喝 咖啡 还是 喝 茶？|nǐ hē kāfēi háishi hē chá?|Bạn uống cà phê hay uống trà?','喝 茶 吧。|hē chá ba.|Uống trà đi.','choice'],
 ['王 老师 在 哪儿？|Wáng lǎoshī zài nǎr?|Cô Vương ở đâu?','她 在 教室 里。|tā zài jiàoshì li.|Cô ấy ở trong lớp.','place'],
 ['明天 天气 怎么样？|míngtiān tiānqì zěnmeyàng?|Ngày mai thời tiết thế nào?','明天 是 晴 天。|míngtiān shì qíng tiān.|Ngày mai trời nắng.','how2'],
 ['谁 教 你们 汉语？|shéi jiāo nǐmen Hànyǔ?|Ai dạy các bạn tiếng Trung?','王 老师。|Wáng lǎoshī.|Cô Vương.','who'],
 ['你 的 手表 是 新 的 吗？|nǐ de shǒubiǎo shì xīn de ma?|Đồng hồ của bạn mới à?','是， 是 我 姐姐 送 我 的。|shì, shì wǒ jiějie sòng wǒ de.|Đúng, là chị gái tặng tôi.','state'],
 ['你 每 天 几 点 起床？|nǐ měi tiān jǐ diǎn qǐchuáng?|Hằng ngày bạn dậy lúc mấy giờ?','六 点 半。|liù diǎn bàn.|Sáu giờ rưỡi.','time'],
 ['你 能 帮 我 一下儿 吗？|nǐ néng bāng wǒ yíxiàr ma?|Bạn giúp tôi một chút được không?','好 啊， 什么 事？|hǎo a, shénme shì?|Được thôi, việc gì thế?','state'],
 ['你 怎么 了？|nǐ zěnme le?|Bạn làm sao thế?','我 眼睛 有点儿 疼。|wǒ yǎnjing yǒudiǎnr téng.|Mắt tôi hơi đau.','ill']
]
};
