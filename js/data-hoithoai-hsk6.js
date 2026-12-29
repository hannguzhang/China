/* Hội thoại HSK 6 (js/luyen-hsk2.js). Tự soạn cho web này, CHƯA CÓ NGƯỜI BẢN NGỮ DUYỆT.
   Tạo bằng tools/tao-luyen-hsk6.py từ docs/HSK6-NGUON-LUYEN.txt: sửa ở file nguồn rồi chạy lại, không sửa ở đây.
   Cấu trúc giống data-hoithoai-hsk6.js. Kiểm tra: python3 tools/kiem-tra-luyen-hsk2.py --cap 6 */
window.DIALOGS6 = [
 {
  "id": "h6hk-01",
  "t": "Bình hoa vỡ trên đường gửi",
  "hz": "投诉",
  "chu": "Mua sắm",
  "sit": "Tiểu Văn đặt mua một chiếc bình sứ tặng bố mẹ, mở hộp ra thì bình đã vỡ. Tiểu Văn gọi cho cửa hàng.",
  "goal": "Khiếu nại lịch sự, đưa bằng chứng, thương lượng cách bồi thường, chốt thời hạn.",
  "who": {
   "A": "Tiểu Văn",
   "B": "Nhân viên"
  },
  "lines": [
   "A|您 好， 我 要 投诉。 上 周 下单 的 瓷器 今天 送 到， 打开 一 看， 已经 碎 了。|nín hǎo, wǒ yào tóusù. shàng zhōu xiàdān de cíqì jīntiān sòng dào, dǎkāi yí kàn, yǐjīng suì le.|Chào chị, tôi muốn khiếu nại. Món đồ sứ đặt tuần trước hôm nay giao tới, mở ra xem thì đã vỡ.",
   "B|非常 抱歉 给 您 添 麻烦 了。 请问 订单 上 的 姓名 是？|fēicháng bàoqiàn gěi nín tiān máfan le. qǐngwèn dìngdān shang de xìngmíng shì?|Rất xin lỗi đã gây phiền cho anh chị. Xin hỏi tên trên đơn hàng là gì ạ?",
   "A|小文。 我 当场 拍 了 照片， 刚才 已经 发 给 你们 了。|Xiǎo Wén. wǒ dāngchǎng pāile zhàopiàn, gāngcái yǐjīng fā gěi nǐmen le.|Tiểu Văn. Tôi chụp ảnh ngay tại chỗ, vừa gửi cho các chị rồi.",
   "B|收到 了。 从 图片 看， 外面 的 盒子 没有 损坏， 里面 却 碎 了。|shōudào le. cóng túpiàn kàn, wàimiàn de hézi méiyǒu sǔnhuài, lǐmiàn què suì le.|Nhận được rồi ạ. Nhìn ảnh thì hộp ngoài không hỏng, bên trong lại vỡ.",
   "A|是 啊， 里面 除了 一 层 薄 纸， 毫无 保护。 瓷器 这么 脆弱， 怎么 能 这样 寄 呢？|shì a, lǐmiàn chúle yì céng báo zhǐ, háowú bǎohù. cíqì zhème cuìruò, zěnme néng zhèyàng jì ne?|Đúng thế, bên trong ngoài một lớp giấy mỏng ra chẳng có bảo vệ gì. Đồ sứ dễ vỡ như vậy, sao lại gửi thế được?",
   "B|您 说 得 对， 这 是 我们 仓库 的 错误。 您 希望 重新 寄 一 件， 还是 退 款？|nín shuō de duì, zhè shì wǒmen cāngkù de cuòwù. nín xīwàng chóngxīn jì yí jiàn, háishi tuì kuǎn?|Chị nói đúng, đây là lỗi của kho chúng tôi. Chị muốn gửi lại cái mới hay hoàn tiền?",
   "A|这 是 送 给 父母 的 结婚 纪念日 礼物， 宴会 就 在 这个 周末， 来得及 吗？|zhè shì sòng gěi fùmǔ de jiéhūn jìniànrì lǐwù, yànhuì jiù zài zhège zhōumò, láidejí ma?|Đây là quà kỷ niệm ngày cưới tặng bố mẹ, tiệc ngay cuối tuần này, có kịp không?",
   "B|同 款 还有 现货， 今天 下午 就 能 发出， 后天 抵达。|tóng kuǎn háiyǒu xiànhuò, jīntiān xiàwǔ jiù néng fāchū, hòutiān dǐdá.|Mẫu đó còn hàng sẵn, chiều nay gửi được ngay, ngày kia đến nơi.",
   "A|万一 又 碎 了， 或者 耽误 了 时间， 怎么办？|wànyī yòu suì le, huòzhě dānwule shíjiān, zěnmebàn?|Lỡ lại vỡ, hoặc trễ thời gian thì sao?",
   "B|这 次 我 会 亲自 看 着 他们 包 好。 另外， 我们 补偿 您 一 张 一 百 元 的 购物 券。|zhè cì wǒ huì qīnzì kānzhe tāmen bāo hǎo. lìngwài, wǒmen bǔcháng nín yì zhāng yì bǎi yuán de gòuwù quàn.|Lần này tôi sẽ đích thân trông họ gói kỹ. Ngoài ra chúng tôi bù cho chị một phiếu mua hàng một trăm tệ.",
   "A|券 倒是 无所谓， 我 在意 的 是 东西 能 不 能 完整 地 送 到。|quàn dàoshì wúsuǒwèi, wǒ zàiyì de shì dōngxi néng bu néng wánzhěng de sòng dào.|Phiếu thì sao cũng được, cái tôi để ý là món đồ có đến nơi nguyên vẹn không.",
   "B|我 明白。 寄 出 以后， 我 马上 把 单 号 发 给 您， 您 可以 随时 查询。|wǒ míngbai. jì chū yǐhòu, wǒ mǎshàng bǎ dān hào fā gěi nín, nín kěyǐ suíshí cháxún.|Tôi hiểu ạ. Gửi đi xong tôi báo mã vận đơn ngay, chị có thể tra bất cứ lúc nào.",
   "A|好， 那 就 麻烦 你 了。 如果 后天 没 到， 我 还 会 打 这个 电话。|hǎo, nà jiù máfan nǐ le. rúguǒ hòutiān méi dào, wǒ hái huì dǎ zhège diànhuà.|Được, vậy nhờ chị. Nếu ngày kia chưa đến, tôi sẽ gọi lại số này."
  ],
  "gram": [
   {
    "t": "毫无 + danh từ: hoàn toàn không có",
    "x": "里面 毫无 保护. Danh từ phía sau thường hai chữ: 毫无 办法, 毫无 兴趣."
   },
   {
    "t": "当场: ngay tại chỗ, ngay lúc đó",
    "x": "我 当场 拍 了 照片. Nhấn mạnh làm luôn khi việc vừa xảy ra."
   },
   {
    "t": "倒是: thì…, nhưng",
    "x": "券 倒是 无所谓. Nhượng bộ một ý trước để nhấn ý sau."
   }
  ],
  "ex": [
   {
    "k": "nghe",
    "q": "Vì sao Tiểu Văn khiếu nại?",
    "o": [
     "Đồ sứ bị vỡ khi nhận",
     "Hàng giao sai mẫu",
     "Giá bị tính sai"
    ],
    "e": [
     0
    ]
   },
   {
    "k": "nghe",
    "q": "Bên trong hộp có gì bảo vệ?",
    "o": [
     "Chỉ một lớp giấy mỏng",
     "Một lớp bông dày",
     "Một hộp gỗ"
    ],
    "e": [
     4
    ]
   },
   {
    "k": "nghe",
    "q": "Tiểu Văn quan tâm nhất điều gì?",
    "o": [
     "Hàng đến nơi nguyên vẹn",
     "Được giảm giá",
     "Được tặng thêm phiếu"
    ],
    "e": [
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
    "l": 8,
    "o": [
     "我们 的 仓库 在 南方。|wǒmen de cāngkù zài nánfāng.",
     "瓷器 是 中国 的 传统 艺术 品。|cíqì shì Zhōngguó de chuántǒng yìshù pǐn."
    ]
   },
   {
    "k": "dien",
    "l": 2,
    "w": "当场",
    "o": [
     "当初",
     "当代"
    ]
   },
   {
    "k": "dien",
    "l": 4,
    "w": "毫无",
    "o": [
     "未必",
     "从未"
    ]
   }
  ]
 },
 {
  "id": "h6hk-02",
  "t": "Phỏng vấn làm thêm",
  "hz": "兼职面试",
  "chu": "Công việc",
  "sit": "Đại Minh xin làm thêm ở một công ty tổ chức sự kiện. Chị quản lý hỏi chuyện.",
  "goal": "Giới thiệu kinh nghiệm, nói thật điểm yếu, hỏi rõ thời gian và thù lao.",
  "who": {
   "A": "Quản lý",
   "B": "Đại Minh"
  },
  "lines": [
   "A|大明， 看 了 你 的 简历， 你 好像 从未 做 过 这 一 行。|Dàmíng, kànle nǐ de jiǎnlì, nǐ hǎoxiàng cóngwèi zuòguo zhè yì xíng.|Đại Minh, chị xem hồ sơ rồi, hình như em chưa từng làm nghề này.",
   "B|是 的， 不过 我 在 学校 主办 过 两 次 晚会， 从 策划 到 布置 场地 都 参与 了。|shì de, búguò wǒ zài xuéxiào zhǔbànguo liǎng cì wǎnhuì, cóng cèhuà dào bùzhì chǎngdì dōu cānyù le.|Vâng, nhưng ở trường em từng tổ chức hai đêm hội, từ lên kế hoạch đến bố trí địa điểm em đều tham gia.",
   "A|遇到 过 什么 突发 情况 吗？|yùdàoguo shénme tūfā qíngkuàng ma?|Có gặp tình huống bất ngờ nào không?",
   "B|有 一 次， 演出 前 一 个 钟头， 主持 人 的 话筒 坏 了， 备用 的 也 没有 声音。|yǒu yí cì, yǎnchū qián yí ge zhōngtóu, zhǔchí rén de huàtǒng huài le, bèiyòng de yě méiyǒu shēngyīn.|Có lần trước giờ diễn một tiếng, micro của người dẫn bị hỏng, cái dự phòng cũng không ra tiếng.",
   "A|那 你们 是 怎么 解决 的？|nà nǐmen shì zěnme jiějué de?|Thế các em giải quyết thế nào?",
   "B|我 赶忙 跑 到 隔壁 的 学校 去 借， 总算 在 开始 前 五 分钟 赶 了 回来。|wǒ gǎnmáng pǎo dào gébì de xuéxiào qù jiè, zǒngsuàn zài kāishǐ qián wǔ fēnzhōng gǎnle huílai.|Em vội chạy sang trường bên cạnh mượn, cuối cùng cũng về kịp năm phút trước giờ bắt đầu.",
   "A|反应 很 快 嘛。 那 你 觉得 自己 有 什么 弱点？|fǎnyìng hěn kuài ma. nà nǐ juéde zìjǐ yǒu shénme ruòdiǎn?|Phản ứng nhanh đấy chứ. Vậy em thấy mình có điểm yếu gì?",
   "B|说 实话， 我 做 事 有时候 太 急， 容易 忽略 细节， 所以 现在 每 件 事 都 写 在 清 单 上。|shuō shíhuà, wǒ zuò shì yǒushíhou tài jí, róngyì hūlüè xìjié, suǒyǐ xiànzài měi jiàn shì dōu xiě zài qīng dān shang.|Nói thật, em làm việc đôi khi quá vội, dễ bỏ qua chi tiết, nên giờ việc gì em cũng ghi vào danh sách.",
   "A|很 好， 我们 看重 的 就是 踏实。 周末 经常 要 值班， 能 接受 吗？|hěn hǎo, wǒmen kànzhòng de jiùshì tāshi. zhōumò jīngcháng yào zhíbān, néng jiēshòu ma?|Tốt, cái chúng tôi coi trọng chính là sự chắc chắn. Cuối tuần thường phải trực, em chấp nhận được không?",
   "B|没 问题， 只要 不 影响 期末 考试 就 行。 请问 薪水 怎么 计算？|méi wèntí, zhǐyào bù yǐngxiǎng qīmò kǎoshì jiù xíng. qǐngwèn xīnshuǐ zěnme jìsuàn?|Không vấn đề ạ, miễn là không ảnh hưởng thi cuối kỳ. Cho em hỏi lương tính thế nào ạ?",
   "A|按 小时 计算， 月 底 统一 发放， 表现 优异 的 还有 奖金。|àn xiǎoshí jìsuàn, yuè dǐ tǒngyī fāfàng, biǎoxiàn yōuyì de háiyǒu jiǎngjīn.|Tính theo giờ, cuối tháng phát chung, ai thể hiện xuất sắc còn có thưởng.",
   "B|明白 了。 如果 被 录用， 我 大概 什么 时候 能 得到 答复？|míngbai le. rúguǒ bèi lùyòng, wǒ dàgài shénme shíhou néng dédào dáfù?|Em hiểu rồi. Nếu được nhận thì khoảng khi nào em có câu trả lời ạ?",
   "A|最 迟 下 周 三。 不过 说 真的， 我 对 你 印象 不错。|zuì chí xià zhōu sān. búguò shuō zhēnde, wǒ duì nǐ yìnxiàng búcuò.|Chậm nhất thứ tư tuần sau. Nhưng nói thật, chị có ấn tượng tốt về em."
  ],
  "gram": [
   {
    "t": "从未: chưa từng",
    "x": "你 好像 从未 做 过 这 一 行. Trang trọng hơn 从来 没, không đi với 没."
   },
   {
    "t": "总算: cuối cùng cũng",
    "x": "总算 在 开始 前 五 分钟 赶 了 回来. Sau nhiều vất vả mới đạt được."
   },
   {
    "t": "看重: coi trọng",
    "x": "我们 看重 的 就是 踏实. Mẫu ……的 就是…… nhấn mạnh đúng điều đó."
   }
  ],
  "ex": [
   {
    "k": "nghe",
    "q": "Đại Minh đã làm gì khi micro hỏng?",
    "o": [
     "Sang trường bên cạnh mượn",
     "Hoãn buổi diễn",
     "Tự sửa micro"
    ],
    "e": [
     5
    ]
   },
   {
    "k": "nghe",
    "q": "Điểm yếu của Đại Minh là gì?",
    "o": [
     "Hay vội, bỏ sót chi tiết",
     "Ngại nói trước đám đông",
     "Hay đi muộn"
    ],
    "e": [
     7
    ]
   },
   {
    "k": "nghe",
    "q": "Lương được tính thế nào?",
    "o": [
     "Theo giờ, phát cuối tháng",
     "Theo ngày, phát hằng ngày",
     "Theo từng sự kiện"
    ],
    "e": [
     10
    ]
   },
   {
    "k": "xep",
    "from": 2,
    "n": 4
   },
   {
    "k": "dap",
    "l": 11,
    "o": [
     "我 每天 七 点 起床。|wǒ měitiān qī diǎn qǐchuáng.",
     "我们 公司 一共 有 五 层 楼。|wǒmen gōngsī yígòng yǒu wǔ céng lóu."
    ]
   },
   {
    "k": "dien",
    "l": 5,
    "w": "总算",
    "o": [
     "难免",
     "未必"
    ]
   },
   {
    "k": "dien",
    "l": 7,
    "w": "忽略",
    "o": [
     "搭配",
     "回顾"
    ]
   }
  ]
 },
 {
  "id": "h6hk-03",
  "t": "Cổ và vai của dân văn phòng",
  "hz": "颈椎的警告",
  "chu": "Sức khỏe",
  "sit": "Tiểu Văn bị đau cổ, tay tê, đến gặp bác sĩ.",
  "goal": "Tả triệu chứng kéo dài, hiểu lời khuyên, hỏi cách tập và khi nào cần khám lại.",
  "who": {
   "A": "Bác sĩ",
   "B": "Tiểu Văn"
  },
  "lines": [
   "A|哪里 不适？ 多 久 了？|nǎlǐ búshì? duō jiǔ le?|Khó chịu ở đâu? Bao lâu rồi?",
   "B|脖子 和 肩膀 疼 了 半 个 月 了， 这 两 天 连 手臂 也 没有 力气。|bózi hé jiānbǎng téngle bàn ge yuè le, zhè liǎng tiān lián shǒubì yě méiyǒu lìqi.|Cổ và vai đau nửa tháng rồi ạ, hai hôm nay đến cánh tay cũng không có sức.",
   "A|平时 做 什么 工作？ 每天 对 着 电脑 多 长 时间？|píngshí zuò shénme gōngzuò? měitiān duìzhe diànnǎo duō cháng shíjiān?|Bình thường làm việc gì? Mỗi ngày ngồi máy tính bao lâu?",
   "B|我 做 编辑， 一 天 至少 十 个 钟头， 近来 赶 稿子， 几乎 没 离开 过 椅子。|wǒ zuò biānjí, yì tiān zhìshǎo shí ge zhōngtóu, jìnlái gǎn gǎozi, jīhū méi líkāiguo yǐzi.|Em làm biên tập, một ngày ít nhất mười tiếng, dạo này chạy bản thảo, gần như không rời ghế.",
   "A|从 检查 结果 看， 你 的 颈椎 出 了 问题， 已经 影响 到 神经 了。|cóng jiǎnchá jiéguǒ kàn, nǐ de jǐngzhuī chūle wèntí, yǐjīng yǐngxiǎng dào shénjīng le.|Nhìn kết quả kiểm tra, đốt sống cổ của em có vấn đề, đã ảnh hưởng đến dây thần kinh rồi.",
   "B|这么 严重？ 我 还 以为 按摩 几 次 就 能 好。|zhème yánzhòng? wǒ hái yǐwéi ànmó jǐ cì jiù néng hǎo.|Nặng thế ạ? Em cứ tưởng xoa bóp vài lần là khỏi.",
   "A|按摩 只能 暂时 缓解 疲劳， 姿势 不 改， 过后 还 会 疼。|ànmó zhǐnéng zànshí huǎnjiě píláo, zīshì bù gǎi, guòhòu hái huì téng.|Xoa bóp chỉ đỡ mỏi tạm thời, không sửa tư thế thì sau đó vẫn đau.",
   "B|那 我 该 怎么办？ 需要 住院 吗？|nà wǒ gāi zěnmebàn? xūyào zhùyuàn ma?|Vậy em phải làm sao? Có cần nằm viện không ạ?",
   "A|目前 还 不至于。 屏幕 要 跟 眼睛 一样 高， 每 四 十 分钟 起来 活动 一 次， 枕头 也 别 太 高。|mùqián hái búzhìyú. píngmù yào gēn yǎnjing yíyàng gāo, měi sìshí fēnzhōng qǐlai huódòng yí cì, zhěntou yě bié tài gāo.|Hiện giờ thì chưa đến mức đó. Màn hình phải ngang tầm mắt, cứ bốn mươi phút đứng dậy vận động một lần, gối cũng đừng cao quá.",
   "B|除了 这些， 还 要 服用 什么 药 吗？|chúle zhèxiē, hái yào fúyòng shénme yào ma?|Ngoài những việc này còn phải uống thuốc gì không ạ?",
   "A|我 给 你 开 三 天 的 药， 疼 得 厉害 再 吃。 更 重要 的 是 坚持 游泳， 每 周 两 次。|wǒ gěi nǐ kāi sān tiān de yào, téng de lìhai zài chī. gèng zhòngyào de shì jiānchí yóuyǒng, měi zhōu liǎng cì.|Tôi kê thuốc ba ngày, đau nhiều hãy uống. Quan trọng hơn là kiên trì bơi, mỗi tuần hai lần.",
   "B|好。 如果 一 个 月 以后 依旧 没有 改善 呢？|hǎo. rúguǒ yí ge yuè yǐhòu yījiù méiyǒu gǎishàn ne?|Vâng. Nếu một tháng sau vẫn không đỡ thì sao ạ?",
   "A|那 就 要 做 进一步 的 检查 了。 身体 已经 发出 警告， 你 可 别 再 拖延 了。|nà jiù yào zuò jìnyíbù de jiǎnchá le. shēntǐ yǐjīng fāchū jǐnggào, nǐ kě bié zài tuōyán le.|Vậy thì phải kiểm tra thêm. Cơ thể đã phát cảnh báo rồi, em đừng lần lữa nữa đấy."
  ],
  "gram": [
   {
    "t": "不至于: chưa đến mức",
    "x": "目前 还 不至于. Đứng một mình được, hiểu là chưa đến mức phải nằm viện."
   },
   {
    "t": "依旧: vẫn như cũ",
    "x": "一 个 月 以后 依旧 没有 改善. Giống 仍然, giọng viết hơn."
   },
   {
    "t": "过后: sau đó",
    "x": "姿势 不 改， 过后 还 会 疼. Đứng một mình, chỉ thời gian sau một việc."
   }
  ],
  "ex": [
   {
    "k": "nghe",
    "q": "Tiểu Văn làm nghề gì?",
    "o": [
     "Biên tập",
     "Kế toán",
     "Bơi lội"
    ],
    "e": [
     3
    ]
   },
   {
    "k": "nghe",
    "q": "Bác sĩ nói gì về xoa bóp?",
    "o": [
     "Chỉ đỡ tạm thời",
     "Chữa khỏi hẳn",
     "Rất nguy hiểm"
    ],
    "e": [
     6
    ]
   },
   {
    "k": "nghe",
    "q": "Bao lâu nên đứng dậy vận động một lần?",
    "o": [
     "Bốn mươi phút",
     "Bốn tiếng",
     "Mười phút"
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
    "l": 0,
    "o": [
     "我 住 在 医院 附近。|wǒ zhù zài yīyuàn fùjìn.",
     "今天 医院 的 人 真 多。|jīntiān yīyuàn de rén zhēn duō."
    ]
   },
   {
    "k": "dien",
    "l": 8,
    "w": "不至于",
    "o": [
     "不禁",
     "不料"
    ]
   },
   {
    "k": "dien",
    "l": 11,
    "w": "依旧",
    "o": [
     "恰好",
     "干脆"
    ]
   }
  ]
 },
 {
  "id": "h6hk-04",
  "t": "Tường màu gì",
  "hz": "装修新家",
  "chu": "Nhà ở",
  "sit": "Vợ chồng Tiểu Văn và Đại Minh bàn việc sửa nhà mới, mỗi người một ý.",
  "goal": "Nêu ý khác nhau, tính toán chi phí, nhượng bộ và đi đến thống nhất.",
  "who": {
   "A": "Đại Minh",
   "B": "Tiểu Văn"
  },
  "lines": [
   "A|设计 方案 发 来 了， 你 先 看 看 客厅。|shèjì fāng'àn fā lái le, nǐ xiān kàn kan kètīng.|Phương án thiết kế gửi đến rồi, em xem phòng khách trước đi.",
   "B|造型 挺 新颖， 不过 这 面 黑色 的 墙， 会 不 会 显得 太 沉重？|zàoxíng tǐng xīnyǐng, búguò zhè miàn hēisè de qiáng, huì bu huì xiǎnde tài chénzhòng?|Tạo hình khá mới lạ, nhưng bức tường màu đen này có làm nhà nặng nề quá không?",
   "A|我 倒 觉得 很 时尚。 你 看， 搭配 棕色 的 家具， 多 有 气质！|wǒ dào juéde hěn shíshàng. nǐ kàn, dāpèi zōngsè de jiājù, duō yǒu qìzhì!|Anh lại thấy rất thời thượng. Em xem, phối với đồ gỗ màu nâu, khí chất biết mấy!",
   "B|咱们 家 窗户 朝 北， 光线 本来 就 弱， 还是 明亮 一点儿 的 颜色 好。|zánmen jiā chuānghu cháo běi, guāngxiàn běnlái jiù ruò, háishi míngliàng yìdiǎnr de yánsè hǎo.|Cửa sổ nhà mình hướng bắc, ánh sáng vốn yếu, vẫn nên chọn màu sáng hơn.",
   "A|有 道理。 那 墙 就 用 白色， 把 棕色 留 给 家具， 怎么样？|yǒu dàolǐ. nà qiáng jiù yòng báisè, bǎ zōngsè liú gěi jiājù, zěnmeyàng?|Có lý. Vậy tường dùng màu trắng, màu nâu để dành cho đồ gỗ, được không?",
   "B|可以。 对 了， 浴室 的 开关 和 插座 太 少 了， 热水器 一 占， 别的 就 没 地方 用 了。|kěyǐ. duì le, yùshì de kāiguān hé chāzuò tài shǎo le, rèshuǐqì yí zhàn, biéde jiù méi dìfang yòng le.|Được. À, phòng tắm ít công tắc và ổ cắm quá, bình nóng lạnh chiếm một cái là không còn chỗ cho thứ khác.",
   "A|我 记 下来。 你 再 看 看 总 的 价格， 比 原先 的 计划 多 了 两 万。|wǒ jì xiàlái. nǐ zài kàn kan zǒng de jiàgé, bǐ yuánxiān de jìhuà duōle liǎng wàn.|Anh ghi lại. Em xem tổng giá nữa này, vượt kế hoạch ban đầu hai vạn.",
   "B|这么 昂贵！ 那个 透明 的 玻璃 柜子 是 多余 的， 咱们 又 没有 什么 可 摆 的， 算了 吧。|zhème ángguì! nàge tòumíng de bōli guìzi shì duōyú de, zánmen yòu méiyǒu shénme kě bǎi de, suànle ba.|Đắt thế! Cái tủ kính trong suốt kia là thừa, nhà mình có gì để bày đâu, thôi bỏ đi.",
   "A|柜子 可以 不要， 但是 热水器 不 能 省， 质量 差 的 过 两 年 就 坏。|guìzi kěyǐ búyào, dànshì rèshuǐqì bù néng shěng, zhìliàng chà de guò liǎng nián jiù huài.|Tủ có thể bỏ, nhưng bình nóng lạnh thì không tiết kiệm được, loại kém hai năm là hỏng.",
   "B|同意。 与其 买 一 堆 便宜 货， 不如 把 钱 花 在 每天 用 的 东西 上。|tóngyì. yǔqí mǎi yì duī piányi huò, bùrú bǎ qián huā zài měitiān yòng de dōngxi shang.|Đồng ý. Thà bỏ tiền vào thứ dùng hằng ngày còn hơn mua một đống đồ rẻ.",
   "A|那 我 让 他 修改 一下， 争取 中旬 开 工。|nà wǒ ràng tā xiūgǎi yíxià, zhēngqǔ zhōngxún kāi gōng.|Vậy anh bảo nhà thiết kế sửa lại, cố khởi công giữa tháng.",
   "B|记得 提前 跟 隔壁 的 邻居 说 一 声， 免 得 人家 嫌 吵。|jìde tíqián gēn gébì de línjū shuō yì shēng, miǎn de rénjia xián chǎo.|Nhớ báo trước với hàng xóm bên cạnh một tiếng, kẻo người ta chê ồn."
  ],
  "gram": [
   {
    "t": "与其 A，不如 B: thà B còn hơn A",
    "x": "与其 买 一 堆 便宜 货， 不如 把 钱 花 在 每天 用 的 东西 上. Ý được chọn đứng sau 不如."
   },
   {
    "t": "显得: trông có vẻ",
    "x": "会 不 会 显得 太 沉重. Sau 显得 là tính từ, thường có 很, 太."
   },
   {
    "t": "算了: thôi bỏ đi",
    "x": "柜子 是 多余 的， 算了 吧. Dùng khi quyết định không làm nữa."
   }
  ],
  "ex": [
   {
    "k": "nghe",
    "q": "Vì sao Tiểu Văn không thích tường đen?",
    "o": [
     "Nhà vốn thiếu sáng",
     "Màu đen đắt hơn",
     "Sợ hàng xóm chê"
    ],
    "e": [
     3
    ]
   },
   {
    "k": "nghe",
    "q": "Họ quyết định bỏ thứ gì?",
    "o": [
     "Tủ kính",
     "Bình nóng lạnh",
     "Đồ gỗ màu nâu"
    ],
    "e": [
     7,
     8
    ]
   },
   {
    "k": "nghe",
    "q": "Trước khi khởi công cần làm gì?",
    "o": [
     "Báo hàng xóm",
     "Mua đồ gỗ",
     "Vay thêm tiền"
    ],
    "e": [
     11
    ]
   },
   {
    "k": "xep",
    "from": 0,
    "n": 4
   },
   {
    "k": "dap",
    "l": 6,
    "o": [
     "我 昨天 去 看 了 一 场 电影。|wǒ zuótiān qù kànle yì chǎng diànyǐng.",
     "我 家 的 客厅 很 大。|wǒ jiā de kètīng hěn dà."
    ]
   },
   {
    "k": "dien",
    "l": 9,
    "w": "与其",
    "o": [
     "即便",
     "凡是"
    ]
   },
   {
    "k": "dien",
    "l": 1,
    "w": "显得",
    "o": [
     "限于",
     "属于"
    ]
   }
  ]
 },
 {
  "id": "h6hk-05",
  "t": "Học việc ở xưởng sửa đồ sứ",
  "hz": "学修瓷器",
  "chu": "Nghề thủ công",
  "sit": "Đại Minh xin học nghề phục chế đồ sứ với sư phụ Vương.",
  "goal": "Nói lý do học nghề, hiểu yêu cầu khắt khe, hỏi cách làm từng bước.",
  "who": {
   "A": "Sư phụ Vương",
   "B": "Đại Minh"
  },
  "lines": [
   "A|你 大学 学 的 是 计算机， 为何 要 来 跟 我 学 修 瓷器？|nǐ dàxué xué de shì jìsuànjī, wèihé yào lái gēn wǒ xué xiū cíqì?|Đại học cậu học máy tính, vì sao lại đến học sửa đồ sứ với tôi?",
   "B|去年 我 在 博物馆 看到 一 只 古代 的 碗， 碎 成 三 十 多 块， 竟然 修 得 几乎 看 不 出 痕迹。|qùnián wǒ zài bówùguǎn kàndào yì zhī gǔdài de wǎn, suì chéng sānshí duō kuài, jìngrán xiū de jīhū kàn bu chū hénjì.|Năm ngoái cháu thấy trong bảo tàng một cái bát cổ, vỡ thành hơn ba mươi mảnh mà sửa gần như không thấy vết.",
   "A|光 有 好奇 心 可 不够。 这 一 行 枯燥 得 很， 头 一 年 只能 清洗 碎 片。|guāng yǒu hàoqí xīn kě búgòu. zhè yì xíng kūzào de hěn, tóu yì nián zhǐnéng qīngxǐ suì piàn.|Chỉ có tò mò thì không đủ. Nghề này khô khan lắm, năm đầu chỉ được rửa mảnh vỡ thôi.",
   "B|一 年 都 不 能 碰 胶水 吗？|yì nián dōu bù néng pèng jiāoshuǐ ma?|Cả năm không được đụng vào keo ạ?",
   "A|不 能。 你 连 泥 土 和 材料 都 分 不 清， 粘 上去 容易， 再 取 下来 就 难 了。|bù néng. nǐ lián ní tǔ hé cáiliào dōu fēn bù qīng, zhān shàngqù róngyì, zài qǔ xiàlái jiù nán le.|Không được. Cậu còn chưa phân biệt được đất với vật liệu, dán vào thì dễ, gỡ ra lại khó.",
   "B|师父， 您 当初 也 是 这样 过来 的？|shīfu, nín dāngchū yě shì zhèyàng guòlái de?|Sư phụ, hồi trước thầy cũng trải qua thế ạ?",
   "A|我 还 不如 你 呢。 有 一 回 我 急 于 求 成， 把 两 块 拼 反 了， 被 我 师父 骂 了 整整 一 下午。|wǒ hái bùrú nǐ ne. yǒu yì huí wǒ jí yú qiú chéng, bǎ liǎng kuài pīn fǎn le, bèi wǒ shīfu màle zhěngzhěng yí xiàwǔ.|Tôi còn không bằng cậu ấy chứ. Có lần tôi nôn nóng muốn xong, ghép ngược hai mảnh, bị sư phụ mắng cả buổi chiều.",
   "B|后来 呢？|hòulái ne?|Rồi sao ạ?",
   "A|他 让 我 用 热 水 一点儿 一点儿 泡 开， 花 了 十 天。 从 那 以后， 我 再 也 不 敢 马虎。|tā ràng wǒ yòng rè shuǐ yìdiǎnr yìdiǎnr pào kāi, huāle shí tiān. cóng nà yǐhòu, wǒ zài yě bù gǎn mǎhu.|Ông bắt tôi dùng nước nóng ngâm rời ra từng chút, mất mười ngày. Từ đó tôi không dám qua loa nữa.",
   "B|听 您 这么 一 说， 我 更 想 学 了。 我 不 怕 慢， 就 怕 没有 人 肯 教。|tīng nín zhème yì shuō, wǒ gèng xiǎng xué le. wǒ bú pà màn, jiù pà méiyǒu rén kěn jiāo.|Nghe thầy nói vậy cháu càng muốn học. Cháu không sợ chậm, chỉ sợ không có ai chịu dạy.",
   "A|嘴 上 说 说 容易。 这样 吧， 你 先 来 试 三 个 月， 每天 只 擦 这些 碎 片。|zuǐ shang shuō shuo róngyì. zhèyàng ba, nǐ xiān lái shì sān ge yuè, měitiān zhǐ cā zhèxiē suì piàn.|Nói miệng thì dễ. Thế này đi, cậu đến thử ba tháng, mỗi ngày chỉ lau những mảnh này.",
   "B|太 好 了！ 我 明天 清晨 六 点 就 到。|tài hǎo le! wǒ míngtiān qīngchén liù diǎn jiù dào.|Tốt quá! Sáng mai sáu giờ cháu đến ngay.",
   "A|不用 那么 早， 瓷器 等 了 一 千 年， 不 差 这 两 个 钟头。|búyòng nàme zǎo, cíqì děngle yì qiān nián, bú chà zhè liǎng ge zhōngtóu.|Không cần sớm thế, đồ sứ đợi một nghìn năm rồi, không thiếu hai tiếng này đâu."
  ],
  "gram": [
   {
    "t": "光 + động từ: chỉ",
    "x": "光 有 好奇 心 可 不够. 光 ở đây là chỉ, không phải ánh sáng."
   },
   {
    "t": "再 也 不: không bao giờ… nữa",
    "x": "我 再 也 不 敢 马虎. Từ thời điểm đó về sau không lặp lại."
   },
   {
    "t": "听 您 这么 一 说: nghe thầy nói vậy",
    "x": "听 您 这么 一 说， 我 更 想 学 了. 一 đứng trước động từ, chỉ việc vừa xảy ra dẫn đến kết quả."
   }
  ],
  "ex": [
   {
    "k": "nghe",
    "q": "Vì sao Đại Minh muốn học nghề?",
    "o": [
     "Thấy một chiếc bát được sửa rất khéo",
     "Muốn kiếm nhiều tiền",
     "Bố mẹ bắt học"
    ],
    "e": [
     1
    ]
   },
   {
    "k": "nghe",
    "q": "Năm đầu người học được làm gì?",
    "o": [
     "Rửa mảnh vỡ",
     "Dán mảnh vỡ",
     "Vẽ hoa văn"
    ],
    "e": [
     2
    ]
   },
   {
    "k": "nghe",
    "q": "Sư phụ từng mắc lỗi gì?",
    "o": [
     "Ghép ngược hai mảnh",
     "Làm mất mảnh vỡ",
     "Đến muộn"
    ],
    "e": [
     6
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
     "胶水 是 白色 的。|jiāoshuǐ shì báisè de.",
     "超市 里 有 很 多 种 胶水。|chāoshì li yǒu hěn duō zhǒng jiāoshuǐ."
    ]
   },
   {
    "k": "dien",
    "l": 8,
    "w": "马虎",
    "o": [
     "谦虚",
     "单纯"
    ]
   },
   {
    "k": "dien",
    "l": 9,
    "w": "肯",
    "o": [
     "则",
     "曾"
    ]
   }
  ]
 },
 {
  "id": "h6hk-06",
  "t": "Bão tới, phòng đã đặt",
  "hz": "台风来了",
  "chu": "Du lịch",
  "sit": "Tiểu Văn đặt homestay trên đảo, bão sắp vào nên gọi cho chủ nhà hỏi cách xử lý.",
  "goal": "Hỏi thông tin thời tiết, đề nghị hoãn, hỏi quy định hoàn tiền, cảm ơn.",
  "who": {
   "A": "Tiểu Văn",
   "B": "Chủ nhà trọ"
  },
  "lines": [
   "A|您 好， 我 订 了 您 家 民宿 周 五 的 房间。 新闻 说 台风 要 来， 还 能 上 岛 吗？|nín hǎo, wǒ dìngle nín jiā mínsù zhōu wǔ de fángjiān. xīnwén shuō táifēng yào lái, hái néng shàng dǎo ma?|Chào chị, tôi đặt phòng thứ sáu ở homestay nhà chị. Tin tức nói bão sắp vào, còn ra đảo được không ạ?",
   "B|我 正 要 联系 您 呢。 码头 刚 发 了 公告， 从 周 四 中午 起， 所有 船只 停止 出 海。|wǒ zhèng yào liánxì nín ne. mǎtóu gāng fāle gōnggào, cóng zhōu sì zhōngwǔ qǐ, suǒyǒu chuánzhī tíngzhǐ chū hǎi.|Tôi đang định liên lạc với chị đây. Bến tàu vừa ra thông báo, từ trưa thứ năm mọi tàu thuyền ngừng ra khơi.",
   "A|那 大概 什么 时候 恢复？|nà dàgài shénme shíhou huīfù?|Vậy khoảng khi nào chạy lại ạ?",
   "B|说 不 准， 最 快 也 要 等到 周 日。 去年 那 场 台风， 岛 上 连续 停 了 三 天 电。|shuō bu zhǔn, zuì kuài yě yào děngdào zhōu rì. qùnián nà chǎng táifēng, dǎo shang liánxù tíngle sān tiān diàn.|Khó nói lắm, nhanh nhất cũng phải đợi đến chủ nhật. Trận bão năm ngoái, trên đảo mất điện liền ba ngày.",
   "A|听 起来 挺 吓 人 的。 那 我 的 预定 可以 延期 吗？|tīng qǐlai tǐng xià rén de. nà wǒ de yùdìng kěyǐ yánqī ma?|Nghe sợ thật. Vậy đặt phòng của tôi có hoãn được không?",
   "B|当然 可以。 这 属于 特殊 情况， 您 可以 改 到 年底 以前 的 任何 一 天， 不 另外 收费。|dāngrán kěyǐ. zhè shǔyú tèshū qíngkuàng, nín kěyǐ gǎi dào niándǐ yǐqián de rènhé yì tiān, bú lìngwài shōufèi.|Tất nhiên được. Đây thuộc trường hợp đặc biệt, chị có thể đổi sang bất cứ ngày nào trước cuối năm, không thu thêm phí.",
   "A|要是 年底 以前 我 都 没有 时间 呢？|yàoshi niándǐ yǐqián wǒ dōu méiyǒu shíjiān ne?|Nếu trước cuối năm tôi đều không có thời gian thì sao?",
   "B|那 就 全部 退还， 平台 大约 三 个 工作日 到 账。|nà jiù quánbù tuìhuán, píngtái dàyuē sān ge gōngzuòrì dào zhàng.|Vậy thì hoàn lại toàn bộ, nền tảng khoảng ba ngày làm việc tiền về.",
   "A|您 真 大方。 说 实话， 我 本来 以为 要 争论 半天 呢。|nín zhēn dàfang. shuō shíhuà, wǒ běnlái yǐwéi yào zhēnglùn bàntiān ne.|Chị thoải mái thật. Nói thật, tôi cứ tưởng phải tranh cãi cả buổi cơ.",
   "B|安全 第 一 嘛。 以往 有 客人 不 听 劝， 冒 着 风雨 过来， 结果 困 在 码头 一 整 夜。|ānquán dì yī ma. yǐwǎng yǒu kèrén bù tīng quàn, màozhe fēngyǔ guòlái, jiéguǒ kùn zài mǎtóu yì zhěng yè.|An toàn là trên hết mà. Trước đây có khách không nghe khuyên, bất chấp mưa gió đi ra, kết quả kẹt ở bến tàu cả đêm.",
   "A|那 我 改 到 下 个 月 中旬 吧。 你们 自己 也 要 当 心。|nà wǒ gǎi dào xià ge yuè zhōngxún ba. nǐmen zìjǐ yě yào dāng xīn.|Vậy tôi đổi sang giữa tháng sau. Anh chị cũng phải cẩn thận nhé.",
   "B|放心， 窗户 都 固定 好 了， 水 和 粮食 也 储存 够 了。|fàngxīn, chuānghu dōu gùdìng hǎo le, shuǐ hé liángshi yě chǔcún gòu le.|Yên tâm, cửa sổ đều gia cố rồi, nước và lương thực cũng trữ đủ rồi.",
   "A|好， 下 个 月 见， 希望 到 时候 天气 晴朗。|hǎo, xià ge yuè jiàn, xīwàng dào shíhou tiānqì qínglǎng.|Vâng, hẹn tháng sau, mong lúc đó trời quang đãng."
  ],
  "gram": [
   {
    "t": "从……起: kể từ",
    "x": "从 周 四 中午 起， 所有 船只 停止 出 海. Chỉ mốc bắt đầu, hay gặp trong thông báo."
   },
   {
    "t": "说 不 准: khó nói chắc",
    "x": "说 不 准， 最 快 也 要 等到 周 日. Dùng khi không chắc về kết quả."
   },
   {
    "t": "冒 着: bất chấp, đội",
    "x": "冒 着 风雨 过来. Sau 冒 着 là điều nguy hiểm hoặc khó chịu."
   }
  ],
  "ex": [
   {
    "k": "nghe",
    "q": "Từ khi nào tàu ngừng ra khơi?",
    "o": [
     "Trưa thứ năm",
     "Sáng thứ sáu",
     "Chủ nhật"
    ],
    "e": [
     1
    ]
   },
   {
    "k": "nghe",
    "q": "Tiểu Văn đổi lịch sang khi nào?",
    "o": [
     "Giữa tháng sau",
     "Cuối năm",
     "Chủ nhật này"
    ],
    "e": [
     10
    ]
   },
   {
    "k": "nghe",
    "q": "Chủ nhà đã chuẩn bị gì?",
    "o": [
     "Trữ nước và lương thực",
     "Mua thêm thuyền",
     "Chuyển vào đất liền"
    ],
    "e": [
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
    "l": 4,
    "o": [
     "我们 的 岛 上 有 很 多 树。|wǒmen de dǎo shang yǒu hěn duō shù.",
     "我 去年 去 过 一 次 海 边。|wǒ qùnián qùguo yí cì hǎi biān."
    ]
   },
   {
    "k": "dien",
    "l": 9,
    "w": "以往",
    "o": [
     "未来",
     "目前"
    ]
   },
   {
    "k": "dien",
    "l": 11,
    "w": "储存",
    "o": [
     "撤回",
     "点击"
    ]
   }
  ]
 },
 {
  "id": "h6hk-07",
  "t": "Chiếc camera trước cửa",
  "hz": "门口的摄像头",
  "chu": "Hàng xóm",
  "sit": "Nhà bên cạnh lắp camera chĩa thẳng vào cửa nhà Đại Minh. Đại Minh sang nói chuyện.",
  "goal": "Nói điều khó chịu mà vẫn giữ hòa khí, nêu quy định, cùng tìm cách ổn cho cả hai.",
  "who": {
   "A": "Đại Minh",
   "B": "Hàng xóm"
  },
  "lines": [
   "A|王 阿姨， 打扰 了， 有 件 事 想 跟 您 商量。|Wáng āyí, dǎrǎo le, yǒu jiàn shì xiǎng gēn nín shāngliang.|Cô Vương ơi, làm phiền cô, cháu có việc muốn bàn với cô.",
   "B|进来 坐， 别 客气。 什么 事 啊？|jìnlai zuò, bié kèqi. shénme shì a?|Vào ngồi đi, đừng khách sáo. Việc gì thế?",
   "A|您 门口 新 装 的 摄像头， 正好 对 着 我 家 大 门， 我们 进 进 出 出 都 被 录 下来 了。|nín ménkǒu xīn zhuāng de shèxiàngtóu, zhènghǎo duìzhe wǒ jiā dà mén, wǒmen jìn jìn chū chū dōu bèi lù xiàlái le.|Camera cô mới lắp ở cửa chĩa đúng vào cửa nhà cháu, nhà cháu ra ra vào vào đều bị quay lại hết.",
   "B|哎呀， 我 装 它 是 为了 防 小偷儿， 上 个 月 楼下 刚 丢 了 一 辆 摩托车。|āiyā, wǒ zhuāng tā shì wèile fáng xiǎotōur, shàng ge yuè lóuxià gāng diūle yí liàng mótuōchē.|Ôi, cô lắp là để phòng trộm, tháng trước dưới lầu vừa mất một chiếc xe máy.",
   "A|您 的 担忧 我 完全 理解。 不过， 这 毕竟 涉及 我们 的 隐私， 我 爱人 心里 一直 不安。|nín de dānyōu wǒ wánquán lǐjiě. búguò, zhè bìjìng shèjí wǒmen de yǐnsī, wǒ àiren xīnlǐ yìzhí bù'ān.|Lo lắng của cô cháu hoàn toàn hiểu. Nhưng dù sao việc này cũng động đến đời tư nhà cháu, vợ cháu trong lòng cứ bất an.",
   "B|我 一 个 老太太， 哪儿 会 去 看 你们 家 的 事 呢！|wǒ yí ge lǎotàitai, nǎr huì qù kàn nǐmen jiā de shì ne!|Cô là bà già rồi, ai lại đi xem chuyện nhà các cháu!",
   "A|我 当然 信任 您。 可是 万一 录像 传 到 网上， 谁 也 说 不 清楚。|wǒ dāngrán xìnrèn nín. kěshì wànyī lùxiàng chuán dào wǎngshang, shéi yě shuō bu qīngchu.|Tất nhiên cháu tin cô. Nhưng lỡ đoạn quay bị đưa lên mạng thì chẳng ai nói rõ được.",
   "B|这 倒 也 是。 那 你 说 怎么办？ 拆 了 我 又 不 放心。|zhè dào yě shì. nà nǐ shuō zěnmebàn? chāile wǒ yòu bú fàngxīn.|Cũng phải. Vậy cháu bảo làm thế nào? Tháo đi thì cô lại không yên tâm.",
   "A|不必 拆， 把 它 往 左 转 一点儿， 只 拍 您 家 门口 和 楼道 就 行。|búbì chāi, bǎ tā wǎng zuǒ zhuǎn yìdiǎnr, zhǐ pāi nín jiā ménkǒu hé lóudào jiù xíng.|Không cần tháo, xoay nó sang trái một chút, chỉ quay cửa nhà cô và hành lang là được.",
   "B|这个 主意 好。 可 我 不 会 弄， 当初 是 厂家 派 人 来 装 的。|zhège zhǔyi hǎo. kě wǒ bú huì nòng, dāngchū shì chǎngjiā pài rén lái zhuāng de.|Ý này hay đấy. Nhưng cô không biết làm, hồi đó là hãng cử người đến lắp.",
   "A|我 来 调， 五 分钟 的 事。 顺便 帮 您 把 密码 也 换 了， 免 得 被 别人 远程 看到。|wǒ lái tiáo, wǔ fēnzhōng de shì. shùnbiàn bāng nín bǎ mìmǎ yě huàn le, miǎn de bèi biéren yuǎnchéng kàndào.|Để cháu chỉnh, năm phút thôi. Tiện thể cháu đổi mật khẩu cho cô luôn, kẻo người khác xem được từ xa.",
   "B|你 这 孩子 真 周到。 早 知道 你 在意， 我 一 开始 就 该 问 问 你。|nǐ zhè háizi zhēn zhōudào. zǎo zhīdào nǐ zàiyì, wǒ yì kāishǐ jiù gāi wèn wen nǐ.|Thằng bé này chu đáo thật. Biết sớm là cháu để ý thì ngay từ đầu cô đã hỏi cháu.",
   "A|没 事， 邻居 之间， 说 开 了 就 好。|méi shì, línjū zhījiān, shuō kāile jiù hǎo.|Không sao ạ, hàng xóm với nhau, nói rõ ra là ổn."
  ],
  "gram": [
   {
    "t": "毕竟: dù sao, suy cho cùng",
    "x": "这 毕竟 涉及 我们 的 隐私. Nêu lý do không thể bỏ qua."
   },
   {
    "t": "免 得: kẻo, để khỏi",
    "x": "免 得 被 别人 远程 看到. Vế sau là điều muốn tránh."
   },
   {
    "t": "说 开 了 就 好: nói rõ ra là ổn",
    "x": "邻居 之间， 说 开 了 就 好. 说 开 là nói hết lòng mình, không giữ trong bụng."
   }
  ],
  "ex": [
   {
    "k": "nghe",
    "q": "Vì sao cô Vương lắp camera?",
    "o": [
     "Phòng trộm",
     "Trông trẻ",
     "Ngắm phố"
    ],
    "e": [
     3
    ]
   },
   {
    "k": "nghe",
    "q": "Đại Minh đề nghị cách nào?",
    "o": [
     "Xoay camera sang trái",
     "Tháo camera",
     "Báo công an"
    ],
    "e": [
     8
    ]
   },
   {
    "k": "nghe",
    "q": "Đại Minh còn giúp thêm việc gì?",
    "o": [
     "Đổi mật khẩu",
     "Sửa cửa",
     "Mua xe máy"
    ],
    "e": [
     10
    ]
   },
   {
    "k": "xep",
    "from": 2,
    "n": 4
   },
   {
    "k": "dap",
    "l": 7,
    "o": [
     "楼下 新 开 了 一 家 超市。|lóuxià xīn kāile yì jiā chāoshì.",
     "王 阿姨 今年 六 十 五 岁。|Wáng āyí jīnnián liùshíwǔ suì."
    ]
   },
   {
    "k": "dien",
    "l": 4,
    "w": "毕竟",
    "o": [
     "除非",
     "即便"
    ]
   },
   {
    "k": "dien",
    "l": 10,
    "w": "远程",
    "o": [
     "口头",
     "人均"
    ]
   }
  ]
 },
 {
  "id": "h6hk-08",
  "t": "Ván cờ với ông Lý",
  "hz": "公园里的围棋",
  "chu": "Sở thích",
  "sit": "Đại Minh xem người già chơi cờ vây trong công viên rồi được mời chơi một ván.",
  "goal": "Khiêm tốn khi được khen, xin chỉ bảo, nói về thắng thua.",
  "who": {
   "A": "Ông Lý",
   "B": "Đại Minh"
  },
  "lines": [
   "A|小伙子， 你 在 旁边 站 了 快 两 个 钟头 了， 会 下 围棋 吗？|xiǎohuǒzi, nǐ zài pángbiān zhànle kuài liǎng ge zhōngtóu le, huì xià wéiqí ma?|Chàng trai, cháu đứng bên cạnh gần hai tiếng rồi, biết chơi cờ vây không?",
   "B|小时候 学 过 几 年， 早 就 忘 光 了， 只 敢 看， 不 敢 下。|xiǎoshíhou xuéguo jǐ nián, zǎo jiù wàng guāng le, zhǐ gǎn kàn, bù gǎn xià.|Hồi nhỏ cháu học mấy năm, quên hết từ lâu rồi, chỉ dám xem chứ không dám chơi ạ.",
   "A|怕 什么？ 来， 我 让 你 先 走 三 步。|pà shénme? lái, wǒ ràng nǐ xiān zǒu sān bù.|Sợ gì? Nào, ông nhường cháu đi trước ba nước.",
   "B|那 我 就 不客气 了， 请 您 多 多 指 教。|nà wǒ jiù búkèqi le, qǐng nín duō duō zhǐ jiāo.|Vậy cháu không khách sáo nữa, mong ông chỉ bảo nhiều.",
   "A|哇， 这 一 步 走 得 很 巧妙 嘛！ 你 可 真 谦虚， 这 叫 高手。|wā, zhè yí bù zǒu de hěn qiǎomiào ma! nǐ kě zhēn qiānxū, zhè jiào gāoshǒu.|Ồ, nước này đi khéo đấy chứ! Cháu khiêm tốn quá rồi, thế này gọi là cao thủ.",
   "B|您 太 客气 了， 我 只是 碰 巧 看 出 了 您 这边 的 漏洞。|nín tài kèqi le, wǒ zhǐshì pèng qiǎo kàn chūle nín zhèbian de lòudòng.|Ông quá khen, cháu chỉ tình cờ nhìn ra chỗ hở bên này của ông thôi.",
   "A|别 高兴 得 太 早， 你 只顾 攻击， 后面 空 了 一 大 片。|bié gāoxìng de tài zǎo, nǐ zhǐgù gōngjī, hòumiàn kōngle yí dà piàn.|Đừng mừng sớm, cháu chỉ mải tấn công, phía sau trống cả một mảng.",
   "B|哎呀， 果然！ 我 怎么 没有 料 到 这 一 手？|āiyā, guǒrán! wǒ zěnme méiyǒu liào dào zhè yì shǒu?|Ôi, đúng thật! Sao cháu không lường được nước này nhỉ?",
   "A|下 围棋 跟 做 事 一样， 眼睛 不 能 只 看 着 对手， 还 得 回头 看 看 自己。|xià wéiqí gēn zuò shì yíyàng, yǎnjing bù néng zhǐ kànzhe duìshǒu, hái děi huítóu kàn kan zìjǐ.|Chơi cờ cũng như làm việc, mắt không thể chỉ nhìn đối thủ, còn phải ngoảnh lại xem mình.",
   "B|这 句 话 我 得 记 下来。 我 最近 工作 上 就是 这样， 拼 命 往 前 冲， 结果 家里 的 事 全 忘 了。|zhè jù huà wǒ děi jì xiàlái. wǒ zuìjìn gōngzuò shang jiùshì zhèyàng, pīn mìng wǎng qián chōng, jiéguǒ jiālǐ de shì quán wàng le.|Câu này cháu phải ghi lại. Dạo này công việc của cháu y như thế, cứ cắm đầu lao tới, kết quả việc nhà quên hết.",
   "A|年轻 人 摔 几 次 不要紧， 要 紧 的 是 每 一 局 下 完， 都 想 想 输 在 哪里。|niánqīng rén shuāi jǐ cì búyàojǐn, yào jǐn de shì měi yì jú xià wán, dōu xiǎng xiang shū zài nǎlǐ.|Người trẻ ngã vài lần không sao, quan trọng là mỗi ván xong đều nghĩ xem thua ở đâu.",
   "B|您 每天 都 在 这儿 吗？ 我 想 做 您 的 徒弟。|nín měitiān dōu zài zhèr ma? wǒ xiǎng zuò nín de túdì.|Ngày nào ông cũng ở đây ạ? Cháu muốn làm học trò của ông.",
   "A|徒弟 就 算了， 每 周 六 上午， 带 上 你 的 耐心 来 就 行。|túdì jiù suànle, měi zhōu liù shàngwǔ, dài shang nǐ de nàixīn lái jiù xíng.|Học trò thì thôi, sáng thứ bảy hằng tuần, mang theo lòng kiên nhẫn mà đến là được."
  ],
  "gram": [
   {
    "t": "只顾: chỉ mải",
    "x": "你 只顾 攻击， 后面 空 了 一 大 片. Chú ý một việc mà quên việc khác."
   },
   {
    "t": "果然: quả nhiên",
    "x": "哎呀， 果然！ Kết quả đúng như người khác nói."
   },
   {
    "t": "要 紧: quan trọng, nghiêm trọng",
    "x": "摔 几 次 不要紧， 要 紧 的 是…… 不要紧 là không sao."
   }
  ],
  "ex": [
   {
    "k": "nghe",
    "q": "Đại Minh từng học cờ vây khi nào?",
    "o": [
     "Hồi nhỏ",
     "Ở đại học",
     "Chưa từng học"
    ],
    "e": [
     1
    ]
   },
   {
    "k": "nghe",
    "q": "Đại Minh mắc lỗi gì trong ván cờ?",
    "o": [
     "Chỉ lo tấn công",
     "Đi quá chậm",
     "Quên luật"
    ],
    "e": [
     6
    ]
   },
   {
    "k": "nghe",
    "q": "Ông Lý hẹn khi nào?",
    "o": [
     "Sáng thứ bảy hằng tuần",
     "Chiều chủ nhật",
     "Mỗi buổi tối"
    ],
    "e": [
     12
    ]
   },
   {
    "k": "xep",
    "from": 4,
    "n": 4
   },
   {
    "k": "dap",
    "l": 11,
    "o": [
     "公园 里 的 花 都 开 了。|gōngyuán li de huā dōu kāi le.",
     "我 有 两 个 孙子。|wǒ yǒu liǎng ge sūnzi."
    ]
   },
   {
    "k": "dien",
    "l": 6,
    "w": "只顾",
    "o": [
     "只得",
     "只好"
    ]
   },
   {
    "k": "dien",
    "l": 5,
    "w": "漏洞",
    "o": [
     "规矩",
     "信念"
    ]
   }
  ]
 },
 {
  "id": "h6hk-09",
  "t": "Chọn đề tài luận văn",
  "hz": "论文选题",
  "chu": "Học tập",
  "sit": "Tiểu Văn gặp thầy hướng dẫn để xin ý kiến về đề tài luận văn.",
  "goal": "Trình bày ý tưởng, nghe góp ý, thu hẹp phạm vi, thống nhất thời hạn.",
  "who": {
   "A": "Thầy hướng dẫn",
   "B": "Tiểu Văn"
  },
  "lines": [
   "A|你 的 论文 计划 我 看 了， 题目 是 传统 文化 的 现代 价值。 你 自己 觉得 怎么样？|nǐ de lùnwén jìhuà wǒ kàn le, tímù shì chuántǒng wénhuà de xiàndài jiàzhí. nǐ zìjǐ juéde zěnmeyàng?|Thầy xem kế hoạch luận văn của em rồi, tên đề tài là giá trị hiện đại của văn hóa truyền thống. Em tự thấy thế nào?",
   "B|说 实话， 我 总 觉得 哪儿 不对， 写 了 一 个 星期， 越 写 越 抽象。|shuō shíhuà, wǒ zǒng juéde nǎr búduì, xiěle yí ge xīngqī, yuè xiě yuè chōuxiàng.|Nói thật ạ, em cứ thấy có chỗ không ổn, viết một tuần, càng viết càng trừu tượng.",
   "A|问题 就 出 在 范围 上。 这么 大 的 题目， 写 十 本 书 都 写 不 完。|wèntí jiù chū zài fànwéi shang. zhème dà de tímù, xiě shí běn shū dōu xiě bu wán.|Vấn đề nằm ở phạm vi. Đề tài to thế này, viết mười cuốn sách cũng không hết.",
   "B|那 我 把 它 限于 民间 习俗， 可以 吗？|nà wǒ bǎ tā xiànyú mínjiān xísú, kěyǐ ma?|Vậy em giới hạn vào phong tục dân gian, được không ạ?",
   "A|还是 太 宽。 你 老家 有 什么 特别 的 习俗 吗？|háishi tài kuān. nǐ lǎojiā yǒu shénme tèbié de xísú ma?|Vẫn quá rộng. Quê em có phong tục gì đặc biệt không?",
   "B|有！ 我们 镇 上 每 年 元宵 节 都 要 做 灯笼， 不过 近年来 会 做 的 人 越 来 越 少 了。|yǒu! wǒmen zhèn shang měi nián yuánxiāo jié dōu yào zuò dēnglong, búguò jìnniánlái huì zuò de rén yuè lái yuè shǎo le.|Có ạ! Thị trấn em rằm tháng Giêng năm nào cũng làm đèn lồng, nhưng mấy năm gần đây người biết làm ngày càng ít.",
   "A|这 不 就是 现 成 的 课题 吗？ 去 采访 那些 老 师傅， 问 问 他们 为何 坚持， 又 为何 放弃。|zhè bú jiùshì xiàn chéng de kètí ma? qù cǎifǎng nàxiē lǎo shīfu, wèn wen tāmen wèihé jiānchí, yòu wèihé fàngqì.|Đây chẳng phải là đề tài có sẵn sao? Đi phỏng vấn những nghệ nhân già ấy, hỏi vì sao họ kiên trì, vì sao bỏ nghề.",
   "B|可是 这样 的 论文， 会 不 会 显得 不够 专业？|kěshì zhèyàng de lùnwén, huì bu huì xiǎnde búgòu zhuānyè?|Nhưng luận văn như thế liệu có vẻ không đủ chuyên môn không ạ?",
   "A|恰恰 相反。 大 而 空 的 话 谁 都 会 说， 第 一 手 的 材料 才 最 珍贵。|qiàqià xiāngfǎn. dà ér kōng de huà shéi dōu huì shuō, dì yī shǒu de cáiliào cái zuì zhēnguì.|Hoàn toàn ngược lại. Lời to mà rỗng ai cũng nói được, tư liệu trực tiếp mới quý nhất.",
   "B|我 明白 了。 那 我 先 列 一 份 采访 的 问题， 下旬 回 老家 一 趟。|wǒ míngbai le. nà wǒ xiān liè yí fèn cǎifǎng de wèntí, xiàxún huí lǎojiā yí tàng.|Em hiểu rồi. Vậy em lập danh sách câu hỏi phỏng vấn trước, hạ tuần về quê một chuyến.",
   "A|记得 征求 人家 的 同意 再 录音， 这 是 最 基本 的 规范。|jìde zhēngqiú rénjia de tóngyì zài lùyīn, zhè shì zuì jīběn de guīfàn.|Nhớ xin người ta đồng ý rồi hãy ghi âm, đó là quy tắc cơ bản nhất.",
   "B|好 的， 老师。 稿子 什么 时候 交 给 您？|hǎo de, lǎoshī. gǎozi shénme shíhou jiāo gěi nín?|Vâng, thưa thầy. Bản thảo khi nào em nộp ạ?",
   "A|月 底 以前。 别 追求 完美， 先 写 出来 再 改。|yuè dǐ yǐqián. bié zhuīqiú wánměi, xiān xiě chūlai zài gǎi.|Trước cuối tháng. Đừng đòi hoàn hảo, cứ viết ra rồi sửa."
  ],
  "gram": [
   {
    "t": "恰恰 相反: hoàn toàn ngược lại",
    "x": "恰恰 相反。 大 而 空 的 话 谁 都 会 说. Dùng để phản bác nhẹ một phỏng đoán."
   },
   {
    "t": "不 就是……吗: chẳng phải là… sao",
    "x": "这 不 就是 现 成 的 课题 吗？ Câu hỏi để khẳng định."
   },
   {
    "t": "限于: giới hạn trong",
    "x": "我 把 它 限于 民间 习俗. Sau 限于 là phạm vi."
   }
  ],
  "ex": [
   {
    "k": "nghe",
    "q": "Đề tài ban đầu có vấn đề gì?",
    "o": [
     "Phạm vi quá rộng",
     "Không có tài liệu",
     "Trùng với bạn khác"
    ],
    "e": [
     2
    ]
   },
   {
    "k": "nghe",
    "q": "Thị trấn của Tiểu Văn có phong tục gì?",
    "o": [
     "Làm đèn lồng rằm tháng Giêng",
     "Đua thuyền",
     "Gói bánh chưng"
    ],
    "e": [
     5
    ]
   },
   {
    "k": "nghe",
    "q": "Khi phỏng vấn cần nhớ điều gì?",
    "o": [
     "Xin phép trước khi ghi âm",
     "Mang theo quà",
     "Đi cùng thầy"
    ],
    "e": [
     10
    ]
   },
   {
    "k": "xep",
    "from": 2,
    "n": 4
   },
   {
    "k": "dap",
    "l": 11,
    "o": [
     "我 的 初中 在 镇 上。|wǒ de chūzhōng zài zhèn shang.",
     "他 昨天 交 了 学费。|tā zuótiān jiāole xuéfèi."
    ]
   },
   {
    "k": "dien",
    "l": 3,
    "w": "限于",
    "o": [
     "出于",
     "源于"
    ]
   },
   {
    "k": "dien",
    "l": 10,
    "w": "征求",
    "o": [
     "供给",
     "冲击"
    ]
   }
  ]
 },
 {
  "id": "h6hk-10",
  "t": "Cuộc gọi lạ",
  "hz": "陌生来电",
  "chu": "An toàn",
  "sit": "Bà Vương nhận điện thoại báo cháu trai gặp nạn. Tiểu Văn ở bên cạnh ngăn lại kịp thời.",
  "goal": "Bình tĩnh nhận ra dấu hiệu lừa đảo, thuyết phục người lớn tuổi, báo công an.",
  "who": {
   "A": "Bà Vương",
   "B": "Tiểu Văn"
  },
  "lines": [
   "A|小文， 快 陪 我 去 银行！ 我 孙子 出 车祸 了， 急 着 用 钱！|Xiǎo Wén, kuài péi wǒ qù yínháng! wǒ sūnzi chū chēhuò le, jízhe yòng qián!|Tiểu Văn, mau đưa bà ra ngân hàng! Cháu bà bị tai nạn xe, đang cần tiền gấp!",
   "B|奶奶， 您 先 别 着急。 是 谁 通知 您 的？|nǎinai, nín xiān bié zháojí. shì shéi tōngzhī nín de?|Bà ơi, bà đừng cuống đã. Ai báo cho bà ạ?",
   "A|一 个 自 称 是 医生 的 人， 说 要 马上 手术， 让 我 汇 五 万 块 钱 过去。|yí ge zì chēng shì yīshēng de rén, shuō yào mǎshàng shǒushù, ràng wǒ huì wǔ wàn kuài qián guòqù.|Một người tự xưng là bác sĩ, nói phải mổ ngay, bảo bà chuyển năm vạn sang.",
   "B|他 有 没有 说 您 孙子 叫 什么 名字， 在 哪 家 医院？|tā yǒu méiyǒu shuō nín sūnzi jiào shénme míngzi, zài nǎ jiā yīyuàn?|Người ấy có nói cháu bà tên gì, ở bệnh viện nào không ạ?",
   "A|我 一 问， 他 就 说 来不及 解释 了， 还 不许 我 告诉 别人。|wǒ yí wèn, tā jiù shuō láibují jiěshì le, hái bùxǔ wǒ gàosu biéren.|Bà vừa hỏi thì hắn nói không kịp giải thích, còn không cho bà nói với ai.",
   "B|这 明明 就是 骗子！ 真正 的 医院 绝对 不 会 这样 逼 人 汇款。|zhè míngmíng jiùshì piànzi! zhēnzhèng de yīyuàn juéduì bú huì zhèyàng bī rén huìkuǎn.|Rõ ràng là kẻ lừa đảo! Bệnh viện thật không bao giờ ép người ta chuyển tiền thế này.",
   "A|可是 电话 里 真的 有 孩子 在 哭， 听 得 我 心 都 碎 了。|kěshì diànhuà li zhēnde yǒu háizi zài kū, tīng de wǒ xīn dōu suì le.|Nhưng trong điện thoại đúng là có tiếng trẻ khóc, bà nghe mà nát cả lòng.",
   "B|声音 也 能 用 人工智能 模仿。 您 直接 给 孙子 打 个 电话， 确认 一下。|shēngyīn yě néng yòng réngōngzhìnéng mófǎng. nín zhíjiē gěi sūnzi dǎ ge diànhuà, quèrèn yíxià.|Giọng nói cũng có thể dùng trí tuệ nhân tạo giả ra. Bà gọi thẳng cho cháu xác minh xem.",
   "A|喂？ 宝贝， 你 在 哪儿？ 在 上课？ 没 事， 没 事， 奶奶 就是 想 你 了。|wèi? bǎobèi, nǐ zài nǎr? zài shàngkè? méi shì, méi shì, nǎinai jiùshì xiǎng nǐ le.|A lô? Cháu yêu, cháu ở đâu? Đang học à? Không sao, không sao, bà nhớ cháu thôi.",
   "B|您 看， 他 好好 的。 那个 号码 别 删， 我们 现在 就 报警。|nín kàn, tā hǎohǎo de. nàge hàomǎ bié shān, wǒmen xiànzài jiù bàojǐng.|Bà thấy chưa, cậu ấy vẫn khỏe. Số đó bà đừng xóa, mình báo công an ngay bây giờ.",
   "A|多亏 你 在 旁边， 否则 我 一辈子 的 储蓄 就 全 没 了。|duōkuī nǐ zài pángbiān, fǒuzé wǒ yíbèizi de chǔxù jiù quán méi le.|May có cháu bên cạnh, không thì tiền tiết kiệm cả đời của bà mất sạch rồi.",
   "B|以后 凡是 提到 汇款 的 电话， 您 都 先 挂 断， 再 打 给 家里 人 问 问。|yǐhòu fánshì tídào huìkuǎn de diànhuà, nín dōu xiān guà duàn, zài dǎ gěi jiālǐ rén wèn wen.|Sau này hễ cuộc gọi nào nhắc đến chuyển tiền, bà cứ cúp máy trước rồi gọi hỏi người nhà.",
   "A|记住 了。 我 还 要 告诉 楼 里 的 老 姐妹 们， 不 能 让 她们 上当。|jìzhù le. wǒ hái yào gàosu lóu li de lǎo jiěmèimen, bù néng ràng tāmen shàngdàng.|Bà nhớ rồi. Bà còn phải báo cho mấy bà bạn trong tòa nhà, không để họ mắc lừa."
  ],
  "gram": [
   {
    "t": "明明: rõ ràng",
    "x": "这 明明 就是 骗子. Nhấn sự thật hiển nhiên mà người kia chưa thấy."
   },
   {
    "t": "多亏: may nhờ",
    "x": "多亏 你 在 旁边， 否则…… Vế sau với 否则 nêu hậu quả đã tránh được."
   },
   {
    "t": "凡是……都……: hễ… đều…",
    "x": "凡是 提到 汇款 的 电话， 您 都 先 挂 断. Nói về mọi trường hợp, không trừ cái nào."
   }
  ],
  "ex": [
   {
    "k": "nghe",
    "q": "Kẻ gọi điện tự xưng là ai?",
    "o": [
     "Bác sĩ",
     "Công an",
     "Nhân viên ngân hàng"
    ],
    "e": [
     2
    ]
   },
   {
    "k": "nghe",
    "q": "Tiểu Văn khuyên bà làm gì để xác minh?",
    "o": [
     "Gọi thẳng cho cháu",
     "Đến bệnh viện",
     "Đợi đến mai"
    ],
    "e": [
     7
    ]
   },
   {
    "k": "nghe",
    "q": "Cháu trai thật ra đang ở đâu?",
    "o": [
     "Đang học",
     "Trong bệnh viện",
     "Trên đường"
    ],
    "e": [
     8
    ]
   },
   {
    "k": "xep",
    "from": 2,
    "n": 4
   },
   {
    "k": "dap",
    "l": 1,
    "o": [
     "银行 下午 五 点 关 门。|yínháng xiàwǔ wǔ diǎn guān mén.",
     "我 孙子 很 喜欢 踢 足球。|wǒ sūnzi hěn xǐhuan tī zúqiú."
    ]
   },
   {
    "k": "dien",
    "l": 10,
    "w": "多亏",
    "o": [
     "以便",
     "至于"
    ]
   },
   {
    "k": "dien",
    "l": 5,
    "w": "明明",
    "o": [
     "偷偷",
     "默默"
    ]
   }
  ]
 },
 {
  "id": "h6hk-11",
  "t": "Chuyển thể tiểu thuyết",
  "hz": "小说改编",
  "chu": "Phim ảnh",
  "sit": "Đại Minh và Tiểu Văn vừa xem xong một bộ phim chuyển thể, tranh luận trên đường về.",
  "goal": "Khen chê có lý lẽ, chấp nhận bất đồng, đưa ví dụ cụ thể.",
  "who": {
   "A": "Tiểu Văn",
   "B": "Đại Minh"
  },
  "lines": [
   "A|看 完 了， 我 有点儿 失望， 小说 里 最 打动 我 的 情节 全 没 了。|kàn wán le, wǒ yǒudiǎnr shīwàng, xiǎoshuō li zuì dǎdòng wǒ de qíngjié quán méi le.|Xem xong em hơi thất vọng, tình tiết cảm động nhất trong tiểu thuyết bị cắt hết.",
   "B|是 吗？ 我 没 看 过 书， 倒 觉得 节奏 很 快， 一点儿 也 不 无聊。|shì ma? wǒ méi kànguo shū, dào juéde jiézòu hěn kuài, yìdiǎnr yě bù wúliáo.|Thế à? Anh chưa đọc sách, lại thấy nhịp phim nhanh, không chán chút nào.",
   "A|书 里 主角 的 犹豫 写 了 整整 一 章， 电影 里 两 个 镜头 就 过去 了。|shū li zhǔjué de yóuyù xiěle zhěngzhěng yì zhāng, diànyǐng li liǎng ge jìngtóu jiù guòqù le.|Trong sách sự do dự của nhân vật chính viết hẳn một chương, trong phim hai cảnh là qua.",
   "B|文字 可以 慢 慢 描写 内心， 镜头 只能 靠 表情 和 动作， 手法 不同 嘛。|wénzì kěyǐ mànmàn miáoxiě nèixīn, jìngtóu zhǐnéng kào biǎoqíng hé dòngzuò, shǒufǎ bùtóng ma.|Chữ nghĩa có thể từ từ tả nội tâm, ống kính chỉ dựa vào nét mặt và động tác, thủ pháp khác nhau mà.",
   "A|这 我 承认。 主演 的 眼 神 确实 有 戏， 尤其 是 在 雨 中 回头 的 那个 场面。|zhè wǒ chéngrèn. zhǔyǎn de yǎn shén quèshí yǒu xì, yóuqí shì zài yǔ zhōng huítóu de nàge chǎngmiàn.|Cái đó em thừa nhận. Ánh mắt diễn viên chính đúng là có hồn, nhất là cảnh ngoảnh lại trong mưa.",
   "B|对， 全 场 顿时 安静 下来， 我 旁边 的 人 都 在 擦 眼泪。|duì, quán chǎng dùnshí ānjìng xiàlái, wǒ pángbiān de rén dōu zài cā yǎnlèi.|Đúng, cả rạp lập tức im phăng phắc, người ngồi cạnh anh đều lau nước mắt.",
   "A|不过 结尾 我 不 能 接受。 小说 是 悲剧， 怎么 能 改 成 大 团圆 呢？|búguò jiéwěi wǒ bù néng jiēshòu. xiǎoshuō shì bēijù, zěnme néng gǎi chéng dà tuányuán ne?|Nhưng cái kết em không chấp nhận được. Tiểu thuyết là bi kịch, sao lại đổi thành đoàn viên được?",
   "B|也许 导演 想 给 观众 一点儿 希望。 你 不 觉得 生活 已经 够 沉重 了 吗？|yěxǔ dǎoyǎn xiǎng gěi guānzhòng yìdiǎnr xīwàng. nǐ bù juéde shēnghuó yǐjīng gòu chénzhòng le ma?|Có lẽ đạo diễn muốn cho khán giả chút hy vọng. Em không thấy cuộc sống đã đủ nặng nề rồi sao?",
   "A|可是 作者 的 目的 正 是 让 人 反思， 这么 一 改， 味道 全 变 了。|kěshì zuòzhě de mùdì zhèng shì ràng rén fǎnsī, zhème yì gǎi, wèidào quán biàn le.|Nhưng mục đích của tác giả chính là khiến người ta suy ngẫm, sửa thế này thì mất hết cả vị.",
   "B|看来 咱们 谁 也 说服 不 了 谁。|kànlái zánmen shéi yě shuōfú buliǎo shéi.|Xem ra hai đứa mình chẳng ai thuyết phục được ai.",
   "A|那 这样， 你 先 把 书 借 去 看， 看 完 我们 再 争。|nà zhèyàng, nǐ xiān bǎ shū jiè qù kàn, kàn wán wǒmen zài zhēng.|Vậy thế này, anh mượn sách về đọc trước, đọc xong mình cãi tiếp.",
   "B|行 啊。 如果 书 真的 更 好， 下次 的 电影 票 我 请。|xíng a. rúguǒ shū zhēnde gèng hǎo, xiàcì de diànyǐng piào wǒ qǐng.|Được thôi. Nếu sách hay hơn thật thì lần sau anh mời vé phim.",
   "A|就 这么 定 了， 你 准备 掏 钱 吧。|jiù zhème dìng le, nǐ zhǔnbèi tāo qián ba.|Chốt thế nhé, anh chuẩn bị móc ví đi."
  ],
  "gram": [
   {
    "t": "顿时: lập tức, ngay lúc đó",
    "x": "全 场 顿时 安静 下来. Chỉ thay đổi đột ngột, dùng cho việc đã xảy ra."
   },
   {
    "t": "这么 一 改: sửa thế này một cái",
    "x": "这么 一 改， 味道 全 变 了. 一 + động từ nêu nguyên nhân dẫn ngay đến kết quả."
   },
   {
    "t": "谁 也 V 不 了 谁: chẳng ai… được ai",
    "x": "谁 也 说服 不 了 谁. Hai bên ngang nhau."
   }
  ],
  "ex": [
   {
    "k": "nghe",
    "q": "Vì sao Tiểu Văn thất vọng?",
    "o": [
     "Tình tiết hay bị cắt",
     "Diễn viên diễn kém",
     "Phim quá dài"
    ],
    "e": [
     0
    ]
   },
   {
    "k": "nghe",
    "q": "Hai người khác ý nhau nhất về điều gì?",
    "o": [
     "Cái kết",
     "Âm nhạc",
     "Giá vé"
    ],
    "e": [
     6,
     7
    ]
   },
   {
    "k": "nghe",
    "q": "Đại Minh hứa điều gì?",
    "o": [
     "Mời vé phim lần sau nếu sách hay hơn",
     "Mua sách tặng",
     "Viết bài phê bình"
    ],
    "e": [
     11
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
     "这 本 书 一共 有 三 百 页。|zhè běn shū yígòng yǒu sān bǎi yè.",
     "电影院 在 商场 的 五 楼。|diànyǐngyuàn zài shāngchǎng de wǔ lóu."
    ]
   },
   {
    "k": "dien",
    "l": 5,
    "w": "顿时",
    "o": [
     "一向",
     "不曾"
    ]
   },
   {
    "k": "dien",
    "l": 8,
    "w": "反思",
    "o": [
     "推销",
     "汇款"
    ]
   }
  ]
 },
 {
  "id": "h6hk-12",
  "t": "Quán cà phê sắp đóng cửa",
  "hz": "关还是不关",
  "chu": "Kinh doanh",
  "sit": "Quán cà phê của Tiểu Văn lỗ nửa năm. Đại Minh giúp xem lại sổ sách.",
  "goal": "Nói thẳng về khó khăn, phân tích nguyên nhân, đưa phương án và đặt thời hạn.",
  "who": {
   "A": "Tiểu Văn",
   "B": "Đại Minh"
  },
  "lines": [
   "A|这 是 上 半年 的 账单， 你 别 笑话 我， 连续 六 个 月 亏损。|zhè shì shàng bànnián de zhàngdān, nǐ bié xiàohua wǒ, liánxù liù ge yuè kuīsǔn.|Đây là sổ sách nửa đầu năm, cậu đừng cười, lỗ liền sáu tháng.",
   "B|我 看 看。 房租 占 了 支出 的 一半， 比重 太 高 了。|wǒ kàn kan. fángzū zhànle zhīchū de yíbàn, bǐzhòng tài gāo le.|Để mình xem. Tiền thuê nhà chiếm một nửa chi phí, tỷ trọng cao quá.",
   "A|当初 看中 这里 人 流量 大， 没 想 到 大家 都 是 匆匆 路过， 没 人 坐 下来。|dāngchū kànzhòng zhèlǐ rén liúliàng dà, méi xiǎng dào dàjiā dōu shì cōngcōng lùguò, méi rén zuò xiàlái.|Hồi đó mình ưng vì chỗ này đông người qua lại, không ngờ ai cũng vội vàng đi ngang, chẳng ai ngồi lại.",
   "B|附近 都 是 写 字 楼， 白领 早上 哪儿 有 工夫 坐？ 他们 要 的 是 便捷。|fùjìn dōu shì xiě zì lóu, báilǐng zǎoshang nǎr yǒu gōngfu zuò? tāmen yào de shì biànjié.|Xung quanh toàn cao ốc văn phòng, dân công sở buổi sáng làm gì có thời gian ngồi? Họ cần nhanh gọn.",
   "A|你 的 意思 是， 改 做 外 带？|nǐ de yìsi shì, gǎi zuò wài dài?|Ý cậu là chuyển sang bán mang đi?",
   "B|对。 早上 只 卖 三 款 咖啡， 提前 在 手机 上 下单， 到 店 就 拿 走。|duì. zǎoshang zhǐ mài sān kuǎn kāfēi, tíqián zài shǒujī shang xiàdān, dào diàn jiù ná zǒu.|Đúng. Buổi sáng chỉ bán ba loại cà phê, đặt trước trên điện thoại, đến quán là lấy luôn.",
   "A|那 这 二 十 张 桌子 怎么办？ 空 着 多 可惜。|nà zhè èrshí zhāng zhuōzi zěnmebàn? kōngzhe duō kěxī.|Thế hai mươi cái bàn này làm sao? Để trống tiếc lắm.",
   "B|下午 出租 给 读书 会 和 培训 班， 按 小时 收费， 一 举 两 得。|xiàwǔ chūzū gěi dúshū huì hé péixùn bān, àn xiǎoshí shōufèi, yì jǔ liǎng dé.|Buổi chiều cho câu lạc bộ đọc sách và lớp bồi dưỡng thuê, thu tiền theo giờ, một công đôi việc.",
   "A|听 起来 可行。 可是 我 手 里 的 资金 只 够 撑 两 个 月 了。|tīng qǐlai kěxíng. kěshì wǒ shǒu li de zījīn zhǐ gòu chēng liǎng ge yuè le.|Nghe khả thi đấy. Nhưng vốn trong tay mình chỉ đủ cầm cự hai tháng nữa.",
   "B|所以 要 先 定 一 个 期限。 到 九 月 底， 如果 收益 没有 好转， 就 马上 转让。|suǒyǐ yào xiān dìng yí ge qīxiàn. dào jiǔ yuè dǐ, rúguǒ shōuyì méiyǒu hǎozhuǎn, jiù mǎshàng zhuǎnràng.|Vì thế phải đặt thời hạn trước. Đến cuối tháng chín, nếu doanh thu không khởi sắc thì sang nhượng ngay.",
   "A|一 想 到 要 转让， 我 心里 就 很 难受， 这里 的 每 一 块 砖 都 是 我 挑 的。|yì xiǎng dào yào zhuǎnràng, wǒ xīnlǐ jiù hěn nánshòu, zhèlǐ de měi yí kuài zhuān dōu shì wǒ tiāo de.|Cứ nghĩ đến sang nhượng là mình thấy đau lòng, viên gạch nào ở đây cũng do mình chọn.",
   "B|我 懂。 但是 关 店 不 等于 失败， 越 拖 越 亏 才 可怕。|wǒ dǒng. dànshì guān diàn bù děngyú shībài, yuè tuō yuè kuī cái kěpà.|Mình hiểu. Nhưng đóng quán không có nghĩa là thất bại, càng kéo càng lỗ mới đáng sợ.",
   "A|好， 就 拼 这 两 个 月。 明天 早上 六 点， 你 来 当 我 的 第 一 个 顾客。|hǎo, jiù pīn zhè liǎng ge yuè. míngtiān zǎoshang liù diǎn, nǐ lái dāng wǒ de dì yī ge gùkè.|Được, liều hai tháng này. Sáu giờ sáng mai, cậu đến làm khách đầu tiên của mình nhé."
  ],
  "gram": [
   {
    "t": "哪儿 有 工夫: làm gì có thời gian",
    "x": "白领 早上 哪儿 有 工夫 坐？ Câu hỏi tu từ, ý là không có."
   },
   {
    "t": "一 举 两 得: một công đôi việc",
    "x": "按 小时 收费， 一 举 两 得. Làm một việc mà được hai lợi ích."
   },
   {
    "t": "不 等于: không có nghĩa là",
    "x": "关 店 不 等于 失败. Bác bỏ cách hiểu sai."
   }
  ],
  "ex": [
   {
    "k": "nghe",
    "q": "Chi phí nào chiếm nhiều nhất?",
    "o": [
     "Tiền thuê nhà",
     "Tiền lương",
     "Tiền cà phê"
    ],
    "e": [
     1
    ]
   },
   {
    "k": "nghe",
    "q": "Buổi chiều họ định dùng bàn ghế làm gì?",
    "o": [
     "Cho thuê theo giờ",
     "Bán đi",
     "Mở nhà hàng"
    ],
    "e": [
     7
    ]
   },
   {
    "k": "nghe",
    "q": "Hạn cuối để quyết định là khi nào?",
    "o": [
     "Cuối tháng chín",
     "Hai năm nữa",
     "Ngày mai"
    ],
    "e": [
     9
    ]
   },
   {
    "k": "xep",
    "from": 3,
    "n": 4
   },
   {
    "k": "dap",
    "l": 6,
    "o": [
     "咖啡 店 每天 早上 八 点 开 门。|kāfēi diàn měitiān zǎoshang bā diǎn kāi mén.",
     "桌子 和 椅子 都 是 木头 的。|zhuōzi hé yǐzi dōu shì mùtou de."
    ]
   },
   {
    "k": "dien",
    "l": 8,
    "w": "可行",
    "o": [
     "昂贵",
     "枯燥"
    ]
   },
   {
    "k": "dien",
    "l": 3,
    "w": "便捷",
    "o": [
     "孤独",
     "惊讶"
    ]
   }
  ]
 },
 {
  "id": "h6hk-13",
  "t": "Bố không chịu vào viện dưỡng lão",
  "hz": "父亲的决定",
  "chu": "Gia đình",
  "sit": "Đại Minh và chị gái bàn chuyện chăm sóc bố sau khi bố bị ngã.",
  "goal": "Bàn chuyện nhạy cảm, nghĩ cho nhiều phía, tôn trọng ý người già.",
  "who": {
   "A": "Chị gái",
   "B": "Đại Minh"
  },
  "lines": [
   "A|爸爸 这 次 摔 倒， 多亏 邻居 发现 得 早， 不然 后果 真 不 敢 想。|bàba zhè cì shuāi dǎo, duōkuī línjū fāxiàn de zǎo, bùrán hòuguǒ zhēn bù gǎn xiǎng.|Lần này bố ngã, may mà hàng xóm phát hiện sớm, không thì hậu quả không dám nghĩ.",
   "B|我 昨天 看 了 一 家 养老院， 环境 清 静， 还有 护士 二 十 四 小时 值班。|wǒ zuótiān kànle yì jiā yǎnglǎoyuàn, huánjìng qīng jìng, háiyǒu hùshi èrshísì xiǎoshí zhíbān.|Hôm qua em đi xem một viện dưỡng lão, môi trường yên tĩnh, còn có y tá trực hai mươi bốn giờ.",
   "A|条件 再 好， 他 也 未必 肯 去。 上次 我 刚 提 了 一 句， 他 就 两 天 没 理 我。|tiáojiàn zài hǎo, tā yě wèibì kěn qù. shàngcì wǒ gāng tíle yí jù, tā jiù liǎng tiān méi lǐ wǒ.|Điều kiện tốt mấy, bố cũng chưa chắc chịu đi. Lần trước chị mới nhắc một câu, bố hai ngày không thèm nói với chị.",
   "B|那 让 他 搬 到 我 那儿 住 呢？|nà ràng tā bān dào wǒ nàr zhù ne?|Thế để bố chuyển đến nhà em ở thì sao?",
   "A|你 家 在 十 八 楼， 他 谁 也 不 认识， 整 天 对 着 四 面 墙， 会 更 孤独 的。|nǐ jiā zài shíbā lóu, tā shéi yě bú rènshi, zhěng tiān duìzhe sì miàn qiáng, huì gèng gūdú de.|Nhà em ở tầng mười tám, bố chẳng quen ai, cả ngày đối diện bốn bức tường, sẽ càng cô đơn.",
   "B|也 是。 他 在 这 条 街 上 住 了 一辈子， 离开 那些 老 朋友， 等于 丢 了 半 条 命。|yě shì. tā zài zhè tiáo jiē shang zhùle yíbèizi, líkāi nàxiē lǎo péngyou, děngyú diūle bàn tiáo mìng.|Cũng phải. Bố sống ở phố này cả đời, rời mấy ông bạn già thì coi như mất nửa cái mạng.",
   "A|那 就 改造 家里 吧。 楼梯 装 上 扶 手， 浴室 铺 防 滑 的 砖。|nà jiù gǎizào jiālǐ ba. lóutī zhuāng shang fú shǒu, yùshì pū fáng huá de zhuān.|Vậy cải tạo nhà đi. Cầu thang lắp tay vịn, phòng tắm lát gạch chống trượt.",
   "B|我 再 给 他 买 一 块 手表， 一旦 摔 倒， 会 自动 通知 我们 俩。|wǒ zài gěi tā mǎi yí kuài shǒubiǎo, yídàn shuāi dǎo, huì zìdòng tōngzhī wǒmen liǎ.|Em mua thêm cho bố cái đồng hồ, hễ ngã là tự báo cho hai chị em mình.",
   "A|白天 请 一 位 阿姨 来 做饭， 晚上 我们 轮流 过来 陪 他。|báitiān qǐng yí wèi āyí lái zuòfàn, wǎnshang wǒmen lúnliú guòlái péi tā.|Ban ngày thuê một cô đến nấu cơm, buổi tối chị em mình luân phiên sang với bố.",
   "B|费用 我 来 出， 你 离 得 近， 已经 够 辛苦 了。|fèiyong wǒ lái chū, nǐ lí de jìn, yǐjīng gòu xīnkǔ le.|Chi phí em lo, chị ở gần, đã vất vả lắm rồi.",
   "A|一 家人 别 算 得 那么 清楚。 关键 是， 这些 得 先 跟 爸爸 商量， 不 能 替 他 决定。|yì jiārén bié suàn de nàme qīngchu. guānjiàn shì, zhèxiē děi xiān gēn bàba shāngliang, bù néng tì tā juédìng.|Người nhà đừng tính rạch ròi thế. Quan trọng là phải bàn với bố trước đã, không thể quyết thay bố.",
   "B|对， 他 最 讨厌 别人 把 他 当 孩子。 周末 咱们 陪 他 喝 两 杯， 慢 慢 说。|duì, tā zuì tǎoyàn biéren bǎ tā dāng háizi. zhōumò zánmen péi tā hē liǎng bēi, mànmàn shuō.|Đúng, bố ghét nhất là bị coi như trẻ con. Cuối tuần mình uống với bố vài chén, từ từ nói.",
   "A|好， 记得 带 上 他 爱 吃 的 花生。|hǎo, jìde dài shang tā ài chī de huāshēng.|Được, nhớ mang theo lạc bố thích ăn."
  ],
  "gram": [
   {
    "t": "再……也……: dù… mấy cũng…",
    "x": "条件 再 好， 他 也 未必 肯 去. Sau 再 là tính từ."
   },
   {
    "t": "未必: chưa chắc",
    "x": "他 也 未必 肯 去. Phủ định nhẹ, không nói chắc."
   },
   {
    "t": "一旦: một khi",
    "x": "一旦 摔 倒， 会 自动 通知 我们 俩. Hay đi với 就, 会."
   }
  ],
  "ex": [
   {
    "k": "nghe",
    "q": "Vì sao không nên đưa bố đến nhà Đại Minh?",
    "o": [
     "Bố không quen ai, sẽ cô đơn",
     "Nhà quá chật",
     "Thang máy hỏng"
    ],
    "e": [
     4
    ]
   },
   {
    "k": "nghe",
    "q": "Ai sẽ trả chi phí?",
    "o": [
     "Đại Minh",
     "Chị gái",
     "Bố"
    ],
    "e": [
     9
    ]
   },
   {
    "k": "nghe",
    "q": "Theo chị gái, điều quan trọng nhất là gì?",
    "o": [
     "Bàn với bố trước",
     "Chọn viện tốt",
     "Tìm người nấu ăn giỏi"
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
    "l": 3,
    "o": [
     "爸爸 年轻 的 时候 是 老师。|bàba niánqīng de shíhou shì lǎoshī.",
     "我 家 附近 有 一 个 公园。|wǒ jiā fùjìn yǒu yí ge gōngyuán."
    ]
   },
   {
    "k": "dien",
    "l": 2,
    "w": "未必",
    "o": [
     "顿时",
     "不料"
    ]
   },
   {
    "k": "dien",
    "l": 7,
    "w": "一旦",
    "o": [
     "至于",
     "与其"
    ]
   }
  ]
 },
 {
  "id": "h6hk-14",
  "t": "Người gọi cứu hỏa",
  "hz": "消防员的一天",
  "chu": "Nghề nghiệp",
  "sit": "Tiểu Văn phỏng vấn một lính cứu hỏa sau vụ cháy kho hàng.",
  "goal": "Đặt câu hỏi phỏng vấn, kể lại sự việc theo thứ tự, nói về nỗi sợ và trách nhiệm.",
  "who": {
   "A": "Tiểu Văn",
   "B": "Lính cứu hỏa"
  },
  "lines": [
   "A|凌晨 那 场 大 火， 你们 用 了 多 长 时间 才 控制 住？|língchén nà chǎng dà huǒ, nǐmen yòngle duō cháng shíjiān cái kòngzhì zhù?|Trận cháy lớn rạng sáng, các anh mất bao lâu mới khống chế được?",
   "B|三 点 十分 接 到 报警， 六 分钟 后 到达 现场， 扑灭 大 火 大概 用 了 两 个 钟头。|sān diǎn shífēn jiē dào bàojǐng, liù fēnzhōng hòu dàodá xiànchǎng, pūmiè dà huǒ dàgài yòngle liǎng ge zhōngtóu.|Ba giờ mười nhận tin báo, sáu phút sau đến hiện trường, dập tắt đám cháy mất khoảng hai tiếng.",
   "A|听说 里面 存放 着 大量 酒精， 当时 情况 是不是 特别 危险？|tīngshuō lǐmiàn cúnfàngzhe dàliàng jiǔjīng, dāngshí qíngkuàng shìbushì tèbié wēixiǎn?|Nghe nói bên trong chứa lượng lớn cồn, lúc đó có phải rất nguy hiểm không?",
   "B|是 的， 随时 都 可能 爆炸。 我们 先 往 四周 喷 水 降温， 再 派 人 进去 搜 救。|shì de, suíshí dōu kěnéng bàozhà. wǒmen xiān wǎng sìzhōu pēn shuǐ jiàngwēn, zài pài rén jìnqu sōu jiù.|Vâng, lúc nào cũng có thể nổ. Chúng tôi phun nước hạ nhiệt xung quanh trước rồi mới cử người vào tìm cứu.",
   "A|您 是 第 一 个 冲 进去 的， 那 一 刻 心里 在 想 什么？|nín shì dì yī ge chōng jìnqu de, nà yí kè xīnlǐ zài xiǎng shénme?|Anh là người đầu tiên xông vào, khoảnh khắc ấy anh nghĩ gì?",
   "B|其实 什么 也 来不及 想， 只 记得 队长 的 命令： 先 救 人， 后 救 火。|qíshí shénme yě láibují xiǎng, zhǐ jìde duìzhǎng de mìnglìng: xiān jiù rén, hòu jiù huǒ.|Thật ra chẳng kịp nghĩ gì, chỉ nhớ lệnh của đội trưởng: cứu người trước, chữa cháy sau.",
   "A|您 不 害怕 吗？|nín bú hàipà ma?|Anh không sợ ạ?",
   "B|怎么 会 不 怕？ 不过 穿 上 这 身 衣服， 别人 往 外 逃， 我们 就 得 往 里 走。|zěnme huì bú pà? búguò chuān shang zhè shēn yīfu, biéren wǎng wài táo, wǒmen jiù děi wǎng lǐ zǒu.|Sao lại không sợ? Nhưng mặc bộ đồ này vào, người ta chạy ra thì chúng tôi phải đi vào.",
   "A|最后 救 出 了 几 个 人？|zuìhòu jiù chūle jǐ ge rén?|Cuối cùng cứu được mấy người ạ?",
   "B|两 名 值班 的 工人， 一 个 中毒， 已经 叫 不 醒 了， 好 在 及时 送 到 了 医院， 已经 脱 离 危险。|liǎng míng zhíbān de gōngrén, yí ge zhòngdú, yǐjīng jiào bù xǐng le, hǎo zài jíshí sòng dàole yīyuàn, yǐjīng tuō lí wēixiǎn.|Hai công nhân trực, một người ngộ độc, gọi không tỉnh, may mà đưa đến bệnh viện kịp, đã qua cơn nguy hiểm.",
   "A|您 家里 人 知道 这些 吗？|nín jiālǐ rén zhīdào zhèxiē ma?|Người nhà anh có biết những chuyện này không?",
   "B|我 只 告诉 他们， 昨天 夜 里 值班， 一切 正常。|wǒ zhǐ gàosu tāmen, zuótiān yè li zhíbān, yíqiè zhèngcháng.|Tôi chỉ nói với họ, đêm qua trực, mọi thứ bình thường.",
   "A|那 这 篇 报道 发表 以后， 他们 恐怕 就 都 知道 了。|nà zhè piān bàodào fābiǎo yǐhòu, tāmen kǒngpà jiù dōu zhīdào le.|Vậy bài báo này đăng lên xong, e là họ sẽ biết hết rồi."
  ],
  "gram": [
   {
    "t": "怎么 会 不……: sao lại không",
    "x": "怎么 会 不 怕？ Câu hỏi tu từ, ý là có sợ."
   },
   {
    "t": "好 在: may mà",
    "x": "好 在 及时 送 到 了 医院. Nêu điều may trong việc xấu."
   },
   {
    "t": "往 + phương hướng + động từ",
    "x": "别人 往 外 逃， 我们 就 得{děi}往 里{lǐ}走. Hai hướng đối nhau làm câu mạnh hơn."
   }
  ],
  "ex": [
   {
    "k": "nghe",
    "q": "Dập lửa mất bao lâu?",
    "o": [
     "Khoảng hai tiếng",
     "Sáu phút",
     "Cả đêm"
    ],
    "e": [
     1
    ]
   },
   {
    "k": "nghe",
    "q": "Mệnh lệnh của đội trưởng là gì?",
    "o": [
     "Cứu người trước, chữa cháy sau",
     "Chờ thêm xe nước",
     "Bảo vệ hàng hóa"
    ],
    "e": [
     5
    ]
   },
   {
    "k": "nghe",
    "q": "Anh nói gì với người nhà?",
    "o": [
     "Tối qua trực bình thường",
     "Kể lại mọi chuyện",
     "Bảo họ đọc báo"
    ],
    "e": [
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
    "l": 6,
    "o": [
     "我 家 有 三 口 人。|wǒ jiā yǒu sān kǒu rén.",
     "医院 离 这儿 不 远。|yīyuàn lí zhèr bù yuǎn."
    ]
   },
   {
    "k": "dien",
    "l": 3,
    "w": "随时",
    "o": [
     "往年",
     "从未"
    ]
   },
   {
    "k": "dien",
    "l": 9,
    "w": "及时",
    "o": [
     "难免",
     "一向"
    ]
   }
  ]
 },
 {
  "id": "h6hk-15",
  "t": "Sách cũ gửi lên vùng núi",
  "hz": "旧书的旅行",
  "chu": "Thiện nguyện",
  "sit": "Tiểu Văn rủ Đại Minh quyên góp sách cho một trường ở vùng núi.",
  "goal": "Kêu gọi và giải thích một việc thiện nguyện, chỉ ra điều cần tránh, phân công.",
  "who": {
   "A": "Tiểu Văn",
   "B": "Đại Minh"
  },
  "lines": [
   "A|我们 单位 在 给 山区 的 学校 收集 图书， 你 也 来 参加 吧。|wǒmen dānwèi zài gěi shānqū de xuéxiào shōují túshū, nǐ yě lái cānjiā ba.|Cơ quan mình đang quyên sách cho trường ở vùng núi, cậu cũng tham gia đi.",
   "B|好 啊， 我 家 正好 有 很 多 旧 杂志， 全 捐 出去。|hǎo a, wǒ jiā zhènghǎo yǒu hěn duō jiù zázhì, quán juān chūqu.|Được chứ, nhà mình đúng lúc có nhiều tạp chí cũ, quyên hết.",
   "A|等 等， 公益 不 是 清理 垃圾。 那边 的 老师 说， 去年 收到 的 书 一半 都 用 不 上。|děng deng, gōngyì bú shì qīnglǐ lājī. nàbian de lǎoshī shuō, qùnián shōudào de shū yíbàn dōu yòng bu shàng.|Khoan, làm từ thiện không phải dọn rác. Thầy cô trên đó nói một nửa số sách nhận năm ngoái không dùng được.",
   "B|为什么？ 书 不 都 是 有用 的 吗？|wèishénme? shū bù dōu shì yǒuyòng de ma?|Vì sao? Sách chẳng phải đều có ích sao?",
   "A|有的 是 教 人 炒股 的， 有的 连 封 面 都 没 了， 孩子 们 怎么 看？|yǒude shì jiāo rén chǎogǔ de, yǒude lián fēng miàn dōu méi le, háizimen zěnme kàn?|Có cuốn dạy chơi chứng khoán, có cuốn mất cả bìa, trẻ con đọc sao được?",
   "B|这么 说， 得 先 了解 人家 缺 什么。|zhème shuō, děi xiān liǎojiě rénjia quē shénme.|Nói vậy thì phải tìm hiểu người ta thiếu gì trước đã.",
   "A|对。 他们 列 了 一 份 清 单， 最 迫切 的 是 童话、 科普 和 字典。|duì. tāmen lièle yí fèn qīng dān, zuì pòqiè de shì tónghuà, kēpǔ hé zìdiǎn.|Đúng. Họ lập một danh sách, cần nhất là truyện cổ tích, sách phổ biến khoa học và từ điển.",
   "B|童话 我 有 一 整 套， 保存 得 跟 崭新 的 一样， 就是 有点儿 舍不得。|tónghuà wǒ yǒu yì zhěng tào, bǎocún de gēn zhǎnxīn de yíyàng, jiùshì yǒudiǎnr shěbude.|Truyện cổ tích mình có cả bộ, giữ gìn như mới tinh, chỉ là hơi tiếc.",
   "A|那 就 在 第 一 页 写 几 句 话 吧， 让 孩子 们 知道 这 本 书 从 哪儿 来。|nà jiù zài dì yī yè xiě jǐ jù huà ba, ràng háizimen zhīdào zhè běn shū cóng nǎr lái.|Vậy viết mấy câu ở trang đầu đi, để bọn trẻ biết cuốn sách từ đâu đến.",
   "B|这个 想法 真 好， 好像 书 也 有 了 自己 的 旅程。|zhège xiǎngfǎ zhēn hǎo, hǎoxiàng shū yě yǒule zìjǐ de lǚchéng.|Ý này hay thật, như thể sách cũng có hành trình của riêng nó.",
   "A|周 六 我们 在 仓库 分类、 消毒， 还 缺 人 手， 你 能 来 帮忙 吗？|zhōu liù wǒmen zài cāngkù fēnlèi, xiāodú, hái quē rén shǒu, nǐ néng lái bāngmáng ma?|Thứ bảy bọn mình phân loại, khử trùng ở kho, còn thiếu người, cậu đến giúp được không?",
   "B|没 问题， 我 再 叫 上 两 个 同事。 运费 够 不够？|méi wèntí, wǒ zài jiào shang liǎng ge tóngshì. yùnfèi gòu búgòu?|Không vấn đề, mình rủ thêm hai đồng nghiệp. Tiền vận chuyển đủ không?",
   "A|运输 公司 听说 以后， 主动 承担 了 全部 费用。 你 看， 好 心 也 会 传染。|yùnshū gōngsī tīngshuō yǐhòu, zhǔdòng chéngdānle quánbù fèiyong. nǐ kàn, hǎo xīn yě huì chuánrǎn.|Công ty vận tải nghe chuyện liền chủ động chịu toàn bộ chi phí. Cậu thấy đấy, lòng tốt cũng lây lan."
  ],
  "gram": [
   {
    "t": "不 都 是……吗: chẳng phải đều… sao",
    "x": "书 不 都 是 有用 的 吗？ Hỏi lại vì ngạc nhiên."
   },
   {
    "t": "这么 说: nói vậy thì",
    "x": "这么 说， 得{děi}先 了解 人家 缺 什么. Rút ra kết luận từ lời người kia."
   },
   {
    "t": "跟……一样: y như",
    "x": "保存 得 跟 崭新 的 一样. Dùng sau 得 để tả mức độ."
   }
  ],
  "ex": [
   {
    "k": "nghe",
    "q": "Vì sao nhiều sách năm ngoái không dùng được?",
    "o": [
     "Nội dung không hợp hoặc sách hỏng",
     "Sách đến muộn",
     "Sách quá nặng"
    ],
    "e": [
     4
    ]
   },
   {
    "k": "nghe",
    "q": "Trường cần gì nhất?",
    "o": [
     "Truyện cổ tích, sách khoa học, từ điển",
     "Tạp chí",
     "Máy tính"
    ],
    "e": [
     6
    ]
   },
   {
    "k": "nghe",
    "q": "Ai trả tiền vận chuyển?",
    "o": [
     "Công ty vận tải",
     "Tiểu Văn",
     "Nhà trường"
    ],
    "e": [
     12
    ]
   },
   {
    "k": "xep",
    "from": 6,
    "n": 4
   },
   {
    "k": "dap",
    "l": 11,
    "o": [
     "仓库 在 学校 后面。|cāngkù zài xuéxiào hòumiàn.",
     "我 最 喜欢 看 科普 节目。|wǒ zuì xǐhuan kàn kēpǔ jiémù."
    ]
   },
   {
    "k": "dien",
    "l": 6,
    "w": "迫切",
    "o": [
     "罕见",
     "均匀"
    ]
   },
   {
    "k": "dien",
    "l": 7,
    "w": "崭新",
    "o": [
     "薄弱",
     "多余"
    ]
   }
  ]
 }
];
