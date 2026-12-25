/* Hội thoại HSK 4 (js/luyen-hsk2.js). Tự soạn cho web này, CHƯA CÓ NGƯỜI BẢN NGỮ DUYỆT.
   Tạo bằng tools/tao-luyen-hsk4.py từ docs/HSK4-NGUON-LUYEN.txt: sửa ở file nguồn rồi chạy lại, không sửa ở đây.
   Cấu trúc giống data-hoithoai-hsk3.js. Kiểm tra: python3 tools/kiem-tra-luyen-hsk2.py --cap 4 */
window.DIALOGS4 = [
 {
  "id": "h4hk-01",
  "t": "Đổi giày mua trên mạng",
  "hz": "换皮鞋",
  "chu": "Mua sắm",
  "sit": "Tiểu Văn mua giày da trên mạng, đi thử thấy chật nên gọi cho cửa hàng.",
  "goal": "Nói vấn đề của món hàng, hỏi cách đổi, hỏi ai trả phí gửi, hỏi bao lâu nhận được.",
  "who": {
   "A": "Tiểu Văn",
   "B": "Nhân viên"
  },
  "lines": [
   "A|您 好， 我 上 个 星期 在 你们 店 买 了 一 双 皮鞋， 今天 刚 收到。|nín hǎo, wǒ shàng ge xīngqī zài nǐmen diàn mǎile yì shuāng píxié, jīntiān gāng shōudào.|Chào anh, tuần trước tôi mua một đôi giày da ở cửa hàng mình, hôm nay vừa nhận được.",
   "B|您 好， 请问 鞋 有 什么 问题 吗？|nín hǎo, qǐngwèn xié yǒu shénme wèntí ma?|Chào chị, giày có vấn đề gì ạ?",
   "A|质量 没 问题， 可是 穿 着 有点儿 小， 脚 很 难受。|zhìliàng méi wèntí, kěshì chuānzhe yǒudiǎnr xiǎo, jiǎo hěn nánshòu.|Chất lượng không sao, nhưng đi hơi chật, chân rất khó chịu.",
   "B|真 抱歉。 您 可以 换 大 一 号 的， 也 可以 不要 了， 我们 把 钱 还 给 您。|zhēn bàoqiàn. nín kěyǐ huàn dà yí hào de, yě kěyǐ búyào le, wǒmen bǎ qián huán gěi nín.|Thật xin lỗi. Chị có thể đổi đôi lớn hơn một cỡ, hoặc không lấy nữa, chúng tôi hoàn tiền cho chị.",
   "A|我 很 喜欢 这个 样子， 还是 换 大 一 号 的 吧。|wǒ hěn xǐhuan zhège yàngzi, háishi huàn dà yí hào de ba.|Tôi rất thích kiểu này, thôi đổi đôi lớn hơn một cỡ vậy.",
   "B|好 的。 请 先 把 鞋 装 进 盒子 里， 然后 寄 给 我们。|hǎo de. qǐng xiān bǎ xié zhuāng jìn hézi li, ránhòu jì gěi wǒmen.|Vâng. Chị cho giày vào hộp trước, rồi gửi lại cho chúng tôi.",
   "A|快递 费 由 谁 付？|kuàidì fèi yóu shéi fù?|Phí gửi do ai trả?",
   "B|第 一 次 换 免费， 费用 全部 由 我们 负责。|dì yī cì huàn miǎnfèi, fèiyong quánbù yóu wǒmen fùzé.|Đổi lần đầu miễn phí, chi phí do chúng tôi chịu hết.",
   "A|那 太 好 了。 大概 几 天 能 收到 新 鞋？|nà tài hǎo le. dàgài jǐ tiān néng shōudào xīn xié?|Vậy thì tốt quá. Khoảng mấy ngày thì nhận được giày mới?",
   "B|我们 收到 以后 马上 寄 出， 一般 三 天 左右 就 能 到。|wǒmen shōudào yǐhòu mǎshàng jì chū, yìbān sān tiān zuǒyòu jiù néng dào.|Chúng tôi nhận được sẽ gửi ngay, thường khoảng ba ngày là đến.",
   "A|对 了， 盒子 已经 破 了， 有 影响 吗？|duì le, hézi yǐjīng pò le, yǒu yǐngxiǎng ma?|À, cái hộp rách rồi, có ảnh hưởng gì không?",
   "B|没关系， 只要 鞋 没 穿 出去 过 就 行。|méiguānxi, zhǐyào xié méi chuān chūquguo jiù xíng.|Không sao, chỉ cần giày chưa mang ra ngoài là được.",
   "A|谢谢， 你们 的 服务 态度 真 不错！|xièxie, nǐmen de fúwù tàidù zhēn búcuò!|Cảm ơn, thái độ phục vụ của các anh tốt thật!"
  ],
  "gram": [
   {
    "t": "由: do (ai đó làm)",
    "x": "快递 费 由 谁 付？ 由 đứng trước người chịu trách nhiệm làm việc đó."
   },
   {
    "t": "只要…就…: chỉ cần… là…",
    "x": "只要 鞋 没 穿 出去 过 就 行。 Có điều kiện này là đủ."
   },
   {
    "t": "左右: khoảng",
    "x": "三 天 左右. 左右 đứng sau con số."
   }
  ],
  "ex": [
   {
    "k": "nghe",
    "q": "Đôi giày có vấn đề gì?",
    "o": [
     "Hơi chật",
     "Chất lượng kém",
     "Sai màu"
    ],
    "e": [
     2
    ]
   },
   {
    "k": "nghe",
    "q": "Tiểu Văn chọn cách nào?",
    "o": [
     "Đổi đôi lớn hơn một cỡ",
     "Lấy lại tiền",
     "Đổi kiểu khác"
    ],
    "e": [
     4
    ]
   },
   {
    "k": "nghe",
    "q": "Ai trả phí gửi?",
    "o": [
     "Cửa hàng",
     "Tiểu Văn",
     "Mỗi bên một nửa"
    ],
    "e": [
     6,
     7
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
     "这 双 鞋 是 黑色 的。|zhè shuāng xié shì hēisè de.",
     "我 昨天 买 了 一 双 新 鞋。|wǒ zuótiān mǎile yì shuāng xīn xié."
    ]
   },
   {
    "k": "dien",
    "l": 6,
    "w": "由",
    "o": [
     "被",
     "把"
    ]
   },
   {
    "k": "dien",
    "l": 11,
    "w": "只要",
    "o": [
     "虽然",
     "不但"
    ]
   }
  ]
 },
 {
  "id": "h4hk-02",
  "t": "Chuẩn bị sinh nhật bạn",
  "hz": "给小李过生日",
  "chu": "Bạn bè",
  "sit": "Tuần sau là sinh nhật Tiểu Lý. Đại Minh và Tiểu Văn bàn cách tổ chức mà không cho Tiểu Lý biết.",
  "goal": "Đề nghị, so sánh hai cách, chia việc cho nhau, giữ bí mật.",
  "who": {
   "A": "Đại Minh",
   "B": "Tiểu Văn"
  },
  "lines": [
   "A|小文， 下 个 星期 五 是 小 李 的 生日， 我们 给 他 庆祝 一下 吧。|Xiǎo Wén, xià ge xīngqī wǔ shì Xiǎo Lǐ de shēngrì, wǒmen gěi tā qìngzhù yíxià ba.|Tiểu Văn, thứ sáu tuần sau là sinh nhật Tiểu Lý, mình tổ chức cho cậu ấy đi.",
   "B|好 主意！ 在 家里 做饭 还是 去 餐厅？|hǎo zhǔyi! zài jiālǐ zuòfàn háishi qù cāntīng?|Ý hay đấy! Nấu ở nhà hay ra nhà hàng?",
   "A|人 太 多， 家里 坐 不 下， 还是 去 餐厅 吧。|rén tài duō, jiālǐ zuò bu xià, háishi qù cāntīng ba.|Đông người quá, nhà ngồi không đủ, thôi ra nhà hàng.",
   "B|学校 对面 有 一 家 烤 鱼 店， 味道 很 好， 价格 也 合适。|xuéxiào duìmiàn yǒu yì jiā kǎo yú diàn, wèidào hěn hǎo, jiàgé yě héshì.|Đối diện trường có quán cá nướng, vị rất ngon, giá cũng hợp lý.",
   "A|小 李 受不了 辣 的， 那 家 的 菜 辣 不 辣？|Xiǎo Lǐ shòubuliǎo là de, nà jiā de cài là bu là?|Tiểu Lý không chịu được cay, món ở đó có cay không?",
   "B|你 放心， 点 菜 的 时候 跟 厨师 说 一下 就 行 了。|nǐ fàngxīn, diǎn cài de shíhou gēn chúshī shuō yíxià jiù xíng le.|Cậu yên tâm, lúc gọi món nói với đầu bếp một tiếng là được.",
   "A|那 我 今天 晚上 就 打电话 订 座位。 一共 多少 人？|nà wǒ jīntiān wǎnshang jiù dǎdiànhuà dìng zuòwèi. yígòng duōshao rén?|Vậy tối nay mình gọi điện đặt chỗ. Tất cả bao nhiêu người?",
   "B|加上 你 和 我， 大约 十 个 人。|jiāshàng nǐ hé wǒ, dàyuē shí ge rén.|Tính cả cậu và mình là khoảng mười người.",
   "A|生日 蛋糕 由 谁 负责？|shēngrì dàngāo yóu shéi fùzé?|Bánh sinh nhật ai lo?",
   "B|我 来 买。 不过 先 别 告诉 小 李， 我 想 让 他 吃惊。|wǒ lái mǎi. búguò xiān bié gàosu Xiǎo Lǐ, wǒ xiǎng ràng tā chījīng.|Để mình mua. Nhưng khoan nói với Tiểu Lý, mình muốn cậu ấy bất ngờ.",
   "A|那 我们 怎么 让 他 来 呢？|nà wǒmen zěnme ràng tā lái ne?|Thế làm sao để cậu ấy đến?",
   "B|你 就 说 约 他 讨论 考试 的 事， 他 从来 不 会 拒绝 学习。|nǐ jiù shuō yuē tā tǎolùn kǎoshì de shì, tā cónglái bú huì jùjué xuéxí.|Cậu cứ nói hẹn cậu ấy bàn chuyện thi cử, cậu ấy không bao giờ từ chối học.",
   "A|还是 你 最 了解 他！|háishi nǐ zuì liǎojiě tā!|Đúng là cậu hiểu cậu ấy nhất!"
  ],
  "gram": [
   {
    "t": "还是…吧: thôi cứ…",
    "x": "还是 去 餐厅 吧。 Sau khi cân nhắc, chọn cách này."
   },
   {
    "t": "V + 不 下: không đủ chỗ",
    "x": "家里 坐 不 下: nhà không đủ chỗ ngồi."
   },
   {
    "t": "从来 不: không bao giờ",
    "x": "他 从来 不 会 拒绝 学习。 从来 thường đi với 不 hoặc 没."
   }
  ],
  "ex": [
   {
    "k": "nghe",
    "q": "Vì sao họ không tổ chức ở nhà?",
    "o": [
     "Đông người, nhà không đủ chỗ",
     "Không ai biết nấu ăn",
     "Nhà ở quá xa"
    ],
    "e": [
     2
    ]
   },
   {
    "k": "nghe",
    "q": "Ai lo bánh sinh nhật?",
    "o": [
     "Tiểu Văn",
     "Đại Minh",
     "Tiểu Lý"
    ],
    "e": [
     8,
     9
    ]
   },
   {
    "k": "nghe",
    "q": "Họ sẽ nói gì để Tiểu Lý đến?",
    "o": [
     "Hẹn bàn chuyện thi cử",
     "Mời đi ăn cá nướng",
     "Nhờ đi mua bánh"
    ],
    "e": [
     11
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
     "我 昨天 没 做饭。|wǒ zuótiān méi zuòfàn.",
     "餐厅 的 菜单 在 这儿。|cāntīng de càidān zài zhèr."
    ]
   },
   {
    "k": "dien",
    "l": 11,
    "w": "从来",
    "o": [
     "已经",
     "刚才"
    ]
   },
   {
    "k": "dien",
    "l": 7,
    "w": "大约",
    "o": [
     "其中",
     "究竟"
    ]
   }
  ]
 },
 {
  "id": "h4hk-03",
  "t": "Nước chảy mãi không ngừng",
  "hz": "厨房出问题了",
  "chu": "Nhà ở",
  "sit": "Bếp nhà thuê của Đại Minh bị chảy nước. Đại Minh gọi cho chủ nhà.",
  "goal": "Báo hỏng hóc, nói mức độ, hẹn giờ sửa, hỏi ai trả tiền.",
  "who": {
   "A": "Đại Minh",
   "B": "Chủ nhà"
  },
  "lines": [
   "A|喂， 您 好！ 我 是 住 在 三 楼 的 大明。|wèi, nín hǎo! wǒ shì zhù zài sān lóu de Dàmíng.|A lô, chào bác! Cháu là Đại Minh ở tầng ba.",
   "B|你好， 大明， 有 什么 事 吗？|nǐhǎo, Dàmíng, yǒu shénme shì ma?|Chào Đại Minh, có việc gì thế cháu?",
   "A|厨房 出 问题 了， 水 一直 流， 怎么 也 停 不 下来。|chúfáng chū wèntí le, shuǐ yìzhí liú, zěnme yě tíng bu xiàlái.|Bếp bị hỏng rồi ạ, nước cứ chảy mãi, làm thế nào cũng không ngừng.",
   "B|什么 时候 开始 的？ 严重 吗？|shénme shíhou kāishǐ de? yánzhòng ma?|Bắt đầu từ khi nào? Có nghiêm trọng không?",
   "A|今天 早上 起床 就 发现 了， 地 上 全都 是 水。|jīntiān zǎoshang qǐchuáng jiù fāxiàn le, dì shang quándōu shì shuǐ.|Sáng nay ngủ dậy cháu mới phát hiện, dưới sàn toàn là nước.",
   "B|别 着急， 你 先 用 桶 接 水， 我 马上 联系 修理 师傅。|bié zháojí, nǐ xiān yòng tǒng jiē shuǐ, wǒ mǎshàng liánxì xiūlǐ shīfu.|Đừng cuống, cháu lấy xô hứng nước trước, bác liên hệ thợ sửa ngay.",
   "A|师傅 几 点 能 到？ 我 十 点 以前 要 到 公司。|shīfu jǐ diǎn néng dào? wǒ shí diǎn yǐqián yào dào gōngsī.|Mấy giờ thợ đến được ạ? Cháu phải đến công ty trước mười giờ.",
   "B|他 就 住 在 附近， 二 十 分钟 以内 一定 到。|tā jiù zhù zài fùjìn, èrshí fēnzhōng yǐnèi yídìng dào.|Chú ấy ở ngay gần đây, trong vòng hai mươi phút chắc chắn đến.",
   "A|那 修理 的 费用 由 谁 付 呢？|nà xiūlǐ de fèiyong yóu shéi fù ne?|Thế tiền sửa do ai trả ạ?",
   "B|房子 里 的 东西 坏 了， 当然 由 我 负责。|fángzi li de dōngxi huài le, dāngrán yóu wǒ fùzé.|Đồ trong nhà hỏng thì tất nhiên bác chịu.",
   "A|太 感谢 您 了。 另外， 客厅 的 窗户 也 关 不 上 了。|tài gǎnxiè nín le. lìngwài, kètīng de chuānghu yě guān bu shang le.|Cảm ơn bác nhiều ạ. Ngoài ra cửa sổ phòng khách cũng không đóng được nữa.",
   "B|那 就 让 师傅 一起 看 看。 以后 有 问题 要 及时 告诉 我。|nà jiù ràng shīfu yìqǐ kàn kan. yǐhòu yǒu wèntí yào jíshí gàosu wǒ.|Vậy để thợ xem luôn. Sau này có vấn đề gì phải báo bác kịp thời nhé.",
   "A|好 的， 麻烦 您 了！|hǎo de, máfan nín le!|Vâng, phiền bác quá ạ!"
  ],
  "gram": [
   {
    "t": "怎么 也 + phủ định: làm thế nào cũng không…",
    "x": "怎么 也 停 不 下来。 Đã thử nhiều cách mà không được."
   },
   {
    "t": "…以内: trong vòng",
    "x": "二 十 分钟 以内 一定 到。 以内 đứng sau khoảng thời gian."
   },
   {
    "t": "另外: ngoài ra",
    "x": "另外， 客厅 的 窗户 也 关 不 上 了。 Dùng khi thêm một việc khác."
   }
  ],
  "ex": [
   {
    "k": "nghe",
    "q": "Bếp nhà Đại Minh bị gì?",
    "o": [
     "Nước chảy mãi không ngừng",
     "Cửa sổ vỡ",
     "Không có nước"
    ],
    "e": [
     2
    ]
   },
   {
    "k": "nghe",
    "q": "Khi nào thợ sửa đến?",
    "o": [
     "Trong vòng hai mươi phút",
     "Sau mười giờ",
     "Chiều nay"
    ],
    "e": [
     7
    ]
   },
   {
    "k": "nghe",
    "q": "Ai trả tiền sửa?",
    "o": [
     "Chủ nhà",
     "Đại Minh",
     "Người thợ"
    ],
    "e": [
     8,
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
    "l": 6,
    "o": [
     "师傅 今年 五 十 岁。|shīfu jīnnián wǔshí suì.",
     "我 每天 十 点 睡觉。|wǒ měitiān shí diǎn shuìjiào."
    ]
   },
   {
    "k": "dien",
    "l": 11,
    "w": "及时",
    "o": [
     "平时",
     "同时"
    ]
   },
   {
    "k": "dien",
    "l": 10,
    "w": "另外",
    "o": [
     "虽然",
     "因为"
    ]
   }
  ]
 },
 {
  "id": "h4hk-04",
  "t": "Đau bụng",
  "hz": "肚子疼",
  "chu": "Sức khỏe",
  "sit": "Tiểu Văn đau bụng từ đêm qua nên đi khám.",
  "goal": "Tả triệu chứng, trả lời bác sĩ, hỏi cách uống thuốc.",
  "who": {
   "A": "Bác sĩ",
   "B": "Tiểu Văn"
  },
  "lines": [
   "A|请坐， 你 哪儿 不 舒服？|qǐngzuò, nǐ nǎr bù shūfu?|Mời ngồi, cháu khó chịu ở đâu?",
   "B|大夫， 我 从 昨天 夜 里 开始 肚子 疼， 今天 早上 更 严重 了。|dàifu, wǒ cóng zuótiān yè li kāishǐ dùzi téng, jīntiān zǎoshang gèng yánzhòng le.|Bác sĩ ơi, cháu đau bụng từ đêm qua, sáng nay nặng hơn.",
   "A|昨天 晚上 吃 了 什么？|zuótiān wǎnshang chīle shénme?|Tối qua cháu ăn gì?",
   "B|跟 朋友 聚餐， 吃 了 很 多 辣 的， 还 喝 了 两 杯 凉 的 汽水。|gēn péngyou jùcān, chīle hěn duō là de, hái hēle liǎng bēi liáng de qìshuǐ.|Cháu đi ăn với bạn, ăn nhiều đồ cay, còn uống hai cốc nước ngọt lạnh.",
   "A|发烧 吗？ 咳嗽 吗？|fāshāo ma? késou ma?|Có sốt không? Có ho không?",
   "B|不 咳嗽， 体温 也 正常， 就是 全身 没有 力气。|bù késou, tǐwēn yě zhèngcháng, jiùshì quánshēn méiyǒu lìqi.|Cháu không ho, nhiệt độ cũng bình thường, chỉ là cả người không có sức.",
   "A|我 给 你 检查 一下。 别 紧张， 放松 一点儿。|wǒ gěi nǐ jiǎnchá yíxià. bié jǐnzhāng, fàngsōng yìdiǎnr.|Để tôi khám cho cháu. Đừng căng thẳng, thả lỏng một chút.",
   "B|大夫， 严重 吗？ 需要 打针 吗？|dàifu, yánzhòng ma? xūyào dǎzhēn ma?|Bác sĩ, có nặng không ạ? Có phải tiêm không?",
   "A|不 严重， 不用 打针， 吃 三 天 药 就 好 了。|bù yánzhòng, búyòng dǎzhēn, chī sān tiān yào jiù hǎo le.|Không nặng, không phải tiêm, uống thuốc ba ngày là khỏi.",
   "B|这 种 药 一 天 吃 几 次？|zhè zhǒng yào yì tiān chī jǐ cì?|Thuốc này một ngày uống mấy lần ạ?",
   "A|一 天 三 次， 饭 后 吃。 这 几 天 不要 吃 又 辣 又 油 的 东西。|yì tiān sān cì, fàn hòu chī. zhè jǐ tiān búyào chī yòu là yòu yóu de dōngxi.|Ngày ba lần, uống sau bữa ăn. Mấy ngày này đừng ăn đồ cay và nhiều dầu mỡ.",
   "B|明天 我 有 考试， 能 去 吗？|míngtiān wǒ yǒu kǎoshì, néng qù ma?|Mai cháu có bài thi, có đi được không ạ?",
   "A|如果 明天 不 疼 了， 就 可以 去。 记得 早 一点儿 休息。|rúguǒ míngtiān bù téng le, jiù kěyǐ qù. jìde zǎo yìdiǎnr xiūxi.|Nếu mai không đau nữa thì đi được. Nhớ nghỉ sớm nhé."
  ],
  "gram": [
   {
    "t": "就是: chỉ là, chỉ có điều",
    "x": "体温 也 正常， 就是 全身 没有 力气。 Các thứ khác ổn, chỉ có một điểm này."
   },
   {
    "t": "又…又…: vừa… vừa…",
    "x": "又 辣 又 油 的 东西: đồ vừa cay vừa nhiều dầu."
   },
   {
    "t": "从…开始: bắt đầu từ",
    "x": "从 昨天 夜 里 开始 肚子 疼."
   }
  ],
  "ex": [
   {
    "k": "nghe",
    "q": "Tiểu Văn bắt đầu đau bụng khi nào?",
    "o": [
     "Đêm qua",
     "Sáng nay",
     "Ba ngày trước"
    ],
    "e": [
     1
    ]
   },
   {
    "k": "nghe",
    "q": "Tiểu Văn có triệu chứng nào?",
    "o": [
     "Không có sức",
     "Ho",
     "Sốt cao"
    ],
    "e": [
     5
    ]
   },
   {
    "k": "nghe",
    "q": "Bác sĩ dặn uống thuốc thế nào?",
    "o": [
     "Ngày ba lần, sau bữa ăn",
     "Ngày một lần, trước khi ngủ",
     "Ngày hai lần, trước bữa ăn"
    ],
    "e": [
     10
    ]
   },
   {
    "k": "xep",
    "from": 7,
    "n": 4
   },
   {
    "k": "dap",
    "l": 2,
    "o": [
     "我 昨天 晚上 八 点 到 家。|wǒ zuótiān wǎnshang bā diǎn dào jiā.",
     "我 早上 不 想 吃 东西。|wǒ zǎoshang bù xiǎng chī dōngxi."
    ]
   },
   {
    "k": "dien",
    "l": 5,
    "w": "正常",
    "o": [
     "正式",
     "流利"
    ]
   },
   {
    "k": "dien",
    "l": 1,
    "w": "从",
    "o": [
     "被",
     "比"
    ]
   }
  ]
 },
 {
  "id": "h4hk-05",
  "t": "Phỏng vấn ở công ty du lịch",
  "hz": "旅行公司的面试",
  "chu": "Công việc",
  "sit": "Tiểu Văn sắp tốt nghiệp, đến phỏng vấn ở một công ty du lịch.",
  "goal": "Tự giới thiệu, nói kinh nghiệm, nói ưu nhược điểm, trả lời về làm thêm giờ.",
  "who": {
   "A": "Giám đốc",
   "B": "Tiểu Văn"
  },
  "lines": [
   "A|请 先 简单 介绍 一下 你 自己。|qǐng xiān jiǎndān jièshào yíxià nǐ zìjǐ.|Mời em giới thiệu ngắn gọn về mình.",
   "B|您 好， 我 叫 小文， 今年 大学 毕业。|nín hǎo, wǒ jiào Xiǎo Wén, jīnnián dàxué bìyè.|Chào anh, em là Tiểu Văn, năm nay tốt nghiệp đại học.",
   "A|你 为什么 来 我们 公司 应聘？|nǐ wèishénme lái wǒmen gōngsī yìngpìn?|Vì sao em ứng tuyển vào công ty chúng tôi?",
   "B|我 从小 就 喜欢 旅行， 而且 你们 公司 很 重视 年轻 人 的 想法。|wǒ cóngxiǎo jiù xǐhuan lǚxíng, érqiě nǐmen gōngsī hěn zhòngshì niánqīng rén de xiǎngfǎ.|Từ nhỏ em đã thích du lịch, hơn nữa công ty mình rất coi trọng ý tưởng của người trẻ.",
   "A|你 以前 有 工作 经验 吗？|nǐ yǐqián yǒu gōngzuò jīngyàn ma?|Trước đây em có kinh nghiệm làm việc chưa?",
   "B|上 大学 的 时候， 我 做 过 半年 导游， 接 待 过 很 多 外国 旅客。|shàng dàxué de shíhou, wǒ zuòguo bànnián dǎoyóu, jiē dāiguo hěn duō wàiguó lǚkè.|Hồi học đại học, em làm hướng dẫn viên nửa năm, đã tiếp nhiều du khách nước ngoài.",
   "A|做 导游 最 难 的 是 什么？|zuò dǎoyóu zuì nán de shì shénme?|Làm hướng dẫn viên khó nhất là gì?",
   "B|旅客 的 要求 都 不 一样， 所以 要 有 耐心， 还 要 冷静 地 解决 问题。|lǚkè de yāoqiú dōu bù yíyàng, suǒyǐ yào yǒu nàixīn, hái yào lěngjìng de jiějué wèntí.|Yêu cầu của du khách mỗi người mỗi khác, nên phải kiên nhẫn, còn phải bình tĩnh giải quyết vấn đề.",
   "A|那 你 觉得 自己 最 大 的 缺点 是 什么？|nà nǐ juéde zìjǐ zuì dà de quēdiǎn shì shénme?|Vậy em thấy khuyết điểm lớn nhất của mình là gì?",
   "B|我 做 事 比较 慢， 所以 现在 我 每天 都 先 做 一 个 时间表。|wǒ zuò shì bǐjiào màn, suǒyǐ xiànzài wǒ měitiān dōu xiān zuò yí ge shíjiānbiǎo.|Em làm việc hơi chậm, nên bây giờ ngày nào em cũng lập thời gian biểu trước.",
   "A|我们 周末 经常 要 加班， 你 能 接受 吗？|wǒmen zhōumò jīngcháng yào jiābān, nǐ néng jiēshòu ma?|Cuối tuần chúng tôi thường phải làm thêm, em chấp nhận được không?",
   "B|没 问题， 只要 提前 通知， 我 就 可以 安排 好 时间。|méi wèntí, zhǐyào tíqián tōngzhī, wǒ jiù kěyǐ ānpái hǎo shíjiān.|Không vấn đề gì ạ, chỉ cần báo trước là em sắp xếp được thời gian.",
   "A|很 好， 三 天 之 内 我们 会 通知 你 面试 结果。|hěn hǎo, sān tiān zhī nèi wǒmen huì tōngzhī nǐ miànshì jiéguǒ.|Rất tốt, trong ba ngày chúng tôi sẽ báo kết quả phỏng vấn cho em."
  ],
  "gram": [
   {
    "t": "从小 就: từ nhỏ đã",
    "x": "我 从小 就 喜欢 旅行。 就 nhấn mạnh việc bắt đầu sớm."
   },
   {
    "t": "而且: hơn nữa",
    "x": "Thêm một lý do nữa: 而且 你们 公司 很 重视 年轻 人 的 想法."
   },
   {
    "t": "…之 内: trong vòng",
    "x": "三 天 之 内: trong ba ngày."
   }
  ],
  "ex": [
   {
    "k": "nghe",
    "q": "Hồi đại học Tiểu Văn làm gì?",
    "o": [
     "Làm hướng dẫn viên",
     "Dạy ngoại ngữ",
     "Làm ở khách sạn"
    ],
    "e": [
     5
    ]
   },
   {
    "k": "nghe",
    "q": "Theo Tiểu Văn, khuyết điểm của mình là gì?",
    "o": [
     "Làm việc hơi chậm",
     "Không kiên nhẫn",
     "Hay đến muộn"
    ],
    "e": [
     9
    ]
   },
   {
    "k": "nghe",
    "q": "Tiểu Văn nghĩ gì về việc làm thêm cuối tuần?",
    "o": [
     "Được, nếu báo trước",
     "Không chấp nhận",
     "Muốn được trả nhiều tiền"
    ],
    "e": [
     10,
     11
    ]
   },
   {
    "k": "xep",
    "from": 3,
    "n": 4
   },
   {
    "k": "dap",
    "l": 4,
    "o": [
     "这 份 工作 在 市 中 心。|zhè fèn gōngzuò zài shì zhōng xīn.",
     "我 明天 有 时间。|wǒ míngtiān yǒu shíjiān."
    ]
   },
   {
    "k": "dien",
    "l": 7,
    "w": "耐心",
    "o": [
     "热闹",
     "厚"
    ]
   },
   {
    "k": "dien",
    "l": 11,
    "w": "提前",
    "o": [
     "推迟",
     "放弃"
    ]
   }
  ]
 },
 {
  "id": "h4hk-06",
  "t": "Đi nhầm chiều xe buýt",
  "hz": "坐错方向了",
  "chu": "Đi lại",
  "sit": "Tiểu Văn đi xe buýt tới công viên rừng nhưng lên nhầm chiều. Một hành khách chỉ đường giúp.",
  "goal": "Hỏi đường trên xe, hiểu chỉ dẫn đổi xe, tính thời gian, cảm ơn.",
  "who": {
   "A": "Tiểu Văn",
   "B": "Hành khách"
  },
  "lines": [
   "A|请问， 这 路 车 到 森林 公园 吗？|qǐngwèn, zhè lù chē dào sēnlín gōngyuán ma?|Xin hỏi, xe này có đến công viên rừng không ạ?",
   "B|到 是 到， 不过 你 坐 的 方向 相反， 应该 在 对面 坐。|dào shì dào, búguò nǐ zuò de fāngxiàng xiāngfǎn, yīnggāi zài duìmiàn zuò.|Đến thì có đến, nhưng cháu đi ngược chiều rồi, phải bắt xe ở phía đối diện.",
   "A|啊， 那 我 现在 怎么办？|a, nà wǒ xiànzài zěnmebàn?|Ôi, vậy bây giờ cháu làm thế nào?",
   "B|下 一 站 下车， 过 了 桥， 对面 就 有 一 个 车站。|xià yí zhàn xiàchē, guòle qiáo, duìmiàn jiù yǒu yí ge chēzhàn.|Xuống ở bến tới, qua cầu, phía đối diện có một bến xe.",
   "A|从 那儿 到 公园 大概 要 多 长 时间？|cóng nàr dào gōngyuán dàgài yào duō cháng shíjiān?|Từ đó đến công viên mất khoảng bao lâu ạ?",
   "B|平时 半 个 小时 左右。 现在 是 下班 时间， 恐怕 要 一 个 小时。|píngshí bàn ge xiǎoshí zuǒyòu. xiànzài shì xiàbān shíjiān, kǒngpà yào yí ge xiǎoshí.|Bình thường khoảng nửa tiếng. Bây giờ là giờ tan tầm, e là phải một tiếng.",
   "A|我 跟 朋友 约 好 五 点 见面， 肯定 来不及 了。|wǒ gēn péngyou yuē hǎo wǔ diǎn jiànmiàn, kěndìng láibují le.|Cháu hẹn bạn gặp lúc năm giờ, chắc chắn không kịp rồi.",
   "B|那 你 不如 换乘 地铁， 又 快 又 准时。|nà nǐ bùrú huànchéng dìtiě, yòu kuài yòu zhǔnshí.|Vậy cháu nên đổi sang tàu điện ngầm, vừa nhanh vừa đúng giờ.",
   "A|地铁 站 离 车站 远 吗？|dìtiě zhàn lí chēzhàn yuǎn ma?|Ga tàu điện ngầm có xa bến xe không ạ?",
   "B|不 远， 往 前 走 两 百 米， 十字路口 旁边 就是 入口。|bù yuǎn, wǎng qián zǒu liǎng bǎi mǐ, shízìlùkǒu pángbiān jiùshì rùkǒu.|Không xa, đi thẳng hai trăm mét, cạnh ngã tư là lối vào.",
   "A|太 感谢 您 了， 您 帮 了 我 的 大 忙！|tài gǎnxiè nín le, nín bāngle wǒ de dà máng!|Cảm ơn bác nhiều lắm, bác giúp cháu một việc lớn!",
   "B|别 客气。 车 到 站 了， 赶紧 下车 吧， 小心 一点儿。|bié kèqi. chē dào zhàn le, gǎnjǐn xiàchē ba, xiǎoxīn yìdiǎnr.|Đừng khách sáo. Xe đến bến rồi, xuống nhanh đi, cẩn thận nhé."
  ],
  "gram": [
   {
    "t": "到 是 到， 不过…: có thì có, nhưng…",
    "x": "到 是 到， 不过 你 坐 的 方向 相反。 Công nhận một phần rồi nói điểm chưa ổn."
   },
   {
    "t": "不如: chi bằng",
    "x": "不如 换乘 地铁: gợi ý một cách tốt hơn."
   },
   {
    "t": "恐怕: e là",
    "x": "恐怕 要 一 个 小时。 Đoán một việc không mong muốn."
   }
  ],
  "ex": [
   {
    "k": "nghe",
    "q": "Tiểu Văn gặp vấn đề gì?",
    "o": [
     "Đi ngược chiều xe",
     "Mất vé xe",
     "Quên bến xuống"
    ],
    "e": [
     1
    ]
   },
   {
    "k": "nghe",
    "q": "Vì sao bây giờ đi xe buýt lâu hơn?",
    "o": [
     "Đang giờ tan tầm",
     "Đường đang sửa",
     "Trời mưa"
    ],
    "e": [
     5
    ]
   },
   {
    "k": "nghe",
    "q": "Hành khách khuyên Tiểu Văn làm gì?",
    "o": [
     "Đổi sang tàu điện ngầm",
     "Đi taxi",
     "Hẹn bạn hôm khác"
    ],
    "e": [
     7
    ]
   },
   {
    "k": "xep",
    "from": 5,
    "n": 4
   },
   {
    "k": "dap",
    "l": 8,
    "o": [
     "公园 里 有 很 多 树。|gōngyuán li yǒu hěn duō shù.",
     "我 昨天 坐 地铁 了。|wǒ zuótiān zuò dìtiě le."
    ]
   },
   {
    "k": "dien",
    "l": 5,
    "w": "恐怕",
    "o": [
     "终于",
     "从来"
    ]
   },
   {
    "k": "dien",
    "l": 7,
    "w": "不如",
    "o": [
     "不但",
     "不仅"
    ]
   }
  ]
 },
 {
  "id": "h4hk-07",
  "t": "Chuyến bay bị hoãn",
  "hz": "航班推迟了",
  "chu": "Đi lại",
  "sit": "Đại Minh đi Nam Kinh họp, nhưng chuyến bay bị hoãn vì mưa to.",
  "goal": "Hỏi lý do hoãn, nói mình đang vội, so các cách đi khác, đổi vé.",
  "who": {
   "A": "Đại Minh",
   "B": "Nhân viên"
  },
  "lines": [
   "A|您 好， 去 南京 的 航班 怎么 还 不 能 登机？|nín hǎo, qù Nánjīng de hángbān zěnme hái bù néng dēngjī?|Chào chị, chuyến đi Nam Kinh sao vẫn chưa được lên máy bay?",
   "B|对不起， 先生。 因为 下 大 雨， 您 的 航班 推迟 了。|duìbuqǐ, xiānsheng. yīnwèi xià dà yǔ, nín de hángbān tuīchí le.|Xin lỗi anh. Vì mưa to nên chuyến bay của anh bị hoãn.",
   "A|大概 要 推迟 多 长 时间？|dàgài yào tuīchí duō cháng shíjiān?|Khoảng hoãn bao lâu ạ?",
   "B|现在 还 不 知道， 不过 至少 要 两 个 小时。|xiànzài hái bù zhīdào, búguò zhìshǎo yào liǎng ge xiǎoshí.|Bây giờ chưa biết, nhưng ít nhất phải hai tiếng.",
   "A|我 下午 四 点 有 一 个 重要 的 会议， 来不及 了， 怎么办？|wǒ xiàwǔ sì diǎn yǒu yí ge zhòngyào de huìyì, láibují le, zěnmebàn?|Bốn giờ chiều tôi có cuộc họp quan trọng, không kịp thì làm sao?",
   "B|您 可以 坐 高铁， 机票 的 钱 我们 全部 还 给 您。|nín kěyǐ zuò gāotiě, jīpiào de qián wǒmen quánbù huán gěi nín.|Anh có thể đi tàu cao tốc, tiền vé máy bay chúng tôi hoàn lại toàn bộ.",
   "A|坐 高铁 要 几 个 小时？|zuò gāotiě yào jǐ ge xiǎoshí?|Đi tàu cao tốc mất mấy tiếng?",
   "B|大约 五 个 小时， 最 早 的 一 趟 十 二 点 出发。|dàyuē wǔ ge xiǎoshí, zuì zǎo de yí tàng shí'èr diǎn chūfā.|Khoảng năm tiếng, chuyến sớm nhất mười hai giờ khởi hành.",
   "A|那 也 来不及。 有 没有 别的 航班？|nà yě láibují. yǒu méiyǒu biéde hángbān?|Thế cũng không kịp. Có chuyến bay nào khác không?",
   "B|雨 快 停 了， 十 一 点 有 一 趟， 还 剩 最后 两 个 座位。|yǔ kuài tíng le, shíyī diǎn yǒu yí tàng, hái shèng zuìhòu liǎng ge zuòwèi.|Mưa sắp tạnh rồi, mười một giờ có một chuyến, còn đúng hai chỗ cuối.",
   "A|太 好 了， 请 帮 我 换 那 一 趟。 需要 另外 付 钱 吗？|tài hǎo le, qǐng bāng wǒ huàn nà yí tàng. xūyào lìngwài fù qián ma?|Tốt quá, chị đổi giúp tôi chuyến đó. Có phải trả thêm tiền không?",
   "B|不 需要。 请 把 护照 给 我， 我 马上 给 您 办理。|bù xūyào. qǐng bǎ hùzhào gěi wǒ, wǒ mǎshàng gěi nín bànlǐ.|Không cần. Anh đưa hộ chiếu cho tôi, tôi làm thủ tục ngay.",
   "A|谢谢！ 我 得 赶紧 给 公司 打电话， 说明 一下 情况。|xièxie! wǒ děi gǎnjǐn gěi gōngsī dǎdiànhuà, shuōmíng yíxià qíngkuàng.|Cảm ơn chị! Tôi phải gọi ngay cho công ty, giải thích tình hình."
  ],
  "gram": [
   {
    "t": "至少: ít nhất",
    "x": "至少 要 两 个 小时。 至少 đứng trước con số hoặc động từ."
   },
   {
    "t": "剩: còn lại",
    "x": "还 剩 最后 两 个 座位。 剩 chỉ phần còn lại."
   },
   {
    "t": "得 děi: phải",
    "x": "我 得 赶紧 给 公司 打电话。 得 đọc děi khi có nghĩa \"phải\"."
   }
  ],
  "ex": [
   {
    "k": "nghe",
    "q": "Vì sao chuyến bay bị hoãn?",
    "o": [
     "Mưa to",
     "Máy bay hỏng",
     "Khách đến muộn"
    ],
    "e": [
     1
    ]
   },
   {
    "k": "nghe",
    "q": "Vì sao Đại Minh không đi tàu cao tốc?",
    "o": [
     "Vẫn không kịp giờ họp",
     "Vé quá đắt",
     "Đã hết vé"
    ],
    "e": [
     4,
     7,
     8
    ]
   },
   {
    "k": "nghe",
    "q": "Cuối cùng Đại Minh đi bằng cách nào?",
    "o": [
     "Chuyến bay mười một giờ",
     "Tàu cao tốc mười hai giờ",
     "Đợi chuyến cũ"
    ],
    "e": [
     9,
     10
    ]
   },
   {
    "k": "xep",
    "from": 6,
    "n": 4
   },
   {
    "k": "dap",
    "l": 10,
    "o": [
     "我 的 护照 是 新 的。|wǒ de hùzhào shì xīn de.",
     "南京 的 天气 很 热。|Nánjīng de tiānqì hěn rè."
    ]
   },
   {
    "k": "dien",
    "l": 3,
    "w": "至少",
    "o": [
     "互相",
     "从来"
    ]
   },
   {
    "k": "dien",
    "l": 9,
    "w": "剩",
    "o": [
     "赢",
     "挂"
    ]
   }
  ]
 },
 {
  "id": "h4hk-08",
  "t": "Đăng ký phòng tập",
  "hz": "健身房的教练",
  "chu": "Sức khỏe",
  "sit": "Sau khi khám sức khỏe, Đại Minh quyết định đi tập và đến hỏi ở phòng gym.",
  "goal": "Nói mục đích tập, hỏi số buổi, hỏi giá, xin tập thử.",
  "who": {
   "A": "Huấn luyện viên",
   "B": "Đại Minh"
  },
  "lines": [
   "A|你好， 欢迎 参观 我们 的 健身房。 你 平时 常常 运动 吗？|nǐhǎo, huānyíng cānguān wǒmen de jiànshēnfáng. nǐ píngshí chángcháng yùndòng ma?|Chào bạn, mời tham quan phòng tập. Bình thường bạn có hay vận động không?",
   "B|很 少。 最近 体检， 医生 说 我 太 胖 了， 让 我 多 运动。|hěn shǎo. zuìjìn tǐjiǎn, yīshēng shuō wǒ tài pàng le, ràng wǒ duō yùndòng.|Ít lắm. Gần đây khám sức khỏe, bác sĩ bảo tôi béo quá, khuyên vận động nhiều hơn.",
   "A|那 你 来 这儿 的 目的 主要 是 减轻 体重， 对 吗？|nà nǐ lái zhèr de mùdì zhǔyào shì jiǎnqīng tǐzhòng, duì ma?|Vậy mục đích chính bạn đến đây là giảm cân, đúng không?",
   "B|对。 另外， 我 每天 坐 在 办公室 里， 胳膊 经常 痛。|duì. lìngwài, wǒ měitiān zuò zài bàngōngshì li, gēbo jīngcháng tòng.|Đúng. Ngoài ra ngày nào tôi cũng ngồi văn phòng, cánh tay hay đau.",
   "A|我 建议 你 先 跑步， 然后 再 做 一些 简单 的 动作。|wǒ jiànyì nǐ xiān pǎobù, ránhòu zài zuò yìxiē jiǎndān de dòngzuò.|Tôi khuyên bạn chạy bộ trước, sau đó tập vài động tác đơn giản.",
   "B|每 个 星期 要 来 几 次？|měi ge xīngqī yào lái jǐ cì?|Mỗi tuần phải đến mấy buổi?",
   "A|刚 开始 的 时候， 一 个 星期 三 次 就 够 了， 每 次 不要 超过 一 个 小时。|gāng kāishǐ de shíhou, yí ge xīngqī sān cì jiù gòu le, měi cì búyào chāoguò yí ge xiǎoshí.|Lúc mới bắt đầu, một tuần ba buổi là đủ, mỗi buổi đừng quá một tiếng.",
   "B|一 年 的 费用 是 多少？|yì nián de fèiyong shì duōshao?|Phí một năm là bao nhiêu?",
   "A|一 年 两 千 四 百 块。 这个 月 有 活动， 打折 以后 只要 两 千 块。|yì nián liǎng qiān sì bǎi kuài. zhège yuè yǒu huódòng, dǎzhé yǐhòu zhǐyào liǎng qiān kuài.|Một năm hai nghìn bốn trăm tệ. Tháng này có chương trình, giảm giá còn hai nghìn tệ.",
   "B|能 不 能 先 试 一 次 再 决定？|néng bu néng xiān shì yí cì zài juédìng?|Có thể tập thử một buổi rồi mới quyết định không?",
   "A|当然 可以， 第 一 次 免费。 你 带 运动 鞋 了 吗？|dāngrán kěyǐ, dì yī cì miǎnfèi. nǐ dài yùndòng xié le ma?|Tất nhiên được, buổi đầu miễn phí. Bạn có mang giày thể thao không?",
   "B|没 带， 我 明天 下班 以后 再 来 吧。|méi dài, wǒ míngtiān xiàbān yǐhòu zài lái ba.|Không mang, mai tan làm tôi lại đến vậy.",
   "A|好， 记得 运动 以前 别 吃 得 太 饱。 明天 见！|hǎo, jìde yùndòng yǐqián bié chī de tài bǎo. míngtiān jiàn!|Được, nhớ là trước khi tập đừng ăn no quá. Hẹn mai gặp!"
  ],
  "gram": [
   {
    "t": "打折: giảm giá",
    "x": "打折 以后 只要 两 千 块: sau khi giảm chỉ còn hai nghìn tệ. 打折 không mang thêm tân ngữ."
   },
   {
    "t": "先…然后 再…: trước… rồi…",
    "x": "先 跑步， 然后 再 做 一些 简单 的 动作。"
   },
   {
    "t": "不要 超过: đừng quá",
    "x": "每 次 不要 超过 一 个 小时。"
   }
  ],
  "ex": [
   {
    "k": "nghe",
    "q": "Mục đích chính của Đại Minh là gì?",
    "o": [
     "Giảm cân",
     "Tập để thi đấu",
     "Kết bạn mới"
    ],
    "e": [
     2,
     3
    ]
   },
   {
    "k": "nghe",
    "q": "Mới tập thì một tuần mấy buổi là đủ?",
    "o": [
     "Ba buổi",
     "Hai buổi",
     "Ngày nào cũng tập"
    ],
    "e": [
     6
    ]
   },
   {
    "k": "nghe",
    "q": "Vì sao hôm nay Đại Minh chưa tập thử?",
    "o": [
     "Không mang giày thể thao",
     "Phòng tập sắp đóng cửa",
     "Phải trả tiền"
    ],
    "e": [
     10,
     11
    ]
   },
   {
    "k": "xep",
    "from": 4,
    "n": 4
   },
   {
    "k": "dap",
    "l": 9,
    "o": [
     "运动 对 身体 有 好处。|yùndòng duì shēntǐ yǒu hǎochù.",
     "健身房 在 二 楼。|jiànshēnfáng zài èr lóu."
    ]
   },
   {
    "k": "dien",
    "l": 6,
    "w": "超过",
    "o": [
     "提醒",
     "允许"
    ]
   },
   {
    "k": "dien",
    "l": 4,
    "w": "建议",
    "o": [
     "羡慕",
     "拒绝"
    ]
   }
  ]
 },
 {
  "id": "h4hk-09",
  "t": "Trả sách muộn",
  "hz": "图书馆里",
  "chu": "Học tập",
  "sit": "Tiểu Văn đến thư viện mượn sách và biết mình trả muộn một cuốn tiểu thuyết.",
  "goal": "Hỏi quy định mượn sách, xin lỗi vì nhầm, xin mượn tiếp, hỏi cách nhắc hạn.",
  "who": {
   "A": "Tiểu Văn",
   "B": "Nhân viên thư viện"
  },
  "lines": [
   "A|您 好！ 我 想 借 这 三 本 书。|nín hǎo! wǒ xiǎng jiè zhè sān běn shū.|Chào cô ạ! Em muốn mượn ba cuốn này.",
   "B|请 把 学生 证 给 我。 你 借 的 那 本 小说 已经 超过 时间 了。|qǐng bǎ xuésheng zhèng gěi wǒ. nǐ jiè de nà běn xiǎoshuō yǐjīng chāoguò shíjiān le.|Cho cô mượn thẻ sinh viên. Cuốn tiểu thuyết em mượn đã quá hạn rồi.",
   "A|是 吗？ 我 以为 可以 借 两 个 月 呢。|shì ma? wǒ yǐwéi kěyǐ jiè liǎng ge yuè ne.|Thế ạ? Em cứ tưởng được mượn hai tháng.",
   "B|小说 只能 借 一 个 月， 专业 方面 的 书 才 能 借 两 个 月。|xiǎoshuō zhǐnéng jiè yí ge yuè, zhuānyè fāngmiàn de shū cái néng jiè liǎng ge yuè.|Tiểu thuyết chỉ được mượn một tháng, sách chuyên ngành mới được mượn hai tháng.",
   "A|对不起， 是 我 粗心， 记 错 了。 需要 付 钱 吗？|duìbuqǐ, shì wǒ cūxīn, jì cuò le. xūyào fù qián ma?|Em xin lỗi, tại em cẩu thả nhớ nhầm. Có phải trả tiền không ạ?",
   "B|超过 一 天 付 一 毛 钱， 你 一共 要 付 七 毛。|chāoguò yì tiān fù yì máo qián, nǐ yígòng yào fù qī máo.|Quá một ngày trả một hào, em phải trả tất cả bảy hào.",
   "A|好。 那 本 小说 我 还 没 看 完， 能 不 能 再 借 一 个 星期？|hǎo. nà běn xiǎoshuō wǒ hái méi kàn wán, néng bu néng zài jiè yí ge xīngqī?|Vâng. Cuốn đó em chưa đọc xong, có thể mượn thêm một tuần không ạ?",
   "B|恐怕 不行， 有 别的 读者 正在 等 这 本 书。|kǒngpà bùxíng, yǒu biéde dúzhě zhèngzài děng zhè běn shū.|E là không được, có độc giả khác đang đợi cuốn này.",
   "A|那 我 今天 晚上 赶紧 看 完， 明天 就 还。|nà wǒ jīntiān wǎnshang gǎnjǐn kàn wán, míngtiān jiù huán.|Vậy tối nay em đọc nốt cho xong, mai em trả ngay.",
   "B|好。 其实 在 我们 的 网页 上， 可以 查 到 哪 天 要 还 书。|hǎo. qíshí zài wǒmen de wǎngyè shang, kěyǐ chá dào nǎ tiān yào huán shū.|Được. Thật ra trên trang web của thư viện có thể tra được ngày nào phải trả sách.",
   "A|这个 办法 好， 我 以前 完全 不 知道。|zhège bànfǎ hǎo, wǒ yǐqián wánquán bù zhīdào.|Cách này hay quá, trước giờ em hoàn toàn không biết.",
   "B|还 可以 提前 三 天 给 你 发 短信， 这样 就 不 会 忘 了。|hái kěyǐ tíqián sān tiān gěi nǐ fā duǎnxìn, zhèyàng jiù bú huì wàng le.|Còn có thể nhắn tin trước ba ngày, như vậy sẽ không quên.",
   "A|太 方便 了， 谢谢 您 的 提醒！|tài fāngbiàn le, xièxie nín de tíxǐng!|Tiện quá, cảm ơn cô đã nhắc!"
  ],
  "gram": [
   {
    "t": "以为: cứ tưởng",
    "x": "我 以为 可以 借 两 个 月 呢。 Điều mình nghĩ khác với sự thật."
   },
   {
    "t": "才: mới (được)",
    "x": "专业 方面 的 书 才 能 借 两 个 月。 Chỉ loại sách này mới được."
   },
   {
    "t": "还 huán và 还 hái",
    "x": "明天 就 还: huán là trả. 还 可以: hái là còn, vẫn."
   }
  ],
  "ex": [
   {
    "k": "nghe",
    "q": "Tiểu thuyết được mượn bao lâu?",
    "o": [
     "Một tháng",
     "Hai tháng",
     "Một tuần"
    ],
    "e": [
     3
    ]
   },
   {
    "k": "nghe",
    "q": "Tiểu Văn phải trả bao nhiêu tiền?",
    "o": [
     "Bảy hào",
     "Một hào",
     "Bảy đồng"
    ],
    "e": [
     5
    ]
   },
   {
    "k": "nghe",
    "q": "Vì sao không mượn tiếp cuốn đó được?",
    "o": [
     "Có người khác đang đợi",
     "Sách bị rách",
     "Thư viện sắp đóng cửa"
    ],
    "e": [
     7
    ]
   },
   {
    "k": "xep",
    "from": 6,
    "n": 4
   },
   {
    "k": "dap",
    "l": 4,
    "o": [
     "这 本 书 很 有意思。|zhè běn shū hěn yǒuyìsi.",
     "图书馆 八 点 开 门。|túshūguǎn bā diǎn kāi mén."
    ]
   },
   {
    "k": "dien",
    "l": 2,
    "w": "以为",
    "o": [
     "决定",
     "同意"
    ]
   },
   {
    "k": "dien",
    "l": 10,
    "w": "完全",
    "o": [
     "究竟",
     "千万"
    ]
   }
  ]
 },
 {
  "id": "h4hk-10",
  "t": "Nghỉ đông đi đâu",
  "hz": "寒假去哪儿玩儿",
  "chu": "Du lịch",
  "sit": "Đại Minh và Tiểu Văn bàn chỗ đi chơi kỳ nghỉ đông.",
  "goal": "Nêu ý kiến, phản đối nhẹ nhàng, thuyết phục, chia việc chuẩn bị.",
  "who": {
   "A": "Đại Minh",
   "B": "Tiểu Văn"
  },
  "lines": [
   "A|寒假 快 到 了， 你 想 好 去 哪儿 玩儿 了 吗？|hánjià kuài dào le, nǐ xiǎng hǎo qù nǎr wánr le ma?|Sắp nghỉ đông rồi, cậu nghĩ ra đi chơi đâu chưa?",
   "B|我 想 去 南方 看 大 海， 那里 冬天 也 很 暖和。|wǒ xiǎng qù nánfāng kàn dà hǎi, nàlǐ dōngtiān yě hěn nuǎnhuo.|Mình muốn xuống miền Nam ngắm biển, mùa đông ở đó cũng ấm.",
   "A|可是 春节 前后， 海 边 的 旅馆 特别 贵， 人 也 多。|kěshì Chūnjié qiánhòu, hǎi biān de lǚguǎn tèbié guì, rén yě duō.|Nhưng trước sau Tết, khách sạn ven biển đắt lắm, người cũng đông.",
   "B|确实 是 这样。 那 你 有 什么 建议？|quèshí shì zhèyàng. nà nǐ yǒu shénme jiànyì?|Đúng là thế. Vậy cậu có gợi ý gì?",
   "A|不如 去 北方 看 雪， 景色 特别 美， 吃 的 也 便宜。|bùrú qù běifāng kàn xuě, jǐngsè tèbié měi, chī de yě piányi.|Hay là lên miền Bắc ngắm tuyết, cảnh rất đẹp, đồ ăn cũng rẻ.",
   "B|听说 那里 晚上 零下 三 十 摄氏度， 我 怕 冷。|tīngshuō nàlǐ wǎnshang língxià sānshí shèshìdù, wǒ pà lěng.|Nghe nói ở đó ban đêm âm ba mươi độ, mình sợ lạnh.",
   "A|多 穿 一点儿 就 行 了。 而且 北方 的 房间 里 比 南方 暖和 多 了。|duō chuān yìdiǎnr jiù xíng le. érqiě běifāng de fángjiān li bǐ nánfāng nuǎnhuo duō le.|Mặc nhiều một chút là được. Với lại trong phòng ở miền Bắc ấm hơn miền Nam nhiều.",
   "B|好 吧， 我 同意。 坐 飞机 还是 坐 火车？|hǎo ba, wǒ tóngyì. zuò fēijī háishi zuò huǒchē?|Thôi được, mình đồng ý. Đi máy bay hay tàu hỏa?",
   "A|坐 火车 虽然 慢， 但是 可以 看到 各地 的 风景。|zuò huǒchē suīrán màn, dànshì kěyǐ kàndào gèdì de fēngjǐng.|Tàu hỏa tuy chậm nhưng ngắm được phong cảnh các nơi.",
   "B|行， 那 我 负责 买 火车 票， 你 负责 找 旅馆。|xíng, nà wǒ fùzé mǎi huǒchē piào, nǐ fùzé zhǎo lǚguǎn.|Được, vậy mình lo mua vé tàu, cậu lo tìm khách sạn.",
   "A|票 要 提前 买， 否则 就 没有 座位 了。|piào yào tíqián mǎi, fǒuzé jiù méiyǒu zuòwèi le.|Vé phải mua trước, không thì hết chỗ.",
   "B|我 今天 晚上 就 买。 你 别 忘 了 准备 一 件 厚 一点儿 的 外套。|wǒ jīntiān wǎnshang jiù mǎi. nǐ bié wàngle zhǔnbèi yí jiàn hòu yìdiǎnr de wàitào.|Tối nay mình mua luôn. Cậu đừng quên chuẩn bị áo khoác dày một chút.",
   "A|放心 吧， 我 连 帽子 都 买 好 了。|fàngxīn ba, wǒ lián màozi dōu mǎi hǎo le.|Yên tâm, mình mua cả mũ rồi."
  ],
  "gram": [
   {
    "t": "连…都…: ngay cả… cũng…",
    "x": "我 连 帽子 都 买 好 了。 Nhấn mạnh đã chuẩn bị rất đầy đủ."
   },
   {
    "t": "否则: nếu không thì",
    "x": "票 要 提前 买， 否则 就 没有 座位 了。"
   },
   {
    "t": "比…多 了: hơn… nhiều",
    "x": "北方 的 房间 里 比 南方 暖和 多 了。"
   }
  ],
  "ex": [
   {
    "k": "nghe",
    "q": "Vì sao Đại Minh không muốn đi biển?",
    "o": [
     "Khách sạn đắt, đông người",
     "Trời lạnh",
     "Quá xa"
    ],
    "e": [
     2
    ]
   },
   {
    "k": "nghe",
    "q": "Tiểu Văn lo điều gì khi lên miền Bắc?",
    "o": [
     "Trời quá lạnh",
     "Đồ ăn không ngon",
     "Không có vé"
    ],
    "e": [
     5
    ]
   },
   {
    "k": "nghe",
    "q": "Họ chia việc thế nào?",
    "o": [
     "Tiểu Văn mua vé, Đại Minh tìm khách sạn",
     "Đại Minh mua vé, Tiểu Văn tìm khách sạn",
     "Cả hai cùng mua vé"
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
     "我 昨天 去 了 海 边。|wǒ zuótiān qùle hǎi biān.",
     "旅馆 的 房间 很 干净。|lǚguǎn de fángjiān hěn gānjìng."
    ]
   },
   {
    "k": "dien",
    "l": 10,
    "w": "否则",
    "o": [
     "因此",
     "而且"
    ]
   },
   {
    "k": "dien",
    "l": 12,
    "w": "连",
    "o": [
     "对",
     "从"
    ]
   }
  ]
 },
 {
  "id": "h4hk-11",
  "t": "Tiếng đàn ban đêm",
  "hz": "跟邻居道歉",
  "chu": "Hàng xóm",
  "sit": "Đại Minh tập đàn khuya làm bác Vương hàng xóm không ngủ được. Bác sang nói chuyện.",
  "goal": "Góp ý lịch sự, xin lỗi, hứa sửa, đề nghị giúp lại.",
  "who": {
   "A": "Bác Vương",
   "B": "Đại Minh"
  },
  "lines": [
   "A|大明， 你 现在 有 时间 吗？ 我 想 跟 你 说 一 件 事。|Dàmíng, nǐ xiànzài yǒu shíjiān ma? wǒ xiǎng gēn nǐ shuō yí jiàn shì.|Đại Minh, giờ cháu có rảnh không? Bác muốn nói với cháu một chuyện.",
   "B|阿姨， 您 请进。 什么 事？|āyí, nín qǐngjìn. shénme shì?|Mời bác vào ạ. Có chuyện gì thế bác?",
   "A|最近 夜 里 十 一 点 以后， 你 家 还有 琴 声， 我们 都 睡 不 着。|zuìjìn yè li shíyī diǎn yǐhòu, nǐ jiā háiyǒu qín shēng, wǒmen dōu shuì bu zháo.|Dạo này sau mười một giờ đêm nhà cháu vẫn có tiếng đàn, nhà bác không ai ngủ được.",
   "B|真 对不起！ 我 弹 琴 的 时候 没 注意 时间， 打扰 你们 了。|zhēn duìbuqǐ! wǒ tán qín de shíhou méi zhùyì shíjiān, dǎrǎo nǐmen le.|Cháu xin lỗi bác! Lúc đánh đàn cháu không để ý giờ, làm phiền cả nhà rồi.",
   "A|我 知道 你 白天 工作 忙， 只有 晚上 才 有 时间。|wǒ zhīdào nǐ báitiān gōngzuò máng, zhǐyǒu wǎnshang cái yǒu shíjiān.|Bác biết ban ngày cháu bận làm, chỉ buổi tối mới có thời gian.",
   "B|这 次 确实 是 我 不对。 下 个 月 我 有 演出， 心里 太 着急 了。|zhè cì quèshí shì wǒ búduì. xià ge yuè wǒ yǒu yǎnchū, xīnlǐ tài zháojí le.|Lần này đúng là cháu sai. Tháng sau cháu có buổi diễn, trong lòng sốt ruột quá.",
   "A|原来 是 这样。 不过 我 孙子 快要 高考 了， 每天 都 要 早 睡 早 起。|yuánlái shì zhèyàng. búguò wǒ sūnzi kuàiyào gāokǎo le, měitiān dōu yào zǎo shuì zǎo qǐ.|Hóa ra là vậy. Nhưng cháu bác sắp thi đại học, ngày nào cũng phải ngủ sớm dậy sớm.",
   "B|我 明白 了。 以后 晚上 九 点 以后 我 就 不 弹 了。|wǒ míngbai le. yǐhòu wǎnshang jiǔ diǎn yǐhòu wǒ jiù bù tán le.|Cháu hiểu rồi. Từ nay sau chín giờ tối cháu không đánh nữa.",
   "A|周末 白天 你 随便 弹， 我们 都 爱 听。|zhōumò báitiān nǐ suíbiàn tán, wǒmen dōu ài tīng.|Ban ngày cuối tuần cháu cứ đánh thoải mái, nhà bác ai cũng thích nghe.",
   "B|谢谢 您 的 理解。 您 孙子 的 数学 要是 有 困难， 可以 来 问 我。|xièxie nín de lǐjiě. nín sūnzi de shùxué yàoshi yǒu kùnnan, kěyǐ lái wèn wǒ.|Cảm ơn bác đã thông cảm. Cháu bác học toán nếu khó khăn thì có thể sang hỏi cháu.",
   "A|太 好 了！ 他 最 头痛 的 就是 数学。|tài hǎo le! tā zuì tóutòng de jiùshì shùxué.|Tốt quá! Môn nó đau đầu nhất là toán đấy.",
   "B|那 就 让 他 星期 六 下午 过来 吧。|nà jiù ràng tā xīngqī liù xiàwǔ guòlái ba.|Vậy bác bảo em chiều thứ bảy sang ạ.",
   "A|你 真 是 一 个 热情 的 小伙子， 我 先 谢谢 你 了。|nǐ zhēn shì yí ge rèqíng de xiǎohuǒzi, wǒ xiān xièxie nǐ le.|Cháu đúng là chàng trai nhiệt tình, bác cảm ơn cháu trước nhé."
  ],
  "gram": [
   {
    "t": "只有…才…: chỉ… mới…",
    "x": "只有 晚上 才 有 时间。 Điều kiện duy nhất."
   },
   {
    "t": "原来 是 这样: hóa ra là vậy",
    "x": "Nói khi vừa hiểu ra lý do."
   },
   {
    "t": "要是: nếu",
    "x": "要是 有 困难， 可以 来 问 我。 要是 dùng nhiều trong khẩu ngữ, giống 如果."
   }
  ],
  "ex": [
   {
    "k": "nghe",
    "q": "Bác Vương sang vì chuyện gì?",
    "o": [
     "Tiếng đàn khuya làm mất ngủ",
     "Mượn đàn",
     "Mời ăn cơm"
    ],
    "e": [
     2
    ]
   },
   {
    "k": "nghe",
    "q": "Vì sao dạo này Đại Minh tập nhiều?",
    "o": [
     "Tháng sau có buổi diễn",
     "Sắp thi đại học",
     "Muốn dạy đàn"
    ],
    "e": [
     5
    ]
   },
   {
    "k": "nghe",
    "q": "Đại Minh đề nghị giúp việc gì?",
    "o": [
     "Dạy toán cho cháu bác Vương",
     "Dạy đàn cho bác",
     "Mua đồ giúp bác"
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
    "l": 10,
    "o": [
     "我 也 喜欢 听 音乐。|wǒ yě xǐhuan tīng yīnyuè.",
     "数学 老师 姓 王。|shùxué lǎoshī xìng Wáng."
    ]
   },
   {
    "k": "dien",
    "l": 4,
    "w": "才",
    "o": [
     "都",
     "再"
    ]
   },
   {
    "k": "dien",
    "l": 9,
    "w": "要是",
    "o": [
     "从来",
     "竟然"
    ]
   }
  ]
 },
 {
  "id": "h4hk-12",
  "t": "Ở tiệm cắt tóc",
  "hz": "理发",
  "chu": "Dịch vụ",
  "sit": "Trời nóng, Tiểu Văn vào tiệm cắt tóc gần nhà mới.",
  "goal": "Nói kiểu muốn cắt, đưa ảnh, nghe góp ý, hỏi giá và thẻ thành viên.",
  "who": {
   "A": "Thợ cắt tóc",
   "B": "Tiểu Văn"
  },
  "lines": [
   "A|您 好， 请坐。 今天 想 怎么 理发？|nín hǎo, qǐngzuò. jīntiān xiǎng zěnme lǐfà?|Chào chị, mời ngồi. Hôm nay chị muốn cắt thế nào?",
   "B|天气 越 来 越 热 了， 我 想 要 短 一点儿 的 头发。|tiānqì yuè lái yuè rè le, wǒ xiǎng yào duǎn yìdiǎnr de tóufa.|Trời càng ngày càng nóng, tôi muốn cắt ngắn một chút.",
   "A|大概 多 短？ 到 这儿 行 不 行？|dàgài duō duǎn? dào zhèr xíng bu xíng?|Khoảng ngắn cỡ nào? Đến đây được không?",
   "B|再 短 一点儿 吧。 这 是 我 在 网上 找到 的 图片， 您 看 适合 我 吗？|zài duǎn yìdiǎnr ba. zhè shì wǒ zài wǎngshang zhǎodào de túpiàn, nín kàn shìhé wǒ ma?|Ngắn thêm chút nữa. Đây là ảnh tôi tìm trên mạng, anh xem có hợp với tôi không?",
   "A|这个 样子 今年 很 流行， 不过 您 的 头发 比较 少， 这样 不 一定 好看。|zhège yàngzi jīnnián hěn liúxíng, búguò nín de tóufa bǐjiào shǎo, zhèyàng bù yídìng hǎokàn.|Kiểu này năm nay rất thịnh hành, nhưng tóc chị hơi mỏng, cắt vậy chưa chắc đẹp.",
   "B|那 您 有 什么 建议？|nà nín yǒu shénme jiànyì?|Vậy anh có gợi ý gì không?",
   "A|前面 留 长 一点儿， 后面 短 一点儿， 看 起来 会 更 活泼。|qiánmiàn liú cháng yìdiǎnr, hòumiàn duǎn yìdiǎnr, kàn qǐlai huì gèng huópō.|Phía trước để dài một chút, phía sau ngắn một chút, trông sẽ tươi trẻ hơn.",
   "B|好， 我 相信 您 的 经验。 头发 的 颜色 要 不 要 换？|hǎo, wǒ xiāngxìn nín de jīngyàn. tóufa de yánsè yào bu yào huàn?|Được, tôi tin kinh nghiệm của anh. Có nên đổi màu tóc không?",
   "A|如果 您 平时 工作 很 忙， 就 不要 换 了， 整理 起来 很 麻烦。|rúguǒ nín píngshí gōngzuò hěn máng, jiù búyào huàn le, zhěnglǐ qǐlai hěn máfan.|Nếu bình thường chị bận việc thì đừng đổi, chăm tóc phiền lắm.",
   "B|也 是， 那 就 只 理发 吧。 一共 多少 钱？|yě shì, nà jiù zhǐ lǐfà ba. yígòng duōshao qián?|Cũng phải, vậy chỉ cắt thôi. Tất cả bao nhiêu tiền?",
   "A|六 十 块。 如果 办 一 张 会员 卡， 以后 都 可以 打折。|liùshí kuài. rúguǒ bàn yì zhāng huìyuán kǎ, yǐhòu dōu kěyǐ dǎzhé.|Sáu mươi tệ. Nếu làm thẻ thành viên thì từ nay đều được giảm giá.",
   "B|我 刚 搬 到 附近， 以后 会 常 来， 那 就 办 一 张 吧。|wǒ gāng bān dào fùjìn, yǐhòu huì cháng lái, nà jiù bàn yì zhāng ba.|Tôi vừa chuyển đến gần đây, sau này sẽ hay ghé, vậy làm một thẻ đi.",
   "A|好 的， 请 跟 我 来， 先 洗 头发。|hǎo de, qǐng gēn wǒ lái, xiān xǐ tóufa.|Vâng, mời chị theo tôi, gội đầu trước nhé."
  ],
  "gram": [
   {
    "t": "V + 起来: khi làm thì thấy…",
    "x": "整理 起来 很 麻烦: chăm sóc thì phiền. 看 起来: trông có vẻ."
   },
   {
    "t": "不 一定: chưa chắc",
    "x": "这样 不 一定 好看。 Nói nhẹ hơn 不 好看."
   },
   {
    "t": "越 来 越: càng ngày càng",
    "x": "天气 越 来 越 热 了。"
   }
  ],
  "ex": [
   {
    "k": "nghe",
    "q": "Vì sao kiểu trong ảnh chưa chắc hợp với Tiểu Văn?",
    "o": [
     "Tóc cô ấy hơi mỏng",
     "Kiểu đó lỗi thời",
     "Tóc cô ấy quá ngắn"
    ],
    "e": [
     4
    ]
   },
   {
    "k": "nghe",
    "q": "Thợ khuyên gì về màu tóc?",
    "o": [
     "Đừng đổi nếu bận",
     "Nên đổi màu sáng",
     "Đổi vào lần sau"
    ],
    "e": [
     8
    ]
   },
   {
    "k": "nghe",
    "q": "Vì sao Tiểu Văn làm thẻ thành viên?",
    "o": [
     "Sẽ hay đến vì ở gần",
     "Thẻ miễn phí",
     "Bạn giới thiệu"
    ],
    "e": [
     11
    ]
   },
   {
    "k": "xep",
    "from": 5,
    "n": 4
   },
   {
    "k": "dap",
    "l": 10,
    "o": [
     "我 的 头发 是 黑色 的。|wǒ de tóufa shì hēisè de.",
     "今天 天气 真 好。|jīntiān tiānqì zhēn hǎo."
    ]
   },
   {
    "k": "dien",
    "l": 3,
    "w": "适合",
    "o": [
     "参加",
     "提醒"
    ]
   },
   {
    "k": "dien",
    "l": 6,
    "w": "留",
    "o": [
     "丢",
     "敲"
    ]
   }
  ]
 },
 {
  "id": "h4hk-13",
  "t": "Chọn chuyên ngành",
  "hz": "跟教授商量",
  "chu": "Học tập",
  "sit": "Tiểu Văn muốn ra nước ngoài học thạc sĩ nhưng phân vân chuyên ngành, đến hỏi giáo sư Trương.",
  "goal": "Trình bày băn khoăn, nêu ý kiến của gia đình, nhận lời khuyên.",
  "who": {
   "A": "Giáo sư Trương",
   "B": "Tiểu Văn"
  },
  "lines": [
   "A|小文， 你 说 有 事 想 跟 我 商量， 是 什么 事？|Xiǎo Wén, nǐ shuō yǒu shì xiǎng gēn wǒ shāngliang, shì shénme shì?|Tiểu Văn, em nói có việc muốn bàn với thầy, việc gì thế?",
   "B|教授， 我 想 去 国外 读 硕士， 可是 不 知道 选 什么 专业 好。|jiàoshòu, wǒ xiǎng qù guówài dú shuòshì, kěshì bù zhīdào xuǎn shénme zhuānyè hǎo.|Thưa thầy, em muốn ra nước ngoài học thạc sĩ mà không biết chọn chuyên ngành nào.",
   "A|你 自己 对 什么 最 感兴趣？|nǐ zìjǐ duì shénme zuì gǎnxìngqù?|Bản thân em hứng thú với cái gì nhất?",
   "B|我 对 教育 很 感兴趣， 但是 父母 希望 我 学 经济。|wǒ duì jiàoyù hěn gǎnxìngqù, dànshì fùmǔ xīwàng wǒ xué jīngjì.|Em rất thích ngành giáo dục, nhưng bố mẹ mong em học kinh tế.",
   "A|他们 为什么 这么 想？|tāmen wèishénme zhème xiǎng?|Vì sao bố mẹ em nghĩ vậy?",
   "B|他们 认为 学 经济 将来 容易 找 工作， 收入 也 高。|tāmen rènwéi xué jīngjì jiānglái róngyì zhǎo gōngzuò, shōurù yě gāo.|Bố mẹ cho rằng học kinh tế sau này dễ tìm việc, thu nhập cũng cao.",
   "A|父母 的 想法 可以 理解， 但是 最后 应该 由 你 自己 决定。|fùmǔ de xiǎngfǎ kěyǐ lǐjiě, dànshì zuìhòu yīnggāi yóu nǐ zìjǐ juédìng.|Suy nghĩ của bố mẹ có thể hiểu được, nhưng cuối cùng nên do em tự quyết định.",
   "B|我 怕 他们 失望。|wǒ pà tāmen shīwàng.|Em sợ bố mẹ thất vọng.",
   "A|你 先 跟 他们 好好 谈 一 谈， 说明 你 将来 的 计划。|nǐ xiān gēn tāmen hǎohǎo tán yi tán, shuōmíng nǐ jiānglái de jìhuà.|Trước hết em hãy nói chuyện tử tế với bố mẹ, trình bày kế hoạch tương lai của em.",
   "B|如果 他们 仍然 反对 呢？|rúguǒ tāmen réngrán fǎnduì ne?|Nếu bố mẹ vẫn phản đối thì sao ạ?",
   "A|那 就 证明 给 他们 看， 比如 先 申请 到 奖学金。|nà jiù zhèngmíng gěi tāmen kàn, bǐrú xiān shēnqǐng dào jiǎngxuéjīn.|Vậy thì chứng minh cho bố mẹ thấy, ví dụ xin được học bổng trước.",
   "B|您 说 得 对， 有 了 奖学金， 他们 也 不用 担心 学费 了。|nín shuō de duì, yǒule jiǎngxuéjīn, tāmen yě búyòng dānxīn xuéfèi le.|Thầy nói đúng ạ, có học bổng rồi thì bố mẹ cũng không phải lo học phí nữa.",
   "A|要是 需要 我 帮 你 写 信， 就 来 找 我。|yàoshi xūyào wǒ bāng nǐ xiě xìn, jiù lái zhǎo wǒ.|Nếu cần thầy viết thư giúp thì cứ đến tìm thầy."
  ],
  "gram": [
   {
    "t": "对…感兴趣: hứng thú với",
    "x": "我 对 教育 很 感兴趣。 Không nói 我 感兴趣 教育."
   },
   {
    "t": "仍然: vẫn",
    "x": "如果 他们 仍然 反对 呢？ 仍然 trang trọng hơn 还是."
   },
   {
    "t": "由…决定: do… quyết định",
    "x": "最后 应该 由 你 自己 决定。"
   }
  ],
  "ex": [
   {
    "k": "nghe",
    "q": "Tiểu Văn thích ngành nào?",
    "o": [
     "Giáo dục",
     "Kinh tế",
     "Du lịch"
    ],
    "e": [
     3
    ]
   },
   {
    "k": "nghe",
    "q": "Vì sao bố mẹ muốn cô học kinh tế?",
    "o": [
     "Dễ tìm việc, thu nhập cao",
     "Học phí thấp",
     "Không phải ra nước ngoài"
    ],
    "e": [
     5
    ]
   },
   {
    "k": "nghe",
    "q": "Giáo sư gợi ý cách nào để bố mẹ yên tâm?",
    "o": [
     "Xin được học bổng",
     "Đi làm trước",
     "Đổi trường"
    ],
    "e": [
     10
    ]
   },
   {
    "k": "xep",
    "from": 7,
    "n": 4
   },
   {
    "k": "dap",
    "l": 4,
    "o": [
     "我 爸爸 在 工厂 工作。|wǒ bàba zài gōngchǎng gōngzuò.",
     "他们 身体 都 很 好。|tāmen shēntǐ dōu hěn hǎo."
    ]
   },
   {
    "k": "dien",
    "l": 9,
    "w": "仍然",
    "o": [
     "互相",
     "当然"
    ]
   },
   {
    "k": "dien",
    "l": 5,
    "w": "将来",
    "o": [
     "从来",
     "刚才"
    ]
   }
  ]
 },
 {
  "id": "h4hk-14",
  "t": "Quên ba lô trên taxi",
  "hz": "背包丢了",
  "chu": "Sự cố",
  "sit": "Tiểu Văn để quên ba lô trên taxi, chạy đến nhờ cảnh sát.",
  "goal": "Báo mất đồ, tả đồ vật, kể lại sự việc, liên hệ tài xế.",
  "who": {
   "A": "Tiểu Văn",
   "B": "Cảnh sát"
  },
  "lines": [
   "A|您 好， 我 的 背包 丢 了， 请 帮 帮 我！|nín hǎo, wǒ de bēibāo diū le, qǐng bāng bang wǒ!|Chào anh, tôi bị mất ba lô, xin giúp tôi với!",
   "B|别 着急， 慢 慢 说。 在 哪儿 丢 的？|bié zháojí, mànmàn shuō. zài nǎr diū de?|Đừng cuống, nói từ từ thôi. Mất ở đâu?",
   "A|我 刚才 坐 出租车， 下车 的 时候 忘 了 拿。|wǒ gāngcái zuò chūzūchē, xiàchē de shíhou wàngle ná.|Vừa rồi tôi đi taxi, lúc xuống xe quên cầm theo.",
   "B|背包 是 什么 颜色 的？ 里面 有 什么？|bēibāo shì shénme yánsè de? lǐmiàn yǒu shénme?|Ba lô màu gì? Bên trong có gì?",
   "A|是 黑色 的， 里面 有 我 的 护照、 钱包 和 一 本 词典。|shì hēisè de, lǐmiàn yǒu wǒ de hùzhào, qiánbāo hé yì běn cídiǎn.|Màu đen, trong có hộ chiếu, ví tiền và một cuốn từ điển của tôi.",
   "B|你 还 记得 那 辆 车 的 号码 吗？|nǐ hái jìde nà liàng chē de hàomǎ ma?|Chị còn nhớ biển số xe đó không?",
   "A|没 注意。 不过 我 是 用 手机 付 钱 的。|méi zhùyì. búguò wǒ shì yòng shǒujī fù qián de.|Tôi không để ý. Nhưng tôi trả tiền bằng điện thoại.",
   "B|那 就 好 办 了， 手机 上 应该 能 查 到 司机 的 信息。|nà jiù hǎo bàn le, shǒujī shang yīnggāi néng chá dào sījī de xìnxī.|Vậy thì dễ rồi, trên điện thoại chắc tra được thông tin tài xế.",
   "A|找到 了！ 这里 有 他 的 电话 号码。|zhǎodào le! zhèlǐ yǒu tā de diànhuà hàomǎ.|Tìm thấy rồi! Đây có số điện thoại của anh ấy.",
   "B|你 现在 就 给 他 打电话， 把 情况 说 清楚。|nǐ xiànzài jiù gěi tā dǎdiànhuà, bǎ qíngkuàng shuō qīngchu.|Chị gọi cho anh ấy ngay đi, nói rõ tình hình.",
   "A|司机 说 他 也 发现 了 背包， 正在 往 这儿 来。|sījī shuō tā yě fāxiànle bēibāo, zhèngzài wǎng zhèr lái.|Tài xế nói anh ấy cũng thấy ba lô rồi, đang trên đường đến đây.",
   "B|太 好 了！ 以后 下车 以前， 一定 要 仔细 看 看 座位。|tài hǎo le! yǐhòu xiàchē yǐqián, yídìng yào zǐxì kàn kan zuòwèi.|Tốt quá! Sau này trước khi xuống xe nhất định phải nhìn kỹ chỗ ngồi.",
   "A|我 记住 了。 没有 护照， 我 连 飞机 都 坐 不 了。|wǒ jìzhù le. méiyǒu hùzhào, wǒ lián fēijī dōu zuò bu liǎo.|Tôi nhớ rồi. Không có hộ chiếu thì tôi đến máy bay cũng không đi được."
  ],
  "gram": [
   {
    "t": "是…的: nhấn mạnh cách thức",
    "x": "我 是 用 手机 付 钱 的。 Việc đã xảy ra, nhấn mạnh trả bằng cách nào."
   },
   {
    "t": "V + 不 了 liǎo: không… được",
    "x": "连 飞机 都 坐 不 了: 了 đọc liǎo."
   },
   {
    "t": "往…来: đang đến phía",
    "x": "正在 往 这儿 来。 往 chỉ hướng đi."
   }
  ],
  "ex": [
   {
    "k": "nghe",
    "q": "Tiểu Văn để quên ba lô ở đâu?",
    "o": [
     "Trên taxi",
     "Ở sân bay",
     "Trên tàu điện ngầm"
    ],
    "e": [
     2
    ]
   },
   {
    "k": "nghe",
    "q": "Nhờ đâu tìm được tài xế?",
    "o": [
     "Đã trả tiền bằng điện thoại",
     "Nhớ biển số xe",
     "Quen tài xế"
    ],
    "e": [
     6,
     7
    ]
   },
   {
    "k": "nghe",
    "q": "Trong ba lô không có thứ nào?",
    "o": [
     "Máy tính",
     "Hộ chiếu",
     "Từ điển"
    ],
    "e": [
     4
    ]
   },
   {
    "k": "xep",
    "from": 6,
    "n": 4
   },
   {
    "k": "dap",
    "l": 3,
    "o": [
     "我 的 手机 是 新 的。|wǒ de shǒujī shì xīn de.",
     "出租车 很 贵。|chūzūchē hěn guì."
    ]
   },
   {
    "k": "dien",
    "l": 11,
    "w": "仔细",
    "o": [
     "热闹",
     "骄傲"
    ]
   },
   {
    "k": "dien",
    "l": 12,
    "w": "连",
    "o": [
     "把",
     "向"
    ]
   }
  ]
 },
 {
  "id": "h4hk-15",
  "t": "Áp lực công việc",
  "hz": "工作压力",
  "chu": "Công việc",
  "sit": "Tiểu Văn thấy Đại Minh dạo này mệt mỏi nên hỏi thăm.",
  "goal": "Hỏi thăm bạn, kể khó khăn, khuyên cách nói với sếp, rủ đi thư giãn.",
  "who": {
   "A": "Tiểu Văn",
   "B": "Đại Minh"
  },
  "lines": [
   "A|大明， 你 最近 怎么 总是 没有 力气？|Dàmíng, nǐ zuìjìn zěnme zǒngshì méiyǒu lìqi?|Đại Minh, dạo này sao cậu cứ uể oải thế?",
   "B|工作 压力 太 大 了， 我 每天 都 加班 到 十 点。|gōngzuò yālì tài dà le, wǒ měitiān dōu jiābān dào shí diǎn.|Áp lực công việc lớn quá, ngày nào mình cũng làm thêm đến mười giờ.",
   "A|是不是 任务 太 多 了？|shìbushì rènwu tài duō le?|Có phải nhiều việc quá không?",
   "B|对， 有 两 个 同事 离开 了 公司， 他们 的 工作 都 交 给 了 我。|duì, yǒu liǎng ge tóngshì líkāile gōngsī, tāmen de gōngzuò dōu jiāo gěile wǒ.|Ừ, có hai đồng nghiệp nghỉ việc, việc của họ giao hết cho mình.",
   "A|你 跟 经理 谈 过 吗？|nǐ gēn jīnglǐ tánguo ma?|Cậu nói chuyện với giám đốc chưa?",
   "B|没有， 我 怕 他 觉得 我 能力 不够。|méiyǒu, wǒ pà tā juéde wǒ nénglì búgòu.|Chưa, mình sợ anh ấy nghĩ mình không đủ năng lực.",
   "A|这 不 是 能力 的 问题， 是 人数 不够。 你 不 说， 他 怎么 知道？|zhè bú shì nénglì de wèntí, shì rénshù búgòu. nǐ bù shuō, tā zěnme zhīdào?|Đây không phải vấn đề năng lực mà là thiếu người. Cậu không nói thì sao anh ấy biết?",
   "B|你 说 得 对， 可是 我 不 知道 怎么 说。|nǐ shuō de duì, kěshì wǒ bù zhīdào zěnme shuō.|Cậu nói đúng, nhưng mình không biết nói thế nào.",
   "A|你 把 每天 做 的 事情 列 出来， 给 他 看 看， 比 说 什么 都 有用。|nǐ bǎ měitiān zuò de shìqing liè chūlai, gěi tā kàn kan, bǐ shuō shénme dōu yǒuyòng.|Cậu liệt kê những việc làm mỗi ngày ra, đưa anh ấy xem, còn hơn nói gì hết.",
   "B|这个 办法 不错， 我 明天 就 试 试。|zhège bànfǎ búcuò, wǒ míngtiān jiù shì shi.|Cách này hay đấy, mai mình thử luôn.",
   "A|另外， 别 忘 了 休息。 这个 周末 跟 我们 去 爬 山 吧。|lìngwài, bié wàngle xiūxi. zhège zhōumò gēn wǒmen qù pá shān ba.|Với lại đừng quên nghỉ ngơi. Cuối tuần này đi leo núi với bọn mình đi.",
   "B|好 啊， 我 已经 两 个 月 没 出去 玩儿 了。|hǎo a, wǒ yǐjīng liǎng ge yuè méi chūqu wánr le.|Được đấy, hai tháng rồi mình chưa đi chơi.",
   "A|那 就 这么 定 了， 星期 六 早上 八 点， 在 地铁 站 见！|nà jiù zhème dìng le, xīngqī liù zǎoshang bā diǎn, zài dìtiě zhàn jiàn!|Vậy quyết thế nhé, tám giờ sáng thứ bảy gặp ở ga tàu điện ngầm!"
  ],
  "gram": [
   {
    "t": "不 是…，是…: không phải… mà là…",
    "x": "这 不 是 能力 的 问题， 是 人数 不够。"
   },
   {
    "t": "比 说 什么 都 有用: có ích hơn mọi lời nói",
    "x": "比 + 什么 都: hơn tất cả."
   },
   {
    "t": "那 就 这么 定 了: vậy quyết thế nhé",
    "x": "Dùng khi đã thống nhất xong."
   }
  ],
  "ex": [
   {
    "k": "nghe",
    "q": "Vì sao Đại Minh nhiều việc?",
    "o": [
     "Hai đồng nghiệp đã nghỉ",
     "Giám đốc đi công tác",
     "Công ty mới mở"
    ],
    "e": [
     3
    ]
   },
   {
    "k": "nghe",
    "q": "Đại Minh sợ điều gì khi nói với giám đốc?",
    "o": [
     "Bị nghĩ là không đủ năng lực",
     "Bị giảm lương",
     "Phải nghỉ việc"
    ],
    "e": [
     5
    ]
   },
   {
    "k": "nghe",
    "q": "Tiểu Văn khuyên làm gì?",
    "o": [
     "Liệt kê việc hằng ngày cho giám đốc xem",
     "Viết thư xin nghỉ",
     "Tìm công ty khác"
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
    "l": 10,
    "o": [
     "爬 山 对 身体 有 好处。|pá shān duì shēntǐ yǒu hǎochù.",
     "经理 今天 不 在。|jīnglǐ jīntiān bú zài."
    ]
   },
   {
    "k": "dien",
    "l": 6,
    "w": "人数",
    "o": [
     "年龄",
     "重点"
    ]
   },
   {
    "k": "dien",
    "l": 5,
    "w": "能力",
    "o": [
     "温度",
     "价格"
    ]
   }
  ]
 }
];
