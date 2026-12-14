/* Hội thoại HSK 3 (js/luyen-hsk2.js). Tự soạn cho web này, CHƯA CÓ NGƯỜI BẢN NGỮ DUYỆT.
   Chỉ dùng thẻ HSK 1, HSK 2, HSK 3 và từ mở rộng đã khai trong data-mo-rong.js
   (kiểm tra: python3 tools/kiem-tra-luyen-hsk2.py --cap 3). Mỗi hội thoại dùng ít nhất 6 thẻ HSK 3.
   Cấu trúc giống data-hoithoai-hsk2.js:
   id: mã bài, không đổi sau khi phát hành (tiến độ lưu theo mã).
   who: tên vai. lines: "vai|chữ (cách theo từ)|pinyin|nghĩa".
   gram: điểm ngữ pháp đáng chú ý (t tiêu đề, x giải thích).
   ex: bài luyện.
     nghe: q câu hỏi, o lựa chọn (đúng đứng đầu), e các câu chứa đáp án (đếm từ 0).
     dap:  chọn câu đáp cho câu l; đáp án đúng là câu l+1; o là các câu sai "chữ|pinyin".
     dien: điền từ w vào câu l; o là các từ sai.
     xep:  sắp xếp n câu bắt đầu từ câu from. */
window.DIALOGS3 = [
 {
  id: 'h3hk-01', t: 'Đón bạn ở sân bay', hz: '在机场', chu: 'Đi lại',
  sit: 'Đại Minh ra sân bay đón Tiểu Văn. Tiểu Văn đợi mãi không thấy vali của mình.',
  goal: 'Chào khi đón bạn, nói đồ bị thất lạc, tả đồ vật, nhờ quầy phục vụ giúp.',
  who: {A: 'Đại Minh', B: 'Tiểu Văn', C: 'Nhân viên'},
  lines: [
   'A|小文， 这儿！ 好久 不见！|Xiǎowén, zhèr! hǎojiǔ bú jiàn!|Tiểu Văn, ở đây! Lâu quá không gặp!',
   'B|大明！ 你 来 接 我， 太 谢谢 你 了。 飞机 晚点 了， 你 等 了 很 久 吧？|Dàmíng! nǐ lái jiē wǒ, tài xièxie nǐ le. fēijī wǎndiǎn le, nǐ děng le hěn jiǔ ba?|Đại Minh! Cậu ra đón tớ, cảm ơn cậu quá. Máy bay bị trễ, cậu đợi lâu rồi phải không?',
   'A|没 等 多 久， 我 也 刚 到。 你 的 行李 呢？|méi děng duō jiǔ, wǒ yě gāng dào. nǐ de xíngli ne?|Không lâu đâu, tớ cũng vừa mới đến. Hành lý của cậu đâu?',
   'B|我 的 箱子 还 没 出来。 别人 的 箱子 都 拿 到 了， 我 有点儿 着急。|wǒ de xiāngzi hái méi chūlái. biérén de xiāngzi dōu ná dào le, wǒ yǒudiǎnr zháojí.|Vali của tớ vẫn chưa ra. Người khác đều lấy được vali rồi, tớ hơi sốt ruột.',
   'A|别 着急， 我们 再 等 一会儿。|bié zháojí, wǒmen zài děng yíhuìr.|Đừng sốt ruột, mình đợi thêm một lát.',
   'B|已经 等 了 二十 分钟 了， 好像 没有 我 的 箱子。 是不是 丢 了？|yǐjīng děng le èrshí fēnzhōng le, hǎoxiàng méiyǒu wǒ de xiāngzi. shì bu shì diū le?|Đợi hai mươi phút rồi, hình như không có vali của tớ. Có phải bị mất rồi không?',
   'A|我们 去 服务台 问 一下 吧。|wǒmen qù fúwùtái wèn yíxià ba.|Mình ra quầy phục vụ hỏi thử đi.',
   'B|您 好， 我 的 箱子 没有 出来， 您 能 帮助 我 吗？|nín hǎo, wǒ de xiāngzi méiyǒu chūlái, nín néng bāngzhù wǒ ma?|Chào chị, vali của tôi không ra, chị giúp tôi được không?',
   'C|请 给 我 看 一下 您 的 护照 和 机票。 您 的 箱子 是 什么 颜色 的？|qǐng gěi wǒ kàn yíxià nín de hùzhào hé jīpiào. nín de xiāngzi shì shénme yánsè de?|Chị cho tôi xem hộ chiếu và vé máy bay. Vali của chị màu gì?',
   'B|是 一 个 黑色 的 大 箱子， 上面 有 我 的 名字 和 电话 号码。|shì yí ge hēisè de dà xiāngzi, shàngmiàn yǒu wǒ de míngzi hé diànhuà hàomǎ.|Là một cái vali to màu đen, trên đó có tên và số điện thoại của tôi.',
   'C|我 查 一下。 您 的 箱子 还 在 北京， 明天 上午 我们 送 到 您 家。|wǒ chá yíxià. nín de xiāngzi hái zài Běijīng, míngtiān shàngwǔ wǒmen sòng dào nín jiā.|Để tôi kiểm tra. Vali của chị vẫn còn ở Bắc Kinh, sáng mai chúng tôi mang đến nhà chị.',
   'B|太 好 了！ 我 以为 箱子 丢 了 呢。 谢谢 您！|tài hǎo le! wǒ yǐwéi xiāngzi diū le ne. xièxie nín!|Tốt quá! Tôi cứ tưởng vali bị mất rồi. Cảm ơn chị!',
   'A|现在 放心 了 吧？ 走， 我 开车 送 你 回家。|xiànzài fàngxīn le ba? zǒu, wǒ kāichē sòng nǐ huíjiā.|Giờ yên tâm rồi chứ? Đi thôi, tớ lái xe đưa cậu về nhà.'
  ],
  gram: [
   {t: '以为: cứ tưởng (thật ra không phải)', x: '我 以为 箱子 丢 了 呢。 Tiểu Văn tưởng vali mất rồi, nhưng thật ra vali chỉ còn ở Bắc Kinh.'},
   {t: '好像: hình như', x: '好像 没有 我 的 箱子。 Nói điều mình đoán, chưa chắc chắn.'},
   {t: '刚: vừa mới', x: '我 也 刚 到。 刚 đứng trước động từ, chỉ việc vừa xảy ra.'}
  ],
  ex: [
   {k: 'nghe', q: 'Vì sao Tiểu Văn sốt ruột?', o: ['Vali của cô ấy chưa ra', 'Máy bay bị trễ', 'Đại Minh đến muộn'], e: [3]},
   {k: 'nghe', q: 'Vali của Tiểu Văn trông thế nào?', o: ['To, màu đen, có tên và số điện thoại', 'Nhỏ, màu đỏ, có tên', 'To, màu trắng, không ghi gì'], e: [9]},
   {k: 'nghe', q: 'Khi nào Tiểu Văn nhận được vali?', o: ['Sáng mai, nhân viên mang đến nhà', 'Chiều nay, ở sân bay', 'Ngày kia, ở Bắc Kinh'], e: [10]},
   {k: 'xep', from: 5, n: 4},
   {k: 'dap', l: 1, o: ['我 也 很 高兴 认识 你。|wǒ yě hěn gāoxìng rènshi nǐ.', '飞机 下午 三 点 起飞。|fēijī xiàwǔ sān diǎn qǐfēi.']},
   {k: 'dien', l: 11, w: '以为', o: ['知道', '希望']},
   {k: 'dien', l: 2, w: '刚', o: ['再', '还']}
  ]
 },
 {
  id: 'h3hk-02', t: 'Gọi món ở quán', hz: '点菜', chu: 'Ăn uống',
  sit: 'Đại Minh mời Tiểu Văn đi ăn ở một quán. Hai người xem thực đơn và gọi món.',
  goal: 'Mời người khác chọn món, hỏi món nổi tiếng, gọi đồ uống, hỏi thời gian chờ.',
  who: {A: 'Đại Minh', B: 'Tiểu Văn', C: 'Phục vụ'},
  lines: [
   'C|欢迎！ 两 位 吗？ 这 是 菜单。|huānyíng! liǎng wèi ma? zhè shì càidān.|Xin chào! Hai người ạ? Đây là thực đơn.',
   'A|谢谢。 小文， 今天 我 请客， 你 想 吃 什么 就 点 什么。|xièxie. Xiǎowén, jīntiān wǒ qǐngkè, nǐ xiǎng chī shénme jiù diǎn shénme.|Cảm ơn. Tiểu Văn, hôm nay tớ mời, cậu muốn ăn gì thì gọi nấy.',
   'B|你 太 客气 了！ 这 家 饭馆 什么 菜 最 有名？|nǐ tài kèqi le! zhè jiā fànguǎn shénme cài zuì yǒumíng?|Cậu khách sáo quá! Quán này món nào nổi tiếng nhất?',
   'C|我们 的 鱼 和 鸡 都 很 有名， 又 好吃 又 不 贵。|wǒmen de yú hé jī dōu hěn yǒumíng, yòu hǎochī yòu bú guì.|Cá và gà của quán đều nổi tiếng, vừa ngon vừa không đắt.',
   'B|大明， 你 喜欢 吃 鱼 还是 鸡？|Dàmíng, nǐ xǐhuan chī yú háishi jī?|Đại Minh, cậu thích ăn cá hay gà?',
   'A|我 什么 都 喜欢 吃。 鱼 和 鸡 我们 都 要 吧。|wǒ shénme dōu xǐhuan chī. yú hé jī wǒmen dōu yào ba.|Món gì tớ cũng thích. Cá và gà mình gọi cả hai nhé.',
   'C|好 的。 你们 喝 什么 饮料？|hǎo de. nǐmen hē shénme yǐnliào?|Vâng. Hai người uống gì ạ?',
   'B|我 不 喝 饮料， 喝 茶 就 可以 了。|wǒ bù hē yǐnliào, hē chá jiù kěyǐ le.|Tôi không uống nước ngọt, uống trà là được rồi.',
   'A|我 也 喝 茶。 请问， 菜 要 等 多 长 时间？|wǒ yě hē chá. qǐngwèn, cài yào děng duō cháng shíjiān?|Tôi cũng uống trà. Xin hỏi, món ăn phải đợi bao lâu?',
   'C|大概 十五 分钟。 你们 先 喝 茶， 菜 一 好 我 就 送 过来。|dàgài shíwǔ fēnzhōng. nǐmen xiān hē chá, cài yì hǎo wǒ jiù sòng guòlái.|Khoảng mười lăm phút. Hai người uống trà trước, món xong là tôi mang ra ngay.',
   'B|大明， 这 家 饭馆 的 环境 挺 好 的， 很 安静。|Dàmíng, zhè jiā fànguǎn de huánjìng tǐng hǎo de, hěn ānjìng.|Đại Minh, không gian quán này khá đẹp, rất yên tĩnh.',
   'A|是 啊， 我 上 个 星期 和 同事 来 过 一 次， 我们 都 很 满意。|shì a, wǒ shàng ge xīngqī hé tóngshì lái guo yí cì, wǒmen dōu hěn mǎnyì.|Ừ, tuần trước tớ đến đây một lần với đồng nghiệp, mọi người đều rất hài lòng.',
   'B|下次 我 请客， 我们 再 来 这儿 吃。|xiàcì wǒ qǐngkè, wǒmen zài lái zhèr chī.|Lần sau tớ mời, chúng mình lại đến đây ăn.'
  ],
  gram: [
   {t: 'Muốn + V + 什么 + 就 + V + 什么', x: '你 想 吃 什么 就 点 什么。 Muốn ăn gì thì gọi nấy: hai chữ 什么 chỉ cùng một thứ.'},
   {t: '又 A 又 B: vừa A vừa B', x: '又 好吃 又 不 贵。 Hai đặc điểm cùng có một lúc.'},
   {t: '一 … 就 …: hễ … là …', x: '菜 一 好 我 就 送 过来。 Việc sau xảy ra ngay sau việc trước.'}
  ],
  ex: [
   {k: 'nghe', q: 'Hôm nay ai mời?', o: ['Đại Minh', 'Tiểu Văn', 'Hai người chia nhau trả'], e: [1]},
   {k: 'nghe', q: 'Theo phục vụ, món cá và gà của quán thế nào?', o: ['Ngon và không đắt', 'Ngon nhưng hơi đắt', 'Phải đợi rất lâu'], e: [3]},
   {k: 'nghe', q: 'Món ăn phải đợi khoảng bao lâu?', o: ['Khoảng 15 phút', 'Khoảng 5 phút', 'Khoảng 50 phút'], e: [9]},
   {k: 'xep', from: 0, n: 4},
   {k: 'dap', l: 8, o: ['我们 有 鱼 和 鸡。|wǒmen yǒu yú hé jī.', '我们 的 饭馆 很 安静。|wǒmen de fànguǎn hěn ānjìng.']},
   {k: 'dien', l: 10, w: '挺', o: ['又', '才']},
   {k: 'dien', l: 11, w: '满意', o: ['着急', '客气']}
  ]
 },
 {
  id: 'h3hk-03', t: 'Thăm nhà mới', hz: '新家', chu: 'Nhà cửa',
  sit: 'Đại Minh vừa chuyển nhà. Tiểu Văn hỏi về nhà mới và khu nhà.',
  goal: 'Hỏi và tả nhà ở: tầng, môi trường, đi lại, đồ dùng trong nhà; rủ bạn đi mua đồ.',
  who: {A: 'Tiểu Văn', B: 'Đại Minh'},
  lines: [
   'A|大明， 听说 你 搬家 了？ 新 家 怎么样？|Dàmíng, tīngshuō nǐ bānjiā le? xīn jiā zěnmeyàng?|Đại Minh, nghe nói cậu chuyển nhà rồi à? Nhà mới thế nào?',
   'B|挺 好 的。 上 个 星期 才 搬 过来， 东西 还 没 放 好。|tǐng hǎo de. shàng ge xīngqī cái bān guòlái, dōngxi hái méi fàng hǎo.|Khá tốt. Tuần trước mới chuyển tới, đồ đạc vẫn chưa sắp xong.',
   'A|你 家 在 几 层？|nǐ jiā zài jǐ céng?|Nhà cậu ở tầng mấy?',
   'B|在 十二 层， 有 电梯， 很 方便。|zài shí\'èr céng, yǒu diàntī, hěn fāngbiàn.|Ở tầng mười hai, có thang máy, rất tiện.',
   'A|这个 小区 的 环境 怎么样？|zhège xiǎoqū de huánjìng zěnmeyàng?|Môi trường khu nhà này thế nào?',
   'B|环境 很 好。 楼下 有 一 个 小 花园， 早上 很 多 老人 在 那儿 锻炼 身体。|huánjìng hěn hǎo. lóuxià yǒu yí ge xiǎo huāyuán, zǎoshang hěn duō lǎorén zài nàr duànliàn shēntǐ.|Môi trường rất tốt. Dưới nhà có một khu vườn nhỏ, buổi sáng nhiều người già tập thể dục ở đó.',
   'A|坐 地铁 方便 吗？|zuò dìtiě fāngbiàn ma?|Đi tàu điện ngầm có tiện không?',
   'B|很 方便， 走路 五 分钟 就 到。 附近 还 有 银行 和 超市。|hěn fāngbiàn, zǒulù wǔ fēnzhōng jiù dào. fùjìn hái yǒu yínháng hé chāoshì.|Rất tiện, đi bộ năm phút là đến. Gần đó còn có ngân hàng và siêu thị.',
   'A|家 里 有 空调 和 洗衣机 吗？|jiā li yǒu kōngtiáo hé xǐyījī ma?|Trong nhà có điều hòa và máy giặt không?',
   'B|都 有。 可是 冰箱 有点儿 旧， 我 想 换 一 个 新 的。|dōu yǒu. kěshì bīngxiāng yǒudiǎnr jiù, wǒ xiǎng huàn yí ge xīn de.|Có đủ. Nhưng tủ lạnh hơi cũ, tớ muốn đổi cái mới.',
   'A|你 一 个 人 打扫 这么 大 的 房子， 累 不 累？|nǐ yí ge rén dǎsǎo zhème dà de fángzi, lèi bu lèi?|Cậu dọn một mình căn nhà rộng thế này, có mệt không?',
   'B|有点儿 累。 这个 周末 你 有 时间 吗？ 咱们 一起 去 买 冰箱 吧。|yǒudiǎnr lèi. zhège zhōumò nǐ yǒu shíjiān ma? zánmen yìqǐ qù mǎi bīngxiāng ba.|Hơi mệt. Cuối tuần này cậu có rảnh không? Mình cùng đi mua tủ lạnh nhé.',
   'A|好 啊。 买 完 冰箱， 我 帮 你 一起 打扫。|hǎo a. mǎi wán bīngxiāng, wǒ bāng nǐ yìqǐ dǎsǎo.|Được thôi. Mua tủ lạnh xong, tớ giúp cậu dọn dẹp.'
  ],
  gram: [
   {t: '挺 … 的: khá …', x: '挺 好 的。 Nhẹ hơn 很, hay dùng khi nói chuyện.'},
   {t: '才: mới (muộn hơn, ít hơn mình nghĩ)', x: '上 个 星期 才 搬 过来。 Mới chuyển tới tuần trước, nên đồ đạc chưa sắp xong.'},
   {t: 'Câu hỏi A 不 A', x: '累 不 累？ Hỏi có mệt hay không. Chữ 不 ở giữa đọc nhẹ.'}
  ],
  ex: [
   {k: 'nghe', q: 'Đại Minh chuyển đến nhà mới khi nào?', o: ['Tuần trước', 'Hôm qua', 'Tháng trước'], e: [1]},
   {k: 'nghe', q: 'Nhà Đại Minh ở tầng mấy?', o: ['Tầng 12', 'Tầng 2', 'Tầng 10'], e: [3]},
   {k: 'nghe', q: 'Đại Minh muốn đổi đồ gì?', o: ['Tủ lạnh', 'Điều hòa', 'Máy giặt'], e: [9]},
   {k: 'xep', from: 8, n: 4},
   {k: 'dap', l: 2, o: ['我 家 有 三 个 人。|wǒ jiā yǒu sān ge rén.', '我 是 坐 电梯 上来 的。|wǒ shì zuò diàntī shànglái de.']},
   {k: 'dien', l: 0, w: '听说', o: ['觉得', '告诉']},
   {k: 'dien', l: 5, w: '锻炼', o: ['打扫', '换']}
  ]
 },
 {
  id: 'h3hk-04', t: 'Đổi phòng khách sạn', hz: '在宾馆', chu: 'Du lịch',
  sit: 'Điều hòa trong phòng khách sạn của Đại Minh bị hỏng. Anh xuống quầy lễ tân xin đổi phòng.',
  goal: 'Báo đồ trong phòng bị hỏng, xin đổi phòng, so sánh hai phòng, hỏi chi phí, nhờ chuyển hành lý.',
  who: {A: 'Đại Minh', B: 'Lễ tân'},
  lines: [
   'A|你好， 我 是 昨天 住 进来 的， 我 的 房间 是 一 二 零 八。|nǐ hǎo, wǒ shì zuótiān zhù jìnlái de, wǒ de fángjiān shì yāo èr líng bā.|Chào chị, tôi nhận phòng hôm qua, phòng của tôi là 1208.',
   'B|您 好， 有 什么 需要 帮助 的 吗？|nín hǎo, yǒu shénme xūyào bāngzhù de ma?|Chào anh, anh cần giúp gì ạ?',
   'A|我 的 房间 空调 坏 了， 晚上 热 得 睡 不 着。|wǒ de fángjiān kōngtiáo huài le, wǎnshang rè de shuì bu zháo.|Điều hòa phòng tôi bị hỏng, buổi tối nóng quá không ngủ được.',
   'B|真 对不起！ 我们 马上 让 人 去 检查 一下。|zhēn duìbuqǐ! wǒmen mǎshàng ràng rén qù jiǎnchá yíxià.|Thật xin lỗi anh! Chúng tôi cho người lên kiểm tra ngay.',
   'A|我 下午 要 出去 开会， 能 不 能 给 我 换 一 个 房间？|wǒ xiàwǔ yào chūqù kāihuì, néng bu néng gěi wǒ huàn yí ge fángjiān?|Chiều nay tôi phải ra ngoài họp, chị đổi cho tôi phòng khác được không?',
   'B|可以。 十二 层 的 房间 都 有 人 住 了， 十五 层 还 有 一 个， 您 看 可以 吗？|kěyǐ. shí\'èr céng de fángjiān dōu yǒu rén zhù le, shíwǔ céng hái yǒu yí ge, nín kàn kěyǐ ma?|Được ạ. Các phòng tầng 12 đều có người ở rồi, tầng 15 còn một phòng, anh thấy được không?',
   'A|十五 层 的 房间 跟 我 现在 的 房间 一样 大 吗？|shíwǔ céng de fángjiān gēn wǒ xiànzài de fángjiān yíyàng dà ma?|Phòng tầng 15 có rộng bằng phòng tôi đang ở không?',
   'B|比 您 的 房间 还 大 一点儿， 而且 能 看见 海。|bǐ nín de fángjiān hái dà yìdiǎnr, érqiě néng kànjiàn hǎi.|Còn rộng hơn phòng của anh một chút, hơn nữa nhìn ra được biển.',
   'A|太 好 了！ 要 不 要 再 加 钱？|tài hǎo le! yào bu yào zài jiā qián?|Tốt quá! Có phải trả thêm tiền không?',
   'B|不用， 这 是 我们 的 问题。 请 给 我 您 的 护照， 我 帮 您 换 一下。|búyòng, zhè shì wǒmen de wèntí. qǐng gěi wǒ nín de hùzhào, wǒ bāng nín huàn yíxià.|Không cần ạ, đây là lỗi của chúng tôi. Anh đưa tôi hộ chiếu, tôi đổi phòng giúp anh.',
   'A|好 的。 我 的 行李 还 在 一 二 零 八， 怎么办？|hǎo de. wǒ de xíngli hái zài yāo èr líng bā, zěnmebàn?|Vâng. Hành lý của tôi vẫn ở phòng 1208, làm thế nào đây?',
   'B|别 担心， 您 去 开会 吧， 我们 会 把 您 的 行李 送 到 新 房间。|bié dānxīn, nín qù kāihuì ba, wǒmen huì bǎ nín de xíngli sòng dào xīn fángjiān.|Anh đừng lo, anh cứ đi họp, chúng tôi sẽ chuyển hành lý của anh sang phòng mới.',
   'A|你们 的 服务 真 好， 我 很 满意。 谢谢！|nǐmen de fúwù zhēn hǎo, wǒ hěn mǎnyì. xièxie!|Dịch vụ ở đây tốt thật, tôi rất hài lòng. Cảm ơn chị!',
   'B|不客气， 欢迎 您 下次 再 来 我们 宾馆！|bú kèqi, huānyíng nín xiàcì zài lái wǒmen bīnguǎn!|Không có gì ạ, lần sau mời anh lại đến khách sạn chúng tôi!'
  ],
  gram: [
   {t: 'A 跟 B 一样 + tính từ', x: '十五 层 的 房间 跟 我 现在 的 房间 一样 大 吗？ So sánh A và B ngang nhau.'},
   {t: 'A 比 B 还 + tính từ', x: '比 您 的 房间 还 大 一点儿。 A còn … hơn B.'},
   {t: '把 + đồ vật + 送 到 + nơi', x: '我们 会 把 您 的 行李 送 到 新 房间。 Nói làm gì với đồ vật và đưa nó đến đâu.'}
  ],
  ex: [
   {k: 'nghe', q: 'Phòng của Đại Minh có vấn đề gì?', o: ['Điều hòa bị hỏng', 'Phòng quá nhỏ', 'Không nhìn thấy biển'], e: [2]},
   {k: 'nghe', q: 'Phòng mới ở tầng mấy?', o: ['Tầng 15', 'Tầng 12', 'Tầng 5'], e: [5]},
   {k: 'nghe', q: 'Ai chuyển hành lý sang phòng mới?', o: ['Nhân viên khách sạn', 'Đại Minh tự chuyển', 'Bạn của Đại Minh'], e: [11]},
   {k: 'xep', from: 4, n: 4},
   {k: 'dap', l: 8, o: ['您 的 房间 能 看见 海。|nín de fángjiān néng kànjiàn hǎi.', '我们 宾馆 有 十五 层。|wǒmen bīnguǎn yǒu shíwǔ céng.']},
   {k: 'dien', l: 6, w: '一样', o: ['比较', '特别']},
   {k: 'dien', l: 7, w: '而且', o: ['如果', '虽然']}
  ]
 },
 {
  id: 'h3hk-05', t: 'Đi tàu cao tốc', hz: '坐高铁', chu: 'Đi lại',
  sit: 'Tiểu Văn và Đại Minh đi tàu cao tốc về Bắc Kinh. Hai người vào ga rồi nói chuyện trên tàu.',
  goal: 'Nói về giờ tàu, vé, số toa; hỏi chuyện ăn uống trên tàu; nhắc bạn làm việc cần làm.',
  who: {A: 'Tiểu Văn', B: 'Đại Minh'},
  lines: [
   'A|大明， 快 一点儿！ 还有 十 分钟 高铁 就 要 开 了。|Dàmíng, kuài yìdiǎnr! háiyǒu shí fēnzhōng gāotiě jiù yào kāi le.|Đại Minh, nhanh lên! Còn mười phút nữa là tàu chạy rồi.',
   'B|别 急， 检票 的 地方 就 在 前面。|bié jí, jiǎnpiào de dìfang jiù zài qiánmiàn.|Đừng vội, chỗ soát vé ở ngay phía trước.',
   'A|我们 的 车票 呢？ 你 带 了 吗？|wǒmen de chēpiào ne? nǐ dài le ma?|Vé tàu của chúng mình đâu? Cậu mang chưa?',
   'B|现在 不用 纸 车票 了， 刷 护照 就 可以 进去。|xiànzài búyòng zhǐ chēpiào le, shuā hùzhào jiù kěyǐ jìnqù.|Giờ không cần vé giấy nữa, quẹt hộ chiếu là vào được.',
   'A|太 方便 了。 我们 坐 几 号 车？|tài fāngbiàn le. wǒmen zuò jǐ hào chē?|Tiện quá. Chúng mình ngồi toa số mấy?',
   'B|五 号 车， 七 号 和 八 号。|wǔ hào chē, qī hào hé bā hào.|Toa số 5, ghế số 7 và số 8.',
   'A|高铁 上 真 安静。 我 有点儿 饿 了， 车上 能 买 吃 的 吗？|gāotiě shang zhēn ānjìng. wǒ yǒudiǎnr è le, chēshang néng mǎi chī de ma?|Trên tàu yên tĩnh thật. Tớ hơi đói rồi, trên tàu mua được đồ ăn không?',
   'B|能。 还 可以 用 手机 点 外卖， 车 到 下 一 站， 外卖 就 送 到 车上。|néng. hái kěyǐ yòng shǒujī diǎn wàimài, chē dào xià yí zhàn, wàimài jiù sòng dào chēshang.|Được. Còn có thể đặt đồ ăn bằng điện thoại, tàu đến ga sau là đồ ăn được đưa lên tàu.',
   'A|真的 吗？ 如果 能 点 外卖， 我 就 不 买 车上 的 饭 了。|zhēnde ma? rúguǒ néng diǎn wàimài, wǒ jiù bù mǎi chēshang de fàn le.|Thật à? Nếu đặt được đồ ăn ngoài thì tớ không mua cơm trên tàu nữa.',
   'B|你 看， 外面 下雨 了。 高铁 开 得 越 来 越 快 了。|nǐ kàn, wàimiàn xiàyǔ le. gāotiě kāi de yuè lái yuè kuài le.|Cậu nhìn kìa, bên ngoài mưa rồi. Tàu chạy càng lúc càng nhanh.',
   'A|我们 几 点 到 北京？|wǒmen jǐ diǎn dào Běijīng?|Mấy giờ chúng mình đến Bắc Kinh?',
   'B|下午 四 点 半。 你 该 给 你 妈妈 打 个 电话 了， 告诉 她 我们 几 点 到。|xiàwǔ sì diǎn bàn. nǐ gāi gěi nǐ māma dǎ ge diànhuà le, gàosu tā wǒmen jǐ diǎn dào.|Bốn rưỡi chiều. Cậu nên gọi điện cho mẹ rồi đấy, báo mẹ mấy giờ mình đến.',
   'A|好， 我 现在 就 打。|hǎo, wǒ xiànzài jiù dǎ.|Ừ, tớ gọi ngay bây giờ.'
  ],
  gram: [
   {t: '如果 … 就 …: nếu … thì …', x: '如果 能 点 外卖， 我 就 不 买 车上 的 饭 了。'},
   {t: '越 来 越 + tính từ: càng lúc càng …', x: '高铁 开 得 越 来 越 快 了。 Mức độ tăng dần theo thời gian.'},
   {t: '该 … 了: đến lúc phải … rồi', x: '你 该 给 你 妈妈 打 个 电话 了。 Nhắc người khác việc đã đến lúc làm.'}
  ],
  ex: [
   {k: 'nghe', q: 'Còn bao lâu nữa thì tàu chạy?', o: ['10 phút', '5 phút', '30 phút'], e: [0]},
   {k: 'nghe', q: 'Hai người vào ga bằng cách nào?', o: ['Quẹt hộ chiếu', 'Đưa vé giấy', 'Quẹt thẻ ngân hàng'], e: [3]},
   {k: 'nghe', q: 'Mấy giờ tàu đến Bắc Kinh?', o: ['4 giờ 30 chiều', '4 giờ chiều', '10 giờ sáng'], e: [11]},
   {k: 'xep', from: 6, n: 4},
   {k: 'dap', l: 10, o: ['我们 坐 五 号 车。|wǒmen zuò wǔ hào chē.', '北京 下雨 了。|Běijīng xiàyǔ le.']},
   {k: 'dien', l: 8, w: '如果', o: ['虽然', '还是']},
   {k: 'dien', l: 11, w: '该', o: ['刚', '比']}
  ]
 },
 {
  id: 'h3hk-06', t: 'Đổi váy ở cửa hàng', hz: '换裙子', chu: 'Mua sắm',
  sit: 'Tiểu Văn mang chiếc váy mua hôm qua quay lại cửa hàng vì váy hơi ngắn.',
  goal: 'Nói lý do muốn đổi hàng, hỏi cỡ và màu khác, so sánh hai món, trả thêm tiền.',
  who: {A: 'Tiểu Văn', B: 'Nhân viên'},
  lines: [
   'B|您 好， 欢迎！ 有 什么 需要 帮助 的 吗？|nín hǎo, huānyíng! yǒu shénme xūyào bāngzhù de ma?|Chào chị, mời chị vào! Chị cần giúp gì không ạ?',
   'A|我 昨天 在 这儿 买 了 一 条 裙子， 回家 一 穿， 有点儿 短。 能 换 一 条 吗？|wǒ zuótiān zài zhèr mǎi le yì tiáo qúnzi, huíjiā yì chuān, yǒudiǎnr duǎn. néng huàn yì tiáo ma?|Hôm qua tôi mua một chiếc váy ở đây, về nhà mặc vào thấy hơi ngắn. Tôi đổi chiếc khác được không?',
   'B|当然 可以。 您 想 换 大 一点儿 的， 还是 换 别的 颜色？|dāngrán kěyǐ. nín xiǎng huàn dà yìdiǎnr de, háishi huàn biéde yánsè?|Tất nhiên là được. Chị muốn đổi cỡ to hơn, hay đổi màu khác?',
   'A|大小 挺 合适 的， 可是 太 短 了。 有 没有 长 一点儿 的？|dàxiǎo tǐng héshì de, kěshì tài duǎn le. yǒu méiyǒu cháng yìdiǎnr de?|Cỡ thì khá vừa, nhưng ngắn quá. Có chiếc nào dài hơn một chút không?',
   'B|有。 这 条 黄色 的 比 您 那 条 长 一点儿， 您 试 一下 吧。|yǒu. zhè tiáo huángsè de bǐ nín nà tiáo cháng yìdiǎnr, nín shì yíxià ba.|Có ạ. Chiếc màu vàng này dài hơn chiếc của chị một chút, chị mặc thử xem.',
   'A|我 穿 黄色 的 不 好看。 还 有 别的 颜色 吗？|wǒ chuān huángsè de bù hǎokàn. hái yǒu biéde yánsè ma?|Tôi mặc màu vàng không đẹp. Còn màu khác không?',
   'B|还 有 一 条 蓝 的， 跟 黄色 的 一样 长。 您 去 那儿 试 一下 吧。|hái yǒu yì tiáo lán de, gēn huángsè de yíyàng cháng. nín qù nàr shì yíxià ba.|Còn một chiếc màu xanh, dài bằng chiếc màu vàng. Chị qua đằng kia thử nhé.',
   'A|这 条 不但 长 一点儿， 而且 颜色 也 好看 极 了。 就 换 这 条 吧。|zhè tiáo búdàn cháng yìdiǎnr, érqiě yánsè yě hǎokàn jí le. jiù huàn zhè tiáo ba.|Chiếc này không những dài hơn một chút mà màu cũng đẹp lắm. Tôi đổi chiếc này nhé.',
   'B|好 的。 蓝 的 比 您 那 条 贵 二十 块， 您 还 需要 再 给 二十 块。|hǎo de. lán de bǐ nín nà tiáo guì èrshí kuài, nín hái xūyào zài gěi èrshí kuài.|Vâng. Chiếc xanh đắt hơn chiếc của chị 20 tệ, chị cần trả thêm 20 tệ.',
   'A|没 问题。 对 了， 那 双 白 鞋 多少 钱？|méi wèntí. duì le, nà shuāng bái xié duōshao qián?|Không sao. À này, đôi giày trắng kia bao nhiêu tiền?',
   'B|二百 块。 这 是 新 到 的， 卖 得 特别 好。 您 要 试 一下 吗？|èrbǎi kuài. zhè shì xīn dào de, mài de tèbié hǎo. nín yào shì yíxià ma?|200 tệ. Đây là hàng mới về, bán rất chạy. Chị có muốn thử không?',
   'A|不用 了， 我 的 鞋 还 不 旧。 今天 我 只 换 裙子。|búyòng le, wǒ de xié hái bú jiù. jīntiān wǒ zhǐ huàn qúnzi.|Thôi không cần, giày của tôi còn chưa cũ. Hôm nay tôi chỉ đổi váy thôi.',
   'B|好 的。 一共 二十 块， 您 刷 卡 还是 用 手机？|hǎo de. yígòng èrshí kuài, nín shuā kǎ háishi yòng shǒujī?|Vâng. Tổng cộng 20 tệ, chị quẹt thẻ hay trả bằng điện thoại?',
   'A|用 手机 吧。 谢谢 你！|yòng shǒujī ba. xièxie nǐ!|Trả bằng điện thoại nhé. Cảm ơn em!'
  ],
  gram: [
   {t: '不但 … 而且 …: không những … mà còn …', x: '这 条 不但 长 一点儿， 而且 颜色 也 好看 极 了。 Hai vế cùng nói điều tốt (hoặc cùng nói điều không tốt).'},
   {t: 'A 跟 B 一样 + tính từ: A … bằng B', x: '蓝 的 跟 黄色 的 一样 长。 So sánh ngang bằng.'},
   {t: 'Tính từ + 极 了: … lắm, … cực kỳ', x: '好看 极 了。 Khẩu ngữ, nói mức độ rất cao.'}
  ],
  ex: [
   {k: 'nghe', q: 'Vì sao Tiểu Văn muốn đổi váy?', o: ['Váy hơi ngắn', 'Váy quá rộng', 'Váy màu xấu'], e: [1]},
   {k: 'nghe', q: 'Cuối cùng Tiểu Văn đổi chiếc váy màu gì?', o: ['Màu xanh lam', 'Màu vàng', 'Màu trắng'], e: [6, 8]},
   {k: 'nghe', q: 'Tiểu Văn phải trả thêm bao nhiêu tiền?', o: ['20 tệ', '200 tệ', 'Không phải trả thêm'], e: [8, 12]},
   {k: 'xep', from: 2, n: 4},
   {k: 'dap', l: 9, o: ['这 双 鞋 太 旧 了。|zhè shuāng xié tài jiù le.', '我 明天 再 来 买。|wǒ míngtiān zài lái mǎi.']},
   {k: 'dien', l: 7, w: '而且', o: ['但是', '所以']},
   {k: 'dien', l: 3, w: '合适', o: ['一共', '决定']}
  ]
 },
 {
  id: 'h3hk-07', t: 'Đi khám bệnh', hz: '看病', chu: 'Sức khỏe',
  sit: 'Đại Minh bị sốt, Tiểu Văn đưa cậu đến bệnh viện. Bác sĩ hỏi bệnh và dặn dò.',
  goal: 'Tả triệu chứng, hỏi có phải nằm viện không, nghe lời dặn của bác sĩ, nói về thói quen sinh hoạt.',
  who: {A: 'Đại Minh', B: 'Tiểu Văn', C: 'Bác sĩ'},
  lines: [
   'B|你 怎么 了？ 你 的 头 很 热， 是不是 发烧 了？|nǐ zěnme le? nǐ de tóu hěn rè, shì bu shì fāshāo le?|Cậu sao thế? Đầu cậu nóng quá, có phải bị sốt rồi không?',
   'A|好像 有点儿 发烧。 昨天 晚上 突然 觉得 很 冷， 头 也 疼。|hǎoxiàng yǒudiǎnr fāshāo. zuótiān wǎnshang tūrán juéde hěn lěng, tóu yě téng.|Hình như hơi sốt. Tối qua tự nhiên thấy rất lạnh, đầu cũng đau.',
   'B|别 担心， 我 带 你 去 医院 看 一下。|bié dānxīn, wǒ dài nǐ qù yīyuàn kàn yíxià.|Đừng lo, tớ đưa cậu đến bệnh viện khám.',
   'C|你 哪儿 不 舒服？|nǐ nǎr bù shūfu?|Cậu thấy khó chịu ở đâu?',
   'A|医生， 我 发烧 了， 头 疼， 耳朵 也 有点儿 疼。|yīshēng, wǒ fāshāo le, tóu téng, ěrduo yě yǒudiǎnr téng.|Thưa bác sĩ, cháu bị sốt, đau đầu, tai cũng hơi đau.',
   'C|我 检查 一下。 你 是 感冒 了。 最近 天气 变化 大， 感冒 的 人 特别 多。|wǒ jiǎnchá yíxià. nǐ shì gǎnmào le. zuìjìn tiānqì biànhuà dà, gǎnmào de rén tèbié duō.|Để tôi khám. Cậu bị cảm rồi. Gần đây thời tiết thay đổi nhiều, người bị cảm rất đông.',
   'A|要 住院 吗？ 下 个 星期 我 还 有 考试 呢。|yào zhùyuàn ma? xià ge xīngqī wǒ hái yǒu kǎoshì ne.|Cháu có phải nằm viện không ạ? Tuần sau cháu còn có bài thi.',
   'C|不用 住院。 你 回家 吃 药， 多 喝 水， 多 休息， 差不多 三 四 天 就 好 了。|búyòng zhùyuàn. nǐ huíjiā chī yào, duō hē shuǐ, duō xiūxi, chàbuduō sān sì tiān jiù hǎo le.|Không cần nằm viện. Cậu về nhà uống thuốc, uống nhiều nước, nghỉ ngơi nhiều, khoảng ba bốn ngày là khỏi.',
   'A|我 晚上 总是 睡 得 很 晚， 跟 这 有 关系 吗？|wǒ wǎnshang zǒngshì shuì de hěn wǎn, gēn zhè yǒu guānxi ma?|Tối nào cháu cũng ngủ rất muộn, có liên quan đến chuyện này không ạ?',
   'C|有 关系。 睡 得 太 晚， 身体 会 越 来 越 不 好。 你 要 注意， 每天 早 一点儿 睡觉。|yǒu guānxi. shuì de tài wǎn, shēntǐ huì yuè lái yuè bù hǎo. nǐ yào zhùyì, měitiān zǎo yìdiǎnr shuìjiào.|Có liên quan. Ngủ muộn quá thì sức khỏe sẽ càng ngày càng kém. Cậu phải chú ý, mỗi ngày đi ngủ sớm hơn một chút.',
   'A|知道 了， 以后 我 一定 早 睡。|zhīdào le, yǐhòu wǒ yídìng zǎo shuì.|Cháu biết rồi, sau này cháu nhất định sẽ ngủ sớm.',
   'B|我 以前 也 总是 感冒， 后来 每天 早上 去 跑步， 现在 身体 健康 多 了。|wǒ yǐqián yě zǒngshì gǎnmào, hòulái měitiān zǎoshang qù pǎobù, xiànzài shēntǐ jiànkāng duō le.|Trước đây tớ cũng hay bị cảm, sau đó sáng nào cũng đi chạy bộ, bây giờ khỏe hơn nhiều rồi.',
   'C|这 个 方法 很 好。 感冒 好 了 以后， 你 也 可以 跟 她 一起 锻炼。|zhè ge fāngfǎ hěn hǎo. gǎnmào hǎo le yǐhòu, nǐ yě kěyǐ gēn tā yìqǐ duànliàn.|Cách này rất tốt. Khỏi cảm rồi, cậu cũng có thể tập cùng cô ấy.',
   'A|好 的。 谢谢 医生， 谢谢 你 这么 关心 我。|hǎo de. xièxie yīshēng, xièxie nǐ zhème guānxīn wǒ.|Vâng ạ. Cảm ơn bác sĩ, cảm ơn cậu đã quan tâm tớ như vậy.'
  ],
  gram: [
   {t: 'Tính từ + 多 了: … hơn nhiều', x: '现在 身体 健康 多 了。 So với trước đây thì khỏe hơn nhiều.'},
   {t: '跟 … 有 关系: có liên quan đến …', x: '跟 这 有 关系 吗？ Trả lời: 有 关系 / 没 关系.'},
   {t: '以前 … 后来 …: trước đây … sau đó …', x: '我 以前 也 总是 感冒， 后来 每天 早上 去 跑步。 Kể sự thay đổi theo thời gian.'}
  ],
  ex: [
   {k: 'nghe', q: 'Đại Minh bị làm sao?', o: ['Bị cảm: sốt, đau đầu, đau tai', 'Bị đau chân', 'Bị đau răng'], e: [4, 5]},
   {k: 'nghe', q: 'Bác sĩ nói khoảng bao lâu thì khỏi?', o: ['Khoảng ba, bốn ngày', 'Một tuần', 'Phải nằm viện hai ngày'], e: [7]},
   {k: 'nghe', q: 'Tiểu Văn khỏe lên nhờ cách nào?', o: ['Sáng nào cũng chạy bộ', 'Uống nhiều thuốc', 'Ngủ trưa mỗi ngày'], e: [11]},
   {k: 'xep', from: 5, n: 4},
   {k: 'dap', l: 3, o: ['我 也 不 知道 他 在 哪儿。|wǒ yě bù zhīdào tā zài nǎr.', '我 想 去 医院 工作。|wǒ xiǎng qù yīyuàn gōngzuò.']},
   {k: 'dien', l: 10, w: '一定', o: ['一共', '一样']},
   {k: 'dien', l: 1, w: '突然', o: ['一共', '比较']}
  ]
 },
 {
  id: 'h3hk-08', t: 'Học đánh tennis', hz: '学打网球', chu: 'Thể thao',
  sit: 'Tiểu Văn sắp thi đấu tennis ở hội thao của trường. Cô rủ Đại Minh ra sân tập cùng.',
  goal: 'Rủ bạn đi tập, nói mục đích, kể kết quả thi đấu, nhờ người khác chỉ cách luyện tập.',
  who: {A: 'Tiểu Văn', B: 'Đại Minh'},
  lines: [
   'A|大明， 下午 你 有 时间 吗？ 跟 我 去 球场 练 网球 吧。|Dàmíng, xiàwǔ nǐ yǒu shíjiān ma? gēn wǒ qù qiúchǎng liàn wǎngqiú ba.|Đại Minh, chiều nay cậu có thời gian không? Đi ra sân tập tennis với tớ đi.',
   'B|好 啊。 你 最近 怎么 这么 努力？ 每天 都 练。|hǎo a. nǐ zuìjìn zěnme zhème nǔlì? měitiān dōu liàn.|Được thôi. Dạo này sao cậu chăm thế? Ngày nào cũng tập.',
   'A|下 个 月 学校 有 运动会， 我 参加 了 网球 比赛。 为了 这 次 比赛， 我 每天 练 两 个 小时。|xià ge yuè xuéxiào yǒu yùndònghuì, wǒ cānjiā le wǎngqiú bǐsài. wèile zhè cì bǐsài, wǒ měitiān liàn liǎng ge xiǎoshí.|Tháng sau trường có hội thao, tớ đăng ký thi tennis. Để chuẩn bị cho trận này, ngày nào tớ cũng tập hai tiếng.',
   'B|你 打 得 怎么样？ 上 次 比赛 成绩 好 吗？|nǐ dǎ de zěnmeyàng? shàng cì bǐsài chéngjì hǎo ma?|Cậu đánh thế nào? Lần thi trước thành tích tốt không?',
   'A|不 太 好。 上 次 我 太 紧张 了， 几乎 没有 得分。|bú tài hǎo. shàng cì wǒ tài jǐnzhāng le, jīhū méiyǒu défēn.|Không tốt lắm. Lần trước tớ căng thẳng quá, gần như không ghi được điểm nào.',
   'B|别 着急。 你 的 问题 不 是 水平， 只是 太 紧张。 比赛 的 时候 别 想 太 多。|bié zháojí. nǐ de wèntí bú shì shuǐpíng, zhǐshì tài jǐnzhāng. bǐsài de shíhou bié xiǎng tài duō.|Đừng sốt ruột. Vấn đề của cậu không phải trình độ, chỉ là quá căng thẳng thôi. Lúc thi đừng nghĩ nhiều quá.',
   'A|你 说 得 对。 你 以前 是 运动员， 能 教 我 吗？|nǐ shuō de duì. nǐ yǐqián shì yùndòngyuán, néng jiāo wǒ ma?|Cậu nói đúng. Trước đây cậu là vận động viên, cậu dạy tớ được không?',
   'B|我 以前 主要 踢 足球， 网球 打 得 一般。 可是 怎么 练习， 我 可以 告诉 你。|wǒ yǐqián zhǔyào tī zúqiú, wǎngqiú dǎ de yìbān. kěshì zěnme liànxí, wǒ kěyǐ gàosu nǐ.|Trước đây tớ chủ yếu đá bóng, tennis thì đánh bình thường thôi. Nhưng tập thế nào thì tớ có thể chỉ cho cậu.',
   'A|太 好 了！ 那 我们 几 点 去？|tài hǎo le! nà wǒmen jǐ diǎn qù?|Tốt quá! Vậy mấy giờ mình đi?',
   'B|四 点 吧。 中午 太阳 太 大， 对 身体 不 好。 别 忘记 带 水。|sì diǎn ba. zhōngwǔ tàiyáng tài dà, duì shēntǐ bù hǎo. bié wàngjì dài shuǐ.|Bốn giờ đi. Buổi trưa nắng to quá, không tốt cho sức khỏe. Đừng quên mang nước.',
   'A|好。 比赛 结束 以后， 我 请 你 喝 啤酒！|hǎo. bǐsài jiéshù yǐhòu, wǒ qǐng nǐ hē píjiǔ!|Ừ. Thi xong tớ mời cậu uống bia!',
   'B|好！ 比赛 那 天， 我 也 去 看。 你 一定 没 问题！|hǎo! bǐsài nà tiān, wǒ yě qù kàn. nǐ yídìng méi wèntí!|Được! Hôm thi tớ cũng đi xem. Cậu chắc chắn sẽ ổn!'
  ],
  gram: [
   {t: '为了 …: để …, vì (mục đích) …', x: '为了 这 次 比赛， 我 每天 练 两 个 小时。 Vế có 为了 nói mục đích, thường đứng trước.'},
   {t: '几乎: gần như, hầu như', x: '几乎 没有 得分。 Gần như không ghi được điểm nào.'},
   {t: '不 是 … 只是 …: không phải … chỉ là …', x: '你 的 问题 不 是 水平， 只是 太 紧张。'}
  ],
  ex: [
   {k: 'nghe', q: 'Vì sao Tiểu Văn tập tennis mỗi ngày?', o: ['Để chuẩn bị thi đấu ở hội thao của trường', 'Để giảm cân', 'Vì cô ấy là vận động viên'], e: [2]},
   {k: 'nghe', q: 'Lần thi trước Tiểu Văn gặp vấn đề gì?', o: ['Quá căng thẳng, gần như không ghi điểm', 'Bị đau chân', 'Đến muộn'], e: [4]},
   {k: 'nghe', q: 'Mấy giờ hai người đi tập?', o: ['4 giờ', '12 giờ trưa', '2 giờ'], e: [9]},
   {k: 'xep', from: 3, n: 4},
   {k: 'dap', l: 8, o: ['我们 去 球场 吧。|wǒmen qù qiúchǎng ba.', '我 每天 练 两 个 小时。|wǒ měitiān liàn liǎng ge xiǎoshí.']},
   {k: 'dien', l: 2, w: '为了', o: ['几乎', '只是']},
   {k: 'dien', l: 4, w: '几乎', o: ['为了', '参加']}
  ]
 },
 {
  id: 'h3hk-09', t: 'Mượn từ điển ôn bài', hz: '借字典', chu: 'Học tập',
  sit: 'Sắp thi, Tiểu Văn sang mượn từ điển của Đại Minh và hỏi cậu cách ôn bài.',
  goal: 'Hỏi mượn đồ, nói yêu cầu của thầy cô, nói khó khăn khi học, hỏi kinh nghiệm học.',
  who: {A: 'Tiểu Văn', B: 'Đại Minh'},
  lines: [
   'A|大明， 你 的 字典 能 借 我 用 一下 吗？ 我 的 放 在 教室 了。|Dàmíng, nǐ de zìdiǎn néng jiè wǒ yòng yíxià ma? wǒ de fàng zài jiàoshì le.|Đại Minh, cho tớ mượn từ điển của cậu một lát được không? Quyển của tớ để ở lớp rồi.',
   'B|当然 可以， 在 桌子 上， 你 自己 拿 吧。 你 在 做 什么 作业？|dāngrán kěyǐ, zài zhuōzi shang, nǐ zìjǐ ná ba. nǐ zài zuò shénme zuòyè?|Được chứ, ở trên bàn, cậu tự lấy nhé. Cậu đang làm bài tập gì thế?',
   'A|王 老师 要求 我们 把 这 课 的 句子 写 三 遍。 有 几 个 字 我 不 认识。|Wáng lǎoshī yāoqiú wǒmen bǎ zhè kè de jùzi xiě sān biàn. yǒu jǐ ge zì wǒ bú rènshi.|Cô Vương yêu cầu bọn tớ viết các câu của bài này ba lần. Có mấy chữ tớ không biết.',
   'B|下 个 星期 就 要 考试 了， 你 复习 得 怎么样 了？|xià ge xīngqī jiù yào kǎoshì le, nǐ fùxí de zěnmeyàng le?|Tuần sau là thi rồi, cậu ôn bài đến đâu rồi?',
   'A|不 太 好。 老师 上 课 讲 的 我 都 听 懂 了， 可是 一 做 作业 就 不 会。|bú tài hǎo. lǎoshī shàng kè jiǎng de wǒ dōu tīng dǒng le, kěshì yí zuò zuòyè jiù bú huì.|Không tốt lắm. Những gì cô giảng trên lớp tớ đều nghe hiểu, nhưng cứ làm bài tập là không biết làm.',
   'B|你 上 课 写 笔记 吗？|nǐ shàng kè xiě bǐjì ma?|Trên lớp cậu có ghi chép không?',
   'A|写 了， 可是 写 得 不 清楚， 现在 自己 也 看 不 懂。|xiě le, kěshì xiě de bù qīngchu, xiànzài zìjǐ yě kàn bu dǒng.|Có ghi, nhưng ghi không rõ ràng, giờ chính tớ cũng đọc không hiểu.',
   'B|哈哈。 我 的 笔记 你 拿 去 看 吧。 遇到 不 懂 的 问题， 可以 问 我， 或者 去 办公室 问 王 老师。|hāha. wǒ de bǐjì nǐ ná qù kàn ba. yùdào bù dǒng de wèntí, kěyǐ wèn wǒ, huòzhě qù bàngōngshì wèn Wáng lǎoshī.|Ha ha. Cậu cầm vở ghi của tớ đi mà xem. Gặp chỗ nào không hiểu thì hỏi tớ, hoặc lên văn phòng hỏi cô Vương.',
   'A|谢谢！ 你 的 汉语 水平 这么 高， 有 什么 好 方法 吗？|xièxie! nǐ de Hànyǔ shuǐpíng zhème gāo, yǒu shénme hǎo fāngfǎ ma?|Cảm ơn cậu! Trình độ tiếng Trung của cậu cao thế, có cách gì hay không?',
   'B|也 没 什么 特别 的 方法。 每天 把 学 过 的 句子 读 三 遍， 把 对话 讲 给 朋友 听。|yě méi shénme tèbié de fāngfǎ. měitiān bǎ xué guo de jùzi dú sān biàn, bǎ duìhuà jiǎng gěi péngyou tīng.|Cũng không có cách gì đặc biệt. Mỗi ngày đọc những câu đã học ba lần, kể lại các đoạn hội thoại cho bạn nghe.',
   'A|就 这么 简单？|jiù zhème jiǎndān?|Đơn giản vậy thôi à?',
   'B|方法 简单， 可是 要 坚持。 只要 每天 都 练， 水平 一定 能 提高。|fāngfǎ jiǎndān, kěshì yào jiānchí. zhǐyào měitiān dōu liàn, shuǐpíng yídìng néng tígāo.|Cách thì đơn giản, nhưng phải kiên trì. Chỉ cần ngày nào cũng luyện, trình độ nhất định sẽ tiến bộ.',
   'A|好， 从 今天 开始， 我 也 试 一下。 谢谢 你 的 字典 和 笔记！|hǎo, cóng jīntiān kāishǐ, wǒ yě shì yíxià. xièxie nǐ de zìdiǎn hé bǐjì!|Được, từ hôm nay tớ cũng thử xem. Cảm ơn cậu vì cuốn từ điển và vở ghi!'
  ],
  gram: [
   {t: 'Câu chữ 把: 把 + tân ngữ + động từ + thành phần khác', x: '把 这 课 的 句子 写 三 遍。 Đưa tân ngữ lên trước động từ, nói rõ đã làm gì với nó.'},
   {t: 'Động từ + số + 遍: làm … lượt (từ đầu đến cuối)', x: '写 三 遍， 读 三 遍。'},
   {t: '只要 …， 一定 …: chỉ cần …, nhất định …', x: '只要 每天 都 练， 水平 一定 能 提高。'}
  ],
  ex: [
   {k: 'nghe', q: 'Tiểu Văn mượn Đại Minh cái gì trước tiên?', o: ['Từ điển', 'Bút chì', 'Vở bài tập'], e: [0]},
   {k: 'nghe', q: 'Cô Vương yêu cầu làm gì?', o: ['Viết các câu của bài này ba lần', 'Đọc bài khóa hai lần', 'Học thuộc hội thoại'], e: [2]},
   {k: 'nghe', q: 'Theo Đại Minh, bí quyết học là gì?', o: ['Cách đơn giản nhưng phải kiên trì mỗi ngày', 'Học thật nhiều sách', 'Chỉ cần nghe giảng trên lớp'], e: [9, 11]},
   {k: 'xep', from: 4, n: 4},
   {k: 'dap', l: 3, o: ['我 的 字典 在 桌子 上。|wǒ de zìdiǎn zài zhuōzi shang.', '下 个 星期 我 去 北京。|xià ge xīngqī wǒ qù Běijīng.']},
   {k: 'dien', l: 2, w: '把', o: ['被', '从']},
   {k: 'dien', l: 11, w: '只要', o: ['只是', '除了']}
  ]
 },
 {
  id: 'h3hk-10', t: 'Máy tính có vấn đề', hz: '电脑没有声音了', chu: 'Công việc',
  sit: 'Sắp họp, máy tính xách tay của Đại Minh không có tiếng. Đồng nghiệp là anh Trương giúp cậu tìm cách giải quyết.',
  goal: 'Nhờ đồng nghiệp giúp, tả sự cố, thử từng cách, đề xuất cách khác, cảm ơn.',
  who: {A: 'Đại Minh', B: 'Anh Trương'},
  lines: [
   'A|老张， 你 能 帮 我 一下 吗？ 我 的 笔记本 电脑 没有 声音 了。|Lǎo Zhāng, nǐ néng bāng wǒ yíxià ma? wǒ de bǐjìběn diànnǎo méiyǒu shēngyīn le.|Anh Trương, anh giúp em một chút được không? Máy tính xách tay của em mất tiếng rồi.',
   'B|怎么 了？ 别 着急， 我 看 一下。|zěnme le? bié zháojí, wǒ kàn yíxià.|Sao thế? Đừng vội, để anh xem.',
   'A|十 分钟 以后 有 会议， 经理 要 我 给 大家 放 一 个 视频。 可是 现在 一点儿 声音 都 没有。|shí fēnzhōng yǐhòu yǒu huìyì, jīnglǐ yào wǒ gěi dàjiā fàng yí ge shìpín. kěshì xiànzài yìdiǎnr shēngyīn dōu méiyǒu.|Mười phút nữa có cuộc họp, giám đốc bảo em chiếu một video cho mọi người. Nhưng giờ không có chút tiếng nào.',
   'B|你 的 耳机 还 在 电脑 上 呢。 把 耳机 拿 下来 试 一下。|nǐ de ěrjī hái zài diànnǎo shang ne. bǎ ěrjī ná xiàlái shì yíxià.|Tai nghe của em vẫn còn cắm vào máy kìa. Rút tai nghe ra thử xem.',
   'A|拿 下来 了， 还是 没有 声音。|ná xiàlái le, háishi méiyǒu shēngyīn.|Rút ra rồi, vẫn không có tiếng.',
   'B|那 你 关机， 再 开机 试 一下。 很 多 问题 都 能 用 这 个 办法 解决。|nà nǐ guānjī, zài kāijī shì yíxià. hěn duō wèntí dōu néng yòng zhè ge bànfǎ jiějué.|Vậy em tắt máy rồi bật lại thử xem. Nhiều sự cố giải quyết được bằng cách này.',
   'A|好 了！ 有 声音 了！ 可是 声音 有点儿 小， 我 怕 后面 的 人 听 不 清楚。|hǎo le! yǒu shēngyīn le! kěshì shēngyīn yǒudiǎnr xiǎo, wǒ pà hòumiàn de rén tīng bu qīngchu.|Được rồi! Có tiếng rồi! Nhưng tiếng hơi nhỏ, em sợ người ngồi phía sau nghe không rõ.',
   'B|会议 室 里 有 电视， 你 可以 用 电视 放， 声音 大。|huìyì shì li yǒu diànshì, nǐ kěyǐ yòng diànshì fàng, shēngyīn dà.|Phòng họp có ti vi, em có thể chiếu bằng ti vi, tiếng to.',
   'A|好 主意！ 可是 视频 在 我 的 电脑 里， 怎么 放 到 电视 上？|hǎo zhǔyi! kěshì shìpín zài wǒ de diànnǎo li, zěnme fàng dào diànshì shang?|Ý hay đấy! Nhưng video nằm trong máy của em, làm sao chiếu lên ti vi?',
   'B|你 把 视频 发 到 我 的 邮箱 吧， 我 用 我 的 电脑 放。 我 的 电脑 以前 在 会议 室 用 过。|nǐ bǎ shìpín fā dào wǒ de yóuxiāng ba, wǒ yòng wǒ de diànnǎo fàng. wǒ de diànnǎo yǐqián zài huìyì shì yòng guo.|Em gửi video vào hộp thư của anh đi, anh chiếu bằng máy của anh. Máy của anh trước đây đã dùng ở phòng họp rồi.',
   'A|太 好 了。 我 现在 就 发。|tài hǎo le. wǒ xiànzài jiù fā.|Tốt quá. Em gửi ngay bây giờ.',
   'B|收到 了。 走 吧， 我们 先 去 会议 室 准备 一下。|shōudào le. zǒu ba, wǒmen xiān qù huìyì shì zhǔnbèi yíxià.|Nhận được rồi. Đi thôi, mình lên phòng họp chuẩn bị trước.',
   'A|老张， 今天 真 是 太 谢谢 你 了。 中午 我 请 你 吃饭。|Lǎo Zhāng, jīntiān zhēn shì tài xièxie nǐ le. zhōngwǔ wǒ qǐng nǐ chīfàn.|Anh Trương, hôm nay thật sự cảm ơn anh quá. Trưa nay em mời anh ăn cơm.',
   'B|不 客气， 我们 是 同事。 以后 遇到 问题， 别 怕， 先 想 办法。|bú kèqi, wǒmen shì tóngshì. yǐhòu yùdào wèntí, bié pà, xiān xiǎng bànfǎ.|Không có gì, mình là đồng nghiệp mà. Sau này gặp sự cố đừng sợ, cứ nghĩ cách trước đã.'
  ],
  gram: [
   {t: '一点儿 + danh từ + 都 + 没有: không có chút … nào', x: '一点儿 声音 都 没有。'},
   {t: '把 … 发 到 …: gửi … đến …', x: '你 把 视频 发 到 我 的 邮箱 吧。 Câu chữ 把 nói đưa vật đến đâu.'},
   {t: '怕: sợ (rằng)', x: '我 怕 后面 的 人 听 不 清楚。 怕 + việc mình lo sẽ xảy ra.'}
  ],
  ex: [
   {k: 'nghe', q: 'Máy tính của Đại Minh bị làm sao?', o: ['Không có tiếng', 'Không bật được', 'Mất email'], e: [0, 2]},
   {k: 'nghe', q: 'Cách nào làm máy có tiếng trở lại?', o: ['Tắt máy rồi bật lại', 'Rút tai nghe ra', 'Đổi máy khác'], e: [4, 5, 6]},
   {k: 'nghe', q: 'Cuối cùng video được chiếu thế nào?', o: ['Đại Minh gửi qua email, anh Trương chiếu bằng máy của anh ấy', 'Chiếu trên điện thoại', 'Không chiếu nữa'], e: [9]},
   {k: 'xep', from: 3, n: 4},
   {k: 'dap', l: 0, o: ['我 不 会 用 电脑。|wǒ bú huì yòng diànnǎo.', '会议 十 点 开始。|huìyì shí diǎn kāishǐ.']},
   {k: 'dien', l: 6, w: '怕', o: ['给', '从']},
   {k: 'dien', l: 13, w: '办法', o: ['声音', '邮箱']}
  ]
 },
 {
  id: 'h3hk-11', t: 'Thời tiết và kế hoạch cuối tuần', hz: '周末去哪儿', chu: 'Thời tiết',
  sit: 'Tiểu Văn rủ Đại Minh cuối tuần đi công viên ngắm hoa, nhưng tin tức nói sẽ có gió và mưa.',
  goal: 'Rủ đi chơi, nói về dự báo thời tiết, đưa ra phương án khi trời xấu, chốt kế hoạch.',
  who: {A: 'Tiểu Văn', B: 'Đại Minh'},
  lines: [
   'A|春天 来 了， 公园 里 的 花 都 开 了。 这 个 周末 我们 去 公园 吧！|chūntiān lái le, gōngyuán li de huā dōu kāi le. zhè ge zhōumò wǒmen qù gōngyuán ba!|Mùa xuân đến rồi, hoa trong công viên nở hết rồi. Cuối tuần này mình đi công viên đi!',
   'B|好 啊。 可是 我 刚才 看 了 新闻， 周末 好像 要 下雨。|hǎo a. kěshì wǒ gāngcái kàn le xīnwén, zhōumò hǎoxiàng yào xiàyǔ.|Được đấy. Nhưng vừa nãy tớ xem tin tức, cuối tuần hình như sẽ mưa.',
   'A|真 的 吗？ 今天 天气 这么 好， 一点儿 风 都 没有。|zhēn de ma? jīntiān tiānqì zhème hǎo, yìdiǎnr fēng dōu méiyǒu.|Thật à? Hôm nay trời đẹp thế, không có chút gió nào.',
   'B|这儿 春天 的 天气 变化 很 大。 新闻 说 星期 六 要 刮 大 风， 星期天 下雨。|zhèr chūntiān de tiānqì biànhuà hěn dà. xīnwén shuō xīngqī liù yào guā dà fēng, xīngqītiān xiàyǔ.|Thời tiết mùa xuân ở đây thay đổi nhiều lắm. Tin tức nói thứ Bảy sẽ có gió to, Chủ nhật mưa.',
   'A|那 怎么办？ 我 等 了 一 个 冬天， 就 想 去 看 花。|nà zěnmebàn? wǒ děng le yí ge dōngtiān, jiù xiǎng qù kàn huā.|Thế thì làm sao đây? Tớ đợi cả một mùa đông, chỉ mong được đi ngắm hoa.',
   'B|如果 星期 六 风 不 大， 我们 就 早上 去。 带 上 伞 和 雨衣， 下雨 也 不 怕。|rúguǒ xīngqī liù fēng bú dà, wǒmen jiù zǎoshang qù. dài shang sǎn hé yǔyī, xiàyǔ yě bú pà.|Nếu thứ Bảy gió không to thì mình đi buổi sáng. Mang theo ô và áo mưa, mưa cũng không sợ.',
   'A|我 没有 伞， 上 次 丢 了。|wǒ méiyǒu sǎn, shàng cì diū le.|Tớ không có ô, lần trước làm mất rồi.',
   'B|没 关系， 我 可以 借 你 一 把。|méi guānxi, wǒ kěyǐ jiè nǐ yì bǎ.|Không sao, tớ cho cậu mượn một cái.',
   'A|我们 去 哪儿？ 学校 附近 的 公园 人 太 多 了。|wǒmen qù nǎr? xuéxiào fùjìn de gōngyuán rén tài duō le.|Mình đi đâu? Công viên gần trường đông người quá.',
   'B|去 城市 东南 的 那 个 公园 吧。 那儿 有 河， 还 可以 坐 船。|qù chéngshì dōngnán de nà ge gōngyuán ba. nàr yǒu hé, hái kěyǐ zuò chuán.|Đi công viên ở phía đông nam thành phố đi. Ở đó có sông, còn đi thuyền được nữa.',
   'A|太 好 了！ 我 还 没 在 中国 坐 过 船 呢。|tài hǎo le! wǒ hái méi zài Zhōngguó zuò guo chuán ne.|Tuyệt quá! Tớ chưa đi thuyền ở Trung Quốc bao giờ.',
   'B|那 就 这么 决定 了。 星期 六 早上 八 点 出发。 天气 不 好 的话， 我们 就 在 家 看 电影。|nà jiù zhème juédìng le. xīngqī liù zǎoshang bā diǎn chūfā. tiānqì bù hǎo dehuà, wǒmen jiù zài jiā kàn diànyǐng.|Vậy quyết định thế nhé. Tám giờ sáng thứ Bảy xuất phát. Nếu trời xấu thì mình ở nhà xem phim.',
   'A|好！ 我 也 关注 一下 天气 新闻。|hǎo! wǒ yě guānzhù yíxià tiānqì xīnwén.|Được! Tớ cũng sẽ theo dõi tin thời tiết.'
  ],
  gram: [
   {t: '刚才: vừa nãy', x: '我 刚才 看 了 新闻。 刚才 là từ chỉ thời gian, đứng trước được cả chủ ngữ; 刚 chỉ đứng trước động từ.'},
   {t: '… 的话， 就 …: nếu … thì …', x: '天气 不 好 的话， 我们 就 在 家 看 电影。'},
   {t: '借 + người + vật: cho ai mượn cái gì', x: '我 可以 借 你 一 把。 借 vừa là "mượn" vừa là "cho mượn".'}
  ],
  ex: [
   {k: 'nghe', q: 'Theo tin tức, thứ Bảy thời tiết thế nào?', o: ['Có gió to', 'Có mưa', 'Nắng đẹp'], e: [3]},
   {k: 'nghe', q: 'Vì sao Tiểu Văn không có ô?', o: ['Lần trước cô ấy làm mất', 'Cô ấy cho bạn mượn rồi', 'Ô bị hỏng'], e: [6]},
   {k: 'nghe', q: 'Nếu thời tiết xấu, hai người sẽ làm gì?', o: ['Ở nhà xem phim', 'Vẫn đi thuyền', 'Đi công viên gần trường'], e: [11]},
   {k: 'xep', from: 4, n: 4},
   {k: 'dap', l: 6, o: ['我 也 想 去 公园。|wǒ yě xiǎng qù gōngyuán.', '新闻 说 要 下雨。|xīnwén shuō yào xiàyǔ.']},
   {k: 'dien', l: 1, w: '刚才', o: ['以后', '一直']},
   {k: 'dien', l: 11, w: '的话', o: ['为了', '还是']}
  ]
 },
 {
  id: 'h3hk-12', t: 'Hàng xóm mới', hz: '新邻居', chu: 'Giao tiếp',
  sit: 'Nhà bên cạnh có hai vợ chồng người Anh mới chuyển đến. Tiểu Văn mang bánh sang làm quen và mời họ đến nhà chơi.',
  goal: 'Làm quen với hàng xóm, hỏi quê và thời gian sống ở đây, so sánh khác biệt, mời khách đến nhà.',
  who: {A: 'Tiểu Văn', B: 'Hàng xóm'},
  lines: [
   'A|你 好！ 我 是 你 的 邻居， 住 在 你 家 旁边。 听说 你们 刚 搬 来。|nǐ hǎo! wǒ shì nǐ de línjū, zhù zài nǐ jiā pángbiān. tīngshuō nǐmen gāng bān lái.|Chào chị! Em là hàng xóm, ở ngay cạnh nhà chị. Nghe nói anh chị vừa chuyển đến.',
   'B|是 啊， 我们 上 个 星期 刚 搬 来。 请 进， 请 进！|shì a, wǒmen shàng ge xīngqī gāng bān lái. qǐng jìn, qǐng jìn!|Đúng rồi, tuần trước chúng tôi mới chuyển đến. Mời vào, mời vào!',
   'A|这 是 我 做 的 蛋糕， 送 给 你们。 欢迎 你们 来 我们 这儿！|zhè shì wǒ zuò de dàngāo, sòng gěi nǐmen. huānyíng nǐmen lái wǒmen zhèr!|Đây là bánh em tự làm, tặng anh chị. Chào mừng anh chị đến chỗ chúng em!',
   'B|你 太 客气 了， 谢谢！ 我们 夫妻 都 来自 英国， 我 爱人 在 这儿 的 大学 工作。|nǐ tài kèqi le, xièxie! wǒmen fūqī dōu láizì Yīngguó, wǒ àiren zài zhèr de dàxué gōngzuò.|Em khách sáo quá, cảm ơn em! Vợ chồng chị đều đến từ nước Anh, chồng chị làm việc ở trường đại học ở đây.',
   'A|你 的 汉语 说 得 真 好！ 你 在 中国 住 了 多 久 了？|nǐ de Hànyǔ shuō de zhēn hǎo! nǐ zài Zhōngguó zhù le duō jiǔ le?|Chị nói tiếng Trung giỏi thật! Chị sống ở Trung Quốc bao lâu rồi?',
   'B|以前 在 北方 住 了 两 年， 这 是 第 一 次 来 南方。 南方 和 北方 很 不同。|yǐqián zài běifāng zhù le liǎng nián, zhè shì dì yī cì lái nánfāng. nánfāng hé běifāng hěn bùtóng.|Trước đây chị sống ở miền Bắc hai năm, đây là lần đầu đến miền Nam. Miền Nam và miền Bắc khác nhau nhiều.',
   'A|哪儿 不同？|nǎr bùtóng?|Khác ở đâu ạ?',
   'B|天气、 吃 的 东西 都 不 一样。 这儿 的 人 喜欢 吃 米饭， 北方 人 喜欢 吃 面。|tiānqì, chī de dōngxi dōu bù yíyàng. zhèr de rén xǐhuan chī mǐfàn, běifāng rén xǐhuan chī miàn.|Thời tiết, đồ ăn đều khác. Người ở đây thích ăn cơm, người miền Bắc thích ăn mì.',
   'A|你们 来 了 以后 习惯 吗？ 有 什么 需要 帮助 的话， 就 来 找 我。|nǐmen lái le yǐhòu xíguàn ma? yǒu shénme xūyào bāngzhù dehuà, jiù lái zhǎo wǒ.|Anh chị đến đây có quen không? Nếu cần giúp gì thì cứ sang tìm em.',
   'B|谢谢 你！ 邻居 这么 热情， 我们 就 放心 了。|xièxie nǐ! línjū zhème rèqíng, wǒmen jiù fàngxīn le.|Cảm ơn em! Hàng xóm nhiệt tình thế này, chúng tôi yên tâm rồi.',
   'A|这 个 星期 六 晚上 我 请客， 你们 两 位 来 我 家 做客 吧。 我 做 中国 菜 给 你们 吃。|zhè ge xīngqī liù wǎnshang wǒ qǐngkè, nǐmen liǎng wèi lái wǒ jiā zuòkè ba. wǒ zuò Zhōngguó cài gěi nǐmen chī.|Tối thứ Bảy này em mời, anh chị sang nhà em chơi nhé. Em nấu món Trung Quốc cho anh chị ăn.',
   'B|太 好 了！ 我们 一定 去。 我们 带 英国 的 酒 去。|tài hǎo le! wǒmen yídìng qù. wǒmen dài Yīngguó de jiǔ qù.|Tuyệt quá! Chúng tôi nhất định sẽ sang. Chúng tôi sẽ mang rượu Anh sang.',
   'A|好 啊！ 那 星期 六 晚上 见！|hǎo a! nà xīngqī liù wǎnshang jiàn!|Vâng ạ! Hẹn gặp anh chị tối thứ Bảy!'
  ],
  gram: [
   {t: '来自: đến từ', x: '我们 夫妻 都 来自 英国。 Trang trọng hơn 是 … 人.'},
   {t: '第 一 次: lần đầu tiên', x: '这 是 第 一 次 来 南方。'},
   {t: '请客 / 做客: mời, đãi khách / đến làm khách', x: '我 请客， 你们 来 我 家 做客 吧。'}
  ],
  ex: [
   {k: 'nghe', q: 'Hai vợ chồng hàng xóm đến từ đâu?', o: ['Nước Anh', 'Miền Bắc Trung Quốc', 'Nam Kinh'], e: [3]},
   {k: 'nghe', q: 'Theo người hàng xóm, miền Nam và miền Bắc khác nhau ở đâu?', o: ['Thời tiết và đồ ăn', 'Chỉ khác ngôn ngữ', 'Chỉ khác thời tiết'], e: [7]},
   {k: 'nghe', q: 'Tiểu Văn mời hàng xóm sang nhà khi nào?', o: ['Tối thứ Bảy', 'Trưa Chủ nhật', 'Tối nay'], e: [10]},
   {k: 'xep', from: 4, n: 4},
   {k: 'dap', l: 4, o: ['我 也 很 喜欢 英国。|wǒ yě hěn xǐhuan Yīngguó.', '我 是 你 的 邻居。|wǒ shì nǐ de línjū.']},
   {k: 'dien', l: 3, w: '来自', o: ['放心', '热情']},
   {k: 'dien', l: 10, w: '做客', o: ['客人', '礼物']}
  ]
 },
 {
  id: 'h3hk-13', t: 'Sách thư viện đã bị mượn', hz: '书被借走了', chu: 'Học tập',
  sit: 'Đại Minh đến thư viện tìm một cuốn sách, nhưng sách đã bị người khác mượn. Nhân viên chỉ cho cậu cách khác.',
  goal: 'Hỏi mượn sách, hỏi khi nào sách được trả, tìm phương án thay thế, hỏi chỗ để báo.',
  who: {A: 'Đại Minh', B: 'Nhân viên thư viện'},
  lines: [
   'A|您 好， 我 想 借 一 本 关于 中国 名人 的 书。|nín hǎo, wǒ xiǎng jiè yì běn guānyú Zhōngguó míngrén de shū.|Chào chị, tôi muốn mượn một cuốn sách về những người nổi tiếng của Trung Quốc.',
   'B|我 查 一下。 对不起， 这 本 书 被 借 走 了。|wǒ chá yíxià. duìbuqǐ, zhè běn shū bèi jiè zǒu le.|Để tôi tra. Xin lỗi, cuốn này đã bị mượn mất rồi.',
   'A|什么 时候 能 还 回来？ 下 个 星期 我 要 给 班级 讲 一 个 名人 的 故事。|shénme shíhou néng huán huílái? xià ge xīngqī wǒ yào gěi bānjí jiǎng yí ge míngrén de gùshi.|Khi nào thì sách được trả lại ạ? Tuần sau tôi phải kể cho cả lớp nghe câu chuyện về một người nổi tiếng.',
   'B|是 上 个 星期 被 一 个 留学生 借 走 的， 他 可以 借 一 个 月。|shì shàng ge xīngqī bèi yí ge liúxuéshēng jiè zǒu de, tā kěyǐ jiè yí ge yuè.|Sách được một lưu học sinh mượn từ tuần trước, cậu ấy được mượn một tháng.',
   'A|一 个 月？ 那 太 晚 了。 怎么办 呢？|yí ge yuè? nà tài wǎn le. zěnmebàn ne?|Một tháng ạ? Thế thì muộn quá. Làm sao bây giờ?',
   'B|别 着急。 这 本 书 有 电子书， 你 可以 在 我们 的 网站 上 看。|bié zháojí. zhè běn shū yǒu diànzǐshū, nǐ kěyǐ zài wǒmen de wǎngzhàn shang kàn.|Đừng lo. Cuốn này có bản sách điện tử, cậu có thể đọc trên trang web của chúng tôi.',
   'A|真 的 吗？ 我 还 以为 只能 等 呢。|zhēn de ma? wǒ hái yǐwéi zhǐnéng děng ne.|Thật ạ? Tôi còn tưởng chỉ có thể chờ thôi.',
   'B|你 先 打开 我们 的 网站， 然后 写 上 你 的 学生 卡 号码， 就 能 看 了。|nǐ xiān dǎkāi wǒmen de wǎngzhàn, ránhòu xiě shang nǐ de xuésheng kǎ hàomǎ, jiù néng kàn le.|Cậu mở trang web của chúng tôi trước, sau đó điền số thẻ sinh viên là đọc được.',
   'A|太 好 了。 可是 我 还是 喜欢 看 纸 的 书。|tài hǎo le. kěshì wǒ háishi xǐhuan kàn zhǐ de shū.|Tốt quá. Nhưng tôi vẫn thích đọc sách giấy hơn.',
   'B|那 你 可以 先 看 电子书。 书 还 回来 以后， 我 给 你 发 邮件。|nà nǐ kěyǐ xiān kàn diànzǐshū. shū huán huílái yǐhòu, wǒ gěi nǐ fā yóujiàn.|Vậy cậu cứ đọc sách điện tử trước. Khi sách được trả lại, tôi sẽ gửi email cho cậu.',
   'A|好 的， 谢谢。 对 了， 今天 的 报纸 在 哪儿？|hǎo de, xièxie. duì le, jīntiān de bàozhǐ zài nǎr?|Vâng, cảm ơn chị. À, báo hôm nay để ở đâu ạ?',
   'B|也 被 人 拿 走 了。 你 看， 在 那 位 老 先生 手 里。|yě bèi rén ná zǒu le. nǐ kàn, zài nà wèi lǎo xiānsheng shǒu li.|Cũng bị người ta cầm đi rồi. Cậu xem kìa, đang ở trong tay ông cụ kia.',
   'A|哈哈， 那 我 等 一会儿 吧。|hāha, nà wǒ děng yíhuìr ba.|Ha ha, vậy tôi đợi một lát vậy.'
  ],
  gram: [
   {t: 'Câu chữ 被: câu bị động', x: '这 本 书 被 借 走 了。 Chủ ngữ là vật chịu tác động; người làm có thể nói ra (被 一 个 留学生 借 走) hoặc không.'},
   {t: '先 … 然后 …: trước … sau đó …', x: '你 先 打开 我们 的 网站， 然后 写 上 你 的 学生 卡 号码。'},
   {t: '还 以为 … 呢: cứ tưởng …', x: '我 还 以为 只能 等 呢。'}
  ],
  ex: [
   {k: 'nghe', q: 'Cuốn sách Đại Minh muốn mượn nói về gì?', o: ['Người nổi tiếng của Trung Quốc', 'Lịch sử Trung Quốc', 'Văn hóa nước Anh'], e: [0]},
   {k: 'nghe', q: 'Ai đã mượn cuốn sách?', o: ['Một lưu học sinh', 'Một giáo viên', 'Hiệu trưởng'], e: [3]},
   {k: 'nghe', q: 'Tờ báo hôm nay đang ở đâu?', o: ['Trong tay một ông cụ', 'Trên trang web', 'Trên bàn nhân viên'], e: [11]},
   {k: 'xep', from: 4, n: 4},
   {k: 'dap', l: 10, o: ['今天 的 报纸 很 有意思。|jīntiān de bàozhǐ hěn yǒuyìsi.', '这 本 书 有 电子书。|zhè běn shū yǒu diànzǐshū.']},
   {k: 'dien', l: 1, w: '被', o: ['把', '从']},
   {k: 'dien', l: 7, w: '然后', o: ['以前', '如果']}
  ]
 },
 {
  id: 'h3hk-14', t: 'Dẫn bạn đi chơi Nam Kinh', hz: '在南京', chu: 'Du lịch',
  sit: 'Đại Minh đến Nam Kinh chơi. Tiểu Văn đã sống ở đây nhiều năm nên dẫn bạn đi tham quan.',
  goal: 'Nhờ bạn giới thiệu điểm tham quan, hỏi thói quen của bạn, giải thích lý do, lên lịch trình trong ngày.',
  who: {A: 'Đại Minh', B: 'Tiểu Văn'},
  lines: [
   'A|小文， 你 在 南京 住 了 这么 多 年， 带 我 去 几 个 好玩儿 的 景点 吧。|Xiǎowén, nǐ zài Nánjīng zhù le zhème duō nián, dài wǒ qù jǐ ge hǎowánr de jǐngdiǎn ba.|Tiểu Văn, cậu sống ở Nam Kinh bao nhiêu năm rồi, dẫn tớ đi mấy chỗ hay ho đi.',
   'B|没 问题。 外地 的 游客 来 南京， 一般 都 先 去 老 街 走 一 走。|méi wèntí. wàidì de yóukè lái Nánjīng, yìbān dōu xiān qù lǎo jiē zǒu yi zǒu.|Không vấn đề gì. Du khách nơi khác đến Nam Kinh thường đi dạo phố cổ trước tiên.',
   'A|好 啊。 你 平时 也 常常 去 吗？|hǎo a. nǐ píngshí yě chángcháng qù ma?|Hay đấy. Bình thường cậu cũng hay đến đó à?',
   'B|很 少 去， 人 太 多 了。 平时 我 喜欢 在 家 附近 的 草地 上 看 书。|hěn shǎo qù, rén tài duō le. píngshí wǒ xǐhuan zài jiā fùjìn de cǎodì shang kàn shū.|Ít khi đi lắm, đông người quá. Bình thường tớ thích đọc sách trên bãi cỏ gần nhà.',
   'A|你 说 你 是 半 个 南京 人， 是 什么 意思？|nǐ shuō nǐ shì bàn ge Nánjīng rén, shì shénme yìsi?|Cậu bảo cậu là nửa người Nam Kinh, nghĩa là sao?',
   'B|我 不 是 在 这儿 出生 的， 可是 在 这儿 上 了 七 年 学， 对 这儿 很 了解。|wǒ bú shì zài zhèr chūshēng de, kěshì zài zhèr shàng le qī nián xué, duì zhèr hěn liǎojiě.|Tớ không sinh ra ở đây, nhưng đã đi học ở đây bảy năm, nên rất hiểu nơi này.',
   'A|所以 你 是 半 个 南京 人。 那 我们 今天 去 哪儿？|suǒyǐ nǐ shì bàn ge Nánjīng rén. nà wǒmen jīntiān qù nǎr?|Thế nên cậu là nửa người Nam Kinh. Vậy hôm nay mình đi đâu?',
   'B|上午 去 老 街， 下午 去 附近 的 一 所 大学。 那 所 大学 有 一百 多 年 的 历史 了。|shàngwǔ qù lǎo jiē, xiàwǔ qù fùjìn de yì suǒ dàxué. nà suǒ dàxué yǒu yìbǎi duō nián de lìshǐ le.|Buổi sáng đi phố cổ, buổi chiều đến một trường đại học gần đó. Trường đó có lịch sử hơn một trăm năm rồi.',
   'A|大学 也 是 景点？|dàxué yě shì jǐngdiǎn?|Trường đại học cũng là điểm tham quan à?',
   'B|是 啊， 很 多 游客 都 去 那儿 拍照。 学校 里 的 花园 特别 漂亮。|shì a, hěn duō yóukè dōu qù nàr pāizhào. xuéxiào li de huāyuán tèbié piàoliang.|Đúng vậy, rất nhiều du khách đến đó chụp ảnh. Vườn hoa trong trường đẹp lắm.',
   'A|好！ 中午 我们 吃 什么？ 我 想 尝 一下 南京 菜。|hǎo! zhōngwǔ wǒmen chī shénme? wǒ xiǎng cháng yíxià Nánjīng cài.|Được! Trưa mình ăn gì? Tớ muốn nếm thử món Nam Kinh.',
   'B|老 街 附近 有 很 多 饭馆， 南京 菜 有点儿 甜， 你 一定 喜欢。|lǎo jiē fùjìn yǒu hěn duō fànguǎn, Nánjīng cài yǒudiǎnr tián, nǐ yídìng xǐhuan.|Gần phố cổ có nhiều quán ăn lắm, món Nam Kinh hơi ngọt, cậu chắc chắn sẽ thích.',
   'A|有 你 带 我， 我 就 放心 了。 走 吧！|yǒu nǐ dài wǒ, wǒ jiù fàngxīn le. zǒu ba!|Có cậu dẫn đi là tớ yên tâm rồi. Đi thôi!'
  ],
  gram: [
   {t: 'Động từ + 一 + động từ: làm thử, làm một chút', x: '去 老 街 走 一 走。 Nói nhẹ nhàng, thoải mái.'},
   {t: '是 … 的: nhấn mạnh nơi chốn, thời gian', x: '我 不 是 在 这儿 出生 的。'},
   {t: '所: lượng từ cho trường học', x: '一 所 大学， 那 所 大学。'}
  ],
  ex: [
   {k: 'nghe', q: 'Du khách nơi khác thường đến đâu trước?', o: ['Phố cổ', 'Trường đại học', 'Vườn thú'], e: [1]},
   {k: 'nghe', q: 'Vì sao Tiểu Văn nói mình là "nửa người Nam Kinh"?', o: ['Cô ấy không sinh ra ở đây nhưng đã đi học ở đây bảy năm', 'Mẹ cô ấy là người Nam Kinh', 'Cô ấy mới sống ở Nam Kinh nửa năm'], e: [5]},
   {k: 'nghe', q: 'Món ăn Nam Kinh có vị thế nào?', o: ['Hơi ngọt', 'Rất cay', 'Hơi mặn'], e: [11]},
   {k: 'xep', from: 6, n: 4},
   {k: 'dap', l: 8, o: ['大学 在 老 街 附近。|dàxué zài lǎo jiē fùjìn.', '我 想 尝 一下 南京 菜。|wǒ xiǎng cháng yíxià Nánjīng cài.']},
   {k: 'dien', l: 5, w: '了解', o: ['出发', '经过']},
   {k: 'dien', l: 3, w: '平时', o: ['根据', '经过']}
  ]
 },
 {
  id: 'h3hk-15', t: 'Gói sủi cảo ngày Tết', hz: '包饺子', chu: 'Lễ Tết',
  sit: 'Tết Xuân sắp đến. Tiểu Văn sang nhà cô Vương học gói sủi cảo, chú Vương cũng ở nhà.',
  goal: 'Nhờ người lớn dạy, hỏi về phong tục ngày Tết, tự nhận xét và nghe lời khích lệ, nhận lời mời ăn Tết.',
  who: {A: 'Tiểu Văn', B: 'Cô Vương', C: 'Chú Vương'},
  lines: [
   'A|王 阿姨， 春节 快 到 了， 您 能 教 我 包 饺子 吗？|Wáng āyí, Chūnjié kuài dào le, nín néng jiāo wǒ bāo jiǎozi ma?|Cô Vương ơi, sắp Tết rồi, cô dạy cháu gói sủi cảo được không ạ?',
   'B|当然 可以！ 在 北方， 过 春节 一定 要 吃 饺子。 你 先 把 手 洗 一下。|dāngrán kěyǐ! zài běifāng, guò Chūnjié yídìng yào chī jiǎozi. nǐ xiān bǎ shǒu xǐ yíxià.|Được chứ! Ở miền Bắc, ăn Tết nhất định phải ăn sủi cảo. Cháu rửa tay trước đã.',
   'A|洗 好 了。 包 饺子 难 不 难？|xǐ hǎo le. bāo jiǎozi nán bu nán?|Rửa xong rồi ạ. Gói sủi cảo có khó không cô?',
   'B|不 难。 你 看 我 包 一 个： 放 一点儿 肉， 这样 一 包， 就 好 了。|bù nán. nǐ kàn wǒ bāo yí ge: fàng yìdiǎnr ròu, zhèyàng yì bāo, jiù hǎo le.|Không khó đâu. Cháu xem cô gói một cái nhé: cho một ít thịt, gói thế này là xong.',
   'A|您 包 得 那么 快！ 我 也 试 一下。 我 包 的 饺子 怎么 这么 难看？|nín bāo de nàme kuài! wǒ yě shì yíxià. wǒ bāo de jiǎozi zěnme zhème nánkàn?|Cô gói nhanh thế! Cháu cũng thử xem. Sao sủi cảo cháu gói xấu thế này?',
   'C|哈哈， 你 阿姨 刚 学 的 时候， 包 得 也 不 好看。 只要 多 练， 就 能 包 好。|hāha, nǐ āyí gāng xué de shíhou, bāo de yě bù hǎokàn. zhǐyào duō liàn, jiù néng bāo hǎo.|Ha ha, hồi cô cháu mới học, gói cũng không đẹp đâu. Chỉ cần tập nhiều là gói đẹp thôi.',
   'B|你 叔叔 说 得 对。 我 是 结婚 以后 才 学 会 的， 那 时候 大概 二十 五 岁。|nǐ shūshu shuō de duì. wǒ shì jiéhūn yǐhòu cái xué huì de, nà shíhou dàgài èrshí wǔ suì.|Chú cháu nói đúng đấy. Cô kết hôn rồi mới học được, hồi đó khoảng hai mươi lăm tuổi.',
   'A|我们 今天 要 包 多少 个？|wǒmen jīntiān yào bāo duōshao ge?|Hôm nay mình gói bao nhiêu cái ạ?',
   'C|一百 个 吧。 晚上 家里 人 都 回来， 大家 一起 吃饭， 一起 看 春节 晚会。|yìbǎi ge ba. wǎnshang jiāli rén dōu huílái, dàjiā yìqǐ chīfàn, yìqǐ kàn Chūnjié wǎnhuì.|Khoảng một trăm cái. Tối nay người nhà về đông đủ, cả nhà cùng ăn cơm, cùng xem chương trình đón Tết.',
   'A|一百 个！ 我们 什么 时候 能 完成？|yìbǎi ge! wǒmen shénme shíhou néng wánchéng?|Một trăm cái! Bao giờ mình mới xong ạ?',
   'B|三 个 人 一起 包， 一 个 小时 差不多 就 包 完 了。 坚持 一下！|sān ge rén yìqǐ bāo, yí ge xiǎoshí chàbuduō jiù bāo wán le. jiānchí yíxià!|Ba người cùng gói, khoảng một tiếng là xong. Cố lên một chút!',
   'A|阿姨， 我 刚刚 包 的 这 个 好看 多 了！|āyí, wǒ gānggāng bāo de zhè ge hǎokàn duō le!|Cô ơi, cái cháu vừa gói đẹp hơn nhiều rồi!',
   'C|你 看， 没 多 久 你 就 学 会 了。 今天 晚上 就 在 我们 家 过节 吧！|nǐ kàn, méi duō jiǔ nǐ jiù xué huì le. jīntiān wǎnshang jiù zài wǒmen jiā guòjié ba!|Thấy chưa, chẳng mấy chốc cháu đã học được rồi. Tối nay ở lại nhà cô chú ăn Tết luôn nhé!',
   'A|太 好 了！ 谢谢 叔叔、 阿姨！|tài hǎo le! xièxie shūshu, āyí!|Tuyệt quá! Cháu cảm ơn chú, cảm ơn cô!'
  ],
  gram: [
   {t: '大概: khoảng, chừng', x: '那 时候 大概 二十 五 岁。 Đứng trước con số để ước lượng.'},
   {t: '只要 … 就 …: chỉ cần … là …', x: '只要 多 练， 就 能 包 好。'},
   {t: 'Động từ + 完 / 会 / 好: bổ ngữ kết quả', x: '包 完 了 (gói xong), 学 会 了 (học được), 洗 好 了 (rửa xong).'}
  ],
  ex: [
   {k: 'nghe', q: 'Theo cô Vương, ở miền Bắc ăn Tết nhất định phải ăn gì?', o: ['Sủi cảo', 'Bánh bao', 'Mì'], e: [1]},
   {k: 'nghe', q: 'Cô Vương học gói sủi cảo khi nào?', o: ['Sau khi kết hôn, khoảng 25 tuổi', 'Từ hồi còn nhỏ', 'Năm ngoái'], e: [6]},
   {k: 'nghe', q: 'Hôm nay họ định gói bao nhiêu cái?', o: ['Một trăm cái', 'Ba mươi cái', 'Hai trăm cái'], e: [8]},
   {k: 'xep', from: 4, n: 4},
   {k: 'dap', l: 7, o: ['饺子 很 好吃。|jiǎozi hěn hǎochī.', '我 是 结婚 以后 才 学 会 的。|wǒ shì jiéhūn yǐhòu cái xué huì de.']},
   {k: 'dien', l: 5, w: '只要', o: ['只是', '为了']},
   {k: 'dien', l: 6, w: '大概', o: ['一共', '终于']}
  ]
 }
];
