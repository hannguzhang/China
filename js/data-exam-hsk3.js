/* Dữ liệu cho đề thi thử HSK 3 (70 câu, js/exam-hsk3.js), bước 6 HSK 3 đợt 4 (11/12/2026).
   Nội dung do Claude soạn, CHƯA có giáo viên bản ngữ duyệt. Chỉ dùng từ thuộc từ vựng thi HSK 1–3 của đề cương
   (thẻ cap30 = 1, 2 hoặc 3), tên riêng 大明, 小文, 王 và số đếm. Kiểm tra bằng tools/kiem-tra-de-hsk3.py.
   Dạng đề theo 《新版HSK（1-6级）考试结构与样题示例》 (汉考国际, 12/2025), phần cấp 3; không chép câu mẫu của tài liệu.
   Mỗi câu: chữ (các từ cách nhau bằng dấu cách)|pinyin|nghĩa. Đề nghe chỉ có một giọng đọc nên câu hỏi dùng tên riêng.
   Đáp án đứng đầu (dòng +) là đáp án đúng; web tự xáo trộn. Mỗi kho có nhiều hơn số câu của một đề để mỗi lần thi một khác. */
window.EXAM3 = {
/* 书写字 HSK 3 của đề cương (mục "HSK（三级）书写字", 150 chữ, chép từ PDF và đếm đủ số thứ tự 1–150). Viết P1 chỉ hỏi các chữ này. */
SHUXIE: '安把般板办饱报北被必变冰才参草层查差成城除处春答带单当灯典调定丢冬段而耳发法方放风复该干刚更共故瓜海合河护化换活或级急加假讲角饺节结借斤净久句卡渴刻空哭礼李力练凉马毛目南难努怕胖片平瓶其汽且轻秋求区全如伞山勺声实适收受树特挺图闻务物夏相香响向心信行须选牙言羊阳养业页音饮应用又于育咱张者直纸种重主助总',

/* Nghe P1 (câu 1–10): hội thoại 2 lượt, chọn hình A–F. Mỗi dòng: từ có hình|A|py|nghĩa|B|py|nghĩa.
   Mỗi hội thoại chứa đúng một từ có hình trong kho này. */
L1: `西瓜|夏天 到 了， 我们 买 个 西瓜 吧。|xiàtiān dào le, wǒmen mǎi ge xīguā ba.|Mùa hè đến rồi, mình mua quả dưa hấu đi.|好， 买 一 个 大 的。|hǎo, mǎi yí ge dà de.|Được, mua một quả to.
香蕉|你 早上 吃 什么 了？|nǐ zǎoshang chī shénme le?|Sáng nay bạn ăn gì?|只 吃 了 两 个 香蕉。|zhǐ chī le liǎng ge xiāngjiāo.|Chỉ ăn hai quả chuối.
蛋糕|今天 是 你 的 生日， 这 个 蛋糕 送 给 你。|jīntiān shì nǐ de shēngrì, zhè ge dàngāo sòng gěi nǐ.|Hôm nay là sinh nhật bạn, chiếc bánh kem này tặng bạn.|太 谢谢 你 了！|tài xièxie nǐ le!|Cảm ơn bạn nhiều!
自行车|你 每 天 怎么 去 学校？|nǐ měi tiān zěnme qù xuéxiào?|Hằng ngày bạn đến trường bằng gì?|骑 自行车， 二十 分钟 就 到。|qí zìxíngchē, èrshí fēnzhōng jiù dào.|Đi xe đạp, hai mươi phút là tới.
伞|外面 下雨 了， 你 带 伞 了 吗？|wàimiàn xiàyǔ le, nǐ dài sǎn le ma?|Bên ngoài mưa rồi, bạn mang ô chưa?|带 了， 在 我 的 书包 里。|dài le, zài wǒ de shūbāo li.|Mang rồi, ở trong cặp của tôi.
电梯|电梯 坏 了 吗？|diàntī huài le ma?|Thang máy hỏng à?|没 坏， 人 太 多， 我们 等 一下儿 吧。|méi huài, rén tài duō, wǒmen děng yíxiàr ba.|Không hỏng, đông người quá, mình đợi chút đi.
护照|请 给 我 看 一下儿 你 的 护照。|qǐng gěi wǒ kàn yíxiàr nǐ de hùzhào.|Vui lòng cho tôi xem hộ chiếu của anh.|好 的， 在 这儿。|hǎo de, zài zhèr.|Vâng, đây ạ.
相机|你 的 相机 真 漂亮， 是 新 买 的 吗？|nǐ de xiàngjī zhēn piàoliang, shì xīn mǎi de ma?|Máy ảnh của bạn đẹp thật, mới mua à?|不 是， 是 我 爸爸 送 我 的。|bú shì, shì wǒ bàba sòng wǒ de.|Không, bố tôi tặng.
牙刷|我 忘记 带 牙刷 了。|wǒ wàngjì dài yáshuā le.|Tôi quên mang bàn chải đánh răng rồi.|没关系， 宾馆 里 有。|méi guānxi, bīnguǎn li yǒu.|Không sao, trong khách sạn có.
筷子|你 会 用 筷子 吗？|nǐ huì yòng kuàizi ma?|Bạn biết dùng đũa không?|会， 我 是 在 中国 学 的。|huì, wǒ shì zài Zhōngguó xué de.|Biết, tôi học ở Trung Quốc.
羽毛球|下午 我们 去 打 羽毛球， 你 来 吗？|xiàwǔ wǒmen qù dǎ yǔmáoqiú, nǐ lái ma?|Chiều nay bọn mình đi đánh cầu lông, bạn đến không?|好 啊， 我 三 点 到。|hǎo a, wǒ sān diǎn dào.|Được, ba giờ mình tới.
大熊猫|动物园 里 你 最 喜欢 什么 动物？|dòngwùyuán li nǐ zuì xǐhuan shénme dòngwù?|Ở vườn thú bạn thích con gì nhất?|当然 是 大熊猫， 太 可爱 了。|dāngrán shì dàxióngmāo, tài kě'ài le.|Đương nhiên là gấu trúc, đáng yêu quá.
船|我们 坐 船 去 吧？|wǒmen zuò chuán qù ba?|Mình đi thuyền nhé?|好， 坐 船 很 有意思。|hǎo, zuò chuán hěn yǒu yìsi.|Được, đi thuyền rất thú vị.
月亮|今天 晚上 的 月亮 真 漂亮！|jīntiān wǎnshang de yuèliang zhēn piàoliang!|Trăng tối nay đẹp thật!|是 啊， 我们 在 外面 坐 一会儿 吧。|shì a, wǒmen zài wàimiàn zuò yíhuìr ba.|Đúng vậy, mình ngồi ngoài này một lát đi.
啤酒|你 喝 什么？ 啤酒 还是 饮料？|nǐ hē shénme? píjiǔ háishi yǐnliào?|Bạn uống gì? Bia hay nước ngọt?|我 要 开车， 不 能 喝 啤酒。|wǒ yào kāichē, bù néng hē píjiǔ.|Tôi phải lái xe, không uống bia được.
裙子|这 条 裙子 怎么样？|zhè tiáo qúnzi zěnmeyàng?|Chiếc váy này thế nào?|颜色 很 好看， 你 穿 很 合适。|yánsè hěn hǎokàn, nǐ chuān hěn héshì.|Màu rất đẹp, bạn mặc rất hợp.
耳机|你 怎么 不 回答 我？|nǐ zěnme bù huídá wǒ?|Sao bạn không trả lời tôi?|对不起， 我 在 用 耳机 听 音乐， 没 听见。|duìbuqǐ, wǒ zài yòng ěrjī tīng yīnyuè, méi tīngjiàn.|Xin lỗi, tôi đang nghe nhạc bằng tai nghe, không nghe thấy.
地图|我们 是 不 是 走 错 了？|wǒmen shì bu shì zǒu cuò le?|Có phải chúng ta đi nhầm rồi không?|别 着急， 我 看 一下儿 地图。|bié zháojí, wǒ kàn yíxiàr dìtú.|Đừng vội, để tôi xem bản đồ.
冰激凌|天 太 热 了， 我 想 吃 冰激凌。|tiān tài rè le, wǒ xiǎng chī bīngjīlíng.|Trời nóng quá, tôi muốn ăn kem.|我 也 想， 我们 去 买 吧。|wǒ yě xiǎng, wǒmen qù mǎi ba.|Tôi cũng muốn, mình đi mua đi.
洗澡|大明 呢？|Dàmíng ne?|Đại Minh đâu?|他 在 洗澡， 你 等 一会儿 再 打 电话 吧。|tā zài xǐzǎo, nǐ děng yíhuìr zài dǎ diànhuà ba.|Cậu ấy đang tắm, lát nữa bạn gọi lại nhé.
`,

/* Nghe P2 (câu 11–15: hội thoại 2 lượt; câu 16–20: hội thoại 4 lượt) và Nghe P3 (câu 21–30: đoạn độc thoại).
   Khối "## hoi2", "## hoi4" hoặc "## cau"; dòng lời: A|chữ|pinyin|nghĩa (cau: |chữ|pinyin|nghĩa);
   "? câu hỏi|py|nghĩa"; "+ đáp án đúng|py|nghĩa"; "- đáp án sai|py|nghĩa" ×2. */
NGHE: `
## hoi2
A|小文， 你 怎么 还 没 吃饭？|Xiǎo Wén, nǐ zěnme hái méi chīfàn?|Tiểu Văn, sao bạn còn chưa ăn cơm?
B|我 刚才 吃 了 一 个 面包， 现在 不 饿。|wǒ gāngcái chī le yí ge miànbāo, xiànzài bú è.|Vừa nãy tôi ăn một cái bánh mì, giờ không đói.
? 小文 为什么 不 吃饭？|Xiǎo Wén wèishénme bù chīfàn?|Vì sao Tiểu Văn không ăn cơm?
+ 不 饿|bú è|không đói
- 不 舒服|bù shūfu|không khỏe
- 没有 时间|méiyǒu shíjiān|không có thời gian
## hoi2
A|大明， 你 的 新 房子 在 几 层？|Dàmíng, nǐ de xīn fángzi zài jǐ céng?|Đại Minh, nhà mới của bạn ở tầng mấy?
B|在 十八 层， 有 电梯， 很 方便。|zài shíbā céng, yǒu diàntī, hěn fāngbiàn.|Ở tầng mười tám, có thang máy, rất tiện.
? 大明 的 房子 在 几 层？|Dàmíng de fángzi zài jǐ céng?|Nhà Đại Minh ở tầng mấy?
+ 十八 层|shíbā céng|tầng mười tám
- 八 层|bā céng|tầng tám
- 十 层|shí céng|tầng mười
## hoi2
A|小文， 这 双 鞋 多少 钱？|Xiǎo Wén, zhè shuāng xié duōshao qián?|Tiểu Văn, đôi giày này bao nhiêu tiền?
B|三百 块， 买 两 双 一共 五百。|sānbǎi kuài, mǎi liǎng shuāng yígòng wǔbǎi.|Ba trăm tệ, mua hai đôi tổng cộng năm trăm.
? 买 一 双 鞋 要 多少 钱？|mǎi yì shuāng xié yào duōshao qián?|Mua một đôi giày hết bao nhiêu tiền?
+ 三百 块|sānbǎi kuài|ba trăm tệ
- 五百 块|wǔbǎi kuài|năm trăm tệ
- 两百 块|liǎngbǎi kuài|hai trăm tệ
## hoi2
A|王 经理 在 办公室 吗？|Wáng jīnglǐ zài bàngōngshì ma?|Giám đốc Vương có ở văn phòng không?
B|不 在， 他 去 银行 了， 一 个 小时 以后 回来。|bú zài, tā qù yínháng le, yí ge xiǎoshí yǐhòu huílai.|Không có, ông ấy đi ngân hàng rồi, một tiếng nữa về.
? 王 经理 去 哪儿 了？|Wáng jīnglǐ qù nǎr le?|Giám đốc Vương đi đâu rồi?
+ 银行|yínháng|ngân hàng
- 医院|yīyuàn|bệnh viện
- 机场|jīchǎng|sân bay
## hoi2
A|小文， 你 觉得 这 个 城市 怎么样？|Xiǎo Wén, nǐ juéde zhè ge chéngshì zěnmeyàng?|Tiểu Văn, bạn thấy thành phố này thế nào?
B|环境 很 好， 就是 冬天 太 冷 了。|huánjìng hěn hǎo, jiùshì dōngtiān tài lěng le.|Môi trường rất tốt, chỉ là mùa đông lạnh quá.
? 小文 觉得 这 个 城市 哪儿 不 好？|Xiǎo Wén juéde zhè ge chéngshì nǎr bù hǎo?|Tiểu Văn thấy thành phố này chỗ nào không tốt?
+ 冬天 太 冷|dōngtiān tài lěng|mùa đông quá lạnh
- 环境 不 好|huánjìng bù hǎo|môi trường không tốt
- 夏天 太 热|xiàtiān tài rè|mùa hè quá nóng
## hoi2
A|大明， 你 的 感冒 好 了 吗？|Dàmíng, nǐ de gǎnmào hǎo le ma?|Đại Minh, bạn khỏi cảm chưa?
B|好 多 了， 已经 不 发烧 了。|hǎo duō le, yǐjīng bù fāshāo le.|Đỡ nhiều rồi, đã hết sốt.
? 大明 现在 怎么样？|Dàmíng xiànzài zěnmeyàng?|Đại Minh bây giờ thế nào?
+ 好 多 了|hǎo duō le|đỡ nhiều rồi
- 还 在 发烧|hái zài fāshāo|vẫn còn sốt
- 住院 了|zhùyuàn le|nằm viện rồi
## hoi2
A|小文， 你 平时 几 点 起床？|Xiǎo Wén, nǐ píngshí jǐ diǎn qǐchuáng?|Tiểu Văn, ngày thường bạn dậy lúc mấy giờ?
B|工作日 六 点， 周末 九 点。|gōngzuòrì liù diǎn, zhōumò jiǔ diǎn.|Ngày làm việc sáu giờ, cuối tuần chín giờ.
? 小文 周末 几 点 起床？|Xiǎo Wén zhōumò jǐ diǎn qǐchuáng?|Cuối tuần Tiểu Văn dậy lúc mấy giờ?
+ 九 点|jiǔ diǎn|chín giờ
- 六 点|liù diǎn|sáu giờ
- 八 点|bā diǎn|tám giờ
## hoi2
A|小文， 你 为什么 选择 学 汉语？|Xiǎo Wén, nǐ wèishénme xuǎnzé xué Hànyǔ?|Tiểu Văn, vì sao bạn chọn học tiếng Trung?
B|因为 我 对 中国 文化 很 感兴趣。|yīnwèi wǒ duì Zhōngguó wénhuà hěn gǎn xìngqù.|Vì tôi rất hứng thú với văn hóa Trung Quốc.
? 小文 为什么 学 汉语？|Xiǎo Wén wèishénme xué Hànyǔ?|Vì sao Tiểu Văn học tiếng Trung?
+ 对 中国 文化 感兴趣|duì Zhōngguó wénhuà gǎn xìngqù|hứng thú với văn hóa Trung Quốc
- 想 去 中国 工作|xiǎng qù Zhōngguó gōngzuò|muốn sang Trung Quốc làm việc
- 朋友 让 她 学|péngyou ràng tā xué|bạn bè bảo cô ấy học
## hoi2
A|大明， 这 件 衬衫 有点儿 小。|Dàmíng, zhè jiàn chènshān yǒudiǎnr xiǎo.|Đại Minh, chiếc áo sơ mi này hơi chật.
B|那 你 试试 这 件 大 一点儿 的。|nà nǐ shìshi zhè jiàn dà yìdiǎnr de.|Vậy bạn thử chiếc to hơn một chút này.
? 衬衫 怎么 了？|chènshān zěnme le?|Chiếc áo sơ mi làm sao?
+ 有点儿 小|yǒudiǎnr xiǎo|hơi chật
- 有点儿 大|yǒudiǎnr dà|hơi rộng
- 颜色 不 好看|yánsè bù hǎokàn|màu không đẹp
## hoi2
A|小文， 你们 什么 时候 结婚？|Xiǎo Wén, nǐmen shénme shíhou jiéhūn?|Tiểu Văn, khi nào hai bạn cưới?
B|明年 春天， 你 一定 要 来 啊。|míngnián chūntiān, nǐ yídìng yào lái a.|Mùa xuân năm sau, bạn nhất định phải đến nhé.
? 小文 什么 时候 结婚？|Xiǎo Wén shénme shíhou jiéhūn?|Khi nào Tiểu Văn cưới?
+ 明年 春天|míngnián chūntiān|mùa xuân năm sau
- 今年 秋天|jīnnián qiūtiān|mùa thu năm nay
- 明年 冬天|míngnián dōngtiān|mùa đông năm sau
## hoi4
A|小文， 周末 去 爬 山 吗？|Xiǎo Wén, zhōumò qù pá shān ma?|Tiểu Văn, cuối tuần đi leo núi không?
B|这 个 周末 不行， 我 要 复习。|zhè ge zhōumò bùxíng, wǒ yào fùxí.|Cuối tuần này không được, tôi phải ôn bài.
A|为什么？|wèishénme?|Sao vậy?
B|下 个 星期一 有 数学 考试。|xià ge xīngqīyī yǒu shùxué kǎoshì.|Thứ hai tuần sau có bài thi toán.
? 小文 周末 要 做 什么？|Xiǎo Wén zhōumò yào zuò shénme?|Cuối tuần Tiểu Văn phải làm gì?
+ 复习|fùxí|ôn bài
- 爬 山|pá shān|leo núi
- 考试|kǎoshì|đi thi
## hoi4
A|大明， 你 怎么 来 晚 了？|Dàmíng, nǐ zěnme lái wǎn le?|Đại Minh, sao bạn đến muộn?
B|路上 车 太 多 了。|lù shang chē tài duō le.|Trên đường đông xe quá.
A|你 没 坐 地铁 吗？|nǐ méi zuò dìtiě ma?|Bạn không đi tàu điện ngầm à?
B|没有， 今天 我 是 开车 来 的。|méiyǒu, jīntiān wǒ shì kāichē lái de.|Không, hôm nay tôi lái xe đến.
? 大明 今天 怎么 来 的？|Dàmíng jīntiān zěnme lái de?|Hôm nay Đại Minh đến bằng gì?
+ 开车|kāichē|lái xe
- 坐 地铁|zuò dìtiě|đi tàu điện ngầm
- 骑 自行车|qí zìxíngchē|đi xe đạp
## hoi4
A|你好， 我 想 换 一 个 房间。|nǐ hǎo, wǒ xiǎng huàn yí ge fángjiān.|Chào chị, tôi muốn đổi phòng khác.
B|这 个 房间 有 什么 问题 吗？|zhè ge fángjiān yǒu shénme wèntí ma?|Phòng này có vấn đề gì ạ?
A|空调 坏 了， 太 热 了。|kōngtiáo huài le, tài rè le.|Điều hòa hỏng rồi, nóng quá.
B|好 的， 我们 马上 给 您 换。|hǎo de, wǒmen mǎshàng gěi nín huàn.|Vâng, chúng tôi đổi cho anh ngay.
? 为什么 要 换 房间？|wèishénme yào huàn fángjiān?|Vì sao phải đổi phòng?
+ 空调 坏 了|kōngtiáo huài le|điều hòa hỏng
- 房间 太 小|fángjiān tài xiǎo|phòng quá nhỏ
- 房间 不 干净|fángjiān bù gānjìng|phòng không sạch
## hoi4
A|王 阿姨， 您 去 哪儿？|Wáng āyí, nín qù nǎr?|Cô Vương, cô đi đâu ạ?
B|我 去 超市 买 一点儿 东西。|wǒ qù chāoshì mǎi yìdiǎnr dōngxi.|Cô đi siêu thị mua ít đồ.
A|买 什么？|mǎi shénme?|Mua gì ạ?
B|买 些 水果， 晚上 女儿 回来。|mǎi xiē shuǐguǒ, wǎnshang nǚ'ér huílai.|Mua ít hoa quả, tối nay con gái về.
? 王 阿姨 为什么 买 水果？|Wáng āyí wèishénme mǎi shuǐguǒ?|Vì sao cô Vương mua hoa quả?
+ 女儿 晚上 回来|nǚ'ér wǎnshang huílai|con gái tối nay về
- 她 生病 了|tā shēngbìng le|cô ấy bị ốm
- 明天 过节|míngtiān guòjié|mai là ngày lễ
## hoi4
A|大明， 这 次 比赛 你们 班 得 了 第 几？|Dàmíng, zhè cì bǐsài nǐmen bān dé le dì jǐ?|Đại Minh, cuộc thi lần này lớp bạn được giải mấy?
B|第 二。|dì èr.|Giải nhì.
A|不错 啊！|búcuò a!|Giỏi đấy!
B|可是 我们 想 得 第 一。|kěshì wǒmen xiǎng dé dì yī.|Nhưng bọn mình muốn được giải nhất.
? 大明 的 班 得 了 第 几？|Dàmíng de bān dé le dì jǐ?|Lớp Đại Minh được giải mấy?
+ 第 二|dì èr|giải nhì
- 第 一|dì yī|giải nhất
- 第 三|dì sān|giải ba
## hoi4
A|大明， 晚上 一起 看 电影 吧。|Dàmíng, wǎnshang yìqǐ kàn diànyǐng ba.|Đại Minh, tối nay cùng đi xem phim nhé.
B|今天 晚上 我 要 开会。|jīntiān wǎnshang wǒ yào kāihuì.|Tối nay tôi phải họp.
A|那 明天 呢？|nà míngtiān ne?|Thế mai thì sao?
B|明天 可以， 七 点 见。|míngtiān kěyǐ, qī diǎn jiàn.|Mai được, bảy giờ gặp nhé.
? 他们 什么 时候 看 电影？|tāmen shénme shíhou kàn diànyǐng?|Khi nào họ đi xem phim?
+ 明天 晚上|míngtiān wǎnshang|tối mai
- 今天 晚上|jīntiān wǎnshang|tối nay
- 后天 晚上|hòutiān wǎnshang|tối ngày kia
## hoi4
A|小文， 你 在 找 什么？|Xiǎo Wén, nǐ zài zhǎo shénme?|Tiểu Văn, bạn đang tìm gì?
B|我 的 银行卡 不 见 了。|wǒ de yínhángkǎ bú jiàn le.|Thẻ ngân hàng của tôi không thấy đâu.
A|会 不 会 在 你 的 大衣 里？|huì bu huì zài nǐ de dàyī li?|Có khi nào ở trong áo khoác của bạn không?
B|对， 在 这儿！ 太 好 了。|duì, zài zhèr! tài hǎo le.|Đúng rồi, ở đây! Tốt quá.
? 银行卡 在 哪儿？|yínhángkǎ zài nǎr?|Thẻ ngân hàng ở đâu?
+ 大衣 里|dàyī li|trong áo khoác
- 书包 里|shūbāo li|trong cặp
- 桌子 上|zhuōzi shang|trên bàn
## hoi4
A|小文， 你 的 汉语 水平 提高 得 真 快！|Xiǎo Wén, nǐ de Hànyǔ shuǐpíng tígāo de zhēn kuài!|Tiểu Văn, trình độ tiếng Trung của bạn tiến bộ nhanh thật!
B|谢谢， 我 每 天 都 练习。|xièxie, wǒ měi tiān dōu liànxí.|Cảm ơn, ngày nào tôi cũng luyện.
A|怎么 练习？|zěnme liànxí?|Luyện thế nào?
B|跟 中国 朋友 聊天儿， 还 看 中国 电影。|gēn Zhōngguó péngyou liáotiānr, hái kàn Zhōngguó diànyǐng.|Nói chuyện với bạn Trung Quốc, còn xem phim Trung Quốc.
? 小文 怎么 练习 汉语？|Xiǎo Wén zěnme liànxí Hànyǔ?|Tiểu Văn luyện tiếng Trung thế nào?
+ 跟 中国 朋友 聊天儿|gēn Zhōngguó péngyou liáotiānr|nói chuyện với bạn Trung Quốc
- 每 天 写 汉字|měi tiān xiě Hànzì|ngày nào cũng viết chữ Hán
- 去 中国 留学|qù Zhōngguó liúxué|sang Trung Quốc du học
## hoi4
A|请问， 去 火车站 怎么 走？|qǐngwèn, qù huǒchēzhàn zěnme zǒu?|Xin hỏi, đến ga tàu hỏa đi thế nào?
B|一直 往 前 走， 到 红绿灯 往 左。|yìzhí wǎng qián zǒu, dào hónglǜdēng wǎng zuǒ.|Cứ đi thẳng, đến đèn giao thông thì rẽ trái.
A|远 吗？|yuǎn ma?|Có xa không?
B|不 远， 走路 十 分钟 就 到 了。|bù yuǎn, zǒulù shí fēnzhōng jiù dào le.|Không xa, đi bộ mười phút là tới.
? 走路 去 火车站 要 多 长 时间？|zǒulù qù huǒchēzhàn yào duō cháng shíjiān?|Đi bộ đến ga tàu mất bao lâu?
+ 十 分钟|shí fēnzhōng|mười phút
- 二十 分钟|èrshí fēnzhōng|hai mươi phút
- 一 个 小时|yí ge xiǎoshí|một tiếng
## hoi4
A|大明， 你 搬家 了？|Dàmíng, nǐ bānjiā le?|Đại Minh, bạn chuyển nhà rồi à?
B|对， 上 个 月 搬 的。|duì, shàng ge yuè bān de.|Ừ, chuyển hồi tháng trước.
A|新 家 怎么样？|xīn jiā zěnmeyàng?|Nhà mới thế nào?
B|很 大， 旁边 还 有 一 个 公园。|hěn dà, pángbiān hái yǒu yí ge gōngyuán.|Rất rộng, bên cạnh còn có một công viên.
? 大明 的 新 家 旁边 有 什么？|Dàmíng de xīn jiā pángbiān yǒu shénme?|Cạnh nhà mới của Đại Minh có gì?
+ 公园|gōngyuán|công viên
- 银行|yínháng|ngân hàng
- 学校|xuéxiào|trường học
## cau
|我 每 天 早上 都 去 公园 跑步， 已经 坚持 了 三 年 了， 现在 身体 很 健康。|wǒ měi tiān zǎoshang dōu qù gōngyuán pǎobù, yǐjīng jiānchí le sān nián le, xiànzài shēntǐ hěn jiànkāng.|Sáng nào tôi cũng ra công viên chạy bộ, đã kiên trì ba năm rồi, giờ sức khỏe rất tốt.
? 说话 人 跑步 坚持 了 多 长 时间？|shuōhuà rén pǎobù jiānchí le duō cháng shíjiān?|Người nói đã kiên trì chạy bộ bao lâu?
+ 三 年|sān nián|ba năm
- 三 个 月|sān ge yuè|ba tháng
- 一 年|yì nián|một năm
## cau
|我们 公司 九 点 上班， 可是 我 总是 八 点 就 到 了， 因为 八 点 以后 路上 车 太 多。|wǒmen gōngsī jiǔ diǎn shàngbān, kěshì wǒ zǒngshì bā diǎn jiù dào le, yīnwèi bā diǎn yǐhòu lù shang chē tài duō.|Công ty chúng tôi chín giờ vào làm, nhưng tôi luôn tám giờ đã đến, vì sau tám giờ đường đông xe quá.
? 说话 人 为什么 早 到？|shuōhuà rén wèishénme zǎo dào?|Vì sao người nói đến sớm?
+ 八 点 以后 车 太 多|bā diǎn yǐhòu chē tài duō|sau tám giờ đông xe quá
- 喜欢 早 起床|xǐhuan zǎo qǐchuáng|thích dậy sớm
- 早上 要 开会|zǎoshang yào kāihuì|buổi sáng phải họp
## cau
|这 家 饭馆 的 菜 又 便宜 又 好吃， 就是 人 太 多， 常常 要 等 半 个 小时。|zhè jiā fànguǎn de cài yòu piányi yòu hǎochī, jiùshì rén tài duō, chángcháng yào děng bàn ge xiǎoshí.|Món ăn quán này vừa rẻ vừa ngon, chỉ là đông người quá, thường phải đợi nửa tiếng.
? 这 家 饭馆 有 什么 问题？|zhè jiā fànguǎn yǒu shénme wèntí?|Quán ăn này có vấn đề gì?
+ 人 太 多|rén tài duō|đông người quá
- 菜 太 贵|cài tài guì|món ăn quá đắt
- 菜 不 好吃|cài bù hǎochī|món ăn không ngon
## cau
|今天 下午 的 会议 不 开 了， 经理 说 下 个 星期一 再 开。|jīntiān xiàwǔ de huìyì bù kāi le, jīnglǐ shuō xià ge xīngqīyī zài kāi.|Cuộc họp chiều nay không họp nữa, giám đốc nói thứ hai tuần sau mới họp.
? 会议 什么 时候 开？|huìyì shénme shíhou kāi?|Khi nào họp?
+ 下 个 星期一|xià ge xīngqīyī|thứ hai tuần sau
- 今天 下午|jīntiān xiàwǔ|chiều nay
- 明天 下午|míngtiān xiàwǔ|chiều mai
## cau
|我 弟弟 很 喜欢 运动， 他 最 喜欢 打 篮球， 也 常常 去 游泳。|wǒ dìdi hěn xǐhuan yùndòng, tā zuì xǐhuan dǎ lánqiú, yě chángcháng qù yóuyǒng.|Em trai tôi rất thích thể thao, thích nhất là chơi bóng rổ, cũng hay đi bơi.
? 弟弟 最 喜欢 什么 运动？|dìdi zuì xǐhuan shénme yùndòng?|Em trai thích môn thể thao nào nhất?
+ 打 篮球|dǎ lánqiú|chơi bóng rổ
- 游泳|yóuyǒng|bơi
- 跑步|pǎobù|chạy bộ
## cau
|去年 我 去 了 一 次 南方， 那儿 冬天 也 不 冷， 到处 都 是 花。|qùnián wǒ qù le yí cì nánfāng, nàr dōngtiān yě bù lěng, dàochù dōu shì huā.|Năm ngoái tôi đi miền nam một lần, ở đó mùa đông cũng không lạnh, đâu đâu cũng là hoa.
? 南方 的 冬天 怎么样？|nánfāng de dōngtiān zěnmeyàng?|Mùa đông ở miền nam thế nào?
+ 不 冷|bù lěng|không lạnh
- 很 冷|hěn lěng|rất lạnh
- 常常 下雪|chángcháng xiàxuě|hay có tuyết
## cau
|我 的 手机 没 电 了， 所以 没 接 你 的 电话， 真 对不起。|wǒ de shǒujī méi diàn le, suǒyǐ méi jiē nǐ de diànhuà, zhēn duìbuqǐ.|Điện thoại tôi hết pin nên không nghe máy của bạn, thật xin lỗi.
? 说话 人 为什么 没 接 电话？|shuōhuà rén wèishénme méi jiē diànhuà?|Vì sao người nói không nghe máy?
+ 手机 没 电 了|shǒujī méi diàn le|điện thoại hết pin
- 在 开会|zài kāihuì|đang họp
- 在 睡觉|zài shuìjiào|đang ngủ
## cau
|小文 第 一 次 来 中国 的 时候， 一 句 汉语 也 不 会 说， 现在 她 的 汉语 说 得 跟 中国人 一样 好。|Xiǎo Wén dì yī cì lái Zhōngguó de shíhou, yí jù Hànyǔ yě bú huì shuō, xiànzài tā de Hànyǔ shuō de gēn Zhōngguórén yíyàng hǎo.|Lần đầu Tiểu Văn đến Trung Quốc, một câu tiếng Trung cũng không biết nói, giờ cô ấy nói giỏi như người Trung Quốc.
? 小文 现在 汉语 怎么样？|Xiǎo Wén xiànzài Hànyǔ zěnmeyàng?|Tiếng Trung của Tiểu Văn bây giờ thế nào?
+ 说 得 很 好|shuō de hěn hǎo|nói rất giỏi
- 一 句 也 不 会|yí jù yě bú huì|một câu cũng không biết
- 只 会 写 字|zhǐ huì xiě zì|chỉ biết viết chữ
## cau
|这 个 冰箱 是 新 的， 可是 用 了 一 个 星期 就 坏 了， 我 要 去 换 一 个。|zhè ge bīngxiāng shì xīn de, kěshì yòng le yí ge xīngqī jiù huài le, wǒ yào qù huàn yí ge.|Cái tủ lạnh này mới, nhưng dùng một tuần đã hỏng, tôi phải đi đổi cái khác.
? 说话 人 要 做 什么？|shuōhuà rén yào zuò shénme?|Người nói định làm gì?
+ 换 冰箱|huàn bīngxiāng|đổi tủ lạnh
- 买 空调|mǎi kōngtiáo|mua điều hòa
- 打扫 房间|dǎsǎo fángjiān|dọn phòng
## cau
|如果 明天 不 下雨， 我们 就 去 爬 山； 如果 下雨， 就 在 家 看 电影。|rúguǒ míngtiān bú xiàyǔ, wǒmen jiù qù pá shān; rúguǒ xiàyǔ, jiù zài jiā kàn diànyǐng.|Nếu mai không mưa thì chúng tôi đi leo núi; nếu mưa thì ở nhà xem phim.
? 下雨 的话， 他们 做 什么？|xiàyǔ dehuà, tāmen zuò shénme?|Nếu mưa thì họ làm gì?
+ 在 家 看 电影|zài jiā kàn diànyǐng|ở nhà xem phim
- 去 爬 山|qù pá shān|đi leo núi
- 去 公园|qù gōngyuán|đi công viên
## cau
|我 家 离 公司 很 近， 走路 只 要 五 分钟， 所以 我 不 需要 买 车。|wǒ jiā lí gōngsī hěn jìn, zǒulù zhǐ yào wǔ fēnzhōng, suǒyǐ wǒ bù xūyào mǎi chē.|Nhà tôi rất gần công ty, đi bộ chỉ mất năm phút, nên tôi không cần mua xe.
? 说话 人 为什么 不 买 车？|shuōhuà rén wèishénme bù mǎi chē?|Vì sao người nói không mua xe?
+ 家 离 公司 很 近|jiā lí gōngsī hěn jìn|nhà rất gần công ty
- 没有 钱|méiyǒu qián|không có tiền
- 不 会 开车|bú huì kāichē|không biết lái xe
## cau
|王 老师 教 我们 数学， 她 讲 得 很 清楚， 同学 们 都 喜欢 上 她 的 课。|Wáng lǎoshī jiāo wǒmen shùxué, tā jiǎng de hěn qīngchu, tóngxué men dōu xǐhuan shàng tā de kè.|Cô Vương dạy chúng tôi môn toán, cô giảng rất rõ ràng, các bạn đều thích học giờ của cô.
? 王 老师 教 什么？|Wáng lǎoshī jiāo shénme?|Cô Vương dạy môn gì?
+ 数学|shùxué|toán
- 历史|lìshǐ|lịch sử
- 汉语|Hànyǔ|tiếng Trung
## cau
|我 上 个 月 搬 到 了 新 小区， 小区 里 环境 很 好， 有 花园， 还 有 体育馆。|wǒ shàng ge yuè bān dào le xīn xiǎoqū, xiǎoqū li huánjìng hěn hǎo, yǒu huāyuán, hái yǒu tǐyùguǎn.|Tháng trước tôi chuyển đến khu dân cư mới, môi trường trong khu rất tốt, có vườn hoa, còn có nhà thi đấu.
? 新 小区 里 有 什么？|xīn xiǎoqū li yǒu shénme?|Trong khu dân cư mới có gì?
+ 花园 和 体育馆|huāyuán hé tǐyùguǎn|vườn hoa và nhà thi đấu
- 银行 和 医院|yínháng hé yīyuàn|ngân hàng và bệnh viện
- 学校 和 公园|xuéxiào hé gōngyuán|trường học và công viên
## cau
|昨天 我 去 医院 检查 身体， 医生 说 我 太 胖 了， 应该 多 运动。|zuótiān wǒ qù yīyuàn jiǎnchá shēntǐ, yīshēng shuō wǒ tài pàng le, yīnggāi duō yùndòng.|Hôm qua tôi đi bệnh viện khám sức khỏe, bác sĩ nói tôi béo quá, nên vận động nhiều.
? 医生 让 说话 人 做 什么？|yīshēng ràng shuōhuà rén zuò shénme?|Bác sĩ bảo người nói làm gì?
+ 多 运动|duō yùndòng|vận động nhiều
- 多 吃饭|duō chīfàn|ăn nhiều
- 住院|zhùyuàn|nằm viện
## cau
|这 次 考试 我 只 得 了 六十 分， 我 很 难过， 下 次 一定 要 努力。|zhè cì kǎoshì wǒ zhǐ dé le liùshí fēn, wǒ hěn nánguò, xià cì yídìng yào nǔlì.|Lần thi này tôi chỉ được sáu mươi điểm, tôi rất buồn, lần sau nhất định phải cố gắng.
? 说话 人 这 次 考 了 多少 分？|shuōhuà rén zhè cì kǎo le duōshao fēn?|Lần này người nói thi được bao nhiêu điểm?
+ 六十 分|liùshí fēn|sáu mươi điểm
- 七十 分|qīshí fēn|bảy mươi điểm
- 一百 分|yìbǎi fēn|một trăm điểm
## cau
|我 妻子 是 医生， 工作 很 忙， 常常 晚上 十 点 才 回 家。|wǒ qīzi shì yīshēng, gōngzuò hěn máng, chángcháng wǎnshang shí diǎn cái huí jiā.|Vợ tôi là bác sĩ, công việc rất bận, thường mười giờ tối mới về nhà.
? 说话 人 的 妻子 常常 几 点 回 家？|shuōhuà rén de qīzi chángcháng jǐ diǎn huí jiā?|Vợ người nói thường về nhà lúc mấy giờ?
+ 晚上 十 点|wǎnshang shí diǎn|mười giờ tối
- 晚上 七 点|wǎnshang qī diǎn|bảy giờ tối
- 下午 五 点|xiàwǔ wǔ diǎn|năm giờ chiều
## cau
|春天 到 了， 天气 越 来 越 好， 公园 里 的 花 都 开 了。|chūntiān dào le, tiānqì yuè lái yuè hǎo, gōngyuán li de huā dōu kāi le.|Mùa xuân đến rồi, thời tiết ngày càng đẹp, hoa trong công viên đều nở cả.
? 现在 是 什么 季节？|xiànzài shì shénme jìjié?|Bây giờ là mùa nào?
+ 春天|chūntiān|mùa xuân
- 夏天|xiàtiān|mùa hè
- 秋天|qiūtiān|mùa thu
## cau
|这 本 词典 是 我 上 大学 的 时候 买 的， 已经 用 了 十 年 了， 可是 还 很 新。|zhè běn cídiǎn shì wǒ shàng dàxué de shíhou mǎi de, yǐjīng yòng le shí nián le, kěshì hái hěn xīn.|Cuốn từ điển này tôi mua hồi học đại học, đã dùng mười năm rồi nhưng vẫn còn rất mới.
? 这 本 词典 用 了 多 长 时间？|zhè běn cídiǎn yòng le duō cháng shíjiān?|Cuốn từ điển này đã dùng bao lâu?
+ 十 年|shí nián|mười năm
- 四 年|sì nián|bốn năm
- 一 年|yì nián|một năm
`,

/* Đọc P1 (câu 31–40): ghép câu với câu đáp A–F. loại|câu|py|nghĩa|câu đáp|py|nghĩa.
   Hai câu cùng loại không vào cùng một nhóm, để mỗi câu chỉ hợp một câu đáp. */
R1: `why|你 怎么 迟到 了？|nǐ zěnme chídào le?|Sao bạn đến muộn?|路上 车 太 多 了。|lù shang chē tài duō le.|Đường đông xe quá.
where|你 的 护照 放 在 哪儿 了？|nǐ de hùzhào fàng zài nǎr le?|Hộ chiếu của bạn để đâu rồi?|在 箱子 里。|zài xiāngzi li.|Ở trong va li.
when|你们 什么 时候 放假？|nǐmen shénme shíhou fàngjià?|Khi nào các bạn được nghỉ?|下 个 星期 就 放假 了。|xià ge xīngqī jiù fàngjià le.|Tuần sau là nghỉ rồi.
price|这 种 苹果 怎么 卖？|zhè zhǒng píngguǒ zěnme mài?|Loại táo này bán thế nào?|十 块 钱 一 斤。|shí kuài qián yì jīn.|Mười tệ một cân.
who|这 张 照片 上 的 人 是 谁？|zhè zhāng zhàopiàn shang de rén shì shéi?|Người trong tấm ảnh này là ai?|是 我 姐姐 和 她 爱人。|shì wǒ jiějie hé tā àiren.|Là chị tôi và chồng chị ấy.
how|你 是 怎么 来 的？|nǐ shì zěnme lái de?|Bạn đến bằng gì?|我 是 坐 高铁 来 的。|wǒ shì zuò gāotiě lái de.|Tôi đi tàu cao tốc đến.
yn|你 去 过 南方 吗？|nǐ qù guo nánfāng ma?|Bạn từng đến miền nam chưa?|没 去 过， 明年 想 去。|méi qù guo, míngnián xiǎng qù.|Chưa, sang năm muốn đi.
long|你 学 汉语 多 长 时间 了？|nǐ xué Hànyǔ duō cháng shíjiān le?|Bạn học tiếng Trung bao lâu rồi?|快 两 年 了。|kuài liǎng nián le.|Gần hai năm rồi.
what|周末 你 打算 做 什么？|zhōumò nǐ dǎsuan zuò shénme?|Cuối tuần bạn định làm gì?|我 想 在 家 打扫 房间。|wǒ xiǎng zài jiā dǎsǎo fángjiān.|Tôi muốn ở nhà dọn phòng.
state|你 身体 怎么样 了？|nǐ shēntǐ zěnmeyàng le?|Sức khỏe bạn sao rồi?|好 多 了， 明天 就 能 出院。|hǎo duō le, míngtiān jiù néng chūyuàn.|Đỡ nhiều rồi, mai là ra viện được.
ask|你 能 帮 我 拍照 吗？|nǐ néng bāng wǒ pāizhào ma?|Bạn chụp ảnh giúp tôi được không?|当然 可以， 给 我 吧。|dāngrán kěyǐ, gěi wǒ ba.|Tất nhiên được, đưa tôi nào.
where|请问， 卫生间 在 哪儿？|qǐngwèn, wèishēngjiān zài nǎr?|Xin hỏi, nhà vệ sinh ở đâu?|在 二 层， 电梯 旁边。|zài èr céng, diàntī pángbiān.|Ở tầng hai, cạnh thang máy.
why|你 为什么 不 高兴？|nǐ wèishénme bù gāoxìng?|Sao bạn không vui?|我 的 自行车 丢 了。|wǒ de zìxíngchē diū le.|Xe đạp của tôi bị mất rồi.
when|飞机 几 点 起飞？|fēijī jǐ diǎn qǐfēi?|Máy bay mấy giờ cất cánh?|下午 三 点 二十。|xiàwǔ sān diǎn èrshí.|Ba giờ hai mươi chiều.
price|一共 多少 钱？|yígòng duōshao qián?|Tổng cộng bao nhiêu tiền?|八十五 块。|bāshíwǔ kuài.|Tám mươi lăm tệ.
who|谁 教 你们 历史？|shéi jiāo nǐmen lìshǐ?|Ai dạy các bạn môn lịch sử?|一 位 新 来 的 老师。|yí wèi xīn lái de lǎoshī.|Một thầy giáo mới đến.
how|这 个 菜 怎么 做？|zhè ge cài zěnme zuò?|Món này làm thế nào?|很 简单， 我 教 你。|hěn jiǎndān, wǒ jiāo nǐ.|Đơn giản lắm, tôi dạy bạn.
yn|你 喜欢 你 的 新 同事 吗？|nǐ xǐhuan nǐ de xīn tóngshì ma?|Bạn có thích đồng nghiệp mới không?|喜欢， 他们 都 很 热情。|xǐhuan, tāmen dōu hěn rèqíng.|Thích, họ đều rất nhiệt tình.
long|从 这儿 到 机场 要 多 长 时间？|cóng zhèr dào jīchǎng yào duō cháng shíjiān?|Từ đây đến sân bay mất bao lâu?|开车 要 四十 分钟。|kāichē yào sìshí fēnzhōng.|Lái xe mất bốn mươi phút.
what|你 想 喝 什么？|nǐ xiǎng hē shénme?|Bạn muốn uống gì?|我 要 矿泉水。|wǒ yào kuàngquánshuǐ.|Cho tôi nước khoáng.
state|新 买 的 鞋 怎么样？|xīn mǎi de xié zěnmeyàng?|Giày mới mua thế nào?|有点儿 小， 穿 着 不 舒服。|yǒudiǎnr xiǎo, chuān zhe bù shūfu.|Hơi chật, đi không thoải mái.
ask|明天 你 能 早 一点儿 来 吗？|míngtiān nǐ néng zǎo yìdiǎnr lái ma?|Mai bạn đến sớm một chút được không?|行， 我 八 点 到。|xíng, wǒ bā diǎn dào.|Được, tám giờ tôi tới.
opin|你 觉得 这 件 大衣 怎么样？|nǐ juéde zhè jiàn dàyī zěnmeyàng?|Bạn thấy chiếc áo khoác này thế nào?|颜色 不错， 就是 有点儿 贵。|yánsè búcuò, jiùshì yǒudiǎnr guì.|Màu đẹp, chỉ là hơi đắt.
which|你 最 喜欢 哪 个 季节？|nǐ zuì xǐhuan nǎ ge jìjié?|Bạn thích mùa nào nhất?|秋天， 不 冷 也 不 热。|qiūtiān, bù lěng yě bú rè.|Mùa thu, không lạnh cũng không nóng.
`,

/* Đọc P2, câu 41–45: chọn từ (A–F) điền vào câu. loại|câu có [từ]|pinyin có [ ]|nghĩa|từ khác cũng đặt được vào chỗ trống.
   Sáu từ của một nhóm thuộc sáu loại khác nhau để mỗi chỗ trống chỉ hợp một từ. */
R2S: `n|我 的 [护照] 丢 了， 不 能 坐 飞机。|wǒ de [hùzhào] diū le, bù néng zuò fēijī.|Hộ chiếu của tôi mất rồi, không đi máy bay được.|
n|晚上 看 书 的 时候， 请 把 [灯] 打开。|wǎnshang kàn shū de shíhou, qǐng bǎ [dēng] dǎkāi.|Buổi tối khi đọc sách, hãy bật đèn lên.|电视 空调
n|这 个 [季节] 去 南方 旅游 最 好。|zhè ge [jìjié] qù nánfāng lǚyóu zuì hǎo.|Mùa này đi du lịch miền nam là tốt nhất.|时候
v|我 [忘记] 他 的 电话 号码 了。|wǒ [wàngjì] tā de diànhuà hàomǎ le.|Tôi quên số điện thoại của anh ấy rồi.|
v|你 [需要] 什么 帮助， 就 告诉 我。|nǐ [xūyào] shénme bāngzhù, jiù gàosu wǒ.|Bạn cần giúp gì thì cứ nói với tôi.|
v|她 [决定] 明年 去 中国 留学。|tā [juédìng] míngnián qù Zhōngguó liúxué.|Cô ấy quyết định sang năm đi Trung Quốc du học.|打算 想 要
a|这 个 问题 很 [简单]， 大家 都 会 回答。|zhè ge wèntí hěn [jiǎndān], dàjiā dōu huì huídá.|Câu hỏi này rất đơn giản, ai cũng trả lời được.|容易
a|房间 打扫 得 很 [干净]。|fángjiān dǎsǎo de hěn [gānjìng].|Phòng được dọn rất sạch.|
a|考试 的 时候 别 [着急]， 慢慢 做。|kǎoshì de shíhou bié [zháojí], mànmàn zuò.|Lúc thi đừng vội, làm từ từ.|
adv|我 等 了 一 个 小时， 他 [终于] 来 了。|wǒ děng le yí ge xiǎoshí, tā [zhōngyú] lái le.|Tôi đợi một tiếng, cuối cùng anh ấy cũng đến.|
adv|他 [总是] 第 一 个 到 教室。|tā [zǒngshì] dì yī ge dào jiàoshì.|Anh ấy luôn là người đầu tiên đến lớp.|常常 一直
adv|你 [一定] 要 注意 身体。|nǐ [yídìng] yào zhùyì shēntǐ.|Bạn nhất định phải chú ý sức khỏe.|
p|我 [把] 作业 写 完 了。|wǒ [bǎ] zuòyè xiě wán le.|Tôi làm xong bài tập rồi.|
p|我 的 自行车 [被] 弟弟 骑 走 了。|wǒ de zìxíngchē [bèi] dìdi qí zǒu le.|Xe đạp của tôi bị em trai đạp đi rồi.|
p|大家 [对] 这 个 问题 很 感兴趣。|dàjiā [duì] zhè ge wèntí hěn gǎn xìngqù.|Mọi người rất hứng thú với vấn đề này.|
m|我 买 了 一 [双] 新 鞋。|wǒ mǎi le yì [shuāng] xīn xié.|Tôi mua một đôi giày mới.|
m|门口 有 一 [辆] 自行车。|ménkǒu yǒu yí [liàng] zìxíngchē.|Ở cửa có một chiếc xe đạp.|
c|[如果] 明天 下雨， 我们 就 不 去 了。|[rúguǒ] míngtiān xiàyǔ, wǒmen jiù bú qù le.|Nếu mai mưa, chúng ta không đi nữa.|
c|她 [不但] 会 唱歌， 而且 跳舞 也 跳 得 很 好。|tā [búdàn] huì chànggē, érqiě tiàowǔ yě tiào de hěn hǎo.|Cô ấy không những biết hát mà nhảy cũng rất giỏi.|
`,

/* Đọc P2, câu 46–50: chọn từ điền vào hội thoại. Như R2S, hai lượt nói cách nhau bằng " ‖ " ở chữ, pinyin và nghĩa. */
R2D: `n|你 去 哪儿？ ‖ 我 去 [银行] 换 钱。|nǐ qù nǎr? ‖ wǒ qù [yínháng] huàn qián.|Bạn đi đâu? ‖ Tôi đến ngân hàng đổi tiền.|
n|你 的 [邮箱] 是 多少？ ‖ 我 写 给 你。|nǐ de [yóuxiāng] shì duōshao? ‖ wǒ xiě gěi nǐ.|Địa chỉ email của bạn là gì? ‖ Tôi viết cho bạn.|
n|你 看 今天 的 [新闻] 了 吗？ ‖ 看 了， 明天 有 大 雨。|nǐ kàn jīntiān de [xīnwén] le ma? ‖ kàn le, míngtiān yǒu dà yǔ.|Bạn xem tin tức hôm nay chưa? ‖ Xem rồi, mai có mưa to.|
v|这 件 衣服 我 可以 [试] 一下儿 吗？ ‖ 当然 可以。|zhè jiàn yīfu wǒ kěyǐ [shì] yíxiàr ma? ‖ dāngrán kěyǐ.|Tôi mặc thử bộ này được không? ‖ Tất nhiên được.|看
v|你 [打算] 什么 时候 回 国？ ‖ 下 个 月。|nǐ [dǎsuan] shénme shíhou huí guó? ‖ xià ge yuè.|Bạn định khi nào về nước? ‖ Tháng sau.|想 要
v|明天 的 会议 你 [参加] 吗？ ‖ 当然， 我 要 讲 十 分钟。|míngtiān de huìyì nǐ [cānjiā] ma? ‖ dāngrán, wǒ yào jiǎng shí fēnzhōng.|Cuộc họp ngày mai bạn có tham gia không? ‖ Tất nhiên, tôi phải trình bày mười phút.|去
a|你 怎么 不 吃 了？ ‖ 我 已经 很 [饱] 了。|nǐ zěnme bù chī le? ‖ wǒ yǐjīng hěn [bǎo] le.|Sao bạn không ăn nữa? ‖ Tôi no lắm rồi.|
a|你 的 房间 真 [安静]！ ‖ 是 啊， 晚上 睡 得 很 好。|nǐ de fángjiān zhēn [ānjìng]! ‖ shì a, wǎnshang shuì de hěn hǎo.|Phòng bạn yên tĩnh thật! ‖ Đúng vậy, tối ngủ rất ngon.|
t|你 [刚才] 去 哪儿 了？ ‖ 去 超市 了。|nǐ [gāngcái] qù nǎr le? ‖ qù chāoshì le.|Vừa nãy bạn đi đâu? ‖ Đi siêu thị.|昨天 上午
adv|你 [马上] 过来 一下儿， 好 吗？ ‖ 好， 我 现在 就 来。|nǐ [mǎshàng] guòlai yíxiàr, hǎo ma? ‖ hǎo, wǒ xiànzài jiù lái.|Bạn qua đây ngay một chút được không? ‖ Được, tôi đến ngay.|
adv|小文 汉语 说 得 怎么样？ ‖ [特别] 好， 跟 中国人 一样。|Xiǎo Wén Hànyǔ shuō de zěnmeyàng? ‖ [tèbié] hǎo, gēn Zhōngguórén yíyàng.|Tiểu Văn nói tiếng Trung thế nào? ‖ Đặc biệt giỏi, như người Trung Quốc.|很 非常
p|[除了] 数学， 你 还 喜欢 什么？ ‖ 还 喜欢 历史。|[chúle] shùxué, nǐ hái xǐhuan shénme? ‖ hái xǐhuan lìshǐ.|Ngoài toán, bạn còn thích môn gì? ‖ Còn thích lịch sử.|
c|星期六 [或者] 星期天 去 都 行。 ‖ 那 就 星期六 吧。|xīngqīliù [huòzhě] xīngqītiān qù dōu xíng. ‖ nà jiù xīngqīliù ba.|Thứ bảy hoặc chủ nhật đi đều được. ‖ Vậy thì thứ bảy nhé.|和
m|这 [张] 照片 是 在 哪儿 照 的？ ‖ 在 公园 里。|zhè [zhāng] zhàopiàn shì zài nǎr zhào de? ‖ zài gōngyuán li.|Tấm ảnh này chụp ở đâu? ‖ Ở trong công viên.|
m|这 个 句子 请 再 读 一 [遍]。 ‖ 好， 我 再 读 一 次。|zhè ge jùzi qǐng zài dú yí [biàn]. ‖ hǎo, wǒ zài dú yí cì.|Câu này bạn đọc lại một lượt nữa nhé. ‖ Được, tôi đọc lại một lần nữa.|次
`,

/* Đọc P3, câu 51–56: đoạn ngắn, mỗi đoạn 1 câu hỏi ("## ngan"); câu 57–60: đoạn dài, mỗi đoạn 2 câu hỏi ("## dai").
   Dòng đoạn văn: |chữ|pinyin|nghĩa; câu hỏi và đáp án như phần NGHE. */
DOC: `
## ngan
|小文 在 一 家 银行 工作， 她 每 天 八 点 上班， 下午 五 点 下班， 周末 不 工作。|Xiǎo Wén zài yì jiā yínháng gōngzuò, tā měi tiān bā diǎn shàngbān, xiàwǔ wǔ diǎn xiàbān, zhōumò bù gōngzuò.|Tiểu Văn làm ở một ngân hàng, hằng ngày tám giờ vào làm, năm giờ chiều tan làm, cuối tuần không làm việc.
? 小文 在 哪儿 工作？|Xiǎo Wén zài nǎr gōngzuò?|Tiểu Văn làm việc ở đâu?
+ 银行|yínháng|ngân hàng
- 学校|xuéxiào|trường học
- 医院|yīyuàn|bệnh viện
## ngan
|这 个 公园 很 大， 里面 有 一 条 河， 河 边 有 很 多 树。 夏天 的 时候， 很 多 人 来 这儿 休息。|zhè ge gōngyuán hěn dà, lǐmiàn yǒu yì tiáo hé, hé biān yǒu hěn duō shù. xiàtiān de shíhou, hěn duō rén lái zhèr xiūxi.|Công viên này rất rộng, bên trong có một con sông, ven sông có nhiều cây. Mùa hè nhiều người đến đây nghỉ ngơi.
? 夏天 很 多 人 来 公园 做 什么？|xiàtiān hěn duō rén lái gōngyuán zuò shénme?|Mùa hè nhiều người đến công viên làm gì?
+ 休息|xiūxi|nghỉ ngơi
- 游泳|yóuyǒng|bơi
- 跑步|pǎobù|chạy bộ
## ngan
|我 以前 很 怕 狗， 后来 邻居 养 了 一 只 小 狗， 它 非常 可爱， 现在 我 已经 不 怕 了。|wǒ yǐqián hěn pà gǒu, hòulái línjū yǎng le yì zhī xiǎo gǒu, tā fēicháng kě'ài, xiànzài wǒ yǐjīng bú pà le.|Trước đây tôi rất sợ chó, sau đó hàng xóm nuôi một chú chó nhỏ, nó rất đáng yêu, giờ tôi không sợ nữa.
? 说话 人 现在 怎么样？|shuōhuà rén xiànzài zěnmeyàng?|Người nói bây giờ thế nào?
+ 不 怕 狗 了|bú pà gǒu le|không sợ chó nữa
- 还 很 怕 狗|hái hěn pà gǒu|vẫn rất sợ chó
- 自己 养 了 狗|zìjǐ yǎng le gǒu|tự nuôi chó
## ngan
|大明 打算 下 个 月 去 国外 旅游， 可是 他 的 护照 还 没 办 好， 所以 他 很 着急。|Dàmíng dǎsuan xià ge yuè qù guówài lǚyóu, kěshì tā de hùzhào hái méi bàn hǎo, suǒyǐ tā hěn zháojí.|Đại Minh định tháng sau đi du lịch nước ngoài, nhưng hộ chiếu chưa làm xong nên anh ấy rất sốt ruột.
? 大明 为什么 着急？|Dàmíng wèishénme zháojí?|Vì sao Đại Minh sốt ruột?
+ 护照 还 没 办 好|hùzhào hái méi bàn hǎo|hộ chiếu chưa làm xong
- 没有 时间|méiyǒu shíjiān|không có thời gian
- 机票 太 贵|jīpiào tài guì|vé máy bay quá đắt
## ngan
|这 家 宾馆 离 火车站 很 近， 房间 也 很 干净， 就是 没有 电梯， 住 在 六 层 有点儿 不 方便。|zhè jiā bīnguǎn lí huǒchēzhàn hěn jìn, fángjiān yě hěn gānjìng, jiùshì méiyǒu diàntī, zhù zài liù céng yǒudiǎnr bù fāngbiàn.|Khách sạn này rất gần ga tàu, phòng cũng sạch, chỉ là không có thang máy, ở tầng sáu hơi bất tiện.
? 这 家 宾馆 有 什么 问题？|zhè jiā bīnguǎn yǒu shénme wèntí?|Khách sạn này có vấn đề gì?
+ 没有 电梯|méiyǒu diàntī|không có thang máy
- 离 火车站 远|lí huǒchēzhàn yuǎn|xa ga tàu
- 房间 不 干净|fángjiān bù gānjìng|phòng không sạch
## ngan
|每 年 放假 以前， 火车站 的 人 特别 多， 票 很 难 买。|měi nián fàngjià yǐqián, huǒchēzhàn de rén tèbié duō, piào hěn nán mǎi.|Hằng năm trước kỳ nghỉ, ga tàu đặc biệt đông người, vé rất khó mua.
? 放假 以前 火车站 怎么样？|fàngjià yǐqián huǒchēzhàn zěnmeyàng?|Trước kỳ nghỉ ga tàu thế nào?
+ 人 特别 多|rén tèbié duō|đặc biệt đông người
- 票 很 便宜|piào hěn piányi|vé rất rẻ
- 没有 人|méiyǒu rén|không có người
## ngan
|我 妹妹 上 初中 二 年级， 她 数学 成绩 很 好， 可是 不 喜欢 历史。|wǒ mèimei shàng chūzhōng èr niánjí, tā shùxué chéngjì hěn hǎo, kěshì bù xǐhuan lìshǐ.|Em gái tôi học lớp hai cấp hai, thành tích môn toán rất tốt, nhưng không thích lịch sử.
? 妹妹 不 喜欢 什么？|mèimei bù xǐhuan shénme?|Em gái không thích môn gì?
+ 历史|lìshǐ|lịch sử
- 数学|shùxué|toán
- 体育|tǐyù|thể dục
## ngan
|最近 天气 变化 很 大， 早上 很 冷， 中午 很 热， 很 多 人 都 感冒 了。|zuìjìn tiānqì biànhuà hěn dà, zǎoshang hěn lěng, zhōngwǔ hěn rè, hěn duō rén dōu gǎnmào le.|Gần đây thời tiết thay đổi nhiều, sáng rất lạnh, trưa rất nóng, nhiều người bị cảm.
? 最近 为什么 很 多 人 感冒？|zuìjìn wèishénme hěn duō rén gǎnmào?|Vì sao gần đây nhiều người bị cảm?
+ 天气 变化 大|tiānqì biànhuà dà|thời tiết thay đổi nhiều
- 一直 下雨|yìzhí xiàyǔ|mưa suốt
- 工作 太 累|gōngzuò tài lèi|công việc quá mệt
## ngan
|我 每 天 坐 地铁 上班， 地铁 又 快 又 便宜， 就是 早上 人 太 多。|wǒ měi tiān zuò dìtiě shàngbān, dìtiě yòu kuài yòu piányi, jiùshì zǎoshang rén tài duō.|Hằng ngày tôi đi tàu điện ngầm đi làm, tàu vừa nhanh vừa rẻ, chỉ là buổi sáng đông người quá.
? 说话 人 觉得 地铁 怎么样？|shuōhuà rén juéde dìtiě zěnmeyàng?|Người nói thấy tàu điện ngầm thế nào?
+ 又 快 又 便宜|yòu kuài yòu piányi|vừa nhanh vừa rẻ
- 又 慢 又 贵|yòu màn yòu guì|vừa chậm vừa đắt
- 早上 人 很 少|zǎoshang rén hěn shǎo|buổi sáng ít người
## ngan
|王 经理 下 个 星期 要 去 南方 开会， 他 让 我 帮 他 买 一 张 机票。|Wáng jīnglǐ xià ge xīngqī yào qù nánfāng kāihuì, tā ràng wǒ bāng tā mǎi yì zhāng jīpiào.|Tuần sau giám đốc Vương phải vào miền nam họp, ông ấy nhờ tôi mua giúp một vé máy bay.
? 王 经理 让 说话 人 做 什么？|Wáng jīnglǐ ràng shuōhuà rén zuò shénme?|Giám đốc Vương nhờ người nói làm gì?
+ 买 机票|mǎi jīpiào|mua vé máy bay
- 去 开会|qù kāihuì|đi họp
- 打扫 办公室|dǎsǎo bàngōngshì|dọn văn phòng
## ngan
|这 个 学期 我 参加 了 学校 的 篮球 比赛， 我们 班 得 了 第 一， 大家 都 很 高兴。|zhè ge xuéqī wǒ cānjiā le xuéxiào de lánqiú bǐsài, wǒmen bān dé le dì yī, dàjiā dōu hěn gāoxìng.|Học kỳ này tôi tham gia giải bóng rổ của trường, lớp tôi được giải nhất, ai cũng rất vui.
? 他们 班 得 了 第 几？|tāmen bān dé le dì jǐ?|Lớp họ được giải mấy?
+ 第 一|dì yī|giải nhất
- 第 二|dì èr|giải nhì
- 第 三|dì sān|giải ba
## ngan
|我 不 太 会 做饭， 所以 常常 叫 外卖。 可是 医生 说 外卖 不 健康， 我 打算 自己 学 做饭。|wǒ bú tài huì zuòfàn, suǒyǐ chángcháng jiào wàimài. kěshì yīshēng shuō wàimài bú jiànkāng, wǒ dǎsuan zìjǐ xué zuòfàn.|Tôi không giỏi nấu ăn nên hay gọi đồ ăn ngoài. Nhưng bác sĩ nói đồ ăn ngoài không tốt cho sức khỏe, tôi định tự học nấu ăn.
? 说话 人 打算 做 什么？|shuōhuà rén dǎsuan zuò shénme?|Người nói định làm gì?
+ 学 做饭|xué zuòfàn|học nấu ăn
- 叫 外卖|jiào wàimài|gọi đồ ăn ngoài
- 去 饭馆 吃饭|qù fànguǎn chīfàn|đi ăn quán
## dai
|小文 是 去年 搬 到 这 个 小区 的。 小区 里 环境 很 好， 有 花园， 也 有 体育馆。 小文 每 天 早上 在 花园 里 跑步， 周末 和 邻居 一起 在 体育馆 打 羽毛球。 她 觉得 住 在 这儿 很 开心。|Xiǎo Wén shì qùnián bān dào zhè ge xiǎoqū de. xiǎoqū li huánjìng hěn hǎo, yǒu huāyuán, yě yǒu tǐyùguǎn. Xiǎo Wén měi tiān zǎoshang zài huāyuán li pǎobù, zhōumò hé línjū yìqǐ zài tǐyùguǎn dǎ yǔmáoqiú. tā juéde zhù zài zhèr hěn kāixīn.|Tiểu Văn chuyển đến khu dân cư này năm ngoái. Môi trường trong khu rất tốt, có vườn hoa, cũng có nhà thi đấu. Sáng nào Tiểu Văn cũng chạy bộ trong vườn hoa, cuối tuần cùng hàng xóm đánh cầu lông ở nhà thi đấu. Cô thấy sống ở đây rất vui.
? 小文 什么 时候 搬 到 这 个 小区？|Xiǎo Wén shénme shíhou bān dào zhè ge xiǎoqū?|Tiểu Văn chuyển đến khu này khi nào?
+ 去年|qùnián|năm ngoái
- 今年|jīnnián|năm nay
- 前年|qiánnián|năm kia
? 小文 周末 做 什么？|Xiǎo Wén zhōumò zuò shénme?|Cuối tuần Tiểu Văn làm gì?
+ 打 羽毛球|dǎ yǔmáoqiú|đánh cầu lông
- 跑步|pǎobù|chạy bộ
- 打扫 房间|dǎsǎo fángjiān|dọn phòng
## dai
|我 以前 不 喜欢 运动， 身体 也 不 好， 常常 感冒。 后来 医生 让 我 每 天 锻炼 半 个 小时。 我 坚持 了 一 年， 现在 很 少 生病， 也 瘦 了 五 公斤。|wǒ yǐqián bù xǐhuan yùndòng, shēntǐ yě bù hǎo, chángcháng gǎnmào. hòulái yīshēng ràng wǒ měi tiān duànliàn bàn ge xiǎoshí. wǒ jiānchí le yì nián, xiànzài hěn shǎo shēngbìng, yě shòu le wǔ gōngjīn.|Trước đây tôi không thích vận động, sức khỏe cũng kém, hay bị cảm. Sau đó bác sĩ bảo tôi mỗi ngày tập nửa tiếng. Tôi kiên trì một năm, giờ rất ít ốm, còn gầy đi năm cân.
? 说话 人 以前 身体 怎么样？|shuōhuà rén yǐqián shēntǐ zěnmeyàng?|Trước đây sức khỏe người nói thế nào?
+ 常常 感冒|chángcháng gǎnmào|hay bị cảm
- 很 健康|hěn jiànkāng|rất khỏe
- 常常 住院|chángcháng zhùyuàn|hay nằm viện
? 现在 说话 人 怎么样？|xiànzài shuōhuà rén zěnmeyàng?|Bây giờ người nói thế nào?
+ 很 少 生病|hěn shǎo shēngbìng|rất ít ốm
- 还 常常 感冒|hái chángcháng gǎnmào|vẫn hay bị cảm
- 胖 了 五 公斤|pàng le wǔ gōngjīn|béo lên năm cân
## dai
|大明 是 一 家 公司 的 经理， 工作 非常 忙。 他 每 天 早上 七 点 就 到 办公室， 晚上 常常 九 点 以后 才 回 家。 他 妻子 希望 他 多 休息， 周末 带 孩子 去 公园 玩儿。|Dàmíng shì yì jiā gōngsī de jīnglǐ, gōngzuò fēicháng máng. tā měi tiān zǎoshang qī diǎn jiù dào bàngōngshì, wǎnshang chángcháng jiǔ diǎn yǐhòu cái huí jiā. tā qīzi xīwàng tā duō xiūxi, zhōumò dài háizi qù gōngyuán wánr.|Đại Minh là giám đốc một công ty, công việc rất bận. Sáng nào anh cũng bảy giờ đã đến văn phòng, tối thường sau chín giờ mới về nhà. Vợ anh mong anh nghỉ ngơi nhiều hơn, cuối tuần đưa con đi công viên chơi.
? 大明 早上 几 点 到 办公室？|Dàmíng zǎoshang jǐ diǎn dào bàngōngshì?|Buổi sáng Đại Minh đến văn phòng lúc mấy giờ?
+ 七 点|qī diǎn|bảy giờ
- 九 点|jiǔ diǎn|chín giờ
- 八 点|bā diǎn|tám giờ
? 大明 的 妻子 希望 大明 做 什么？|Dàmíng de qīzi xīwàng Dàmíng zuò shénme?|Vợ Đại Minh mong anh ấy làm gì?
+ 多 休息|duō xiūxi|nghỉ ngơi nhiều hơn
- 多 工作|duō gōngzuò|làm việc nhiều hơn
- 换 工作|huàn gōngzuò|đổi việc
## dai
|上 个 星期 我 的 钱包 丢 了， 里面 有 银行卡 和 一些 钱。 我 很 着急， 马上 给 银行 打 了 电话。 第 二 天， 一 位 司机 给 我 打 电话， 说 在 他 的 出租车 上 找到 了 我 的 钱包。|shàng ge xīngqī wǒ de qiánbāo diū le, lǐmiàn yǒu yínhángkǎ hé yìxiē qián. wǒ hěn zháojí, mǎshàng gěi yínháng dǎ le diànhuà. dì èr tiān, yí wèi sījī gěi wǒ dǎ diànhuà, shuō zài tā de chūzūchē shang zhǎodào le wǒ de qiánbāo.|Tuần trước tôi bị mất ví, bên trong có thẻ ngân hàng và một ít tiền. Tôi rất sốt ruột, lập tức gọi điện cho ngân hàng. Hôm sau, một bác tài xế gọi cho tôi, nói tìm thấy ví của tôi trên xe taxi của bác ấy.
? 钱包 里 有 什么？|qiánbāo li yǒu shénme?|Trong ví có gì?
+ 银行卡 和 钱|yínhángkǎ hé qián|thẻ ngân hàng và tiền
- 护照|hùzhào|hộ chiếu
- 手机|shǒujī|điện thoại
? 钱包 是 在 哪儿 找到 的？|qiánbāo shì zài nǎr zhǎodào de?|Ví được tìm thấy ở đâu?
+ 出租车 上|chūzūchē shang|trên xe taxi
- 银行 里|yínháng li|trong ngân hàng
- 公园 里|gōngyuán li|trong công viên
## dai
|我 的 中国 朋友 小文 很 喜欢 照相。 她 每 次 去 旅游 都 要 带 相机， 照 很 多 照片。 她 说， 照片 能 帮 她 记住 去 过 的 地方。 今年 她 想 去 西北， 看 那儿 的 山。|wǒ de Zhōngguó péngyou Xiǎo Wén hěn xǐhuan zhàoxiàng. tā měi cì qù lǚyóu dōu yào dài xiàngjī, zhào hěn duō zhàopiàn. tā shuō, zhàopiàn néng bāng tā jìzhù qù guo de dìfang. jīnnián tā xiǎng qù xīběi, kàn nàr de shān.|Bạn Trung Quốc của tôi, Tiểu Văn, rất thích chụp ảnh. Mỗi lần đi du lịch cô ấy đều mang máy ảnh, chụp rất nhiều ảnh. Cô nói ảnh giúp cô nhớ những nơi đã đến. Năm nay cô muốn đi vùng tây bắc, ngắm núi ở đó.
? 小文 为什么 喜欢 照相？|Xiǎo Wén wèishénme xǐhuan zhàoxiàng?|Vì sao Tiểu Văn thích chụp ảnh?
+ 能 记住 去 过 的 地方|néng jìzhù qù guo de dìfang|nhớ được những nơi đã đến
- 相机 很 贵|xiàngjī hěn guì|máy ảnh rất đắt
- 朋友 让 她 照|péngyou ràng tā zhào|bạn bè bảo cô chụp
? 小文 今年 想 去 哪儿？|Xiǎo Wén jīnnián xiǎng qù nǎr?|Năm nay Tiểu Văn muốn đi đâu?
+ 西北|xīběi|tây bắc
- 南方|nánfāng|miền nam
- 东北|dōngběi|đông bắc
`,

/* Viết P1 (câu 61–65): nhìn pinyin, viết chữ Hán vào chỗ trống. Chữ cần viết đặt trong [ ], pinyin của chữ đó trong [ ].
   Chữ cần viết thuộc 150 书写字 HSK 3; tránh chữ đồng âm dễ lẫn trong cùng ngữ cảnh. */
W1: `我 [把] 作业 写 完 了。|wǒ [bǎ] zuòyè xiě wán le.|Tôi làm xong bài tập rồi.
外面 下雨 了， 带 上 [伞] 吧。|wàimiàn xiàyǔ le, dài shang [sǎn] ba.|Bên ngoài mưa rồi, mang ô theo đi.
我 吃 [饱] 了， 不 想 吃 了。|wǒ chī [bǎo] le, bù xiǎng chī le.|Tôi ăn no rồi, không muốn ăn nữa.
这 本 书 我 是 在 图书馆 [借] 的。|zhè běn shū wǒ shì zài túshūguǎn [jiè] de.|Cuốn sách này tôi mượn ở thư viện.
这儿 的 [冬]天 很 冷。|zhèr de [dōng]tiān hěn lěng.|Mùa đông ở đây rất lạnh.
我 [渴] 了， 想 喝 水。|wǒ [kě] le, xiǎng hē shuǐ.|Tôi khát rồi, muốn uống nước.
这 个 西[瓜] 很 甜。|zhè ge xī[guā] hěn tián.|Quả dưa hấu này rất ngọt.
我 家 住 在 五 [层]。|wǒ jiā zhù zài wǔ [céng].|Nhà tôi ở tầng năm.
你 [刚]才 去 哪儿 了？|nǐ [gāng]cái qù nǎr le?|Vừa nãy bạn đi đâu?
我 [又] 忘记 带 书 了。|wǒ [yòu] wàngjì dài shū le.|Tôi lại quên mang sách rồi.
我 最 喜欢 [秋]天。|wǒ zuì xǐhuan [qiū]tiān.|Tôi thích mùa thu nhất.
这 个 问题 太 [难] 了。|zhè ge wèntí tài [nán] le.|Câu hỏi này khó quá.
你 会 [讲] 中国 故事 吗？|nǐ huì [jiǎng] Zhōngguó gùshi ma?|Bạn biết kể chuyện Trung Quốc không?
小 孩子 [哭] 了， 因为 他 的 狗 丢 了。|xiǎo háizi [kū] le, yīnwèi tā de gǒu diū le.|Em bé khóc vì con chó của em bị lạc.
我 每 天 [练]习 写 汉字。|wǒ měi tiān [liàn]xí xiě Hànzì.|Ngày nào tôi cũng luyện viết chữ Hán.
你 的 [耳]朵 怎么 了？|nǐ de [ěr]duo zěnme le?|Tai bạn làm sao thế?
我 [选] 这 件 红色 的。|wǒ [xuǎn] zhè jiàn hóngsè de.|Tôi chọn cái màu đỏ này.
他 的 [牙] 疼， 去 医院 了。|tā de [yá] téng, qù yīyuàn le.|Anh ấy đau răng, đi bệnh viện rồi.
[春]天 到 了， 花 都 开 了。|[chūn]tiān dào le, huā dōu kāi le.|Mùa xuân đến rồi, hoa nở cả rồi.
我 [怕] 狗。|wǒ [pà] gǒu.|Tôi sợ chó.
这 件 衣服 你 穿 很 [合]适。|zhè jiàn yīfu nǐ chuān hěn [hé]shì.|Bộ quần áo này bạn mặc rất vừa.
这 个 房间 很 [干]净。|zhè ge fángjiān hěn [gān]jìng.|Căn phòng này rất sạch.
`,

/* Viết P2 (câu 66–70): đặt câu với từ cho sẵn. Máy không chấm được câu tự đặt: web hiện câu mẫu để người học tự đối chiếu.
   từ|pinyin|nghĩa|câu mẫu|pinyin|nghĩa. Câu mẫu chỉ là một cách đặt câu, không phải đáp án duy nhất. */
W2: `把|bǎ|đem, lấy (câu chữ 把)|我 把 门 关 上 了。|wǒ bǎ mén guān shang le.|Tôi đóng cửa lại rồi.
被|bèi|bị, được (câu bị động)|我 的 伞 被 朋友 借 走 了。|wǒ de sǎn bèi péngyou jiè zǒu le.|Ô của tôi bị bạn mượn mất rồi.
越|yuè|càng (越来越)|天气 越 来 越 冷 了。|tiānqì yuè lái yuè lěng le.|Trời càng ngày càng lạnh.
如果|rúguǒ|nếu|如果 你 有 时间， 我们 一起 去 吧。|rúguǒ nǐ yǒu shíjiān, wǒmen yìqǐ qù ba.|Nếu bạn có thời gian, chúng ta cùng đi nhé.
除了|chúle|ngoài ra, ngoài|除了 大明， 大家 都 来 了。|chúle Dàmíng, dàjiā dōu lái le.|Ngoài Đại Minh ra, mọi người đều đến rồi.
不但|búdàn|không những|这 个 菜 不但 好吃， 而且 很 便宜。|zhè ge cài búdàn hǎochī, érqiě hěn piányi.|Món này không những ngon mà còn rẻ.
一边|yìbiān|vừa… vừa…|他 一边 吃饭， 一边 看 电视。|tā yìbiān chīfàn, yìbiān kàn diànshì.|Anh ấy vừa ăn cơm vừa xem tivi.
终于|zhōngyú|cuối cùng|我们 终于 到 了。|wǒmen zhōngyú dào le.|Cuối cùng chúng ta cũng đến nơi.
比|bǐ|so với, hơn|今天 比 昨天 热。|jīntiān bǐ zuótiān rè.|Hôm nay nóng hơn hôm qua.
了解|liǎojiě|hiểu, tìm hiểu|我 想 了解 中国 文化。|wǒ xiǎng liǎojiě Zhōngguó wénhuà.|Tôi muốn tìm hiểu văn hóa Trung Quốc.
感兴趣|gǎn xìngqù|có hứng thú|我 对 历史 很 感兴趣。|wǒ duì lìshǐ hěn gǎn xìngqù.|Tôi rất hứng thú với lịch sử.
决定|juédìng|quyết định|她 决定 明年 去 留学。|tā juédìng míngnián qù liúxué.|Cô ấy quyết định sang năm đi du học.
照顾|zhàogù|chăm sóc|妈妈 生病 了， 我 在 家 照顾 她。|māma shēngbìng le, wǒ zài jiā zhàogù tā.|Mẹ bị ốm, tôi ở nhà chăm sóc mẹ.
关心|guānxīn|quan tâm|谢谢 你 的 关心。|xièxie nǐ de guānxīn.|Cảm ơn sự quan tâm của bạn.
必须|bìxū|phải, bắt buộc|明天 的 考试 很 重要， 你 必须 早 一点儿 睡。|míngtiān de kǎoshì hěn zhòngyào, nǐ bìxū zǎo yìdiǎnr shuì.|Bài thi ngày mai rất quan trọng, bạn phải ngủ sớm.
`
};
