/* Đọc hiểu HSK 4 (js/luyen-hsk2.js). Tự soạn cho web này, CHƯA CÓ NGƯỜI BẢN NGỮ DUYỆT.
   Tạo bằng tools/tao-luyen-hsk4.py từ docs/HSK4-NGUON-LUYEN.txt: sửa ở file nguồn rồi chạy lại, không sửa ở đây.
   Cấu trúc giống data-doc-hsk3.js. Kiểm tra: python3 tools/kiem-tra-luyen-hsk2.py --cap 4 */
window.DOC4_GROUPS = [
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
  "name": "Xã hội, môi trường"
 },
 {
  "k": "di",
  "name": "Du lịch, văn hóa"
 }
];
window.READINGS4 = [
 {
  "id": "h4doc-01",
  "g": "song",
  "lv": 1,
  "t": "Một tháng không mang điện thoại lên giường",
  "hz": "睡觉以前不看手机",
  "chu": "Thói quen",
  "lines": [
   "以前， 我 睡觉 以前 总是 躺 在 床 上 看 手机。|yǐqián, wǒ shuìjiào yǐqián zǒngshì tǎng zài chuáng shang kàn shǒujī.|Trước đây, trước khi ngủ tôi luôn nằm trên giường xem điện thoại.",
   "本来 只 想 看 十 分钟， 结果 常常 看到 夜 里 一 点。|běnlái zhǐ xiǎng kàn shí fēnzhōng, jiéguǒ chángcháng kàndào yè li yì diǎn.|Vốn chỉ định xem mười phút, kết quả thường xem đến một giờ đêm.",
   "第二 天 早上 我 很 困， 上班 的 时候 也 没有 力气。|dì'èr tiān zǎoshang wǒ hěn kùn, shàngbān de shíhou yě méiyǒu lìqi.|Sáng hôm sau tôi rất buồn ngủ, đi làm cũng không có sức.",
   "上 个 月， 我 决定 改变 这个 坏 习惯。|shàng ge yuè, wǒ juédìng gǎibiàn zhège huài xíguàn.|Tháng trước, tôi quyết định thay đổi thói quen xấu này.",
   "每天 晚上 十 点， 我 就 把 手机 放 在 客厅 里， 然后 回 房间 看 几 页 小说。|měitiān wǎnshang shí diǎn, wǒ jiù bǎ shǒujī fàng zài kètīng li, ránhòu huí fángjiān kàn jǐ yè xiǎoshuō.|Mười giờ mỗi tối, tôi để điện thoại ở phòng khách, rồi về phòng đọc vài trang tiểu thuyết.",
   "刚 开始 的 几 天， 我 总是 想 去 拿 手机， 心里 很 难受。|gāng kāishǐ de jǐ tiān, wǒ zǒngshì xiǎng qù ná shǒujī, xīnlǐ hěn nánshòu.|Mấy ngày đầu, lúc nào tôi cũng muốn đi lấy điện thoại, trong lòng rất bứt rứt.",
   "可是 一 个 星期 以后， 我 慢 慢 习惯 了， 十 一 点 以前 就 能 睡 着。|kěshì yí ge xīngqī yǐhòu, wǒ mànmàn xíguàn le, shíyī diǎn yǐqián jiù néng shuì zháo.|Nhưng sau một tuần, tôi dần quen, trước mười một giờ đã ngủ được.",
   "现在 我 每天 早上 六 点 半 自己 醒 来， 还有 时间 做 早饭。|xiànzài wǒ měitiān zǎoshang liù diǎn bàn zìjǐ xǐng lái, háiyǒu shíjiān zuò zǎofàn.|Bây giờ sáng nào tôi cũng tự thức dậy lúc sáu rưỡi, còn có thời gian nấu bữa sáng.",
   "更 让 我 高兴 的 是， 一 个 月 里 我 竟然 看 完 了 三 本 小说。|gèng ràng wǒ gāoxìng de shì, yí ge yuè li wǒ jìngrán kàn wánle sān běn xiǎoshuō.|Điều khiến tôi vui hơn nữa là trong một tháng tôi đã đọc xong ba cuốn tiểu thuyết."
  ],
  "qs": [
   {
    "k": "mc",
    "q": "Trước đây vì sao buổi sáng người viết buồn ngủ?",
    "o": [
     "Xem điện thoại đến khuya",
     "Phải dậy nấu bữa sáng",
     "Làm thêm đến tối muộn"
    ],
    "e": [
     1,
     2
    ],
    "x": "常常 看到 夜 里 一 点: thường xem đến một giờ đêm, nên sáng hôm sau rất buồn ngủ."
   },
   {
    "k": "mc",
    "q": "Mười giờ tối người viết làm gì với điện thoại?",
    "o": [
     "Để ở phòng khách",
     "Tắt máy",
     "Đưa cho người nhà"
    ],
    "e": [
     4
    ],
    "x": "我 就 把 手机 放 在 客厅 里: để điện thoại ở phòng khách."
   },
   {
    "k": "ds",
    "q": "一 开始， 不 看 手机 很 容易。|yì kāishǐ, bú kàn shǒujī hěn róngyì.",
    "a": false,
    "e": [
     5
    ],
    "x": "刚 开始 的 几 天， 心里 很 难受: mấy ngày đầu rất khó chịu, không dễ chút nào."
   },
   {
    "k": "dien",
    "q": "上 个 月， 我 决定 ___ 这个 坏 习惯。|shàng ge yuè, wǒ juédìng ___ zhège huài xíguàn.",
    "o": [
     "改变",
     "养成",
     "检查"
    ],
    "e": [
     3
    ],
    "x": "改变 习惯: thay đổi thói quen. 养成 là hình thành, không hợp với việc bỏ thói quen xấu."
   },
   {
    "k": "y",
    "q": "Đoạn văn chủ yếu nói về điều gì?",
    "o": [
     "Bỏ thói quen xem điện thoại trước khi ngủ",
     "Cách chọn tiểu thuyết hay",
     "Lợi ích của việc ăn sáng"
    ],
    "e": [
     3,
     6
    ],
    "x": "Cả bài kể người viết bỏ thói quen xấu và kết quả sau một tháng."
   },
   {
    "k": "sl",
    "q": "Từ đoạn văn có thể đoán điều gì?",
    "o": [
     "Người viết sẽ tiếp tục thói quen mới",
     "Người viết không thích đọc sách",
     "Người viết vẫn ngủ rất muộn"
    ],
    "e": [
     7,
     8
    ],
    "x": "Người viết thấy khỏe hơn, có thời gian hơn và rất vui, nên nhiều khả năng sẽ tiếp tục."
   }
  ]
 },
 {
  "id": "h4doc-02",
  "g": "song",
  "lv": 1,
  "t": "Lần đầu sống một mình",
  "hz": "一个人生活",
  "chu": "Cuộc sống",
  "lines": [
   "大学 毕业 以后， 我 第 一 次 一 个 人 租 房子 住。|dàxué bìyè yǐhòu, wǒ dì yī cì yí ge rén zū fángzi zhù.|Sau khi tốt nghiệp đại học, lần đầu tiên tôi thuê nhà ở một mình.",
   "开始 的 时候， 我 觉得 很 自 由， 想 几 点 睡 就 几 点 睡。|kāishǐ de shíhou, wǒ juéde hěn zì yóu, xiǎng jǐ diǎn shuì jiù jǐ diǎn shuì.|Lúc đầu tôi thấy rất tự do, muốn ngủ mấy giờ thì ngủ.",
   "可是 没 过 几 天， 问题 就 出现 了。|kěshì méi guò jǐ tiān, wèntí jiù chūxiàn le.|Nhưng chưa được mấy hôm thì rắc rối xuất hiện.",
   "衣服 没有 人 洗， 垃圾 没有 人 扔， 冰箱 里 也 什么 都 没有。|yīfu méiyǒu rén xǐ, lājī méiyǒu rén rēng, bīngxiāng li yě shénme dōu méiyǒu.|Quần áo không ai giặt, rác không ai đổ, tủ lạnh cũng chẳng có gì.",
   "有 一 次 我 感冒 发烧， 躺 在 床 上， 特别 想 喝 母亲 做 的 汤。|yǒu yí cì wǒ gǎnmào fāshāo, tǎng zài chuáng shang, tèbié xiǎng hē mǔqīn zuò de tāng.|Có lần tôi cảm sốt, nằm trên giường, thèm món canh mẹ nấu vô cùng.",
   "从 那 以后， 我 开始 学习 照顾 自己。|cóng nà yǐhòu, wǒ kāishǐ xuéxí zhàogù zìjǐ.|Từ đó, tôi bắt đầu học cách tự chăm sóc mình.",
   "我 每 个 周末 整理 房间， 去 市场 买 菜， 还 学 会 了 做 五 六 个 菜。|wǒ měi ge zhōumò zhěnglǐ fángjiān, qù shìchǎng mǎi cài, hái xué huìle zuò wǔ liù ge cài.|Cuối tuần nào tôi cũng dọn phòng, ra chợ mua thức ăn, còn học được cách nấu năm sáu món.",
   "上 个 月 父母 来 看 我， 吃 了 我 做 的 饭， 父亲 笑 着 说： 你 真的 长 大 了。|shàng ge yuè fùmǔ lái kàn wǒ, chīle wǒ zuò de fàn, fùqīn xiàozhe shuō: nǐ zhēnde zhǎng dà le.|Tháng trước bố mẹ đến thăm, ăn cơm tôi nấu, bố cười nói: con lớn thật rồi.",
   "我 这 才 明白， 自 由 和 责任 是 分 不 开 的。|wǒ zhè cái míngbai, zì yóu hé zérèn shì fēn bu kāi de.|Lúc ấy tôi mới hiểu, tự do và trách nhiệm không thể tách rời."
  ],
  "qs": [
   {
    "k": "mc",
    "q": "Lúc mới ở riêng, người viết thấy thế nào?",
    "o": [
     "Rất tự do",
     "Rất buồn",
     "Rất mệt"
    ],
    "e": [
     1
    ],
    "x": "我 觉得 很 自 由， 想 几 点 睡 就 几 点 睡."
   },
   {
    "k": "mc",
    "q": "Khi bị ốm, người viết thèm món gì?",
    "o": [
     "Món canh mẹ nấu",
     "Món mì ở trường",
     "Hoa quả"
    ],
    "e": [
     4
    ],
    "x": "特别 想 喝 母亲 做 的 汤: rất thèm món canh mẹ nấu."
   },
   {
    "k": "ds",
    "q": "父母 吃 了 我 做 的 饭。|fùmǔ chīle wǒ zuò de fàn.",
    "a": true,
    "e": [
     7
    ],
    "x": "上 个 月 父母 来 看 我， 吃 了 我 做 的 饭."
   },
   {
    "k": "dien",
    "q": "从 那 以后， 我 开始 学习 ___ 自己。|cóng nà yǐhòu, wǒ kāishǐ xuéxí ___ zìjǐ.",
    "o": [
     "照顾",
     "打扰",
     "怀疑"
    ],
    "e": [
     5
    ],
    "x": "照顾 自己: tự chăm sóc mình."
   },
   {
    "k": "y",
    "q": "Bài viết muốn nói điều gì?",
    "o": [
     "Sống tự do thì phải biết tự lo cho mình",
     "Không nên sống xa bố mẹ",
     "Nấu ăn là việc rất khó"
    ],
    "e": [
     8
    ],
    "x": "Câu cuối: 自 由 和 责任 是 分 不 开 的 (tự do đi cùng trách nhiệm)."
   },
   {
    "k": "sl",
    "q": "Câu nói của bố cho thấy điều gì?",
    "o": [
     "Bố hài lòng về con",
     "Bố thấy con già đi",
     "Bố muốn con về nhà"
    ],
    "e": [
     7
    ],
    "x": "父亲 笑 着 说: bố cười và nói con đã lớn, ý khen con biết tự lo."
   }
  ]
 },
 {
  "id": "h4doc-03",
  "g": "song",
  "lv": 2,
  "t": "Chú chó mới",
  "hz": "我家的小狗",
  "chu": "Gia đình",
  "lines": [
   "去年 冬天 的 一 个 晚上， 天气 非常 冷， 我 在 路边 发现 了 一 只 小 狗。|qùnián dōngtiān de yí ge wǎnshang, tiānqì fēicháng lěng, wǒ zài lùbiān fāxiànle yì zhī xiǎo gǒu.|Một tối mùa đông năm ngoái, trời rất lạnh, tôi thấy một chú chó con bên đường.",
   "它 又 小 又 瘦， 一 条 腿 还 受伤 了。|tā yòu xiǎo yòu shòu, yì tiáo tuǐ hái shòushāng le.|Nó vừa bé vừa gầy, một chân còn bị thương.",
   "我 把 它 抱 回家， 母亲 却 不 太 高兴， 她 觉得 养 狗 又 麻烦 又 花 钱。|wǒ bǎ tā bào huíjiā, mǔqīn què bú tài gāoxìng, tā juéde yǎng gǒu yòu máfan yòu huā qián.|Tôi bế nó về nhà, nhưng mẹ không vui lắm, mẹ thấy nuôi chó vừa phiền vừa tốn tiền.",
   "我 向 她 保证， 照顾 小 狗 的 事情 全部 由 我 负责。|wǒ xiàng tā bǎozhèng, zhàogù xiǎo gǒu de shìqing quánbù yóu wǒ fùzé.|Tôi hứa với mẹ rằng việc chăm chó tôi lo hết.",
   "于是， 我 每天 早上 六 点 起床， 带 它 出去 散步， 晚上 还 要 给 它 洗 脚。|yúshì, wǒ měitiān zǎoshang liù diǎn qǐchuáng, dài tā chūqu sànbù, wǎnshang hái yào gěi tā xǐ jiǎo.|Thế là sáng nào tôi cũng dậy lúc sáu giờ, dắt nó đi dạo, tối còn phải rửa chân cho nó.",
   "三 个 月 以后， 小 狗 的 腿 好 了， 也 长 胖 了， 变 得 非常 活泼。|sān ge yuè yǐhòu, xiǎo gǒu de tuǐ hǎo le, yě zhǎng pàng le, biàn de fēicháng huópō.|Ba tháng sau, chân nó khỏi, cũng béo lên, trở nên rất hoạt bát.",
   "每 次 母亲 下班 回家， 它 都 跑 到 门口 去 接 她。|měi cì mǔqīn xiàbān huíjiā, tā dōu pǎo dào ménkǒu qù jiē tā.|Mỗi lần mẹ đi làm về, nó đều chạy ra cửa đón.",
   "现在， 母亲 比 我 还 喜欢 它， 连 买 菜 都 要 带 着 它 一起 去。|xiànzài, mǔqīn bǐ wǒ hái xǐhuan tā, lián mǎi cài dōu yào dàizhe tā yìqǐ qù.|Bây giờ mẹ còn thích nó hơn cả tôi, đi chợ cũng phải dắt nó theo."
  ],
  "qs": [
   {
    "k": "mc",
    "q": "Người viết gặp chú chó ở đâu?",
    "o": [
     "Bên đường",
     "Ngoài chợ",
     "Ở nhà bạn"
    ],
    "e": [
     0
    ],
    "x": "我 在 路边 发现 了 一 只 小 狗."
   },
   {
    "k": "mc",
    "q": "Vì sao lúc đầu mẹ không vui?",
    "o": [
     "Nuôi chó phiền và tốn tiền",
     "Mẹ sợ chó",
     "Nhà quá nhỏ"
    ],
    "e": [
     2
    ],
    "x": "她 觉得 养 狗 又 麻烦 又 花 钱."
   },
   {
    "k": "ds",
    "q": "母亲 每天 早上 带 小 狗 去 散步。|mǔqīn měitiān zǎoshang dài xiǎo gǒu qù sànbù.",
    "a": false,
    "e": [
     4
    ],
    "x": "Người dắt chó đi dạo buổi sáng là 我, không phải mẹ."
   },
   {
    "k": "dien",
    "q": "我 向 她 ___， 照顾 小 狗 的 事情 全部 由 我 负责。|wǒ xiàng tā ___, zhàogù xiǎo gǒu de shìqing quánbù yóu wǒ fùzé.",
    "o": [
     "保证",
     "道歉",
     "打听"
    ],
    "e": [
     3
    ],
    "x": "向 她 保证: cam đoan với mẹ."
   },
   {
    "k": "y",
    "q": "Đoạn văn chủ yếu kể chuyện gì?",
    "o": [
     "Chú chó nhặt được thành người bạn của cả nhà",
     "Cách chữa chân cho chó",
     "Mẹ không cho nuôi chó"
    ],
    "e": [
     0,
     7
    ],
    "x": "Bài kể từ lúc gặp chú chó đến khi mẹ cũng yêu nó."
   },
   {
    "k": "sl",
    "q": "Thái độ của mẹ thay đổi thế nào?",
    "o": [
     "Từ không thích thành rất thích",
     "Từ thích thành không thích",
     "Không thay đổi"
    ],
    "e": [
     2,
     7
    ],
    "x": "Lúc đầu 不 太 高兴, bây giờ 比 我 还 喜欢 它."
   }
  ]
 },
 {
  "id": "h4doc-04",
  "g": "song",
  "lv": 2,
  "t": "Viết nỗi phiền muộn ra giấy",
  "hz": "把烦恼写下来",
  "chu": "Tâm trạng",
  "lines": [
   "每 个 人 都 会 有 心情 不 好 的 时候。|měi ge rén dōu huì yǒu xīnqíng bù hǎo de shíhou.|Ai cũng có lúc tâm trạng không tốt.",
   "有的 人 喜欢 找 朋友 谈 一 谈， 有的 人 喜欢 去 运动， 我 的 办法 是 写 日记。|yǒude rén xǐhuan zhǎo péngyou tán yi tán, yǒude rén xǐhuan qù yùndòng, wǒ de bànfǎ shì xiě rìjì.|Có người thích tìm bạn tâm sự, có người thích đi vận động, cách của tôi là viết nhật ký.",
   "当 我 觉得 烦恼 的 时候， 就 拿 出 一 张 纸， 把 事情 从 开始 到 最后 都 写 下来。|dāng wǒ juéde fánnǎo de shíhou, jiù ná chū yì zhāng zhǐ, bǎ shìqing cóng kāishǐ dào zuìhòu dōu xiě xiàlái.|Khi thấy phiền muộn, tôi lấy một tờ giấy, viết lại sự việc từ đầu đến cuối.",
   "写 的 时候， 我 会 慢 慢 冷静 下来， 也 能 更 清楚 地 看到 问题 的 原因。|xiě de shíhou, wǒ huì mànmàn lěngjìng xiàlái, yě néng gèng qīngchu de kàndào wèntí de yuányīn.|Trong lúc viết, tôi dần bình tĩnh lại, cũng nhìn rõ hơn nguyên nhân của vấn đề.",
   "然后， 我 在 纸 的 另 一 面 写 上 能 做 的 事情， 再 选 一 件 最 容易 的 马上 去 做。|ránhòu, wǒ zài zhǐ de lìng yí miàn xiě shang néng zuò de shìqing, zài xuǎn yí jiàn zuì róngyì de mǎshàng qù zuò.|Sau đó, tôi viết những việc có thể làm vào mặt kia của tờ giấy, rồi chọn việc dễ nhất làm ngay.",
   "如果 是 完全 没有 办法 改变 的 事情， 我 就 把 那 张 纸 扔 掉。|rúguǒ shì wánquán méiyǒu bànfǎ gǎibiàn de shìqing, wǒ jiù bǎ nà zhāng zhǐ rēng diào.|Nếu là chuyện hoàn toàn không thể thay đổi, tôi vứt luôn tờ giấy đó đi.",
   "奇怪 的 是， 纸 扔 掉 以后， 心里 也 轻松 多 了。|qíguài de shì, zhǐ rēng diào yǐhòu, xīnlǐ yě qīngsōng duō le.|Lạ là, vứt giấy xong thì lòng cũng nhẹ hơn nhiều.",
   "这个 方法 很 简单， 不 花 钱， 也 不 会 影响 别人， 你 也 可以 试 一 试。|zhège fāngfǎ hěn jiǎndān, bù huā qián, yě bú huì yǐngxiǎng biéren, nǐ yě kěyǐ shì yi shì.|Cách này rất đơn giản, không tốn tiền, cũng không ảnh hưởng ai, bạn thử xem."
  ],
  "qs": [
   {
    "k": "mc",
    "q": "Khi buồn phiền, người viết làm gì?",
    "o": [
     "Viết ra giấy",
     "Đi vận động",
     "Gọi cho bạn"
    ],
    "e": [
     1,
     2
    ],
    "x": "我 的 办法 是 写 日记, rồi 把 事情 从 开始 到 最后 都 写 下来."
   },
   {
    "k": "mc",
    "q": "Gặp chuyện không thể thay đổi, người viết làm gì?",
    "o": [
     "Vứt tờ giấy đi",
     "Viết lại lần nữa",
     "Hỏi ý kiến bạn"
    ],
    "e": [
     5
    ],
    "x": "没有 办法 改变 的 事情， 我 就 把 那 张 纸 扔 掉."
   },
   {
    "k": "ds",
    "q": "写 的 时候， 作者 会 越 来 越 生气。|xiě de shíhou, zuòzhě huì yuè lái yuè shēngqì.",
    "a": false,
    "e": [
     3
    ],
    "x": "我 会 慢 慢 冷静 下来: dần bình tĩnh lại, không phải tức giận hơn."
   },
   {
    "k": "dien",
    "q": "我 会 慢 慢 ___ 下来， 也 能 更 清楚 地 看到 问题 的 原因。|wǒ huì mànmàn ___ xiàlái, yě néng gèng qīngchu de kàndào wèntí de yuányīn.",
    "o": [
     "冷静",
     "兴奋",
     "紧张"
    ],
    "e": [
     3
    ],
    "x": "冷静 下来: bình tĩnh lại."
   },
   {
    "k": "y",
    "q": "Bài viết giới thiệu điều gì?",
    "o": [
     "Một cách làm nhẹ lòng",
     "Cách viết văn hay",
     "Cách kết bạn"
    ],
    "e": [
     1,
     7
    ],
    "x": "Cả bài nói về việc viết ra giấy để bớt phiền muộn."
   },
   {
    "k": "sl",
    "q": "Vì sao viết xong người viết biết nên làm gì tiếp?",
    "o": [
     "Đã nhìn rõ nguyên nhân và liệt kê việc làm được",
     "Có người chỉ cho",
     "Đọc được trong sách"
    ],
    "e": [
     3,
     4
    ],
    "x": "Viết giúp thấy rõ nguyên nhân (原因), rồi mặt kia ghi những việc có thể làm."
   }
  ]
 },
 {
  "id": "h4doc-05",
  "g": "song",
  "lv": 1,
  "t": "Đi bộ đi làm",
  "hz": "走路上班",
  "chu": "Sức khỏe",
  "lines": [
   "我 家 离 公司 只有 四 公里， 以前 我 每天 开车 上班。|wǒ jiā lí gōngsī zhǐyǒu sì gōnglǐ, yǐqián wǒ měitiān kāichē shàngbān.|Nhà tôi cách công ty chỉ bốn cây số, trước đây ngày nào tôi cũng lái xe đi làm.",
   "虽然 不 远， 但是 早上 经常 堵车， 有时候 要 花 四 十 分钟。|suīrán bù yuǎn, dànshì zǎoshang jīngcháng dǔchē, yǒushíhou yào huā sìshí fēnzhōng.|Tuy không xa nhưng buổi sáng hay tắc đường, có khi mất bốn mươi phút.",
   "到 了 公司， 还 要 找 停车 的 地方， 让 人 又 急 又 烦。|dàole gōngsī, hái yào zhǎo tíngchē de dìfang, ràng rén yòu jí yòu fán.|Đến công ty còn phải tìm chỗ đỗ xe, vừa sốt ruột vừa bực.",
   "今年 春天， 我 的 车 坏 了， 我 只好 走路 去 上班。|jīnnián chūntiān, wǒ de chē huài le, wǒ zhǐhǎo zǒulù qù shàngbān.|Mùa xuân năm nay xe tôi hỏng, tôi đành đi bộ đi làm.",
   "没 想 到， 走路 也 只要 四 十 五 分钟， 跟 开车 差不多。|méi xiǎng dào, zǒulù yě zhǐyào sìshíwǔ fēnzhōng, gēn kāichē chàbuduō.|Không ngờ đi bộ cũng chỉ mất bốn mươi lăm phút, gần như lái xe.",
   "路上 我 可以 听 新闻， 看 看 路边 的 花 和 树， 心情 非常 愉快。|lùshang wǒ kěyǐ tīng xīnwén, kàn kan lùbiān de huā hé shù, xīnqíng fēicháng yúkuài.|Trên đường tôi có thể nghe tin tức, ngắm hoa và cây ven đường, tâm trạng rất vui.",
   "后来 车 修 好 了， 可是 我 已经 不 想 开 了。|hòulái chē xiū hǎo le, kěshì wǒ yǐjīng bù xiǎng kāi le.|Sau đó xe sửa xong, nhưng tôi không muốn lái nữa.",
   "走 了 半年， 我 的 体重 减轻 了 五 公斤， 晚上 也 睡 得 更 香 了。|zǒule bànnián, wǒ de tǐzhòng jiǎnqīngle wǔ gōngjīn, wǎnshang yě shuì de gèng xiāng le.|Đi được nửa năm, tôi giảm năm cân, tối cũng ngủ ngon hơn.",
   "除了 下 大 雨 的 日子， 我 现在 每天 都 走路 上班。|chúle xià dà yǔ de rìzi, wǒ xiànzài měitiān dōu zǒulù shàngbān.|Trừ những ngày mưa to, bây giờ ngày nào tôi cũng đi bộ đi làm."
  ],
  "qs": [
   {
    "k": "mc",
    "q": "Vì sao người viết bắt đầu đi bộ đi làm?",
    "o": [
     "Xe bị hỏng",
     "Bác sĩ khuyên",
     "Muốn tiết kiệm tiền"
    ],
    "e": [
     3
    ],
    "x": "我 的 车 坏 了， 我 只好 走路 去 上班."
   },
   {
    "k": "mc",
    "q": "Đi bộ đến công ty mất bao lâu?",
    "o": [
     "Bốn mươi lăm phút",
     "Bốn mươi phút",
     "Nửa tiếng"
    ],
    "e": [
     4
    ],
    "x": "走路 也 只要 四 十 五 分钟."
   },
   {
    "k": "ds",
    "q": "车 修 好 以后， 作者 又 开始 开车 上班。|chē xiū hǎo yǐhòu, zuòzhě yòu kāishǐ kāichē shàngbān.",
    "a": false,
    "e": [
     6,
     8
    ],
    "x": "车 修 好 了， 可是 我 已经 不 想 开 了: xe sửa xong nhưng không muốn lái nữa."
   },
   {
    "k": "dien",
    "q": "我 的 体重 ___ 了 五 公斤。|wǒ de tǐzhòng ___le wǔ gōngjīn.",
    "o": [
     "减轻",
     "增加",
     "超过"
    ],
    "e": [
     7
    ],
    "x": "减轻: giảm nhẹ. Đi bộ nhiều nên cân nặng giảm."
   },
   {
    "k": "y",
    "q": "Đoạn văn chủ yếu nói về điều gì?",
    "o": [
     "Lợi ích của việc đi bộ đi làm",
     "Cách sửa xe",
     "Vì sao đường hay tắc"
    ],
    "e": [
     5,
     7
    ],
    "x": "Đi bộ vui hơn, giảm cân, ngủ ngon hơn."
   },
   {
    "k": "sl",
    "q": "Ngày mưa to người viết có thể làm gì?",
    "o": [
     "Không đi bộ đi làm",
     "Vẫn đi bộ như thường",
     "Nghỉ làm ở nhà"
    ],
    "e": [
     8
    ],
    "x": "除了 下 大 雨 的 日子: trừ những ngày mưa to thì ngày nào cũng đi bộ."
   }
  ]
 },
 {
  "id": "h4doc-06",
  "g": "hoc",
  "lv": 2,
  "t": "Công việc đầu tiên của tôi",
  "hz": "我的第一份工作",
  "chu": "Công việc",
  "lines": [
   "我 的 第 一 份 工作 是 在 一 家 小 餐厅 当 服务员。|wǒ de dì yī fèn gōngzuò shì zài yì jiā xiǎo cāntīng dāng fúwùyuán.|Công việc đầu tiên của tôi là phục vụ ở một nhà hàng nhỏ.",
   "那 年 暑假 我 刚 考 上 大学， 想 自己 赚 一点儿 学费。|nà nián shǔjià wǒ gāng kǎo shang dàxué, xiǎng zìjǐ zhuàn yìdiǎnr xuéfèi.|Mùa hè năm ấy tôi vừa thi đỗ đại học, muốn tự kiếm chút học phí.",
   "第 一 天， 我 又 紧张 又 粗心， 把 客人 点 的 菜 全都 送 错 了。|dì yī tiān, wǒ yòu jǐnzhāng yòu cūxīn, bǎ kèrén diǎn de cài quándōu sòng cuò le.|Ngày đầu, tôi vừa hồi hộp vừa cẩu thả, mang nhầm hết món khách gọi.",
   "我 以为 经理 会 批评 我， 可是 他 没有 生气。|wǒ yǐwéi jīnglǐ huì pīpíng wǒ, kěshì tā méiyǒu shēngqì.|Tôi tưởng quản lý sẽ phê bình tôi, nhưng ông không giận.",
   "他 教 我 把 每 位 客人 的 要求 都 写 在 本子 上， 送 菜 以前 再 检查 一 遍。|tā jiāo wǒ bǎ měi wèi kèrén de yāoqiú dōu xiě zài běnzi shang, sòng cài yǐqián zài jiǎnchá yí biàn.|Ông dạy tôi ghi yêu cầu của từng khách vào sổ, trước khi bưng món thì kiểm tra lại một lượt.",
   "从 那 以后， 我 很 少 出 错。|cóng nà yǐhòu, wǒ hěn shǎo chū cuò.|Từ đó, tôi ít khi làm sai.",
   "两 个 月 以后， 我 拿 到 了 工资， 虽然 不 多， 但是 我 特别 激动。|liǎng ge yuè yǐhòu, wǒ ná dàole gōngzī, suīrán bù duō, dànshì wǒ tèbié jīdòng.|Hai tháng sau tôi nhận lương, tuy không nhiều nhưng tôi vô cùng xúc động.",
   "我 用 这些 钱 给 父母 买 了 礼物， 剩 下 的 交 了 学费。|wǒ yòng zhèxiē qián gěi fùmǔ mǎile lǐwù, shèng xià de jiāole xuéfèi.|Tôi dùng số tiền đó mua quà cho bố mẹ, phần còn lại đóng học phí.",
   "现在 我 已经 工作 十 年 了， 那个 小 本子 仍然 留 着。|xiànzài wǒ yǐjīng gōngzuò shí nián le, nàge xiǎo běnzi réngrán liúzhe.|Bây giờ tôi đã đi làm mười năm, vẫn giữ cuốn sổ nhỏ ấy."
  ],
  "qs": [
   {
    "k": "mc",
    "q": "Vì sao người viết đi làm phục vụ?",
    "o": [
     "Muốn tự kiếm tiền học",
     "Bố mẹ bắt đi làm",
     "Thích nấu ăn"
    ],
    "e": [
     1
    ],
    "x": "想 自己 赚 一点儿 学费."
   },
   {
    "k": "mc",
    "q": "Quản lý dạy người viết điều gì?",
    "o": [
     "Ghi yêu cầu của khách vào sổ",
     "Nói lời xin lỗi",
     "Nhớ tên món ăn"
    ],
    "e": [
     4
    ],
    "x": "把 每 位 客人 的 要求 都 写 在 本子 上."
   },
   {
    "k": "ds",
    "q": "第 一 天， 经理 批评 了 作者。|dì yī tiān, jīnglǐ pīpíngle zuòzhě.",
    "a": false,
    "e": [
     3
    ],
    "x": "他 没有 生气: quản lý không giận."
   },
   {
    "k": "dien",
    "q": "我 以为 经理 会 ___ 我， 可是 他 没有 生气。|wǒ yǐwéi jīnglǐ huì ___ wǒ, kěshì tā méiyǒu shēngqì.",
    "o": [
     "批评",
     "表扬",
     "感谢"
    ],
    "e": [
     3
    ],
    "x": "批评: phê bình. 可是 cho biết điều ngược lại đã xảy ra."
   },
   {
    "k": "y",
    "q": "Đoạn văn chủ yếu kể về điều gì?",
    "o": [
     "Bài học từ công việc đầu tiên",
     "Cách mở nhà hàng",
     "Cách chọn quà cho bố mẹ"
    ],
    "e": [
     0,
     8
    ],
    "x": "Bài kể về công việc đầu tiên và thói quen ghi sổ học được từ đó."
   },
   {
    "k": "sl",
    "q": "Vì sao người viết vẫn giữ cuốn sổ?",
    "o": [
     "Nó gắn với kỷ niệm và bài học đáng nhớ",
     "Sổ rất đắt",
     "Vẫn làm phục vụ"
    ],
    "e": [
     4,
     8
    ],
    "x": "Cuốn sổ giúp người viết bớt sai và nhắc về công việc đầu tiên."
   }
  ]
 },
 {
  "id": "h4doc-07",
  "g": "hoc",
  "lv": 1,
  "t": "Kế hoạch ôn thi",
  "hz": "考试以前怎么复习",
  "chu": "Học tập",
  "lines": [
   "快要 考试 了， 怎么 复习 效果 最好？|kuàiyào kǎoshì le, zěnme fùxí xiàoguǒ zuìhǎo?|Sắp thi rồi, ôn thế nào thì hiệu quả nhất?",
   "首先， 要 做 一 个 计划， 把 所有 内容 分为 几 个 部分， 每天 只 复习 一 个 部分。|shǒuxiān, yào zuò yí ge jìhuà, bǎ suǒyǒu nèiróng fēnwéi jǐ ge bùfen, měitiān zhǐ fùxí yí ge bùfen.|Trước hết phải lập kế hoạch, chia toàn bộ nội dung thành mấy phần, mỗi ngày chỉ ôn một phần.",
   "其次， 不要 一直 看 书， 最好 自己 出 题 考 自己。|qícì, búyào yìzhí kàn shū, zuìhǎo zìjǐ chū tí kǎo zìjǐ.|Thứ hai, đừng chỉ đọc sách mãi, tốt nhất tự ra đề kiểm tra mình.",
   "答 错 的 地方 就是 你 应该 重点 复习 的 地方。|dá cuò de dìfang jiùshì nǐ yīnggāi zhòngdiǎn fùxí de dìfang.|Chỗ trả lời sai chính là chỗ bạn nên tập trung ôn.",
   "另外， 学习 四 十 分钟 以后， 应该 休息 十 分钟， 站 起来 走 一 走， 喝 一点儿 水。|lìngwài, xuéxí sìshí fēnzhōng yǐhòu, yīnggāi xiūxi shí fēnzhōng, zhàn qǐlai zǒu yi zǒu, hē yìdiǎnr shuǐ.|Ngoài ra, học bốn mươi phút thì nên nghỉ mười phút, đứng dậy đi lại, uống chút nước.",
   "有的 学生 考试 以前 整个 晚上 都 不 睡觉， 这样 做 其实 没有 好处。|yǒude xuésheng kǎoshì yǐqián zhěnggè wǎnshang dōu bú shuìjiào, zhèyàng zuò qíshí méiyǒu hǎochù.|Có học sinh thức trắng đêm trước khi thi, làm vậy thật ra không có lợi.",
   "睡 得 太 少， 第二 天 很 难 冷静 地 考虑 问题。|shuì de tài shǎo, dì'èr tiān hěn nán lěngjìng de kǎolǜ wèntí.|Ngủ quá ít thì hôm sau khó bình tĩnh suy nghĩ.",
   "最后， 要 相信 自己。 只要 认真 准备 了， 就 不用 太 紧张。|zuìhòu, yào xiāngxìn zìjǐ. zhǐyào rènzhēn zhǔnbèi le, jiù búyòng tài jǐnzhāng.|Cuối cùng, phải tin vào mình. Chỉ cần chuẩn bị nghiêm túc thì không phải quá căng thẳng."
  ],
  "qs": [
   {
    "k": "mc",
    "q": "Theo bài, nên tập trung ôn phần nào?",
    "o": [
     "Phần mình trả lời sai",
     "Phần dễ nhất",
     "Phần dài nhất"
    ],
    "e": [
     3
    ],
    "x": "答 错 的 地方 就是 你 应该 重点 复习 的 地方."
   },
   {
    "k": "mc",
    "q": "Học bao lâu thì nên nghỉ?",
    "o": [
     "Bốn mươi phút",
     "Mười phút",
     "Hai tiếng"
    ],
    "e": [
     4
    ],
    "x": "学习 四 十 分钟 以后， 应该 休息 十 分钟."
   },
   {
    "k": "ds",
    "q": "考试 以前 不 睡觉， 成绩 会 更 好。|kǎoshì yǐqián bú shuìjiào, chéngjì huì gèng hǎo.",
    "a": false,
    "e": [
     5,
     6
    ],
    "x": "这样 做 其实 没有 好处: thức trắng đêm không có lợi."
   },
   {
    "k": "dien",
    "q": "首先， 要 做 一 个 ___。|shǒuxiān, yào zuò yí ge ___.",
    "o": [
     "计划",
     "广告",
     "游戏"
    ],
    "e": [
     1
    ],
    "x": "做 计划: lập kế hoạch."
   },
   {
    "k": "y",
    "q": "Đoạn văn chủ yếu nói về điều gì?",
    "o": [
     "Cách ôn thi hiệu quả",
     "Cách ra đề thi",
     "Vì sao thi cử khó"
    ],
    "e": [
     0
    ],
    "x": "Câu đầu nêu câu hỏi 怎么 复习 效果 最好, các câu sau trả lời."
   },
   {
    "k": "sl",
    "q": "Người viết có lẽ đồng ý với ý nào?",
    "o": [
     "Học đều mỗi ngày tốt hơn học dồn",
     "Học càng khuya càng tốt",
     "Chỉ cần đọc sách nhiều lần"
    ],
    "e": [
     1,
     2,
     5
    ],
    "x": "Bài khuyên chia nội dung ra từng ngày, tự kiểm tra và không thức đêm."
   }
  ]
 },
 {
  "id": "h4doc-08",
  "g": "hoc",
  "lv": 2,
  "t": "Bức thư cảm ơn",
  "hz": "给老师的一封信",
  "chu": "Học tập",
  "lines": [
   "李 老师， 您 好！ 我 是 您 十 年 前 的 学生 小文， 不 知道 您 还 记 不 记得 我。|Lǐ lǎoshī, nín hǎo! wǒ shì nín shí nián qián de xuésheng Xiǎo Wén, bù zhīdào nín hái jì bu jìde wǒ.|Thưa cô Lý! Em là Tiểu Văn, học trò của cô mười năm trước, không biết cô còn nhớ em không.",
   "上 中学 的 时候， 我 的 性格 很 害羞， 上课 从来 不 敢 回答 问题。|shàng zhōngxué de shíhou, wǒ de xìnggé hěn hàixiū, shàngkè cónglái bù gǎn huídá wèntí.|Hồi trung học em rất nhút nhát, trong giờ không bao giờ dám trả lời câu hỏi.",
   "有 一 次 您 让 我 读 自己 写 的 文章， 我 紧张 得 声音 都 变 了。|yǒu yí cì nín ràng wǒ dú zìjǐ xiě de wénzhāng, wǒ jǐnzhāng de shēngyīn dōu biàn le.|Có lần cô bảo em đọc bài văn em viết, em run đến lạc cả giọng.",
   "读 完 以后， 您 第 一 个 站 起来 表扬 我， 还 说 我 的 文章 很 感人。|dú wán yǐhòu, nín dì yī ge zhàn qǐlai biǎoyáng wǒ, hái shuō wǒ de wénzhāng hěn gǎnrén.|Đọc xong, cô là người đầu tiên đứng lên khen em, còn nói bài của em rất cảm động.",
   "就是 那 句 表扬， 让 我 有 了 信心。|jiùshì nà jù biǎoyáng, ràng wǒ yǒule xìnxīn.|Chính lời khen ấy đã cho em sự tự tin.",
   "从 那 天 起， 我 每天 都 坚持 写 日记， 也 开始 举 手 说 出 自己 的 看法。|cóng nà tiān qǐ, wǒ měitiān dōu jiānchí xiě rìjì, yě kāishǐ jǔ shǒu shuō chū zìjǐ de kànfǎ.|Từ hôm đó, ngày nào em cũng kiên trì viết nhật ký, cũng bắt đầu giơ tay nêu ý kiến của mình.",
   "现在， 我 在 一 家 杂志 工作， 上 个 月 我 的 第 一 本 小说 也 跟 读者 见面 了。|xiànzài, wǒ zài yì jiā zázhì gōngzuò, shàng ge yuè wǒ de dì yī běn xiǎoshuō yě gēn dúzhě jiànmiàn le.|Bây giờ em làm ở một tòa tạp chí, tháng trước cuốn tiểu thuyết đầu tay của em cũng đã ra mắt độc giả.",
   "我 把 它 寄 给 您， 感谢 您 当时 的 鼓励。 祝 您 身体 健康！|wǒ bǎ tā jì gěi nín, gǎnxiè nín dāngshí de gǔlì. zhù nín shēntǐ jiànkāng!|Em gửi cuốn sách tặng cô, cảm ơn lời động viên của cô ngày ấy. Chúc cô mạnh khỏe!"
  ],
  "qs": [
   {
    "k": "mc",
    "q": "Hồi trung học Tiểu Văn là người thế nào?",
    "o": [
     "Nhút nhát",
     "Tự tin",
     "Hay cãi lời"
    ],
    "e": [
     1
    ],
    "x": "我 的 性格 很 害羞."
   },
   {
    "k": "mc",
    "q": "Điều gì khiến Tiểu Văn tự tin hơn?",
    "o": [
     "Lời khen của cô giáo",
     "Điểm thi cao",
     "Được giải thưởng"
    ],
    "e": [
     3,
     4
    ],
    "x": "就是 那 句 表扬， 让 我 有 了 信心."
   },
   {
    "k": "ds",
    "q": "小文 现在 是 一 名 中学 老师。|Xiǎo Wén xiànzài shì yì míng zhōngxué lǎoshī.",
    "a": false,
    "e": [
     6
    ],
    "x": "我 在 一 家 杂志 工作: Tiểu Văn làm ở tạp chí."
   },
   {
    "k": "dien",
    "q": "感谢 您 当时 的 ___。|gǎnxiè nín dāngshí de ___.",
    "o": [
     "鼓励",
     "批评",
     "误会"
    ],
    "e": [
     7
    ],
    "x": "鼓励: lời động viên. Cô giáo đã khen và cổ vũ Tiểu Văn."
   },
   {
    "k": "y",
    "q": "Tiểu Văn viết thư để làm gì?",
    "o": [
     "Cảm ơn cô giáo cũ",
     "Xin việc",
     "Mời cô đi ăn"
    ],
    "e": [
     7
    ],
    "x": "感谢 您 当时 的 鼓励."
   },
   {
    "k": "sl",
    "q": "Việc Tiểu Văn trở thành người viết văn có liên quan đến điều gì?",
    "o": [
     "Lời động viên của cô năm xưa",
     "Công việc của bố mẹ",
     "Một cuộc thi"
    ],
    "e": [
     4,
     5,
     6
    ],
    "x": "Nhờ lời khen, Tiểu Văn kiên trì viết mỗi ngày rồi ra sách."
   }
  ]
 },
 {
  "id": "h4doc-09",
  "g": "hoc",
  "lv": 3,
  "t": "Tờ giấy trên sàn",
  "hz": "地上的一张纸",
  "chu": "Công việc",
  "lines": [
   "一 家 公司 要 招聘 一 名 管理 人员， 有 十 个 人 参加 了 面试。|yì jiā gōngsī yào zhāopìn yì míng guǎnlǐ rényuán, yǒu shí ge rén cānjiāle miànshì.|Một công ty tuyển một người quản lý, có mười người đến phỏng vấn.",
   "他们 都 很 优秀， 有的 是 硕士， 有的 工作 经验 非常 丰富。|tāmen dōu hěn yōuxiù, yǒude shì shuòshì, yǒude gōngzuò jīngyàn fēicháng fēngfù.|Họ đều xuất sắc, người thì là thạc sĩ, người thì rất giàu kinh nghiệm làm việc.",
   "面试 的 房间 门口 有 一 张 纸， 大家 走 过 的 时候 都 看见 了， 但是 没有 人 管。|miànshì de fángjiān ménkǒu yǒu yì zhāng zhǐ, dàjiā zǒu guò de shíhou dōu kànjiàn le, dànshì méiyǒu rén guǎn.|Trước cửa phòng phỏng vấn có một tờ giấy, ai đi qua cũng nhìn thấy nhưng không ai để ý.",
   "最后 进来 的 是 一 个 刚 毕业 的 小伙子。|zuìhòu jìnlai de shì yí ge gāng bìyè de xiǎohuǒzi.|Người vào cuối cùng là một chàng trai mới tốt nghiệp.",
   "他 看到 以后， 把 纸 捡 起来， 发现 上面 写 着： 欢迎 你 加入 我们 公司。|tā kàndào yǐhòu, bǎ zhǐ jiǎn qǐlai, fāxiàn shàngmiàn xiězhe: huānyíng nǐ jiārù wǒmen gōngsī.|Anh thấy vậy, nhặt tờ giấy lên, phát hiện trên đó viết: chào mừng bạn gia nhập công ty chúng tôi.",
   "原来， 这 张 纸 是 经理 故意 放 在 那儿 的。|yuánlái, zhè zhāng zhǐ shì jīnglǐ gùyì fàng zài nàr de.|Hóa ra tờ giấy đó do giám đốc cố ý đặt ở đó.",
   "经理 解释 说： 能力 和 经验 都 可以 慢 慢 积累， 但是 一 个 人 的 态度 往往 从 小 事 中 表现 出来。|jīnglǐ jiěshì shuō: nénglì hé jīngyàn dōu kěyǐ mànmàn jīlěi, dànshì yí ge rén de tàidù wǎngwǎng cóng xiǎo shì zhōng biǎoxiàn chūlai.|Giám đốc giải thích: năng lực và kinh nghiệm đều có thể tích lũy dần, nhưng thái độ của một người thường thể hiện qua việc nhỏ.",
   "看见 问题 就 去 解决， 这 正 是 我们 需要 的 人。|kànjiàn wèntí jiù qù jiějué, zhè zhèng shì wǒmen xūyào de rén.|Thấy vấn đề là đi giải quyết, đó chính là người chúng tôi cần."
  ],
  "qs": [
   {
    "k": "mc",
    "q": "Tờ giấy do ai đặt ở cửa?",
    "o": [
     "Giám đốc",
     "Chàng trai",
     "Một người ứng tuyển"
    ],
    "e": [
     5
    ],
    "x": "这 张 纸 是 经理 故意 放 在 那儿 的."
   },
   {
    "k": "mc",
    "q": "Chàng trai khác những người kia ở điểm nào?",
    "o": [
     "Nhặt tờ giấy lên",
     "Có bằng thạc sĩ",
     "Nhiều kinh nghiệm"
    ],
    "e": [
     2,
     4
    ],
    "x": "没有 人 管, chỉ có chàng trai nhặt tờ giấy lên."
   },
   {
    "k": "ds",
    "q": "小伙子 的 工作 经验 最 丰富。|xiǎohuǒzi de gōngzuò jīngyàn zuì fēngfù.",
    "a": false,
    "e": [
     3
    ],
    "x": "他 是 一 个 刚 毕业 的 小伙子: anh mới tốt nghiệp."
   },
   {
    "k": "dien",
    "q": "这 张 纸 是 经理 ___ 放 在 那儿 的。|zhè zhāng zhǐ shì jīnglǐ ___ fàng zài nàr de.",
    "o": [
     "故意",
     "顺便",
     "偶尔"
    ],
    "e": [
     5
    ],
    "x": "故意: cố ý. Đây là cách giám đốc thử người."
   },
   {
    "k": "y",
    "q": "Câu chuyện muốn nói điều gì?",
    "o": [
     "Việc nhỏ cho thấy thái độ của một người",
     "Bằng cấp quan trọng nhất",
     "Đến muộn thì được chọn"
    ],
    "e": [
     6
    ],
    "x": "一 个 人 的 态度: thái độ của một người, thường thể hiện qua việc nhỏ (小 事)."
   },
   {
    "k": "sl",
    "q": "Kết quả buổi phỏng vấn có lẽ là gì?",
    "o": [
     "Chàng trai được nhận",
     "Không ai được nhận",
     "Người có bằng thạc sĩ được nhận"
    ],
    "e": [
     4,
     7
    ],
    "x": "Tờ giấy viết 欢迎 你 加入 我们 公司, và giám đốc nói đây là người họ cần."
   }
  ]
 },
 {
  "id": "h4doc-10",
  "g": "hoc",
  "lv": 2,
  "t": "Học tiếng Hán cùng con",
  "hz": "妈妈也学汉语",
  "chu": "Học tập",
  "lines": [
   "我 女儿 今年 八 岁， 在 学校 学习 汉语。|wǒ nǚ'ér jīnnián bā suì, zài xuéxiào xuéxí Hànyǔ.|Con gái tôi năm nay tám tuổi, học tiếng Hán ở trường.",
   "有 一 天， 她 问 我 一 个 字 怎么 读， 我 只好 说 不 知道。|yǒu yì tiān, tā wèn wǒ yí ge zì zěnme dú, wǒ zhǐhǎo shuō bù zhīdào.|Một hôm, con hỏi tôi một chữ đọc thế nào, tôi đành nói không biết.",
   "她 失望 地 说： 别的 同学 都 有 父母 帮忙。|tā shīwàng de shuō: biéde tóngxué dōu yǒu fùmǔ bāngmáng.|Con thất vọng nói: các bạn khác đều có bố mẹ giúp.",
   "我 听 了 很 难过， 于是 决定 跟 她 一起 学。|wǒ tīngle hěn nánguò, yúshì juédìng gēn tā yìqǐ xué.|Nghe vậy tôi rất buồn, bèn quyết định học cùng con.",
   "每天 吃 完 晚饭， 我们 互相 提 问， 谁 答 错 了 谁 就 去 洗 碗。|měitiān chī wán wǎnfàn, wǒmen hùxiāng tí wèn, shéi dá cuòle shéi jiù qù xǐ wǎn.|Ngày nào ăn tối xong hai mẹ con cũng đố nhau, ai trả lời sai thì đi rửa bát.",
   "刚 开始 总是 我 洗 碗， 因为 她 记得 比 我 快 得 多。|gāng kāishǐ zǒngshì wǒ xǐ wǎn, yīnwèi tā jìde bǐ wǒ kuài de duō.|Lúc đầu toàn là tôi rửa bát, vì con nhớ nhanh hơn tôi nhiều.",
   "一 年 以后， 我 已经 能 看 懂 简单 的 中文 小说 和 新闻 了。|yì nián yǐhòu, wǒ yǐjīng néng kàn dǒng jiǎndān de Zhōngwén xiǎoshuō hé xīnwén le.|Một năm sau, tôi đã đọc hiểu được tiểu thuyết và tin tức tiếng Trung đơn giản.",
   "更 重要 的 是， 女儿 现在 什么 事 都 愿意 跟 我 说。|gèng zhòngyào de shì, nǚ'ér xiànzài shénme shì dōu yuànyì gēn wǒ shuō.|Quan trọng hơn là bây giờ chuyện gì con cũng muốn kể với tôi.",
   "学习 一 门 外语， 竟然 让 我们 成为 了 最好 的 朋友。|xuéxí yì mén wàiyǔ, jìngrán ràng wǒmen chéngwéile zuìhǎo de péngyou.|Học một ngoại ngữ, không ngờ lại khiến hai mẹ con thành bạn thân nhất."
  ],
  "qs": [
   {
    "k": "mc",
    "q": "Vì sao người mẹ quyết định học tiếng Hán?",
    "o": [
     "Muốn giúp và học cùng con",
     "Công ty yêu cầu",
     "Muốn đi du lịch"
    ],
    "e": [
     2,
     3
    ],
    "x": "Con thất vọng vì mẹ không giúp được, nên mẹ 决定 跟 她 一起 学."
   },
   {
    "k": "mc",
    "q": "Ai trả lời sai thì phải làm gì?",
    "o": [
     "Rửa bát",
     "Nấu cơm",
     "Viết lại chữ"
    ],
    "e": [
     4
    ],
    "x": "谁 答 错 了 谁 就 去 洗 碗."
   },
   {
    "k": "ds",
    "q": "刚 开始， 妈妈 答 错 的 比较 多。|gāng kāishǐ, māma dá cuò de bǐjiào duō.",
    "a": true,
    "e": [
     5
    ],
    "x": "刚 开始 总是 我 洗 碗: lúc đầu toàn mẹ rửa bát, tức là mẹ sai nhiều hơn."
   },
   {
    "k": "dien",
    "q": "每天 吃 完 晚饭， 我们 ___ 提 问。|měitiān chī wán wǎnfàn, wǒmen ___ tí wèn.",
    "o": [
     "互相",
     "从来",
     "究竟"
    ],
    "e": [
     4
    ],
    "x": "互相 提 问: đố lẫn nhau."
   },
   {
    "k": "y",
    "q": "Bài viết chủ yếu nói về điều gì?",
    "o": [
     "Học cùng con giúp hai mẹ con gần nhau hơn",
     "Tiếng Hán rất khó",
     "Cách chia việc nhà"
    ],
    "e": [
     7,
     8
    ],
    "x": "Câu cuối: học ngoại ngữ khiến hai mẹ con thành bạn thân."
   },
   {
    "k": "sl",
    "q": "Điều gì khiến người mẹ vui nhất?",
    "o": [
     "Con gái chịu tâm sự với mình",
     "Đọc được tiểu thuyết",
     "Không phải rửa bát"
    ],
    "e": [
     7
    ],
    "x": "更 重要 的 是: điều quan trọng hơn là con chuyện gì cũng kể."
   }
  ]
 },
 {
  "id": "h4doc-11",
  "g": "xa",
  "lv": 2,
  "t": "Đồ ăn mang về và rác",
  "hz": "外卖和垃圾",
  "chu": "Môi trường",
  "lines": [
   "现在， 点 外卖 已经 成为 很 多 人 的 习惯。|xiànzài, diǎn wàimài yǐjīng chéngwéi hěn duō rén de xíguàn.|Bây giờ, gọi đồ ăn mang về đã thành thói quen của nhiều người.",
   "打开 手机， 半 个 小时 以后， 热 的 饭 菜 就 送 到 了 门口， 非常 方便。|dǎkāi shǒujī, bàn ge xiǎoshí yǐhòu, rè de fàn cài jiù sòng dàole ménkǒu, fēicháng fāngbiàn.|Mở điện thoại, nửa tiếng sau cơm nóng đã được giao đến cửa, rất tiện.",
   "但是， 方便 的 后面 也 有 问题。|dànshì, fāngbiàn de hòumiàn yě yǒu wèntí.|Nhưng đằng sau sự tiện lợi cũng có vấn đề.",
   "一 份 午餐 往往 要 用 两 三 个 塑料 盒子， 再 加上 塑料 袋子 和 筷子。|yí fèn wǔcān wǎngwǎng yào yòng liǎng sān ge sùliào hézi, zài jiāshàng sùliào dàizi hé kuàizi.|Một suất cơm trưa thường dùng hai ba hộp nhựa, cộng thêm túi nhựa và đũa.",
   "吃 完 以后， 这些 东西 马上 就 变成 了 垃圾。|chī wán yǐhòu, zhèxiē dōngxi mǎshàng jiù biànchéngle lājī.|Ăn xong, những thứ này lập tức thành rác.",
   "塑料 扔 掉 以后 很 多 年 都 不 会 坏， 会 污染 森林 和 海洋。|sùliào rēng diào yǐhòu hěn duō nián dōu bú huì huài, huì wūrǎn sēnlín hé hǎiyáng.|Nhựa vứt đi rồi nhiều năm vẫn không hỏng, sẽ làm ô nhiễm rừng và biển.",
   "因此， 一些 餐厅 开始 使用 纸 盒子， 不 需要 筷子 的 顾客 还 可以 少 付 一 块 钱。|yīncǐ, yìxiē cāntīng kāishǐ shǐyòng zhǐ hézi, bù xūyào kuàizi de gùkè hái kěyǐ shǎo fù yí kuài qián.|Vì vậy một số nhà hàng bắt đầu dùng hộp giấy, khách không cần đũa còn được bớt một tệ.",
   "我们 自己 也 可以 做 一些 小 事， 例如 带 自己 的 盒子 去 买 饭。|wǒmen zìjǐ yě kěyǐ zuò yìxiē xiǎo shì, lìrú dài zìjǐ de hézi qù mǎi fàn.|Bản thân chúng ta cũng có thể làm vài việc nhỏ, ví dụ mang hộp của mình đi mua cơm.",
   "保护 环境， 就 从 今天 的 午餐 开始 吧。|bǎohù huánjìng, jiù cóng jīntiān de wǔcān kāishǐ ba.|Bảo vệ môi trường, hãy bắt đầu từ bữa trưa hôm nay."
  ],
  "qs": [
   {
    "k": "mc",
    "q": "Vì sao nhiều người gọi đồ mang về?",
    "o": [
     "Tiện lợi",
     "Rẻ hơn tự nấu",
     "Tốt cho sức khỏe"
    ],
    "e": [
     1
    ],
    "x": "半 个 小时 以后 就 送 到 了 门口， 非常 方便."
   },
   {
    "k": "mc",
    "q": "Khách không lấy đũa thì được gì?",
    "o": [
     "Bớt một tệ",
     "Tặng nước uống",
     "Giao nhanh hơn"
    ],
    "e": [
     6
    ],
    "x": "不 需要 筷子 的 顾客 还 可以 少 付 一 块 钱."
   },
   {
    "k": "ds",
    "q": "塑料 不 会 污染 环境。|sùliào bú huì wūrǎn huánjìng.",
    "a": false,
    "e": [
     5
    ],
    "x": "塑料 会 污染 森林 和 海洋: nhựa gây ô nhiễm, vì rất khó phân hủy."
   },
   {
    "k": "dien",
    "q": "塑料 会 ___ 森林 和 海洋。|sùliào huì ___ sēnlín hé hǎiyáng.",
    "o": [
     "污染",
     "保护",
     "参观"
    ],
    "e": [
     5
    ],
    "x": "污染: làm ô nhiễm."
   },
   {
    "k": "y",
    "q": "Đoạn văn chủ yếu bàn về vấn đề gì?",
    "o": [
     "Rác nhựa từ đồ ăn mang về",
     "Món ăn ngon",
     "Giá cơm trưa"
    ],
    "e": [
     2,
     4,
     5
    ],
    "x": "Bài nói rác do đồ mang về gây ra và cách giảm bớt."
   },
   {
    "k": "sl",
    "q": "Người viết mong người đọc làm gì?",
    "o": [
     "Dùng ít đồ nhựa hơn",
     "Không bao giờ ăn ngoài",
     "Gọi đồ mang về nhiều hơn"
    ],
    "e": [
     7,
     8
    ],
    "x": "Bài gợi ý mang hộp của mình và bảo vệ môi trường từ bữa trưa."
   }
  ]
 },
 {
  "id": "h4doc-12",
  "g": "xa",
  "lv": 2,
  "t": "Quần áo cũ đi đâu",
  "hz": "旧衣服去哪儿了",
  "chu": "Xã hội",
  "lines": [
   "换 季 的 时候， 很 多 人 都 会 整理 衣服。|huàn jì de shíhou, hěn duō rén dōu huì zhěnglǐ yīfu.|Lúc giao mùa, nhiều người sắp xếp lại quần áo.",
   "有些 衣服 还 很 新， 只是 不 流行 了， 扔 掉 太 可惜。|yǒuxiē yīfu hái hěn xīn, zhǐshì bù liúxíng le, rēng diào tài kěxī.|Có những bộ còn rất mới, chỉ là hết mốt, vứt đi thì quá tiếc.",
   "我们 小区 门口 有 一 个 绿色 的 大 箱子， 专门 用来 收 旧 衣服。|wǒmen xiǎoqū ménkǒu yǒu yí ge lǜsè de dà xiāngzi, zhuānmén yònglái shōu jiù yīfu.|Cổng khu nhà tôi có một chiếc thùng lớn màu xanh lá, chuyên để thu quần áo cũ.",
   "每 个 月 都 有 人 来 把 箱子 里 的 衣服 取 走， 洗 干净 以后 再 检查 一 遍。|měi ge yuè dōu yǒu rén lái bǎ xiāngzi li de yīfu qǔ zǒu, xǐ gānjìng yǐhòu zài jiǎnchá yí biàn.|Tháng nào cũng có người đến lấy quần áo trong thùng đi, giặt sạch rồi kiểm tra lại.",
   "质量 好 的 衣服， 会 送 给 有 困难 的 家庭。|zhìliàng hǎo de yīfu, huì sòng gěi yǒu kùnnan de jiātíng.|Quần áo còn tốt sẽ được tặng cho các gia đình khó khăn.",
   "不 能 再 穿 的 衣服 也 有用， 工厂 可以 用 它们 做 袋子。|bù néng zài chuān de yīfu yě yǒuyòng, gōngchǎng kěyǐ yòng tāmen zuò dàizi.|Quần áo không mặc được nữa cũng có ích, nhà máy có thể làm chúng thành túi.",
   "去年 一 年， 仅仅 我们 一 个 小区 就 收 了 两 千 多 公斤 旧 衣服。|qùnián yì nián, jǐnjǐn wǒmen yí ge xiǎoqū jiù shōule liǎng qiān duō gōngjīn jiù yīfu.|Riêng năm ngoái, chỉ một khu nhà chúng tôi đã thu được hơn hai nghìn cân quần áo cũ.",
   "从 那 以后， 我 买 衣服 以前 也 会 多 想 一 想： 我 真的 需要 它 吗？|cóng nà yǐhòu, wǒ mǎi yīfu yǐqián yě huì duō xiǎng yi xiǎng: wǒ zhēnde xūyào tā ma?|Từ đó, trước khi mua quần áo tôi cũng nghĩ kỹ hơn: mình có thật sự cần nó không?"
  ],
  "qs": [
   {
    "k": "mc",
    "q": "Chiếc thùng màu xanh dùng để làm gì?",
    "o": [
     "Thu quần áo cũ",
     "Đựng rác",
     "Nhận bưu phẩm"
    ],
    "e": [
     2
    ],
    "x": "专门 用来 收 旧 衣服."
   },
   {
    "k": "mc",
    "q": "Quần áo không mặc được nữa thì làm gì?",
    "o": [
     "Làm thành túi",
     "Đốt đi",
     "Bán lại"
    ],
    "e": [
     5
    ],
    "x": "工厂 可以 用 它们 做 袋子."
   },
   {
    "k": "ds",
    "q": "质量 好 的 旧 衣服 会 送 给 有 困难 的 家庭。|zhìliàng hǎo de jiù yīfu huì sòng gěi yǒu kùnnan de jiātíng.",
    "a": true,
    "e": [
     4
    ],
    "x": "Câu 5 nói đúng như vậy."
   },
   {
    "k": "dien",
    "q": "只是 不 流行 了， 扔 掉 太 ___。|zhǐshì bù liúxíng le, rēng diào tài ___.",
    "o": [
     "可惜",
     "热闹",
     "骄傲"
    ],
    "e": [
     1
    ],
    "x": "太 可惜: thật đáng tiếc."
   },
   {
    "k": "y",
    "q": "Đoạn văn chủ yếu nói về điều gì?",
    "o": [
     "Quần áo cũ vẫn dùng lại được",
     "Mốt quần áo năm nay",
     "Cách giặt quần áo"
    ],
    "e": [
     2,
     4,
     5
    ],
    "x": "Bài kể quần áo cũ được thu, tặng lại hoặc làm thành đồ khác."
   },
   {
    "k": "sl",
    "q": "Người viết thay đổi điều gì sau đó?",
    "o": [
     "Cân nhắc kỹ hơn trước khi mua",
     "Mua nhiều quần áo hơn",
     "Không cho quần áo cũ nữa"
    ],
    "e": [
     7
    ],
    "x": "买 衣服 以前 也 会 多 想 一 想."
   }
  ]
 },
 {
  "id": "h4doc-13",
  "g": "xa",
  "lv": 3,
  "t": "Tin trên mạng có thật không",
  "hz": "网上的消息是真的吗",
  "chu": "Công nghệ",
  "lines": [
   "互联网 让 我们 很 快 就 能 知道 世界 各地 发生 的 事情。|hùliánwǎng ràng wǒmen hěn kuài jiù néng zhīdào shìjiè gèdì fāshēng de shìqing.|Internet giúp ta nhanh chóng biết chuyện xảy ra khắp nơi trên thế giới.",
   "可是， 网上 的 消息 不 一定 都 是 真的。|kěshì, wǎngshang de xiāoxi bù yídìng dōu shì zhēnde.|Nhưng tin trên mạng chưa chắc đều là thật.",
   "上 个 星期， 我 母亲 收到 一 条 短信， 说 只 吃 水果 可以 减轻 体重。|shàng ge xīngqī, wǒ mǔqīn shōudào yì tiáo duǎnxìn, shuō zhǐ chī shuǐguǒ kěyǐ jiǎnqīng tǐzhòng.|Tuần trước, mẹ tôi nhận được tin nhắn nói chỉ ăn trái cây thì giảm được cân.",
   "她 相信 了， 三 天 只 吃 水果， 结果 肚子 很 难受。|tā xiāngxìn le, sān tiān zhǐ chī shuǐguǒ, jiéguǒ dùzi hěn nánshòu.|Bà tin, ba ngày liền chỉ ăn trái cây, kết quả bụng rất khó chịu.",
   "大夫 告诉 她， 这 种 说法 完全 没有 科学 根据。|dàifu gàosu tā, zhè zhǒng shuōfǎ wánquán méiyǒu kēxué gēnjù.|Bác sĩ nói với bà rằng cách nói này hoàn toàn không có cơ sở khoa học.",
   "后来 我 教 母亲 三 个 办法： 第 一， 看 看 消息 是 谁 写 的。 第二， 再 查 一 查 别的 地方 有 没有 同样 的 内容。|hòulái wǒ jiāo mǔqīn sān ge bànfǎ: dì yī, kàn kan xiāoxi shì shéi xiě de. dì'èr, zài chá yi chá biéde dìfang yǒu méiyǒu tóngyàng de nèiróng.|Sau đó tôi dạy mẹ ba cách: một là xem tin do ai viết. Hai là tra xem nơi khác có nội dung giống vậy không.",
   "第 三， 跟 身体 和 钱 有关 的 事， 一定 要 先 问 专门 的 人。|dì sān, gēn shēntǐ hé qián yǒuguān de shì, yídìng yào xiān wèn zhuānmén de rén.|Ba là chuyện liên quan đến sức khỏe và tiền bạc nhất định phải hỏi người có chuyên môn trước.",
   "现在 母亲 看到 奇怪 的 消息， 不 会 马上 转发 给 亲戚 朋友 了。|xiànzài mǔqīn kàndào qíguài de xiāoxi, bú huì mǎshàng zhuǎnfā gěi qīnqi péngyou le.|Bây giờ, thấy tin lạ mẹ tôi không gửi ngay cho họ hàng bạn bè nữa.",
   "她 常 说： 看见 的 不 一定 是 真的， 要 多 问 几 个 为什么。|tā cháng shuō: kànjiàn de bù yídìng shì zhēnde, yào duō wèn jǐ ge wèishénme.|Bà hay nói: thấy chưa chắc đã là thật, phải hỏi thêm mấy lần vì sao."
  ],
  "qs": [
   {
    "k": "mc",
    "q": "Vì sao mẹ của người viết bị khó chịu ở bụng?",
    "o": [
     "Tin tin nhắn, chỉ ăn trái cây",
     "Ăn đồ cay",
     "Uống nhầm thuốc"
    ],
    "e": [
     2,
     3
    ],
    "x": "她 相信 了， 三 天 只 吃 水果， 结果 肚子 很 难受."
   },
   {
    "k": "mc",
    "q": "Chuyện liên quan đến sức khỏe thì nên làm gì?",
    "o": [
     "Hỏi người có chuyên môn",
     "Hỏi hàng xóm",
     "Thử trước một lần"
    ],
    "e": [
     6
    ],
    "x": "一定 要 先 问 专门 的 人."
   },
   {
    "k": "ds",
    "q": "大夫 同意 短信 里 的 说法。|dàifu tóngyì duǎnxìn li de shuōfǎ.",
    "a": false,
    "e": [
     4
    ],
    "x": "大夫 nói cách đó 完全 没有 科学 根据."
   },
   {
    "k": "dien",
    "q": "母亲 看到 奇怪 的 消息， 不 会 ___ 转发 给 亲戚 朋友 了。|mǔqīn kàndào qíguài de xiāoxi, bú huì ___ zhuǎnfā gěi qīnqi péngyou le.",
    "o": [
     "马上",
     "终于",
     "从来"
    ],
    "e": [
     7
    ],
    "x": "马上: ngay lập tức. Bây giờ bà kiểm tra trước đã."
   },
   {
    "k": "y",
    "q": "Đoạn văn khuyên điều gì?",
    "o": [
     "Kiểm tra tin trên mạng trước khi tin",
     "Đừng dùng internet",
     "Đừng gửi tin nhắn"
    ],
    "e": [
     5,
     8
    ],
    "x": "Bài kể chuyện của mẹ và ba cách kiểm tra tin."
   },
   {
    "k": "sl",
    "q": "Bây giờ khi thấy tin lạ, mẹ sẽ làm gì?",
    "o": [
     "Kiểm tra trước rồi mới tính",
     "Gửi ngay cho bạn bè",
     "Làm theo luôn"
    ],
    "e": [
     7,
     8
    ],
    "x": "不 会 马上 转发, và bà luôn hỏi 为什么."
   }
  ]
 },
 {
  "id": "h4doc-14",
  "g": "xa",
  "lv": 2,
  "t": "Người lái xe buýt đêm",
  "hz": "夜晚的公共汽车",
  "chu": "Xã hội",
  "lines": [
   "王 师傅 是 一 名 公共 汽车 司机， 专门 开 夜 里 的 车。|Wáng shīfu shì yì míng gōnggòng qìchē sījī, zhuānmén kāi yè li de chē.|Bác Vương là tài xế xe buýt, chuyên lái chuyến đêm.",
   "每天 晚上 十 一 点， 别人 准备 睡觉 的 时候， 他 才 开始 工作。|měitiān wǎnshang shíyī diǎn, biéren zhǔnbèi shuìjiào de shíhou, tā cái kāishǐ gōngzuò.|Mười một giờ mỗi đêm, khi người khác chuẩn bị ngủ, bác mới bắt đầu làm việc.",
   "坐 这 趟 车 的， 大 部分 是 刚 下班 的 护士、 厨师 和 加班 的 年轻 人。|zuò zhè tàng chē de, dà bùfen shì gāng xiàbān de hùshi, chúshī hé jiābān de niánqīng rén.|Người đi chuyến này phần lớn là y tá, đầu bếp vừa tan ca và những người trẻ làm thêm.",
   "有的 人 一 上车 就 睡 着 了， 王 师傅 会 记住 他们 在 哪 一 站 下车， 到 站 以前 轻 轻 地 叫 醒 他们。|yǒude rén yí shàngchē jiù shuì zháo le, Wáng shīfu huì jìzhù tāmen zài nǎ yí zhàn xiàchē, dào zhàn yǐqián qīngqīng de jiào xǐng tāmen.|Có người vừa lên xe đã ngủ, bác Vương nhớ họ xuống bến nào, trước khi đến bến thì nhẹ nhàng gọi họ dậy.",
   "冬天， 他 还 在 车上 准备 了 一些 热 水。|dōngtiān, tā hái zài chēshang zhǔnbèile yìxiē rè shuǐ.|Mùa đông, bác còn chuẩn bị ít nước nóng trên xe.",
   "一 位 乘客 在 信 里 写 道： 每 次 看到 您 的 车， 我 就 觉得 快 到 家 了。|yí wèi chéngkè zài xìn li xiě dào: měi cì kàndào nín de chē, wǒ jiù juéde kuài dào jiā le.|Một hành khách viết trong thư: mỗi lần thấy xe của bác, cháu cảm thấy sắp về đến nhà rồi.",
   "王 师傅 把 这 封 信 放 在 家里， 偶尔 拿 出来 看 一 看。|Wáng shīfu bǎ zhè fēng xìn fàng zài jiālǐ, ǒu'ěr ná chūlai kàn yi kàn.|Bác Vương để bức thư ở nhà, thỉnh thoảng lấy ra xem.",
   "他 说： 我 的 工作 很 普通， 但是 有 人 需要 它， 这 就 够 了。|tā shuō: wǒ de gōngzuò hěn pǔtōng, dànshì yǒu rén xūyào tā, zhè jiù gòu le.|Bác nói: công việc của tôi rất bình thường, nhưng có người cần nó, vậy là đủ."
  ],
  "qs": [
   {
    "k": "mc",
    "q": "Bác Vương bắt đầu làm việc lúc mấy giờ?",
    "o": [
     "Mười một giờ đêm",
     "Sáu giờ sáng",
     "Bảy giờ tối"
    ],
    "e": [
     1
    ],
    "x": "每天 晚上 十 一 点， 他 才 开始 工作."
   },
   {
    "k": "mc",
    "q": "Khi hành khách ngủ quên, bác Vương làm gì?",
    "o": [
     "Gọi họ dậy trước khi đến bến",
     "Để họ ngủ đến bến cuối",
     "Bật nhạc to"
    ],
    "e": [
     3
    ],
    "x": "到 站 以前 轻 轻 地 叫 醒 他们."
   },
   {
    "k": "ds",
    "q": "坐 这 趟 车 的 大 部分 是 学生。|zuò zhè tàng chē de dà bùfen shì xuésheng.",
    "a": false,
    "e": [
     2
    ],
    "x": "Phần lớn là 护士、 厨师 和 加班 的 年轻 人."
   },
   {
    "k": "dien",
    "q": "王 师傅 把 这 封 信 放 在 家里， ___ 拿 出来 看 一 看。|Wáng shīfu bǎ zhè fēng xìn fàng zài jiālǐ, ___ ná chūlai kàn yi kàn.",
    "o": [
     "偶尔",
     "至少",
     "到底"
    ],
    "e": [
     6
    ],
    "x": "偶尔: thỉnh thoảng."
   },
   {
    "k": "y",
    "q": "Đoạn văn chủ yếu giới thiệu điều gì?",
    "o": [
     "Một tài xế tận tâm với hành khách",
     "Lịch chạy xe buýt đêm",
     "Cuộc sống của y tá"
    ],
    "e": [
     0,
     3,
     7
    ],
    "x": "Bài kể những việc nhỏ bác Vương làm cho hành khách."
   },
   {
    "k": "sl",
    "q": "Bác Vương nghĩ thế nào về công việc của mình?",
    "o": [
     "Bình thường nhưng có ý nghĩa",
     "Quá vất vả, muốn đổi việc",
     "Lương quá thấp"
    ],
    "e": [
     7
    ],
    "x": "有 人 需要 它， 这 就 够 了."
   }
  ]
 },
 {
  "id": "h4doc-15",
  "g": "xa",
  "lv": 2,
  "t": "Dòng sông trở lại",
  "hz": "江水又干净了",
  "chu": "Môi trường",
  "lines": [
   "我 的 家乡 在 长 江 边 上， 村 里 的 人 从小 就 会 游泳。|wǒ de jiāxiāng zài Cháng Jiāng biān shang, cūn li de rén cóngxiǎo jiù huì yóuyǒng.|Quê tôi ở bên bờ sông Trường Giang, người trong làng từ nhỏ đã biết bơi.",
   "二 十 年 前， 附近 出现 了 几 家 工厂， 江 水 慢 慢 变 了 颜色， 鱼 也 越 来 越 少。|èrshí nián qián, fùjìn chūxiànle jǐ jiā gōngchǎng, jiāng shuǐ mànmàn biànle yánsè, yú yě yuè lái yuè shǎo.|Hai mươi năm trước, gần đó mọc lên mấy nhà máy, nước sông dần đổi màu, cá cũng ngày càng ít.",
   "老人 们 说， 那 段 时间 连 鸟 都 不 愿意 来。|lǎorénmen shuō, nà duàn shíjiān lián niǎo dōu bú yuànyì lái.|Các cụ kể, thời gian đó đến chim cũng không muốn về.",
   "后来， 国家 规定， 工厂 不 能 把 脏 水 直接 排 进 江 里， 否则 就 要 关 门。|hòulái, guójiā guīdìng, gōngchǎng bù néng bǎ zāng shuǐ zhíjiē pái jìn jiāng li, fǒuzé jiù yào guān mén.|Sau đó nhà nước quy định nhà máy không được xả nước bẩn thẳng xuống sông, nếu không phải đóng cửa.",
   "村 里 的 年轻 人 也 一起 参加， 每 个 星期 去 江 边 捡 垃圾。|cūn li de niánqīng rén yě yìqǐ cānjiā, měi ge xīngqī qù jiāng biān jiǎn lājī.|Thanh niên trong làng cũng cùng tham gia, tuần nào cũng ra bờ sông nhặt rác.",
   "经过 十 年 的 努力， 江 水 终于 变 干净 了， 各种 鸟 又 飞 回来 了。|jīngguò shí nián de nǔlì, jiāng shuǐ zhōngyú biàn gānjìng le, gèzhǒng niǎo yòu fēi huílai le.|Sau mười năm nỗ lực, nước sông cuối cùng đã sạch, đủ loại chim lại bay về.",
   "今年 夏天， 我 带 着 孩子 回 老家， 他 第 一 次 在 江 边 看到 了 那么 多 鱼。|jīnnián xiàtiān, wǒ dàizhe háizi huí lǎojiā, tā dì yī cì zài jiāng biān kàndàole nàme duō yú.|Mùa hè năm nay tôi đưa con về quê, lần đầu tiên cháu thấy nhiều cá đến thế bên sông.",
   "污染 环境 很 容易， 让 它 变 好 却 需要 很 长 时间。|wūrǎn huánjìng hěn róngyì, ràng tā biàn hǎo què xūyào hěn cháng shíjiān.|Làm ô nhiễm môi trường thì dễ, nhưng để nó tốt trở lại cần thời gian rất dài."
  ],
  "qs": [
   {
    "k": "mc",
    "q": "Vì sao hai mươi năm trước cá ít đi?",
    "o": [
     "Nhà máy làm nước sông ô nhiễm",
     "Trời quá lạnh",
     "Người dân bắt quá nhiều"
    ],
    "e": [
     1
    ],
    "x": "附近 出现 了 几 家 工厂， 江 水 慢 慢 变 了 颜色."
   },
   {
    "k": "mc",
    "q": "Thanh niên trong làng mỗi tuần làm gì?",
    "o": [
     "Ra bờ sông nhặt rác",
     "Trồng cây",
     "Dạy bơi"
    ],
    "e": [
     4
    ],
    "x": "每 个 星期 去 江 边 捡 垃圾."
   },
   {
    "k": "ds",
    "q": "江 水 只 用 了 一 年 就 变 干净 了。|jiāng shuǐ zhǐ yòngle yì nián jiù biàn gānjìng le.",
    "a": false,
    "e": [
     5
    ],
    "x": "经过 十 年 的 努力: phải mất mười năm."
   },
   {
    "k": "dien",
    "q": "工厂 不 能 把 脏 水 直接 排 进 江 里， ___ 就 要 关 门。|gōngchǎng bù néng bǎ zāng shuǐ zhíjiē pái jìn jiāng li, ___ jiù yào guān mén.",
    "o": [
     "否则",
     "因此",
     "而且"
    ],
    "e": [
     3
    ],
    "x": "否则: nếu không thì."
   },
   {
    "k": "y",
    "q": "Đoạn văn chủ yếu nói về điều gì?",
    "o": [
     "Dòng sông ô nhiễm được làm sạch lại",
     "Cách học bơi",
     "Các nhà máy ở quê"
    ],
    "e": [
     1,
     5
    ],
    "x": "Bài kể nước sông bị bẩn rồi sạch lại nhờ nỗ lực mười năm."
   },
   {
    "k": "sl",
    "q": "Người viết muốn nhắc điều gì?",
    "o": [
     "Phải giữ môi trường từ đầu",
     "Nên xây thêm nhà máy",
     "Không nên về quê"
    ],
    "e": [
     7
    ],
    "x": "Làm ô nhiễm thì dễ, làm sạch thì lâu, nên phải giữ gìn từ trước."
   }
  ]
 },
 {
  "id": "h4doc-16",
  "g": "di",
  "lv": 1,
  "t": "Vì sao người Trung Quốc thích màu đỏ",
  "hz": "中国人为什么喜欢红色",
  "chu": "Văn hóa",
  "lines": [
   "在 中国， 红色 到处 都 能 看到。|zài Zhōngguó, hóngsè dàochù dōu néng kàndào.|Ở Trung Quốc, đâu đâu cũng thấy màu đỏ.",
   "春节 的 时候， 每 家 的 门 上 都 会 挂 红色 的 纸， 上面 写 着 祝贺 新年 的 话。|Chūnjié de shíhou, měi jiā de mén shang dōu huì guà hóngsè de zhǐ, shàngmiàn xiězhe zhùhè xīnnián de huà.|Dịp Tết, nhà nào cũng treo giấy đỏ trên cửa, trên đó viết lời chúc mừng năm mới.",
   "大人 会 给 孩子 红包， 希望 他们 在 新 的 一 年 里 健康 快乐。|dàren huì gěi háizi hóngbāo, xīwàng tāmen zài xīn de yì nián li jiànkāng kuàilè.|Người lớn mừng tuổi trẻ con bằng phong bao đỏ, mong các em năm mới mạnh khỏe, vui vẻ.",
   "结婚 的 时候， 很 多 人 也 会 穿 红色 的 衣服。|jiéhūn de shíhou, hěn duō rén yě huì chuān hóngsè de yīfu.|Khi kết hôn, nhiều người cũng mặc đồ đỏ.",
   "为什么 红色 这么 受 欢迎 呢？|wèishénme hóngsè zhème shòu huānyíng ne?|Vì sao màu đỏ được yêu thích như vậy?",
   "因为 红色 让 人 想 到 太阳 和 火， 它们 让 人 觉得 又 亮 又 暖和。|yīnwèi hóngsè ràng rén xiǎng dào tàiyáng hé huǒ, tāmen ràng rén juéde yòu liàng yòu nuǎnhuo.|Vì màu đỏ khiến người ta nghĩ đến mặt trời và lửa, những thứ khiến ta thấy vừa sáng vừa ấm.",
   "所以， 在 中国 文化 里， 红色 表示 幸福、 热闹 和 成功。|suǒyǐ, zài Zhōngguó wénhuà li, hóngsè biǎoshì xìngfú, rènao hé chénggōng.|Vì thế trong văn hóa Trung Quốc, màu đỏ tượng trưng cho hạnh phúc, đông vui và thành công.",
   "不过， 红色 也 不 是 什么 时候 都 合适。|búguò, hóngsè yě bú shì shénme shíhou dōu héshì.|Tuy nhiên, không phải lúc nào màu đỏ cũng phù hợp.",
   "例如， 别人 家里 有 人 离开 这个 世界 的 时候， 就 不 能 穿 红色 的 衣服 去 看 他们。|lìrú, biéren jiālǐ yǒu rén líkāi zhège shìjiè de shíhou, jiù bù néng chuān hóngsè de yīfu qù kàn tāmen.|Ví dụ, khi nhà người khác có người mất thì không được mặc đồ đỏ đến thăm."
  ],
  "qs": [
   {
    "k": "mc",
    "q": "Dịp Tết, người lớn tặng gì cho trẻ con?",
    "o": [
     "Phong bao đỏ",
     "Quần áo đỏ",
     "Hoa đỏ"
    ],
    "e": [
     2
    ],
    "x": "大人 会 给 孩子 红包."
   },
   {
    "k": "mc",
    "q": "Màu đỏ khiến người ta nghĩ đến gì?",
    "o": [
     "Mặt trời và lửa",
     "Hoa và quả",
     "Biển và núi"
    ],
    "e": [
     5
    ],
    "x": "红色 让 人 想 到 太阳 和 火."
   },
   {
    "k": "ds",
    "q": "红色 的 衣服 什么 时候 都 可以 穿。|hóngsè de yīfu shénme shíhou dōu kěyǐ chuān.",
    "a": false,
    "e": [
     7,
     8
    ],
    "x": "红色 也 不 是 什么 时候 都 合适: có lúc không phù hợp."
   },
   {
    "k": "dien",
    "q": "在 中国 文化 里， 红色 ___ 幸福、 热闹 和 成功。|zài Zhōngguó wénhuà li, hóngsè ___ xìngfú, rènao hé chénggōng.",
    "o": [
     "表示",
     "提醒",
     "影响"
    ],
    "e": [
     6
    ],
    "x": "表示: tượng trưng, biểu thị."
   },
   {
    "k": "y",
    "q": "Đoạn văn chủ yếu giải thích điều gì?",
    "o": [
     "Ý nghĩa của màu đỏ với người Trung Quốc",
     "Cách tổ chức đám cưới",
     "Cách viết lời chúc Tết"
    ],
    "e": [
     4,
     6
    ],
    "x": "Câu 5 đặt câu hỏi, câu 6 và 7 trả lời."
   },
   {
    "k": "sl",
    "q": "Đi dự đám cưới ở Trung Quốc, bạn dễ thấy màu gì nhất?",
    "o": [
     "Màu đỏ",
     "Màu đen",
     "Màu xanh"
    ],
    "e": [
     3,
     6
    ],
    "x": "Khi kết hôn nhiều người mặc đồ đỏ, và màu đỏ tượng trưng cho hạnh phúc."
   }
  ]
 },
 {
  "id": "h4doc-17",
  "g": "di",
  "lv": 1,
  "t": "Người bạn trên tàu",
  "hz": "火车上的朋友",
  "chu": "Du lịch",
  "lines": [
   "去年 秋天， 我 一 个 人 坐 火车 去 西部 旅行， 路上 要 十 六 个 小时。|qùnián qiūtiān, wǒ yí ge rén zuò huǒchē qù xībù lǚxíng, lùshang yào shíliù ge xiǎoshí.|Mùa thu năm ngoái, tôi một mình đi tàu hỏa du lịch miền Tây, đi mất mười sáu tiếng.",
   "坐 在 我 对面 的 是 一 位 七 十 多 岁 的 老 先生。|zuò zài wǒ duìmiàn de shì yí wèi qīshí duō suì de lǎo xiānsheng.|Ngồi đối diện tôi là một cụ ông ngoài bảy mươi tuổi.",
   "他 看见 我 一直 在 看 手机， 就 笑 着 问 我： 窗 外 的 景色 不 好看 吗？|tā kànjiàn wǒ yìzhí zài kàn shǒujī, jiù xiàozhe wèn wǒ: chuāng wài de jǐngsè bù hǎokàn ma?|Thấy tôi cứ xem điện thoại, cụ cười hỏi: cảnh ngoài cửa sổ không đẹp à?",
   "我 不好意思 地 放 下 手机， 跟 他 聊 了 起来。|wǒ bùhǎoyìsi de fàng xià shǒujī, gēn tā liáole qǐlai.|Tôi ngượng ngùng bỏ điện thoại xuống, trò chuyện với cụ.",
   "原来， 他 以前 是 一 位 历史 老师， 每 年 都 要 坐 火车 去 一 个 没 去 过 的 地方。|yuánlái, tā yǐqián shì yí wèi lìshǐ lǎoshī, měi nián dōu yào zuò huǒchē qù yí ge méi qùguo de dìfang.|Hóa ra trước đây cụ là giáo viên lịch sử, năm nào cũng đi tàu đến một nơi chưa từng đến.",
   "他 给 我 介绍 了 路过 的 每 一 座 城市， 还 请 我 吃 他 妻子 做 的 饼干。|tā gěi wǒ jièshàole lùguò de měi yí zuò chéngshì, hái qǐng wǒ chī tā qīzi zuò de bǐnggān.|Cụ giới thiệu cho tôi từng thành phố tàu đi qua, còn mời tôi ăn bánh quy vợ cụ làm.",
   "十 六 个 小时 很 快 就 过去 了。|shíliù ge xiǎoshí hěn kuài jiù guòqù le.|Mười sáu tiếng trôi qua rất nhanh.",
   "下车 的 时候， 他 对 我 说： 旅行 不 只是 到 一 个 地方， 路上 的 时间 也 是 旅行。|xiàchē de shíhou, tā duì wǒ shuō: lǚxíng bù zhǐshì dào yí ge dìfang, lùshang de shíjiān yě shì lǚxíng.|Lúc xuống tàu, cụ nói với tôi: du lịch không chỉ là đến một nơi, thời gian trên đường cũng là du lịch.",
   "这 句 话， 我 到 现在 还 记得。|zhè jù huà, wǒ dào xiànzài hái jìde.|Câu nói ấy đến giờ tôi vẫn nhớ."
  ],
  "qs": [
   {
    "k": "mc",
    "q": "Lúc đầu trên tàu người viết làm gì?",
    "o": [
     "Xem điện thoại",
     "Ngắm cảnh",
     "Ăn bánh quy"
    ],
    "e": [
     2
    ],
    "x": "他 看见 我 一直 在 看 手机."
   },
   {
    "k": "mc",
    "q": "Trước đây cụ ông làm nghề gì?",
    "o": [
     "Giáo viên lịch sử",
     "Lái tàu",
     "Hướng dẫn viên"
    ],
    "e": [
     4
    ],
    "x": "他 以前 是 一 位 历史 老师."
   },
   {
    "k": "ds",
    "q": "老 先生 每 年 都 去 一样 的 地方 旅行。|lǎo xiānsheng měi nián dōu qù yíyàng de dìfang lǚxíng.",
    "a": false,
    "e": [
     4
    ],
    "x": "每 年 都 要 坐 火车 去 一 个 没 去 过 的 地方: mỗi năm một nơi mới."
   },
   {
    "k": "dien",
    "q": "我 不好意思 地 放 下 手机， 跟 他 ___ 了 起来。|wǒ bùhǎoyìsi de fàng xià shǒujī, gēn tā ___le qǐlai.",
    "o": [
     "聊",
     "敲",
     "搬"
    ],
    "e": [
     3
    ],
    "x": "聊 了 起来: bắt đầu trò chuyện."
   },
   {
    "k": "y",
    "q": "Đoạn văn chủ yếu nói về điều gì?",
    "o": [
     "Cuộc gặp gỡ đáng nhớ trên tàu",
     "Các thành phố miền Tây",
     "Cách mua vé tàu"
    ],
    "e": [
     1,
     7,
     8
    ],
    "x": "Bài kể về cụ ông và bài học từ cụ."
   },
   {
    "k": "sl",
    "q": "Câu nói của cụ có ý gì?",
    "o": [
     "Hãy tận hưởng cả quãng đường đi",
     "Đi càng nhanh càng tốt",
     "Không nên đi tàu hỏa"
    ],
    "e": [
     7
    ],
    "x": "路上 的 时间 也 是 旅行: thời gian trên đường cũng là du lịch."
   }
  ]
 },
 {
  "id": "h4doc-18",
  "g": "di",
  "lv": 3,
  "t": "Gương mặt trong Kinh kịch",
  "hz": "京剧里的颜色",
  "chu": "Văn hóa",
  "lines": [
   "京剧 是 中国 著名 的 艺术， 已经 有 两 百 多 年 的 历史 了。|jīngjù shì Zhōngguó zhùmíng de yìshù, yǐjīng yǒu liǎng bǎi duō nián de lìshǐ le.|Kinh kịch là loại hình nghệ thuật nổi tiếng của Trung Quốc, đã có hơn hai trăm năm lịch sử.",
   "第 一 次 看 京剧 的 人， 常常 听 不 懂 演员 在 唱 什么。|dì yī cì kàn jīngjù de rén, chángcháng tīng bu dǒng yǎnyuán zài chàng shénme.|Người lần đầu xem Kinh kịch thường nghe không hiểu diễn viên hát gì.",
   "不过， 只要 注意 演员 脸 上 的 颜色， 就 能 猜 出 这个 人 的 性格。|búguò, zhǐyào zhùyì yǎnyuán liǎn shang de yánsè, jiù néng cāi chū zhège rén de xìnggé.|Nhưng chỉ cần để ý màu trên mặt diễn viên là đoán được tính cách nhân vật.",
   "红色 的 脸 表示 这个 人 既 勇敢 又 诚实。|hóngsè de liǎn biǎoshì zhège rén jì yǒnggǎn yòu chéngshí.|Mặt đỏ cho biết người này vừa dũng cảm vừa trung thực.",
   "黑色 的 脸 表示 他 很 严格， 做 事 只 看 对 错。|hēisè de liǎn biǎoshì tā hěn yángé, zuò shì zhǐ kàn duì cuò.|Mặt đen cho biết người này rất nghiêm, làm việc chỉ xét đúng sai.",
   "白色 的 脸 正好 相反， 往往 表示 这个 人 不 值得 相信。|báisè de liǎn zhènghǎo xiāngfǎn, wǎngwǎng biǎoshì zhège rén bù zhídé xiāngxìn.|Mặt trắng thì ngược lại, thường cho biết người này không đáng tin.",
   "除了 颜色 以外， 演员 的 衣服 和 动作 也 有 自己 的 意思。|chúle yánsè yǐwài, yǎnyuán de yīfu hé dòngzuò yě yǒu zìjǐ de yìsi.|Ngoài màu sắc, trang phục và động tác của diễn viên cũng có ý nghĩa riêng.",
   "例如， 演员 在 台 上 走 几 步， 就 表示 他 已经 走 了 很 远 的 路。|lìrú, yǎnyuán zài tái shang zǒu jǐ bù, jiù biǎoshì tā yǐjīng zǒule hěn yuǎn de lù.|Ví dụ, diễn viên đi mấy bước trên sân khấu nghĩa là nhân vật đã đi quãng đường rất xa.",
   "了解 了 这些 以后， 你 会 发现 京剧 越 看 越 有意思。|liǎojiěle zhèxiē yǐhòu, nǐ huì fāxiàn jīngjù yuè kàn yuè yǒuyìsi.|Hiểu những điều này rồi, bạn sẽ thấy Kinh kịch càng xem càng thú vị."
  ],
  "qs": [
   {
    "k": "mc",
    "q": "Mặt đỏ cho biết nhân vật thế nào?",
    "o": [
     "Dũng cảm và trung thực",
     "Nghiêm khắc",
     "Không đáng tin"
    ],
    "e": [
     3
    ],
    "x": "红色 的 脸 表示 这个 人 既 勇敢 又 诚实."
   },
   {
    "k": "mc",
    "q": "Diễn viên đi mấy bước trên sân khấu nghĩa là gì?",
    "o": [
     "Nhân vật đã đi rất xa",
     "Nhân vật bị lạc",
     "Vở diễn kết thúc"
    ],
    "e": [
     7
    ],
    "x": "就 表示 他 已经 走 了 很 远 的 路."
   },
   {
    "k": "ds",
    "q": "白色 的 脸 往往 表示 这个 人 很 诚实。|báisè de liǎn wǎngwǎng biǎoshì zhège rén hěn chéngshí.",
    "a": false,
    "e": [
     5
    ],
    "x": "白色 的 脸 往往 表示 这个 人 不 值得 相信."
   },
   {
    "k": "dien",
    "q": "只要 ___ 演员 脸 上 的 颜色， 就 能 猜 出 这个 人 的 性格。|zhǐyào ___ yǎnyuán liǎn shang de yánsè, jiù néng cāi chū zhège rén de xìnggé.",
    "o": [
     "注意",
     "放弃",
     "原谅"
    ],
    "e": [
     2
    ],
    "x": "注意: để ý."
   },
   {
    "k": "y",
    "q": "Đoạn văn chủ yếu giới thiệu điều gì?",
    "o": [
     "Ý nghĩa của màu mặt và động tác trong Kinh kịch",
     "Cách học hát Kinh kịch",
     "Lịch sử các nhà hát"
    ],
    "e": [
     2,
     6
    ],
    "x": "Bài giải thích màu mặt, trang phục và động tác."
   },
   {
    "k": "sl",
    "q": "Theo người viết, làm sao để thấy Kinh kịch thú vị?",
    "o": [
     "Tìm hiểu ý nghĩa trước",
     "Học thuộc lời hát",
     "Ngồi gần sân khấu"
    ],
    "e": [
     8
    ],
    "x": "了解 了 这些 以后， 京剧 越 看 越 有意思."
   }
  ]
 },
 {
  "id": "h4doc-19",
  "g": "di",
  "lv": 2,
  "t": "Bắc Nam ăn khác nhau",
  "hz": "南方人和北方人",
  "chu": "Văn hóa",
  "lines": [
   "中国 很 大， 南方 人 和 北方 人 的 生活 习惯 有 很 多 不同。|Zhōngguó hěn dà, nánfāng rén hé běifāng rén de shēnghuó xíguàn yǒu hěn duō bùtóng.|Trung Quốc rất rộng, thói quen sinh hoạt của người Nam và người Bắc có nhiều điểm khác nhau.",
   "先 说 吃 的。 北方 人 喜欢 吃 面条儿、 饺子 和 馒头， 南方 人 每天 都 离 不 开 米饭。|xiān shuō chī de. běifāng rén xǐhuan chī miàntiáor, jiǎozi hé mántou, nánfāng rén měitiān dōu lí bu kāi mǐfàn.|Nói chuyện ăn trước. Người Bắc thích mì, sủi cảo và màn thầu, người Nam ngày nào cũng không thể thiếu cơm.",
   "这 跟 气候 有 很 大 的 关系： 南方 雨 水 多， 气温 高， 当 地 人 自然 习惯 吃 米饭。|zhè gēn qìhòu yǒu hěn dà de guānxì: nánfāng yǔ shuǐ duō, qìwēn gāo, dāng dì rén zìrán xíguàn chī mǐfàn.|Điều này liên quan nhiều đến khí hậu: miền Nam mưa nhiều, nhiệt độ cao, dân địa phương đương nhiên quen ăn cơm.",
   "再说 买 菜。 北方 人 冬天 常常 一 次 买 很 多， 南方 人 每天 只 买 够 吃 的。|zàishuō mǎi cài. běifāng rén dōngtiān chángcháng yí cì mǎi hěn duō, nánfāng rén měitiān zhǐ mǎi gòu chī de.|Nói đến chuyện đi chợ. Mùa đông người Bắc thường mua một lần thật nhiều, người Nam mỗi ngày chỉ mua đủ ăn.",
   "我 的 同事 小 李 是 北方 人， 刚 到 南方 工作 的 时候， 去 市场 买 了 十 斤 西红柿， 让 卖 菜 的 阿姨 很 吃惊。|wǒ de tóngshì Xiǎo Lǐ shì běifāng rén, gāng dào nánfāng gōngzuò de shíhou, qù shìchǎng mǎile shí jīn xīhóngshì, ràng mài cài de āyí hěn chījīng.|Đồng nghiệp của tôi, Tiểu Lý, là người Bắc, lúc mới vào Nam làm việc, đi chợ mua mười cân cà chua khiến cô bán rau giật mình.",
   "现在 交通 越 来 越 方便， 南 北方 的 人 经常 来 往， 互相 学习。|xiànzài jiāotōng yuè lái yuè fāngbiàn, nán běifāng de rén jīngcháng lái wǎng, hùxiāng xuéxí.|Bây giờ giao thông ngày càng thuận tiện, người hai miền thường xuyên qua lại, học hỏi lẫn nhau.",
   "在 南方 可以 吃 到 好吃 的 饺子， 在 北方 也 能 买 到 新鲜 的 南方 水果。|zài nánfāng kěyǐ chī dào hǎochī de jiǎozi, zài běifāng yě néng mǎi dào xīnxiān de nánfāng shuǐguǒ.|Ở miền Nam có thể ăn sủi cảo ngon, ở miền Bắc cũng mua được trái cây tươi của miền Nam."
  ],
  "qs": [
   {
    "k": "mc",
    "q": "Người miền Nam thường ăn gì hằng ngày?",
    "o": [
     "Cơm",
     "Màn thầu",
     "Sủi cảo"
    ],
    "e": [
     1
    ],
    "x": "南方 人 每天 都 离 不 开 米饭."
   },
   {
    "k": "mc",
    "q": "Vì sao cô bán rau giật mình?",
    "o": [
     "Tiểu Lý mua quá nhiều cà chua",
     "Tiểu Lý trả thiếu tiền",
     "Tiểu Lý nói to"
    ],
    "e": [
     4
    ],
    "x": "买 了 十 斤 西红柿， 让 卖 菜 的 阿姨 很 吃惊."
   },
   {
    "k": "ds",
    "q": "南方 人 习惯 一 次 买 很 多 菜。|nánfāng rén xíguàn yí cì mǎi hěn duō cài.",
    "a": false,
    "e": [
     3
    ],
    "x": "南方 人 每天 只 买 够 吃 的. Người mua một lần thật nhiều là 北方 人."
   },
   {
    "k": "dien",
    "q": "南 北方 的 人 ___ 来 往， 互相 学习。|nán běifāng de rén ___ lái wǎng, hùxiāng xuéxí.",
    "o": [
     "经常",
     "从来",
     "难道"
    ],
    "e": [
     5
    ],
    "x": "经常: thường xuyên. 从来 chỉ đi với việc không làm."
   },
   {
    "k": "y",
    "q": "Đoạn văn chủ yếu nói về điều gì?",
    "o": [
     "Khác biệt trong sinh hoạt giữa hai miền",
     "Cách làm sủi cảo",
     "Giá rau ngoài chợ"
    ],
    "e": [
     0
    ],
    "x": "Câu 1 nêu ý chính, sau đó là ví dụ về ăn uống và đi chợ."
   },
   {
    "k": "sl",
    "q": "Từ hai câu cuối có thể đoán điều gì?",
    "o": [
     "Khác biệt giữa hai miền đang ít đi",
     "Người hai miền không gặp nhau",
     "Miền Bắc không có trái cây"
    ],
    "e": [
     5,
     6
    ],
    "x": "Người hai miền qua lại nhiều, món của miền này có ở miền kia."
   }
  ]
 },
 {
  "id": "h4doc-20",
  "g": "di",
  "lv": 2,
  "t": "Đêm Trung thu",
  "hz": "吃月饼的晚上",
  "chu": "Lễ tết",
  "lines": [
   "每 年 秋天， 中国 人 有 一 个 非常 重视 的 节日， 这 一 天 的 月亮 又 大 又 亮。|měi nián qiūtiān, Zhōngguó rén yǒu yí ge fēicháng zhòngshì de jiérì, zhè yì tiān de yuèliang yòu dà yòu liàng.|Mùa thu hằng năm, người Trung Quốc có một ngày lễ rất được coi trọng (Trung thu), trăng hôm ấy vừa to vừa sáng.",
   "按照 习惯， 全 家人 要 一起 吃饭、 看 月亮、 吃 月饼。|ànzhào xíguàn, quán jiārén yào yìqǐ chīfàn, kàn yuèliang, chī yuèbing.|Theo tục lệ, cả nhà cùng ăn cơm, ngắm trăng, ăn bánh trung thu.",
   "可是 去年 的 这 一 天， 我 在 国外 留学， 不 能 回家。|kěshì qùnián de zhè yì tiān, wǒ zài guówài liúxué, bù néng huíjiā.|Nhưng Trung thu năm ngoái, tôi đang du học nước ngoài, không về nhà được.",
   "晚上， 我 一 个 人 走 在 街 上， 心里 很 想 家。|wǎnshang, wǒ yí ge rén zǒu zài jiē shang, xīnlǐ hěn xiǎng jiā.|Buổi tối, tôi đi một mình trên phố, lòng rất nhớ nhà.",
   "这 时候， 我 收到 了 邻居 的 短信， 她 请 我 去 她 家 吃 晚饭。|zhè shíhou, wǒ shōudàole línjū de duǎnxìn, tā qǐng wǒ qù tā jiā chī wǎnfàn.|Lúc ấy, tôi nhận được tin nhắn của hàng xóm, cô mời tôi sang nhà ăn tối.",
   "她 不 是 中国 人， 可是 她 在 网上 查 了 资料， 专门 为 我 买 了 月饼。|tā bú shì Zhōngguó rén, kěshì tā zài wǎngshang chále zīliào, zhuānmén wèi wǒ mǎile yuèbing.|Cô không phải người Trung Quốc, nhưng đã tra thông tin trên mạng, mua riêng bánh trung thu cho tôi.",
   "我们 坐 在 院子 里， 一边 吃 月饼， 一边 看 月亮。|wǒmen zuò zài yuànzi li, yìbiān chī yuèbing, yìbiān kàn yuèliang.|Chúng tôi ngồi ngoài sân, vừa ăn bánh vừa ngắm trăng.",
   "我 给 父母 打 了 视频 电话， 他们 看到 以后， 也 放心 了。|wǒ gěi fùmǔ dǎle shìpín diànhuà, tāmen kàndào yǐhòu, yě fàngxīn le.|Tôi gọi video cho bố mẹ, bố mẹ thấy vậy cũng yên tâm.",
   "那 天 晚上 我 才 明白， 有 人 关心 的 地方， 就 有 家 的 感觉。|nà tiān wǎnshang wǒ cái míngbai, yǒu rén guānxīn de dìfang, jiù yǒu jiā de gǎnjué.|Tối đó tôi mới hiểu, nơi nào có người quan tâm, nơi đó có cảm giác như ở nhà."
  ],
  "qs": [
   {
    "k": "mc",
    "q": "Trung thu năm ngoái người viết ở đâu?",
    "o": [
     "Ở nước ngoài",
     "Ở quê",
     "Ở nhà bà"
    ],
    "e": [
     2
    ],
    "x": "我 在 国外 留学， 不 能 回家."
   },
   {
    "k": "mc",
    "q": "Người hàng xóm đã làm gì?",
    "o": [
     "Mời ăn tối và mua bánh trung thu",
     "Đưa người viết ra sân bay",
     "Dạy nấu ăn"
    ],
    "e": [
     4,
     5
    ],
    "x": "她 请 我 去 她 家 吃 晚饭, và 专门 为 我 买 了 月饼."
   },
   {
    "k": "ds",
    "q": "邻居 也 是 中国 人。|línjū yě shì Zhōngguó rén.",
    "a": false,
    "e": [
     5
    ],
    "x": "她 不 是 中国 人."
   },
   {
    "k": "dien",
    "q": "___ 习惯， 全 家人 要 一起 吃饭、 看 月亮、 吃 月饼。|___ xíguàn, quán jiārén yào yìqǐ chīfàn, kàn yuèliang, chī yuèbing.",
    "o": [
     "按照",
     "尽管",
     "除了"
    ],
    "e": [
     1
    ],
    "x": "按照 习惯: theo tục lệ."
   },
   {
    "k": "y",
    "q": "Đoạn văn chủ yếu kể về điều gì?",
    "o": [
     "Một Trung thu xa nhà nhưng ấm áp",
     "Cách làm bánh trung thu",
     "Vì sao trăng tròn"
    ],
    "e": [
     6,
     8
    ],
    "x": "Người viết xa nhà nhưng được hàng xóm quan tâm."
   },
   {
    "k": "sl",
    "q": "Vì sao bố mẹ người viết yên tâm?",
    "o": [
     "Thấy con có người ở bên",
     "Con sắp về nhà",
     "Con thi tốt"
    ],
    "e": [
     6,
     7
    ],
    "x": "Bố mẹ thấy qua video con đang vui cùng hàng xóm."
   }
  ]
 }
];
