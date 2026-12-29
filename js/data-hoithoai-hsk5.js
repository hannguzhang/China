/* Hội thoại HSK 5 (js/luyen-hsk2.js). Tự soạn cho web này, CHƯA CÓ NGƯỜI BẢN NGỮ DUYỆT.
   Tạo bằng tools/tao-luyen-hsk5.py từ docs/HSK5-NGUON-LUYEN.txt: sửa ở file nguồn rồi chạy lại, không sửa ở đây.
   Cấu trúc giống data-hoithoai-hsk4.js. Kiểm tra: python3 tools/kiem-tra-luyen-hsk2.py --cap 5 */
window.DIALOGS5 = [
 {
  "id": "h5hk-01",
  "t": "Đòi lại tiền cọc",
  "hz": "退押金",
  "chu": "Nhà ở",
  "sit": "Hợp đồng thuê nhà hết hạn. Tiểu Văn dọn đi và gặp chủ nhà để lấy lại tiền cọc.",
  "goal": "Nhắc lại điều khoản hợp đồng, giải thích hư hỏng, thương lượng số tiền.",
  "who": {
   "A": "Tiểu Văn",
   "B": "Chủ nhà"
  },
  "lines": [
   "A|房东 您 好， 合同 昨天 到期， 东西 我 都 搬 走 了， 押金 今天 能 退 吗？|fángdōng nín hǎo, hétóng zuótiān dàoqī, dōngxi wǒ dōu bān zǒu le, yājīn jīntiān néng tuì ma?|Chào anh, hợp đồng hết hạn hôm qua, đồ đạc em chuyển đi hết rồi, tiền cọc hôm nay trả được không ạ?",
   "B|别 急， 我 先 检查 一下 房间。 墙 上 怎么 有 几 个 洞？|bié jí, wǒ xiān jiǎnchá yíxià fángjiān. qiáng shang zěnme yǒu jǐ ge dòng?|Đừng vội, tôi kiểm tra phòng trước đã. Sao trên tường có mấy cái lỗ?",
   "A|我 搬 进来 的 时候 就 有， 当时 我 还 拍 了 照片， 您 看。|wǒ bān jìnlai de shíhou jiù yǒu, dāngshí wǒ hái pāile zhàopiàn, nín kàn.|Lúc em chuyển vào đã có rồi, hồi đó em còn chụp ảnh, anh xem này.",
   "B|对， 的确 是 以前 留下 的。 那 卧室 的 玻璃 是 怎么 碎 的？|duì, díquè shì yǐqián liúxià de. nà wòshì de bōli shì zěnme suì de?|Ừ, đúng là có từ trước. Thế kính phòng ngủ sao lại vỡ?",
   "A|那 是 上 个 月 我 不 小心 碰 碎 的， 这个 我 负责。|nà shì shàng ge yuè wǒ bù xiǎoxīn pèng suì de, zhège wǒ fùzé.|Cái đó là tháng trước em sơ ý va vỡ, cái này em chịu.",
   "B|换 一 块 玻璃 大约 要 两 百 块， 从 押金 里 出， 行 吗？|huàn yí kuài bōli dàyuē yào liǎng bǎi kuài, cóng yājīn li chū, xíng ma?|Thay một tấm kính khoảng hai trăm, lấy từ tiền cọc ra, được không?",
   "A|两 百 有点儿 贵。 我 问 过 楼下 的 维修 师傅， 他 说 一 百 二 就 够 了。|liǎng bǎi yǒudiǎnr guì. wǒ wènguo lóuxià de wéixiū shīfu, tā shuō yì bǎi èr jiù gòu le.|Hai trăm hơi đắt. Em hỏi bác thợ sửa chữa dưới nhà rồi, bác ấy bảo một trăm hai là đủ.",
   "B|那 你 自己 找 他 换 吧， 换 好 了 我 就 把 押金 全部 退 给 你。|nà nǐ zìjǐ zhǎo tā huàn ba, huàn hǎole wǒ jiù bǎ yājīn quánbù tuì gěi nǐ.|Thế em tự gọi bác ấy thay đi, thay xong tôi trả lại toàn bộ tiền cọc.",
   "A|好， 我 现在 就 跟 他 约 时间。 对 了， 水 费 和 电 费 我 都 付 了。|hǎo, wǒ xiànzài jiù gēn tā yuē shíjiān. duì le, shuǐ fèi hé diàn fèi wǒ dōu fù le.|Vâng, em hẹn giờ với bác ấy ngay. À, tiền nước với tiền điện em trả rồi.",
   "B|我 知道。 说 真的， 像 你 这样 爱 干净 的 人 真 不 多。|wǒ zhīdào. shuō zhēnde, xiàng nǐ zhèyàng ài gānjìng de rén zhēn bù duō.|Tôi biết. Nói thật, người thuê sạch sẽ như em không nhiều đâu.",
   "A|谢谢 您。 这 两 年 您 也 很 照顾 我， 从来 没 涨 过 房租。|xièxie nín. zhè liǎng nián nín yě hěn zhàogù wǒ, cónglái méi zhǎngguo fángzū.|Cảm ơn anh. Hai năm nay anh cũng giúp em nhiều, chưa bao giờ tăng tiền nhà.",
   "B|以后 要是 有 朋友 想 租 房子， 就 介绍 给 我 吧。|yǐhòu yàoshi yǒu péngyou xiǎng zū fángzi, jiù jièshào gěi wǒ ba.|Sau này có bạn nào muốn thuê nhà thì giới thiệu cho tôi nhé."
  ],
  "gram": [
   {
    "t": "的确: quả thật",
    "x": "的确 是 以前 留下 的。 Dùng để xác nhận điều người kia nói là đúng."
   },
   {
    "t": "从…里: từ trong…",
    "x": "从 押金 里: lấy từ trong tiền cọc ra."
   },
   {
    "t": "说 真的: nói thật thì",
    "x": "Đặt đầu câu, trước khi nói cảm nghĩ thật của mình."
   }
  ],
  "ex": [
   {
    "k": "nghe",
    "q": "Mấy cái lỗ trên tường có từ khi nào?",
    "o": [
     "Từ trước khi Tiểu Văn chuyển vào",
     "Từ tháng trước",
     "Từ hôm qua"
    ],
    "e": [
     2,
     3
    ]
   },
   {
    "k": "nghe",
    "q": "Cuối cùng kính được giải quyết thế nào?",
    "o": [
     "Tiểu Văn tự gọi thợ thay",
     "Chủ nhà thay, trừ hai trăm",
     "Để nguyên, không thay"
    ],
    "e": [
     7,
     8
    ]
   },
   {
    "k": "nghe",
    "q": "Chủ nhà nhận xét gì về Tiểu Văn?",
    "o": [
     "Sạch sẽ",
     "Hay trả tiền muộn",
     "Hay làm ồn"
    ],
    "e": [
     9
    ]
   },
   {
    "k": "xep",
    "from": 4,
    "n": 4
   },
   {
    "k": "dap",
    "l": 5,
    "o": [
     "玻璃 是 从 超市 买 的。|bōli shì cóng chāoshì mǎi de.",
     "我 昨天 搬 进来 的。|wǒ zuótiān bān jìnlai de."
    ]
   },
   {
    "k": "dien",
    "l": 3,
    "w": "的确",
    "o": [
     "居然",
     "毕竟"
    ]
   },
   {
    "k": "dien",
    "l": 7,
    "w": "全部",
    "o": [
     "各自",
     "彼此"
    ]
   }
  ]
 },
 {
  "id": "h5hk-02",
  "t": "Ngày đầu thực tập",
  "hz": "第一天实习",
  "chu": "Công việc",
  "sit": "Đại Minh đến công ty thực tập ngày đầu. Chị Vương hướng dẫn công việc.",
  "goal": "Tự giới thiệu, hỏi việc phải làm, hỏi giờ giấc và chế độ.",
  "who": {
   "A": "Đại Minh",
   "B": "Chị Vương"
  },
  "lines": [
   "A|您 好， 我 是 新 来 的 实习 生 大明， 今天 来 报到。|nín hǎo, wǒ shì xīn lái de shíxí shēng Dàmíng, jīntiān lái bàodào.|Chào chị, em là Đại Minh, thực tập sinh mới, hôm nay đến nhận việc.",
   "B|欢迎！ 我 姓 王， 这 三 个 月 由 我 来 指导 你。|huānyíng! wǒ xìng Wáng, zhè sān ge yuè yóu wǒ lái zhǐdǎo nǐ.|Chào mừng em! Chị họ Vương, ba tháng này chị hướng dẫn em.",
   "A|太 好 了！ 请问 我 主要 负责 什么？|tài hǎo le! qǐngwèn wǒ zhǔyào fùzé shénme?|Tốt quá! Cho em hỏi em phụ trách chính việc gì ạ?",
   "B|先 收集 客户 的 意见， 然后 把 数据 输入 电脑， 每 周 做 一 次 分析。|xiān shōují kèhù de yìjiàn, ránhòu bǎ shùjù shūrù diànnǎo, měi zhōu zuò yí cì fēnxī.|Trước hết thu thập ý kiến khách hàng, rồi nhập dữ liệu vào máy tính, mỗi tuần phân tích một lần.",
   "A|明白 了。 我 学 过 统计， 不过 实际 经验 不足， 请 您 多 指导。|míngbai le. wǒ xuéguo tǒngjì, búguò shíjì jīngyàn bùzú, qǐng nín duō zhǐdǎo.|Em hiểu rồi. Em từng học thống kê nhưng thiếu kinh nghiệm thực tế, mong chị hướng dẫn thêm.",
   "B|没关系， 谁 都 有 第 一 次。 遇到 问题 尽量 早 一点儿 说， 别 一 个 人 忍 着。|méiguānxi, shéi dōu yǒu dì yī cì. yùdào wèntí jǐnliàng zǎo yìdiǎnr shuō, bié yí ge rén rěnzhe.|Không sao, ai cũng có lần đầu. Gặp vấn đề cố gắng nói sớm, đừng chịu đựng một mình.",
   "A|好 的。 公司 几 点 上班？ 需要 穿 西装 吗？|hǎo de. gōngsī jǐ diǎn shàngbān? xūyào chuān xīzhuāng ma?|Vâng. Công ty mấy giờ vào làm ạ? Có cần mặc com lê không?",
   "B|九 点。 平时 可以 随意， 见 客户 的 时候 再 正式 一点儿。|jiǔ diǎn. píngshí kěyǐ suíyì, jiàn kèhù de shíhou zài zhèngshì yìdiǎnr.|Chín giờ. Bình thường mặc thoải mái, lúc gặp khách thì trang trọng hơn một chút.",
   "A|实习 结束 以后， 有 机会 成为 正式 员工 吗？|shíxí jiéshù yǐhòu, yǒu jīhuì chéngwéi zhèngshì yuángōng ma?|Thực tập xong có cơ hội thành nhân viên chính thức không ạ?",
   "B|当然 有。 去年 来 了 五 个 实习 生， 留下 了 三 个。|dāngrán yǒu. qùnián láile wǔ ge shíxí shēng, liúxiàle sān ge.|Tất nhiên có. Năm ngoái có năm thực tập sinh đến, ở lại ba người.",
   "A|那 我 一定 会 好好 把握 这 次 机会！|nà wǒ yídìng huì hǎohǎo bǎwò zhè cì jīhuì!|Vậy em nhất định sẽ nắm chắc cơ hội này!",
   "B|有 决心 就 好。 走， 我 带 你 去 认识 一下 团队 的 同事。|yǒu juéxīn jiù hǎo. zǒu, wǒ dài nǐ qù rènshi yíxià tuánduì de tóngshì.|Có quyết tâm là tốt. Đi, chị dẫn em làm quen với đồng nghiệp trong nhóm."
  ],
  "gram": [
   {
    "t": "由…来: do… làm",
    "x": "由 我 来 指导 你: do chị hướng dẫn em."
   },
   {
    "t": "尽量: cố gắng hết mức có thể",
    "x": "尽量 早 一点儿 说: cố gắng nói sớm."
   },
   {
    "t": "谁 都…: ai cũng…",
    "x": "谁 都 有 第 一 次: ai cũng có lần đầu tiên."
   }
  ],
  "ex": [
   {
    "k": "nghe",
    "q": "Mỗi tuần Đại Minh phải làm gì một lần?",
    "o": [
     "Phân tích dữ liệu",
     "Gặp khách hàng",
     "Viết báo cáo cho chị Vương"
    ],
    "e": [
     3
    ]
   },
   {
    "k": "nghe",
    "q": "Khi nào cần ăn mặc trang trọng?",
    "o": [
     "Khi gặp khách",
     "Hằng ngày",
     "Vào ngày đầu tuần"
    ],
    "e": [
     7
    ]
   },
   {
    "k": "nghe",
    "q": "Năm ngoái mấy thực tập sinh được ở lại?",
    "o": [
     "Ba",
     "Năm",
     "Hai"
    ],
    "e": [
     9
    ]
   },
   {
    "k": "xep",
    "from": 2,
    "n": 4
   },
   {
    "k": "dap",
    "l": 8,
    "o": [
     "我 去年 开始 实习。|wǒ qùnián kāishǐ shíxí.",
     "正式 员工 都 在 开会。|zhèngshì yuángōng dōu zài kāihuì."
    ]
   },
   {
    "k": "dien",
    "l": 5,
    "w": "尽量",
    "o": [
     "始终",
     "从不"
    ]
   },
   {
    "k": "dien",
    "l": 10,
    "w": "把握",
    "o": [
     "避免",
     "忽视"
    ]
   }
  ]
 },
 {
  "id": "h5hk-03",
  "t": "Khám răng",
  "hz": "牙疼",
  "chu": "Sức khỏe",
  "sit": "Tiểu Văn đau răng mấy hôm, đến bệnh viện khám.",
  "goal": "Tả triệu chứng, hỏi cách chữa, hỏi điều cần tránh.",
  "who": {
   "A": "Tiểu Văn",
   "B": "Bác sĩ"
  },
  "lines": [
   "A|医生， 我 右边 的 牙 疼 了 三 天 了， 晚上 疼 得 根本 睡 不 着。|yīshēng, wǒ yòubian de yá téngle sān tiān le, wǎnshang téng de gēnběn shuì bu zháo.|Bác sĩ ơi, răng bên phải của tôi đau ba ngày rồi, tối đau đến mức không ngủ nổi.",
   "B|张 开 嘴 我 看 看。 吃 冷 的 热 的 有 什么 反应？|zhāng kāi zuǐ wǒ kàn kan. chī lěng de rè de yǒu shénme fǎnyìng?|Há miệng tôi xem. Ăn đồ lạnh, đồ nóng có phản ứng gì không?",
   "A|一 碰 到 冰 水 就 特别 疼， 热 的 还 能 忍。|yí pèng dào bīng shuǐ jiù tèbié téng, rè de hái néng rěn.|Cứ chạm nước đá là đau lắm, đồ nóng thì còn chịu được.",
   "B|这 颗 牙 坏 了， 上面 有 一 个 很 深 的 洞。 你 平时 喜欢 吃 甜品 吧？|zhè kē yá huài le, shàngmiàn yǒu yí ge hěn shēn de dòng. nǐ píngshí xǐhuan chī tiánpǐn ba?|Cái răng này hỏng rồi, trên có một lỗ rất sâu. Bình thường chị thích ăn đồ ngọt phải không?",
   "A|唉， 工作 一 紧张， 我 就 想 吃 巧克力。 这 颗 牙 保 不 住 了 吗？|ài, gōngzuò yì jǐnzhāng, wǒ jiù xiǎng chī qiǎokèlì. zhè kē yá bǎo bu zhù le ma?|Haizz, cứ công việc căng là tôi lại muốn ăn sô-cô-la. Cái răng này không giữ được nữa ạ?",
   "B|别 担心， 还 来得及 治。 今天 先 洗 牙， 下 周 再 把 洞 填 好。|bié dānxīn, hái láidejí zhì. jīntiān xiān xǐ yá, xià zhōu zài bǎ dòng tián hǎo.|Đừng lo, vẫn chữa kịp. Hôm nay lấy cao răng trước, tuần sau trám lỗ lại.",
   "A|会 很 痛苦 吗？ 我 从小 就 怕 看 牙。|huì hěn tòngkǔ ma? wǒ cóngxiǎo jiù pà kàn yá.|Có đau lắm không ạ? Từ nhỏ tôi đã sợ khám răng.",
   "B|放心， 会 给 你 用 药 的。 你 对 什么 药物 过敏 吗？|fàngxīn, huì gěi nǐ yòng yào de. nǐ duì shénme yàowù guòmǐn ma?|Yên tâm, sẽ dùng thuốc cho chị. Chị có dị ứng thuốc gì không?",
   "A|好像 没有。 治疗 以后 有 什么 要 注意 的？|hǎoxiàng méiyǒu. zhìliáo yǐhòu yǒu shénme yào zhùyì de?|Hình như không. Chữa xong cần chú ý gì ạ?",
   "B|两 个 小时 之 内 别 吃 东西， 这 几 天 尽量 用 左边 吃饭。|liǎng ge xiǎoshí zhī nèi bié chī dōngxi, zhè jǐ tiān jǐnliàng yòng zuǒbian chīfàn.|Trong hai tiếng đừng ăn gì, mấy hôm nay cố gắng ăn bên trái.",
   "A|巧克力 呢？ 完全 不 能 吃 了？|qiǎokèlì ne? wánquán bù néng chī le?|Còn sô-cô-la? Không được ăn nữa hẳn ạ?",
   "B|适当 吃 一点儿 可以， 关键 是 吃 完 马上 刷 牙。|shìdàng chī yìdiǎnr kěyǐ, guānjiàn shì chī wán mǎshàng shuā yá.|Ăn vừa phải một chút thì được, quan trọng là ăn xong đánh răng ngay."
  ],
  "gram": [
   {
    "t": "一…就…: cứ… là…",
    "x": "一 碰 到 冰 水 就 特别 疼: cứ chạm nước đá là rất đau."
   },
   {
    "t": "根本 + 不/没: hoàn toàn không",
    "x": "根本 睡 不 着: hoàn toàn không ngủ được."
   },
   {
    "t": "来得及: còn kịp",
    "x": "还 来得及 治: vẫn còn kịp chữa."
   }
  ],
  "ex": [
   {
    "k": "nghe",
    "q": "Răng đau nhất khi nào?",
    "o": [
     "Khi gặp nước đá",
     "Khi ăn đồ nóng",
     "Khi nói chuyện"
    ],
    "e": [
     2
    ]
   },
   {
    "k": "nghe",
    "q": "Tuần sau bác sĩ sẽ làm gì?",
    "o": [
     "Trám lỗ răng",
     "Nhổ răng",
     "Làm sạch răng"
    ],
    "e": [
     5
    ]
   },
   {
    "k": "nghe",
    "q": "Về sô-cô-la, bác sĩ khuyên gì?",
    "o": [
     "Ăn ít, ăn xong đánh răng",
     "Không được ăn nữa",
     "Chỉ ăn buổi sáng"
    ],
    "e": [
     11
    ]
   },
   {
    "k": "xep",
    "from": 1,
    "n": 4
   },
   {
    "k": "dap",
    "l": 6,
    "o": [
     "牙刷 在 桌子 上。|yáshuā zài zhuōzi shang.",
     "我 昨天 没有 刷 牙。|wǒ zuótiān méiyǒu shuā yá."
    ]
   },
   {
    "k": "dien",
    "l": 0,
    "w": "根本",
    "o": [
     "简直",
     "似乎"
    ]
   },
   {
    "k": "dien",
    "l": 11,
    "w": "适当",
    "o": [
     "陆续",
     "居然"
    ]
   }
  ]
 },
 {
  "id": "h5hk-04",
  "t": "Mua xe đạp cũ",
  "hz": "买二手自行车",
  "chu": "Mua sắm",
  "sit": "Đại Minh xem được tin bán xe đạp cũ của Tiểu Lý trên mạng, hẹn gặp để xem xe.",
  "goal": "Hỏi tình trạng hàng cũ, thử, mặc cả, chốt cách trả tiền.",
  "who": {
   "A": "Đại Minh",
   "B": "Tiểu Lý"
  },
  "lines": [
   "A|你好， 我 在 网上 看到 你 要 出售 一 辆 二手 自行车， 还 在 吗？|nǐhǎo, wǒ zài wǎngshang kàndào nǐ yào chūshòu yí liàng èrshǒu zìxíngchē, hái zài ma?|Chào bạn, mình thấy trên mạng bạn bán một chiếc xe đạp cũ, còn không?",
   "B|在， 就是 这 辆。 我 骑 了 一 年 半， 保 养 得 很 好。|zài, jiùshì zhè liàng. wǒ qíle yì nián bàn, bǎo yǎng de hěn hǎo.|Còn, chính là chiếc này. Mình đi một năm rưỡi, giữ gìn rất tốt.",
   "A|外观 挺 新 的。 这里 怎么 有点儿 弯？|wàiguān tǐng xīn de. zhèlǐ zěnme yǒudiǎnr wān?|Bề ngoài khá mới. Chỗ này sao hơi cong?",
   "B|上次 摔 了 一下， 不 影响 使用， 你 可以 骑 一 圈 试 试。|shàngcì shuāile yíxià, bù yǐngxiǎng shǐyòng, nǐ kěyǐ qí yì quān shì shi.|Lần trước bị ngã một cái, không ảnh hưởng gì, bạn đi thử một vòng xem.",
   "A|骑 起来 很 轻松， 就是 座位 有点儿 低。|qí qǐlai hěn qīngsōng, jiùshì zuòwèi yǒudiǎnr dī.|Đi rất nhẹ, chỉ là yên hơi thấp.",
   "B|这个 简单， 我 现在 就 帮 你 调 高 一点儿。|zhège jiǎndān, wǒ xiànzài jiù bāng nǐ tiáo gāo yìdiǎnr.|Cái này đơn giản, mình chỉnh cao lên cho bạn ngay.",
   "A|你 为什么 要 卖 呢？|nǐ wèishénme yào mài ne?|Vì sao bạn lại bán?",
   "B|我 毕业 了， 下 个 月 去 外地 工作， 带 不 走， 留 着 又 占 地方。|wǒ bìyè le, xià ge yuè qù wàidì gōngzuò, dài bu zǒu, liúzhe yòu zhàn dìfang.|Mình tốt nghiệp rồi, tháng sau đi nơi khác làm, không mang theo được, để lại thì chiếm chỗ.",
   "A|原来 如此。 网上 写 的 是 四 百， 能 不 能 再 优惠 一点儿？|yuánlái rúcǐ. wǎngshang xiě de shì sì bǎi, néng bu néng zài yōuhuì yìdiǎnr?|Ra vậy. Trên mạng ghi bốn trăm, bớt thêm chút được không?",
   "B|三 百 六 吧， 另外 再 赠送 你 一 把 锁 和 一 个 灯。|sān bǎi liù ba, lìngwài zài zèngsòng nǐ yì bǎ suǒ hé yí ge dēng.|Ba trăm sáu nhé, mình tặng thêm một cái khóa và một cái đèn.",
   "A|就 这么 定 了！ 我 现在 就 转 给 你， 收到 了 吗？|jiù zhème dìng le! wǒ xiànzài jiù zhuǎn gěi nǐ, shōudào le ma?|Chốt! Mình chuyển cho bạn luôn, nhận được chưa?",
   "B|收到 了。 骑 车 注意 安全， 希望 它 能 一直 陪伴 你 到 毕业。|shōudào le. qí chē zhùyì ānquán, xīwàng tā néng yìzhí péibàn nǐ dào bìyè.|Nhận được rồi. Đi xe cẩn thận nhé, mong nó theo bạn đến lúc tốt nghiệp."
  ],
  "gram": [
   {
    "t": "V + 起来: khi làm thì thấy…",
    "x": "骑 起来 很 轻松: đi thì thấy rất nhẹ."
   },
   {
    "t": "就是…: chỉ có điều…",
    "x": "Nêu một điểm chưa vừa ý sau khi khen."
   },
   {
    "t": "原来 如此: thì ra là vậy",
    "x": "Nói khi vừa hiểu ra lý do."
   }
  ],
  "ex": [
   {
    "k": "nghe",
    "q": "Xe có vấn đề gì khi đi thử?",
    "o": [
     "Yên hơi thấp",
     "Bánh xe hỏng",
     "Phanh không ăn"
    ],
    "e": [
     4
    ]
   },
   {
    "k": "nghe",
    "q": "Vì sao Tiểu Lý bán xe?",
    "o": [
     "Sắp đi nơi khác làm việc",
     "Muốn mua xe mới",
     "Xe quá cũ"
    ],
    "e": [
     7
    ]
   },
   {
    "k": "nghe",
    "q": "Cuối cùng Đại Minh trả bao nhiêu?",
    "o": [
     "360 đồng",
     "400 đồng",
     "300 đồng"
    ],
    "e": [
     8,
     9
    ]
   },
   {
    "k": "xep",
    "from": 6,
    "n": 4
   },
   {
    "k": "dap",
    "l": 6,
    "o": [
     "我 骑 车 去 上班。|wǒ qí chē qù shàngbān.",
     "自行车 是 蓝色 的。|zìxíngchē shì lánsè de."
    ]
   },
   {
    "k": "dien",
    "l": 9,
    "w": "赠送",
    "o": [
     "领取",
     "退还"
    ]
   },
   {
    "k": "dien",
    "l": 11,
    "w": "陪伴",
    "o": [
     "安慰",
     "想念"
    ]
   }
  ]
 },
 {
  "id": "h5hk-05",
  "t": "Bạn cùng phòng",
  "hz": "宿舍里的矛盾",
  "chu": "Bạn bè",
  "sit": "Trương Anh kể với Đại Minh chuyện không hợp với bạn cùng phòng ký túc xá.",
  "goal": "Than phiền, nghe lời khuyên, tìm cách nói chuyện thẳng thắn.",
  "who": {
   "A": "Trương Anh",
   "B": "Đại Minh"
  },
  "lines": [
   "A|大明， 我 想 换 宿舍， 实在 受不了 跟 我 一起 住 的 人 了。|Dàmíng, wǒ xiǎng huàn sùshè, shízài shòubu liǎo gēn wǒ yìqǐ zhù de rén le.|Đại Minh, mình muốn đổi phòng ký túc, thật sự chịu không nổi bạn cùng phòng nữa.",
   "B|怎么 了？ 你们 以前 相处 得 不 是 挺 好 吗？|zěnme le? nǐmen yǐqián xiāngchǔ de bú shì tǐng hǎo ma?|Sao vậy? Trước đây hai bạn vẫn hòa thuận lắm mà?",
   "A|她 每天 半夜 还 在 看 直播， 声音 又 大， 灯 也 不 关。|tā měitiān bànyè hái zài kàn zhíbō, shēngyīn yòu dà, dēng yě bù guān.|Nửa đêm nào cô ấy cũng còn xem livestream, tiếng thì to, đèn cũng không tắt.",
   "B|你 跟 她 谈 过 这 件 事 吗？|nǐ gēn tā tánguo zhè jiàn shì ma?|Bạn nói chuyện này với cô ấy chưa?",
   "A|没有。 我 怕 伤害 感情， 只好 一直 忍 着。|méiyǒu. wǒ pà shānghài gǎnqíng, zhǐhǎo yìzhí rěnzhe.|Chưa. Mình sợ mất lòng, đành nhịn mãi.",
   "B|可是 你 不 说， 她 或许 根本 没 意识 到。|kěshì nǐ bù shuō, tā huòxǔ gēnběn méi yìshí dào.|Nhưng bạn không nói, có lẽ cô ấy hoàn toàn không nhận ra.",
   "A|那 我 该 怎么 开 口 呢？ 总 不 能 直接 骂 她 吧。|nà wǒ gāi zěnme kāi kǒu ne? zǒng bù néng zhíjiē mà tā ba.|Vậy mình nên mở lời thế nào? Đâu thể mắng thẳng cô ấy.",
   "B|先 说 说 自己 的 感受， 再 一起 商量 一 个 规定， 比如 十 一 点 以后 戴 耳机。|xiān shuō shuo zìjǐ de gǎnshòu, zài yìqǐ shāngliang yí ge guīdìng, bǐrú shíyī diǎn yǐhòu dài ěrjī.|Trước hết nói cảm nhận của mình, rồi cùng bàn một quy định, ví dụ sau mười một giờ đeo tai nghe.",
   "A|万一 她 不 高兴 呢？|wànyī tā bù gāoxìng ne?|Lỡ cô ấy không vui thì sao?",
   "B|真正 的 朋友 不 会 因为 一 句 真诚 的 话 就 生气。|zhēnzhèng de péngyou bú huì yīnwèi yí jù zhēnchéng de huà jiù shēngqì.|Bạn thật sự sẽ không giận chỉ vì một câu nói chân thành.",
   "A|你 说 得 有 道理。 其实 她 也 有 优点， 上次 我 发烧， 是 她 整 夜 照顾 我 的。|nǐ shuō de yǒu dàolǐ. qíshí tā yě yǒu yōudiǎn, shàngcì wǒ fāshāo, shì tā zhěng yè zhàogù wǒ de.|Bạn nói có lý. Thật ra cô ấy cũng có ưu điểm, lần trước mình sốt, chính cô ấy chăm mình cả đêm.",
   "B|你 看， 换 宿舍 容易， 换 一 个 好 朋友 可 就 难 了。|nǐ kàn, huàn sùshè róngyì, huàn yí ge hǎo péngyou kě jiù nán le.|Đấy, đổi phòng thì dễ, đổi một người bạn tốt thì khó lắm."
  ],
  "gram": [
   {
    "t": "总 不 能…吧: đâu thể… được",
    "x": "总 不 能 直接 骂 她 吧: đâu thể mắng thẳng."
   },
   {
    "t": "万一: lỡ như, nhỡ",
    "x": "万一 她 不 高兴 呢？ Nói về việc xấu ít khả năng xảy ra."
   },
   {
    "t": "或许: có lẽ",
    "x": "或许 trang trọng hơn 可能 một chút."
   }
  ],
  "ex": [
   {
    "k": "nghe",
    "q": "Bạn cùng phòng làm gì khiến Trương Anh khó chịu?",
    "o": [
     "Xem livestream ồn lúc nửa đêm",
     "Không dọn phòng",
     "Hay dẫn bạn về"
    ],
    "e": [
     2
    ]
   },
   {
    "k": "nghe",
    "q": "Vì sao Trương Anh chưa nói?",
    "o": [
     "Sợ mất lòng",
     "Không có thời gian",
     "Đã báo quản lý"
    ],
    "e": [
     4
    ]
   },
   {
    "k": "nghe",
    "q": "Đại Minh gợi ý quy định gì?",
    "o": [
     "Sau mười một giờ đeo tai nghe",
     "Mười một giờ phải ngủ",
     "Thay nhau tắt đèn"
    ],
    "e": [
     7
    ]
   },
   {
    "k": "xep",
    "from": 3,
    "n": 4
   },
   {
    "k": "dap",
    "l": 8,
    "o": [
     "她 的 耳机 很 贵。|tā de ěrjī hěn guì.",
     "我们 宿舍 在 三 楼。|wǒmen sùshè zài sān lóu."
    ]
   },
   {
    "k": "dien",
    "l": 5,
    "w": "或许",
    "o": [
     "逐渐",
     "亲自"
    ]
   },
   {
    "k": "dien",
    "l": 10,
    "w": "道理",
    "o": [
     "理由",
     "意识"
    ]
   }
  ]
 },
 {
  "id": "h5hk-06",
  "t": "Khách sạn hết phòng",
  "hz": "预订出错了",
  "chu": "Du lịch",
  "sit": "Trương Anh đến khách sạn lúc tối muộn, lễ tân không tìm thấy phòng đã đặt.",
  "goal": "Đưa bằng chứng đặt phòng, yêu cầu giải quyết, chấp nhận phương án khác.",
  "who": {
   "A": "Trương Anh",
   "B": "Lễ tân"
  },
  "lines": [
   "A|您 好， 我 预订 了 一 间 两 个 人 的 房间， 这 是 我 的 身份证。|nín hǎo, wǒ yùdìngle yì jiān liǎng ge rén de fángjiān, zhè shì wǒ de shēnfènzhèng.|Chào anh, tôi đã đặt một phòng đôi, đây là chứng minh thư của tôi.",
   "B|请 等 一下。 抱歉， 系统 里 没有 显示 您 的 名字。|qǐng děng yíxià. bàoqiàn, xìtǒng li méiyǒu xiǎnshì nín de míngzi.|Xin chờ một chút. Xin lỗi, hệ thống không hiện tên chị.",
   "A|不 可能！ 我 上 周 就 付 了 钱， 您 看， 这 是 确认 短信。|bù kěnéng! wǒ shàng zhōu jiù fùle qián, nín kàn, zhè shì quèrèn duǎnxìn.|Không thể nào! Tuần trước tôi đã trả tiền rồi, anh xem, đây là tin nhắn xác nhận.",
   "B|日期 没 错。 可能 是 平台 没有 及时 把 信息 传 过来。|rìqī méi cuò. kěnéng shì píngtái méiyǒu jíshí bǎ xìnxī chuán guòlái.|Ngày thì đúng. Có thể là nền tảng không chuyển thông tin sang kịp.",
   "A|那 现在 怎么办？ 都 快 十 二 点 了， 我 还 带 着 孩子。|nà xiànzài zěnmebàn? dōu kuài shí'èr diǎn le, wǒ hái dàizhe háizi.|Vậy giờ làm sao? Sắp mười hai giờ rồi, tôi còn dẫn theo con.",
   "B|实在 对不起。 那 种 房间 已经 住 满 了， 只 剩 下 一 间 更 大 的 房间。|shízài duìbuqǐ. nà zhǒng fángjiān yǐjīng zhù mǎn le, zhǐ shèng xià yì jiān gèng dà de fángjiān.|Thật sự xin lỗi. Loại phòng đó kín hết rồi, chỉ còn một phòng lớn hơn.",
   "A|要 加 多少 钱？ 这 可 不 是 我 造成 的。|yào jiā duōshao qián? zhè kě bú shì wǒ zàochéng de.|Phải thêm bao nhiêu? Đây không phải do tôi gây ra.",
   "B|您 放心， 不 需要 加 钱， 这 是 我们 应当 承担 的。|nín fàngxīn, bù xūyào jiā qián, zhè shì wǒmen yīngdāng chéngdān de.|Chị yên tâm, không cần thêm tiền, đây là phần chúng tôi phải chịu.",
   "A|好 吧。 明天 早上 我 要 让 那个 平台 赔 钱， 你们 能 提供 证据 吗？|hǎo ba. míngtiān zǎoshang wǒ yào ràng nàge píngtái péi qián, nǐmen néng tígōng zhèngjù ma?|Thôi được. Sáng mai tôi sẽ bắt nền tảng kia đền tiền, bên anh cung cấp bằng chứng được không?",
   "B|可以， 我 给 您 打印 一 份 情况 说明。|kěyǐ, wǒ gěi nín dǎyìn yí fèn qíngkuàng shuōmíng.|Được, tôi in cho chị một bản giải trình.",
   "A|谢谢， 你 的 态度 让 我 感觉 好多 了。|xièxie, nǐ de tàidù ràng wǒ gǎnjué hǎoduō le.|Cảm ơn, thái độ của anh làm tôi thấy dễ chịu hơn nhiều.",
   "B|这 是 钥匙， 在 八 楼。 早餐 也 免费 送 给 您 和 孩子。|zhè shì yàoshi, zài bā lóu. zǎocān yě miǎnfèi sòng gěi nín hé háizi.|Đây là chìa khóa, ở tầng tám. Bữa sáng cũng xin tặng miễn phí chị và cháu."
  ],
  "gram": [
   {
    "t": "都…了: đã… rồi",
    "x": "都 快 十 二 点 了: đã sắp mười hai giờ rồi, giọng sốt ruột."
   },
   {
    "t": "只 剩 下: chỉ còn lại",
    "x": "只 剩 下 一 个 房间: chỉ còn một phòng."
   },
   {
    "t": "应当: nên, phải",
    "x": "Trang trọng hơn 应该, hay dùng khi nói về trách nhiệm."
   }
  ],
  "ex": [
   {
    "k": "nghe",
    "q": "Trương Anh đưa gì ra để chứng minh?",
    "o": [
     "Tin nhắn xác nhận",
     "Hóa đơn giấy",
     "Ảnh phòng"
    ],
    "e": [
     2
    ]
   },
   {
    "k": "nghe",
    "q": "Cuối cùng Trương Anh ở phòng nào?",
    "o": [
     "Phòng lớn hơn",
     "Phòng hai người như đã đặt",
     "Khách sạn khác"
    ],
    "e": [
     5,
     7
    ]
   },
   {
    "k": "nghe",
    "q": "Lễ tân in gì cho Trương Anh?",
    "o": [
     "Bản giải trình",
     "Vé ăn sáng",
     "Hợp đồng"
    ],
    "e": [
     9
    ]
   },
   {
    "k": "xep",
    "from": 4,
    "n": 4
   },
   {
    "k": "dap",
    "l": 6,
    "o": [
     "早餐 在 一 楼 餐厅。|zǎocān zài yī lóu cāntīng.",
     "孩子 已经 睡 着 了。|háizi yǐjīng shuì zháo le."
    ]
   },
   {
    "k": "dien",
    "l": 6,
    "w": "造成",
    "o": [
     "达成",
     "组成"
    ]
   },
   {
    "k": "dien",
    "l": 7,
    "w": "承担",
    "o": [
     "承认",
     "担任"
    ]
   }
  ]
 },
 {
  "id": "h5hk-07",
  "t": "Bàn giá với nhà cung cấp",
  "hz": "谈合作",
  "chu": "Công việc",
  "sit": "Công ty của Trương Anh muốn nhập túi thủ công. Trương Anh gặp giám đốc Lý để bàn giá.",
  "goal": "Nêu nhu cầu, trả giá, đưa điều kiện, hẹn ký hợp đồng.",
  "who": {
   "A": "Trương Anh",
   "B": "Giám đốc Lý"
  },
  "lines": [
   "A|李 经理， 你们 寄 来 的 包 我们 看 过 了， 质量 很 可靠。|Lǐ jīnglǐ, nǐmen jì lái de bāo wǒmen kànguo le, zhìliàng hěn kěkào.|Giám đốc Lý, túi bên anh gửi chúng tôi xem rồi, chất lượng rất đáng tin.",
   "B|谢谢！ 我们 的 包 全部 是 手工 制作 的， 不 含 有害 物质。|xièxie! wǒmen de bāo quánbù shì shǒugōng zhìzuò de, bù hán yǒuhài wùzhì.|Cảm ơn! Túi của chúng tôi hoàn toàn làm thủ công, không chứa chất độc hại.",
   "A|不过 每 个 三 十 五 块， 超出 了 我们 的 计划。|búguò měi ge sānshíwǔ kuài, chāochūle wǒmen de jìhuà.|Nhưng mỗi cái ba mươi lăm đồng thì vượt kế hoạch của chúng tôi.",
   "B|最近 材料 一直 在 涨价， 这个 价格 的 利润 已经 很 低 了。|zuìjìn cáiliào yìzhí zài zhǎngjià, zhège jiàgé de lìrùn yǐjīng hěn dī le.|Gần đây nguyên liệu tăng giá liên tục, giá này lợi nhuận đã rất thấp.",
   "A|假如 我们 一 次 订 五 千 个 呢？|jiǎrú wǒmen yí cì dìng wǔ qiān ge ne?|Giả sử chúng tôi đặt một lần năm nghìn cái thì sao?",
   "B|数量 这么 大 的话， 可以 降 到 三 十 一 块。|shùliàng zhème dà dehuà, kěyǐ jiàng dào sānshíyī kuài.|Số lượng lớn vậy thì có thể giảm xuống ba mươi mốt đồng.",
   "A|三 十 块 整 吧， 运费 由 我们 负担， 怎么样？|sānshí kuài zhěng ba, yùnfèi yóu wǒmen fùdān, zěnmeyàng?|Ba mươi đồng chẵn nhé, phí vận chuyển bên tôi chịu, thế nào?",
   "B|行， 但是 要 先 付 百 分 之 四 十。|xíng, dànshì yào xiān fù bǎi fēn zhī sìshí.|Được, nhưng phải trả trước bốn mươi phần trăm.",
   "A|可以 接受。 最 快 什么 时候 能 交 货？|kěyǐ jiēshòu. zuì kuài shénme shíhou néng jiāo huò?|Chấp nhận được. Nhanh nhất bao giờ giao được hàng?",
   "B|签 合同 以后 四 十 天 之 内。 包装 上 要 打印 你们 的 标志 吗？|qiān hétóng yǐhòu sìshí tiān zhī nèi. bāozhuāng shang yào dǎyìn nǐmen de biāozhì ma?|Trong bốn mươi ngày sau khi ký hợp đồng. Trên bao bì có in biểu trưng của bên chị không?",
   "A|要， 设计 图 明天 发 给 您。 合同 就 定 在 周 五 签 吧。|yào, shèjì tú míngtiān fā gěi nín. hétóng jiù dìng zài zhōu wǔ qiān ba.|Có, bản thiết kế mai tôi gửi anh. Hợp đồng định thứ sáu ký nhé.",
   "B|好， 希望 这 是 我们 长期 合作 的 开始。|hǎo, xīwàng zhè shì wǒmen chángqī hézuò de kāishǐ.|Vâng, mong đây là khởi đầu cho hợp tác lâu dài của chúng ta."
  ],
  "gram": [
   {
    "t": "假如…呢: giả sử… thì sao",
    "x": "假如 我们 一 次 订 五 千 个 呢？ Đưa điều kiện để thương lượng."
   },
   {
    "t": "…的话: nếu…",
    "x": "数量 这么 大 的话: nếu số lượng lớn như vậy."
   },
   {
    "t": "由…负担: do… chịu (chi phí)",
    "x": "运费 由 我们 负担: phí vận chuyển do chúng tôi chịu."
   }
  ],
  "ex": [
   {
    "k": "nghe",
    "q": "Giá cuối cùng mỗi túi là bao nhiêu?",
    "o": [
     "30 đồng",
     "31 đồng",
     "35 đồng"
    ],
    "e": [
     6,
     7
    ]
   },
   {
    "k": "nghe",
    "q": "Ai chịu phí vận chuyển?",
    "o": [
     "Bên Trương Anh",
     "Bên giám đốc Lý",
     "Mỗi bên một nửa"
    ],
    "e": [
     6
    ]
   },
   {
    "k": "nghe",
    "q": "Sau khi ký bao lâu thì giao hàng?",
    "o": [
     "Trong 40 ngày",
     "Trong 14 ngày",
     "Vào thứ sáu"
    ],
    "e": [
     9
    ]
   },
   {
    "k": "xep",
    "from": 4,
    "n": 4
   },
   {
    "k": "dap",
    "l": 8,
    "o": [
     "我 周 五 晚上 有 空。|wǒ zhōu wǔ wǎnshang yǒu kòng.",
     "货物 放 在 车库 里。|huòwù fàng zài chēkù li."
    ]
   },
   {
    "k": "dien",
    "l": 4,
    "w": "假如",
    "o": [
     "哪怕",
     "既然"
    ]
   },
   {
    "k": "dien",
    "l": 11,
    "w": "合作",
    "o": [
     "竞争",
     "交换"
    ]
   }
  ]
 },
 {
  "id": "h5hk-08",
  "t": "Phỏng vấn người thợ sửa đồng hồ",
  "hz": "采访修表师傅",
  "chu": "Phỏng vấn",
  "sit": "Tiểu Văn làm phóng viên trường, đến phỏng vấn ông Vương sửa đồng hồ bốn mươi năm.",
  "goal": "Đặt câu hỏi phỏng vấn, hỏi lý do, cảm nghĩ, dự định.",
  "who": {
   "A": "Tiểu Văn",
   "B": "Ông Vương"
  },
  "lines": [
   "A|王 师傅， 感谢 您 接受 采访。 您 从事 这 一 行 多 久 了？|Wáng shīfu, gǎnxiè nín jiēshòu cǎifǎng. nín cóngshì zhè yì xíng duō jiǔ le?|Bác Vương, cảm ơn bác nhận lời phỏng vấn. Bác làm nghề này bao lâu rồi ạ?",
   "B|四 十 多 年 了。 十 七 岁 那 年， 我 开始 跟 父亲 学 修 表。|sìshí duō nián le. shíqī suì nà nián, wǒ kāishǐ gēn fùqīn xué xiū biǎo.|Hơn bốn mươi năm rồi. Năm mười bảy tuổi bác bắt đầu học sửa đồng hồ từ bố.",
   "A|现在 大家 都 看 手机， 还有 人 来 修 表 吗？|xiànzài dàjiā dōu kàn shǒujī, háiyǒu rén lái xiū biǎo ma?|Giờ ai cũng xem giờ trên điện thoại, còn người đến sửa đồng hồ không ạ?",
   "B|少 多 了。 不过 来 的 人， 拿 来 的 往往 不 只是 一 块 表。|shǎo duō le. búguò lái de rén, ná lái de wǎngwǎng bù zhǐshì yí kuài biǎo.|Ít đi nhiều. Nhưng người đến thường không chỉ mang đến một chiếc đồng hồ.",
   "A|您 这 句 话 是 什么 意思？|nín zhè jù huà shì shénme yìsi?|Câu này của bác nghĩa là sao ạ?",
   "B|上 个 月 有 位 姑娘， 拿 来 外公 留下 的 旧 表， 停 了 二 十 年 了。|shàng ge yuè yǒu wèi gūniang, ná lái wàigōng liúxià de jiù biǎo, tíngle èrshí nián le.|Tháng trước có cô gái mang đến chiếc đồng hồ cũ ông ngoại để lại, ngừng chạy hai mươi năm rồi.",
   "A|修 好 了 吗？|xiū hǎo le ma?|Sửa được không ạ?",
   "B|花 了 我 整整 九 天。 它 重新 走 动 的 时候， 姑娘 的 眼泪 一下 子 就 下来 了。|huāle wǒ zhěngzhěng jiǔ tiān. tā chóngxīn zǒu dòng de shíhou, gūniang de yǎnlèi yíxià zi jiù xiàlái le.|Mất của bác tròn chín ngày. Lúc nó chạy lại, cô gái bật khóc ngay.",
   "A|真 动人。 这 份 工作 最 需要 什么？|zhēn dòngrén. zhè fèn gōngzuò zuì xūyào shénme?|Cảm động thật. Nghề này cần nhất điều gì ạ?",
   "B|耐心。 有的 东西 比 大米 还 小， 手 一 动 就 全 坏 了。|nàixīn. yǒude dōngxi bǐ dàmǐ hái xiǎo, shǒu yí dòng jiù quán huài le.|Kiên nhẫn. Có thứ còn nhỏ hơn hạt gạo, động tay một cái là hỏng hết.",
   "A|您 打算 什么 时候 退休？|nín dǎsuàn shénme shíhou tuìxiū?|Bác định bao giờ nghỉ hưu ạ?",
   "B|只要 眼睛 还 看 得 见， 我 就 不 关 门。 时间 在 我 手 里 走， 心里 很 平静。|zhǐyào yǎnjing hái kàn de jiàn, wǒ jiù bù guān mén. shíjiān zài wǒ shǒu li zǒu, xīnlǐ hěn píngjìng.|Chỉ cần mắt còn nhìn thấy thì bác chưa đóng cửa. Thời gian chạy trong tay mình, lòng thấy yên."
  ],
  "gram": [
   {
    "t": "从事: làm (nghề)",
    "x": "从事 这 一 行: làm nghề này. 从事 dùng trong văn trang trọng."
   },
   {
    "t": "往往: thường thường",
    "x": "Nói điều hay xảy ra theo kinh nghiệm."
   },
   {
    "t": "只要…就…: chỉ cần… thì…",
    "x": "只要 眼睛 还 看 得 见， 我 就 不 关 门。"
   }
  ],
  "ex": [
   {
    "k": "nghe",
    "q": "Bác Vương học nghề từ ai?",
    "o": [
     "Bố",
     "Ông ngoại",
     "Thầy ở trường"
    ],
    "e": [
     1
    ]
   },
   {
    "k": "nghe",
    "q": "Chiếc đồng hồ của cô gái đã ngừng bao lâu?",
    "o": [
     "Hai mươi năm",
     "Chín ngày",
     "Bốn mươi năm"
    ],
    "e": [
     5
    ]
   },
   {
    "k": "nghe",
    "q": "Theo bác, nghề này cần nhất điều gì?",
    "o": [
     "Kiên nhẫn",
     "Sức khỏe",
     "Vốn"
    ],
    "e": [
     9
    ]
   },
   {
    "k": "xep",
    "from": 4,
    "n": 4
   },
   {
    "k": "dap",
    "l": 10,
    "o": [
     "我 四 十 年 前 退休 的。|wǒ sìshí nián qián tuìxiū de.",
     "那 块 表 是 我 父亲 的。|nà kuài biǎo shì wǒ fùqīn de."
    ]
   },
   {
    "k": "dien",
    "l": 0,
    "w": "从事",
    "o": [
     "担任",
     "实行"
    ]
   },
   {
    "k": "dien",
    "l": 7,
    "w": "整整",
    "o": [
     "陆续",
     "逐步"
    ]
   }
  ]
 },
 {
  "id": "h5hk-09",
  "t": "Có nên nuôi mèo không",
  "hz": "要不要养猫",
  "chu": "Gia đình",
  "sit": "Đại Minh muốn nhận nuôi một con mèo, Tiểu Văn hỏi kỹ xem có hợp không.",
  "goal": "Nêu mong muốn, phản biện bằng câu hỏi, cân nhắc trách nhiệm.",
  "who": {
   "A": "Đại Minh",
   "B": "Tiểu Văn"
  },
  "lines": [
   "A|小文， 我 想 养 一 只 猫， 你 觉得 怎么样？|Xiǎo Wén, wǒ xiǎng yǎng yì zhī māo, nǐ juéde zěnmeyàng?|Tiểu Văn, mình muốn nuôi một con mèo, cậu thấy sao?",
   "B|怎么 突然 想 养 宠物 了？|zěnme tūrán xiǎng yǎng chǒngwù le?|Sao tự nhiên muốn nuôi thú cưng?",
   "A|一 个 人 住 太 安静 了， 下班 回家 连 个 说话 的 都 没有。|yí ge rén zhù tài ānjìng le, xiàbān huíjiā lián ge shuōhuà de dōu méiyǒu.|Ở một mình yên ắng quá, tan làm về nhà đến người nói chuyện cũng không có.",
   "B|可是 你 经常 出差， 谁 替 你 照顾 它 呢？|kěshì nǐ jīngcháng chūchāi, shéi tì nǐ zhàogù tā ne?|Nhưng cậu hay đi công tác, ai chăm nó giúp cậu?",
   "A|我 可以 买 一 台 自动 喂 猫 的 机器， 猫 也 比较 独立。|wǒ kěyǐ mǎi yì tái zìdòng wèi māo de jīqì, māo yě bǐjiào dúlì.|Mình có thể mua máy cho ăn tự động, mèo cũng khá độc lập mà.",
   "B|机器 能 给 它 吃 的， 却 不 能 陪伴 它。 你 想 过 费用 吗？|jīqì néng gěi tā chī de, què bù néng péibàn tā. nǐ xiǎngguo fèiyong ma?|Máy cho nó ăn được, nhưng không bầu bạn với nó được. Cậu nghĩ đến chi phí chưa?",
   "A|食物 每 个 月 两 百 左右 吧， 我 负担 得 起。|shíwù měi ge yuè liǎng bǎi zuǒyòu ba, wǒ fùdān de qǐ.|Đồ ăn mỗi tháng khoảng hai trăm thôi, mình lo được.",
   "B|还有 看病 打针 的 钱 呢。 而且 猫 能 活 十 五 年， 这 可 不 是 一时 的 兴趣。|háiyǒu kànbìng dǎzhēn de qián ne. érqiě māo néng huó shíwǔ nián, zhè kě bú shì yìshí de xìngqù.|Còn tiền khám bệnh, tiêm nữa. Với lại mèo sống được mười lăm năm, đây đâu phải hứng nhất thời.",
   "A|你 这么 一 说， 我 倒 有点儿 犹豫 了。|nǐ zhème yì shuō, wǒ dào yǒudiǎnr yóuyù le.|Cậu nói vậy mình lại hơi do dự.",
   "B|我 不 是 反对 你。 下 个 月 我 去 旅行， 你 先 照顾 我 家 的 猫 半 个 月 试 试。|wǒ bú shì fǎnduì nǐ. xià ge yuè wǒ qù lǚxíng, nǐ xiān zhàogù wǒ jiā de māo bàn ge yuè shì shi.|Mình không phản đối cậu. Tháng sau mình đi du lịch, cậu chăm thử mèo nhà mình nửa tháng xem.",
   "A|好 主意！ 既 帮 了 你 的 忙， 又 能 了解 自己 是不是 适合。|hǎo zhǔyi! jì bāngle nǐ de máng, yòu néng liǎojiě zìjǐ shìbushì shihé.|Ý hay! Vừa giúp được cậu, vừa biết mình có hợp không.",
   "B|提前 告诉 你， 它 每天 早上 五 点 准时 叫 你 起床！|tíqián gàosu nǐ, tā měitiān zǎoshang wǔ diǎn zhǔnshí jiào nǐ qǐchuáng!|Báo trước nhé, năm giờ sáng nào nó cũng đúng giờ gọi cậu dậy!"
  ],
  "gram": [
   {
    "t": "连…都…: đến… cũng…",
    "x": "连 个 说话 的 都 没有: đến người để nói chuyện cũng không có."
   },
   {
    "t": "V + 得 起: đủ sức (tiền) làm",
    "x": "负担 得 起: lo được chi phí."
   },
   {
    "t": "既…又…: vừa… vừa…",
    "x": "既 帮 了 你 的 忙， 又 能 了解 自己。"
   }
  ],
  "ex": [
   {
    "k": "nghe",
    "q": "Vì sao Đại Minh muốn nuôi mèo?",
    "o": [
     "Ở một mình thấy yên ắng quá",
     "Được bạn tặng",
     "Nhà có chuột"
    ],
    "e": [
     2
    ]
   },
   {
    "k": "nghe",
    "q": "Tiểu Văn nhắc đến điều gì?",
    "o": [
     "Mèo sống mười lăm năm",
     "Mèo rất sợ người lạ",
     "Nhà quá chật"
    ],
    "e": [
     7
    ]
   },
   {
    "k": "nghe",
    "q": "Cuối cùng Đại Minh sẽ làm gì?",
    "o": [
     "Chăm thử mèo của Tiểu Văn nửa tháng",
     "Mua mèo ngay",
     "Thôi không nuôi"
    ],
    "e": [
     9,
     10
    ]
   },
   {
    "k": "xep",
    "from": 5,
    "n": 4
   },
   {
    "k": "dap",
    "l": 1,
    "o": [
     "猫 喜欢 喝 牛奶。|māo xǐhuan hē niúnǎi.",
     "我 昨天 去 出差 了。|wǒ zuótiān qù chūchāi le."
    ]
   },
   {
    "k": "dien",
    "l": 5,
    "w": "陪伴",
    "o": [
     "参观",
     "代替"
    ]
   },
   {
    "k": "dien",
    "l": 8,
    "w": "犹豫",
    "o": [
     "骄傲",
     "得意"
    ]
   }
  ]
 },
 {
  "id": "h5hk-10",
  "t": "Tặng quà gì",
  "hz": "送什么礼物",
  "chu": "Bạn bè",
  "sit": "Đồng nghiệp sắp cưới. Trương Anh và Tiểu Lý bàn nên tặng gì.",
  "goal": "Đề xuất, bác ý kiến khéo léo, giải thích phong tục.",
  "who": {
   "A": "Trương Anh",
   "B": "Tiểu Lý"
  },
  "lines": [
   "A|下 周 六 王 老师 结婚， 咱们 送 什么 好 呢？|xià zhōu liù Wáng lǎoshī jiéhūn, zánmen sòng shénme hǎo ne?|Thứ bảy tuần sau thầy Vương cưới, mình tặng gì được nhỉ?",
   "B|送 一 个 大 闹钟 怎么样？ 放 在 客厅 里 又 实用 又 漂亮。|sòng yí ge dà nàozhōng zěnmeyàng? fàng zài kètīng li yòu shíyòng yòu piàoliang.|Tặng một cái đồng hồ báo thức to thế nào? Để ở phòng khách vừa tiện vừa đẹp.",
   "A|千万 别！ 在 中国， 结婚 送 闹钟 会 带 来 坏 运气。|qiānwàn bié! zài Zhōngguó, jiéhūn sòng nàozhōng huì dài lái huài yùnqi.|Tuyệt đối đừng! Ở Trung Quốc, cưới mà tặng đồng hồ báo thức là mang vận xui đấy.",
   "B|为什么？ 我 还是 第 一 次 听说。|wèishénme? wǒ háishi dì yī cì tīngshuō.|Vì sao? Lần đầu mình nghe nói đấy.",
   "A|因为 这个 礼物 的 发音 跟 一 句 不 好 的 话 很 像， 意味着 告别。|yīnwèi zhège lǐwù de fāyīn gēn yí jù bù hǎo de huà hěn xiàng, yìwèizhe gàobié.|Vì phát âm của món quà này rất giống một câu không hay, mang nghĩa vĩnh biệt.",
   "B|原来 如此， 还 好 我 问 了 你。 那 送 红包 呢？|yuánlái rúcǐ, hái hǎo wǒ wènle nǐ. nà sòng hóngbāo ne?|Ra vậy, may mà hỏi bạn. Thế tặng phong bì thì sao?",
   "A|红包 最 常见， 不过 数字 有 讲究， 最好 是 双 数。|hóngbāo zuì chángjiàn, búguò shùzì yǒu jiǎngjiu, zuìhǎo shì shuāng shù.|Phong bì là phổ biến nhất, nhưng con số có kiêng kỵ, tốt nhất là số chẵn.",
   "B|那 就 送 六 百， 代表 一切 顺利？|nà jiù sòng liù bǎi, dàibiǎo yíqiè shùnlì?|Vậy tặng sáu trăm, tượng trưng mọi sự thuận lợi?",
   "A|对！ 另外 再 加 一 束 鲜花， 祝 福 的 话 由 你 来 写。|duì! lìngwài zài jiā yí shù xiānhuā, zhù fú de huà yóu nǐ lái xiě.|Đúng! Thêm một bó hoa tươi nữa, lời chúc thì bạn viết.",
   "B|写 什么 呢？ 我 的 毛笔 字 可 拿 不 出 手。|xiě shénme ne? wǒ de máobǐ zì kě ná bu chū shǒu.|Viết gì đây? Chữ bút lông của mình xấu lắm.",
   "A|用 电脑 打印 也 行， 关键 是 有 心。|yòng diànnǎo dǎyìn yě xíng, guānjiàn shì yǒu xīn.|In bằng máy tính cũng được, quan trọng là tấm lòng.",
   "B|好， 那 我 就 写： 愿 你们 永远 彼此 陪伴， 幸福 到 老。|hǎo, nà wǒ jiù xiě: yuàn nǐmen yǒngyuǎn bǐcǐ péibàn, xìngfú dào lǎo.|Được, thế mình viết: chúc hai người mãi ở bên nhau, hạnh phúc đến già."
  ],
  "gram": [
   {
    "t": "千万 别…: tuyệt đối đừng…",
    "x": "Dùng để khuyên ngăn mạnh."
   },
   {
    "t": "意味着: có nghĩa là",
    "x": "意味着 告别: mang nghĩa chia tay."
   },
   {
    "t": "有 讲究: có quy tắc riêng",
    "x": "数字 有 讲究: con số có quy tắc, không chọn bừa."
   }
  ],
  "ex": [
   {
    "k": "nghe",
    "q": "Vì sao không nên tặng đồng hồ báo thức?",
    "o": [
     "Phát âm giống câu không hay",
     "Quá đắt",
     "Thầy Vương có rồi"
    ],
    "e": [
     2,
     4
    ]
   },
   {
    "k": "nghe",
    "q": "Số tiền nên thế nào?",
    "o": [
     "Là số chẵn",
     "Càng nhiều càng tốt",
     "Là số lẻ"
    ],
    "e": [
     6
    ]
   },
   {
    "k": "nghe",
    "q": "Ai viết lời chúc?",
    "o": [
     "Tiểu Lý",
     "Trương Anh",
     "Thầy Vương"
    ],
    "e": [
     8
    ]
   },
   {
    "k": "xep",
    "from": 4,
    "n": 4
   },
   {
    "k": "dap",
    "l": 3,
    "o": [
     "客厅 里 有 一 张 大 桌子。|kètīng li yǒu yì zhāng dà zhuōzi.",
     "我 下 周 六 没有 时间。|wǒ xià zhōu liù méiyǒu shíjiān."
    ]
   },
   {
    "k": "dien",
    "l": 4,
    "w": "意味着",
    "o": [
     "等于",
     "属于"
    ]
   },
   {
    "k": "dien",
    "l": 7,
    "w": "代表",
    "o": [
     "代替",
     "表扬"
    ]
   }
  ]
 },
 {
  "id": "h5hk-11",
  "t": "Bài tiểu luận nhóm",
  "hz": "小组论文",
  "chu": "Học tập",
  "sit": "Nhóm của Tiểu Văn sắp phải nộp tiểu luận mà Tiểu Lý chưa làm xong phần mình.",
  "goal": "Nhắc việc, nghe lý do, chia lại việc, đặt mốc thời gian.",
  "who": {
   "A": "Tiểu Văn",
   "B": "Tiểu Lý"
  },
  "lines": [
   "A|小 李， 论文 下 周 一 就 要 提交 了， 你 那 部分 写 得 怎么样 了？|Xiǎo Lǐ, lùnwén xià zhōu yī jiù yào tíjiāo le, nǐ nà bùfen xiě de zěnmeyàng le?|Tiểu Lý, thứ hai tuần sau phải nộp tiểu luận rồi, phần của cậu viết đến đâu rồi?",
   "B|说 真的， 我 才 写 了 个 开 头。 资料 太 多， 不 知道 怎么 概括。|shuō zhēnde, wǒ cái xiěle ge kāi tóu. zīliào tài duō, bù zhīdào zěnme gàikuò.|Nói thật, mình mới viết được đoạn mở đầu. Tài liệu nhiều quá, không biết tóm lại thế nào.",
   "A|你 应该 早 一点儿 告诉 我们。 现在 只 剩 四 天 了。|nǐ yīnggāi zǎo yìdiǎnr gàosu wǒmen. xiànzài zhǐ shèng sì tiān le.|Cậu nên nói sớm với bọn mình chứ. Giờ chỉ còn bốn ngày.",
   "B|对不起， 我 以为 自己 能 处理 好， 结果 越 写 越 乱。|duìbuqǐ, wǒ yǐwéi zìjǐ néng chǔlǐ hǎo, jiéguǒ yuè xiě yuè luàn.|Xin lỗi, mình tưởng tự lo được, kết quả càng viết càng rối.",
   "A|别 光 抱怨 了， 咱们 把 任务 重新 分配 一下。|bié guāng bàoyuàn le, zánmen bǎ rènwu chóngxīn fēnpèi yíxià.|Đừng chỉ than nữa, mình chia lại việc đi.",
   "B|好。 数据 分析 我 比较 熟练， 这个 我 今天 晚上 就 能 完成。|hǎo. shùjù fēnxī wǒ bǐjiào shúliàn, zhège wǒ jīntiān wǎnshang jiù néng wánchéng.|Ừ. Phân tích dữ liệu thì mình khá quen, cái này tối nay mình xong được.",
   "A|那 资料 由 我 和 大明 来 整理， 你 周 五 以前 写 出 结论。|nà zīliào yóu wǒ hé Dàmíng lái zhěnglǐ, nǐ zhōu wǔ yǐqián xiě chū jiélùn.|Vậy tài liệu để mình và Đại Minh sắp xếp, cậu viết kết luận trước thứ sáu.",
   "B|图 表 谁 来 做？ 教授 说 过 要 有 明显 的 对比。|tú biǎo shéi lái zuò? jiàoshòu shuōguo yào yǒu míngxiǎn de duìbǐ.|Biểu bảng ai làm? Giáo sư nói phải có so sánh rõ ràng.",
   "A|张英 擅长 设计， 我 已经 问 过 她 了， 她 愿意 帮忙。|Zhāng Yīng shàncháng shèjì, wǒ yǐjīng wènguo tā le, tā yuànyì bāngmáng.|Trương Anh giỏi thiết kế, mình hỏi rồi, bạn ấy sẵn lòng giúp.",
   "B|太 好 了。 周 六 咱们 在 图书馆 集合， 从 第 一 页 开始 检查 一 遍？|tài hǎo le. zhōu liù zánmen zài túshūguǎn jíhé, cóng dì yī yè kāishǐ jiǎnchá yí biàn?|Tốt quá. Thứ bảy mình tập trung ở thư viện, kiểm tra từ trang đầu một lượt nhé?",
   "A|没 问题。 记住， 下次 遇到 困难 要 及时 沟通。|méi wèntí. jìzhù, xiàcì yùdào kùnnan yào jíshí gōutōng.|Không vấn đề gì. Nhớ nhé, lần sau gặp khó khăn phải trao đổi kịp thời.",
   "B|这 次 的 事 我 一定 记住， 谢谢 你们 没有 放弃 我。|zhè cì de shì wǒ yídìng jìzhù, xièxie nǐmen méiyǒu fàngqì wǒ.|Chuyện lần này mình nhất định nhớ, cảm ơn các cậu không bỏ rơi mình."
  ],
  "gram": [
   {
    "t": "越…越…: càng… càng…",
    "x": "Hai việc cùng tăng theo nhau."
   },
   {
    "t": "才 + số lượng: mới được chừng ấy",
    "x": "才 写 了 个 开 头: mới viết được đoạn mở đầu."
   },
   {
    "t": "从…开始: bắt đầu từ…",
    "x": "从 第 一 页 开始 检查: kiểm tra từ trang đầu."
   }
  ],
  "ex": [
   {
    "k": "nghe",
    "q": "Tiểu Lý viết được đến đâu?",
    "o": [
     "Đoạn mở đầu",
     "Phần kết luận",
     "Gần xong"
    ],
    "e": [
     1
    ]
   },
   {
    "k": "nghe",
    "q": "Trương Anh giúp việc gì?",
    "o": [
     "Làm biểu bảng",
     "Phân tích dữ liệu",
     "Sắp xếp tài liệu"
    ],
    "e": [
     7,
     8
    ]
   },
   {
    "k": "nghe",
    "q": "Thứ bảy cả nhóm làm gì?",
    "o": [
     "Kiểm tra lại cả bài",
     "Nộp bài",
     "Đi gặp giáo sư"
    ],
    "e": [
     9
    ]
   },
   {
    "k": "xep",
    "from": 4,
    "n": 4
   },
   {
    "k": "dap",
    "l": 7,
    "o": [
     "周 一 是 我 的 生日。|zhōu yī shì wǒ de shēngrì.",
     "论文 有 三 十 页。|lùnwén yǒu sānshí yè."
    ]
   },
   {
    "k": "dien",
    "l": 8,
    "w": "擅长",
    "o": [
     "成长",
     "延长"
    ]
   },
   {
    "k": "dien",
    "l": 10,
    "w": "沟通",
    "o": [
     "打扰",
     "误会"
    ]
   }
  ]
 },
 {
  "id": "h5hk-12",
  "t": "Xe hỏng giữa đường",
  "hz": "车坏在路上",
  "chu": "Sự cố",
  "sit": "Đại Minh lái xe trên đường cao tốc thì xe hỏng, gọi điện cho đường dây cứu hộ.",
  "goal": "Báo vị trí, tả sự cố, làm theo hướng dẫn an toàn.",
  "who": {
   "A": "Đại Minh",
   "B": "Nhân viên cứu hộ"
  },
  "lines": [
   "A|喂， 您 好！ 我 的 车 突然 停 了， 怎么 也 开 不 动。|wèi, nín hǎo! wǒ de chē tūrán tíng le, zěnme yě kāi bu dòng.|A lô, chào anh! Xe tôi đột nhiên chết máy, làm cách nào cũng không chạy được.",
   "B|您 别 着急， 请问 您 现在 在 什么 位置？|nín bié zháojí, qǐngwèn nín xiànzài zài shénme wèizhì?|Anh đừng hoảng, cho hỏi anh đang ở vị trí nào?",
   "A|在 去 上海 的 高速 公路 上， 刚 过 一 个 加油站， 大概 两 公里。|zài qù Shànghǎi de gāosù gōnglù shang, gāng guò yí ge jiāyóuzhàn, dàgài liǎng gōnglǐ.|Trên đường cao tốc đi Thượng Hải, vừa qua một trạm xăng, khoảng hai cây số.",
   "B|车上 有 几 个 人？ 有 没有 人 受伤？|chēshang yǒu jǐ ge rén? yǒu méiyǒu rén shòushāng?|Trên xe có mấy người? Có ai bị thương không?",
   "A|只有 我 和 我 太太， 我们 都 平安。|zhǐyǒu wǒ hé wǒ tàitai, wǒmen dōu píng'ān.|Chỉ có tôi và vợ tôi, chúng tôi đều an toàn.",
   "B|好。 请 马上 打开 车 灯， 把 红色 的 牌子 放 在 车 后面 一 百 五 十 米 的 地方。|hǎo. qǐng mǎshàng dǎkāi chē dēng, bǎ hóngsè de páizi fàng zài chē hòumiàn yì bǎi wǔshí mǐ de dìfang.|Tốt. Xin bật đèn xe ngay, đặt tấm biển đỏ cách đuôi xe một trăm năm mươi mét.",
   "A|放 好 了。 外面 在 下雨， 我们 能 在 车 里 等 吗？|fàng hǎo le. wàimiàn zài xiàyǔ, wǒmen néng zài chē li děng ma?|Đặt xong rồi. Ngoài trời đang mưa, chúng tôi đợi trong xe được không?",
   "B|绝对 不行， 太 危险 了！ 请 站 到 路边 安全 的 地方 去。|juéduì bùxíng, tài wēixiǎn le! qǐng zhàn dào lùbiān ānquán de dìfang qù.|Tuyệt đối không được, nguy hiểm lắm! Xin ra đứng ở chỗ an toàn bên đường.",
   "A|明白 了。 你们 多 久 能 到？|míngbai le. nǐmen duō jiǔ néng dào?|Hiểu rồi. Các anh bao lâu thì đến?",
   "B|维修 车 已经 出发 了， 预计 二 十 五 分钟 到达。|wéixiū chē yǐjīng chūfā le, yùjì èrshíwǔ fēnzhōng dàodá.|Xe sửa chữa đã xuất phát, dự tính hai mươi lăm phút đến nơi.",
   "A|费用 怎么 算？ 我 买 了 保险。|fèiyong zěnme suàn? wǒ mǎile bǎoxiǎn.|Chi phí tính thế nào? Tôi có mua bảo hiểm.",
   "B|保险 公司 会 承担 大 部分。 请 别 关 手机， 注意 安全。|bǎoxiǎn gōngsī huì chéngdān dà bùfen. qǐng bié guān shǒujī, zhùyì ānquán.|Công ty bảo hiểm sẽ chịu phần lớn. Xin đừng tắt điện thoại và chú ý an toàn."
  ],
  "gram": [
   {
    "t": "怎么 也 + phủ định: làm thế nào cũng không",
    "x": "怎么 也 开 不 动: làm thế nào cũng không chạy."
   },
   {
    "t": "绝对: tuyệt đối",
    "x": "绝对 不行: tuyệt đối không được, cấm hoàn toàn."
   },
   {
    "t": "预计: dự tính",
    "x": "预计 đứng trước con số hoặc thời gian đã ước tính."
   }
  ],
  "ex": [
   {
    "k": "nghe",
    "q": "Xe hỏng ở đâu?",
    "o": [
     "Đường cao tốc, qua trạm xăng hai cây số",
     "Trong trạm xăng",
     "Trong thành phố Thượng Hải"
    ],
    "e": [
     2
    ]
   },
   {
    "k": "nghe",
    "q": "Vì sao không được đợi trong xe?",
    "o": [
     "Nguy hiểm",
     "Xe hết điện",
     "Trời mưa to"
    ],
    "e": [
     6,
     7
    ]
   },
   {
    "k": "nghe",
    "q": "Bao lâu nữa xe sửa chữa đến?",
    "o": [
     "25 phút",
     "15 phút",
     "2 tiếng"
    ],
    "e": [
     9
    ]
   },
   {
    "k": "xep",
    "from": 5,
    "n": 4
   },
   {
    "k": "dap",
    "l": 3,
    "o": [
     "我 买 的 是 新 车。|wǒ mǎi de shì xīn chē.",
     "加油站 在 前面。|jiāyóuzhàn zài qiánmiàn."
    ]
   },
   {
    "k": "dien",
    "l": 7,
    "w": "绝对",
    "o": [
     "相对",
     "针对"
    ]
   },
   {
    "k": "dien",
    "l": 9,
    "w": "预计",
    "o": [
     "评价",
     "设计"
    ]
   }
  ]
 },
 {
  "id": "h5hk-13",
  "t": "Thuyết phục bố mẹ đi du lịch",
  "hz": "说服爸妈去旅行",
  "chu": "Gia đình",
  "sit": "Trương Anh muốn mời bố mẹ đi du lịch, nhưng mẹ tiếc tiền.",
  "goal": "Mời, phản bác lý do, dùng lý lẽ và cảm xúc để thuyết phục.",
  "who": {
   "A": "Trương Anh",
   "B": "Mẹ"
  },
  "lines": [
   "A|妈， 国庆 我 想 请 您 和 爸爸 去 北京 旅行。|mā, guóqìng wǒ xiǎng qǐng nín hé bàba qù Běijīng lǚxíng.|Mẹ ơi, Quốc khánh con muốn mời bố mẹ đi Bắc Kinh du lịch.",
   "B|花 那个 钱 干什么？ 在家 看 看 电视 不 是 挺 好 的 吗？|huā nàge qián gànshénme? zàijiā kàn kan diànshì bú shì tǐng hǎo de ma?|Tốn tiền vào đấy làm gì? Ở nhà xem tivi chẳng phải tốt sao?",
   "A|您 总 说 等 退休 了 就 去， 都 退休 三 年 了， 哪儿 也 没 去。|nín zǒng shuō děng tuìxiūle jiù qù, dōu tuìxiū sān nián le, nǎr yě méi qù.|Mẹ cứ bảo nghỉ hưu rồi sẽ đi, nghỉ ba năm rồi mà chẳng đi đâu.",
   "B|你 爸爸 腰 不 好， 坐 长途 车 受不了。|nǐ bàba yāo bù hǎo, zuò chángtú chē shòubu liǎo.|Lưng bố con không tốt, ngồi xe đường dài không chịu được.",
   "A|咱们 坐 飞机， 三 个 小时 就 到。 行程 我 也 安排 得 很 轻松， 每天 只 去 一 个 地方。|zánmen zuò fēijī, sān ge xiǎoshí jiù dào. xíngchéng wǒ yě ānpái de hěn qīngsōng, měitiān zhǐ qù yí ge dìfang.|Mình đi máy bay, ba tiếng là đến. Lịch trình con cũng xếp rất nhẹ, mỗi ngày chỉ đi một nơi.",
   "B|家里 的 花 没 人 浇 怎么办？|jiālǐ de huā méi rén jiāo zěnmebàn?|Hoa ở nhà không ai tưới thì sao?",
   "A|我 跟 楼上 的 大妈 说 好 了， 她 愿意 帮忙。|wǒ gēn lóushàng de dàmā shuō hǎo le, tā yuànyì bāngmáng.|Con nói với bác gái tầng trên rồi, bác ấy sẵn lòng giúp.",
   "B|你 倒 是 把 什么 都 想 到 了。 得 花 不 少 钱 吧？|nǐ dào shì bǎ shénme dōu xiǎng dào le. děi huā bù shǎo qián ba?|Con nghĩ đến đủ thứ rồi nhỉ. Chắc tốn không ít tiền?",
   "A|机票 和 酒店 我 早 就 订 好 了， 退 的话 反而 要 损失 一半。|jīpiào hé jiǔdiàn wǒ zǎo jiù dìng hǎo le, tuì dehuà fǎn'ér yào sǔnshī yíbàn.|Vé máy bay và khách sạn con đặt từ lâu rồi, trả lại thì mất một nửa.",
   "B|你 这 孩子， 怎么 不 事先 跟 我们 商量！|nǐ zhè háizi, zěnme bú shìxiān gēn wǒmen shāngliang!|Cái con bé này, sao không bàn trước với bố mẹ!",
   "A|商量 了 您 肯定 不 同意。 小时候 都 是 你们 陪 我， 现在 该 我 陪 你们 了。|shāngliangle nín kěndìng bù tóngyì. xiǎoshíhou dōu shì nǐmen péi wǒ, xiànzài gāi wǒ péi nǐmen le.|Bàn thì chắc chắn mẹ không đồng ý. Hồi nhỏ toàn bố mẹ đưa con đi, giờ đến lượt con đưa bố mẹ đi.",
   "B|好， 好， 那 我 得 去 买 一 双 舒服 的 鞋。|hǎo, hǎo, nà wǒ děi qù mǎi yì shuāng shūfu de xié.|Được rồi, được rồi, thế mẹ phải đi mua đôi giày thoải mái đã."
  ],
  "gram": [
   {
    "t": "不 是…吗？: chẳng phải… sao?",
    "x": "不 是 挺 好 的 吗？ Câu hỏi để khẳng định."
   },
   {
    "t": "反而: trái lại",
    "x": "退 的话 反而 要 损失 一半: trả lại thì lại mất một nửa, ngược với mong muốn tiết kiệm."
   },
   {
    "t": "该 + người: đến lượt",
    "x": "该 我 陪 你们 了: đến lượt con đi cùng bố mẹ."
   }
  ],
  "ex": [
   {
    "k": "nghe",
    "q": "Mẹ lo điều gì về bố?",
    "o": [
     "Lưng không tốt",
     "Không thích máy bay",
     "Bận việc"
    ],
    "e": [
     3
    ]
   },
   {
    "k": "nghe",
    "q": "Ai sẽ tưới hoa?",
    "o": [
     "Bác gái tầng trên",
     "Bố",
     "Không ai"
    ],
    "e": [
     6
    ]
   },
   {
    "k": "nghe",
    "q": "Vì sao Trương Anh không bàn trước?",
    "o": [
     "Biết mẹ sẽ không đồng ý",
     "Quên mất",
     "Vé rẻ, phải đặt ngay"
    ],
    "e": [
     10
    ]
   },
   {
    "k": "xep",
    "from": 3,
    "n": 4
   },
   {
    "k": "dap",
    "l": 5,
    "o": [
     "这些 花 是 红色 的。|zhèxiē huā shì hóngsè de.",
     "我 每天 坐 飞机 上班。|wǒ měitiān zuò fēijī shàngbān."
    ]
   },
   {
    "k": "dien",
    "l": 8,
    "w": "反而",
    "o": [
     "从而",
     "因而"
    ]
   },
   {
    "k": "dien",
    "l": 9,
    "w": "事先",
    "o": [
     "随后",
     "至今"
    ]
   }
  ]
 },
 {
  "id": "h5hk-14",
  "t": "Làm việc ở nhà",
  "hz": "在家办公好不好",
  "chu": "Công việc",
  "sit": "Công ty cho nhân viên làm ở nhà hai ngày một tuần. Tiểu Lý và Đại Minh có ý kiến khác nhau.",
  "goal": "Nêu quan điểm, đưa ví dụ, phản bác lịch sự, tìm điểm chung.",
  "who": {
   "A": "Tiểu Lý",
   "B": "Đại Minh"
  },
  "lines": [
   "A|公司 宣布， 从 下 个 月 起 每 周 可以 在家 办公 两 天， 你 赞成 吗？|gōngsī xuānbù, cóng xià ge yuè qǐ měi zhōu kěyǐ zàijiā bàngōng liǎng tiān, nǐ zànchéng ma?|Công ty thông báo từ tháng sau mỗi tuần được làm ở nhà hai ngày, cậu tán thành không?",
   "B|双 手 赞成！ 光 是 上 下班， 我 每天 就 要 浪费 三 个 小时。|shuāng shǒu zànchéng! guāng shì shàng xiàbān, wǒ měitiān jiù yào làngfèi sān ge xiǎoshí.|Tán thành cả hai tay! Chỉ riêng đi làm về mỗi ngày mình đã phí ba tiếng.",
   "A|我 倒 有点儿 担心， 在 家里 很 难 集中 精神。|wǒ dào yǒudiǎnr dānxīn, zài jiālǐ hěn nán jízhōng jīngshen.|Mình thì hơi lo, ở nhà khó tập trung lắm.",
   "B|这 要 看 个人 的 习惯。 我 在家 反而 效率 更 高， 没有 人 打断 我。|zhè yào kàn gèrén de xíguàn. wǒ zàijiā fǎn'ér xiàolǜ gèng gāo, méiyǒu rén dǎduàn wǒ.|Cái này tùy thói quen mỗi người. Mình ở nhà lại hiệu quả hơn, không ai ngắt lời mình.",
   "A|可是 团队 合作 呢？ 面 对面 一 分钟 能 说 清楚 的 事， 发 消息 要 半天。|kěshì tuánduì hézuò ne? miàn duìmiàn yì fēnzhōng néng shuō qīngchu de shì, fā xiāoxi yào bàntiān.|Còn làm việc nhóm thì sao? Chuyện nói trực tiếp một phút là rõ, nhắn tin mất cả buổi.",
   "B|所以 才 只有 两 天， 重要 的 会议 可以 集中 在 另外 三 天。|suǒyǐ cái zhǐyǒu liǎng tiān, zhòngyào de huìyì kěyǐ jízhōng zài lìngwài sān tiān.|Thế nên mới chỉ có hai ngày, họp quan trọng dồn vào ba ngày còn lại.",
   "A|还有 一 个 问题， 工作 和 生活 的 时间 会 变 得 模糊。|háiyǒu yí ge wèntí, gōngzuò hé shēnghuó de shíjiān huì biàn de móhu.|Còn một vấn đề nữa, giờ làm và giờ sinh hoạt sẽ lẫn vào nhau.",
   "B|这 一 点 我 同意。 朋友 在家 上班 以后， 晚上 十 点 还 在 回 邮件。|zhè yì diǎn wǒ tóngyì. péngyou zàijiā shàngbān yǐhòu, wǎnshang shí diǎn hái zài huí yóujiàn.|Điểm này mình đồng ý. Bạn mình từ khi làm ở nhà, mười giờ tối vẫn trả lời thư, dường như đã quên từ lâu mục tiêu ngày trước.",
   "A|那 你 打算 怎么 避免？|nà nǐ dǎsuàn zěnme bìmiǎn?|Thế cậu định tránh thế nào?",
   "B|给 自己 定 个 规则： 六 点 准时 关 电脑， 然后 出门 跑步。|gěi zìjǐ dìng ge guīzé: liù diǎn zhǔnshí guān diànnǎo, ránhòu chūmén pǎobù.|Đặt quy tắc cho mình: sáu giờ đúng tắt máy tính rồi ra ngoài chạy bộ.",
   "A|听 起来 不错。 要 不 咱们 先 试 一 个 月， 再 总结 经验？|tīng qǐlai búcuò. yào bù zánmen xiān shì yí ge yuè, zài zǒngjié jīngyàn?|Nghe được đấy. Hay mình thử một tháng rồi rút kinh nghiệm?",
   "B|行， 到 时候 用 数据 说话。|xíng, dào shíhou yòng shùjù shuōhuà.|Được, đến lúc đó để số liệu lên tiếng."
  ],
  "gram": [
   {
    "t": "光 是…就…: chỉ riêng… đã…",
    "x": "光 是 上 下班 就 要 三 个 小时: chỉ riêng đi làm về đã mất ba tiếng."
   },
   {
    "t": "倒: thì lại (khác ý người kia)",
    "x": "我 倒 有点儿 担心: mình thì lại hơi lo."
   },
   {
    "t": "从…起: kể từ…",
    "x": "从 下 个 月 起: kể từ tháng sau."
   }
  ],
  "ex": [
   {
    "k": "nghe",
    "q": "Đại Minh mất bao lâu đi làm về mỗi ngày?",
    "o": [
     "Ba tiếng",
     "Hai tiếng",
     "Một tiếng"
    ],
    "e": [
     1
    ]
   },
   {
    "k": "nghe",
    "q": "Tiểu Lý lo gì về làm việc nhóm?",
    "o": [
     "Nhắn tin mất nhiều thời gian hơn",
     "Không có máy tính",
     "Đồng nghiệp lười"
    ],
    "e": [
     4
    ]
   },
   {
    "k": "nghe",
    "q": "Quy tắc của Đại Minh là gì?",
    "o": [
     "Sáu giờ tắt máy tính",
     "Mười giờ trả lời thư",
     "Mỗi ngày họp một lần"
    ],
    "e": [
     9
    ]
   },
   {
    "k": "xep",
    "from": 6,
    "n": 4
   },
   {
    "k": "dap",
    "l": 8,
    "o": [
     "我 家 离 公司 很 远。|wǒ jiā lí gōngsī hěn yuǎn.",
     "会议 已经 结束 了。|huìyì yǐjīng jiéshù le."
    ]
   },
   {
    "k": "dien",
    "l": 2,
    "w": "集中",
    "o": [
     "组合",
     "扩大"
    ]
   },
   {
    "k": "dien",
    "l": 10,
    "w": "总结",
    "o": [
     "概念",
     "结构"
    ]
   }
  ]
 },
 {
  "id": "h5hk-15",
  "t": "Tạm biệt ở sân bay",
  "hz": "机场告别",
  "chu": "Bạn bè",
  "sit": "Tiểu Văn học xong, sắp về nước. Đại Minh ra sân bay tiễn.",
  "goal": "Nhắc kỷ niệm, cảm ơn, hứa giữ liên lạc, chúc lên đường.",
  "who": {
   "A": "Đại Minh",
   "B": "Tiểu Văn"
  },
  "lines": [
   "A|行李 都 办 好 了 吗？ 还有 一 个 小时 才 登机。|xíngli dōu bàn hǎo le ma? háiyǒu yí ge xiǎoshí cái dēngjī.|Hành lý gửi xong chưa? Còn một tiếng nữa mới lên máy bay.",
   "B|办 好 了。 谢谢 你 专门 请假 来 送 我。|bàn hǎo le. xièxie nǐ zhuānmén qǐngjià lái sòng wǒ.|Xong rồi. Cảm ơn cậu xin nghỉ riêng để tiễn mình.",
   "A|应该 的。 时间 过 得 真 快， 你 刚 来 的 时候， 连 点 菜 都 不 会。|yīnggāi de. shíjiān guò de zhēn kuài, nǐ gāng lái de shíhou, lián diǎn cài dōu bú huì.|Nên mà. Thời gian trôi nhanh thật, lúc cậu mới đến, gọi món còn không biết.",
   "B|是 啊， 有 一 次 我 想 要 一 碗 汤， 结果 服务员 给 我 拿 来 一 碗 糖！|shì a, yǒu yí cì wǒ xiǎng yào yì wǎn tāng, jiéguǒ fúwùyuán gěi wǒ ná lái yì wǎn táng!|Đúng thế, có lần mình muốn một bát canh, kết quả phục vụ mang cho mình một bát đường!",
   "A|哈哈， 这个 笑话 我 能 讲 一辈子。|hāhā, zhège xiàohua wǒ néng jiǎng yíbèizi.|Ha ha, chuyện cười này mình kể được cả đời.",
   "B|这 三 年， 多 亏 有 你 帮助， 我 才 坚持 下来。|zhè sān nián, duō kuī yǒu nǐ bāngzhù, wǒ cái jiānchí xiàlái.|Ba năm nay, nhờ có cậu giúp mình mới kiên trì được.",
   "A|别 这么 说， 你 也 教 会 了 我 很 多， 比如 怎么 乐观 地 面对 困难。|bié zhème shuō, nǐ yě jiāo huìle wǒ hěn duō, bǐrú zěnme lèguān de miànduì kùnnan.|Đừng nói vậy, cậu cũng dạy mình nhiều điều, ví dụ lạc quan đối mặt khó khăn.",
   "B|这 本 相册 送 给 你， 里面 是 咱们 这 几 年 的 合影。|zhè běn xiàngcè sòng gěi nǐ, lǐmiàn shì zánmen zhè jǐ nián de héyǐng.|Quyển album này tặng cậu, bên trong là ảnh chụp chung mấy năm nay của bọn mình.",
   "A|太 珍贵 了！ 我 一定 好好 保存。 回 国 以后 有 什么 计划？|tài zhēnguì le! wǒ yídìng hǎohǎo bǎocún. huí guó yǐhòu yǒu shénme jìhuà?|Quý quá! Mình nhất định giữ cẩn thận. Về nước rồi có kế hoạch gì?",
   "B|我 想 当 汉语 老师， 让 更 多 的 人 了解 中国 文化。|wǒ xiǎng dāng Hànyǔ lǎoshī, ràng gèng duō de rén liǎojiě Zhōngguó wénhuà.|Mình muốn làm giáo viên tiếng Trung, để nhiều người hiểu văn hóa Trung Quốc hơn.",
   "A|真 棒！ 明年 暑假 我 去 越南 看 你， 你 当 我 的 导游。|zhēn bàng! míngnián shǔjià wǒ qù Yuènán kàn nǐ, nǐ dāng wǒ de dǎoyóu.|Giỏi lắm! Hè sang năm mình sang Việt Nam thăm cậu, cậu làm hướng dẫn viên cho mình nhé.",
   "B|说 好 了！ 广播 在 叫 我 的 航班 了， 再见， 保 重！|shuō hǎo le! guǎngbō zài jiào wǒ de hángbān le, zàijiàn, bǎo zhòng!|Nhất định thế! Loa gọi chuyến bay của mình rồi, tạm biệt, giữ gìn sức khỏe nhé!",
   "A|一路 平安！ 到 家 别 忘 了 给 我 发 个 短信。|yílù píng'ān! dào jiā bié wàngle gěi wǒ fā ge duǎnxìn.|Lên đường bình an! Về đến nhà nhớ nhắn tin cho mình nhé."
  ],
  "gram": [
   {
    "t": "多 亏…才…: nhờ có… mới…",
    "x": "多 亏 有 你 帮助， 我 才 坚持 下来: nhờ cậu giúp mình mới kiên trì được."
   },
   {
    "t": "V + 下来: tiếp tục đến cùng",
    "x": "坚持 下来: kiên trì được đến cuối."
   },
   {
    "t": "连…都 不…: đến… cũng không…",
    "x": "连 点 菜 都 不 会: đến gọi món cũng không biết."
   }
  ],
  "ex": [
   {
    "k": "nghe",
    "q": "Tiểu Văn ở Trung Quốc bao lâu?",
    "o": [
     "Ba năm",
     "Một năm",
     "Hai năm"
    ],
    "e": [
     5
    ]
   },
   {
    "k": "nghe",
    "q": "Tiểu Văn tặng Đại Minh gì?",
    "o": [
     "Album ảnh chụp chung",
     "Một bát đường",
     "Quyển nhật ký"
    ],
    "e": [
     7
    ]
   },
   {
    "k": "nghe",
    "q": "Về nước Tiểu Văn muốn làm gì?",
    "o": [
     "Giáo viên tiếng Trung",
     "Hướng dẫn viên du lịch",
     "Phiên dịch"
    ],
    "e": [
     9
    ]
   },
   {
    "k": "xep",
    "from": 7,
    "n": 4
   },
   {
    "k": "dap",
    "l": 8,
    "o": [
     "相册 里 有 三 十 张 照片。|xiàngcè li yǒu sānshí zhāng zhàopiàn.",
     "我 是 坐 飞机 来 的。|wǒ shì zuò fēijī lái de."
    ]
   },
   {
    "k": "dien",
    "l": 6,
    "w": "乐观",
    "o": [
     "客观",
     "主观"
    ]
   },
   {
    "k": "dien",
    "l": 8,
    "w": "保存",
    "o": [
     "保护",
     "保证"
    ]
   }
  ]
 }
];
