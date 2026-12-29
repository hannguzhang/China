/* Đọc hiểu HSK 6 (js/luyen-hsk2.js). Tự soạn cho web này, CHƯA CÓ NGƯỜI BẢN NGỮ DUYỆT.
   Tạo bằng tools/tao-luyen-hsk6.py từ docs/HSK6-NGUON-LUYEN.txt: sửa ở file nguồn rồi chạy lại, không sửa ở đây.
   Cấu trúc giống data-doc-hsk6.js. Kiểm tra: python3 tools/kiem-tra-luyen-hsk2.py --cap 6 */
window.DOC6_GROUPS = [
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
window.READINGS6 = [
 {
  "id": "h6doc-01",
  "g": "song",
  "lv": 1,
  "t": "Vườn rau trên ban công",
  "hz": "阳台上的菜地",
  "chu": "Gia đình",
  "lines": [
   "父亲 退休 以后， 日子 一下 子 空 了 下来。|fùqīn tuìxiū yǐhòu, rìzi yíxià zi kōngle xiàlái.|Sau khi bố nghỉ hưu, ngày tháng bỗng trống trải hẳn.",
   "以往 他 早 出 晚 归， 现在 整 天 坐 在 沙发 上， 不 停 地 换 电视 频道。 谁 跟 他 说话， 他 都 不耐烦。|yǐwǎng tā zǎo chū wǎn guī, xiànzài zhěng tiān zuò zài shāfā shang, bù tíng de huàn diànshì píndào. shéi gēn tā shuōhuà, tā dōu búnàifán.|Trước kia ông đi sớm về khuya, giờ cả ngày ngồi trên ghế sofa, chuyển kênh tivi liên tục. Ai nói chuyện ông cũng cáu.",
   "母亲 悄悄 对 我 说， 他 夜 里 常常 睡 不 着， 胃口 也 越 来 越 差。|mǔqīn qiāoqiāo duì wǒ shuō, tā yè li chángcháng shuì bu zháo, wèikǒu yě yuè lái yuè chà.|Mẹ nói nhỏ với tôi, ban đêm ông hay mất ngủ, ăn cũng ngày càng kém.",
   "我 试图 劝 他 去 旅行， 他 却 摇 摇 头， 说 人 一 多 就 头 晕。|wǒ shìtú quàn tā qù lǚxíng, tā què yáo yáo tóu, shuō rén yì duō jiù tóu yūn.|Tôi thử khuyên ông đi du lịch, ông lắc đầu, nói cứ đông người là chóng mặt.",
   "春天 的 时候， 我 买 了 几 袋 土壤 和 一 包 辣椒 的 种 子， 放 在 阳台 的 角落 里， 什么 也 没 说。|chūntiān de shíhou, wǒ mǎile jǐ dài tǔrǎng hé yì bāo làjiāo de zhǒng zi, fàng zài yángtái de jiǎoluò li, shénme yě méi shuō.|Mùa xuân, tôi mua mấy túi đất và một gói hạt giống ớt, đặt ở góc ban công, không nói gì cả.",
   "过 了 半 个 月， 那里 竟然 长 出 了 一 片 绿色 的 叶子。|guòle bàn ge yuè, nàlǐ jìngrán zhǎng chūle yí piàn lǜsè de yèzi.|Nửa tháng sau, ở đó mọc lên một mảng lá xanh.",
   "从此， 父亲 每天 清晨 第 一 件 事 就是 去 阳台， 浇 水、 松 土、 捉 虫子， 忙 得 十分 开心。 吃饭 的 时候， 他 能 详细 地 说 出 每 一 株 辣椒 的 变化。|cóngcǐ, fùqīn měitiān qīngchén dì yī jiàn shì jiùshì qù yángtái, jiāo shuǐ, sōng tǔ, zhuō chóngzi, máng de shífēn kāixīn. chīfàn de shíhou, tā néng xiángxì de shuō chū měi yì zhū làjiāo de biànhuà.|Từ đó, việc đầu tiên mỗi sáng sớm của bố là ra ban công, tưới nước, xới đất, bắt sâu, bận mà vui. Lúc ăn cơm, ông kể tỉ mỉ được từng thay đổi của mỗi cây ớt.",
   "他 还 跟 楼 里 几 位 爱 种 菜 的 老人 成 了 朋友， 经常 聚 在 一起 交流 技巧。|tā hái gēn lóu li jǐ wèi ài zhòng cài de lǎorén chéngle péngyou, jīngcháng jù zài yìqǐ jiāoliú jìqiǎo.|Ông còn kết bạn với mấy cụ thích trồng rau trong tòa nhà, thường tụ lại trao đổi bí quyết.",
   "夏天， 父亲 给 我 端 来 一 盘 炒 辣椒， 得意 地 问 我 味道 如何。|xiàtiān, fùqīn gěi wǒ duān lái yì pán chǎo làjiāo, déyì de wèn wǒ wèidào rúhé.|Mùa hè, bố bưng cho tôi một đĩa ớt xào, đắc ý hỏi vị thế nào.",
   "其实 辣 得 我 直 流 眼泪， 可 我 还是 一口气 吃 完 了。|qíshí là de wǒ zhí liú yǎnlèi, kě wǒ háishi yìkǒuqì chī wán le.|Thật ra cay đến mức tôi chảy nước mắt, nhưng tôi vẫn ăn một mạch hết sạch.",
   "我 忽然 明白， 他 需要 的 不 是 休息， 而 是 一 件 值得 每天 早 起 的 事。|wǒ hūrán míngbai, tā xūyào de bú shì xiūxi, ér shì yí jiàn zhídé měitiān zǎo qǐ de shì.|Tôi chợt hiểu, thứ ông cần không phải nghỉ ngơi, mà là một việc đáng để dậy sớm mỗi ngày."
  ],
  "qs": [
   {
    "k": "mc",
    "q": "Sau khi nghỉ hưu, bố thế nào?",
    "o": [
     "Mất ngủ, ăn kém",
     "Thích đi du lịch",
     "Đi làm thêm"
    ],
    "e": [
     2
    ],
    "x": "夜 里 常常 睡 不 着， 胃口 也 越 来 越 差: mất ngủ và ăn kém."
   },
   {
    "k": "mc",
    "q": "Người viết đã làm gì để giúp bố?",
    "o": [
     "Lặng lẽ để đất và hạt giống ở ban công",
     "Đăng ký cho bố một chuyến đi",
     "Mua tivi mới"
    ],
    "e": [
     4
    ],
    "x": "买 了 几 袋 土壤 和 辣椒 种子， 什么 也 没 说: để sẵn đó mà không nói gì."
   },
   {
    "k": "ds",
    "q": "父亲 因为 种 菜 认识 了 新 朋友。|fùqīn yīnwèi zhòng cài rènshile xīn péngyou.",
    "a": true,
    "e": [
     7
    ],
    "x": "他 还 跟 楼 里 几 位 爱 种 菜 的 老人 成 了 朋友."
   },
   {
    "k": "dien",
    "q": "其实 辣 得 我 直 流 眼泪， 可 我 还是 ___ 吃 完 了。|qíshí là de wǒ zhí liú yǎnlèi, kě wǒ háishi ___ chī wán le.",
    "o": [
     "一口气",
     "一辈子",
     "一向"
    ],
    "e": [
     9
    ],
    "x": "一口气: một mạch, không dừng."
   },
   {
    "k": "y",
    "q": "Bài viết muốn nói điều gì?",
    "o": [
     "Người già cần một việc khiến mình thấy có ý nghĩa",
     "Ăn cay tốt cho sức khỏe",
     "Nghỉ hưu nên nghỉ ngơi nhiều"
    ],
    "e": [
     10
    ],
    "x": "Câu cuối nói bố cần 一 件 值得 每天 早 起 的 事, không phải nghỉ ngơi."
   },
   {
    "k": "sl",
    "q": "Vì sao người viết ăn hết đĩa ớt dù rất cay?",
    "o": [
     "Không muốn làm bố mất vui",
     "Vì rất đói",
     "Vì muốn thi ăn cay"
    ],
    "e": [
     8,
     9
    ],
    "x": "Bố đang đắc ý hỏi vị thế nào, người viết ăn hết để bố vui."
   }
  ]
 },
 {
  "id": "h6doc-02",
  "g": "song",
  "lv": 1,
  "t": "Đêm mất điện",
  "hz": "停电的晚上",
  "chu": "Hàng xóm",
  "lines": [
   "上 周 五 夜 里， 一阵 雷 声 过后， 整 栋 楼 忽然 陷入 了 黑暗。|shàng zhōu wǔ yè li, yízhèn léi shēng guòhòu, zhěng dòng lóu hūrán xiànrùle hēi'àn.|Tối thứ sáu tuần trước, sau một tràng sấm, cả tòa nhà bỗng chìm vào bóng tối.",
   "没有 网络， 没有 空调， 我 坐 在 沙发 上， 不 知道 该 干什么。|méiyǒu wǎngluò, méiyǒu kōngtiáo, wǒ zuò zài shāfā shang, bù zhīdào gāi gànshénme.|Không mạng, không điều hòa, tôi ngồi trên sofa, chẳng biết nên làm gì.",
   "过 了 片刻， 楼道 里 传 来 说话 声， 我 推 开 门， 看见 隔壁 的 老太太 拿 着 一 个 小 灯。|guòle piànkè, lóudào li chuán lái shuōhuà shēng, wǒ tuī kāi mén, kànjiàn gébì de lǎotàitai názhe yí ge xiǎo dēng.|Một lát sau, hành lang có tiếng nói, tôi mở cửa, thấy bà cụ nhà bên cầm một chiếc đèn nhỏ.",
   "她 怕 孩子 们 害怕， 正 一 户 一 户 地 送 灯 和 电池。|tā pà háizimen hàipà, zhèng yí hù yi hù de sòng dēng hé diànchí.|Bà sợ bọn trẻ sợ, đang đi từng nhà phát đèn và pin.",
   "不久， 大家 干脆 搬 出 椅子， 坐 在 一 楼 的 空 地上 聊天儿。 平时 在 电梯 里， 大家 只是 点 点头， 连 对方 怎么 称呼 都 不 知道。|bùjiǔ, dàjiā gāncuì bān chū yǐzi, zuò zài yì lóu de kòng dìshang liáotiānr. píngshí zài diàntī li, dàjiā zhǐshì diǎn diǎntóu, lián duìfāng zěnme chēnghu dōu bù zhīdào.|Không lâu sau, mọi người dứt khoát mang ghế ra, ngồi ở khoảng đất trống tầng một nói chuyện. Ngày thường trong thang máy, mọi người chỉ gật đầu, đến xưng hô với nhau thế nào cũng không biết.",
   "有 人 切 了 西瓜， 有 人 拿 来 花生， 一 位 平时 不 爱 说话 的 叔叔 居然 唱 起 了 民歌。|yǒu rén qiēle xīguā, yǒu rén ná lái huāshēng, yí wèi píngshí bú ài shuōhuà de shūshu jūrán chàng qǐle míngē.|Có người bổ dưa hấu, có người mang lạc đến, một chú bình thường ít nói lại cất tiếng hát dân ca.",
   "我 在 这儿 住 了 三 年， 却 是 头 一 次 知道， 楼上 的 姑娘 是 儿科 医生， 对 门 的 小伙子 会 修 自行车。|wǒ zài zhèr zhùle sān nián, què shì tóu yí cì zhīdào, lóushàng de gūniang shì érkē yīshēng, duì mén de xiǎohuǒzi huì xiū zìxíngchē.|Tôi sống ở đây ba năm mà lần đầu mới biết cô gái tầng trên là bác sĩ nhi, cậu thanh niên nhà đối diện biết sửa xe đạp.",
   "凌晨 一 点， 灯 一下 子 全 亮 了， 空 地上 先 是 一阵 笑 声， 接着 又 安静 下来。|língchén yì diǎn, dēng yíxià zi quán liàng le, kòng dìshang xiān shì yízhèn xiào shēng, jiēzhe yòu ānjìng xiàlái.|Một giờ sáng, đèn bỗng sáng hết, khoảng đất trống rộ lên tiếng cười, rồi lại lặng đi.",
   "大家 你 看 看 我， 我 看 看 你， 似乎 都 有点儿 舍不得 回家。 老太太 说， 要是 能 再 停 一会儿 就 好 了。|dàjiā nǐ kàn kan wǒ, wǒ kàn kan nǐ, sìhū dōu yǒudiǎnr shěbude huíjiā. lǎotàitai shuō, yàoshi néng zài tíng yíhuìr jiù hǎo le.|Mọi người nhìn nhau, dường như ai cũng hơi tiếc không muốn về nhà. Bà cụ nói, giá mà mất điện thêm một lúc nữa thì hay.",
   "第二 天， 有 人 建 了 一 个 楼 里 的 群， 名字 就 叫 停 电 的 晚上。|dì'èr tiān, yǒu rén jiànle yí ge lóu li de qún, míngzi jiù jiào tíng diàn de wǎnshang.|Hôm sau có người lập một nhóm chat của tòa nhà, tên là Đêm mất điện."
  ],
  "qs": [
   {
    "k": "mc",
    "q": "Bà cụ nhà bên phát gì cho mọi người?",
    "o": [
     "Đèn và pin",
     "Nước uống",
     "Hoa quả"
    ],
    "e": [
     3
    ],
    "x": "正 一 户 一 户 地 送 灯 和 电池: đi từng nhà phát đèn và pin."
   },
   {
    "k": "mc",
    "q": "Người viết lần đầu biết điều gì?",
    "o": [
     "Cô gái tầng trên là bác sĩ nhi",
     "Bà cụ sống một mình",
     "Tòa nhà rất cũ"
    ],
    "e": [
     6
    ],
    "x": "头 一 次 知道， 楼上 的 姑娘 是 儿科 医生."
   },
   {
    "k": "ds",
    "q": "灯 亮 以后， 大家 马上 高兴 地 回家 了。|dēng liàng yǐhòu, dàjiā mǎshàng gāoxìng de huíjiā le.",
    "a": false,
    "e": [
     7,
     8
    ],
    "x": "Cười một lúc rồi lặng đi, ai cũng 舍不得 回家 (tiếc không muốn về)."
   },
   {
    "k": "dien",
    "q": "过 了 ___， 楼道 里 传 来 说话 声。|guòle ___, lóudào li chuán lái shuōhuà shēng.",
    "o": [
     "片刻",
     "年度",
     "岁数"
    ],
    "e": [
     2
    ],
    "x": "片刻: một lát. 年度 là năm (tài khóa), 岁数 là tuổi."
   },
   {
    "k": "y",
    "q": "Bài viết chủ yếu nói về điều gì?",
    "o": [
     "Một lần mất điện khiến hàng xóm gần nhau hơn",
     "Cách sửa điện trong nhà",
     "Tác hại của sấm sét"
    ],
    "e": [
     6,
     8
    ],
    "x": "Nhờ mất điện mọi người mới ngồi lại và biết về nhau."
   },
   {
    "k": "sl",
    "q": "Tên nhóm chat cho thấy điều gì?",
    "o": [
     "Mọi người muốn nhớ tối hôm đó",
     "Tòa nhà hay mất điện",
     "Mọi người muốn khiếu nại"
    ],
    "e": [
     8,
     9
    ],
    "x": "Ai cũng tiếc buổi tối đó, nên lấy nó đặt tên nhóm."
   }
  ]
 },
 {
  "id": "h6doc-03",
  "g": "song",
  "lv": 2,
  "t": "Lọ tương của bà",
  "hz": "奶奶的辣椒酱",
  "chu": "Ăn uống",
  "lines": [
   "每 年 秋天， 奶奶 都 要 做 一 大 罐 辣椒 酱， 寄 给 在 外地 工作 的 我。 那 种 浓厚 的 香 味， 一 打开 盖 子， 全 办公室 都 能 闻 到。|měi nián qiūtiān, nǎinai dōu yào zuò yí dà guàn làjiāo jiàng, jì gěi zài wàidì gōngzuò de wǒ. nà zhǒng nónghòu de xiāng wèi, yì dǎkāi gài zi, quán bàngōngshì dōu néng wén dào.|Mùa thu nào bà cũng làm một hũ tương ớt lớn, gửi cho tôi đang làm việc nơi xa. Mùi thơm đậm ấy, vừa mở nắp là cả văn phòng ngửi thấy.",
   "她 做 酱 毫不 马虎， 辣椒 要 自己 挑， 洗 净 以后 晾 得 一 滴 水 也 没有。|tā zuò jiàng háobù mǎhu, làjiāo yào zìjǐ tiāo, xǐ jìng yǐhòu liàng de yì dī shuǐ yě méiyǒu.|Bà làm tương không hề qua loa, ớt phải tự chọn, rửa sạch rồi phơi đến khi không còn giọt nước nào.",
   "我 曾经 问 她 配 料 的 比例， 她 却 说， 放 多少 盐 全 凭 手 感， 写 不 出来。|wǒ céngjīng wèn tā pèi liào de bǐlì, tā què shuō, fàng duōshao yán quán píng shǒu gǎn, xiě bu chūlai.|Tôi từng hỏi bà tỷ lệ nguyên liệu, bà lại bảo cho bao nhiêu muối là nhờ cảm giác tay, không viết ra được.",
   "去年 春节， 我 发现 奶奶 的 手 已经 没什么 力气 了， 连 瓶子 都 打 不 开。|qùnián Chūnjié, wǒ fāxiàn nǎinai de shǒu yǐjīng méishénme lìqi le, lián píngzi dōu dǎ bu kāi.|Tết năm ngoái, tôi thấy tay bà không còn mấy sức, đến cái lọ cũng không mở nổi.",
   "于是 我 请 了 一 周 的 假， 专门 跟 她 学 做 酱， 还 用 手机 录 下 了 每 一 个 步骤。 她 一边 示范 一边 讲解， 早 一 步 或者 晚 一 步， 味道 都 会 不同。|yúshì wǒ qǐngle yì zhōu de jiǎ, zhuānmén gēn tā xué zuò jiàng, hái yòng shǒujī lù xiàle měi yí ge bùzhòu. tā yìbiān shìfàn yìbiān jiǎngjiě, zǎo yí bù huòzhě wǎn yí bù, wèidào dōu huì bùtóng.|Thế là tôi xin nghỉ một tuần, chuyên học bà làm tương, còn dùng điện thoại quay lại từng bước. Bà vừa làm mẫu vừa giảng, sớm một bước hay muộn một bước, vị đều khác.",
   "她 抓 一 把 盐， 我 就 先 称 一 称， 再 倒 进 盆 里。|tā zhuā yì bǎ yán, wǒ jiù xiān chēng yi chēng, zài dào jìn pén li.|Bà bốc một nắm muối, tôi cân thử trước rồi mới đổ vào chậu.",
   "奶奶 笑 我 像 个 科学 家， 可是 说 着 说 着， 眼睛 却 红 了。|nǎinai xiào wǒ xiàng ge kēxué jiā, kěshì shuōzhe shuōzhe, yǎnjing què hóng le.|Bà cười tôi như nhà khoa học, nhưng nói một hồi thì mắt lại đỏ hoe.",
   "今年 秋天， 我 照 着 记录 做 了 一 罐， 寄 回 了 老家。|jīnnián qiūtiān, wǒ zhàozhe jìlù zuòle yí guàn, jì huíle lǎojiā.|Mùa thu năm nay, tôi làm theo ghi chép một hũ, gửi về quê.",
   "几 天 以后， 电话 里 传 来 奶奶 的 声音： 盐 放 少 了 一点儿， 不过， 是 咱们 家 的 味道。|jǐ tiān yǐhòu, diànhuà li chuán lái nǎinai de shēngyīn: yán fàng shǎole yìdiǎnr, búguò, shì zánmen jiā de wèidào.|Mấy hôm sau, trong điện thoại vang lên giọng bà: muối hơi ít, nhưng đúng là vị nhà mình.",
   "挂 了 电话， 我 在 日历 上 写 下 了 明年 做 酱 的 日子。|guàle diànhuà, wǒ zài rìlì shang xiě xiàle míngnián zuò jiàng de rìzi.|Cúp máy, tôi ghi lên lịch ngày làm tương năm sau."
  ],
  "qs": [
   {
    "k": "mc",
    "q": "Vì sao bà không viết được công thức?",
    "o": [
     "Bà cho muối theo cảm giác tay",
     "Bà quên mất",
     "Bà muốn giữ bí mật"
    ],
    "e": [
     2
    ],
    "x": "放 多少 盐 全 凭 手 感: cho bao nhiêu là theo cảm giác tay."
   },
   {
    "k": "mc",
    "q": "Người viết làm gì khi bà bốc muối?",
    "o": [
     "Cân lại rồi mới cho vào",
     "Nếm thử",
     "Bớt đi một nửa"
    ],
    "e": [
     5
    ],
    "x": "我 就 先 称 一 称， 再 倒 进 盆 里."
   },
   {
    "k": "ds",
    "q": "奶奶 觉得 这 次 的 酱 太 咸 了。|nǎinai juéde zhè cì de jiàng tài xián le.",
    "a": false,
    "e": [
     8
    ],
    "x": "Bà nói 盐 放 少 了 一点儿: muối hơi ít, không phải quá mặn."
   },
   {
    "k": "dien",
    "q": "她 做 酱 ___ 马虎， 辣椒 要 自己 挑。|tā zuò jiàng ___ mǎhu, làjiāo yào zìjǐ tiāo.",
    "o": [
     "毫不",
     "不禁",
     "未必"
    ],
    "e": [
     1
    ],
    "x": "毫不 + tính từ, động từ: không hề."
   },
   {
    "k": "y",
    "q": "Bài viết nói về điều gì?",
    "o": [
     "Học lại món ăn của bà để giữ vị gia đình",
     "Cách bán tương ớt",
     "Vì sao người già hay yếu tay"
    ],
    "e": [
     4,
     8
    ],
    "x": "Người viết học bà từng bước và làm ra 咱们 家 的 味道."
   },
   {
    "k": "sl",
    "q": "Vì sao mắt bà đỏ hoe?",
    "o": [
     "Bà xúc động khi có người học nghề của mình",
     "Bà bị ớt làm cay mắt",
     "Bà giận người viết"
    ],
    "e": [
     3,
     6
    ],
    "x": "Tay bà đã yếu, thấy cháu cẩn thận học làm tương nên xúc động."
   }
  ]
 },
 {
  "id": "h6doc-04",
  "g": "song",
  "lv": 2,
  "t": "Chạy chậm lại",
  "hz": "慢一点儿跑",
  "chu": "Sức khỏe",
  "lines": [
   "两 年 前 体检， 医生 说 我 血压 太 高， 体重 也 超过 了 标准， 再 不 运动 就 危险 了。|liǎng nián qián tǐjiǎn, yīshēng shuō wǒ xuèyā tài gāo, tǐzhòng yě chāoguòle biāozhǔn, zài bú yùndòng jiù wēixiǎn le.|Hai năm trước khám sức khỏe, bác sĩ nói huyết áp tôi quá cao, cân nặng cũng vượt chuẩn, không vận động nữa thì nguy.",
   "我 一时 冲动， 第二 天 就 去 跑步， 而且 拼 命 追 赶 前面 的 年轻 人。|wǒ yìshí chōngdòng, dì'èr tiān jiù qù pǎobù, érqiě pīn mìng zhuī gǎn qiánmiàn de niánqīng rén.|Tôi nổi hứng nhất thời, hôm sau đi chạy luôn, lại còn cố đuổi theo mấy bạn trẻ phía trước.",
   "结果 不 到 一 周， 我 的 脚 肿 了， 只好 在家 歇 了 一 个 月。|jiéguǒ bú dào yì zhōu, wǒ de jiǎo zhǒng le, zhǐhǎo zàijiā xiēle yí ge yuè.|Kết quả chưa đến một tuần, chân tôi sưng lên, đành ở nhà nghỉ một tháng.",
   "就 在 我 快要 灰心 的 时候， 公园 里 一 位 七 十 多 岁 的 老人 启发 了 我。 他 每天 清晨 都 来， 十 年 里 从未 停 过。|jiù zài wǒ kuàiyào huīxīn de shíhou, gōngyuán li yí wèi qīshí duō suì de lǎorén qǐfāle wǒ. tā měitiān qīngchén dōu lái, shí nián li cóngwèi tíngguo.|Đúng lúc tôi sắp nản lòng, một cụ ngoài bảy mươi trong công viên đã khiến tôi ngộ ra. Sáng sớm nào cụ cũng đến, mười năm chưa từng nghỉ.",
   "他 跑 得 极 慢， 几乎 跟 走路 一样， 却 能 跑 上 整整 一 个 钟头， 脸 上 还 带 着 笑容。|tā pǎo de jí màn, jīhū gēn zǒulù yíyàng, què néng pǎo shàng zhěngzhěng yí ge zhōngtóu, liǎn shang hái dàizhe xiàoróng.|Cụ chạy cực chậm, gần như đi bộ, nhưng chạy được trọn một tiếng, trên mặt còn nở nụ cười.",
   "他 告诉 我， 跑步 不 是 跟 别人 竞争， 跑 的 时候 还 能 说话， 速度 才 适宜。|tā gàosu wǒ, pǎobù bú shì gēn biéren jìngzhēng, pǎo de shíhou hái néng shuōhuà, sùdù cái shìyí.|Cụ bảo tôi, chạy bộ không phải ganh đua với người khác, vừa chạy vừa nói chuyện được thì tốc độ mới phù hợp.",
   "我 照 他 的 办法 重新 开始， 每 次 只 比 上次 多 跑 一 百 米。|wǒ zhào tā de bànfǎ chóngxīn kāishǐ, měi cì zhǐ bǐ shàngcì duō pǎo yì bǎi mǐ.|Tôi làm theo cách của cụ, bắt đầu lại, mỗi lần chỉ chạy hơn lần trước một trăm mét.",
   "半年 以后， 我 第 一 次 跑 完 了 五 公里， 血压 也 恢复 了 正常。 检查 那 天， 医生 大吃一惊， 问 我 服用 了 什么 药。|bànnián yǐhòu, wǒ dì yī cì pǎo wánle wǔ gōnglǐ, xuèyā yě huīfùle zhèngcháng. jiǎnchá nà tiān, yīshēng dàchīyìjīng, wèn wǒ fúyòngle shénme yào.|Nửa năm sau, tôi lần đầu chạy hết năm cây số, huyết áp cũng trở lại bình thường. Hôm khám lại, bác sĩ giật mình, hỏi tôi đã uống thuốc gì.",
   "更 意外 的 是， 我 的 脾气 也 跟 着 变 好 了， 工作 再 忙 也 不 像 从前 那么 焦虑。|gèng yìwài de shì, wǒ de píqi yě gēnzhe biàn hǎo le, gōngzuò zài máng yě bú xiàng cóngqián nàme jiāolǜ.|Bất ngờ hơn, tính tình tôi cũng tốt lên theo, công việc có bận cũng không lo âu như trước.",
   "原来， 慢 并 不 等于 落后， 慢 下来， 才能 走 得 更 远。|yuánlái, màn bìng bù děngyú luòhòu, màn xiàlái, cáinéng zǒu de gèng yuǎn.|Hóa ra chậm không có nghĩa là tụt lại, chậm lại mới đi được xa hơn."
  ],
  "qs": [
   {
    "k": "mc",
    "q": "Vì sao người viết phải nghỉ một tháng?",
    "o": [
     "Chân sưng vì chạy quá sức",
     "Công việc quá bận",
     "Trời mưa suốt"
    ],
    "e": [
     1,
     2
    ],
    "x": "拼 命 追 赶 年轻 人， 结果 脚 肿 了."
   },
   {
    "k": "mc",
    "q": "Theo cụ già, tốc độ nào là phù hợp?",
    "o": [
     "Vừa chạy vừa nói chuyện được",
     "Nhanh hơn người bên cạnh",
     "Càng nhanh càng tốt"
    ],
    "e": [
     5
    ],
    "x": "跑 的 时候 还 能 说话， 速度 才 适宜."
   },
   {
    "k": "ds",
    "q": "老人 跑 得 很 快， 所以 大家 都 佩服 他。|lǎorén pǎo de hěn kuài, suǒyǐ dàjiā dōu pèifú tā.",
    "a": false,
    "e": [
     4
    ],
    "x": "他 跑 得 极 慢， 几乎 跟 走路 一样: cụ chạy cực chậm."
   },
   {
    "k": "dien",
    "q": "就 在 我 快要 ___ 的 时候， 公园 里 一 位 七 十 多 岁 的 老人 启发 了 我。|jiù zài wǒ kuàiyào ___ de shíhou, gōngyuán li yí wèi qīshí duō suì de lǎorén qǐfāle wǒ.",
    "o": [
     "灰心",
     "谦虚",
     "好奇"
    ],
    "e": [
     3
    ],
    "x": "灰心: nản lòng."
   },
   {
    "k": "y",
    "q": "Bài học chính của bài là gì?",
    "o": [
     "Chậm mà đều mới đi được xa",
     "Người già không nên chạy bộ",
     "Muốn khỏe phải thi đấu"
    ],
    "e": [
     9
    ],
    "x": "慢 下来， 才能 走 得 更 远."
   },
   {
    "k": "sl",
    "q": "Từ bài văn có thể đoán điều gì?",
    "o": [
     "Người viết vẫn tiếp tục chạy bộ",
     "Người viết đã bỏ chạy",
     "Người viết chuyển sang bơi"
    ],
    "e": [
     7,
     8
    ],
    "x": "Kết quả tốt cả về sức khỏe lẫn tính tình, nên nhiều khả năng vẫn chạy."
   }
  ]
 },
 {
  "id": "h6doc-05",
  "g": "song",
  "lv": 2,
  "t": "Tập nói \"không\"",
  "hz": "学会拒绝",
  "chu": "Giao tiếp",
  "lines": [
   "我 曾经 是 一 个 从来 不 会 说 不 的 人。|wǒ céngjīng shì yí ge cónglái bú huì shuō bù de rén.|Tôi từng là người không bao giờ biết nói không.",
   "同事 让 我 替 他 值班， 朋友 找 我 借 钱， 哪怕 心里 十分 为难， 我 也 勉强 答应。 有 一 次 我 发 着 烧， 还 陪 朋友 搬 了 一 整 天 的 家。|tóngshì ràng wǒ tì tā zhíbān, péngyou zhǎo wǒ jiè qián, nǎpà xīnlǐ shífēn wéinán, wǒ yě miǎnqiǎng dāying. yǒu yí cì wǒ fāzhe shāo, hái péi péngyou bānle yì zhěng tiān de jiā.|Đồng nghiệp nhờ trực thay, bạn hỏi vay tiền, dù trong lòng rất khó xử tôi cũng miễn cưỡng nhận lời. Có lần tôi đang sốt mà vẫn giúp bạn chuyển nhà cả ngày.",
   "我 总 担心 一旦 拒绝， 别人 就 会 对 我 失去 好感。|wǒ zǒng dānxīn yídàn jùjué, biéren jiù huì duì wǒ shīqù hǎogǎn.|Tôi luôn lo hễ từ chối thì người ta sẽ mất thiện cảm với mình.",
   "有 一 年 年底， 我 同时 帮 三 个 人 做 表格， 自己 的 报告 却 拖延 了 两 天。|yǒu yì nián niándǐ, wǒ tóngshí bāng sān ge rén zuò biǎogé, zìjǐ de bàogào què tuōyánle liǎng tiān.|Cuối một năm nọ, tôi làm bảng giúp ba người cùng lúc, còn báo cáo của mình lại trễ hai ngày.",
   "上级 当面 批评 了 我， 而 那 三 个 人 谁 也 没有 替 我 解释 一 句。|shàngjí dāngmiàn pīpíngle wǒ, ér nà sān ge rén shéi yě méiyǒu tì wǒ jiěshì yí jù.|Cấp trên phê bình tôi trước mặt, mà ba người kia chẳng ai giải thích giúp một câu.",
   "那 天 夜 里 我 反思 了 很 久， 发现 不 会 拒绝， 其实 是 不 尊重 自己 的 时间。 嘴 上 说 没关系， 心里 却 又 疲劳 又 委屈。|nà tiān yè li wǒ fǎnsīle hěn jiǔ, fāxiàn bú huì jùjué, qíshí shì bù zūnzhòng zìjǐ de shíjiān. zuǐ shang shuō méiguānxi, xīnlǐ què yòu píláo yòu wěiqu.|Đêm đó tôi ngẫm lại rất lâu, nhận ra không biết từ chối thật ra là không tôn trọng thời gian của mình. Ngoài miệng nói không sao, trong lòng lại vừa mệt vừa tủi.",
   "后来， 我 给 自己 定 了 一 条 规矩： 先 别 马上 答复， 想 一 想 再说。|hòulái, wǒ gěi zìjǐ dìngle yì tiáo guīju: xiān bié mǎshàng dáfù, xiǎng yi xiǎng zàishuō.|Về sau, tôi đặt cho mình một quy tắc: đừng trả lời ngay, nghĩ đã rồi nói.",
   "如果 确实 帮 不 了， 我 会 直接 说明 原因， 同时 提出 另外 的 办法， 比如 介绍 合适 的 人。|rúguǒ quèshí bāng bu liǎo, wǒ huì zhíjiē shuōmíng yuányīn, tóngshí tíchū lìngwài de bànfǎ, bǐrú jièshào héshì de rén.|Nếu đúng là không giúp được, tôi nói thẳng lý do, đồng thời đưa ra cách khác, như giới thiệu người phù hợp.",
   "跟 我 预料 的 不同， 几乎 没有 人 因此 生气， 反而 有 人 夸 我 可靠。|gēn wǒ yùliào de bùtóng, jīhū méiyǒu rén yīncǐ shēngqì, fǎn'ér yǒu rén kuā wǒ kěkào.|Khác với dự đoán của tôi, hầu như không ai vì thế mà giận, trái lại có người khen tôi đáng tin.",
   "因为 从 那 以后， 凡是 我 答应 的 事， 都 一定 能 做 好。|yīnwèi cóng nà yǐhòu, fánshì wǒ dāying de shì, dōu yídìng néng zuò hǎo.|Bởi từ đó, hễ việc gì tôi đã nhận là nhất định làm tốt."
  ],
  "qs": [
   {
    "k": "mc",
    "q": "Trước đây vì sao người viết không dám từ chối?",
    "o": [
     "Sợ mất thiện cảm của người khác",
     "Vì được trả tiền",
     "Vì rất rảnh"
    ],
    "e": [
     2
    ],
    "x": "总 担心 一旦 拒绝， 别人 就 会 对 我 失去 好感."
   },
   {
    "k": "mc",
    "q": "Khi không giúp được, bây giờ người viết làm gì?",
    "o": [
     "Nói rõ lý do và gợi ý cách khác",
     "Im lặng không trả lời",
     "Nhận lời rồi bỏ đó"
    ],
    "e": [
     7
    ],
    "x": "直接 说明 原因， 同时 提出 另外 的 办法."
   },
   {
    "k": "ds",
    "q": "上级 批评 他 的 时候， 那 三 个 人 都 替 他 解释 了。|shàngjí pīpíng tā de shíhou, nà sān ge rén dōu tì tā jiěshì le.",
    "a": false,
    "e": [
     4
    ],
    "x": "那 三 个 人 谁 也 没有 替 我 解释 一 句: không ai nói giúp câu nào."
   },
   {
    "k": "dien",
    "q": "哪怕 心里 十分 为难， 我 也 ___ 答应。|nǎpà xīnlǐ shífēn wéinán, wǒ yě ___ dāying.",
    "o": [
     "勉强",
     "频繁",
     "恰好"
    ],
    "e": [
     1
    ],
    "x": "勉强 答应: miễn cưỡng nhận lời."
   },
   {
    "k": "y",
    "q": "Bài viết khuyên điều gì?",
    "o": [
     "Biết từ chối đúng cách thì người khác càng tin mình",
     "Không nên giúp ai",
     "Nên nhận mọi việc"
    ],
    "e": [
     8,
     9
    ],
    "x": "Từ chối có lý do, việc đã nhận thì làm tốt, nên được khen 可靠."
   },
   {
    "k": "sl",
    "q": "Vì sao người viết được khen là đáng tin?",
    "o": [
     "Chỉ nhận việc mình làm được",
     "Luôn trả lời ngay",
     "Giúp tất cả mọi người"
    ],
    "e": [
     6,
     9
    ],
    "x": "Nghĩ trước khi nhận, đã nhận là làm tốt."
   }
  ]
 },
 {
  "id": "h6doc-06",
  "g": "hoc",
  "lv": 1,
  "t": "Đi học ở tuổi bốn mươi hai",
  "hz": "四十二岁的新生",
  "chu": "Trường học",
  "lines": [
   "开学 那 天， 保安 拦 住 了 我， 客气 地 说， 家长 请 在 外面 等。|kāixué nà tiān, bǎo'ān lán zhùle wǒ, kèqi de shuō, jiāzhǎng qǐng zài wàimiàn děng.|Hôm khai giảng, bảo vệ chặn tôi lại, lịch sự nói mời phụ huynh đợi bên ngoài.",
   "我 掏 出 录取 通知 书 给 他 看， 他 睁 大 了 眼睛， 然后 笑 着 说 了 一 声 佩服。|wǒ tāo chū lùqǔ tōngzhī shū gěi tā kàn, tā zhēng dàle yǎnjing, ránhòu xiàozhe shuōle yì shēng pèifú.|Tôi rút giấy báo nhập học ra cho xem, anh ấy tròn mắt, rồi cười nói một tiếng khâm phục.",
   "那 年 我 四 十 二 岁， 在 工厂 当 了 二 十 年 会计， 却 始终 忘 不 了 没有 念 完 的 大学。|nà nián wǒ sìshí'èr suì, zài gōngchǎng dāngle èrshí nián kuàijì, què shǐzhōng wàng buliǎo méiyǒu niàn wán de dàxué.|Năm ấy tôi bốn mươi hai tuổi, làm kế toán ở nhà máy hai mươi năm, vẫn không quên được chuyện đại học dang dở.",
   "第 一 节 课， 老师 讲 得 飞 快， 我 连 笔记 都 来不及 抄， 手 心 里 全 是 汗。|dì yī jié kè, lǎoshī jiǎng de fēi kuài, wǒ lián bǐjì dōu láibují chāo, shǒu xīn li quán shì hàn.|Tiết học đầu, thầy giảng nhanh như bay, tôi không kịp cả chép bài, lòng bàn tay toàn mồ hôi.",
   "多亏 同 宿舍 的 姑娘 们 每天 晚上 轮流 给 我 补课， 还 教 我 使用 各种 软件。 我 连 附件 都 不 会 发， 她们 也 从来 没有 嘲笑 过 我。|duōkuī tóng sùshè de gūniangmen měitiān wǎnshang lúnliú gěi wǒ bǔkè, hái jiāo wǒ shǐyòng gèzhǒng ruǎnjiàn. wǒ lián fùjiàn dōu bú huì fā, tāmen yě cónglái méiyǒu cháoxiàoguo wǒ.|May mà các cô bé cùng phòng mỗi tối thay nhau kèm tôi, còn dạy tôi dùng đủ loại phần mềm. Đến gửi tệp đính kèm tôi cũng không biết, các em chưa bao giờ cười nhạo tôi.",
   "作为 回报， 我 教 她们 做 家常 菜， 陪 她们 聊 心里 的 烦恼。|zuòwéi huíbào, wǒ jiāo tāmen zuò jiācháng cài, péi tāmen liáo xīnlǐ de fánnǎo.|Để đáp lại, tôi dạy các em nấu món cơm nhà, nghe các em tâm sự.",
   "期末 的 时候， 我 的 成绩 排 在 全 班 第 九， 女儿 专门 打电话 来 祝贺 我。 她 说， 妈妈， 你 是 我 的 榜样。|qīmò de shíhou, wǒ de chéngjì pái zài quán bān dì jiǔ, nǚ'ér zhuānmén dǎdiànhuà lái zhùhè wǒ. tā shuō, māma, nǐ shì wǒ de bǎngyàng.|Cuối kỳ, thành tích tôi xếp thứ chín cả lớp, con gái còn gọi điện riêng để chúc mừng. Con nói: mẹ là tấm gương của con.",
   "有 人 问 我， 这个 岁数 拿 到 学位 还有 什么 用处？|yǒu rén wèn wǒ, zhège suìshu ná dào xuéwèi háiyǒu shénme yòngchù?|Có người hỏi tôi, tuổi này lấy được học vị còn dùng để làm gì?",
   "我 说， 读书 未必 能 改变 我 的 职位， 但是 已经 改变 了 我 看 世界 的 眼光。|wǒ shuō, dúshū wèibì néng gǎibiàn wǒ de zhíwèi, dànshì yǐjīng gǎibiànle wǒ kàn shìjiè de yǎnguāng.|Tôi nói, đi học chưa chắc thay đổi được chức vị của tôi, nhưng đã thay đổi con mắt nhìn đời của tôi rồi.",
   "只要 还 想 学， 什么 时候 出发 都 不 算 晚。|zhǐyào hái xiǎng xué, shénme shíhou chūfā dōu bú suàn wǎn.|Chỉ cần còn muốn học, lên đường lúc nào cũng không tính là muộn."
  ],
  "qs": [
   {
    "k": "mc",
    "q": "Vì sao bảo vệ chặn người viết lại?",
    "o": [
     "Tưởng là phụ huynh",
     "Vì đến muộn",
     "Vì quên thẻ"
    ],
    "e": [
     0,
     1
    ],
    "x": "家长 请 在 外面 等: bảo vệ tưởng cô là phụ huynh."
   },
   {
    "k": "mc",
    "q": "Người viết đáp lại các bạn cùng phòng thế nào?",
    "o": [
     "Dạy nấu ăn, nghe tâm sự",
     "Trả tiền học",
     "Làm bài hộ"
    ],
    "e": [
     5
    ],
    "x": "我 教 她们 做 家常 菜， 陪 她们 聊 心里 的 烦恼."
   },
   {
    "k": "ds",
    "q": "作者 上 大学 以前 是 会计。|zuòzhě shàng dàxué yǐqián shì kuàijì.",
    "a": true,
    "e": [
     2
    ],
    "x": "在 工厂 当 了 二 十 年 会计."
   },
   {
    "k": "dien",
    "q": "同 宿舍 的 姑娘 们 每天 晚上 ___ 给 我 补课。|tóng sùshè de gūniangmen měitiān wǎnshang ___ gěi wǒ bǔkè.",
    "o": [
     "轮流",
     "垂直",
     "分期"
    ],
    "e": [
     4
    ],
    "x": "轮流: thay phiên nhau."
   },
   {
    "k": "y",
    "q": "Câu nào nói đúng ý chính?",
    "o": [
     "Muốn học thì tuổi nào cũng không muộn",
     "Học đại học để được thăng chức",
     "Người lớn tuổi khó học được"
    ],
    "e": [
     9
    ],
    "x": "只要 还 想 学， 什么 时候 出发 都 不 算 晚."
   },
   {
    "k": "sl",
    "q": "Người viết cho rằng lợi ích lớn nhất của việc học là gì?",
    "o": [
     "Nhìn cuộc sống khác đi",
     "Lương cao hơn",
     "Có nhiều bạn trẻ"
    ],
    "e": [
     8
    ],
    "x": "已经 改变 了 我 看 世界 的 眼光."
   }
  ]
 },
 {
  "id": "h6doc-07",
  "g": "hoc",
  "lv": 2,
  "t": "Mười bảy lần bị trả bài",
  "hz": "十七次拒绝",
  "chu": "Nghề viết",
  "lines": [
   "我 房间 的 墙 上 贴 着 十 七 封 信， 内容 几乎 一模一样： 很 遗憾， 您 的 稿件 不 适合 我们。|wǒ fángjiān de qiáng shang tiēzhe shíqī fēng xìn, nèiróng jīhū yìmúyíyàng: hěn yíhàn, nín de gǎojiàn bú shìhé wǒmen.|Trên tường phòng tôi dán mười bảy bức thư, nội dung gần như giống hệt: rất tiếc, bản thảo của bạn không phù hợp với chúng tôi.",
   "那 是 我 写 的 第 一 部 长 篇 小说， 花 了 三 年 时间， 修改 了 无数 遍。|nà shì wǒ xiě de dì yī bù cháng piān xiǎoshuō, huāle sān nián shíjiān, xiūgǎile wúshù biàn.|Đó là tiểu thuyết dài đầu tay của tôi, mất ba năm, sửa không biết bao lần.",
   "头 几 次 被 退 回来， 我 还 能 安慰 自己， 编辑 没有 眼光 而 已。|tóu jǐ cì bèi tuì huílai, wǒ hái néng ānwèi zìjǐ, biānjí méiyǒu yǎnguāng ér yǐ.|Mấy lần đầu bị trả về, tôi còn tự an ủi được, chẳng qua biên tập viên không có mắt nhìn.",
   "可是 到 了 第 十 次， 我 真的 有点儿 绝望 了， 甚至 想 把 稿子 全部 删 掉。|kěshì dàole dì shí cì, wǒ zhēnde yǒudiǎnr juéwàng le, shènzhì xiǎng bǎ gǎozi quánbù shān diào.|Nhưng đến lần thứ mười, tôi thật sự hơi tuyệt vọng, thậm chí muốn xóa sạch bản thảo.",
   "第 十 七 封 信 跟 以往 不同， 最后 多 了 一 行 手 写 的 字： 故事 很 动人， 可惜 开头 太 慢。|dì shíqī fēng xìn gēn yǐwǎng bùtóng, zuìhòu duōle yì xíng shǒu xiě de zì: gùshi hěn dòngrén, kěxī kāitóu tài màn.|Bức thứ mười bảy khác trước, cuối thư có thêm một dòng viết tay: truyện rất cảm động, tiếc là mở đầu quá chậm.",
   "我 对 着 那 行 字 看 了 半天， 然后 把 前 三 章 重新 读 了 一 遍。|wǒ duìzhe nà xíng zì kànle bàntiān, ránhòu bǎ qián sān zhāng chóngxīn dúle yí biàn.|Tôi nhìn dòng chữ ấy rất lâu, rồi đọc lại ba chương đầu.",
   "果然， 主角 到 第 四 十 页 才 出场， 换 了 我 也 会 失去 耐心。|guǒrán, zhǔjué dào dì sìshí yè cái chūchǎng, huànle wǒ yě huì shīqù nàixīn.|Quả nhiên, nhân vật chính đến trang bốn mươi mới xuất hiện, là tôi cũng mất kiên nhẫn.",
   "我 狠 下 心， 砍 掉 了 整整 两 章， 让 故事 从 一 场 大 火 开始。|wǒ hěn xià xīn, kǎn diàole zhěngzhěng liǎng zhāng, ràng gùshi cóng yì chǎng dà huǒ kāishǐ.|Tôi cắn răng cắt hẳn hai chương, để truyện bắt đầu từ một trận cháy lớn.",
   "三 个 月 以后， 出版 社 打 来 电话， 说 他们 决定 发行 这 本 书。|sān ge yuè yǐhòu, chūbǎn shè dǎ lái diànhuà, shuō tāmen juédìng fāxíng zhè běn shū.|Ba tháng sau, nhà xuất bản gọi điện, nói họ quyết định phát hành cuốn sách.",
   "如今 书 已经 印 了 五 次， 那 十 七 封 信 我 仍旧 舍不得 扔 掉。|rújīn shū yǐjīng yìnle wǔ cì, nà shíqī fēng xìn wǒ réngjiù shěbude rēng diào.|Nay sách đã in năm lần, mười bảy bức thư ấy tôi vẫn không nỡ vứt.",
   "它们 提醒 我， 拒绝 有时候 也 是 一 种 指 点， 关键 看 你 听 不 听 得 进去。|tāmen tíxǐng wǒ, jùjué yǒushíhou yě shì yì zhǒng zhǐ diǎn, guānjiàn kàn nǐ tīng bu tīng de jìnqu.|Chúng nhắc tôi rằng lời từ chối đôi khi cũng là sự chỉ bảo, quan trọng là mình có nghe lọt không."
  ],
  "qs": [
   {
    "k": "mc",
    "q": "Bức thư thứ mười bảy khác ở chỗ nào?",
    "o": [
     "Có thêm một dòng góp ý viết tay",
     "Nhận đăng ngay",
     "Dài hơn các bức khác"
    ],
    "e": [
     4
    ],
    "x": "最后 多 了 一 行 手 写 的 字: cuối thư có lời góp ý."
   },
   {
    "k": "mc",
    "q": "Người viết sửa truyện thế nào?",
    "o": [
     "Cắt hai chương, đưa trận cháy lên đầu",
     "Viết thêm hai chương",
     "Đổi nhân vật chính"
    ],
    "e": [
     7
    ],
    "x": "砍 掉 了 整整 两 章， 让 故事 从 一 场 大 火 开始."
   },
   {
    "k": "ds",
    "q": "书 出版 以后， 作者 把 那些 信 都 扔 了。|shū chūbǎn yǐhòu, zuòzhě bǎ nàxiē xìn dōu rēng le.",
    "a": false,
    "e": [
     9
    ],
    "x": "那 十 七 封 信 我 仍旧 舍不得 扔 掉: vẫn giữ."
   },
   {
    "k": "dien",
    "q": "到 了 第 十 次， 我 真的 有点儿 ___ 了。|dàole dì shí cì, wǒ zhēnde yǒudiǎnr ___ le.",
    "o": [
     "绝望",
     "痛快",
     "自豪"
    ],
    "e": [
     3
    ],
    "x": "绝望: tuyệt vọng, hợp với việc muốn xóa bản thảo."
   },
   {
    "k": "y",
    "q": "Bài viết muốn nói điều gì?",
    "o": [
     "Lời từ chối cũng có thể giúp ta tiến bộ",
     "Biên tập viên thường sai",
     "Viết văn không cần sửa"
    ],
    "e": [
     10
    ],
    "x": "拒绝 有时候 也 是 一 种 指 点."
   },
   {
    "k": "sl",
    "q": "Vì sao trước đó người viết không thấy lỗi của truyện?",
    "o": [
     "Nghĩ lỗi nằm ở biên tập viên",
     "Không đọc được thư",
     "Chưa viết xong"
    ],
    "e": [
     2,
     6
    ],
    "x": "Mấy lần đầu chỉ tự an ủi 编辑 没有 眼光, đến khi có góp ý mới đọc lại."
   }
  ]
 },
 {
  "id": "h6doc-08",
  "g": "hoc",
  "lv": 1,
  "t": "Việc khó làm trước",
  "hz": "先做最难的事",
  "chu": "Phương pháp",
  "lines": [
   "你 有 没有 这样 的 经历： 忙 了 一 整 天， 最 重要 的 那 件 事 却 一点儿 都 没 动？|nǐ yǒu méiyǒu zhèyàng de jīnglì: mángle yì zhěng tiān, zuì zhòngyào de nà jiàn shì què yìdiǎnr dōu méi dòng?|Bạn đã bao giờ thế này chưa: bận cả ngày mà việc quan trọng nhất thì chưa động đến chút nào?",
   "很 多 人 习惯 先 回复 消息、 整理 文件， 把 困难 的 任务 留 到 最后。 小 事 容易 处理， 又 能 马上 看到 成效， 让 人 心里 很 踏实。|hěn duō rén xíguàn xiān huífù xiāoxi, zhěnglǐ wénjiàn, bǎ kùnnan de rènwu liú dào zuìhòu. xiǎo shì róngyì chǔlǐ, yòu néng mǎshàng kàndào chéngxiào, ràng rén xīnlǐ hěn tāshi.|Nhiều người quen trả lời tin nhắn, sắp xếp tài liệu trước, để việc khó đến cuối. Việc nhỏ dễ xử lý, lại thấy ngay kết quả, khiến người ta yên lòng.",
   "看似 效率 很 高， 其实 是 在 逃避。|kànsì xiàolǜ hěn gāo, qíshí shì zài táobì.|Trông có vẻ hiệu quả rất cao, thật ra là đang trốn tránh.",
   "等到 下午， 精力 消耗 得 差不多 了， 面对 难题 只 会 更加 焦虑。|děngdào xiàwǔ, jīnglì xiāohào de chàbuduō le, miànduì nántí zhǐ huì gèngjiā jiāolǜ.|Đến chiều, sức lực tiêu hao gần hết, đối mặt việc khó chỉ càng lo âu.",
   "有 一 种 简单 的 方法： 每天 上班 以后， 先 花 一 个 半 小时 做 最 难 的 事， 其间 不 看 手机， 也 不 打开 邮箱。|yǒu yì zhǒng jiǎndān de fāngfǎ: měitiān shàngbān yǐhòu, xiān huā yí ge bàn xiǎoshí zuò zuì nán de shì, qíjiān bú kàn shǒujī, yě bù dǎkāi yóuxiāng.|Có một cách đơn giản: mỗi ngày đi làm, trước hết dành một tiếng rưỡi làm việc khó nhất, trong lúc đó không xem điện thoại, cũng không mở hòm thư.",
   "刚 开始 也许 很 难 专注， 可以 把 任务 划分 成 几 个 小 步骤， 一 步 一 步 地 完成。 每 完成 一 步， 就 给 自己 一点儿 小 小 的 奖励。|gāng kāishǐ yěxǔ hěn nán zhuānzhù, kěyǐ bǎ rènwu huàfēn chéng jǐ ge xiǎo bùzhòu, yí bù yi bù de wánchéng. měi wánchéng yí bù, jiù gěi zìjǐ yìdiǎnr xiǎo xiǎo de jiǎnglì.|Lúc đầu có thể khó tập trung, hãy chia việc thành mấy bước nhỏ, làm từng bước một. Xong mỗi bước thì tự thưởng cho mình một chút.",
   "坚持 两 周， 你 就 会 发现， 剩 下 的 事情 无论 有 多少， 心里 都 是 轻松 的。|jiānchí liǎng zhōu, nǐ jiù huì fāxiàn, shèng xià de shìqing wúlùn yǒu duōshao, xīnlǐ dōu shì qīngsōng de.|Kiên trì hai tuần, bạn sẽ thấy việc còn lại dù nhiều đến đâu, trong lòng vẫn nhẹ nhõm.",
   "当然， 这个 方法 未必 适合 每 一 个 人。|dāngrán, zhège fāngfǎ wèibì shìhé měi yí ge rén.|Tất nhiên, cách này chưa chắc hợp với mọi người.",
   "有的 人 晚上 头脑 才 最 清醒， 那 就 把 难 事 安排 在 晚上。|yǒude rén wǎnshang tóunǎo cái zuì qīngxǐng, nà jiù bǎ nán shì ānpái zài wǎnshang.|Có người buổi tối đầu óc mới tỉnh táo nhất, vậy hãy xếp việc khó vào buổi tối.",
   "关键 不 是 几 点， 而 是 把 最好 的 时间 留 给 最 重要 的 事。|guānjiàn bú shì jǐ diǎn, ér shì bǎ zuìhǎo de shíjiān liú gěi zuì zhòngyào de shì.|Mấu chốt không ở mấy giờ, mà ở chỗ dành thời gian tốt nhất cho việc quan trọng nhất."
  ],
  "qs": [
   {
    "k": "mc",
    "q": "Theo bài, làm việc dễ trước thật ra là gì?",
    "o": [
     "Trốn tránh việc khó",
     "Cách làm hiệu quả nhất",
     "Tiết kiệm sức"
    ],
    "e": [
     1,
     2
    ],
    "x": "看似 效率 很 高， 其实 是 在 逃避."
   },
   {
    "k": "mc",
    "q": "Trong một tiếng rưỡi đầu nên tránh điều gì?",
    "o": [
     "Xem điện thoại, mở hòm thư",
     "Chia nhỏ công việc",
     "Uống nước"
    ],
    "e": [
     4
    ],
    "x": "其间 不 看 手机， 也 不 打开 邮箱."
   },
   {
    "k": "ds",
    "q": "作者 认为 所有 人 都 应该 早上 做 难 事。|zuòzhě rènwéi suǒyǒu rén dōu yīnggāi zǎoshang zuò nán shì.",
    "a": false,
    "e": [
     7,
     8
    ],
    "x": "未必 适合 每 一 个 人: ai tỉnh táo buổi tối thì làm buổi tối."
   },
   {
    "k": "dien",
    "q": "可以 把 任务 ___ 成 几 个 小 步骤。|kěyǐ bǎ rènwu ___ chéng jǐ ge xiǎo bùzhòu.",
    "o": [
     "划分",
     "淘汰",
     "撤销"
    ],
    "e": [
     5
    ],
    "x": "划分 成……: chia thành."
   },
   {
    "k": "y",
    "q": "Ý chính của bài là gì?",
    "o": [
     "Dành thời gian tốt nhất cho việc quan trọng nhất",
     "Nên trả lời tin nhắn ngay",
     "Phải làm việc cả ngày"
    ],
    "e": [
     9
    ],
    "x": "把 最好 的 时间 留 给 最 重要 的 事."
   },
   {
    "k": "sl",
    "q": "Một người tỉnh táo nhất lúc chín giờ tối nên làm gì?",
    "o": [
     "Để việc khó đến lúc đó",
     "Dậy từ năm giờ sáng làm việc khó",
     "Bỏ việc khó đi"
    ],
    "e": [
     8
    ],
    "x": "有的 人 晚上 头脑 才 最 清醒， 那 就 把 难 事 安排 在 晚上."
   }
  ]
 },
 {
  "id": "h6doc-09",
  "g": "hoc",
  "lv": 2,
  "t": "Một năm làm việc từ xa",
  "hz": "在家上班的一年",
  "chu": "Công việc",
  "lines": [
   "去年 公司 允许 员工 远程 办公， 我 高兴 得 差点儿 跳 起来。|qùnián gōngsī yǔnxǔ yuángōng yuǎnchéng bàngōng, wǒ gāoxìng de chàdiǎnr tiào qǐlai.|Năm ngoái công ty cho nhân viên làm việc từ xa, tôi mừng suýt nhảy lên.",
   "不用 挤 地铁， 不用 打卡， 我 睡 到 八 点 五 十， 不 洗 脸 就 开会 了。|búyòng jǐ dìtiě, búyòng dǎkǎ, wǒ shuì dào bā diǎn wǔshí, bù xǐ liǎn jiù kāihuì le.|Không phải chen tàu điện ngầm, không phải chấm công, tôi ngủ đến tám giờ năm mươi, chưa rửa mặt đã họp luôn.",
   "可是 不 到 两 个 月， 麻烦 就 接连 出现 了。|kěshì bú dào liǎng ge yuè, máfan jiù jiēlián chūxiàn le.|Nhưng chưa đến hai tháng, rắc rối liên tiếp xuất hiện.",
   "工作 和 生活 混 在 一起， 夜 里 十 一 点， 手机 还 不时 地 响。|gōngzuò hé shēnghuó hùn zài yìqǐ, yè li shíyī diǎn, shǒujī hái bùshí de xiǎng.|Công việc và cuộc sống lẫn vào nhau, mười một giờ đêm điện thoại vẫn chốc chốc lại kêu.",
   "我 每天 对 着 屏幕， 除了 送 外卖 的 小 哥， 几乎 没有 机会 跟 人 当面 说话， 越 来 越 孤独。 有 一 天 我 忽然 发现， 自己 已经 一 周 没有 下 过 楼。|wǒ měitiān duìzhe píngmù, chúle sòng wàimài de xiǎo gē, jīhū méiyǒu jīhuì gēn rén dāngmiàn shuōhuà, yuè lái yuè gūdú. yǒu yì tiān wǒ hūrán fāxiàn, zìjǐ yǐjīng yì zhōu méiyǒu xiàguo lóu.|Ngày nào tôi cũng đối diện màn hình, ngoài anh giao đồ ăn, gần như không có dịp nói chuyện trực tiếp với ai, ngày càng cô đơn. Có hôm tôi chợt nhận ra mình đã một tuần không xuống nhà.",
   "后来， 我 给 自己 制定 了 几 条 规矩。|hòulái, wǒ gěi zìjǐ zhìdìngle jǐ tiáo guīju.|Về sau, tôi đặt cho mình vài quy tắc.",
   "早上 照 常 换 衣服， 下 楼 走 十 分钟， 再 上 楼 开始 工作， 就 当 是 上班 的 路程。|zǎoshang zhào cháng huàn yīfu, xià lóu zǒu shí fēnzhōng, zài shàng lóu kāishǐ gōngzuò, jiù dāng shì shàngbān de lùchéng.|Sáng vẫn thay quần áo như thường, xuống lầu đi bộ mười phút rồi lên bắt đầu làm việc, coi như quãng đường đi làm.",
   "晚上 七 点 一 到， 电脑 关机， 工作 用 的 手机 放 进 柜子 里。 同事 们 起初 不 习惯， 后来 也 都 理解 了。|wǎnshang qī diǎn yí dào, diànnǎo guānjī, gōngzuò yòng de shǒujī fàng jìn guìzi li. tóngshìmen qǐchū bù xíguàn, hòulái yě dōu lǐjiě le.|Đúng bảy giờ tối, tắt máy tính, điện thoại công việc cất vào tủ. Đồng nghiệp ban đầu không quen, về sau cũng đều hiểu.",
   "每 周 三， 我 还 约 几 位 同 行 去 咖啡 店， 各 忙 各 的， 累 了 就 聊 几 句。|měi zhōu sān, wǒ hái yuē jǐ wèi tóng háng qù kāfēi diàn, gè máng gè de, lèile jiù liáo jǐ jù.|Thứ tư hằng tuần, tôi còn hẹn vài người cùng ngành ra quán cà phê, ai làm việc nấy, mệt thì tán gẫu vài câu.",
   "如今， 我 的 工作 效率 比 在 办公室 时 提高 了 不 少。|rújīn, wǒ de gōngzuò xiàolǜ bǐ zài bàngōngshì shí tígāole bù shǎo.|Nay hiệu suất làm việc của tôi cao hơn hồi ở văn phòng không ít.",
   "自由 当然 可 贵， 但是 没有 约束 的 自由， 很 容易 变成 混乱。|zìyóu dāngrán kě guì, dànshì méiyǒu yuēshù de zìyóu, hěn róngyì biànchéng hùnluàn.|Tự do đương nhiên đáng quý, nhưng tự do không có ràng buộc rất dễ biến thành hỗn loạn."
  ],
  "qs": [
   {
    "k": "mc",
    "q": "Vấn đề nào xuất hiện sau hai tháng?",
    "o": [
     "Công việc lẫn vào cuộc sống, thấy cô đơn",
     "Lương bị giảm",
     "Máy tính hay hỏng"
    ],
    "e": [
     3,
     4
    ],
    "x": "工作 和 生活 混 在 一起 và 越 来 越 孤独."
   },
   {
    "k": "mc",
    "q": "Người viết đi bộ mười phút buổi sáng để làm gì?",
    "o": [
     "Thay cho quãng đường đi làm",
     "Mua đồ ăn sáng",
     "Dắt chó đi dạo"
    ],
    "e": [
     6
    ],
    "x": "就 当 是 上班 的 路程."
   },
   {
    "k": "ds",
    "q": "晚上 七 点 以后， 作者 还 继续 回复 工作 消息。|wǎnshang qī diǎn yǐhòu, zuòzhě hái jìxù huífù gōngzuò xiāoxi.",
    "a": false,
    "e": [
     7
    ],
    "x": "七 点 一 到， 电脑 关机， 工作 手机 放 进 柜子 里."
   },
   {
    "k": "dien",
    "q": "手机 还 ___ 地 响。|shǒujī hái ___ de xiǎng.",
    "o": [
     "不时",
     "难免",
     "为止"
    ],
    "e": [
     3
    ],
    "x": "不时 地: chốc chốc, thỉnh thoảng lại."
   },
   {
    "k": "y",
    "q": "Bài viết rút ra điều gì?",
    "o": [
     "Tự do cần đi cùng kỷ luật",
     "Không nên làm việc từ xa",
     "Làm ở văn phòng luôn tốt hơn"
    ],
    "e": [
     10
    ],
    "x": "没有 约束 的 自由， 很 容易 变成 混乱."
   },
   {
    "k": "sl",
    "q": "Vì sao người viết hẹn đồng nghiệp cùng ngành ra quán?",
    "o": [
     "Để bớt cô đơn",
     "Để bán hàng",
     "Để tìm việc mới"
    ],
    "e": [
     4,
     8
    ],
    "x": "Trước đó hầu như không nói chuyện trực tiếp với ai."
   }
  ]
 },
 {
  "id": "h6doc-10",
  "g": "hoc",
  "lv": 1,
  "t": "Quyển sổ ghi lỗi",
  "hz": "错误笔记本",
  "chu": "Học tiếng",
  "lines": [
   "我 学 中文 的 第 一 年， 最 怕 的 就是 开 口 说话。|wǒ xué Zhōngwén de dì yī nián, zuì pà de jiùshì kāi kǒu shuōhuà.|Năm đầu học tiếng Trung, tôi sợ nhất là mở miệng nói.",
   "有 一 回， 我 想 夸奖 一 位 阿姨 的 饺子， 结果 声调 一 错， 说 成 了 睡觉。|yǒu yì huí, wǒ xiǎng kuājiǎng yí wèi āyí de jiǎozi, jiéguǒ shēngdiào yí cuò, shuō chéngle shuìjiào.|Có lần tôi muốn khen sủi cảo của một cô, kết quả sai thanh điệu, nói thành đi ngủ.",
   "所有 的 人 都 大 笑 起来， 我 尴尬 得 脸 都 红 了。|suǒyǒu de rén dōu dà xiào qǐlai, wǒ gāngà de liǎn dōu hóng le.|Mọi người đều cười ồ lên, tôi ngượng đỏ cả mặt.",
   "回家 以后， 我 买 了 一 个 本子， 把 这个 错误 写 在 第 一 页， 旁边 还 画 了 一 个 睡 在 枕头 上 的 饺子。|huíjiā yǐhòu, wǒ mǎile yí ge běnzi, bǎ zhège cuòwù xiě zài dì yī yè, pángbiān hái huàle yí ge shuì zài zhěntou shang de jiǎozi.|Về nhà, tôi mua một quyển sổ, viết lỗi này vào trang đầu, bên cạnh còn vẽ một cái sủi cảo ngủ trên gối.",
   "从 那 以后， 每 犯 一 个 错， 我 就 记 一 条， 写 清楚 场合、 原 话 和 正确 的 说法。|cóng nà yǐhòu, měi fàn yí ge cuò, wǒ jiù jì yì tiáo, xiě qīngchu chǎnghé, yuán huà hé zhèngquè de shuōfǎ.|Từ đó, cứ mắc một lỗi là tôi ghi một mục, viết rõ hoàn cảnh, câu nguyên văn và cách nói đúng.",
   "慢 慢 地， 我 不 再 害怕 出 错， 反而 有点儿 期待， 因为 本子 又 能 添 上 有趣 的 一 页。 朋友 们 知道 以后， 还 主动 帮 我 纠正， 给 本子 提供 新 的 材料。|mànmàn de, wǒ bú zài hàipà chū cuò, fǎn'ér yǒudiǎnr qīdài, yīnwèi běnzi yòu néng tiān shang yǒuqù de yí yè. péngyoumen zhīdào yǐhòu, hái zhǔdòng bāng wǒ jiūzhèng, gěi běnzi tígōng xīn de cáiliào.|Dần dần, tôi không còn sợ sai nữa, trái lại hơi mong chờ, vì quyển sổ lại thêm được một trang thú vị. Bạn bè biết chuyện còn chủ động sửa giúp, cung cấp chất liệu mới cho quyển sổ.",
   "每 个 周末， 我 都 把 当 周 的 错误 大 声 朗读 一 遍， 再 用 它们 编 一 个 小 故事。|měi ge zhōumò, wǒ dōu bǎ dāng zhōu de cuòwù dà shēng lǎngdú yí biàn, zài yòng tāmen biān yí ge xiǎo gùshi.|Cuối tuần nào tôi cũng đọc to các lỗi trong tuần một lượt, rồi dùng chúng bịa một câu chuyện nhỏ.",
   "两 年 下来， 我 一共 记 了 八 百 多 条， 相同 的 错误 却 越 来 越 少。|liǎng nián xiàlái, wǒ yígòng jìle bā bǎi duō tiáo, xiāngtóng de cuòwù què yuè lái yuè shǎo.|Hai năm trôi qua, tôi ghi tổng cộng hơn tám trăm mục, nhưng lỗi lặp lại ngày càng ít.",
   "前 几 天， 那 位 阿姨 听 我 讲 完 一 个 笑话， 惊讶 地 问： 你 是不是 在 中国 长 大 的？|qián jǐ tiān, nà wèi āyí tīng wǒ jiǎng wán yí ge xiàohua, jīngyà de wèn: nǐ shìbushì zài Zhōngguó zhǎng dà de?|Mấy hôm trước, cô ấy nghe tôi kể xong một chuyện cười, ngạc nhiên hỏi: có phải cháu lớn lên ở Trung Quốc không?",
   "我 笑 着 翻 开 第 一 页， 给 她 看 了 那个 睡觉 的 饺子。|wǒ xiàozhe fān kāi dì yī yè, gěi tā kànle nàge shuìjiào de jiǎozi.|Tôi cười, mở trang đầu tiên, cho cô xem cái sủi cảo đang ngủ ấy."
  ],
  "qs": [
   {
    "k": "mc",
    "q": "Người viết đã nói nhầm từ gì?",
    "o": [
     "Sủi cảo thành đi ngủ",
     "Đi ngủ thành ăn cơm",
     "Khen thành chê"
    ],
    "e": [
     1
    ],
    "x": "想 夸奖 饺子， 结果 说 成 了 睡觉: 饺子 jiǎozi và 睡觉 shuìjiào, sai thanh điệu."
   },
   {
    "k": "mc",
    "q": "Mỗi mục trong sổ ghi những gì?",
    "o": [
     "Hoàn cảnh, câu nguyên văn, cách nói đúng",
     "Chỉ ghi từ mới",
     "Tên người nghe"
    ],
    "e": [
     4
    ],
    "x": "写 清楚 场合、 原 话 和 正确 的 说法."
   },
   {
    "k": "ds",
    "q": "两 年 以后， 作者 还是 常常 犯 相同 的 错误。|liǎng nián yǐhòu, zuòzhě háishi chángcháng fàn xiāngtóng de cuòwù.",
    "a": false,
    "e": [
     7
    ],
    "x": "相同 的 错误 却 越 来 越 少: lỗi lặp lại ngày càng ít."
   },
   {
    "k": "dien",
    "q": "所有 的 人 都 大 笑 起来， 我 ___ 得 脸 都 红 了。|suǒyǒu de rén dōu dà xiào qǐlai, wǒ ___ de liǎn dōu hóng le.",
    "o": [
     "尴尬",
     "清淡",
     "坚固"
    ],
    "e": [
     2
    ],
    "x": "尴尬: ngượng, khó xử."
   },
   {
    "k": "y",
    "q": "Bài viết muốn nói điều gì?",
    "o": [
     "Lỗi sai được ghi lại sẽ thành bài học",
     "Không nên nói khi chưa giỏi",
     "Học tiếng Trung rất khó"
    ],
    "e": [
     5,
     7
    ],
    "x": "Ghi lỗi giúp người viết hết sợ và bớt lặp lại lỗi."
   },
   {
    "k": "sl",
    "q": "Câu hỏi của cô ở cuối bài cho thấy điều gì?",
    "o": [
     "Người viết nói tiếng Trung rất tự nhiên",
     "Người viết là người Trung Quốc",
     "Cô quên người viết"
    ],
    "e": [
     8
    ],
    "x": "Cô ngạc nhiên hỏi có phải lớn lên ở Trung Quốc: ý là nói rất giỏi."
   }
  ]
 },
 {
  "id": "h6doc-11",
  "g": "xa",
  "lv": 2,
  "t": "Thư viện không đóng cửa",
  "hz": "不关门的图书馆",
  "chu": "Phố phường",
  "lines": [
   "我 家 附近 有 一 家 二 十 四 小时 开放 的 小 图书馆， 面积 不 到 八 十 平方米。|wǒ jiā fùjìn yǒu yì jiā èrshísì xiǎoshí kāifàng de xiǎo túshūguǎn, miànjī bú dào bāshí píngfāngmǐ.|Gần nhà tôi có một thư viện nhỏ mở cửa suốt hai mươi bốn giờ, rộng chưa đến tám mươi mét vuông.",
   "起初 很 多 居民 质疑， 深夜 谁 会 来 看 书， 这 不 是 浪费 电 吗？|qǐchū hěn duō jūmín zhìyí, shēnyè shéi huì lái kàn shū, zhè bú shì làngfèi diàn ma?|Ban đầu nhiều cư dân nghi ngờ, đêm khuya ai đến đọc sách, chẳng phải lãng phí điện sao?",
   "为了 写 一 篇 报道， 我 在 那里 待 了 整整 一 夜。|wèile xiě yì piān bàodào, wǒ zài nàlǐ dāile zhěngzhěng yí yè.|Để viết một bài báo, tôi đã ở đó trọn một đêm.",
   "晚上 十 一 点， 座位 上 大多 是 准备 考试 的 学生。 他们 低 着 头， 屋子 里 只 听 得 见 翻 书 的 声音。|wǎnshang shíyī diǎn, zuòwèi shang dàduō shì zhǔnbèi kǎoshì de xuésheng. tāmen dīzhe tóu, wūzi li zhǐ tīng de jiàn fān shū de shēngyīn.|Mười một giờ đêm, ngồi trên ghế phần lớn là học sinh ôn thi. Họ cúi đầu, trong phòng chỉ nghe tiếng lật sách.",
   "过 了 零 点， 进来 一 位 刚 下班 的 护士， 她 说 回家 以前 想 安静 地 坐 一会儿。|guòle líng diǎn, jìnlai yí wèi gāng xiàbān de hùshi, tā shuō huíjiā yǐqián xiǎng ānjìng de zuò yíhuìr.|Quá nửa đêm, một cô y tá vừa tan ca bước vào, cô nói trước khi về nhà muốn ngồi yên một lát.",
   "凌晨 两 点， 一 位 出租车 司机 一边 喝 热 水， 一边 翻 看 历史 杂志。|língchén liǎng diǎn, yí wèi chūzūchē sījī yìbiān hē rè shuǐ, yìbiān fān kàn lìshǐ zázhì.|Hai giờ sáng, một bác tài taxi vừa uống nước nóng vừa lật xem tạp chí lịch sử.",
   "四 点 左右， 外面 下 起 了 大 雨， 一 位 清洁 工人 推 门 进来 避 雨， 管理 员 马上 给 他 搬 了 椅子。|sì diǎn zuǒyòu, wàimiàn xià qǐle dà yǔ, yí wèi qīngjié gōngrén tuī mén jìnlai bì yǔ, guǎnlǐ yuán mǎshàng gěi tā bānle yǐzi.|Khoảng bốn giờ, ngoài trời mưa to, một công nhân vệ sinh đẩy cửa vào trú mưa, người quản lý lập tức mang ghế cho ông.",
   "天 亮 以前， 这里 一共 来 过 三 十 六 个 人， 借 走 了 十 一 本 书。 有 人 只 待 了 片刻， 也 有 人 一直 坐 到 清晨。|tiān liàng yǐqián, zhèlǐ yígòng láiguo sānshíliù ge rén, jiè zǒule shíyī běn shū. yǒu rén zhǐ dāile piànkè, yě yǒu rén yìzhí zuò dào qīngchén.|Trước khi trời sáng, có tất cả ba mươi sáu người ghé, mượn đi mười một cuốn sách. Có người chỉ ghé một lát, cũng có người ngồi mãi đến sáng sớm.",
   "管理 员 对 我 说， 有些 价值 是 无法 用 数字 衡量 的。|guǎnlǐ yuán duì wǒ shuō, yǒuxiē jiàzhí shì wúfǎ yòng shùzì héngliáng de.|Người quản lý nói với tôi, có những giá trị không thể đo bằng con số.",
   "回家 的 路上， 我 回头 看 了 一 眼， 那 扇 窗口 依旧 亮 着， 像 一 座 小 小 的 灯 塔。|huíjiā de lùshang, wǒ huítóu kànle yì yǎn, nà shàn chuāngkǒu yījiù liàngzhe, xiàng yí zuò xiǎo xiǎo de dēng tǎ.|Trên đường về, tôi ngoảnh lại nhìn, ô cửa ấy vẫn sáng, như một ngọn hải đăng nho nhỏ."
  ],
  "qs": [
   {
    "k": "mc",
    "q": "Ban đầu cư dân lo điều gì?",
    "o": [
     "Lãng phí điện",
     "Ồn ào",
     "Mất sách"
    ],
    "e": [
     1
    ],
    "x": "这 不 是 浪费 电 吗？"
   },
   {
    "k": "mc",
    "q": "Vì sao người công nhân vệ sinh vào thư viện?",
    "o": [
     "Trú mưa",
     "Trả sách",
     "Quét dọn"
    ],
    "e": [
     6
    ],
    "x": "外面 下 起 了 大 雨， 推 门 进来 避 雨."
   },
   {
    "k": "ds",
    "q": "作者 去 那里 是 为了 准备 考试。|zuòzhě qù nàlǐ shì wèile zhǔnbèi kǎoshì.",
    "a": false,
    "e": [
     2
    ],
    "x": "为了 写 一 篇 报道: đến để viết bài báo."
   },
   {
    "k": "dien",
    "q": "___ 很 多 居民 质疑， 深夜 谁 会 来 看 书。|___ hěn duō jūmín zhìyí, shēnyè shéi huì lái kàn shū.",
    "o": [
     "起初",
     "日后",
     "一律"
    ],
    "e": [
     1
    ],
    "x": "起初: ban đầu, sau đó sự việc có thể khác đi."
   },
   {
    "k": "y",
    "q": "Bài viết muốn nói điều gì?",
    "o": [
     "Thư viện nhỏ là nơi ấm áp cho người thức đêm",
     "Thư viện nên thu phí",
     "Người trẻ không còn đọc sách"
    ],
    "e": [
     4,
     8
    ],
    "x": "Mỗi người đến vì một lý do, giá trị ấy 无法 用 数字 衡量."
   },
   {
    "k": "sl",
    "q": "Hình ảnh ngọn hải đăng ở cuối bài có ý gì?",
    "o": [
     "Thư viện đem lại sự ấm áp trong đêm",
     "Thư viện ở gần biển",
     "Đèn thư viện quá sáng"
    ],
    "e": [
     9
    ],
    "x": "像 一 座 小 小 的 灯 塔: như ngọn đèn chỉ đường cho người đi đêm."
   }
  ]
 },
 {
  "id": "h6doc-12",
  "g": "xa",
  "lv": 1,
  "t": "Bánh mì tám giờ tối",
  "hz": "晚上八点的面包",
  "chu": "Tiêu dùng",
  "lines": [
   "每天 晚上 八 点， 街 角 的 面包 店 门口 都 会 排 起 长 队。|měitiān wǎnshang bā diǎn, jiē jiǎo de miànbāo diàn ménkǒu dōu huì pái qǐ cháng duì.|Tám giờ tối hằng ngày, trước cửa tiệm bánh ở góc phố luôn xếp hàng dài.",
   "人 们 等 的 不 是 新款 蛋糕， 而 是 当天 剩余 的 面包。|rénmen děng de bú shì xīnkuǎn dàngāo, ér shì dàngtiān shèngyú de miànbāo.|Người ta đợi không phải bánh kiểu mới mà là bánh còn lại trong ngày.",
   "店 员 把 它们 随意 装 进 纸 袋， 每 袋 只 卖 十 五 块， 只有 原来 价格 的 三 分 之 一。|diàn yuán bǎ tāmen suíyì zhuāng jìn zhǐ dài, měi dài zhǐ mài shíwǔ kuài, zhǐyǒu yuánlái jiàgé de sān fēn zhī yī.|Nhân viên bỏ ngẫu nhiên vào túi giấy, mỗi túi chỉ bán mười lăm tệ, bằng một phần ba giá gốc.",
   "买 之前， 谁 也 不 知道 袋子 里 究竟 有 什么。|mǎi zhīqián, shéi yě bù zhīdào dàizi li jiūjìng yǒu shénme.|Trước khi mua, không ai biết trong túi rốt cuộc có gì.",
   "有 人 拿 到 了 最 爱 的 巧克力 面包， 像 中奖 一样 高兴。 也 有 人 打开 一 看， 全 是 自己 不 爱 吃 的， 只好 跟 同伴 交换。|yǒu rén ná dàole zuì ài de qiǎokèlì miànbāo, xiàng zhòngjiǎng yíyàng gāoxìng. yě yǒu rén dǎkāi yí kàn, quán shì zìjǐ bú ài chī de, zhǐhǎo gēn tóngbàn jiāohuàn.|Có người được bánh sô cô la thích nhất, vui như trúng thưởng. Cũng có người mở ra thấy toàn thứ mình không thích, đành đổi với bạn đi cùng.",
   "以前， 这些 卖 不 完 的 食物 只能 扔 掉， 老板 既 心疼 又 没有 办法。 夏天 天气 炎热， 蛋糕 更 容易 变质。|yǐqián, zhèxiē mài bù wán de shíwù zhǐnéng rēng diào, lǎobǎn jì xīnténg yòu méiyǒu bànfǎ. xiàtiān tiānqì yánrè, dàngāo gèng róngyì biànzhì.|Trước đây, đồ ăn bán không hết chỉ có thể vứt đi, ông chủ vừa xót vừa không biết làm sao. Mùa hè nóng nực, bánh ngọt càng dễ hỏng.",
   "自从 推行 了 这 种 办法， 店 里 每 个 月 少 浪费 两 百 多 公斤 粮食， 收益 也 增加 了。 附近 几 家 店铺 看到 成效， 也 开始 模仿。|zìcóng tuīxíngle zhè zhǒng bànfǎ, diàn li měi ge yuè shǎo làngfèi liǎng bǎi duō gōngjīn liángshi, shōuyì yě zēngjiā le. fùjìn jǐ jiā diànpù kàndào chéngxiào, yě kāishǐ mófǎng.|Từ khi áp dụng cách này, mỗi tháng tiệm bớt lãng phí hơn hai trăm cân lương thực, doanh thu cũng tăng. Mấy cửa tiệm gần đó thấy hiệu quả cũng bắt đầu làm theo.",
   "不过 也 有 人 提醒， 便宜 不 等于 应该 多 买。|búguò yě yǒu rén tíxǐng, piányi bù děngyú yīnggāi duō mǎi.|Nhưng cũng có người nhắc, rẻ không có nghĩa là nên mua nhiều.",
   "如果 买 回家 吃 不 完， 只是 把 浪费 从 店 里 转移 到 了 家里。|rúguǒ mǎi huíjiā chī bu wán, zhǐshì bǎ làngfèi cóng diàn li zhuǎnyí dàole jiālǐ.|Nếu mua về ăn không hết thì chỉ là chuyển sự lãng phí từ tiệm về nhà.",
   "所以 老板 在 袋子 上 印 了 一 句 话： 吃 多少， 买 多少。|suǒyǐ lǎobǎn zài dàizi shang yìnle yí jù huà: chī duōshao, mǎi duōshao.|Vì thế ông chủ in lên túi một câu: ăn bao nhiêu, mua bấy nhiêu."
  ],
  "qs": [
   {
    "k": "mc",
    "q": "Người ta xếp hàng để mua gì?",
    "o": [
     "Bánh còn lại trong ngày",
     "Bánh kiểu mới",
     "Bánh sinh nhật"
    ],
    "e": [
     1
    ],
    "x": "等 的 是 当天 剩余 的 面包."
   },
   {
    "k": "mc",
    "q": "Giá một túi bánh thế nào?",
    "o": [
     "Bằng một phần ba giá gốc",
     "Bằng một nửa giá gốc",
     "Bằng giá gốc"
    ],
    "e": [
     2
    ],
    "x": "只有 原来 价格 的 三 分 之 一."
   },
   {
    "k": "ds",
    "q": "顾客 买 之前 可以 打开 袋子 挑选。|gùkè mǎi zhīqián kěyǐ dǎkāi dàizi tiāoxuǎn.",
    "a": false,
    "e": [
     3
    ],
    "x": "谁 也 不 知道 袋子 里 究竟 有 什么: không ai biết trước trong túi có gì."
   },
   {
    "k": "dien",
    "q": "只是 把 浪费 从 店 里 ___ 到 了 家里。|zhǐshì bǎ làngfèi cóng diàn li ___ dàole jiālǐ.",
    "o": [
     "转移",
     "塑造",
     "启动"
    ],
    "e": [
     8
    ],
    "x": "转移: chuyển từ nơi này sang nơi khác."
   },
   {
    "k": "y",
    "q": "Bài viết chủ yếu nói về điều gì?",
    "o": [
     "Một cách giảm lãng phí thức ăn",
     "Cách làm bánh mì",
     "Vì sao bánh mì tăng giá"
    ],
    "e": [
     6,
     9
    ],
    "x": "Bán rẻ bánh còn lại để bớt vứt bỏ, và nhắc người mua chỉ mua đủ ăn."
   },
   {
    "k": "sl",
    "q": "Câu in trên túi cho thấy ông chủ nghĩ gì?",
    "o": [
     "Không muốn khách mua thừa",
     "Muốn khách mua càng nhiều càng tốt",
     "Muốn đóng cửa sớm"
    ],
    "e": [
     7,
     9
    ],
    "x": "吃 多少， 买 多少: chỉ mua đủ ăn."
   }
  ]
 },
 {
  "id": "h6doc-13",
  "g": "xa",
  "lv": 2,
  "t": "Gửi thời gian vào ngân hàng",
  "hz": "把时间存进银行",
  "chu": "Cộng đồng",
  "lines": [
   "我们 社区 有 一 家 特殊 的 银行， 它 不 存 钱， 只 存 时间。|wǒmen shèqū yǒu yì jiā tèshū de yínháng, tā bù cún qián, zhǐ cún shíjiān.|Khu phố tôi có một ngân hàng đặc biệt, nó không gửi tiền, chỉ gửi thời gian.",
   "志愿者 每 帮助 老人 一 个 小时， 账户 里 就 增加 一 个 小时。 无论 是 陪同 看病、 清洁 浴室， 还是 辅导 孩子 写 作业， 一律 按 小时 计算。|zhìyuànzhě měi bāngzhù lǎorén yí ge xiǎoshí, zhànghù li jiù zēngjiā yí ge xiǎoshí. wúlùn shì péitóng kànbìng, qīngjié yùshì, háishi fǔdǎo háizi xiě zuòyè, yílǜ àn xiǎoshí jìsuàn.|Tình nguyện viên cứ giúp người già một giờ thì tài khoản tăng thêm một giờ. Dù là đi khám bệnh cùng, dọn phòng tắm hay kèm trẻ làm bài tập, nhất loạt tính theo giờ.",
   "等 他们 将来 需要 帮助 的 时候， 再 把 这些 时间 取 出来 用。|děng tāmen jiānglái xūyào bāngzhù de shíhou, zài bǎ zhèxiē shíjiān qǔ chūlai yòng.|Sau này khi cần giúp đỡ, họ lại rút số thời gian ấy ra dùng.",
   "六 十 岁 的 林 阿姨 是 最 早 参加 的 人， 她 常常 陪 一 位 九 十 岁 的 老人 散步、 看 报纸。|liùshí suì de Lín āyí shì zuì zǎo cānjiā de rén, tā chángcháng péi yí wèi jiǔshí suì de lǎorén sànbù, kàn bàozhǐ.|Cô Lâm sáu mươi tuổi là người tham gia sớm nhất, cô thường đi dạo, đọc báo cùng một cụ chín mươi.",
   "三 年 来， 她 一共 存 了 四 百 多 个 小时。|sān nián lái, tā yígòng cúnle sì bǎi duō ge xiǎoshí.|Ba năm nay, cô gửi được tổng cộng hơn bốn trăm giờ.",
   "今年 春天， 她 因为 心脏 病 动 了 手术， 儿女 又 都 在 国外。|jīnnián chūntiān, tā yīnwèi xīnzàng bìng dòngle shǒushù, érnǚ yòu dōu zài guówài.|Mùa xuân năm nay, cô phải mổ vì bệnh tim, con cái lại đều ở nước ngoài.",
   "没 等 她 开 口， 三 位 志愿者 就 轮流 来到 她 家， 买 菜、 做饭、 陪 她 去 医院 检查。|méi děng tā kāi kǒu, sān wèi zhìyuànzhě jiù lúnliú láidào tā jiā, mǎi cài, zuòfàn, péi tā qù yīyuàn jiǎnchá.|Chưa đợi cô mở lời, ba tình nguyện viên đã thay nhau đến nhà cô, mua thức ăn, nấu cơm, đưa cô đi khám lại.",
   "当然， 也 有 人 担忧， 一旦 负责 的 人 换 了， 记录 还 算 不 算 数？|dāngrán, yě yǒu rén dānyōu, yídàn fùzé de rén huàn le, jìlù hái suàn bu suàn shù?|Tất nhiên cũng có người lo, một khi người phụ trách thay đổi thì ghi chép còn được tính không?",
   "目前， 社区 正在 跟 专业 机构 合作， 争取 让 这 套 制度 更加 规范。 将来 账户 会 联网， 大家 随时 都 能 查询， 减少 纠纷。|mùqián, shèqū zhèngzài gēn zhuānyè jīgòu hézuò, zhēngqǔ ràng zhè tào zhìdù gèngjiā guīfàn. jiānglái zhànghù huì liánwǎng, dàjiā suíshí dōu néng cháxún, jiǎnshǎo jiūfēn.|Hiện khu phố đang hợp tác với cơ quan chuyên môn, cố gắng làm cho chế độ này quy củ hơn. Sau này tài khoản sẽ nối mạng, ai cũng tra được bất cứ lúc nào, bớt tranh chấp.",
   "林 阿姨 却 说， 就算 有 一 天 这些 时间 全都 取 不 出来， 她 也 不 后悔。|Lín āyí què shuō, jiùsuàn yǒu yì tiān zhèxiē shíjiān quándōu qǔ bù chūlai, tā yě bú hòuhuǐ.|Cô Lâm lại nói, dù một ngày nào đó không rút được chút thời gian nào, cô cũng không hối hận.",
   "因为 在 陪伴 别人 的 时候， 她 自己 也 不 再 寂寞。|yīnwèi zài péibàn biéren de shíhou, tā zìjǐ yě bú zài jìmò.|Bởi khi ở bên người khác, chính cô cũng không còn cô quạnh."
  ],
  "qs": [
   {
    "k": "mc",
    "q": "Giúp người già một giờ thì được gì?",
    "o": [
     "Thêm một giờ trong tài khoản",
     "Một khoản tiền",
     "Một món quà"
    ],
    "e": [
     1
    ],
    "x": "账户 里 就 增加 一 个 小时."
   },
   {
    "k": "mc",
    "q": "Vì sao cô Lâm cần người giúp?",
    "o": [
     "Vừa mổ, con cái ở xa",
     "Bị mất việc",
     "Chuyển nhà"
    ],
    "e": [
     5
    ],
    "x": "因为 心脏 病 动 了 手术， 儿女 又 都 在 国外."
   },
   {
    "k": "ds",
    "q": "林 阿姨 打 了 很 多 次 电话， 才 有 人 来 帮 她。|Lín āyí dǎle hěn duō cì diànhuà, cái yǒu rén lái bāng tā.",
    "a": false,
    "e": [
     6
    ],
    "x": "没 等 她 开 口， 志愿者 就 来 了: chưa kịp nhờ đã có người đến."
   },
   {
    "k": "dien",
    "q": "___ 负责 的 人 换 了， 记录 还 算 不 算 数？|___ fùzé de rén huàn le, jìlù hái suàn bu suàn shù?",
    "o": [
     "一旦",
     "以便",
     "与其"
    ],
    "e": [
     7
    ],
    "x": "一旦: một khi, nêu giả thiết."
   },
   {
    "k": "y",
    "q": "Bài viết chủ yếu giới thiệu điều gì?",
    "o": [
     "Cách người trong khu phố giúp nhau bằng thời gian",
     "Cách gửi tiền tiết kiệm",
     "Bệnh tim ở người già"
    ],
    "e": [
     0,
     2
    ],
    "x": "Giúp người khác bây giờ, sau này được giúp lại."
   },
   {
    "k": "sl",
    "q": "Với cô Lâm, điều quý nhất là gì?",
    "o": [
     "Được bầu bạn khi giúp người khác",
     "Có nhiều giờ trong tài khoản",
     "Được mọi người khen"
    ],
    "e": [
     9,
     10
    ],
    "x": "Không rút được giờ nào cô cũng không hối hận, vì 自己 也 不 再 寂寞."
   }
  ]
 },
 {
  "id": "h6doc-14",
  "g": "xa",
  "lv": 3,
  "t": "Ngôi làng tắt đèn",
  "hz": "关灯的村庄",
  "chu": "Môi trường",
  "lines": [
   "住 在 都市 里 的 人， 恐怕 很 久 没有 见 过 满 天 的 星星 了。|zhù zài dūshì li de rén, kǒngpà hěn jiǔ méiyǒu jiànguo mǎn tiān de xīngxing le.|Người sống ở đô thị e rằng đã lâu không thấy bầu trời đầy sao.",
   "并 不 是 星星 消失 了， 而 是 城市 的 灯光 太 亮， 把 它们 覆盖 了。|bìng bú shì xīngxing xiāoshī le, ér shì chéngshì de dēngguāng tài liàng, bǎ tāmen fùgài le.|Không phải sao biến mất, mà vì ánh đèn thành phố quá sáng, che lấp chúng.",
   "过度 的 照明 不仅 消耗 能源， 还 会 让 鸟 类 迷路， 影响 人 的 睡眠。|guòdù de zhàomíng bùjǐn xiāohào néngyuán, hái huì ràng niǎo lèi mílù, yǐngxiǎng rén de shuìmián.|Chiếu sáng quá mức không chỉ tiêu tốn năng lượng, còn làm chim di cư lạc hướng, ảnh hưởng giấc ngủ của con người.",
   "高原 上 有 一 个 小 村庄， 主动 选择 了 黑暗。|gāoyuán shang yǒu yí ge xiǎo cūnzhuāng, zhǔdòng xuǎnzéle hēi'àn.|Trên cao nguyên có một ngôi làng nhỏ chủ động chọn bóng tối.",
   "人 们 把 路 灯 改造 了 一 遍， 让 光线 只 照 向 地面， 晚上 十 点 以后， 大 部分 灯 都 会 关闭。|rénmen bǎ lù dēng gǎizàole yí biàn, ràng guāngxiàn zhǐ zhào xiàng dìmiàn, wǎnshang shí diǎn yǐhòu, dà bùfen dēng dōu huì guānbì.|Mọi người cải tạo lại đèn đường, để ánh sáng chỉ chiếu xuống đất, sau mười giờ tối phần lớn đèn đều tắt.",
   "起初， 有 人 抱怨 不 方便， 也 有 人 担心 安全。|qǐchū, yǒu rén bàoyuàn bù fāngbiàn, yě yǒu rén dānxīn ānquán.|Ban đầu có người phàn nàn bất tiện, cũng có người lo an toàn.",
   "没 想 到， 消息 传 开 以后， 天文 爱好 者 从 各地 赶 来， 家家户户 都 办 起 了 民宿。 有 人 带 着 专业 的 仪器， 一 拍 就是 一 整 夜。|méi xiǎng dào, xiāoxi chuán kāi yǐhòu, tiānwén àihào zhě cóng gèdì gǎn lái, jiājiāhùhù dōu bàn qǐle mínsù. yǒu rén dàizhe zhuānyè de yíqì, yì pāi jiùshì yì zhěng yè.|Không ngờ tin lan ra, người yêu thiên văn từ khắp nơi đổ về, nhà nhà đều mở homestay. Có người mang theo thiết bị chuyên nghiệp, chụp một mạch cả đêm.",
   "孩子 们 也 成 了 小 小 的 解说 员， 能 准确 地 指出 每 一 颗 星星 的 方位。|háizimen yě chéngle xiǎo xiǎo de jiěshuō yuán, néng zhǔnquè de zhǐchū měi yì kē xīngxing de fāngwèi.|Bọn trẻ cũng thành những thuyết minh viên nhí, chỉ chính xác được vị trí từng ngôi sao.",
   "一 位 游客 在 留言 本 上 写 道： 我 活 了 四 十 年， 今天 才 知道 夜晚 原来 是 这个 样子。|yí wèi yóukè zài liúyán běn shang xiě dào: wǒ huóle sìshí nián, jīntiān cái zhīdào yèwǎn yuánlái shì zhège yàngzi.|Một du khách viết trong sổ lưu niệm: tôi sống bốn mươi năm, hôm nay mới biết hóa ra đêm là như thế này.",
   "这个 村庄 的 经验 启示 我们， 发展 不 一定 意味着 增加， 有时候 也 意味着 减少。|zhège cūnzhuāng de jīngyàn qǐshì wǒmen, fāzhǎn bù yídìng yìwèizhe zēngjiā, yǒushíhou yě yìwèizhe jiǎnshǎo.|Kinh nghiệm của ngôi làng gợi cho ta rằng phát triển không nhất thiết là thêm vào, đôi khi còn là bớt đi."
  ],
  "qs": [
   {
    "k": "mc",
    "q": "Vì sao người thành phố không thấy sao?",
    "o": [
     "Đèn quá sáng",
     "Nhà quá cao",
     "Trời luôn nhiều mây"
    ],
    "e": [
     1
    ],
    "x": "城市 的 灯光 太 亮， 把 它们 覆盖 了."
   },
   {
    "k": "mc",
    "q": "Sau mười giờ tối, làng này thế nào?",
    "o": [
     "Phần lớn đèn tắt",
     "Đèn sáng hơn",
     "Cấm ra đường"
    ],
    "e": [
     4
    ],
    "x": "晚上 十 点 以后， 大 部分 灯 都 会 关闭."
   },
   {
    "k": "ds",
    "q": "村 里 的 人 从 一 开始 就 全都 同意 关 灯。|cūn li de rén cóng yì kāishǐ jiù quándōu tóngyì guān dēng.",
    "a": false,
    "e": [
     5
    ],
    "x": "起初， 有 人 抱怨 不 方便， 也 有 人 担心 安全."
   },
   {
    "k": "dien",
    "q": "过度 的 照明 不仅 ___ 能源， 还 会 让 鸟 类 迷路， 影响 人 的 睡眠。|guòdù de zhàomíng bùjǐn ___ néngyuán, hái huì ràng niǎo lèi mílù, yǐngxiǎng rén de shuìmián.",
    "o": [
     "消耗",
     "供给",
     "淘汰"
    ],
    "e": [
     2
    ],
    "x": "消耗 能源: tiêu tốn năng lượng."
   },
   {
    "k": "y",
    "q": "Bài viết muốn nói điều gì?",
    "o": [
     "Bớt đi đôi khi cũng là phát triển",
     "Làng quê nên lắp thêm đèn",
     "Quan sát sao cần máy đắt tiền"
    ],
    "e": [
     9
    ],
    "x": "发展 有时候 也 意味着 减少."
   },
   {
    "k": "sl",
    "q": "Tắt đèn đem lại điều gì cho dân làng?",
    "o": [
     "Thu nhập từ khách du lịch",
     "Nhiều việc nặng hơn",
     "Mất hết du khách"
    ],
    "e": [
     6
    ],
    "x": "天文 爱好 者 从 各地 赶 来， 家家户户 都 办 起 了 民宿."
   }
  ]
 },
 {
  "id": "h6doc-15",
  "g": "xa",
  "lv": 3,
  "t": "Bức thư máy viết",
  "hz": "机器写的信",
  "chu": "Công nghệ",
  "lines": [
   "母亲 节 那 天， 我 让 人工智能 替 我 写 了 一 封 信， 发 给 了 妈妈。|mǔqīn jié nà tiān, wǒ ràng réngōngzhìnéng tì wǒ xiěle yì fēng xìn, fā gěile māma.|Ngày của Mẹ, tôi nhờ trí tuệ nhân tạo viết thay một bức thư gửi cho mẹ.",
   "信 写 得 非常 优美， 用 了 不 少 成语， 还 引 用 了 古代 的 诗歌。 我 读 了 一 遍， 十分 佩服， 一 个 字 都 没有 改。|xìn xiě de fēicháng yōuměi, yòngle bù shǎo chéngyǔ, hái yǐn yòngle gǔdài de shīgē. wǒ dúle yí biàn, shífēn pèifú, yí ge zì dōu méiyǒu gǎi.|Thư viết rất đẹp, dùng nhiều thành ngữ, còn dẫn thơ cổ. Tôi đọc một lượt, rất phục, không sửa chữ nào.",
   "妈妈 很 快 回复： 写 得 真 好， 不过， 这 不 像 你 说 的 话。|māma hěn kuài huífù: xiě de zhēn hǎo, búguò, zhè bú xiàng nǐ shuō de huà.|Mẹ trả lời rất nhanh: viết hay thật, nhưng không giống lời con nói.",
   "我 顿时 脸 红 了， 好像 小时候 说 假 话 被 当场 发现。|wǒ dùnshí liǎn hóng le, hǎoxiàng xiǎoshíhou shuō jiǎ huà bèi dāngchǎng fāxiàn.|Mặt tôi đỏ bừng ngay, như hồi nhỏ nói dối bị bắt tại trận.",
   "那 天 晚上， 我 关 掉 电脑， 拿 起 了 很 久 没有 用 过 的 钢笔。|nà tiān wǎnshang, wǒ guān diào diànnǎo, ná qǐle hěn jiǔ méiyǒu yòngguo de gāngbǐ.|Tối đó, tôi tắt máy tính, cầm cây bút máy lâu rồi không dùng.",
   "我 写 得 很 慢， 字 也 不 好看， 有 好 几 处 还 改 过。 写 到 一半， 我 竟然 忘 了 几 个 简单 的 字， 只好 偷偷 查 手机。|wǒ xiě de hěn màn, zì yě bù hǎokàn, yǒu hǎo jǐ chù hái gǎiguo. xiě dào yíbàn, wǒ jìngrán wàngle jǐ ge jiǎndān de zì, zhǐhǎo tōutōu chá shǒujī.|Tôi viết rất chậm, chữ cũng không đẹp, có mấy chỗ còn sửa đi. Viết được nửa chừng, tôi lại quên mất mấy chữ đơn giản, đành lén tra điện thoại.",
   "我 写 到 她 在 雨 里 给 我 送 书包， 写 到 她 把 鱼 的 中间 留 给 我， 自己 却 说 爱 吃 鱼 头。|wǒ xiě dào tā zài yǔ li gěi wǒ sòng shūbāo, xiě dào tā bǎ yú de zhōngjiān liú gěi wǒ, zìjǐ què shuō ài chī yú tóu.|Tôi viết chuyện mẹ mang cặp cho tôi trong mưa, chuyện mẹ để phần giữa con cá cho tôi, còn bảo mình thích ăn đầu cá.",
   "一 周 以后， 妈妈 打 来 电话， 半天 没有 出 声， 最后 只 说 了 一 句： 信 我 收到 了。|yì zhōu yǐhòu, māma dǎ lái diànhuà, bàntiān méiyǒu chū shēng, zuìhòu zhǐ shuōle yí jù: xìn wǒ shōudào le.|Một tuần sau, mẹ gọi điện, hồi lâu không lên tiếng, cuối cùng chỉ nói một câu: thư mẹ nhận được rồi.",
   "机器 可以 模仿 优美 的 句子， 却 没有 跟 她 一同 生活 过。|jīqì kěyǐ mófǎng yōuměi de jùzi, què méiyǒu gēn tā yìtóng shēnghuóguo.|Máy có thể bắt chước câu văn hay, nhưng chưa từng sống cùng mẹ.",
   "技术 能 帮 我们 节省 时间， 可是 有些 事情， 珍贵 恰恰 在于 花 了 时间。|jìshù néng bāng wǒmen jiéshěng shíjiān, kěshì yǒuxiē shìqing, zhēnguì qiàqià zàiyú huāle shíjiān.|Công nghệ giúp ta tiết kiệm thời gian, nhưng có những việc quý chính ở chỗ đã bỏ thời gian ra."
  ],
  "qs": [
   {
    "k": "mc",
    "q": "Mẹ nhận xét gì về bức thư đầu?",
    "o": [
     "Hay nhưng không giống lời con",
     "Quá ngắn",
     "Có nhiều lỗi"
    ],
    "e": [
     2
    ],
    "x": "写 得 真 好， 不过， 这 不 像 你 说 的 话."
   },
   {
    "k": "mc",
    "q": "Bức thư thứ hai viết về điều gì?",
    "o": [
     "Những việc mẹ từng làm cho con",
     "Thơ cổ",
     "Kế hoạch công việc"
    ],
    "e": [
     6
    ],
    "x": "送 书包 và 留 鱼: các kỷ niệm thật giữa hai mẹ con."
   },
   {
    "k": "ds",
    "q": "第二 封 信 是 作者 用 钢笔 写 的。|dì'èr fēng xìn shì zuòzhě yòng gāngbǐ xiě de.",
    "a": true,
    "e": [
     4
    ],
    "x": "拿 起 了 很 久 没有 用 过 的 钢笔."
   },
   {
    "k": "dien",
    "q": "机器 可以 ___ 优美 的 句子， 却 没有 跟 她 一同 生活 过。|jīqì kěyǐ ___ yōuměi de jùzi, què méiyǒu gēn tā yìtóng shēnghuóguo.",
    "o": [
     "模仿",
     "追究",
     "妨碍"
    ],
    "e": [
     8
    ],
    "x": "模仿: bắt chước."
   },
   {
    "k": "y",
    "q": "Bài viết muốn nói điều gì?",
    "o": [
     "Có những việc quý vì ta tự bỏ công làm",
     "Không nên dùng máy tính",
     "Viết tay luôn đẹp hơn"
    ],
    "e": [
     9
    ],
    "x": "珍贵 恰恰 在于 花 了 时间."
   },
   {
    "k": "sl",
    "q": "Vì sao mẹ hồi lâu không lên tiếng?",
    "o": [
     "Bà xúc động",
     "Bà không nghe rõ",
     "Bà giận con"
    ],
    "e": [
     6,
     7
    ],
    "x": "Bà vừa đọc bức thư con tự viết về những kỷ niệm của hai mẹ con."
   }
  ]
 },
 {
  "id": "h6doc-16",
  "g": "di",
  "lv": 1,
  "t": "Đi tàu chậm",
  "hz": "坐一次慢车",
  "chu": "Du lịch",
  "lines": [
   "从 我 的 城市 到 海 边， 高铁 只要 三 个 钟头， 慢 车 却 要 走 一 天 一 夜。|cóng wǒ de chéngshì dào hǎi biān, gāotiě zhǐyào sān ge zhōngtóu, màn chē què yào zǒu yì tiān yí yè.|Từ thành phố tôi ra biển, tàu cao tốc chỉ mất ba tiếng, tàu chậm phải đi một ngày một đêm.",
   "这个 夏天， 我 特意 选择 了 慢 车。|zhège xiàtiān, wǒ tèyì xuǎnzéle màn chē.|Hè này, tôi cố ý chọn tàu chậm.",
   "车厢 里 没有 空调， 窗户 可以 打开， 风 里 带 着 小麦 的 气味。|chēxiāng li méiyǒu kōngtiáo, chuānghu kěyǐ dǎkāi, fēng li dàizhe xiǎomài de qìwèi.|Trong toa không có điều hòa, cửa sổ mở được, trong gió có mùi lúa mì.",
   "每 到 一 个 小 站， 就 有 农民 挑 着 蔬菜 和 水果 上来， 赶 往 下 一 个 镇 的 市场。 不久， 车厢 的 角落 里 就 放 满 了 大 大 小 小 的 袋子。|měi dào yí ge xiǎo zhàn, jiù yǒu nóngmín tiāozhe shūcài hé shuǐguǒ shànglái, gǎn wǎng xià yí ge zhèn de shìchǎng. bùjiǔ, chēxiāng de jiǎoluò li jiù fàng mǎnle dà dà xiǎo xiǎo de dàizi.|Đến mỗi ga nhỏ lại có nông dân gánh rau quả lên, vội đến chợ thị trấn kế tiếp. Chẳng mấy chốc, góc toa đã đầy những bao tải to nhỏ.",
   "票 的 价格 二 十 多 年 没有 变 过， 最 短 的 一 段 只要 一 块 钱。|piào de jiàgé èrshí duō nián méiyǒu biànguo, zuì duǎn de yí duàn zhǐyào yí kuài qián.|Giá vé hơn hai mươi năm không tăng, chặng ngắn nhất chỉ một tệ.",
   "坐 在 我 对面 的 大爷 去 看 刚 出生 的 孙子， 带 了 满 满 一 箱子 鸡蛋。|zuò zài wǒ duìmiàn de dàye qù kàn gāng chūshēng de sūnzi, dàile mǎn mǎn yì xiāngzi jīdàn.|Ông cụ ngồi đối diện tôi đi thăm cháu mới sinh, mang theo cả một thùng trứng gà.",
   "他 硬 塞 给 我 两 个 煮 熟 的， 说 路 很 远， 别 饿 着。|tā yìng sāi gěi wǒ liǎng ge zhǔ shú de, shuō lù hěn yuǎn, bié èzhe.|Ông dúi cho tôi hai quả đã luộc, bảo đường xa, đừng để đói.",
   "傍晚， 火车 停 在 一 个 没有 名气 的 小 站， 等 另 一 趟 车 先 过。 有 人 下去 洗 脸， 有 人 站 在 树 下 活动 手臂。|bàngwǎn, huǒchē tíng zài yí ge méiyǒu míngqi de xiǎo zhàn, děng lìng yí tàng chē xiān guò. yǒu rén xiàqù xǐ liǎn, yǒu rén zhàn zài shù xià huódòng shǒubì.|Chiều tối, tàu dừng ở một ga nhỏ không tên tuổi, đợi chuyến khác qua trước. Có người xuống rửa mặt, có người đứng dưới gốc cây vận động cánh tay.",
   "没有 一 个 人 抱怨， 大家 都 安静 地 望 着 远 处 的 山坡， 看 太阳 一点儿 一点儿 落 下去。|méiyǒu yí ge rén bàoyuàn, dàjiā dōu ānjìng de wàngzhe yuǎn chù de shānpō, kàn tàiyáng yìdiǎnr yìdiǎnr luò xiàqù.|Không ai phàn nàn, mọi người lặng lẽ nhìn sườn núi đằng xa, xem mặt trời lặn dần từng chút.",
   "那 一 刻 我 忽然 觉得， 旅途 并 不 是 起点 和 终点 之间 浪费 掉 的 时间。|nà yí kè wǒ hūrán juéde, lǚtú bìng bú shì qǐdiǎn hé zhōngdiǎn zhījiān làngfèi diào de shíjiān.|Khoảnh khắc ấy tôi chợt thấy, hành trình không phải là thời gian lãng phí giữa điểm đầu và điểm cuối."
  ],
  "qs": [
   {
    "k": "mc",
    "q": "Vì sao nông dân lên tàu?",
    "o": [
     "Mang rau quả đi chợ",
     "Đi du lịch",
     "Về thăm quê"
    ],
    "e": [
     3
    ],
    "x": "挑 着 蔬菜 和 水果 上来， 赶 往 下 一 个 镇 的 市场."
   },
   {
    "k": "mc",
    "q": "Ông cụ cho người viết thứ gì?",
    "o": [
     "Hai quả trứng luộc",
     "Hoa quả",
     "Một chai nước"
    ],
    "e": [
     6
    ],
    "x": "硬 塞 给 我 两 个 煮 熟 的 (trứng gà)."
   },
   {
    "k": "ds",
    "q": "火车 停 下来 等 车 的 时候， 乘客 们 都 很 生气。|huǒchē tíng xiàlái děng chē de shíhou, chéngkèmen dōu hěn shēngqì.",
    "a": false,
    "e": [
     8
    ],
    "x": "没有 一 个 人 抱怨: không ai phàn nàn."
   },
   {
    "k": "dien",
    "q": "这个 夏天， 我 ___ 选择 了 慢 车。|zhège xiàtiān, wǒ ___ xuǎnzéle màn chē.",
    "o": [
     "特意",
     "难免",
     "不料"
    ],
    "e": [
     1
    ],
    "x": "特意: cố ý, có chủ định."
   },
   {
    "k": "y",
    "q": "Bài viết muốn nói điều gì?",
    "o": [
     "Chính chặng đường cũng đáng tận hưởng",
     "Tàu cao tốc quá đắt",
     "Đi tàu chậm rất mệt"
    ],
    "e": [
     9
    ],
    "x": "旅途 并 不 是 浪费 掉 的 时间."
   },
   {
    "k": "sl",
    "q": "Vì sao tàu chậm vẫn quan trọng với người dân vùng này?",
    "o": [
     "Vé rẻ, tiện mang hàng đi bán",
     "Tàu có điều hòa",
     "Tàu chạy rất nhanh"
    ],
    "e": [
     3,
     4
    ],
    "x": "Nông dân mang hàng đi chợ, chặng ngắn nhất chỉ một tệ."
   }
  ]
 },
 {
  "id": "h6doc-17",
  "g": "di",
  "lv": 3,
  "t": "Con tàu dưới đáy biển",
  "hz": "海底的瓷器",
  "chu": "Lịch sử",
  "lines": [
   "八 百 多 年 前， 一 艘 装 满 货物 的 大 船 离开 了 中国 南方 的 港口。|bā bǎi duō nián qián, yì sōu zhuāng mǎn huòwù de dà chuán líkāile Zhōngguó nánfāng de gǎngkǒu.|Hơn tám trăm năm trước, một con thuyền lớn chở đầy hàng rời cảng ở miền nam Trung Quốc.",
   "船 上 最 多 的 是 瓷器， 碗、 盘子 和 小 罐 子 一 层 一 层 地 放 着， 密 得 几乎 放 不 进 一 根 手指。|chuán shang zuì duō de shì cíqì, wǎn, pánzi hé xiǎo guàn zi yì céng yi céng de fàngzhe, mì de jīhū fàng bú jìn yì gēn shǒuzhǐ.|Trên thuyền nhiều nhất là đồ sứ, bát, đĩa và hũ nhỏ xếp từng lớp, khít đến mức gần như không lọt nổi một ngón tay.",
   "可惜， 它 没有 抵达 终点， 在 海 上 遭遇 意外， 带 着 全部 货物 落 入 了 海 底。|kěxī, tā méiyǒu dǐdá zhōngdiǎn, zài hǎi shang zāoyù yìwài, dàizhe quánbù huòwù luò rùle hǎi dǐ.|Tiếc là nó không đến được điểm cuối, gặp nạn trên biển, mang theo toàn bộ hàng rơi xuống đáy biển.",
   "直到 上 个 世纪 八 十 年代， 人 们 才 偶然 发现 了 它 的 痕迹。|zhídào shàng ge shìjì bāshí niándài, rénmen cái ǒurán fāxiànle tā de hénjì.|Mãi đến những năm tám mươi thế kỷ trước, người ta mới tình cờ phát hiện dấu vết của nó.",
   "专家 们 没有 急 着 把 它 弄 上来， 因为 当时 的 技术 还 不 成熟。|zhuānjiāmen méiyǒu jízhe bǎ tā nòng shànglái, yīnwèi dāngshí de jìshù hái bù chéngshú.|Các chuyên gia không vội trục vớt, vì kỹ thuật khi ấy chưa chín muồi.",
   "二 十 年 以后， 他们 终于 想 出 一 个 大胆 的 方案： 把 船 和 周围 的 泥 一起 装 进 一 个 巨大 的 箱子， 整体 移 到 岸 上。|èrshí nián yǐhòu, tāmen zhōngyú xiǎng chū yí ge dàdǎn de fāng'àn: bǎ chuán hé zhōuwéi de ní yìqǐ zhuāng jìn yí ge jùdà de xiāngzi, zhěngtǐ yí dào àn shang.|Hai mươi năm sau, họ cuối cùng nghĩ ra một phương án táo bạo: đưa cả thuyền lẫn bùn xung quanh vào một chiếc thùng khổng lồ, chuyển nguyên khối lên bờ.",
   "如今， 这 艘 船 安静 地 躺 在 专门 为 它 建造 的 博物馆 里。|rújīn, zhè sōu chuán ānjìng de tǎng zài zhuānmén wèi tā jiànzào de bówùguǎn li.|Nay con thuyền nằm yên trong bảo tàng xây riêng cho nó.",
   "隔 着 玻璃， 游客 可以 看见 考古 人员 一点儿 一点儿 地 清理 文物。|gézhe bōli, yóukè kěyǐ kànjiàn kǎogǔ rényuán yìdiǎnr yìdiǎnr de qīnglǐ wénwù.|Qua lớp kính, du khách có thể thấy nhân viên khảo cổ làm sạch hiện vật từng chút một.",
   "已经 取 出 的 文物 超过 一 万 件， 有的 瓷器 仍然 像 新 的 一样 发 亮。|yǐjīng qǔ chū de wénwù chāoguò yí wàn jiàn, yǒude cíqì réngrán xiàng xīn de yíyàng fā liàng.|Hiện vật đã lấy ra đã hơn một vạn món, có món sứ vẫn sáng bóng như mới.",
   "有些 造型 明显 不 是 中国 人 日常 使用 的， 专家 推测， 那 是 外国 商人 定制 的。|yǒuxiē zàoxíng míngxiǎn bú shì Zhōngguó rén rìcháng shǐyòng de, zhuānjiā tuīcè, nà shì wàiguó shāngrén dìngzhì de.|Có kiểu dáng rõ ràng không phải đồ người Trung Quốc dùng hằng ngày, chuyên gia suy đoán đó là hàng thương nhân nước ngoài đặt làm.",
   "由此 可见， 早 在 那个 年代， 海 上 的 贸易 就 已经 十分 活跃 了。|yóucǐ kějiàn, zǎo zài nàge niándài, hǎi shang de màoyì jiù yǐjīng shífēn huóyuè le.|Từ đó có thể thấy, ngay từ thời ấy buôn bán trên biển đã rất nhộn nhịp."
  ],
  "qs": [
   {
    "k": "mc",
    "q": "Hàng nhiều nhất trên thuyền là gì?",
    "o": [
     "Đồ sứ",
     "Vàng bạc",
     "Lúa gạo"
    ],
    "e": [
     1
    ],
    "x": "船 上 最 多 的 是 瓷器."
   },
   {
    "k": "mc",
    "q": "Vì sao lúc đầu chuyên gia không vội trục vớt?",
    "o": [
     "Kỹ thuật chưa đủ",
     "Không có tiền",
     "Không tìm thấy thuyền"
    ],
    "e": [
     4
    ],
    "x": "因为 当时 的 技术 还 不 成熟."
   },
   {
    "k": "ds",
    "q": "专家 把 船 拆 开， 分 几 次 运 到 了 岸 上。|zhuānjiā bǎ chuán chāi kāi, fēn jǐ cì yùn dàole àn shang.",
    "a": false,
    "e": [
     5
    ],
    "x": "整体 移 到 岸 上: chuyển nguyên khối cả thuyền lẫn bùn."
   },
   {
    "k": "dien",
    "q": "人 们 才 偶然 发现 了 它 的 ___。|rénmen cái ǒurán fāxiànle tā de ___.",
    "o": [
     "痕迹",
     "愿望",
     "气质"
    ],
    "e": [
     3
    ],
    "x": "痕迹: dấu vết."
   },
   {
    "k": "y",
    "q": "Bài viết chủ yếu nói về điều gì?",
    "o": [
     "Một con thuyền cổ cho thấy giao thương trên biển ngày xưa",
     "Cách làm đồ sứ",
     "Cách đóng thuyền gỗ"
    ],
    "e": [
     0,
     10
    ],
    "x": "Từ con thuyền chìm có thể thấy thương mại trên biển đã rất phát triển."
   },
   {
    "k": "sl",
    "q": "Vì sao chuyên gia cho rằng có hàng đặt riêng cho người nước ngoài?",
    "o": [
     "Kiểu dáng khác đồ dùng hằng ngày của người Trung Quốc",
     "Trên hàng có ghi tên khách",
     "Có thư của thương nhân"
    ],
    "e": [
     9
    ],
    "x": "有些 造型 明显 不 是 中国 人 日常 使用 的."
   }
  ]
 },
 {
  "id": "h6doc-18",
  "g": "di",
  "lv": 2,
  "t": "Buổi sáng trong quán trà",
  "hz": "老茶店的早晨",
  "chu": "Văn hóa",
  "lines": [
   "在 中国 西南 的 一 座 城市， 天 还 没有 亮， 那 家 老 茶 店 的 门 就 开 了。|zài Zhōngguó xīnán de yí zuò chéngshì, tiān hái méiyǒu liàng, nà jiā lǎo chá diàn de mén jiù kāi le.|Ở một thành phố miền tây nam Trung Quốc, trời chưa sáng, cửa quán trà cũ đã mở.",
   "老板 先 点燃 火， 十 几 把 铜 壶 很 快 就 冒 出 了 白 气。|lǎobǎn xiān diǎnrán huǒ, shí jǐ bǎ tóng hú hěn kuài jiù mào chūle bái qì.|Ông chủ nhóm lửa trước, hơn chục ấm đồng chẳng mấy chốc bốc hơi trắng.",
   "不 到 五 点， 第 一 批 客人 已经 把 椅子 坐 满 了， 大都 是 附近 的 老 邻居。|bú dào wǔ diǎn, dì yī pī kèrén yǐjīng bǎ yǐzi zuò mǎn le, dàdū shì fùjìn de lǎo línjū.|Chưa đến năm giờ, tốp khách đầu tiên đã ngồi kín ghế, phần lớn là hàng xóm lâu năm quanh đó.",
   "他们 一 人 一 碗 茶， 从 早晨 坐 到 中午， 从 菜 的 价格 一直 聊 到 国家 大事。|tāmen yì rén yì wǎn chá, cóng zǎochen zuò dào zhōngwǔ, cóng cài de jiàgé yìzhí liáo dào guójiā dàshì.|Mỗi người một bát trà, ngồi từ sáng đến trưa, chuyện trò từ giá rau đến chuyện quốc gia.",
   "服务员 提 着 长 嘴 的 铜 壶 在 桌子 之间 穿过， 倒 水 时 一 滴 也 不 洒。 这 种 技艺， 他 从 十 五 岁 起 就 跟 着 师父 学。|fúwùyuán tízhe cháng zuǐ de tóng hú zài zhuōzi zhījiān chuānguò, dào shuǐ shí yì dī yě bù sǎ. zhè zhǒng jìyì, tā cóng shíwǔ suì qǐ jiù gēnzhe shīfu xué.|Người phục vụ xách ấm đồng vòi dài len qua các bàn, rót nước không rơi một giọt. Kỹ nghệ này anh theo sư phụ học từ năm mười lăm tuổi.",
   "有趣 的 是， 这里 的 茶 碗 有 自己 的 语言。|yǒuqù de shì, zhèlǐ de chá wǎn yǒu zìjǐ de yǔyán.|Thú vị là bát trà ở đây có ngôn ngữ riêng.",
   "盖 子 放 在 碗 边， 表示 请 加 水， 盖 子 上 放 一 片 树叶， 意思 是 人 还 回来， 请 别 收 走。|gài zi fàng zài wǎn biān, biǎoshì qǐng jiā shuǐ, gài zi shang fàng yí piàn shùyè, yìsi shì rén hái huílai, qǐng bié shōu zǒu.|Nắp đặt bên bát nghĩa là xin châm nước, trên nắp để một chiếc lá nghĩa là người còn quay lại, xin đừng dọn.",
   "近年来， 不 少 年轻 人 也 特地 赶 来， 举 着 手机 到处 拍。 他们 喜欢 这里 的 气氛， 也 喜欢 听 老人 们 讲 往年 的 故事。|jìnniánlái, bù shǎo niánqīng rén yě tèdì gǎn lái, jǔzhe shǒujī dàochù pāi. tāmen xǐhuan zhèlǐ de qìfēn, yě xǐhuan tīng lǎorénmen jiǎng wǎngnián de gùshi.|Mấy năm gần đây, không ít bạn trẻ cũng cất công tìm đến, giơ điện thoại chụp khắp nơi. Họ thích không khí ở đây, cũng thích nghe các cụ kể chuyện năm xưa.",
   "有 人 建议 老板 涨价， 他 却 一 口 拒绝， 一 碗 茶 仍旧 只 收 几 块 钱。|yǒu rén jiànyì lǎobǎn zhǎngjià, tā què yì kǒu jùjué, yì wǎn chá réngjiù zhǐ shōu jǐ kuài qián.|Có người khuyên ông chủ tăng giá, ông từ chối thẳng, một bát trà vẫn chỉ lấy mấy tệ.",
   "他 说， 要是 老人 们 坐 不 起 了， 这儿 就 只 剩 下 热闹， 没有 生活 了。|tā shuō, yàoshi lǎorénmen zuò bu qǐ le, zhèr jiù zhǐ shèng xià rènao, méiyǒu shēnghuó le.|Ông nói, nếu các cụ không ngồi nổi nữa thì nơi này chỉ còn sự náo nhiệt, không còn đời sống nữa."
  ],
  "qs": [
   {
    "k": "mc",
    "q": "Khách buổi sáng phần lớn là ai?",
    "o": [
     "Hàng xóm lâu năm",
     "Du khách nước ngoài",
     "Học sinh"
    ],
    "e": [
     2
    ],
    "x": "大都 是 附近 的 老 邻居."
   },
   {
    "k": "mc",
    "q": "Đặt chiếc lá lên nắp bát có nghĩa gì?",
    "o": [
     "Người còn quay lại",
     "Xin thêm nước",
     "Trả tiền rồi"
    ],
    "e": [
     6
    ],
    "x": "意思 是 人 还 回来， 请 别 收 走."
   },
   {
    "k": "ds",
    "q": "老板 接受 了 涨价 的 建议。|lǎobǎn jiēshòule zhǎngjià de jiànyì.",
    "a": false,
    "e": [
     8
    ],
    "x": "他 却 一 口 拒绝: từ chối thẳng."
   },
   {
    "k": "dien",
    "q": "有 人 建议 老板 涨价， 他 却 一 口 拒绝， 一 碗 茶 ___ 只 收 几 块 钱。|yǒu rén jiànyì lǎobǎn zhǎngjià, tā què yì kǒu jùjué, yì wǎn chá ___ zhǐ shōu jǐ kuài qián.",
    "o": [
     "仍旧",
     "难免",
     "顿时"
    ],
    "e": [
     8
    ],
    "x": "仍旧: vẫn như cũ."
   },
   {
    "k": "y",
    "q": "Bài viết chủ yếu nói về điều gì?",
    "o": [
     "Nếp sống của một quán trà cũ và người giữ nó",
     "Cách pha trà ngon",
     "Giá trà tăng"
    ],
    "e": [
     3,
     9
    ],
    "x": "Tả buổi sáng ở quán trà và vì sao ông chủ không tăng giá."
   },
   {
    "k": "sl",
    "q": "Ông chủ coi trọng điều gì nhất?",
    "o": [
     "Khách quen lớn tuổi",
     "Khách chụp ảnh",
     "Lợi nhuận"
    ],
    "e": [
     9
    ],
    "x": "要是 老人 们 坐 不 起 了， 这儿 就 没有 生活 了."
   }
  ]
 },
 {
  "id": "h6doc-19",
  "g": "di",
  "lv": 3,
  "t": "Tháp gỗ không dùng đinh",
  "hz": "九百岁的古塔",
  "chu": "Kiến trúc",
  "lines": [
   "中国 北方 有 一 座 古 塔， 建 成 到 现在 已经 有 九 百 多 年 了。|Zhōngguó běifāng yǒu yí zuò gǔ tǎ, jiàn chéng dào xiànzài yǐjīng yǒu jiǔ bǎi duō nián le.|Miền bắc Trung Quốc có một tòa tháp cổ, xây xong đến nay đã hơn chín trăm năm.",
   "它 高 六 十 多 米， 差不多 有 二 十 层 楼 那么 高， 全部 用 木材 建造。|tā gāo liùshí duō mǐ, chàbuduō yǒu èrshí céng lóu nàme gāo, quánbù yòng mùcái jiànzào.|Tháp cao hơn sáu mươi mét, gần bằng tòa nhà hai mươi tầng, làm toàn bằng gỗ.",
   "最 令 人 惊讶 的 是， 木头 和 木头 之间 几乎 不用 金属 连接， 而 是 靠 巧妙 的 结构 紧 紧 地 连 在 一起。|zuì lìng rén jīngyà de shì, mùtou hé mùtou zhījiān jīhū búyòng jīnshǔ liánjiē, ér shì kào qiǎomiào de jiégòu jǐn jǐn de lián zài yìqǐ.|Đáng ngạc nhiên nhất là gỗ nối với gỗ gần như không dùng kim loại, mà nhờ kết cấu khéo léo gắn chặt vào nhau.",
   "这 种 连接 方式 不 是 完全 固定 的， 每 一 处 都 留 有 微小 的 活动 空间。|zhè zhǒng liánjiē fāngshì bú shì wánquán gùdìng de, měi yí chù dōu liú yǒu wēixiǎo de huódòng kōngjiān.|Cách nối này không cố định hoàn toàn, chỗ nào cũng chừa một khoảng cử động nhỏ.",
   "地震 来临 的 时候， 整 座 塔 会 轻 轻 地 摇 动， 把 巨大 的 能量 一点儿 一点儿 地 消耗 掉。|dìzhèn láilín de shíhou, zhěng zuò tǎ huì qīngqīng de yáo dòng, bǎ jùdà de néngliàng yìdiǎnr yìdiǎnr de xiāohào diào.|Khi động đất đến, cả tòa tháp khẽ lắc lư, làm tiêu tan dần năng lượng khổng lồ.",
   "历史 上， 它 经历 过 多 次 强烈 的 地震， 周围 的 房屋 倒 了 一 片， 它 却 依旧 站 在 原 地。|lìshǐ shang, tā jīnglìguo duō cì qiángliè de dìzhèn, zhōuwéi de fángwū dǎole yí piàn, tā què yījiù zhàn zài yuán dì.|Trong lịch sử, nó trải qua nhiều trận động đất mạnh, nhà cửa xung quanh đổ hàng loạt, nó vẫn đứng nguyên chỗ cũ.",
   "不过， 时间 也 在 塔 身上 留下 了 伤口， 第二 层 已经 明显 歪 了。|búguò, shíjiān yě zài tǎ shēnshang liúxiàle shāngkǒu, dì'èr céng yǐjīng míngxiǎn wāi le.|Nhưng thời gian cũng để lại vết thương trên thân tháp, tầng hai đã nghiêng rõ.",
   "怎样 修复， 专家 们 争论 了 几 十 年， 至今 没有 采取 大 的 行动。|zěnyàng xiūfù, zhuānjiāmen zhēnglùnle jǐ shí nián, zhìjīn méiyǒu cǎiqǔ dà de xíngdòng.|Tu sửa thế nào, các chuyên gia tranh luận mấy chục năm, đến nay chưa có động thái lớn.",
   "有 人 主张 拆 开 重建， 有 人 认为 只要 支撑 住 就 好， 谁 也 不 敢 轻易 决定。|yǒu rén zhǔzhāng chāi kāi chóngjiàn, yǒu rén rènwéi zhǐyào zhīchēng zhù jiù hǎo, shéi yě bù gǎn qīngyì juédìng.|Có người chủ trương tháo ra dựng lại, có người cho rằng chỉ cần chống đỡ là được, không ai dám quyết dễ dàng.",
   "因为 面对 古人 的 智慧， 谨慎 本身 就是 一 种 尊重。|yīnwèi miànduì gǔrén de zhìhuì, jǐnshèn běnshēn jiùshì yì zhǒng zūnzhòng.|Bởi trước trí tuệ của người xưa, bản thân sự thận trọng đã là một sự tôn trọng."
  ],
  "qs": [
   {
    "k": "mc",
    "q": "Tháp nối gỗ bằng cách nào?",
    "o": [
     "Kết cấu gỗ khéo léo",
     "Đinh sắt",
     "Keo dán"
    ],
    "e": [
     2
    ],
    "x": "几乎 不用 金属 连接， 靠 巧妙 的 结构 连 在 一起."
   },
   {
    "k": "mc",
    "q": "Khi động đất, tháp thế nào?",
    "o": [
     "Khẽ lắc lư",
     "Đứng im hoàn toàn",
     "Gãy tầng hai"
    ],
    "e": [
     4
    ],
    "x": "整 座 塔 会 轻 轻 地 摇 动."
   },
   {
    "k": "ds",
    "q": "专家 们 已经 决定 把 塔 拆 开 重建。|zhuānjiāmen yǐjīng juédìng bǎ tǎ chāi kāi chóngjiàn.",
    "a": false,
    "e": [
     7,
     8
    ],
    "x": "专家 们 争论 了 几 十 年， 谁 也 不 敢 轻易 决定."
   },
   {
    "k": "dien",
    "q": "每 一 处 都 留 有 ___ 的 活动 空间。|měi yí chù dōu liú yǒu ___ de huódòng kōngjiān.",
    "o": [
     "微小",
     "庞大",
     "沉重"
    ],
    "e": [
     3
    ],
    "x": "微小: rất nhỏ. Nếu 庞大 thì tháp không vững."
   },
   {
    "k": "y",
    "q": "Bài viết chủ yếu nói về điều gì?",
    "o": [
     "Sự khéo léo của tháp gỗ cổ và cách giữ nó",
     "Cách đo động đất",
     "Lịch sử của đinh sắt"
    ],
    "e": [
     2,
     9
    ],
    "x": "Bài tả kết cấu gỗ khéo léo và thái độ thận trọng khi tu sửa."
   },
   {
    "k": "sl",
    "q": "Vì sao chuyên gia chưa sửa lớn?",
    "o": [
     "Sợ làm hỏng di sản quý",
     "Tháp vẫn hoàn hảo",
     "Không ai quan tâm"
    ],
    "e": [
     6,
     9
    ],
    "x": "Tháp đã nghiêng nhưng ai cũng thận trọng vì tôn trọng người xưa."
   }
  ]
 },
 {
  "id": "h6doc-20",
  "g": "di",
  "lv": 2,
  "t": "Đêm đầu trên cao nguyên",
  "hz": "高原上的第一夜",
  "chu": "Du lịch",
  "lines": [
   "飞机 降落 在 海拔 三 千 六 百 米 的 机场， 我 兴奋 地 跑 下 楼梯， 想 第 一 个 拍照。|fēijī jiàngluò zài hǎibá sān qiān liù bǎi mǐ de jīchǎng, wǒ xīngfèn de pǎo xià lóutī, xiǎng dì yī ge pāizhào.|Máy bay hạ cánh xuống sân bay ở độ cao ba nghìn sáu trăm mét, tôi háo hức chạy xuống cầu thang, muốn chụp ảnh đầu tiên.",
   "来 接 我 的 司机 赶忙 拦 住 我： 在 这里， 走路 要 慢， 说话 要 轻， 千万 别 跑。|lái jiē wǒ de sījī gǎnmáng lán zhù wǒ: zài zhèlǐ, zǒulù yào màn, shuōhuà yào qīng, qiānwàn bié pǎo.|Bác tài đón tôi vội ngăn lại: ở đây đi phải chậm, nói phải khẽ, tuyệt đối đừng chạy.",
   "我 心里 暗 笑 他 太 夸张， 还是 背 着 包 爬 上 了 附近 的 山坡。|wǒ xīnlǐ àn xiào tā tài kuāzhāng, háishi bēizhe bāo pá shàngle fùjìn de shānpō.|Tôi cười thầm bác nói quá, vẫn đeo ba lô trèo lên sườn núi gần đó.",
   "到 了 深夜， 头 疼 得 好像 有 人 在 里面 敲 鼓， 我 恶心 得 什么 也 吃 不 下。|dàole shēnyè, tóu téng de hǎoxiàng yǒu rén zài lǐmiàn qiāo gǔ, wǒ ěxin de shénme yě chī bu xià.|Đến đêm khuya, đầu đau như có người gõ trống bên trong, tôi buồn nôn chẳng ăn được gì.",
   "民宿 的 女 老板 端 来 一 碗 热 汤， 又 拿 来 了 氧气， 坐 在 旁边 守 到 了 天 亮。 她 每 隔 一会儿 就 问 我 好 一点儿 没有， 比 亲属 还 细心。|mínsù de nǚ lǎobǎn duān lái yì wǎn rè tāng, yòu ná láile yǎngqì, zuò zài pángbiān shǒu dàole tiān liàng. tā měi gé yíhuìr jiù wèn wǒ hǎo yìdiǎnr méiyǒu, bǐ qīnshǔ hái xìxīn.|Bà chủ homestay bưng một bát canh nóng, lại lấy cả bình oxy, ngồi bên trông đến sáng. Cứ một lúc bà lại hỏi tôi đỡ chưa, chu đáo hơn cả người nhà.",
   "她 说， 高原 不 欢迎 着急 的 人， 你 得 先 让 身体 认识 它。|tā shuō, gāoyuán bù huānyíng zháojí de rén, nǐ děi xiān ràng shēntǐ rènshi tā.|Bà nói, cao nguyên không chào đón người vội vàng, anh phải để cơ thể làm quen với nó trước.",
   "接 下来 的 两 天， 我 什么 景点 也 没 去， 只是 坐 在 院子 里 晒 太阳、 喝 茶。|jiē xiàlái de liǎng tiān, wǒ shénme jǐngdiǎn yě méi qù, zhǐshì zuò zài yuànzi li shài tàiyáng, hē chá.|Hai ngày tiếp theo, tôi chẳng đi điểm tham quan nào, chỉ ngồi trong sân phơi nắng, uống trà.",
   "第 三 天 清晨， 我 慢 慢 走 到 湖 边， 水面 像 镜子 一样， 里面 有 雪 山 的 影子。|dì sān tiān qīngchén, wǒ mànmàn zǒu dào hú biān, shuǐmiàn xiàng jìngzi yíyàng, lǐmiàn yǒu xuě shān de yǐngzi.|Sáng sớm ngày thứ ba, tôi thong thả đi ra hồ, mặt nước như gương, in bóng núi tuyết.",
   "没有 拥挤 的 游客， 也 没有 手机 信号， 只 听 得 见 自己 的 呼吸。|méiyǒu yōngjǐ de yóukè, yě méiyǒu shǒujī xìnhào, zhǐ tīng de jiàn zìjǐ de hūxī.|Không có du khách chen chúc, cũng không có sóng điện thoại, chỉ nghe thấy hơi thở của chính mình.",
   "我 终于 明白， 有些 风景 只 留 给 走 得 慢 的 人。|wǒ zhōngyú míngbai, yǒuxiē fēngjǐng zhǐ liú gěi zǒu de màn de rén.|Tôi cuối cùng cũng hiểu, có những phong cảnh chỉ dành cho người đi chậm."
  ],
  "qs": [
   {
    "k": "mc",
    "q": "Bác tài khuyên điều gì?",
    "o": [
     "Đi chậm, nói khẽ, đừng chạy",
     "Uống nhiều cà phê",
     "Chụp ảnh nhanh lên"
    ],
    "e": [
     1
    ],
    "x": "走路 要 慢， 说话 要 轻， 千万 别 跑."
   },
   {
    "k": "mc",
    "q": "Đêm đầu tiên người viết bị sao?",
    "o": [
     "Đau đầu, buồn nôn",
     "Bị ngã",
     "Bị lạc đường"
    ],
    "e": [
     3
    ],
    "x": "头 疼 và 恶心 得 什么 也 吃 不 下."
   },
   {
    "k": "ds",
    "q": "第二 天 作者 就 去 了 好 几 个 景点。|dì'èr tiān zuòzhě jiù qùle hǎo jǐ ge jǐngdiǎn.",
    "a": false,
    "e": [
     6
    ],
    "x": "两 天 里 什么 景点 也 没 去， 只是 晒 太阳、 喝 茶."
   },
   {
    "k": "dien",
    "q": "来 接 我 的 司机 ___ 拦 住 我。|lái jiē wǒ de sījī ___ lán zhù wǒ.",
    "o": [
     "赶忙",
     "未必",
     "一贯"
    ],
    "e": [
     1
    ],
    "x": "赶忙: vội vàng làm ngay."
   },
   {
    "k": "y",
    "q": "Bài viết muốn nói điều gì?",
    "o": [
     "Đi chậm mới cảm nhận được cảnh đẹp",
     "Không nên đến cao nguyên",
     "Nên đi đông người"
    ],
    "e": [
     9
    ],
    "x": "有些 风景 只 留 给 走 得 慢 的 人."
   },
   {
    "k": "sl",
    "q": "Vì sao người viết bị ốm đêm đầu?",
    "o": [
     "Không nghe lời khuyên, vận động ngay",
     "Ăn phải đồ hỏng",
     "Bị cảm trên máy bay"
    ],
    "e": [
     1,
     2
    ],
    "x": "Bác tài đã dặn đừng chạy, người viết vẫn leo núi."
   }
  ]
 }
];
