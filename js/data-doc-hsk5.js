/* Đọc hiểu HSK 5 (js/luyen-hsk2.js). Tự soạn cho web này, CHƯA CÓ NGƯỜI BẢN NGỮ DUYỆT.
   Tạo bằng tools/tao-luyen-hsk5.py từ docs/HSK5-NGUON-LUYEN.txt: sửa ở file nguồn rồi chạy lại, không sửa ở đây.
   Cấu trúc giống data-doc-hsk4.js. Kiểm tra: python3 tools/kiem-tra-luyen-hsk2.py --cap 5 */
window.DOC5_GROUPS = [
 {
  "k": "song",
  "name": "Cuộc sống, sức khỏe"
 },
 {
  "k": "hoc",
  "name": "Học tập, công việc"
 },
 {
  "k": "xa",
  "name": "Xã hội, khoa học"
 },
 {
  "k": "di",
  "name": "Văn hóa, du lịch"
 }
];
window.READINGS5 = [
 {
  "id": "h5doc-01",
  "g": "song",
  "lv": 1,
  "t": "Bớt đi một nửa",
  "hz": "扔掉一半东西",
  "chu": "Cuộc sống",
  "lines": [
   "去年 冬天， 我 搬 了 一 次 家， 才 发现 自己 有 多少 没 用 的 东西。|qùnián dōngtiān, wǒ bānle yí cì jiā, cái fāxiàn zìjǐ yǒu duōshao méi yòng de dōngxi.|Mùa đông năm ngoái tôi chuyển nhà, mới phát hiện mình có bao nhiêu đồ vô dụng.",
   "光 衣服 就 装 了 十 二 个 大 袋子， 其中 一半 我 两 年 都 没 穿 过。|guāng yīfu jiù zhuāngle shí'èr ge dà dàizi, qízhōng yíbàn wǒ liǎng nián dōu méi chuānguo.|Riêng quần áo đã chất đầy mười hai túi lớn, trong đó một nửa hai năm tôi chưa mặc.",
   "柜子 里 还有 各种 促销 时 买 的 杯子、 盒子 和 从来 没 打开 过 的 电器。|guìzi li háiyǒu gèzhǒng cùxiāo shí mǎi de bēizi, hézi hé cónglái méi dǎkāiguo de diànqì.|Trong tủ còn đủ loại cốc, hộp mua lúc khuyến mãi và đồ điện chưa từng mở ra.",
   "我 坐 在 地上， 突然 觉得 很 累： 这些 东西 不但 占 空间， 还 占 我 的 时间。|wǒ zuò zài dìshang, tūrán juéde hěn lèi: zhèxiē dōngxi búdàn zhàn kōngjiān, hái zhàn wǒ de shíjiān.|Tôi ngồi trên sàn, bỗng thấy rất mệt: những thứ này không chỉ chiếm chỗ mà còn chiếm thời gian của tôi.",
   "于是 我 定 了 一 个 规则： 一 年 没 用 过 的， 就 送 人 或者 捐 出去。|yúshì wǒ dìngle yí ge guīzé: yì nián méi yòngguo de, jiù sòng rén huòzhě juān chūqu.|Thế là tôi đặt một quy tắc: thứ gì một năm không dùng thì đem cho hoặc quyên góp.",
   "最 难 处理 的 是 有 回忆 的 物品， 比如 以前 的 女朋友 送 的 围巾。|zuì nán chǔlǐ de shì yǒu huíyì de wùpǐn, bǐrú yǐqián de nǚpéngyou sòng de wéijīn.|Khó xử lý nhất là đồ có kỷ niệm, ví dụ chiếc khăn quàng bạn gái cũ tặng.",
   "后来 我 给 它们 拍 了 照片， 照片 留下， 东西 送 走。|hòulái wǒ gěi tāmen pāile zhàopiàn, zhàopiàn liúxià, dōngxi sòng zǒu.|Sau tôi chụp ảnh chúng, giữ ảnh lại, đồ thì đem cho.",
   "现在 我 的 房间 只有 原来 一半 的 东西， 打扫 一 次 只要 十 分钟。|xiànzài wǒ de fángjiān zhǐyǒu yuánlái yíbàn de dōngxi, dǎsǎo yí cì zhǐyào shí fēnzhōng.|Bây giờ phòng tôi chỉ còn một nửa đồ đạc so với trước, dọn một lần chỉ mất mười phút.",
   "更 意外 的 是， 我 花 钱 也 少 了， 因为 买 之前 我 会 先 问 自己： 真的 需要 吗？|gèng yìwài de shì, wǒ huā qián yě shǎo le, yīnwèi mǎi zhīqián wǒ huì xiān wèn zìjǐ: zhēnde xūyào ma?|Bất ngờ hơn là tôi cũng tiêu ít tiền đi, vì trước khi mua tôi sẽ hỏi mình: có thật sự cần không?"
  ],
  "qs": [
   {
    "k": "mc",
    "q": "Tác giả phát hiện mình nhiều đồ thừa khi nào?",
    "o": [
     "Lúc chuyển nhà",
     "Lúc sinh nhật",
     "Lúc mua tủ mới"
    ],
    "e": [
     0
    ],
    "x": "搬 了 一 次 家， 才 发现: chuyển nhà mới phát hiện."
   },
   {
    "k": "mc",
    "q": "Tác giả xử lý đồ có kỷ niệm thế nào?",
    "o": [
     "Chụp ảnh giữ lại, đồ đem cho",
     "Cất vào hộp",
     "Trả lại cho người tặng"
    ],
    "e": [
     6
    ],
    "x": "照片 留下， 东西 送 走: giữ ảnh, cho đồ."
   },
   {
    "k": "ds",
    "q": "那些 衣服， 作者 每 一 件 都 常常 穿。|nàxiē yīfu, zuòzhě měi yí jiàn dōu chángcháng chuān.",
    "a": false,
    "e": [
     1
    ],
    "x": "其中 一半 我 两 年 都 没 穿 过: một nửa số quần áo hai năm chưa mặc."
   },
   {
    "k": "dien",
    "q": "最 难 ___ 的 是 有 回忆 的 物品。|zuì nán ___ de shì yǒu huíyì de wùpǐn.",
    "o": [
     "处理",
     "管理",
     "办理"
    ],
    "e": [
     5
    ],
    "x": "处理 = xử lý. 管理 là quản lý, 办理 là làm thủ tục."
   },
   {
    "k": "y",
    "q": "Đoạn văn chủ yếu nói về điều gì?",
    "o": [
     "Bớt đồ đạc giúp cuộc sống nhẹ hơn",
     "Cách mua đồ khuyến mãi",
     "Cách trang trí phòng"
    ],
    "e": [
     4,
     7
    ],
    "x": "Cả bài kể việc bớt đồ và những thay đổi tốt sau đó."
   },
   {
    "k": "sl",
    "q": "Có thể đoán điều gì về tác giả bây giờ?",
    "o": [
     "Mua sắm cẩn thận hơn trước",
     "Muốn mua nhà lớn hơn",
     "Hối hận vì đã cho đồ"
    ],
    "e": [
     8
    ],
    "x": "买 之前 我 会 先 问 自己: trước khi mua đều tự hỏi mình có cần không."
   }
  ]
 },
 {
  "id": "h5doc-02",
  "g": "song",
  "lv": 2,
  "t": "Giấc ngủ của bố",
  "hz": "爸爸终于睡着了",
  "chu": "Sức khỏe",
  "lines": [
   "爸爸 退休 以后 开始 失眠， 常常 半夜 三 点 还 醒 着， 一 个 人 在 客厅 里 走 来 走 去。|bàba tuìxiū yǐhòu kāishǐ shīmián, chángcháng bànyè sān diǎn hái xǐngzhe, yí ge rén zài kètīng li zǒu lái zǒu qù.|Bố tôi nghỉ hưu xong thì mất ngủ, nhiều hôm ba giờ đêm vẫn còn thức, một mình đi đi lại lại trong phòng khách.",
   "他 试 过 中药， 也 试 过 喝 热 牛奶， 效果 都 不 明显。|tā shìguo zhōngyào, yě shìguo hē rè niúnǎi, xiàoguǒ dōu bù míngxiǎn.|Bố thử thuốc bắc, cũng thử uống sữa nóng, hiệu quả đều không rõ.",
   "医生 检查 以后 说， 他 身体 没有 毛病， 问题 出 在 心理 上。|yīshēng jiǎnchá yǐhòu shuō, tā shēntǐ méiyǒu máobìng, wèntí chū zài xīnlǐ shang.|Bác sĩ khám xong bảo cơ thể bố không có bệnh, vấn đề nằm ở tâm lý.",
   "三 十 年 来， 爸爸 每天 开 公交车， 忽然 不用 早 起 了， 他 反而 不 知道 该 做 什么。|sānshí nián lái, bàba měitiān kāi gōngjiāochē, hūrán búyòng zǎo qǐ le, tā fǎn'ér bù zhīdào gāi zuò shénme.|Ba mươi năm nay ngày nào bố cũng lái xe buýt, bỗng không phải dậy sớm nữa, bố lại không biết nên làm gì.",
   "白天 他 坐 在 沙发 上 看 电视， 看 着 看 着 就 睡 着 了， 晚上 自然 就 不 困。|báitiān tā zuò zài shāfā shang kàn diànshì, kànzhe kànzhe jiù shuì zháo le, wǎnshang zìrán jiù bú kùn.|Ban ngày bố ngồi sofa xem tivi, xem một lúc là ngủ mất, tối đương nhiên không buồn ngủ.",
   "妈妈 想 了 一 个 办法， 请 他 每天 早上 去 接 送 邻居 家 的 三 个 孩子 上学。|māma xiǎngle yí ge bànfǎ, qǐng tā měitiān zǎoshang qù jiē sòng línjū jiā de sān ge háizi shàngxué.|Mẹ nghĩ ra một cách: nhờ bố mỗi sáng đưa ba đứa trẻ nhà hàng xóm đi học.",
   "从此， 爸爸 又 开始 六 点 起床， 路上 还 给 孩子 们 讲 从前 开车 的 故事。|cóngcǐ, bàba yòu kāishǐ liù diǎn qǐchuáng, lùshang hái gěi háizimen jiǎng cóngqián kāichē de gùshi.|Từ đó bố lại dậy lúc sáu giờ, dọc đường còn kể cho bọn trẻ chuyện lái xe ngày trước.",
   "不 到 一 个 月， 他 晚上 十 点 就 睡 着 了， 睡 得 比 谁 都 香。|bú dào yí ge yuè, tā wǎnshang shí diǎn jiù shuì zháo le, shuì de bǐ shéi dōu xiāng.|Chưa đầy một tháng, mười giờ tối bố đã ngủ, ngủ ngon hơn ai hết.",
   "原来， 他 缺少 的 不 是 药， 而 是 一 个 需要 他 的 地方。|yuánlái, tā quēshǎo de bú shì yào, ér shì yí ge xūyào tā de dìfang.|Hóa ra thứ bố thiếu không phải là thuốc, mà là một nơi cần đến bố."
  ],
  "qs": [
   {
    "k": "mc",
    "q": "Bác sĩ nói gì về bố?",
    "o": [
     "Vấn đề ở tâm lý",
     "Bệnh tim",
     "Thiếu dinh dưỡng"
    ],
    "e": [
     2
    ],
    "x": "问题 出 在 心理 上: vấn đề nằm ở tâm lý."
   },
   {
    "k": "mc",
    "q": "Mẹ nhờ bố làm gì?",
    "o": [
     "Đưa trẻ hàng xóm đi học",
     "Lái xe buýt trở lại",
     "Nấu bữa sáng"
    ],
    "e": [
     5
    ],
    "x": "接 送 邻居 家 的 三 个 孩子 上学: đưa đón ba đứa trẻ nhà hàng xóm."
   },
   {
    "k": "ds",
    "q": "爸爸 退休 以前 是 公交车 司机。|bàba tuìxiū yǐqián shì gōngjiāochē sījī.",
    "a": true,
    "e": [
     3
    ],
    "x": "爸爸 每天 开 公交车: ngày nào bố cũng lái xe buýt."
   },
   {
    "k": "dien",
    "q": "他 试 过 喝 热 牛奶， 效果 都 不 ___。|tā shìguo hē rè niúnǎi, xiàoguǒ dōu bù ___.",
    "o": [
     "明显",
     "明确",
     "具体"
    ],
    "e": [
     1
    ],
    "x": "效果 明显 = hiệu quả rõ rệt. 明确 chỉ mục đích, thái độ rõ ràng."
   },
   {
    "k": "y",
    "q": "Câu nào nói đúng ý chính?",
    "o": [
     "Thấy mình có ích giúp bố ngủ ngon",
     "Uống sữa giúp ngủ ngon",
     "Người già nên ngủ nhiều"
    ],
    "e": [
     7,
     8
    ],
    "x": "Câu cuối nói thứ bố thiếu là 一 个 需要 他 的 地方."
   },
   {
    "k": "sl",
    "q": "Vì sao bố ngủ được trở lại?",
    "o": [
     "Ngày có việc làm, sống có nhịp",
     "Thuốc bắc có tác dụng",
     "Bố đổi giường"
    ],
    "e": [
     6,
     7
    ],
    "x": "Bố dậy sớm, có việc và có người cần, nên tối dễ ngủ."
   }
  ]
 },
 {
  "id": "h5doc-03",
  "g": "song",
  "lv": 2,
  "t": "Người hàng xóm không quen",
  "hz": "陌生的邻居",
  "chu": "Cuộc sống",
  "lines": [
   "我 每天 很 早 上班、 很 晚 下班， 在 这 座 楼 里 住 了 四 年， 却 不 认识 旁边 的 邻居。|wǒ měitiān hěn zǎo shàngbān, hěn wǎn xiàbān, zài zhè zuò lóu li zhùle sì nián, què bú rènshi pángbiān de línjū.|Ngày nào tôi cũng đi sớm về muộn, ở tòa nhà này bốn năm mà không quen hàng xóm bên cạnh.",
   "在 电梯 里 碰见 了， 大家 也 只是 低头 看 手机。|zài diàntī li pèngjiàn le, dàjiā yě zhǐshì dītóu kàn shǒujī.|Gặp nhau trong thang máy, mọi người cũng chỉ cúi đầu xem điện thoại.",
   "今年 夏天 的 一 个 晚上， 整个 小区 突然 停 电 了。|jīnnián xiàtiān de yí ge wǎnshang, zhěnggè xiǎoqū tūrán tíng diàn le.|Một tối mùa hè năm nay, cả khu bỗng mất điện.",
   "屋子 里 又 黑 又 热， 我 只好 拿 着 扇子 下 楼。|wūzi li yòu hēi yòu rè, wǒ zhǐhǎo názhe shànzi xià lóu.|Trong nhà vừa tối vừa nóng, tôi đành cầm quạt xuống lầu.",
   "没 想 到 楼下 已经 坐 满 了 人， 有 人 带 来 西瓜， 有 人 弹 起 了 琴， 孩子 们 围 着 大 树 跑 来 跑 去。|méi xiǎng dào lóuxià yǐjīng zuò mǎnle rén, yǒu rén dài lái xīguā, yǒu rén tán qǐle qín, háizimen wéizhe dà shù pǎo lái pǎo qù.|Không ngờ dưới lầu đã ngồi kín người, có người mang dưa hấu, có người chơi đàn, bọn trẻ chạy quanh gốc cây to.",
   "坐 在 我 旁边 的 年轻 人 笑 着 说： 我 就 住 在 你 对面， 常 听见 你 唱歌。|zuò zài wǒ pángbiān de niánqīng rén xiàozhe shuō: wǒ jiù zhù zài nǐ duìmiàn, cháng tīngjiàn nǐ chànggē.|Chàng trai ngồi cạnh cười nói: mình ở ngay đối diện, hay nghe bạn hát.",
   "我 的 脸 一下 子 红 了， 然后 我们 都 笑 了 起来。|wǒ de liǎn yíxià zi hóng le, ránhòu wǒmen dōu xiàole qǐlai.|Mặt tôi đỏ bừng lên, rồi cả hai đều phá lên cười.",
   "两 个 小时 以后 来 电 了， 可是 大家 聊 得 那么 开心， 谁 都 不 愿意 先 上 楼。|liǎng ge xiǎoshí yǐhòu lái diàn le, kěshì dàjiā liáo de nàme kāixīn, shéi dōu bú yuànyì xiān shàng lóu.|Hai tiếng sau có điện, nhưng mọi người trò chuyện vui quá, chẳng ai muốn lên nhà trước.",
   "后来 我们 建 了 一 个 群， 每 个 月 最后 一 个 周 五， 大家 主动 关 灯， 下 楼 聊天儿。|hòulái wǒmen jiànle yí ge qún, měi ge yuè zuìhòu yí ge zhōu wǔ, dàjiā zhǔdòng guān dēng, xià lóu liáotiānr.|Sau đó chúng tôi lập một nhóm, thứ sáu cuối cùng mỗi tháng mọi người chủ động tắt đèn, xuống lầu trò chuyện."
  ],
  "qs": [
   {
    "k": "mc",
    "q": "Vì sao tác giả xuống lầu?",
    "o": [
     "Mất điện, trong nhà tối và nóng",
     "Muốn mua dưa hấu",
     "Nghe thấy tiếng đàn"
    ],
    "e": [
     2,
     3
    ],
    "x": "停 电 了， 屋子 里 又 黑 又 热: mất điện nên vừa tối vừa nóng."
   },
   {
    "k": "mc",
    "q": "Người ngồi cạnh tác giả là ai?",
    "o": [
     "Hàng xóm đối diện",
     "Bạn học cũ",
     "Bảo vệ khu nhà"
    ],
    "e": [
     5
    ],
    "x": "我 就 住 在 你 对面: mình ở ngay đối diện bạn."
   },
   {
    "k": "ds",
    "q": "来 电 以后， 大家 马上 就 上 楼 了。|lái diàn yǐhòu, dàjiā mǎshàng jiù shàng lóu le.",
    "a": false,
    "e": [
     7
    ],
    "x": "谁 都 不 愿意 先 上 楼: chẳng ai muốn lên trước."
   },
   {
    "k": "dien",
    "q": "大家 ___ 关 灯， 下 楼 聊天儿。|dàjiā ___ guān dēng, xià lóu liáotiānr.",
    "o": [
     "主动",
     "被动",
     "自动"
    ],
    "e": [
     8
    ],
    "x": "主动 = tự nguyện, chủ động. 自动 là tự động, dùng cho máy."
   },
   {
    "k": "y",
    "q": "Đoạn văn kể điều gì?",
    "o": [
     "Một lần mất điện làm hàng xóm gần nhau",
     "Vì sao nên tiết kiệm điện",
     "Cách học đàn"
    ],
    "e": [
     2,
     8
    ],
    "x": "Từ một tối mất điện, người trong khu quen nhau và hẹn gặp hằng tháng."
   },
   {
    "k": "sl",
    "q": "Vì sao họ tự tắt đèn mỗi tháng một lần?",
    "o": [
     "Muốn có lại buổi tối vui như hôm đó",
     "Tiền điện quá đắt",
     "Quy định của khu nhà"
    ],
    "e": [
     7,
     8
    ],
    "x": "Ai cũng luyến tiếc tối hôm đó nên tạo dịp để gặp lại."
   }
  ]
 },
 {
  "id": "h5doc-04",
  "g": "song",
  "lv": 2,
  "t": "Bức thư gửi mười năm sau",
  "hz": "写给十年后的自己",
  "chu": "Tâm trạng",
  "lines": [
   "十 八 岁 生日 那 天， 老师 让 我们 给 十 年 以后 的 自己 写 一 封 信。|shíbā suì shēngrì nà tiān, lǎoshī ràng wǒmen gěi shí nián yǐhòu de zìjǐ xiě yì fēng xìn.|Hôm sinh nhật mười tám tuổi, thầy giáo cho chúng tôi viết một bức thư gửi mình của mười năm sau.",
   "那 时候 我 充满 自信， 对 未来 没有 任何 怀疑， 写 道： 你 一定 已经 是 有名 的 导演 了 吧？|nà shíhou wǒ chōngmǎn zìxìn, duì wèilái méiyǒu rènhé huáiyí, xiě dào: nǐ yídìng yǐjīng shì yǒumíng de dǎoyǎn le ba?|Hồi đó tôi tràn đầy tự tin, không chút nghi ngờ tương lai, viết: chắc bạn đã là đạo diễn nổi tiếng rồi nhỉ?",
   "上 个 月， 这 封 信 准时 寄 到 了 我 手 里。|shàng ge yuè, zhè fēng xìn zhǔnshí jì dàole wǒ shǒu li.|Tháng trước, bức thư này được gửi đến tay tôi đúng hẹn.",
   "我 现在 在 一 家 小 公司 上班， 很 普通， 每天 做 表格、 回 邮件， 似乎 早 就 忘 了 从前 的 目标。|wǒ xiànzài zài yì jiā xiǎo gōngsī shàngbān, hěn pǔtōng, měitiān zuò biǎogé, huí yóujiàn, sìhū zǎo jiù wàngle cóngqián de mùbiāo.|Bây giờ tôi là nhân viên bình thường của một công ty nhỏ, ngày ngày làm bảng biểu, trả lời thư, dường như đã quên từ lâu mục tiêu ngày trước.",
   "读 着 那些 大胆 的 梦想， 我 又 想 笑 又 想 哭。|dúzhe nàxiē dàdǎn de mèngxiǎng, wǒ yòu xiǎng xiào yòu xiǎng kū.|Đọc những ước mơ táo bạo ấy, tôi vừa muốn cười vừa muốn khóc.",
   "信 的 最后 还有 一 句 话： 如果 没有 实现， 也 没关系， 只要 你 还 喜欢 讲 故事。|xìn de zuìhòu háiyǒu yí jù huà: rúguǒ méiyǒu shíxiàn, yě méiguānxi, zhǐyào nǐ hái xǐhuan jiǎng gùshi.|Cuối thư còn một câu: nếu chưa thực hiện được cũng không sao, chỉ cần bạn vẫn thích kể chuyện.",
   "我 沉默 了 很 久， 想 起 自己 已经 三 年 没有 写 过 一 个 字 了。|wǒ chénmòle hěn jiǔ, xiǎng qǐ zìjǐ yǐjīng sān nián méiyǒu xiěguo yí ge zì le.|Tôi im lặng rất lâu, nhớ ra đã ba năm mình không viết một chữ nào.",
   "当 天 晚上， 我 激动 得 睡 不 着， 重新 打开 电脑， 写 了 一 个 只有 两 页 的 小 故事。|dāng tiān wǎnshang, wǒ jīdòng de shuì bu zháo, chóngxīn dǎkāi diànnǎo, xiěle yí ge zhǐyǒu liǎng yè de xiǎo gùshi.|Ngay tối đó tôi xúc động đến không ngủ được, mở lại máy tính, viết một câu chuyện nhỏ chỉ hai trang.",
   "它 也许 永远 不 会 变成 电影， 但是 十 八 岁 的 我 应该 会 满意。|tā yěxǔ yǒngyuǎn bú huì biànchéng diànyǐng, dànshì shíbā suì de wǒ yīnggāi huì mǎnyì.|Có lẽ nó mãi mãi không thành phim, nhưng tôi của tuổi mười tám hẳn sẽ hài lòng."
  ],
  "qs": [
   {
    "k": "mc",
    "q": "Hồi mười tám tuổi tác giả mơ làm gì?",
    "o": [
     "Đạo diễn",
     "Nhà báo",
     "Giáo viên"
    ],
    "e": [
     1
    ],
    "x": "你 一定 已经 是 有名 的 导演 了 吧: chắc đã là đạo diễn nổi tiếng."
   },
   {
    "k": "mc",
    "q": "Bây giờ tác giả làm gì?",
    "o": [
     "Nhân viên công ty nhỏ",
     "Đạo diễn phim",
     "Nhà văn"
    ],
    "e": [
     3
    ],
    "x": "我 现在 在 一 家 小 公司 上班: đi làm ở một công ty nhỏ."
   },
   {
    "k": "ds",
    "q": "收到 信 的 那 天 晚上， 作者 又 开始 写 故事 了。|shōudào xìn de nà tiān wǎnshang, zuòzhě yòu kāishǐ xiě gùshi le.",
    "a": true,
    "e": [
     7
    ],
    "x": "重新 打开 电脑: ngay tối đó đã mở máy viết lại."
   },
   {
    "k": "dien",
    "q": "那 时候 我 ___ 自信。|nà shíhou wǒ ___ zìxìn.",
    "o": [
     "充满",
     "充足",
     "足够"
    ],
    "e": [
     1
    ],
    "x": "充满 自信 = tràn đầy tự tin. 充足 tả thời gian, tiền bạc đầy đủ."
   },
   {
    "k": "y",
    "q": "Bài viết muốn nói điều gì?",
    "o": [
     "Giữ điều mình yêu thích, dù chưa thành công",
     "Không nên mơ ước quá lớn",
     "Nên viết thư nhiều hơn"
    ],
    "e": [
     5,
     8
    ],
    "x": "Câu trong thư 只要 你 还 喜欢 讲 故事 là ý chính."
   },
   {
    "k": "sl",
    "q": "Vì sao tác giả vừa muốn cười vừa muốn khóc?",
    "o": [
     "Ước mơ xưa khác xa hiện tại",
     "Bức thư viết sai nhiều chữ",
     "Thư đến quá muộn"
    ],
    "e": [
     3,
     4
    ],
    "x": "Ngày xưa mơ làm đạo diễn, bây giờ làm nhân viên văn phòng."
   }
  ]
 },
 {
  "id": "h5doc-05",
  "g": "song",
  "lv": 1,
  "t": "Ăn chậm lại",
  "hz": "慢慢吃饭",
  "chu": "Sức khỏe",
  "lines": [
   "我 以前 吃 一 顿 午饭 只要 六 分钟， 而且 总是 一边 吃 一边 回 消息。|wǒ yǐqián chī yí dùn wǔfàn zhǐyào liù fēnzhōng, érqiě zǒngshì yìbiān chī yìbiān huí xiāoxi.|Trước đây tôi ăn một bữa trưa chỉ mất sáu phút, mà lúc nào cũng vừa ăn vừa trả lời tin nhắn.",
   "去年 体检， 医生 说 我 的 胃 出 了 问题， 体重 也 超过 了 标准。|qùnián tǐjiǎn, yīshēng shuō wǒ de wèi chūle wèntí, tǐzhòng yě chāoguòle biāozhǔn.|Năm ngoái đi khám sức khỏe, bác sĩ nói dạ dày tôi có vấn đề, cân nặng cũng vượt chuẩn.",
   "他 没有 给 我 开 药， 只 提 了 一 个 要求： 每 顿 饭 至少 吃 二 十 分钟。|tā méiyǒu gěi wǒ kāi yào, zhǐ tíle yí ge yāoqiú: měi dùn fàn zhìshǎo chī èrshí fēnzhōng.|Ông không kê thuốc, chỉ đưa ra một yêu cầu: mỗi bữa ăn ít nhất hai mươi phút.",
   "听 起来 很 简单， 做 起来 却 很 难， 我 根本 控制 不 住 自己 的 速度。|tīng qǐlai hěn jiǎndān, zuò qǐlai què hěn nán, wǒ gēnběn kòngzhì bu zhù zìjǐ de sùdù.|Nghe thì đơn giản, làm lại rất khó, tôi hoàn toàn không kiềm được tốc độ của mình.",
   "大脑 需要 二 十 分钟 左右 才 能 感觉 到 饱， 吃 得 太 快， 不但 影响 消化， 还 容易 吃 多。|dànǎo xūyào èrshí fēnzhōng zuǒyòu cái néng gǎnjué dào bǎo, chī de tài kuài, búdàn yǐngxiǎng xiāohuà, hái róngyì chī duō.|Não cần khoảng hai mươi phút mới cảm thấy no, ăn nhanh quá không chỉ ảnh hưởng tiêu hóa mà còn dễ ăn nhiều.",
   "我 把 手机 放 进 包 里， 每 吃 一 口 就 放 下 筷子， 慢 慢 地 咬， 慢 慢 地 尝。|wǒ bǎ shǒujī fàng jìn bāo li, měi chī yì kǒu jiù fàng xià kuàizi, mànmàn de yǎo, mànmàn de cháng.|Tôi cất điện thoại vào túi, cứ ăn một miếng lại đặt đũa xuống, nhai chậm, nếm chậm.",
   "第 一 周 我 差点儿 放弃， 因为 同事 们 早 就 吃 完 走 了。|dì yī zhōu wǒ chàdiǎnr fàngqì, yīnwèi tóngshìmen zǎo jiù chī wán zǒu le.|Tuần đầu tôi suýt bỏ cuộc, vì đồng nghiệp đã ăn xong đi từ lâu.",
   "两 个 月 以后， 我 逐渐 适应 了 这 种 速度， 瘦 了 四 公斤， 下午 也 不 再 觉得 困， 精力 好多 了。|liǎng ge yuè yǐhòu, wǒ zhújiàn shìyìngle zhè zhǒng sùdù, shòule sì gōngjīn, xiàwǔ yě bú zài juéde kùn, jīnglì hǎoduō le.|Hai tháng sau tôi dần quen với tốc độ này, gầy đi bốn cân, buổi chiều cũng không còn buồn ngủ, khỏe khoắn hơn nhiều.",
   "我 第 一 次 发现， 原来 食堂 的 米饭 有 一点儿 甜。|wǒ dì yī cì fāxiàn, yuánlái shítáng de mǐfàn yǒu yìdiǎnr tián.|Lần đầu tôi phát hiện, hóa ra cơm ở nhà ăn có vị hơi ngọt."
  ],
  "qs": [
   {
    "k": "mc",
    "q": "Bác sĩ yêu cầu điều gì?",
    "o": [
     "Mỗi bữa ăn ít nhất hai mươi phút",
     "Uống thuốc mỗi ngày",
     "Không ăn cơm"
    ],
    "e": [
     2
    ],
    "x": "每 顿 饭 至少 吃 二 十 分钟: mỗi bữa ít nhất hai mươi phút."
   },
   {
    "k": "mc",
    "q": "Vì sao ăn nhanh dễ ăn nhiều?",
    "o": [
     "Não chưa kịp cảm thấy no",
     "Đồ ăn quá ngon",
     "Dạ dày to ra"
    ],
    "e": [
     4
    ],
    "x": "大脑 需要 二 十 分钟 左右 才 能 感觉 到 饱."
   },
   {
    "k": "ds",
    "q": "医生 给 作者 开 了 很 多 药。|yīshēng gěi zuòzhě kāile hěn duō yào.",
    "a": false,
    "e": [
     2
    ],
    "x": "他 没有 给 我 开 药: ông không kê thuốc."
   },
   {
    "k": "dien",
    "q": "听 起来 很 简单， 做 起来 ___ 很 难。|tīng qǐlai hěn jiǎndān, zuò qǐlai ___ hěn nán.",
    "o": [
     "却",
     "既",
     "便"
    ],
    "e": [
     3
    ],
    "x": "却 = lại, nối hai ý trái ngược."
   },
   {
    "k": "y",
    "q": "Bài này chủ yếu nói về điều gì?",
    "o": [
     "Ăn chậm có lợi cho cơ thể",
     "Cơm nhà ăn rất ngon",
     "Cách nấu cơm"
    ],
    "e": [
     2,
     7
    ],
    "x": "Bài kể việc tập ăn chậm và kết quả sau hai tháng."
   },
   {
    "k": "sl",
    "q": "Câu cuối cho thấy điều gì?",
    "o": [
     "Ăn chậm mới cảm nhận được mùi vị",
     "Nhà ăn vừa đổi gạo",
     "Tác giả bỏ thêm đường"
    ],
    "e": [
     5,
     8
    ],
    "x": "Trước kia ăn vội nên không nhận ra vị ngọt của cơm."
   }
  ]
 },
 {
  "id": "h5doc-06",
  "g": "hoc",
  "lv": 2,
  "t": "Buổi phỏng vấn thất bại",
  "hz": "一次失败的面试",
  "chu": "Công việc",
  "lines": [
   "大学 毕业 那 年， 我 去 一 家 大 公司 面试。|dàxué bìyè nà nián, wǒ qù yì jiā dà gōngsī miànshì.|Năm tốt nghiệp đại học, tôi đi phỏng vấn ở một công ty lớn.",
   "前面 几 个 问题 我 回答 得 很 顺利， 经理 一直 在 点头， 我 心里 悄悄 地 高兴。|qiánmiàn jǐ ge wèntí wǒ huídá de hěn shùnlì, jīnglǐ yìzhí zài diǎntóu, wǒ xīnlǐ qiāoqiāo de gāoxìng.|Mấy câu đầu tôi trả lời rất suôn sẻ, giám đốc cứ gật đầu, tôi thầm vui trong lòng.",
   "最后 他 问： 你 最 大 的 缺点 是 什么？|zuìhòu tā wèn: nǐ zuì dà de quēdiǎn shì shénme?|Cuối cùng ông hỏi: khuyết điểm lớn nhất của bạn là gì?",
   "我 按照 网上 的 标准 答案 说： 我 的 缺点 就是 太 追求 完美。|wǒ ànzhào wǎngshang de biāozhǔn dá'àn shuō: wǒ de quēdiǎn jiùshì tài zhuīqiú wánměi.|Tôi theo đáp án mẫu trên mạng, nói: khuyết điểm của tôi là quá theo đuổi sự hoàn hảo.",
   "他 笑 了 笑， 合 上 我 的 简历， 说 今天 已经 有 六 个 人 这样 回答 了。|tā xiàole xiào, hé shàng wǒ de jiǎnlì, shuō jīntiān yǐjīng yǒu liù ge rén zhèyàng huídá le.|Ông cười, gập lý lịch của tôi lại, nói hôm nay đã có sáu người trả lời như thế.",
   "结果 当然 是 没有 被 录取， 我 为 此 难过 了 好 几 天。|jiéguǒ dāngrán shì méiyǒu bèi lùqǔ, wǒ wèi cǐ nánguòle hǎo jǐ tiān.|Kết quả đương nhiên là không được nhận, tôi buồn vì chuyện đó mấy ngày liền.",
   "第二 次 面试， 我 决定 说 真 话： 我 不 善于 在 很 多 人 面前 讲话， 所以 报名 参加 了 演讲 班。|dì'èr cì miànshì, wǒ juédìng shuō zhēn huà: wǒ bú shànyú zài hěn duō rén miànqián jiǎnghuà, suǒyǐ bàomíng cānjiāle yǎnjiǎng bān.|Lần phỏng vấn thứ hai, tôi quyết định nói thật: tôi không giỏi nói trước đông người, nên đã đăng ký lớp hùng biện.",
   "那 位 主任 抬 起 头， 第 一 次 认真 地 看 着 我， 问 我 学 得 怎么样。|nà wèi zhǔrèn tái qǐ tóu, dì yī cì rènzhēn de kànzhe wǒ, wèn wǒ xué de zěnmeyàng.|Vị chủ nhiệm ấy ngẩng đầu, lần đầu nhìn tôi chăm chú, hỏi tôi học thế nào.",
   "我 得到 了 那 份 工作， 也 明白 了 一 个 道理： 真诚 比 完美 更 有 力量。|wǒ dédàole nà fèn gōngzuò, yě míngbaile yí ge dàolǐ: zhēnchéng bǐ wánměi gèng yǒu lìliàng.|Tôi được nhận công việc đó, cũng hiểu ra một điều: chân thành mạnh hơn hoàn hảo."
  ],
  "qs": [
   {
    "k": "mc",
    "q": "Lần đầu, câu nào khiến tác giả thất bại?",
    "o": [
     "Câu hỏi về khuyết điểm",
     "Câu hỏi về lương",
     "Câu hỏi về trường học"
    ],
    "e": [
     2,
     3
    ],
    "x": "你 最 大 的 缺点 是 什么: khuyết điểm lớn nhất là gì."
   },
   {
    "k": "mc",
    "q": "Lần thứ hai tác giả nói khuyết điểm gì?",
    "o": [
     "Không giỏi nói trước đông người",
     "Quá cầu toàn",
     "Hay đến muộn"
    ],
    "e": [
     6
    ],
    "x": "我 不 善于 在 很 多 人 面前 讲话."
   },
   {
    "k": "ds",
    "q": "第 一 位 经理 觉得 作者 的 回答 很 特别。|dì yī wèi jīnglǐ juéde zuòzhě de huídá hěn tèbié.",
    "a": false,
    "e": [
     4
    ],
    "x": "今天 已经 有 六 个人 这样 回答 了: đã có sáu người trả lời y như vậy."
   },
   {
    "k": "dien",
    "q": "我 不 ___ 在 很 多 人 面前 讲话。|wǒ bú ___ zài hěn duō rén miànqián jiǎnghuà.",
    "o": [
     "善于",
     "善良",
     "关于"
    ],
    "e": [
     6
    ],
    "x": "善于 + động từ = giỏi việc gì. 善良 là hiền lành, tốt bụng."
   },
   {
    "k": "y",
    "q": "Bài học của câu chuyện là gì?",
    "o": [
     "Nói thật tốt hơn nói câu mẫu",
     "Không nên đi phỏng vấn",
     "Phải trả lời thật nhanh"
    ],
    "e": [
     8
    ],
    "x": "真诚 比 完美 更 有 力量: chân thành mạnh hơn hoàn hảo."
   },
   {
    "k": "sl",
    "q": "Vì sao vị chủ nhiệm nhìn tác giả chăm chú?",
    "o": [
     "Câu trả lời thật và có cách khắc phục",
     "Tác giả nói quá to",
     "Lý lịch viết sai"
    ],
    "e": [
     6,
     7
    ],
    "x": "Tác giả vừa nói thật vừa cho thấy mình đang sửa khuyết điểm."
   }
  ]
 },
 {
  "id": "h5doc-07",
  "g": "hoc",
  "lv": 1,
  "t": "Phòng học lúc sáu giờ sáng",
  "hz": "早上六点的教室",
  "chu": "Học tập",
  "lines": [
   "高 三 那 年， 我 的 数学 成绩 一直 不 及格。|gāo sān nà nián, wǒ de shùxué chéngjì yìzhí bù jígé.|Năm lớp mười hai, điểm toán của tôi luôn không đạt.",
   "我 以为 自己 从小 就 笨， 对 考 大学 完全 没有 信心， 已经 准备 放弃 了。|wǒ yǐwéi zìjǐ cóngxiǎo jiù bèn, duì kǎo dàxué wánquán méiyǒu xìnxīn, yǐjīng zhǔnbèi fàngqì le.|Tôi tưởng mình từ nhỏ đã kém, hoàn toàn không có lòng tin thi đại học, đã định bỏ cuộc.",
   "有 一 天 我 来 得 特别 早， 发现 教室 的 灯 已经 亮 了。|yǒu yì tiān wǒ lái de tèbié zǎo, fāxiàn jiàoshì de dēng yǐjīng liàng le.|Một hôm tôi đến rất sớm, phát hiện đèn phòng học đã sáng.",
   "坐 在 里面 的， 竟然 是 班 里 数学 最好 的 同学。|zuò zài lǐmiàn de, jìngrán shì bān li shùxué zuìhǎo de tóngxué.|Ngồi bên trong lại là bạn giỏi toán nhất lớp.",
   "他 的 桌子 上 放 着 四 本 写 满 的 练习 本， 有些 题目 他 重复 做 了 五 六 遍。|tā de zhuōzi shang fàngzhe sì běn xiě mǎn de liànxí běn, yǒuxiē tímù tā chóngfù zuòle wǔ liù biàn.|Trên bàn cậu ấy để bốn quyển vở viết kín, có những bài cậu ấy làm đi làm lại năm sáu lần.",
   "他 不好意思 地 说： 我 反应 慢， 所以 只能 比 别人 早 到 一会儿， 靠 勤奋 追 上 你们。|tā bùhǎoyìsi de shuō: wǒ fǎnyìng màn, suǒyǐ zhǐnéng bǐ biéren zǎo dào yíhuìr, kào qínfèn zhuī shàng nǐmen.|Cậu ấy ngượng ngùng nói: mình phản ứng chậm, nên chỉ còn cách đến sớm hơn người khác một chút, nhờ chăm chỉ mà đuổi kịp các cậu.",
   "从 第二 天 起， 六 点 的 教室 里 有 了 两 个 人。|cóng dì'èr tiān qǐ, liù diǎn de jiàoshì li yǒule liǎng ge rén.|Từ hôm sau, phòng học lúc sáu giờ có hai người.",
   "我们 很 少 说话， 遇到 难题 才 小 声 讨论， 彼此 鼓励。|wǒmen hěn shǎo shuōhuà, yùdào nántí cái xiǎo shēng tǎolùn, bǐcǐ gǔlì.|Chúng tôi ít nói chuyện, gặp bài khó mới bàn nhỏ với nhau, động viên lẫn nhau.",
   "高考 时， 我 的 数学 得 了 一 百 二 十 八 分。|gāokǎo shí, wǒ de shùxué déle yì bǎi èrshíbā fēn.|Kỳ thi đại học, tôi được một trăm hai mươi tám điểm toán.",
   "后来 我 常常 想， 厉害 的 人 也许 只是 没有 告诉 你， 他 几 点 起床。|hòulái wǒ chángcháng xiǎng, lìhai de rén yěxǔ zhǐshì méiyǒu gàosu nǐ, tā jǐ diǎn qǐchuáng.|Sau này tôi hay nghĩ, người giỏi có lẽ chỉ là chưa nói cho bạn biết họ dậy lúc mấy giờ."
  ],
  "qs": [
   {
    "k": "mc",
    "q": "Tác giả gặp ai trong phòng học?",
    "o": [
     "Bạn giỏi toán nhất lớp",
     "Thầy giáo toán",
     "Người trực nhật"
    ],
    "e": [
     3
    ],
    "x": "班 里 数学 最好 的 同学: bạn giỏi toán nhất lớp."
   },
   {
    "k": "mc",
    "q": "Vì sao bạn ấy đến sớm?",
    "o": [
     "Thấy mình phản ứng chậm",
     "Nhà ở rất xa",
     "Thích phòng học yên tĩnh"
    ],
    "e": [
     5
    ],
    "x": "我 反应 慢， 所以 只能 比 别人 早 到 一会儿."
   },
   {
    "k": "ds",
    "q": "每天 早上， 他们 一直 大 声 地 讨论。|měitiān zǎoshang, tāmen yìzhí dà shēng de tǎolùn.",
    "a": false,
    "e": [
     7
    ],
    "x": "我们 很 少 说话， 遇到 难题 才 小 声 讨论: ít nói, gặp bài khó mới bàn nhỏ."
   },
   {
    "k": "dien",
    "q": "有些 题目 他 ___ 做 了 五 六 遍。|yǒuxiē tímù tā ___ zuòle wǔ liù biàn.",
    "o": [
     "重复",
     "恢复",
     "反映"
    ],
    "e": [
     4
    ],
    "x": "重复 = lặp lại. 恢复 là hồi phục."
   },
   {
    "k": "y",
    "q": "Câu chuyện muốn nói điều gì?",
    "o": [
     "Giỏi là nhờ chăm chỉ",
     "Toán là môn khó nhất",
     "Nên học một mình"
    ],
    "e": [
     4,
     9
    ],
    "x": "Bạn giỏi nhất lớp hóa ra là người làm bài nhiều nhất."
   },
   {
    "k": "sl",
    "q": "Câu cuối có nghĩa là gì?",
    "o": [
     "Sau tài năng là nỗ lực mà ta không thấy",
     "Người giỏi dậy rất muộn",
     "Không nên hỏi giờ dậy của người khác"
    ],
    "e": [
     9
    ],
    "x": "Người ta thấy kết quả mà không thấy việc dậy sớm để học."
   }
  ]
 },
 {
  "id": "h5doc-08",
  "g": "hoc",
  "lv": 3,
  "t": "Ông chủ trẻ và người thợ già",
  "hz": "年轻老板和老师傅",
  "chu": "Công việc",
  "lines": [
   "张 老板 三 十 岁 那 年 买 下 了 一 家 快要 关 门 的 家具 厂。|Zhāng lǎobǎn sānshí suì nà nián mǎi xiàle yì jiā kuàiyào guān mén de jiājù chǎng.|Năm ba mươi tuổi, ông chủ Trương mua lại một xưởng đồ gỗ sắp đóng cửa.",
   "他 引进 了 最 先进 的 机器， 产量 很 快 提高 了 两 倍。|tā yǐnjìnle zuì xiānjìn de jīqì, chǎnliàng hěn kuài tígāole liǎng bèi.|Anh nhập về máy móc tiên tiến nhất, sản lượng nhanh chóng tăng hai lần.",
   "厂 里 有 位 姓 李 的 老 师傅， 做 椅子 从来 不用 机器， 一 个 星期 才 做 一 把。|chǎng li yǒu wèi xìng Lǐ de lǎo shīfu, zuò yǐzi cónglái búyòng jīqì, yí ge xīngqī cái zuò yì bǎ.|Trong xưởng có bác thợ già họ Lý, đóng ghế không bao giờ dùng máy, một tuần mới xong một chiếc.",
   "有 人 劝 老板 让 他 退休， 说 这样 效率 太 低。|yǒu rén quàn lǎobǎn ràng tā tuìxiū, shuō zhèyàng xiàolǜ tài dī.|Có người khuyên ông chủ cho bác nghỉ hưu, nói như vậy hiệu suất quá thấp.",
   "张 老板 没有 答应， 反而 给 李 师傅 单独 建 了 一 间 工作 室。|Zhāng lǎobǎn méiyǒu dāying, fǎn'ér gěi Lǐ shīfu dāndú jiànle yì jiān gōngzuò shì.|Ông chủ Trương không đồng ý, trái lại còn xây riêng cho bác Lý một phòng làm việc.",
   "第二 年， 市场 上 到处 都 是 相似 的 便宜 家具， 厂 里 的 销量 下降 了 一半。|dì'èr nián, shìchǎng shang dàochù dōu shì xiāngsì de piányi jiājù, chǎng li de xiāoliàng xiàjiàngle yíbàn.|Năm sau, trên thị trường đâu cũng có đồ gỗ rẻ na ná nhau, doanh số của xưởng giảm một nửa.",
   "只有 李 师傅 的 椅子， 客户 要 提前 半年 预订， 价格 是 普通 椅子 的 二 十 倍。|zhǐyǒu Lǐ shīfu de yǐzi, kèhù yào tíqián bànnián yùdìng, jiàgé shì pǔtōng yǐzi de èrshí bèi.|Chỉ có ghế của bác Lý là khách phải đặt trước nửa năm, giá gấp hai mươi lần ghế thường.",
   "如今， 厂 里 有 十 二 个 年轻 人 跟 着 他 学习， 机器 和 手工 各 做 各 的。|rújīn, chǎng li yǒu shí'èr ge niánqīng rén gēnzhe tā xuéxí, jīqì hé shǒugōng gè zuò gè de.|Ngày nay trong xưởng có mười hai người trẻ theo bác học, máy và tay mỗi bên làm phần của mình.",
   "张 老板 说， 机器 让 我们 活 下来， 手工 让 别人 记住 我们。|Zhāng lǎobǎn shuō, jīqì ràng wǒmen huó xiàlái, shǒugōng ràng biéren jìzhù wǒmen.|Ông chủ Trương nói, máy móc giúp chúng tôi sống sót, thủ công khiến người ta nhớ đến chúng tôi."
  ],
  "qs": [
   {
    "k": "mc",
    "q": "Bác Lý làm một chiếc ghế mất bao lâu?",
    "o": [
     "Một tuần",
     "Nửa năm",
     "Một ngày"
    ],
    "e": [
     2
    ],
    "x": "一 个 星期 才 做 一 把: một tuần mới xong một chiếc."
   },
   {
    "k": "mc",
    "q": "Năm thứ hai doanh số xưởng giảm vì sao?",
    "o": [
     "Thị trường đầy đồ rẻ giống nhau",
     "Máy bị hỏng",
     "Bác Lý nghỉ hưu"
    ],
    "e": [
     5
    ],
    "x": "到处 都 是 相似 的 便宜 家具: đâu cũng có đồ rẻ na ná nhau."
   },
   {
    "k": "ds",
    "q": "张 老板 同意 让 李 师傅 退休。|Zhāng lǎobǎn tóngyì ràng Lǐ shīfu tuìxiū.",
    "a": false,
    "e": [
     3,
     4
    ],
    "x": "张 老板 没有 答应: ông chủ không đồng ý."
   },
   {
    "k": "dien",
    "q": "他 ___ 了 最 先进 的 机器。|tā ___le zuì xiānjìn de jīqì.",
    "o": [
     "引进",
     "引起",
     "进入"
    ],
    "e": [
     1
    ],
    "x": "引进 = nhập về, đưa vào dùng. 引起 là gây ra."
   },
   {
    "k": "y",
    "q": "Ý chính của bài là gì?",
    "o": [
     "Máy móc và thủ công đều có giá trị riêng",
     "Nên bỏ hết máy móc",
     "Đồ rẻ luôn bán chạy"
    ],
    "e": [
     7,
     8
    ],
    "x": "Câu cuối nêu rõ vai trò của cả hai."
   },
   {
    "k": "sl",
    "q": "Vì sao ghế của bác Lý bán được giá cao?",
    "o": [
     "Khác biệt, không làm hàng loạt được",
     "Gỗ nhập từ nước ngoài",
     "Có in tên ông chủ"
    ],
    "e": [
     5,
     6
    ],
    "x": "Khi đồ trên thị trường giống nhau, ghế làm tay trở nên đặc biệt."
   }
  ]
 },
 {
  "id": "h5doc-09",
  "g": "hoc",
  "lv": 1,
  "t": "Mỗi ngày một câu",
  "hz": "一天一句话",
  "chu": "Học tập",
  "lines": [
   "我 学 汉语 学 了 两 年， 考试 成绩 不错， 可是 一 开 口 就 紧张， 根本 不 敢 跟 陌生 人 交流。|wǒ xué Hànyǔ xuéle liǎng nián, kǎoshì chéngjì búcuò, kěshì yì kāi kǒu jiù jǐnzhāng, gēnběn bù gǎn gēn mòshēng rén jiāoliú.|Tôi học tiếng Trung hai năm, điểm thi không tệ, nhưng cứ mở miệng là căng thẳng, hoàn toàn không dám trò chuyện với người lạ.",
   "中国 朋友 给 我 出 了 个 主意： 每天 录 一 句 话， 发 到 网上。|Zhōngguó péngyou gěi wǒ chūle ge zhǔyi: měitiān lù yí jù huà, fā dào wǎngshang.|Bạn người Trung Quốc bày cho tôi một cách: mỗi ngày ghi âm một câu, đăng lên mạng.",
   "第 一 天， 我 录 了 十 九 遍 才 敢 发 出去， 只有 三 个 人 点赞。|dì yī tiān, wǒ lùle shíjiǔ biàn cái gǎn fā chūqu, zhǐyǒu sān ge rén diǎnzàn.|Ngày đầu tôi ghi mười chín lần mới dám đăng, chỉ có ba người thích.",
   "第 十 天， 有 人 留言 帮 我 改正 发音， 我 就 按照 他 说 的 重新 念。|dì shí tiān, yǒu rén liúyán bāng wǒ gǎizhèng fāyīn, wǒ jiù ànzhào tā shuō de chóngxīn niàn.|Ngày thứ mười có người để lại lời nhắn sửa phát âm cho tôi, tôi bèn đọc lại theo lời người ấy.",
   "慢 慢 地， 我 开始 讲 每天 遇到 的 小 事， 句子 也 越 来 越 长， 话题 越 来 越 丰富。|mànmàn de, wǒ kāishǐ jiǎng měitiān yùdào de xiǎo shì, jùzi yě yuè lái yuè cháng, huàtí yuè lái yuè fēngfù.|Dần dần tôi bắt đầu kể chuyện nhỏ gặp hằng ngày, câu cũng dài hơn, chủ đề ngày càng phong phú.",
   "到 了 第 一 百 天， 我 已经 能 对 着 手机 连续 说 三 分钟。|dàole dì yī bǎi tiān, wǒ yǐjīng néng duìzhe shǒujī liánxù shuō sān fēnzhōng.|Đến ngày thứ một trăm, tôi đã có thể nói liên tục ba phút trước điện thoại.",
   "我 回去 听 第 一 天 的 录音， 声音 又 小 又 紧张， 几乎 认 不 出 是 自己。|wǒ huíqu tīng dì yī tiān de lùyīn, shēngyīn yòu xiǎo yòu jǐnzhāng, jīhū rèn bu chū shì zìjǐ.|Tôi nghe lại bản ghi ngày đầu, giọng vừa nhỏ vừa căng thẳng, gần như không nhận ra mình.",
   "很 多 人 问 我 有 什么 秘密。|hěn duō rén wèn wǒ yǒu shénme mìmì.|Nhiều người hỏi tôi có bí quyết gì.",
   "我 说， 其实 没有 秘密， 只 不过 我 说 错 的 次 数， 比 别人 多 了 一 百 次。|wǒ shuō, qíshí méiyǒu mìmì, zhǐ búguò wǒ shuō cuò de cì shù, bǐ biéren duōle yì bǎi cì.|Tôi nói, thật ra chẳng có bí quyết nào, chỉ là tôi mắc lỗi nhiều hơn người khác một trăm lần."
  ],
  "qs": [
   {
    "k": "mc",
    "q": "Vấn đề ban đầu của tác giả là gì?",
    "o": [
     "Mở miệng là căng thẳng",
     "Điểm thi kém",
     "Không nhớ chữ Hán"
    ],
    "e": [
     0
    ],
    "x": "一 开 口 就 紧张: cứ mở miệng là căng thẳng, hoàn toàn không dám trò chuyện với người lạ."
   },
   {
    "k": "mc",
    "q": "Ngày thứ mười xảy ra chuyện gì?",
    "o": [
     "Có người sửa phát âm giúp",
     "Tác giả định bỏ cuộc",
     "Có ba người thích bài"
    ],
    "e": [
     3
    ],
    "x": "有 人 留言 帮 我 改正 发音: có người để lại lời nhắn sửa phát âm."
   },
   {
    "k": "ds",
    "q": "第 一 天， 作者 只 录 了 一 遍 就 发 出去 了。|dì yī tiān, zuòzhě zhǐ lùle yí biàn jiù fā chūqu le.",
    "a": false,
    "e": [
     2
    ],
    "x": "录 了 十 九 遍 才 敢 发 出去: ghi mười chín lần mới dám đăng."
   },
   {
    "k": "dien",
    "q": "我 已经 能 对 着 手机 ___ 说 三 分钟。|wǒ yǐjīng néng duìzhe shǒujī ___ shuō sān fēnzhōng.",
    "o": [
     "连续",
     "陆续",
     "接着"
    ],
    "e": [
     5
    ],
    "x": "连续 = liên tục không ngắt. 陆续 là lần lượt, có ngắt quãng."
   },
   {
    "k": "y",
    "q": "Bài này khuyên ta điều gì?",
    "o": [
     "Luyện nói hằng ngày và đừng sợ sai",
     "Chỉ nên học để thi",
     "Học trên mạng là đủ"
    ],
    "e": [
     1,
     8
    ],
    "x": "Tác giả tiến bộ nhờ nói mỗi ngày và chấp nhận mắc lỗi."
   },
   {
    "k": "sl",
    "q": "Câu cuối muốn nói điều gì?",
    "o": [
     "Mắc lỗi nhiều là nhờ luyện nhiều",
     "Tác giả học kém hơn người khác",
     "Tác giả không muốn chia sẻ"
    ],
    "e": [
     8
    ],
    "x": "Mỗi lần nói là một lần có thể sai, và cũng là một lần tiến bộ."
   }
  ]
 },
 {
  "id": "h5doc-10",
  "g": "hoc",
  "lv": 2,
  "t": "Tin nhắn lúc tan làm",
  "hz": "下班后的消息",
  "chu": "Công việc",
  "lines": [
   "晚上 九 点 半， 手机 又 响 了， 是 主任 在 群 里 问 明天 的 报告。|wǎnshang jiǔ diǎn bàn, shǒujī yòu xiǎng le, shì zhǔrèn zài qún li wèn míngtiān de bàogào.|Chín rưỡi tối, điện thoại lại reo, chủ nhiệm hỏi trong nhóm về báo cáo ngày mai.",
   "不 到 一 分钟， 十 几 个 同事 纷纷 回复： 收到。|bú dào yì fēnzhōng, shí jǐ ge tóngshì fēnfēn huífù: shōudào.|Chưa đầy một phút, mười mấy đồng nghiệp lần lượt trả lời: đã nhận.",
   "我 正在 给 女儿 讲 故事， 只好 停 下来， 也 写 了 两 个 字。|wǒ zhèngzài gěi nǚ'ér jiǎng gùshi, zhǐhǎo tíng xiàlái, yě xiěle liǎng ge zì.|Tôi đang kể chuyện cho con gái, đành dừng lại, cũng viết hai chữ.",
   "女儿 问： 妈妈， 你 的 公司 是不是 在 手机 里？|nǚ'ér wèn: māma, nǐ de gōngsī shìbushì zài shǒujī li?|Con gái hỏi: mẹ ơi, công ty của mẹ ở trong điện thoại à?",
   "这 句 话 让 我 一 整 夜 都 没有 睡 好， 心里 充满 了 惭愧。|zhè jù huà ràng wǒ yì zhěng yè dōu méiyǒu shuì hǎo, xīnlǐ chōngmǎnle cánkuì.|Câu ấy khiến tôi cả đêm không ngủ ngon, trong lòng đầy hổ thẹn.",
   "第二 天 开会， 我 把 女儿 的 话 讲 给 大家 听， 会议 室 里 沉默 了 很 久， 谁 都 没有 笑。|dì'èr tiān kāihuì, wǒ bǎ nǚ'ér de huà jiǎng gěi dàjiā tīng, huìyì shì li chénmòle hěn jiǔ, shéi dōu méiyǒu xiào.|Hôm sau họp, tôi kể lời con gái cho mọi người nghe, phòng họp im lặng rất lâu, không ai cười.",
   "主任 说， 他 晚上 发 消息， 只是 怕 自己 忘记， 并 没有 要求 大家 马上 回答。|zhǔrèn shuō, tā wǎnshang fā xiāoxi, zhǐshì pà zìjǐ wàngjì, bìng méiyǒu yāoqiú dàjiā mǎshàng huídá.|Chủ nhiệm nói anh nhắn buổi tối chỉ vì sợ mình quên, chứ không yêu cầu mọi người trả lời ngay.",
   "可是 没有 人 知道 他 的 想法， 所以 大家 随时 拿 着 手机， 谁 都 不 敢 不 回。|kěshì méiyǒu rén zhīdào tā de xiǎngfǎ, suǒyǐ dàjiā suíshí názhe shǒujī, shéi dōu bù gǎn bù huí.|Nhưng chẳng ai biết suy nghĩ của anh, nên mọi người lúc nào cũng cầm điện thoại, ai cũng không dám không trả lời.",
   "从 那 以后， 我们 约定： 晚上 七 点 以后 的 消息， 不 是 特别 着急 的， 都 等到 第二 天 早上 再 看。|cóng nà yǐhòu, wǒmen yuēdìng: wǎnshang qī diǎn yǐhòu de xiāoxi, bú shì tèbié zháojí de, dōu děngdào dì'èr tiān zǎoshang zài kàn.|Từ đó chúng tôi giao ước: tin nhắn sau bảy giờ tối, không phải việc quá gấp thì đều để sáng hôm sau hãy xem."
  ],
  "qs": [
   {
    "k": "mc",
    "q": "Lúc điện thoại reo, tác giả đang làm gì?",
    "o": [
     "Kể chuyện cho con",
     "Viết báo cáo",
     "Ngủ"
    ],
    "e": [
     2
    ],
    "x": "我 正在 给 女儿 讲 故事: tôi đang kể chuyện cho con gái."
   },
   {
    "k": "mc",
    "q": "Vì sao chủ nhiệm nhắn buổi tối?",
    "o": [
     "Sợ mình quên",
     "Muốn kiểm tra mọi người",
     "Báo cáo có lỗi"
    ],
    "e": [
     6
    ],
    "x": "只是 怕 自己 忘记: chỉ là sợ mình quên."
   },
   {
    "k": "ds",
    "q": "主任 要求 大家 晚上 必须 马上 回答。|zhǔrèn yāoqiú dàjiā wǎnshang bìxū mǎshàng huídá.",
    "a": false,
    "e": [
     6
    ],
    "x": "并 没有 要求 大家 马上 回答: không hề yêu cầu trả lời ngay."
   },
   {
    "k": "dien",
    "q": "从 那 以后， 我们 ___： 晚上 七 点 以后 的 消息， 不 是 特别 着急 的， 都 等到 第二 天 早上 再 看。|cóng nà yǐhòu, wǒmen ___: wǎnshang qī diǎn yǐhòu de xiāoxi, bú shì tèbié zháojí de, dōu děngdào dì'èr tiān zǎoshang zài kàn.",
    "o": [
     "约定",
     "固定",
     "制定"
    ],
    "e": [
     8
    ],
    "x": "约定 = cùng hẹn, giao ước với nhau."
   },
   {
    "k": "y",
    "q": "Câu chuyện nói về vấn đề gì?",
    "o": [
     "Ranh giới giữa công việc và gia đình",
     "Cách viết báo cáo",
     "Trẻ em dùng điện thoại"
    ],
    "e": [
     3,
     8
    ],
    "x": "Lời của con gái khiến cả công ty nhìn lại chuyện nhắn việc buổi tối."
   },
   {
    "k": "sl",
    "q": "Vấn đề này kéo dài là vì sao?",
    "o": [
     "Mọi người không nói rõ với nhau",
     "Chủ nhiệm quá nghiêm",
     "Điện thoại hỏng"
    ],
    "e": [
     6,
     7
    ],
    "x": "没有 人 知道 他 的 想法: không ai biết chủ nhiệm nghĩ gì."
   }
  ]
 },
 {
  "id": "h5doc-11",
  "g": "xa",
  "lv": 3,
  "t": "Người bạn bằng máy",
  "hz": "老年公寓里的机器人",
  "chu": "Công nghệ",
  "lines": [
   "城 西 的 一 家 老年 公寓 里， 去年 来 了 一 位 特别 的 新 成员。|chéng xī de yì jiā lǎonián gōngyù li, qùnián láile yí wèi tèbié de xīn chéngyuán.|Trong một khu nhà dưỡng lão phía tây thành phố, năm ngoái có một thành viên mới đặc biệt.",
   "它 身高 一 米 二， 会 讲 笑话， 会 提醒 老人 按时 吃 药， 它 是 一 台 机器人。|tā shēngāo yì mǐ èr, huì jiǎng xiàohua, huì tíxǐng lǎorén ànshí chī yào, tā shì yì tái jīqìrén.|Nó cao một mét hai, biết kể chuyện cười, biết nhắc người già uống thuốc đúng giờ, nó là một con rô-bốt.",
   "开始 时， 大 多数 老人 只是 好奇， 没有 人 真正 相信 它。|kāishǐ shí, dà duōshù lǎorén zhǐshì hàoqí, méiyǒu rén zhēnzhèng xiāngxìn tā.|Lúc đầu phần lớn các cụ chỉ tò mò, không ai thật sự tin nó.",
   "八 十 三 岁 的 张 奶奶 却 每天 跟 它 聊 两 个 小时。|bāshísān suì de Zhāng nǎinai què měitiān gēn tā liáo liǎng ge xiǎoshí.|Bà Trương tám mươi ba tuổi thì ngày nào cũng trò chuyện với nó hai tiếng.",
   "她 说， 同 一 个 故事 讲 了 二 十 遍， 孩子 们 早 就 听 烦 了， 它 却 从不 打断 我。|tā shuō, tóng yí ge gùshi jiǎngle èrshí biàn, háizimen zǎo jiù tīng fán le, tā què cóngbù dǎduàn wǒ.|Bà nói, cùng một câu chuyện kể hai mươi lần, con cháu nghe chán từ lâu, còn nó không bao giờ ngắt lời tôi.",
   "有 专家 担心， 这样 会 让 家人 更 少 来 看望 老人。|yǒu zhuānjiā dānxīn, zhèyàng huì ràng jiārén gèng shǎo lái kànwàng lǎorén.|Có chuyên gia lo rằng như vậy sẽ khiến người nhà càng ít đến thăm các cụ.",
   "公寓 的 负责人 于是 增加 了 一 个 功能： 每 个 周 日， 机器人 会 把 老人 讲 的 故事 发 给 他们 的 子女。|gōngyù de fùzérén yúshì zēngjiāle yí ge gōngnéng: měi ge zhōu rì, jīqìrén huì bǎ lǎorén jiǎng de gùshi fā gěi tāmen de zǐnǚ.|Người phụ trách khu nhà bèn thêm một chức năng: mỗi chủ nhật, rô-bốt gửi câu chuyện các cụ kể cho con cái họ.",
   "张 奶奶 的 儿子 听到 了 很 多 从来 不 知道 的 事， 当 天 就 开车 赶 了 过来。|Zhāng nǎinai de érzi tīngdàole hěn duō cónglái bù zhīdào de shì, dāng tiān jiù kāichē gǎnle guòlái.|Con trai bà Trương nghe được những chuyện xưa chưa từng biết, ngay hôm đó lái xe chạy đến.",
   "也许， 科技 最好 的 作用 不 是 代替 亲人， 而 是 让 亲人 靠 得 更 近。|yěxǔ, kējì zuìhǎo de zuòyòng bú shì dàitì qīnrén, ér shì ràng qīnrén kào de gèng jìn.|Có lẽ tác dụng tốt nhất của công nghệ không phải là thay thế người thân, mà là đưa người thân lại gần nhau hơn."
  ],
  "qs": [
   {
    "k": "mc",
    "q": "Vì sao bà Trương thích nói chuyện với rô-bốt?",
    "o": [
     "Nó không bao giờ ngắt lời bà",
     "Nó biết nấu ăn",
     "Nó giống con trai bà"
    ],
    "e": [
     4
    ],
    "x": "它 却 从不 打断 我: nó không bao giờ ngắt lời tôi."
   },
   {
    "k": "mc",
    "q": "Chức năng mới là gì?",
    "o": [
     "Gửi câu chuyện cho con cái",
     "Gọi xe cứu thương",
     "Dạy các cụ hát"
    ],
    "e": [
     6
    ],
    "x": "把 老人 讲 的 故事 发 给 他们 的 子女."
   },
   {
    "k": "ds",
    "q": "刚 开始， 大 多数 老人 都 很 相信 机器人。|gāng kāishǐ, dà duōshù lǎorén dōu hěn xiāngxìn jīqìrén.",
    "a": false,
    "e": [
     2
    ],
    "x": "没有 人 真正 相信 它: không ai thật sự tin nó."
   },
   {
    "k": "dien",
    "q": "科技 最好 的 作用 不 是 ___ 亲人。|kējì zuìhǎo de zuòyòng bú shì ___ qīnrén.",
    "o": [
     "代替",
     "代表",
     "交换"
    ],
    "e": [
     8
    ],
    "x": "代替 = thay thế. 代表 là đại diện."
   },
   {
    "k": "y",
    "q": "Tác giả nghĩ gì về công nghệ?",
    "o": [
     "Nên giúp người thân gần nhau hơn",
     "Có thể thay thế gia đình",
     "Rất nguy hiểm cho người già"
    ],
    "e": [
     8
    ],
    "x": "Câu cuối nêu rõ ý của tác giả."
   },
   {
    "k": "sl",
    "q": "Vì sao con trai bà Trương đến ngay hôm đó?",
    "o": [
     "Xúc động khi nghe chuyện của mẹ",
     "Mẹ bị ốm",
     "Rô-bốt bị hỏng"
    ],
    "e": [
     7
    ],
    "x": "Anh nghe được chuyện chưa từng biết về mẹ nên vội đến thăm."
   }
  ]
 },
 {
  "id": "h5doc-12",
  "g": "xa",
  "lv": 3,
  "t": "Vì sao trời có màu xanh",
  "hz": "天空为什么是蓝色的",
  "chu": "Khoa học",
  "lines": [
   "很 多 孩子 都 问 过 父母： 天空 为什么 是 蓝色 的？|hěn duō háizi dōu wènguo fùmǔ: tiānkōng wèishénme shì lánsè de?|Nhiều đứa trẻ từng hỏi bố mẹ: vì sao bầu trời có màu xanh?",
   "有 人 说， 那 是 因为 天空 反映 了 大 海 的 颜色， 其实 这个 答案 是 错误 的。|yǒu rén shuō, nà shì yīnwèi tiānkōng fǎnyìngle dà hǎi de yánsè, qíshí zhège dá'àn shì cuòwù de.|Có người nói đó là vì bầu trời phản chiếu màu của biển, thật ra câu trả lời này sai.",
   "太阳 光 看 起来 是 白色 的， 实际上 由 红色、 黄色、 蓝色 等 多 种 颜色 组成。|tàiyáng guāng kàn qǐlai shì báisè de, shíjìshàng yóu hóngsè, huángsè, lánsè děng duō zhǒng yánsè zǔchéng.|Ánh mặt trời trông có màu trắng, thực ra gồm nhiều màu như đỏ, vàng, xanh.",
   "阳光 进入 空气 以后， 会 碰 到 无数 看 不 见 的 东西。|yángguāng jìnrù kōngqì yǐhòu, huì pèng dào wúshù kàn bu jiàn de dōngxi.|Ánh nắng đi vào không khí sẽ gặp vô số thứ nhỏ đến mức mắt không thấy.",
   "红色 的 光 容易 直接 通过， 蓝色 的 光 却 被 撞 得 四处 分 散。|hóngsè de guāng róngyì zhíjiē tōngguò, lánsè de guāng què bèi zhuàng de sìchù fēn sàn.|Ánh sáng đỏ dễ đi thẳng qua, ánh sáng xanh lại bị va đập, tỏa đi khắp nơi.",
   "所以 无论 我们 往 哪个 方向 看， 看到 的 都 是 蓝 光。|suǒyǐ wúlùn wǒmen wǎng nǎge fāngxiàng kàn, kàndào de dōu shì lán guāng.|Vì vậy dù nhìn về hướng nào, ta cũng thấy ánh sáng xanh.",
   "傍晚 的 时候， 阳光 要 走 更 长 的 路 才 能 到达 我们 的 眼睛。|bàngwǎn de shíhou, yángguāng yào zǒu gèng cháng de lù cái néng dàodá wǒmen de yǎnjing.|Lúc chiều tối, ánh nắng phải đi quãng đường dài hơn mới đến được mắt ta.",
   "蓝 光 在 路上 几乎 都 消失 了， 只 剩 下 红 光， 天空 就 变成 了 红色。|lán guāng zài lùshang jīhū dōu xiāoshī le, zhǐ shèng xià hóng guāng, tiānkōng jiù biànchéngle hóngsè.|Ánh sáng xanh gần như mất hết trên đường, chỉ còn ánh sáng đỏ, bầu trời liền chuyển thành màu đỏ.",
   "下次 孩子 再 问， 你 可以 带 他 去 看 一 次 日 落， 边 看 边 讲， 这 比 书 上 的 说明 生动 得 多。|xiàcì háizi zài wèn, nǐ kěyǐ dài tā qù kàn yí cì rì luò, biān kàn biān jiǎng, zhè bǐ shū shang de shuōmíng shēngdòng de duō.|Lần sau con hỏi, bạn có thể đưa con đi ngắm hoàng hôn, vừa ngắm vừa kể, như vậy sinh động hơn lời giải thích trong sách nhiều."
  ],
  "qs": [
   {
    "k": "mc",
    "q": "Câu trả lời sai mà bài nhắc đến là gì?",
    "o": [
     "Trời phản chiếu màu biển",
     "Mặt trời có màu xanh",
     "Mây có màu xanh"
    ],
    "e": [
     1
    ],
    "x": "天空 反映 了 大 海 的 颜色 là câu trả lời sai."
   },
   {
    "k": "mc",
    "q": "Vì sao chiều tối bầu trời màu đỏ?",
    "o": [
     "Ánh sáng xanh mất gần hết trên đường",
     "Mặt trời nóng hơn",
     "Không khí bẩn hơn"
    ],
    "e": [
     6,
     7
    ],
    "x": "只 剩 下 红 光: chỉ còn ánh sáng đỏ."
   },
   {
    "k": "ds",
    "q": "太阳 光 其实 有 很 多 种 颜色。|tàiyáng guāng qíshí yǒu hěn duō zhǒng yánsè.",
    "a": true,
    "e": [
     2
    ],
    "x": "由 多 种 颜色 组成: gồm nhiều màu."
   },
   {
    "k": "dien",
    "q": "实际上 由 红色、 黄色、 蓝色 等 多 种 颜色 ___。|shíjìshàng yóu hóngsè, huángsè, lánsè děng duō zhǒng yánsè ___.",
    "o": [
     "组成",
     "组织",
     "完成"
    ],
    "e": [
     2
    ],
    "x": "由 … 组成 = gồm có …, do … tạo thành."
   },
   {
    "k": "y",
    "q": "Bài văn giải thích điều gì?",
    "o": [
     "Màu của bầu trời",
     "Màu của nước biển",
     "Cách ngắm mặt trời"
    ],
    "e": [
     0,
     5,
     7
    ],
    "x": "Cả bài trả lời câu hỏi ở đầu bài."
   },
   {
    "k": "sl",
    "q": "Nếu ánh sáng xanh cũng đi thẳng như ánh sáng đỏ thì sao?",
    "o": [
     "Bầu trời sẽ không xanh như bây giờ",
     "Bầu trời xanh hơn",
     "Trời luôn tối"
    ],
    "e": [
     4,
     5
    ],
    "x": "Trời xanh vì ánh sáng xanh tỏa đi khắp nơi; nếu không, ta sẽ không thấy nó ở mọi hướng."
   }
  ]
 },
 {
  "id": "h5doc-13",
  "g": "xa",
  "lv": 2,
  "t": "Thành phố tắt đèn",
  "hz": "关灯一小时",
  "chu": "Môi trường",
  "lines": [
   "晚上 十 点， 这 座 城市 的 三 十 座 大 楼 同时 关 掉 了 灯光。|wǎnshang shí diǎn, zhè zuò chéngshì de sānshí zuò dà lóu tóngshí guān diàole dēngguāng.|Mười giờ tối, ba mươi tòa nhà lớn của thành phố này cùng tắt đèn.",
   "这 不 是 停 电， 而 是 为了 鸟。|zhè bú shì tíng diàn, ér shì wèile niǎo.|Đây không phải mất điện, mà là vì những con chim.",
   "每 年 春天 和 秋天， 大批 的 鸟 要 从 这里 飞 过， 它们 靠 星星 确定 方向。|měi nián chūntiān hé qiūtiān, dàpī de niǎo yào cóng zhèlǐ fēi guò, tāmen kào xīngxing quèdìng fāngxiàng.|Mỗi mùa xuân và thu, từng đàn chim lớn phải bay qua đây, chúng dựa vào sao để nhận hướng.",
   "城市 的 灯光 太 强， 鸟 会 迷路， 不 停 地 绕 着 大 楼 飞， 有的 直接 撞 上 玻璃。|chéngshì de dēngguāng tài qiáng, niǎo huì mílù, bù tíng de ràozhe dà lóu fēi, yǒude zhíjiē zhuàng shang bōli.|Đèn thành phố quá mạnh, chim bị lạc, bay vòng quanh tòa nhà không ngừng, có con đâm thẳng vào kính.",
   "一 位 大学生 连续 三 年， 无论 刮 风 还是 下雨， 每天 早上 在 大 楼 下面 收集 死 去 的 小 鸟， 并且 记录 数字。|yí wèi dàxuéshēng liánxù sān nián, wúlùn guā fēng háishi xiàyǔ, měitiān zǎoshang zài dà lóu xiàmiàn shōují sǐ qù de xiǎo niǎo, bìngqiě jìlù shùzì.|Một sinh viên suốt ba năm liền, dù gió hay mưa, mỗi sáng nhặt những con chim nhỏ đã chết dưới tòa nhà và ghi lại con số.",
   "她 把 数据 交 给 政府， 希望 引起 重视。|tā bǎ shùjù jiāo gěi zhèngfǔ, xīwàng yǐnqǐ zhòngshì.|Cô đưa số liệu cho chính quyền, mong được coi trọng.",
   "实行 关 灯 计划 的 第 一 个 月， 撞 死 的 鸟 减少 了 百 分 之 七 十， 其他 城市 也 纷纷 来 学习 经验。|shíxíng guān dēng jìhuà de dì yī ge yuè, zhuàng sǐ de niǎo jiǎnshǎole bǎi fēn zhī qīshí, qítā chéngshì yě fēnfēn lái xuéxí jīngyàn.|Tháng đầu thực hiện kế hoạch tắt đèn, số chim đâm chết giảm bảy mươi phần trăm, các thành phố khác cũng lần lượt đến học kinh nghiệm.",
   "居民 们 还 得到 了 一 份 意外 的 礼物： 抬 起 头， 他们 又 看见 了 满 天 的 星星。|jūmínmen hái dédàole yí fèn yìwài de lǐwù: tái qǐ tóu, tāmen yòu kànjiànle mǎn tiān de xīngxing.|Cư dân còn nhận được một món quà bất ngờ: ngẩng đầu lên, họ lại nhìn thấy sao đầy trời."
  ],
  "qs": [
   {
    "k": "mc",
    "q": "Vì sao các tòa nhà tắt đèn?",
    "o": [
     "Để chim không bị lạc",
     "Để tiết kiệm tiền",
     "Vì mất điện"
    ],
    "e": [
     1,
     3
    ],
    "x": "这 不 是 停 电， 而 是 为了 鸟: không phải mất điện, mà là vì chim."
   },
   {
    "k": "mc",
    "q": "Cô sinh viên đã làm gì suốt ba năm?",
    "o": [
     "Nhặt và ghi lại số chim chết",
     "Nuôi chim bị thương",
     "Đếm số tòa nhà"
    ],
    "e": [
     4
    ],
    "x": "收集 死 去 的 小 鸟， 并且 记录 数字."
   },
   {
    "k": "ds",
    "q": "计划 开始 以后， 撞 死 的 鸟 少 了 很 多。|jìhuà kāishǐ yǐhòu, zhuàng sǐ de niǎo shǎole hěn duō.",
    "a": true,
    "e": [
     6
    ],
    "x": "减少 了 百 分 之 七 十: giảm bảy mươi phần trăm, các thành phố khác cũng lần lượt đến học kinh nghiệm."
   },
   {
    "k": "dien",
    "q": "她 把 数据 交 给 政府， 希望 ___ 重视。|tā bǎ shùjù jiāo gěi zhèngfǔ, xīwàng ___ zhòngshì.",
    "o": [
     "引起",
     "引进",
     "提起"
    ],
    "e": [
     5
    ],
    "x": "引起 重视 = khiến người ta coi trọng."
   },
   {
    "k": "y",
    "q": "Bài viết muốn nói điều gì?",
    "o": [
     "Một việc nhỏ có thể bảo vệ thiên nhiên",
     "Thành phố nên xây ít nhà",
     "Sinh viên nên học sinh vật"
    ],
    "e": [
     6,
     7
    ],
    "x": "Tắt đèn là việc đơn giản nhưng cứu được nhiều chim."
   },
   {
    "k": "sl",
    "q": "Vì sao cư dân lại thấy sao?",
    "o": [
     "Bớt đèn nên trời tối hơn",
     "Sao sáng hơn trước",
     "Họ mua kính mới"
    ],
    "e": [
     0,
     7
    ],
    "x": "Đèn quá sáng thường che mất sao; tắt đèn thì nhìn thấy được."
   }
  ]
 },
 {
  "id": "h5doc-14",
  "g": "xa",
  "lv": 2,
  "t": "Bài thơ của người giao hàng",
  "hz": "会写诗的快递员",
  "chu": "Xã hội",
  "lines": [
   "小 李 每天 要 送 一 百 六 十 多 个 快递， 从 早上 七 点 忙 到 晚上 九 点， 几乎 没有 时间 休息。|Xiǎo Lǐ měitiān yào sòng yì bǎi liùshí duō ge kuàidì, cóng zǎoshang qī diǎn máng dào wǎnshang jiǔ diǎn, jīhū méiyǒu shíjiān xiūxi.|Tiểu Lý mỗi ngày phải giao hơn một trăm sáu mươi kiện hàng, bận từ bảy giờ sáng đến chín giờ tối, gần như không có thời gian nghỉ.",
   "等 电梯 的 时候， 别人 看 视频， 他 却 在 手机 上 写 诗。|děng diàntī de shíhou, biéren kàn shìpín, tā què zài shǒujī shang xiě shī.|Lúc đợi thang máy, người khác xem video, còn anh làm thơ trên điện thoại.",
   "他 写 过 雨 天 的 台阶， 写 过 给 他 开 门 的 老人， 也 写 过 自己 那 双 破 了 的 手套。|tā xiěguo yǔ tiān de táijiē, xiěguo gěi tā kāi mén de lǎorén, yě xiěguo zìjǐ nà shuāng pòle de shǒutào.|Anh viết về bậc thềm ngày mưa, về cụ già mở cửa cho anh, cũng viết về đôi găng tay sờn rách của mình.",
   "有 一 回， 他 把 一 首 诗 贴 在 包裹 上， 送 给 一 位 过 生日 的 女孩儿。|yǒu yì huí, tā bǎ yì shǒu shī tiē zài bāoguǒ shang, sòng gěi yí wèi guò shēngrì de nǚháir.|Có lần anh dán một bài thơ lên gói hàng, tặng một cô gái có sinh nhật.",
   "女孩儿 很 感动， 把 照片 发 到 网上， 没 想 到 三 天 之 内 有 几 十 万 人 看到。|nǚháir hěn gǎndòng, bǎ zhàopiàn fā dào wǎngshang, méi xiǎng dào sān tiān zhī nèi yǒu jǐ shí wàn rén kàndào.|Cô gái rất cảm động, đăng ảnh lên mạng, không ngờ trong ba ngày có mấy chục vạn người xem.",
   "有 一 位 老板 找到 他， 帮 他 出版 了 第 一 本 诗 集。|yǒu yí wèi lǎobǎn zhǎodào tā, bāng tā chūbǎnle dì yī běn shī jí.|Có một ông chủ tìm đến, giúp anh xuất bản tập thơ đầu tiên.",
   "书 卖 得 很 好， 不 少 读者 给 他 写 信， 记者 问 他 会 不 会 辞职， 在家 专门 写作。|shū mài de hěn hǎo, bù shǎo dúzhě gěi tā xiě xìn, jìzhě wèn tā huì bu huì cízhí, zàijiā zhuānmén xiězuò.|Sách bán rất chạy, không ít độc giả viết thư cho anh, phóng viên hỏi anh có nghỉ việc ở nhà chuyên viết không.",
   "他 摇 摇 头： 离开 了 这些 台阶 和 门， 我 就 没有 什么 可 写 的 了。|tā yáo yáo tóu: líkāile zhèxiē táijiē hé mén, wǒ jiù méiyǒu shénme kě xiě de le.|Anh lắc đầu: rời xa những bậc thềm và cánh cửa này, tôi chẳng còn gì để viết nữa."
  ],
  "qs": [
   {
    "k": "mc",
    "q": "Tiểu Lý làm thơ lúc nào?",
    "o": [
     "Lúc đợi thang máy",
     "Sau khi về nhà",
     "Lúc ăn trưa"
    ],
    "e": [
     1
    ],
    "x": "等 电梯 的 时候: lúc đợi thang máy."
   },
   {
    "k": "mc",
    "q": "Vì sao nhiều người biết đến anh?",
    "o": [
     "Cô gái đăng ảnh bài thơ lên mạng",
     "Anh lên tivi",
     "Anh được giải thưởng"
    ],
    "e": [
     4
    ],
    "x": "女孩儿 把 照片 发 到 网上: cô gái đăng ảnh lên mạng."
   },
   {
    "k": "ds",
    "q": "出 了 书 以后， 他 决定 不 再 送 快递。|chūle shū yǐhòu, tā juédìng bú zài sòng kuàidì.",
    "a": false,
    "e": [
     6,
     7
    ],
    "x": "Anh lắc đầu khi được hỏi có nghỉ việc không."
   },
   {
    "k": "dien",
    "q": "帮 他 ___ 了 第 一 本 诗 集。|bāng tā ___le dì yī běn shī jí.",
    "o": [
     "出版",
     "出现",
     "出席"
    ],
    "e": [
     5
    ],
    "x": "出版 = xuất bản. 出席 là dự (họp)."
   },
   {
    "k": "y",
    "q": "Câu chuyện muốn nói điều gì?",
    "o": [
     "Cuộc sống thường ngày cũng có thơ",
     "Làm thơ kiếm được nhiều tiền",
     "Nghề giao hàng quá vất vả"
    ],
    "e": [
     2,
     7
    ],
    "x": "Thơ của anh đến từ chính công việc hằng ngày."
   },
   {
    "k": "sl",
    "q": "Vì sao anh không muốn nghỉ việc?",
    "o": [
     "Công việc cho anh cảm hứng",
     "Lương rất cao",
     "Sợ không ai mua sách"
    ],
    "e": [
     7
    ],
    "x": "Rời công việc này thì anh không còn gì để viết."
   }
  ]
 },
 {
  "id": "h5doc-15",
  "g": "xa",
  "lv": 3,
  "t": "Mạng hiểu bạn đến đâu",
  "hz": "手机为什么这么懂你",
  "chu": "Công nghệ",
  "lines": [
   "上午 你 跟 朋友 聊 了 一 句 想 买 相机， 下午 打开 购物 软件， 里面 全 是 相机。|shàngwǔ nǐ gēn péngyou liáole yí jù xiǎng mǎi xiàngjī, xiàwǔ dǎkāi gòuwù ruǎnjiàn, lǐmiàn quán shì xiàngjī.|Buổi sáng bạn nói với bạn bè một câu muốn mua máy ảnh, buổi chiều mở ứng dụng mua sắm, trong đó toàn là máy ảnh.",
   "很 多 人 因此 怀疑， 手机 在 悄悄 地 听 我们 说话。|hěn duō rén yīncǐ huáiyí, shǒujī zài qiāoqiāo de tīng wǒmen shuōhuà.|Nhiều người vì thế nghi điện thoại đang nghe lén ta nói chuyện.",
   "专家 解释 说， 真实 的 情况 往往 更 简单， 也 更 值得 注意。|zhuānjiā jiěshì shuō, zhēnshí de qíngkuàng wǎngwǎng gèng jiǎndān, yě gèng zhídé zhùyì.|Chuyên gia giải thích rằng sự thật thường đơn giản hơn, và cũng đáng chú ý hơn.",
   "你 搜索 过 什么， 在 哪 张 图片 上 停留 了 几 秒， 几 点 睡觉， 软件 都 有 记录。|nǐ sōusuǒguo shénme, zài nǎ zhāng túpiàn shang tíngliúle jǐ miǎo, jǐ diǎn shuìjiào, ruǎnjiàn dōu yǒu jìlù.|Bạn từng tìm gì, dừng lại ở bức ảnh nào mấy giây, mấy giờ ngủ, ứng dụng đều ghi lại.",
   "把 几 亿 用户 的 数据 放 在 一起 比较， 它 就 能 预测 你 下 一 步 需要 什么。|bǎ jǐ yì yònghù de shùjù fàng zài yìqǐ bǐjiào, tā jiù néng yùcè nǐ xià yí bù xūyào shénme.|Đem dữ liệu của mấy trăm triệu người dùng so với nhau, nó có thể dự đoán bước tiếp theo bạn cần gì.",
   "方便 是 方便， 但是 你 看到 的 世界 也 会 越 来 越 窄， 因为 它 只 给 你 看 你 喜欢 的。|fāngbiàn shì fāngbiàn, dànshì nǐ kàndào de shìjiè yě huì yuè lái yuè zhǎi, yīnwèi tā zhǐ gěi nǐ kàn nǐ xǐhuan de.|Tiện thì tiện, nhưng thế giới bạn thấy cũng sẽ ngày càng hẹp, vì nó chỉ cho bạn xem thứ bạn thích.",
   "想 要 避免 这 种 情况， 可以 关 掉 个性 化 推荐， 也 可以 主动 搜 一些 平时 不 感兴趣 的 话题。|xiǎng yào bìmiǎn zhè zhǒng qíngkuàng, kěyǐ guān diào gèxìng huà tuījiàn, yě kěyǐ zhǔdòng sōu yìxiē píngshí bù gǎnxìngqù de huàtí.|Muốn tránh tình trạng này, có thể tắt gợi ý cá nhân hóa, cũng có thể chủ động tìm vài chủ đề ngày thường không quan tâm.",
   "总之， 工具 应当 为 人 服务， 而 不 是 代替 人 作出 决定。|zǒngzhī, gōngjù yīngdāng wèi rén fúwù, ér bú shì dàitì rén zuòchū juédìng.|Tóm lại, công cụ nên phục vụ con người, chứ không phải quyết định thay con người."
  ],
  "qs": [
   {
    "k": "mc",
    "q": "Theo chuyên gia, ứng dụng hiểu bạn nhờ đâu?",
    "o": [
     "Dữ liệu bạn để lại khi dùng",
     "Nghe lén bạn nói",
     "Hỏi bạn bè của bạn"
    ],
    "e": [
     3,
     4
    ],
    "x": "软件 都 有 记录: ứng dụng ghi lại mọi thao tác."
   },
   {
    "k": "mc",
    "q": "Bài khuyên làm gì?",
    "o": [
     "Chủ động tìm chủ đề mới",
     "Không dùng điện thoại nữa",
     "Mua ít đồ trên mạng"
    ],
    "e": [
     6
    ],
    "x": "主动 搜 一些 平时 不 感兴趣 的 话题."
   },
   {
    "k": "ds",
    "q": "作者 认为， 软件 的 推荐 只有 好处。|zuòzhě rènwéi, ruǎnjiàn de tuījiàn zhǐyǒu hǎochù.",
    "a": false,
    "e": [
     5
    ],
    "x": "你 看到 的 世界 也 会 越 来 越 窄: thế giới bạn thấy sẽ ngày càng hẹp."
   },
   {
    "k": "dien",
    "q": "它 就 能 ___ 你 下 一 步 需要 什么。|tā jiù néng ___ nǐ xià yí bù xūyào shénme.",
    "o": [
     "预测",
     "预防",
     "预约"
    ],
    "e": [
     4
    ],
    "x": "预测 = dự đoán. 预防 là phòng ngừa, 预约 là hẹn trước."
   },
   {
    "k": "y",
    "q": "Ý chính của bài là gì?",
    "o": [
     "Dùng công cụ mạng mà vẫn giữ quyền lựa chọn",
     "Mua sắm trên mạng rất rẻ",
     "Nên bỏ điện thoại thông minh"
    ],
    "e": [
     5,
     7
    ],
    "x": "Câu cuối nêu: công cụ phục vụ con người, không quyết định thay."
   },
   {
    "k": "sl",
    "q": "Nếu chỉ xem những gì ứng dụng gợi ý thì sao?",
    "o": [
     "Ít gặp ý kiến khác mình",
     "Biết nhiều chuyện mới hơn",
     "Điện thoại chạy chậm hơn"
    ],
    "e": [
     5
    ],
    "x": "它 只 给 你 看 你 喜欢 的: nó chỉ cho xem thứ bạn thích."
   }
  ]
 },
 {
  "id": "h5doc-16",
  "g": "di",
  "lv": 1,
  "t": "Một cốc nước nóng",
  "hz": "多喝热水",
  "chu": "Văn hóa",
  "lines": [
   "刚 到 中国 留学 的 时候， 我 最 不 理解 的 一 件 事 就是 喝 热 水。|gāng dào Zhōngguó liúxué de shíhou, wǒ zuì bù lǐjiě de yí jiàn shì jiùshì hē rè shuǐ.|Lúc mới sang Trung Quốc du học, điều tôi khó hiểu nhất là uống nước nóng.",
   "感冒 了， 朋友 说 多 喝 热 水。 肚子 疼， 还是 多 喝 热 水。|gǎnmào le, péngyou shuō duō hē rè shuǐ. dùzi téng, háishi duō hē rè shuǐ.|Bị cảm, bạn bảo uống nhiều nước nóng; đau bụng, vẫn là uống nhiều nước nóng.",
   "夏天 三 十 八 度， 我 热 得 满 头 大 汗， 饭馆 的 服务员 也 送 来 一 杯 热 茶。|xiàtiān sānshíbā dù, wǒ rè de mǎn tóu dà hàn, fànguǎn de fúwùyuán yě sòng lái yì bēi rè chá.|Mùa hè ba mươi tám độ, tôi nóng đến đầm đìa mồ hôi, phục vụ quán ăn cũng bưng ra một cốc trà nóng.",
   "后来， 教 历史 的 王 教授 给 我 讲 了 其中 的 原因。|hòulái, jiāo lìshǐ de Wáng jiàoshòu gěi wǒ jiǎngle qízhōng de yuányīn.|Sau này, giáo sư Vương dạy lịch sử kể cho tôi nguyên nhân.",
   "从前， 河 里 的 水 不 干净， 喝 了 容易 生病， 烧 开 以后 就 安全 多 了。|cóngqián, hé li de shuǐ bù gānjìng, hēle róngyì shēngbìng, shāo kāi yǐhòu jiù ānquán duō le.|Ngày xưa nước sông không sạch, uống vào dễ sinh bệnh, đun sôi lên thì an toàn hơn nhiều.",
   "再 加上 中医 认为， 凉 的 东西 对 胃 不 好， 这个 习惯 就 一代 一代 流传 下来。|zài jiāshàng zhōngyī rènwéi, liáng de dōngxi duì wèi bù hǎo, zhège xíguàn jiù yídài yídài liúchuán xiàlái.|Thêm nữa, Đông y cho rằng đồ lạnh không tốt cho dạ dày, thói quen này cứ thế truyền từ đời này sang đời khác.",
   "如今 自 来 水 干净 了， 热 水 却 有 了 新 的 意思。|rújīn zì lái shuǐ gānjìng le, rè shuǐ què yǒule xīn de yìsi.|Ngày nay nước máy đã sạch, nhưng nước nóng lại có ý nghĩa mới.",
   "去年 冬天 我 发烧， 同学 半夜 敲 开 我 的 门， 手 里 拿 着 一 大 杯 热 水。|qùnián dōngtiān wǒ fāshāo, tóngxué bànyè qiāo kāi wǒ de mén, shǒu li názhe yí dà bēi rè shuǐ.|Mùa đông năm ngoái tôi sốt, bạn học nửa đêm gõ cửa phòng tôi, tay cầm một cốc nước nóng to.",
   "那 一 刻 我 才 明白， 这 四 个 字 的 意思 其实 是： 我 在 关心 你。|nà yí kè wǒ cái míngbai, zhè sì ge zì de yìsi qíshí shì: wǒ zài guānxīn nǐ.|Khoảnh khắc ấy tôi mới hiểu, bốn chữ này thật ra có nghĩa là: mình đang quan tâm bạn."
  ],
  "qs": [
   {
    "k": "mc",
    "q": "Vì sao ngày xưa người ta đun sôi nước?",
    "o": [
     "Nước sông không sạch",
     "Trời quá lạnh",
     "Để pha trà"
    ],
    "e": [
     4
    ],
    "x": "水 不 干净， 喝 了 容易 生病: nước không sạch, uống dễ bệnh."
   },
   {
    "k": "mc",
    "q": "Bạn học mang gì đến lúc nửa đêm?",
    "o": [
     "Nước nóng",
     "Thuốc",
     "Cháo"
    ],
    "e": [
     7
    ],
    "x": "Bạn ấy cầm 热 水 đến."
   },
   {
    "k": "ds",
    "q": "作者 一 到 中国 就 习惯 了 喝 热 水。|zuòzhě yí dào Zhōngguó jiù xíguànle hē rè shuǐ.",
    "a": false,
    "e": [
     0
    ],
    "x": "我 最 不 理解 的 一 件 事 就是 喝 热 水: điều khó hiểu nhất."
   },
   {
    "k": "dien",
    "q": "这个 习惯 就 一代 一代 ___ 下来。|zhège xíguàn jiù yídài yídài ___ xiàlái.",
    "o": [
     "流传",
     "流行",
     "宣传"
    ],
    "e": [
     5
    ],
    "x": "流传 = lưu truyền qua nhiều đời. 流行 là thịnh hành một thời."
   },
   {
    "k": "y",
    "q": "Bài viết chủ yếu nói về điều gì?",
    "o": [
     "Ý nghĩa phía sau thói quen uống nước nóng",
     "Cách chữa cảm cúm",
     "Lịch sử của trà"
    ],
    "e": [
     3,
     8
    ],
    "x": "Bài giải thích nguyên nhân và ý nghĩa của câu 多 喝 热 水."
   },
   {
    "k": "sl",
    "q": "Bây giờ nghe câu 多喝热水, tác giả thấy thế nào?",
    "o": [
     "Ấm lòng",
     "Khó chịu",
     "Buồn cười"
    ],
    "e": [
     7,
     8
    ],
    "x": "Tác giả hiểu đó là lời quan tâm."
   }
  ]
 },
 {
  "id": "h5doc-17",
  "g": "di",
  "lv": 2,
  "t": "Đôi đũa trên bàn ăn",
  "hz": "一双筷子",
  "chu": "Văn hóa",
  "lines": [
   "在 中国 人 的 桌子 上， 筷子 已经 使用 了 三 千 多 年。|zài Zhōngguó rén de zhuōzi shang, kuàizi yǐjīng shǐyòngle sān qiān duō nián.|Trên bàn ăn của người Trung Quốc, đũa đã được dùng hơn ba nghìn năm.",
   "它 的 样子 很 简单： 两 根 木头， 一 头 圆， 一 头 方。|tā de yàngzi hěn jiǎndān: liǎng gēn mùtou, yì tóu yuán, yì tóu fāng.|Hình dáng nó rất đơn giản: hai que gỗ, một đầu tròn, một đầu vuông.",
   "有 人 说， 圆 的 代表 天， 方 的 代表 地， 拿 在 手 里 的 是 整个 世界。|yǒu rén shuō, yuán de dàibiǎo tiān, fāng de dàibiǎo dì, ná zài shǒu li de shì zhěnggè shìjiè.|Có người nói tròn tượng trưng cho trời, vuông tượng trưng cho đất, cầm trong tay là cả thế giới.",
   "使用 筷子 有 不 少 规则， 孩子 从小 就 要 学， 父母 也 会 随时 提醒 他们。|shǐyòng kuàizi yǒu bù shǎo guīzé, háizi cóngxiǎo jiù yào xué, fùmǔ yě huì suíshí tíxǐng tāmen.|Dùng đũa có không ít phép tắc, trẻ con phải học từ nhỏ, bố mẹ cũng luôn nhắc nhở.",
   "比如， 不 能 用 筷子 指 着 别人， 也 不 能 在 盘子 里 翻 来 翻 去。|bǐrú, bù néng yòng kuàizi zhǐzhe biéren, yě bù néng zài pánzi li fān lái fān qù.|Ví dụ không được dùng đũa chỉ vào người khác, cũng không được lật đi lật lại trong đĩa.",
   "最 严重 的 错误， 是 把 筷子 直 直 地 插 在 米饭 上， 因为 那样 像 在 纪念 去世 的 人。|zuì yánzhòng de cuòwù, shì bǎ kuàizi zhí zhí de chā zài mǐfàn shang, yīnwèi nàyàng xiàng zài jìniàn qùshì de rén.|Lỗi nặng nhất là cắm thẳng đũa vào bát cơm, vì như vậy giống tưởng nhớ người đã mất.",
   "过年 的 时候， 有的 家庭 会 多 放 一 双 筷子， 留 给 不 能 回来 的 亲人。|guònián de shíhou, yǒude jiātíng huì duō fàng yì shuāng kuàizi, liú gěi bù néng huílai de qīnrén.|Ngày Tết, có gia đình đặt thêm một đôi đũa, dành cho người thân không về được.",
   "一 双 筷子， 要 两 根 一起 动 才 能 拿 起 菜。|yì shuāng kuàizi, yào liǎng gēn yìqǐ dòng cái néng ná qǐ cài.|Một đôi đũa phải hai chiếc cùng cử động mới gắp được thức ăn.",
   "所以， 朋友 结婚 时 送 上 一 双 好 筷子， 意思 是： 愿 你们 永远 在 一起。|suǒyǐ, péngyou jiéhūn shí sòng shàng yì shuāng hǎo kuàizi, yìsi shì: yuàn nǐmen yǒngyuǎn zài yìqǐ.|Vì vậy, bạn bè cưới mà tặng một đôi đũa đẹp, ý là: chúc hai bạn mãi ở bên nhau."
  ],
  "qs": [
   {
    "k": "mc",
    "q": "Lỗi nào bị coi là nặng nhất?",
    "o": [
     "Cắm thẳng đũa vào cơm",
     "Cầm đũa tay trái",
     "Dùng đũa gỗ"
    ],
    "e": [
     5
    ],
    "x": "Cắm đũa vào cơm giống tưởng nhớ 去世 的 人."
   },
   {
    "k": "mc",
    "q": "Ngày Tết có nhà đặt thêm một đôi đũa để làm gì?",
    "o": [
     "Dành cho người thân không về được",
     "Cho khách bất ngờ",
     "Để cho đẹp"
    ],
    "e": [
     6
    ],
    "x": "留 给 不 能 回来 的 亲人."
   },
   {
    "k": "ds",
    "q": "用 筷子 指 着 别人 是 不 礼貌 的。|yòng kuàizi zhǐzhe biéren shì bù lǐmào de.",
    "a": true,
    "e": [
     4
    ],
    "x": "不 能 用 筷子 指 着 别人: không được dùng đũa chỉ vào người khác."
   },
   {
    "k": "dien",
    "q": "有 人 说， 圆 的 ___ 天。|yǒu rén shuō, yuán de ___ tiān.",
    "o": [
     "代表",
     "代替",
     "表达"
    ],
    "e": [
     2
    ],
    "x": "代表 = tượng trưng, đại diện."
   },
   {
    "k": "y",
    "q": "Bài văn nói về điều gì?",
    "o": [
     "Phép tắc và ý nghĩa của đôi đũa",
     "Cách làm đũa gỗ",
     "Các món ăn ngày Tết"
    ],
    "e": [
     3,
     8
    ],
    "x": "Bài kể hình dáng, phép tắc và ý nghĩa của đũa."
   },
   {
    "k": "sl",
    "q": "Vì sao tặng đũa trong đám cưới?",
    "o": [
     "Đũa luôn đi thành đôi",
     "Đũa rất rẻ",
     "Đũa dùng được lâu"
    ],
    "e": [
     7,
     8
    ],
    "x": "Hai chiếc phải cùng cử động, giống như vợ chồng."
   }
  ]
 },
 {
  "id": "h5doc-18",
  "g": "di",
  "lv": 2,
  "t": "Một mình ở sa mạc",
  "hz": "沙漠里的一夜",
  "chu": "Du lịch",
  "lines": [
   "三 十 岁 那 年， 我 的 工作 很 不 顺利， 于是 我 请 了 假， 一 个 人 去 了 西北 的 沙漠。|sānshí suì nà nián, wǒ de gōngzuò hěn bú shùnlì, yúshì wǒ qǐngle jiǎ, yí ge rén qùle xīběi de shāmò.|Năm ba mươi tuổi, công việc của tôi rất không suôn sẻ, thế là tôi xin nghỉ, một mình đến sa mạc vùng Tây Bắc.",
   "导游 是 当地 人， 姓 马， 皮肤 很 黑， 话 很 少。|dǎoyóu shì dāngdì rén, xìng Mǎ, pífū hěn hēi, huà hěn shǎo.|Hướng dẫn viên là người địa phương, họ Mã, da rất đen, ít nói.",
   "我们 骑 着 马 走 了 四 个 小时， 除了 风 声， 什么 也 听 不 见。|wǒmen qízhe mǎ zǒule sì ge xiǎoshí, chúle fēng shēng, shénme yě tīng bu jiàn.|Chúng tôi cưỡi ngựa đi bốn tiếng, ngoài tiếng gió chẳng nghe thấy gì.",
   "手机 没有 信号， 开始 我 非常 不 安， 总 想 把 它 拿 出来 看 看。|shǒujī méiyǒu xìnhào, kāishǐ wǒ fēicháng bù ān, zǒng xiǎng bǎ tā ná chūlai kàn kan.|Điện thoại không có sóng, lúc đầu tôi rất bất an, cứ muốn lấy ra xem.",
   "太阳 落 下去 以后， 气温 一下 子 降低 了 二 十 度。|tàiyáng luò xiàqù yǐhòu, qìwēn yíxià zi jiàngdīle èrshí dù.|Mặt trời lặn xong, nhiệt độ hạ hẳn hai mươi độ.",
   "老 马 点 起 火， 一边 唱 着 古老 的 歌， 一边 煮 了 一 锅 羊 肉 汤， 很 远 就 能 闻 到 香 味。|lǎo Mǎ diǎn qǐ huǒ, yìbiān chàngzhe gǔlǎo de gē, yìbiān zhǔle yì guō yáng ròu tāng, hěn yuǎn jiù néng wén dào xiāng wèi.|Lão Mã nhóm lửa, vừa hát một bài ca cổ vừa nấu một nồi canh thịt cừu, từ xa đã ngửi thấy mùi thơm.",
   "他 指 着 天空 说： 城 里 的 星星 很 少， 这里 的 星星 多 得 数 不 过来。|tā zhǐzhe tiānkōng shuō: chéng li de xīngxing hěn shǎo, zhèlǐ de xīngxing duō de shǔ bu guòlái.|Ông chỉ lên trời nói: sao ở thành phố rất ít, sao ở đây nhiều đếm không xuể.",
   "我 躺 在 沙子 上， 第 一 次 觉得 自己 那么 小， 烦恼 也 那么 小。|wǒ tǎng zài shāzi shang, dì yī cì juéde zìjǐ nàme xiǎo, fánnǎo yě nàme xiǎo.|Tôi nằm trên cát, lần đầu thấy mình nhỏ bé đến thế, phiền não cũng nhỏ đến thế.",
   "第二 天 离开 的 时候， 我 忘 了 拍照， 却 什么 都 记得。|dì'èr tiān líkāi de shíhou, wǒ wàngle pāizhào, què shénme dōu jìde.|Hôm sau lúc rời đi, tôi quên chụp ảnh, nhưng cái gì cũng nhớ."
  ],
  "qs": [
   {
    "k": "mc",
    "q": "Vì sao lúc đầu tác giả bất an?",
    "o": [
     "Điện thoại không có sóng",
     "Sợ ngựa",
     "Trời quá lạnh"
    ],
    "e": [
     3
    ],
    "x": "手机 没有 信号， 开始 我 非常 不 安."
   },
   {
    "k": "mc",
    "q": "Lão Mã nói gì về sao?",
    "o": [
     "Ở sa mạc nhiều không đếm xuể",
     "Ở thành phố đẹp hơn",
     "Ban đêm không thấy được"
    ],
    "e": [
     6
    ],
    "x": "这里 的 星星 多 得 数 不 过来: sao ở đây nhiều đếm không xuể."
   },
   {
    "k": "ds",
    "q": "晚上 的 沙漠 比 白天 冷 得 多。|wǎnshang de shāmò bǐ báitiān lěng de duō.",
    "a": true,
    "e": [
     4
    ],
    "x": "气温 一下 子 降低 了 二 十 度: nhiệt độ hạ hẳn hai mươi độ."
   },
   {
    "k": "dien",
    "q": "他 指 着 ___ 说。|tā zhǐzhe ___ shuō.",
    "o": [
     "天空",
     "空间",
     "空气"
    ],
    "e": [
     6
    ],
    "x": "天空 = bầu trời. 空间 là không gian, khoảng trống."
   },
   {
    "k": "y",
    "q": "Bài viết muốn nói lên cảm nhận gì?",
    "o": [
     "Trước thiên nhiên, phiền não trở nên nhỏ bé",
     "Du lịch một mình rất nguy hiểm",
     "Nên chụp nhiều ảnh khi đi chơi"
    ],
    "e": [
     7
    ],
    "x": "第 一 次 觉得 自己 那么 小， 烦恼 也 那么 小."
   },
   {
    "k": "sl",
    "q": "Vì sao tác giả không chụp ảnh mà vẫn nhớ hết?",
    "o": [
     "Trải nghiệm quá sâu sắc",
     "Đã viết nhật ký",
     "Lão Mã chụp giúp"
    ],
    "e": [
     7,
     8
    ],
    "x": "Tác giả thật sự sống trong khoảnh khắc đó nên nhớ rất rõ."
   }
  ]
 },
 {
  "id": "h5doc-19",
  "g": "di",
  "lv": 2,
  "t": "Con thỏ trên mặt trăng",
  "hz": "月亮上的兔子",
  "chu": "Truyền thuyết",
  "lines": [
   "月亮 圆 的 晚上， 仔细 看， 你 会 发现 上面 好像 有 一 只 兔子。|yuèliang yuán de wǎnshang, zǐxì kàn, nǐ huì fāxiàn shàngmiàn hǎoxiàng yǒu yì zhī tùzi.|Đêm trăng tròn, nhìn kỹ, bạn sẽ thấy trên đó hình như có một con thỏ.",
   "关于 它， 有 一 个 古老 的 传说。|guānyú tā, yǒu yí ge gǔlǎo de chuánshuō.|Về nó có một truyền thuyết cổ xưa.",
   "很 久 以前， 熊、 猴子 和 兔子 一起 住 在 树林 里， 是 非常 好 的 朋友。|hěn jiǔ yǐqián, xióng, hóuzi hé tùzi yìqǐ zhù zài shùlín li, shì fēicháng hǎo de péngyou.|Ngày xưa, gấu, khỉ và thỏ cùng sống trong rừng, là bạn rất thân.",
   "有 一 天， 一 位 又 累 又 饿 的 老人 来到 树林， 向 它们 要 东西 吃。|yǒu yì tiān, yí wèi yòu lèi yòu è de lǎorén láidào shùlín, xiàng tāmen yào dōngxi chī.|Một hôm, một cụ già vừa mệt vừa đói đến khu rừng, xin chúng cho ăn.",
   "熊 从 河 里 抓 来 了 鱼， 猴子 从 树 上 摘 来 了 果实。|xióng cóng hé li zhuā láile yú, hóuzi cóng shù shang zhāi láile guǒshí.|Gấu bắt cá dưới sông về, khỉ hái quả trên cây xuống.",
   "兔子 找 了 一 整 天， 却 什么 也 没 找到， 心里 非常 难过。|tùzi zhǎole yì zhěng tiān, què shénme yě méi zhǎodào, xīnlǐ fēicháng nánguò.|Thỏ tìm cả ngày mà chẳng được gì, trong lòng rất buồn.",
   "于是 它 请 朋友 们 点 起 火， 说： 我 没有 别的， 请 您 吃 我 吧。|yúshì tā qǐng péngyoumen diǎn qǐ huǒ, shuō: wǒ méiyǒu biéde, qǐng nín chī wǒ ba.|Thế là nó nhờ các bạn nhóm lửa, nói: cháu không có gì khác, xin cụ ăn cháu đi.",
   "兔子 刚 要 跳 进 火 里， 老人 伸 出 手， 一下 子 把 它 抱 住 了。|tùzi gāng yào tiào jìn huǒ li, lǎorén shēn chū shǒu, yíxià zi bǎ tā bào zhù le.|Thỏ vừa định nhảy vào lửa, cụ già đưa tay ra, ôm chặt lấy nó.",
   "原来， 他 是 从 天上 来 的， 想 看 看 谁 最 善良。|yuánlái, tā shì cóng tiānshàng lái de, xiǎng kàn kan shéi zuì shànliáng.|Hóa ra cụ từ trên trời xuống, muốn xem ai tốt bụng nhất.",
   "为了 让 人 们 永远 记住 这 份 善良， 老人 把 兔子 带 到 了 月亮 上。|wèile ràng rénmen yǒngyuǎn jìzhù zhè fèn shànliáng, lǎorén bǎ tùzi dài dàole yuèliang shang.|Để mọi người mãi nhớ lòng tốt ấy, cụ đưa thỏ lên mặt trăng."
  ],
  "qs": [
   {
    "k": "mc",
    "q": "Khỉ mang gì đến cho cụ già?",
    "o": [
     "Quả trên cây",
     "Cá",
     "Nước"
    ],
    "e": [
     4
    ],
    "x": "猴子 从 树 上 摘 来 了 果实: khỉ hái quả trên cây."
   },
   {
    "k": "mc",
    "q": "Vì sao thỏ buồn?",
    "o": [
     "Không tìm được gì cho cụ già",
     "Bị bạn bè chê",
     "Sợ lửa"
    ],
    "e": [
     5
    ],
    "x": "什么 也 没 找到， 心里 非常 难过."
   },
   {
    "k": "ds",
    "q": "兔子 最后 被 火 烧 伤 了。|tùzi zuìhòu bèi huǒ shāo shāng le.",
    "a": false,
    "e": [
     7
    ],
    "x": "老人 一下 子 把 它 抱 住 了: cụ già ôm lấy nó kịp thời."
   },
   {
    "k": "dien",
    "q": "为了 让 人 们 永远 记住 这 份 ___。|wèile ràng rénmen yǒngyuǎn jìzhù zhè fèn ___.",
    "o": [
     "善良",
     "善于",
     "良好"
    ],
    "e": [
     9
    ],
    "x": "善良 = lòng tốt, hiền lành. 善于 là giỏi việc gì."
   },
   {
    "k": "y",
    "q": "Truyện giải thích điều gì?",
    "o": [
     "Vì sao trên mặt trăng có hình con thỏ",
     "Vì sao gấu biết bắt cá",
     "Vì sao rừng bị cháy"
    ],
    "e": [
     0,
     9
    ],
    "x": "Câu đầu và câu cuối nói về con thỏ trên mặt trăng."
   },
   {
    "k": "sl",
    "q": "Vì sao cụ già chọn thỏ?",
    "o": [
     "Thỏ sẵn sàng cho đi tất cả",
     "Thỏ chạy nhanh nhất",
     "Thỏ thông minh nhất"
    ],
    "e": [
     6,
     8
    ],
    "x": "Thỏ không có gì nhưng dám cho cả chính mình."
   }
  ]
 },
 {
  "id": "h5doc-20",
  "g": "di",
  "lv": 3,
  "t": "Bức tường trong ngõ",
  "hz": "胡同里的一面墙",
  "chu": "Văn hóa",
  "lines": [
   "北京 的 一 条 胡同 里， 有 一 面 灰色 的 老 墙， 看 起来 没有 什么 特别。|Běijīng de yì tiáo hútòng li, yǒu yí miàn huīsè de lǎo qiáng, kàn qǐlai méiyǒu shénme tèbié.|Trong một con ngõ ở Bắc Kinh có một bức tường xám cũ, trông không có gì đặc biệt.",
   "走 近 了 才 会 发现， 墙 上 画 着 许多 小 小 的 标志， 旁边 写 着 名字 和 日期。|zǒu jìnle cái huì fāxiàn, qiáng shang huàzhe xǔduō xiǎo xiǎo de biāozhì, pángbiān xiězhe míngzi hé rìqī.|Đến gần mới thấy trên tường có vẽ nhiều dấu nhỏ, bên cạnh ghi tên và ngày tháng.",
   "最 早 的 一 个 是 一 九 五 三 年 的， 最 新 的 一 个 是 上 个 月 的。|zuì zǎo de yí ge shì yì jiǔ wǔ sān nián de, zuì xīn de yí ge shì shàng ge yuè de.|Dấu sớm nhất là năm 1953, dấu mới nhất là tháng trước.",
   "原来， 每 个 孩子 过 生日 时， 都 要 站 在 这里 量 身高。|yuánlái, měi ge háizi guò shēngrì shí, dōu yào zhàn zài zhèlǐ liáng shēngāo.|Hóa ra mỗi đứa trẻ khi sinh nhật đều đứng ở đây đo chiều cao.",
   "几 年 前， 这个 地区 要 改 造， 老 房子 都 得 拆。|jǐ nián qián, zhège dìqū yào gǎi zào, lǎo fángzi dōu děi chāi.|Mấy năm trước, khu vực này cần cải tạo, nhà cũ đều phải dỡ.",
   "居民 们 没有 争 吵， 只是 请 设计 大 楼 的 人 来 看 了 一 个 下午。|jūmínmen méiyǒu zhēng chǎo, zhǐshì qǐng shèjì dà lóu de rén lái kànle yí ge xiàwǔ.|Cư dân không tranh cãi, chỉ mời người thiết kế tòa nhà đến xem một buổi chiều.",
   "那个 人 一边 看 一边 听 老人 讲 每 个 名字 的 故事， 最后 修改 了 方案。|nàge rén yìbiān kàn yìbiān tīng lǎorén jiǎng měi ge míngzi de gùshi, zuìhòu xiūgǎile fāng'àn.|Người ấy vừa xem vừa nghe các cụ kể chuyện từng cái tên, cuối cùng sửa lại phương án.",
   "新 楼 建 起来 了， 墙 留 在 院子 中间， 周围 种 上 了 树。|xīn lóu jiàn qǐlai le, qiáng liú zài yuànzi zhōngjiān, zhōuwéi zhǒng shangle shù.|Nhà mới xây lên, bức tường được giữ giữa sân, xung quanh trồng cây.",
   "现在， 七 十 岁 的 老人 常常 带 着 孙子 来， 指 着 最 下面 的 那个， 说： 你 看， 这 是 爷爷。|xiànzài, qīshí suì de lǎorén chángcháng dàizhe sūnzi lái, zhǐzhe zuì xiàmiàn de nàge, shuō: nǐ kàn, zhè shì yéye.|Bây giờ, những cụ già bảy mươi tuổi hay dẫn cháu đến, chỉ vào dấu thấp nhất nói: cháu xem, đây là ông."
  ],
  "qs": [
   {
    "k": "mc",
    "q": "Những dấu trên tường là gì?",
    "o": [
     "Chiều cao của trẻ con",
     "Mực nước lụt",
     "Bản vẽ thiết kế"
    ],
    "e": [
     1,
     3
    ],
    "x": "每 个 孩子 过 生日 时， 都 要 站 在 这里 量 身高."
   },
   {
    "k": "mc",
    "q": "Cư dân làm gì để giữ bức tường?",
    "o": [
     "Mời nhà thiết kế đến xem",
     "Viết thư cho báo",
     "Tự bỏ tiền mua lại"
    ],
    "e": [
     5
    ],
    "x": "请 设计 大 楼 的 人 来 看 了 一 个 下午."
   },
   {
    "k": "ds",
    "q": "新 楼 建 好 以后， 这 面 墙 被 拆 了。|xīn lóu jiàn hǎo yǐhòu, zhè miàn qiáng bèi chāi le.",
    "a": false,
    "e": [
     7
    ],
    "x": "墙 留 在 院子 中间: bức tường được giữ giữa sân."
   },
   {
    "k": "dien",
    "q": "最后 ___ 了 方案。|zuìhòu ___le fāng'àn.",
    "o": [
     "修改",
     "改正",
     "改革"
    ],
    "e": [
     6
    ],
    "x": "修改 = sửa (văn bản, phương án). 改正 là sửa lỗi sai."
   },
   {
    "k": "y",
    "q": "Bài viết ca ngợi điều gì?",
    "o": [
     "Giữ gìn ký ức của một nơi",
     "Nhà mới tiện nghi",
     "Tài năng của nhà thiết kế"
    ],
    "e": [
     6,
     7,
     8
    ],
    "x": "Bức tường giữ lại chuyện của nhiều thế hệ."
   },
   {
    "k": "sl",
    "q": "Vì sao nhà thiết kế đổi ý?",
    "o": [
     "Hiểu bức tường quan trọng với mọi người",
     "Thiếu tiền",
     "Sợ cư dân kiện"
    ],
    "e": [
     5,
     6
    ],
    "x": "Sau khi nghe chuyện từng cái tên, nhà thiết kế sửa phương án."
   }
  ]
 }
];
