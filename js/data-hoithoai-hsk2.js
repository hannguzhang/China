/* Hội thoại HSK 2 (js/luyen-hsk2.js). Tự soạn cho web này, CHƯA CÓ NGƯỜI BẢN NGỮ DUYỆT.
   Chỉ dùng thẻ HSK 1, thẻ HSK 2 và từ mở rộng đã khai trong data-mo-rong.js (kiểm tra: tools/kiem-tra-luyen-hsk2.py).
   id: mã bài, không đổi sau khi phát hành (tiến độ lưu theo mã).
   who: tên vai. lines: "vai|chữ (cách theo từ)|pinyin|nghĩa".
   gram: điểm ngữ pháp đáng chú ý (t tiêu đề, x giải thích).
   ex: bài luyện.
     nghe: q câu hỏi, o lựa chọn (đúng đứng đầu), e các câu chứa đáp án (đếm từ 0).
     dap:  chọn câu đáp cho câu l; đáp án đúng là câu l+1; o là các câu sai "chữ|pinyin".
     dien: điền từ w vào câu l; o là các từ sai.
     xep:  sắp xếp n câu bắt đầu từ câu from. */
window.DIALOGS2 = [
 {
  id: 'h2hk-01', t: 'Hỏi đường', hz: '问路', chu: 'Đi lại',
  sit: 'Tiểu Văn hỏi một anh đi đường cách đến thư viện.',
  goal: 'Hỏi khoảng cách, hiểu chỉ dẫn phương hướng, hỏi cách đi bằng xe buýt.',
  who: {A: 'Tiểu Văn', B: 'Anh đi đường'},
  lines: [
   'A|先生， 您 好！ 请问， 图书馆 离 这儿 远 吗？|xiānsheng, nín hǎo! qǐngwèn, túshūguǎn lí zhèr yuǎn ma?|Chào anh! Xin hỏi, thư viện cách đây có xa không ạ?',
   'B|不 太 远。 你 往 前 走， 到 第二 个 路口 往 左 走。|bú tài yuǎn. nǐ wǎng qián zǒu, dào dì èr ge lùkǒu wǎng zuǒ zǒu.|Không xa lắm. Em cứ đi thẳng, đến ngã tư thứ hai thì rẽ trái.',
   'A|走路 要 多 长 时间？|zǒulù yào duō cháng shíjiān?|Đi bộ mất bao lâu ạ?',
   'B|走路 要 二十 多 分钟。|zǒulù yào èrshí duō fēnzhōng.|Đi bộ mất hơn hai mươi phút.',
   'A|有点儿 远。 可以 坐 公交车 吗？|yǒudiǎnr yuǎn. kěyǐ zuò gōngjiāochē ma?|Hơi xa ạ. Có đi xe buýt được không ạ?',
   'B|可以。 前面 就 有 车站， 坐 公交车 五 分钟 就 到 了。|kěyǐ. qiánmiàn jiù yǒu chēzhàn, zuò gōngjiāochē wǔ fēnzhōng jiù dào le.|Được. Ngay phía trước có bến xe, đi xe buýt năm phút là đến.',
   'A|车站 在 哪儿？ 我 没 看见。|chēzhàn zài nǎr? wǒ méi kànjiàn.|Bến xe ở đâu ạ? Em không nhìn thấy.',
   'B|你 看， 就 在 那 个 商店 旁边。|nǐ kàn, jiù zài nà ge shāngdiàn pángbiān.|Em nhìn kìa, ngay cạnh cửa hàng kia.',
   'A|我 看到 了。 下车 后 呢？|wǒ kàndào le. xiàchē hòu ne?|Em thấy rồi. Xuống xe thì đi thế nào ạ?',
   'B|下车 后 往 左 看， 白色 的 大 楼 就 是 图书馆。|xiàchē hòu wǎng zuǒ kàn, báisè de dà lóu jiù shì túshūguǎn.|Xuống xe nhìn sang trái, tòa nhà lớn màu trắng chính là thư viện.',
   'A|太 好 了， 谢谢 您！|tài hǎo le, xièxie nín!|Tốt quá, cảm ơn anh!',
   'B|不客气。|bú kèqi.|Không có gì.'
  ],
  gram: [
   {t: 'A 离 B + 远 / 近', x: '图书馆 离 这儿 远 吗？ Hỏi A cách B xa hay gần. Câu trả lời: 不 太 远 / 很 近.'},
   {t: '往 + phương hướng + động từ', x: '往 前 走: đi về phía trước. 往 左 看: nhìn sang trái.'},
   {t: '就: ngay, … là', x: '前面 就 有 车站: ngay phía trước có bến xe. 五 分钟 就 到 了: năm phút là đến (nhanh, gần).'}
  ],
  ex: [
   {k: 'nghe', q: 'Đi bộ đến thư viện mất bao lâu?', o: ['Hơn 20 phút', '5 phút', 'Hơn 2 tiếng'], e: [3]},
   {k: 'nghe', q: 'Bến xe buýt ở đâu?', o: ['Cạnh một cửa hàng', 'Trước cửa thư viện', 'Ở ngã tư thứ hai'], e: [7]},
   {k: 'nghe', q: 'Thư viện trông thế nào?', o: ['Tòa nhà lớn màu trắng', 'Tòa nhà nhỏ màu đỏ', 'Tòa nhà màu xanh lá'], e: [9]},
   {k: 'xep', from: 0, n: 4},
   {k: 'dap', l: 0, o: ['我 是 坐 公交车 来 的。|wǒ shì zuò gōngjiāochē lái de.', '图书馆 里 有 很 多 书。|túshūguǎn lǐ yǒu hěn duō shū.']},
   {k: 'dien', l: 0, w: '离', o: ['往', '在']},
   {k: 'dien', l: 9, w: '往', o: ['对', '给']}
  ]
 },
 {
  id: 'h2hk-02', t: 'Ở hiệu thuốc', hz: '在药店', chu: 'Sức khỏe',
  sit: 'Tiểu Văn đau đầu, đến hiệu thuốc mua thuốc.',
  goal: 'Nói chỗ đau, trả lời câu hỏi về giấc ngủ, hỏi cách uống thuốc, trả tiền.',
  who: {A: 'Tiểu Văn', B: 'Nhân viên hiệu thuốc'},
  lines: [
   'B|你 好， 你 要 买 什么 药？|nǐ hǎo, nǐ yào mǎi shénme yào?|Chào bạn, bạn cần mua thuốc gì?',
   'A|我 头 疼， 眼睛 也 有点儿 疼。|wǒ tóu téng, yǎnjing yě yǒudiǎnr téng.|Tôi đau đầu, mắt cũng hơi đau.',
   'B|从 什么 时候 开始 的？|cóng shénme shíhou kāishǐ de?|Bắt đầu từ lúc nào?',
   'A|昨天 晚上 开始 的。 我 看 了 很 长 时间 的 电脑。|zuótiān wǎnshang kāishǐ de. wǒ kàn le hěn cháng shíjiān de diànnǎo.|Từ tối hôm qua. Tôi nhìn máy tính rất lâu.',
   'B|你 睡觉 睡 得 好 吗？|nǐ shuìjiào shuì de hǎo ma?|Bạn ngủ có ngon không?',
   'A|不 太 好， 昨天 我 睡 得 很 晚。|bú tài hǎo, zuótiān wǒ shuì de hěn wǎn.|Không ngon lắm, hôm qua tôi ngủ rất muộn.',
   'B|你 可能 太 累 了。 这 个 药 一 天 吃 两 次， 早上 一 次， 晚上 一 次。|nǐ kěnéng tài lèi le. zhè ge yào yì tiān chī liǎng cì, zǎoshang yí cì, wǎnshang yí cì.|Có lẽ bạn mệt quá. Thuốc này ngày uống hai lần, sáng một lần, tối một lần.',
   'A|饭 前 吃 还是 饭 后 吃？|fàn qián chī háishi fàn hòu chī?|Uống trước hay sau bữa ăn?',
   'B|饭 后 吃。 还有， 别 看 太 长 时间 的 电脑， 要 多 休息。|fàn hòu chī. háiyǒu, bié kàn tài cháng shíjiān de diànnǎo, yào duō xiūxi.|Uống sau bữa ăn. Còn nữa, đừng nhìn máy tính lâu quá, phải nghỉ ngơi nhiều.',
   'A|好 的。 这 个 药 多少 钱？|hǎo de. zhè ge yào duōshao qián?|Vâng. Thuốc này bao nhiêu tiền?',
   'B|二十八 块。|èrshíbā kuài.|Hai mươi tám tệ.',
   'A|给 您 三十 块。|gěi nín sānshí kuài.|Gửi chị ba mươi tệ.',
   'B|这 是 两 块。 吃 了 药 还 不 舒服， 就 去 医院 看病 吧。|zhè shì liǎng kuài. chī le yào hái bù shūfu, jiù qù yīyuàn kànbìng ba.|Đây là hai tệ tiền thừa. Uống thuốc rồi mà vẫn khó chịu thì đến bệnh viện khám nhé.',
   'A|好 的， 谢谢！|hǎo de, xièxie!|Vâng, cảm ơn chị!'
  ],
  gram: [
   {t: 'Động từ + 得 + bổ ngữ', x: '睡 得 很 晚: ngủ muộn. Khi có tân ngữ thì lặp lại động từ: 睡觉 睡 得 好 吗？'},
   {t: '… 还是 …？ hỏi lựa chọn', x: '饭 前 吃 还是 饭 后 吃？ Người nghe chọn một trong hai.'},
   {t: '别 + động từ: đừng', x: '别 看 太 长 时间 的 电脑。 Tiếng Trung nói 吃 药 (ăn thuốc) cho việc uống thuốc.'}
  ],
  ex: [
   {k: 'nghe', q: 'Tiểu Văn bị làm sao?', o: ['Đau đầu, mắt hơi đau', 'Đau chân', 'Đói bụng'], e: [1]},
   {k: 'nghe', q: 'Thuốc uống mấy lần một ngày?', o: ['Hai lần', 'Một lần', 'Ba lần'], e: [6]},
   {k: 'nghe', q: 'Thuốc giá bao nhiêu?', o: ['28 tệ', '30 tệ', '2 tệ'], e: [10]},
   {k: 'xep', from: 6, n: 4},
   {k: 'dap', l: 7, o: ['一 天 吃 两 次。|yì tiān chī liǎng cì.', '我 不 饿。|wǒ bú è.']},
   {k: 'dien', l: 4, w: '得', o: ['的', '了']},
   {k: 'dien', l: 7, w: '还是', o: ['和', '也']}
  ]
 },
 {
  id: 'h2hk-03', t: 'Rủ bạn đi bơi thứ bảy', hz: '星期六去游泳', chu: 'Thể thao, hẹn gặp',
  sit: 'Tiểu Văn rủ Đại Minh đi chơi vào thứ bảy.',
  goal: 'Rủ bạn, đổi kế hoạch vì thời tiết, hẹn giờ và địa điểm.',
  who: {A: 'Tiểu Văn', B: 'Đại Minh'},
  lines: [
   'A|大明， 星期 六 你 有 时间 吗？|Dàmíng, xīngqīliù nǐ yǒu shíjiān ma?|Đại Minh, thứ bảy cậu có rảnh không?',
   'B|有 啊。 你 想 做 什么？|yǒu a. nǐ xiǎng zuò shénme?|Có chứ. Cậu muốn làm gì?',
   'A|我们 去 公园 跑步， 怎么样？|wǒmen qù gōngyuán pǎobù, zěnmeyàng?|Mình đi công viên chạy bộ nhé, thế nào?',
   'B|好 啊。 但是 星期 六 可能 会 下雨。|hǎo a. dànshì xīngqīliù kěnéng huì xiàyǔ.|Được đấy. Nhưng thứ bảy có thể sẽ mưa.',
   'A|那 我们 去 游泳 吧。 学校 里面 有 游泳 的 地方， 下雨 也 能 去。|nà wǒmen qù yóuyǒng ba. xuéxiào lǐmiàn yǒu yóuyǒng de dìfang, xiàyǔ yě néng qù.|Thế thì mình đi bơi đi. Trong trường có chỗ bơi, mưa cũng đi được.',
   'B|我 游泳 游 得 不 好， 你 能 教 我 吗？|wǒ yóuyǒng yóu de bù hǎo, nǐ néng jiāo wǒ ma?|Mình bơi không giỏi, cậu dạy mình được không?',
   'A|没 问题！ 我 从小 就 会 游泳。|méi wèntí! wǒ cóngxiǎo jiù huì yóuyǒng.|Không thành vấn đề! Mình biết bơi từ nhỏ.',
   'B|太 好 了。 我们 几 点 见面？|tài hǎo le. wǒmen jǐ diǎn jiànmiàn?|Tốt quá. Mấy giờ mình gặp nhau?',
   'A|上午 九 点， 在 学校 门口 见。|shàngwǔ jiǔ diǎn, zài xuéxiào ménkǒu jiàn.|Chín giờ sáng, gặp ở cổng trường nhé.',
   'B|九 点 有点儿 早， 十 点 行 不 行？|jiǔ diǎn yǒudiǎnr zǎo, shí diǎn xíng bu xíng?|Chín giờ hơi sớm, mười giờ được không?',
   'A|行。 游 完 了， 我们 一起 去 吃饭 吧。|xíng. yóu wán le, wǒmen yìqǐ qù chīfàn ba.|Được. Bơi xong mình cùng đi ăn nhé.',
   'B|好， 星期 六 见！|hǎo, xīngqīliù jiàn!|Ừ, thứ bảy gặp nhé!'
  ],
  gram: [
   {t: '可能 (会): có thể, có lẽ', x: '星期 六 可能 会 下雨。 Đoán một việc chưa chắc chắn.'},
   {t: 'Động từ + 得 + 不 好', x: '游 得 不 好: bơi không giỏi. Khi có tân ngữ: 游泳 游 得 不 好。'},
   {t: 'Động từ + 完: làm xong', x: '游 完 了: bơi xong rồi.'}
  ],
  ex: [
   {k: 'nghe', q: 'Vì sao họ không đi chạy bộ ở công viên?', o: ['Thứ bảy có thể mưa', 'Đại Minh không thích chạy bộ', 'Công viên xa quá'], e: [3, 4]},
   {k: 'nghe', q: 'Cuối cùng họ hẹn gặp lúc mấy giờ?', o: ['10 giờ sáng', '9 giờ sáng', '10 giờ tối'], e: [8, 9, 10]},
   {k: 'nghe', q: 'Ai bơi giỏi hơn?', o: ['Tiểu Văn', 'Đại Minh', 'Hai người bơi giỏi như nhau'], e: [5, 6]},
   {k: 'xep', from: 7, n: 4},
   {k: 'dap', l: 9, o: ['我 不 会 游泳。|wǒ bú huì yóuyǒng.', '在 学校 门口。|zài xuéxiào ménkǒu.']},
   {k: 'dien', l: 3, w: '可能', o: ['已经', '为什么']},
   {k: 'dien', l: 8, w: '在', o: ['往', '离']}
  ]
 },
 {
  id: 'h2hk-04', t: 'Làm quen ngày khai giảng', hz: '开学第一天', chu: 'Trường lớp',
  sit: 'Ngày khai giảng, Tiểu Văn làm quen với một bạn mới cùng lớp.',
  goal: 'Chào hỏi, giới thiệu tên và quê, khen và đáp lời khen.',
  who: {A: 'Tiểu Văn', B: 'Bạn mới (Tiểu Vương)'},
  lines: [
   'A|你 好！ 你 也 是 这 个 班 的 学生 吗？|nǐ hǎo! nǐ yě shì zhè ge bān de xuésheng ma?|Chào bạn! Bạn cũng là học sinh lớp này à?',
   'B|是 啊， 今天 开学， 我 第 一 次 来 这 个 教室。|shì a, jīntiān kāixué, wǒ dì yī cì lái zhè ge jiàoshì.|Ừ, hôm nay khai giảng, mình mới đến phòng học này lần đầu.',
   'A|我 也 是。 我 叫 小文， 你 叫 什么 名字？|wǒ yě shì. wǒ jiào Xiǎowén, nǐ jiào shénme míngzi?|Mình cũng thế. Mình tên Tiểu Văn, bạn tên gì?',
   'B|我 姓 王， 大家 都 叫 我 小 王。|wǒ xìng Wáng, dàjiā dōu jiào wǒ Xiǎo Wáng.|Mình họ Vương, mọi người đều gọi mình là Tiểu Vương.',
   'A|小 王， 你 是 从 哪儿 来 的？|Xiǎo Wáng, nǐ shì cóng nǎr lái de?|Tiểu Vương, bạn từ đâu đến?',
   'B|我 是 从 北京 来 的。 你 呢？|wǒ shì cóng Běijīng lái de. nǐ ne?|Mình từ Bắc Kinh đến. Còn bạn?',
   'A|我 是 越南 人。 我 从小 就 喜欢 中国 的 歌。|wǒ shì Yuènán rén. wǒ cóngxiǎo jiù xǐhuan Zhōngguó de gē.|Mình là người Việt Nam. Từ nhỏ mình đã thích bài hát Trung Quốc.',
   'B|你 的 汉语 说 得 很 好！|nǐ de Hànyǔ shuō de hěn hǎo!|Bạn nói tiếng Trung giỏi thật!',
   'A|哪里 哪里。 很 多 词 我 还 不 懂。|nǎli nǎli. hěn duō cí wǒ hái bù dǒng.|Đâu có. Nhiều từ mình vẫn chưa hiểu.',
   'B|没关系， 有 问题 可以 问 我。|méi guānxi, yǒu wèntí kěyǐ wèn wǒ.|Không sao, có gì không hiểu cứ hỏi mình.',
   'A|太 好 了， 谢谢 你！ 老师 来 了， 我们 坐下 吧。|tài hǎo le, xièxie nǐ! lǎoshī lái le, wǒmen zuòxià ba.|Tốt quá, cảm ơn bạn! Cô giáo đến rồi, mình ngồi xuống thôi.'
  ],
  gram: [
   {t: '是 … 的: nhấn mạnh nơi chốn, cách thức', x: '你 是 从 哪儿 来 的？ 我 是 从 北京 来 的。'},
   {t: 'Động từ + 得 + 很 好', x: '你 的 汉语 说 得 很 好。 Đáp lời khen một cách khiêm tốn: 哪里 哪里。'},
   {t: '小 + họ: cách gọi thân mật', x: '大家 都 叫 我 小 王: mọi người gọi mình là Tiểu Vương.'}
  ],
  ex: [
   {k: 'nghe', q: 'Tiểu Vương từ đâu đến?', o: ['Bắc Kinh', 'Việt Nam', 'Bài không nói'], e: [5]},
   {k: 'nghe', q: 'Từ nhỏ Tiểu Văn đã thích gì?', o: ['Bài hát Trung Quốc', 'Phim Trung Quốc', 'Món ăn Trung Quốc'], e: [6]},
   {k: 'nghe', q: 'Hôm nay là ngày gì?', o: ['Ngày khai giảng', 'Ngày thi', 'Sinh nhật Tiểu Văn'], e: [1]},
   {k: 'xep', from: 2, n: 4},
   {k: 'dap', l: 7, o: ['我 是 越南 人。|wǒ shì Yuènán rén.', '我 也 很 好。|wǒ yě hěn hǎo.']},
   {k: 'dien', l: 4, w: '从', o: ['离', '在']},
   {k: 'dien', l: 6, w: '从小', o: ['已经', '经常']}
  ]
 },
 {
  id: 'h2hk-05', t: 'Mua quần', hz: '买裤子', chu: 'Mua sắm',
  sit: 'Tiểu Văn vào cửa hàng mua một chiếc quần.',
  goal: 'Nói màu và cỡ mình muốn, thử đồ, hỏi giá và trả giá.',
  who: {A: 'Tiểu Văn', B: 'Người bán hàng'},
  lines: [
   'B|你 好， 想 买 什么？|nǐ hǎo, xiǎng mǎi shénme?|Chào bạn, bạn muốn mua gì?',
   'A|我 想 买 一 条 裤子。|wǒ xiǎng mǎi yì tiáo kùzi.|Tôi muốn mua một chiếc quần.',
   'B|你 喜欢 什么 颜色 的？|nǐ xǐhuan shénme yánsè de?|Bạn thích màu gì?',
   'A|我 喜欢 黑色 的。 有 没有？|wǒ xǐhuan hēisè de. yǒu méiyǒu?|Tôi thích màu đen. Có không ạ?',
   'B|有。 这 条 怎么样？ 这 是 新 来 的。|yǒu. zhè tiáo zěnmeyàng? zhè shì xīn lái de.|Có. Chiếc này thế nào? Hàng mới về đấy.',
   'A|颜色 不错， 但是 有点儿 大。 有 没有 小 一点儿 的？|yánsè búcuò, dànshì yǒudiǎnr dà. yǒu méiyǒu xiǎo yìdiǎnr de?|Màu đẹp, nhưng hơi rộng. Có chiếc nào nhỏ hơn một chút không?',
   'B|有， 你 试 一下 这 条。|yǒu, nǐ shì yíxià zhè tiáo.|Có, bạn thử chiếc này xem.',
   'A|这 条 很 好， 不 大 也 不 小。 多少 钱？|zhè tiáo hěn hǎo, bú dà yě bù xiǎo. duōshao qián?|Chiếc này vừa, không rộng cũng không chật. Bao nhiêu tiền?',
   'B|三百 块。|sānbǎi kuài.|Ba trăm tệ.',
   'A|这么 贵！ 便宜 一点儿， 可以 吗？|zhème guì! piányi yìdiǎnr, kěyǐ ma?|Đắt thế! Bớt một chút được không?',
   'B|两 百 八十 块， 不 能 再 便宜 了。|liǎng bǎi bāshí kuài, bù néng zài piányi le.|Hai trăm tám mươi tệ, không bớt được nữa.',
   'A|好 吧， 我 要 了。|hǎo ba, wǒ yào le.|Thôi được, tôi lấy.'
  ],
  gram: [
   {t: '有点儿 + tính từ: hơi … (không như ý)', x: '有点儿 大: hơi rộng. Thường dùng cho điều mình không hài lòng.'},
   {t: 'Tính từ + 一点儿: … hơn một chút', x: '小 一点儿 的: cái nhỏ hơn một chút. 便宜 一点儿: rẻ hơn một chút.'},
   {t: '这么 + tính từ: … thế, … như vậy', x: '这么 贵！ Đắt thế!'}
  ],
  ex: [
   {k: 'nghe', q: 'Tiểu Văn thích màu gì?', o: ['Màu đen', 'Màu trắng', 'Màu đỏ'], e: [3]},
   {k: 'nghe', q: 'Chiếc quần đầu tiên có vấn đề gì?', o: ['Hơi rộng', 'Màu không đẹp', 'Đắt quá'], e: [5]},
   {k: 'nghe', q: 'Cuối cùng chiếc quần giá bao nhiêu?', o: ['280 tệ', '300 tệ', '380 tệ'], e: [8, 9, 10]},
   {k: 'xep', from: 0, n: 4},
   {k: 'dap', l: 9, o: ['这 条 有点儿 大。|zhè tiáo yǒudiǎnr dà.', '我 喜欢 黑色 的。|wǒ xǐhuan hēisè de.']},
   {k: 'dien', l: 9, w: '这么', o: ['那儿', '什么']},
   {k: 'dien', l: 1, w: '条', o: ['本', '口']}
  ]
 },
 {
  id: 'h2hk-06', t: 'Gọi đồ uống', hz: '喝咖啡', chu: 'Ăn uống',
  sit: 'Tiểu Văn và Đại Minh vào quán gọi đồ uống buổi tối.',
  goal: 'Hỏi bạn muốn uống gì, gọi món, hỏi tổng tiền, mời bạn.',
  who: {A: 'Tiểu Văn', B: 'Đại Minh', C: 'Phục vụ'},
  lines: [
   'C|你们 好， 请 坐。 要 喝 什么？|nǐmen hǎo, qǐng zuò. yào hē shénme?|Chào hai bạn, mời ngồi. Hai bạn uống gì?',
   'A|大明， 你 喝 咖啡 还是 喝 茶？|Dàmíng, nǐ hē kāfēi háishi hē chá?|Đại Minh, cậu uống cà phê hay trà?',
   'B|我 要 一 杯 咖啡。 你 呢？|wǒ yào yì bēi kāfēi. nǐ ne?|Mình lấy một cốc cà phê. Còn cậu?',
   'A|晚上 喝 咖啡， 我 会 睡 不 好。 我 要 一 杯 奶茶。|wǎnshang hē kāfēi, wǒ huì shuì bù hǎo. wǒ yào yì bēi nǎichá.|Tối uống cà phê thì mình sẽ ngủ không ngon. Mình lấy một cốc trà sữa.',
   'C|好 的。 咖啡 要 大 杯 的 还是 小 杯 的？|hǎo de. kāfēi yào dà bēi de háishi xiǎo bēi de?|Vâng. Cà phê lấy cốc lớn hay cốc nhỏ ạ?',
   'B|大 杯 的， 谢谢。|dà bēi de, xièxie.|Cốc lớn, cảm ơn.',
   'C|还 要 别的 吗？|hái yào biéde ma?|Còn cần gì khác không ạ?',
   'A|再 要 两 个 面包。 一共 多少 钱？|zài yào liǎng ge miànbāo. yígòng duōshao qián?|Thêm hai cái bánh mì. Tổng cộng bao nhiêu tiền?',
   'C|一共 六十五 块。|yígòng liùshíwǔ kuài.|Tổng cộng sáu mươi lăm tệ.',
   'B|今天 我 请 你， 我 给 钱。|jīntiān wǒ qǐng nǐ, wǒ gěi qián.|Hôm nay mình mời cậu, để mình trả.',
   'A|谢谢！ 下次 我 请 你。|xièxie! xiàcì wǒ qǐng nǐ.|Cảm ơn! Lần sau mình mời cậu.'
  ],
  gram: [
   {t: '会: sẽ (đoán một việc có thể xảy ra)', x: '晚上 喝 咖啡， 我 会 睡 不 好。'},
   {t: '再 + động từ: thêm', x: '再 要 两 个 面包: gọi thêm hai cái bánh mì.'},
   {t: '请: mời (trả tiền cho người khác)', x: '今天 我 请 你: hôm nay mình mời cậu. 下次 我 请 你: lần sau mình mời.'}
  ],
  ex: [
   {k: 'nghe', q: 'Tiểu Văn gọi đồ uống gì?', o: ['Trà sữa', 'Cà phê', 'Trà xanh'], e: [3]},
   {k: 'nghe', q: 'Vì sao Tiểu Văn không uống cà phê?', o: ['Sợ tối ngủ không ngon', 'Không thích vị cà phê', 'Cà phê đắt quá'], e: [3]},
   {k: 'nghe', q: 'Ai trả tiền?', o: ['Đại Minh', 'Tiểu Văn', 'Mỗi người tự trả'], e: [9]},
   {k: 'xep', from: 6, n: 4},
   {k: 'dap', l: 6, o: ['大 杯 的， 谢谢。|dà bēi de, xièxie.', '我 不 喜欢 喝 茶。|wǒ bù xǐhuan hē chá.']},
   {k: 'dien', l: 7, w: '一共', o: ['一起', '一样']},
   {k: 'dien', l: 9, w: '请', o: ['问', '叫']}
  ]
 },
 {
  id: 'h2hk-07', t: 'Nói về gia đình', hz: '我的家人', chu: 'Gia đình',
  sit: 'Đại Minh hỏi Tiểu Văn về gia đình.',
  goal: 'Nói nhà có mấy người, nghề nghiệp, tuổi; hỏi thăm sức khỏe người nhà.',
  who: {A: 'Đại Minh', B: 'Tiểu Văn'},
  lines: [
   'A|小文， 你 家 有 几 口 人？|Xiǎowén, nǐ jiā yǒu jǐ kǒu rén?|Tiểu Văn, nhà cậu có mấy người?',
   'B|我 家 有 四 口 人： 爸爸、 妈妈、 哥哥 和 我。|wǒ jiā yǒu sì kǒu rén: bàba, māma, gēge hé wǒ.|Nhà mình có bốn người: bố, mẹ, anh trai và mình.',
   'A|你 哥哥 做 什么 工作？|nǐ gēge zuò shénme gōngzuò?|Anh cậu làm nghề gì?',
   'B|他 是 医生。 他 和 他 妻子 都 在 医院 工作。|tā shì yīshēng. tā hé tā qīzi dōu zài yīyuàn gōngzuò.|Anh ấy là bác sĩ. Anh ấy và vợ đều làm ở bệnh viện.',
   'A|你 小时候 和 哥哥 经常 一起 玩儿 吗？|nǐ xiǎoshíhou hé gēge jīngcháng yìqǐ wánr ma?|Hồi nhỏ cậu có hay chơi với anh trai không?',
   'B|经常 一起 玩儿。 他 比 我 大 五 岁， 经常 帮 我 学习。|jīngcháng yìqǐ wánr. tā bǐ wǒ dà wǔ suì, jīngcháng bāng wǒ xuéxí.|Hay chơi lắm. Anh ấy hơn mình năm tuổi, thường giúp mình học bài.',
   'A|你 想 家 吗？|nǐ xiǎng jiā ma?|Cậu có nhớ nhà không?',
   'B|很 想。 我 每 个 星期 都 给 妈妈 打电话。|hěn xiǎng. wǒ měi ge xīngqī dōu gěi māma dǎdiànhuà.|Nhớ lắm. Tuần nào mình cũng gọi điện cho mẹ.',
   'A|你 爸爸 妈妈 身体 好 吗？|nǐ bàba māma shēntǐ hǎo ma?|Bố mẹ cậu có khỏe không?',
   'B|他们 身体 都 很 好。 我 希望 过年 的 时候 能 回家 看 他们。|tāmen shēntǐ dōu hěn hǎo. wǒ xīwàng guònián de shíhou néng huíjiā kàn tāmen.|Bố mẹ đều khỏe. Mình mong Tết được về nhà thăm bố mẹ.',
   'A|希望 你 能 回家 过年！|xīwàng nǐ néng huíjiā guònián!|Mong là cậu được về nhà ăn Tết!'
  ],
  gram: [
   {t: '几 口 人: nhà có mấy người', x: '你 家 有 几 口 人？ 口 là lượng từ dùng khi đếm người trong nhà.'},
   {t: 'A 比 B + tính từ + số lượng', x: '他 比 我 大 五 岁: anh ấy hơn mình năm tuổi.'},
   {t: '每 … 都 …: … nào cũng …', x: '每 个 星期 都 给 妈妈 打电话。 想 家: nhớ nhà (想 ở đây là "nhớ").'}
  ],
  ex: [
   {k: 'nghe', q: 'Nhà Tiểu Văn có mấy người?', o: ['Bốn người', 'Ba người', 'Năm người'], e: [1]},
   {k: 'nghe', q: 'Anh trai Tiểu Văn làm nghề gì?', o: ['Bác sĩ', 'Giáo viên', 'Công nhân'], e: [3]},
   {k: 'nghe', q: 'Anh trai hơn Tiểu Văn mấy tuổi?', o: ['5 tuổi', '4 tuổi', '15 tuổi'], e: [5]},
   {k: 'xep', from: 0, n: 4},
   {k: 'dap', l: 6, o: ['他 是 医生。|tā shì yīshēng.', '我 家 有 四 口 人。|wǒ jiā yǒu sì kǒu rén.']},
   {k: 'dien', l: 5, w: '比', o: ['跟', '从']},
   {k: 'dien', l: 9, w: '希望', o: ['已经', '因为']}
  ]
 },
 {
  id: 'h2hk-08', t: 'Thời tiết ngày mai', hz: '明天天气怎么样', chu: 'Thời tiết',
  sit: 'Tiểu Văn và Đại Minh định chơi bóng rổ, hỏi nhau thời tiết ngày mai.',
  goal: 'Hỏi và nói thời tiết, đổi giờ hẹn theo thời tiết, dặn dò.',
  who: {A: 'Tiểu Văn', B: 'Đại Minh'},
  lines: [
   'A|明天 天气 怎么样？|míngtiān tiānqì zěnmeyàng?|Ngày mai thời tiết thế nào?',
   'B|上午 是 晴 天， 下午 可能 会 下雨。|shàngwǔ shì qíng tiān, xiàwǔ kěnéng huì xiàyǔ.|Buổi sáng trời nắng, chiều có thể sẽ mưa.',
   'A|冷 不 冷？|lěng bu lěng?|Có lạnh không?',
   'B|不 太 冷， 但是 风 很 大。|bú tài lěng, dànshì fēng hěn dà.|Không lạnh lắm, nhưng gió to.',
   'A|我们 明天 下午 要 去 打 篮球。|wǒmen míngtiān xiàwǔ yào qù dǎ lánqiú.|Chiều mai bọn mình định đi chơi bóng rổ.',
   'B|下雨 就 不 能 在 外面 打 了。|xiàyǔ jiù bù néng zài wàimiàn dǎ le.|Mưa thì không chơi ngoài trời được nữa.',
   'A|那 我们 上午 去 吧， 上午 天气 好。|nà wǒmen shàngwǔ qù ba, shàngwǔ tiānqì hǎo.|Vậy bọn mình đi buổi sáng đi, sáng trời đẹp.',
   'B|好 啊。 虽然 是 晴 天， 但是 风 很 大， 别 忘 了 多 穿 衣服。|hǎo a. suīrán shì qíng tiān, dànshì fēng hěn dà, bié wàng le duō chuān yīfu.|Được. Tuy trời nắng nhưng gió to, đừng quên mặc thêm áo.',
   'A|知道 了。 我们 几 点 去？|zhīdào le. wǒmen jǐ diǎn qù?|Biết rồi. Mấy giờ mình đi?',
   'B|八 点 半 吧， 我 在 你 家 楼下 等 你。|bā diǎn bàn ba, wǒ zài nǐ jiā lóuxià děng nǐ.|Tám rưỡi nhé, mình đợi cậu ở dưới nhà cậu.',
   'A|好， 明天 见！|hǎo, míngtiān jiàn!|Ừ, mai gặp!'
  ],
  gram: [
   {t: 'Tính từ + 不 + tính từ: câu hỏi chính phản', x: '冷 不 冷？ Có lạnh không?'},
   {t: '虽然 …， 但是 …: tuy … nhưng …', x: '虽然 是 晴 天， 但是 风 很 大。'},
   {t: '就: thì (kết quả của điều kiện)', x: '下雨 就 不 能 在 外面 打 了: mưa thì không chơi ngoài trời được.'}
  ],
  ex: [
   {k: 'nghe', q: 'Chiều mai thời tiết thế nào?', o: ['Có thể mưa', 'Nắng to', 'Có tuyết'], e: [1]},
   {k: 'nghe', q: 'Vì sao họ đổi sang buổi sáng?', o: ['Chiều có thể mưa', 'Chiều Đại Minh bận', 'Buổi sáng sân vắng hơn'], e: [1, 5, 6]},
   {k: 'nghe', q: 'Đại Minh đợi Tiểu Văn ở đâu?', o: ['Dưới nhà Tiểu Văn', 'Ở công viên', 'Ở cổng trường'], e: [9]},
   {k: 'xep', from: 4, n: 4},
   {k: 'dap', l: 2, o: ['我们 去 打 篮球。|wǒmen qù dǎ lánqiú.', '八 点 半 吧。|bā diǎn bàn ba.']},
   {k: 'dien', l: 7, w: '虽然', o: ['因为', '所以']},
   {k: 'dien', l: 8, w: '几', o: ['多', '哪']}
  ]
 },
 {
  id: 'h2hk-09', t: 'Đi sân bay bằng tàu điện', hz: '坐地铁去机场', chu: 'Đi lại',
  sit: 'Tiểu Văn sắp đi xa, bàn với Đại Minh cách ra sân bay.',
  goal: 'So sánh cách đi, hỏi thời gian, nhờ giúp đỡ, hẹn chỗ gặp.',
  who: {A: 'Tiểu Văn', B: 'Đại Minh'},
  lines: [
   'A|大明， 明天 我们 怎么 去 机场？|Dàmíng, míngtiān wǒmen zěnme qù jīchǎng?|Đại Minh, mai mình đi sân bay bằng gì?',
   'B|坐 地铁 吧， 又 快 又 便宜。|zuò dìtiě ba, yòu kuài yòu piányi.|Đi tàu điện ngầm đi, vừa nhanh vừa rẻ.',
   'A|打车 不 是 更 快 吗？|dǎchē bú shì gèng kuài ma?|Đi taxi chẳng phải nhanh hơn sao?',
   'B|早上 路上 车 很 多， 打车 可能 要 一 个 多 小时。|zǎoshang lùshang chē hěn duō, dǎchē kěnéng yào yí ge duō xiǎoshí.|Buổi sáng đường đông xe, đi taxi có thể mất hơn một tiếng.',
   'A|坐 地铁 要 多 长 时间？|zuò dìtiě yào duō cháng shíjiān?|Đi tàu điện mất bao lâu?',
   'B|四十 分钟 就 到 了。 我们 七 点 出门， 八 点 前 能 到。|sìshí fēnzhōng jiù dào le. wǒmen qī diǎn chūmén, bā diǎn qián néng dào.|Bốn mươi phút là đến. Mình ra khỏi nhà lúc bảy giờ, trước tám giờ là đến được.',
   'A|我 的 东西 很 多， 有 两 个 大 包。|wǒ de dōngxi hěn duō, yǒu liǎng ge dà bāo.|Đồ của mình nhiều lắm, có hai cái túi to.',
   'B|没 问题， 我 帮 你 拿 一 个。|méi wèntí, wǒ bāng nǐ ná yí ge.|Không sao, mình xách giúp cậu một cái.',
   'A|你 真 好！ 那 我们 在 哪儿 见？|nǐ zhēn hǎo! nà wǒmen zài nǎr jiàn?|Cậu tốt thật! Vậy mình gặp nhau ở đâu?',
   'B|在 你 家 门口 见， 我 过来 找 你。|zài nǐ jiā ménkǒu jiàn, wǒ guòlai zhǎo nǐ.|Gặp ở cửa nhà cậu, mình qua tìm cậu.',
   'A|好， 谢谢 你！ 明天 七 点 见。|hǎo, xièxie nǐ! míngtiān qī diǎn jiàn.|Được, cảm ơn cậu! Mai gặp lúc bảy giờ.'
  ],
  gram: [
   {t: '又 … 又 …: vừa … vừa …', x: '又 快 又 便宜: vừa nhanh vừa rẻ.'},
   {t: '不 是 … 吗？ chẳng phải … sao?', x: '打车 不 是 更 快 吗？ Người nói nghĩ là taxi nhanh hơn.'},
   {t: 'Động từ + 过来: đến chỗ người nói', x: '我 过来 找 你: mình qua chỗ cậu tìm cậu.'}
  ],
  ex: [
   {k: 'nghe', q: 'Vì sao họ không đi taxi?', o: ['Buổi sáng đường đông xe', 'Taxi rất đắt', 'Tiểu Văn bị say xe'], e: [3]},
   {k: 'nghe', q: 'Đi tàu điện mất bao lâu?', o: ['40 phút', 'Hơn một tiếng', '4 tiếng'], e: [5]},
   {k: 'nghe', q: 'Đại Minh giúp Tiểu Văn việc gì?', o: ['Xách một cái túi', 'Mua vé máy bay', 'Gọi taxi'], e: [7]},
   {k: 'xep', from: 0, n: 4},
   {k: 'dap', l: 6, o: ['坐 地铁 吧。|zuò dìtiě ba.', '四十 分钟 就 到 了。|sìshí fēnzhōng jiù dào le.']},
   {k: 'dien', l: 3, w: '可能', o: ['已经', '为什么']},
   {k: 'dien', l: 4, w: '多', o: ['几', '太']}
  ]
 },
 {
  id: 'h2hk-10', t: 'Rủ bạn đá bóng', hz: '踢足球', chu: 'Thể thao',
  sit: 'Đại Minh và Tiểu Văn nói về môn thể thao mình thích.',
  goal: 'Hỏi và nói sở thích thể thao, nói mình biết hay không biết chơi, rủ bạn.',
  who: {A: 'Đại Minh', B: 'Tiểu Văn'},
  lines: [
   'A|小文， 你 喜欢 什么 运动？|Xiǎowén, nǐ xǐhuan shénme yùndòng?|Tiểu Văn, cậu thích môn thể thao nào?',
   'B|我 喜欢 跑步 和 游泳。 你 呢？|wǒ xǐhuan pǎobù hé yóuyǒng. nǐ ne?|Mình thích chạy bộ và bơi. Còn cậu?',
   'A|我 最 喜欢 踢 足球。 每 个 星期 六 我 都 和 同学 踢 两 个 小时。|wǒ zuì xǐhuan tī zúqiú. měi ge xīngqīliù wǒ dōu hé tóngxué tī liǎng ge xiǎoshí.|Mình thích đá bóng nhất. Thứ bảy nào mình cũng đá với bạn hai tiếng.',
   'B|你 踢 得 怎么样？|nǐ tī de zěnmeyàng?|Cậu đá thế nào?',
   'A|还 可以。 你 会 踢 足球 吗？|hái kěyǐ. nǐ huì tī zúqiú ma?|Cũng tạm được. Cậu biết đá bóng không?',
   'B|不 会。 但是 我 会 打 篮球， 小时候 经常 打。|bú huì. dànshì wǒ huì dǎ lánqiú, xiǎoshíhou jīngcháng dǎ.|Không biết. Nhưng mình biết chơi bóng rổ, hồi nhỏ hay chơi lắm.',
   'A|这 个 星期 六 你 和 我们 一起 去 吧， 我 教 你。|zhè ge xīngqīliù nǐ hé wǒmen yìqǐ qù ba, wǒ jiāo nǐ.|Thứ bảy này cậu đi cùng bọn mình đi, mình dạy cậu.',
   'B|好 啊！ 要 准备 什么？|hǎo a! yào zhǔnbèi shénme?|Hay đấy! Cần chuẩn bị gì?',
   'A|穿 运动 的 衣服 和 鞋， 还 要 多 喝 水。|chuān yùndòng de yīfu hé xié, hái yào duō hē shuǐ.|Mặc quần áo và giày thể thao, còn phải uống nhiều nước.',
   'B|踢 完 了 我们 去 吃饭 吧， 我 请 你们。|tī wán le wǒmen qù chīfàn ba, wǒ qǐng nǐmen.|Đá xong bọn mình đi ăn nhé, mình mời các cậu.',
   'A|太 好 了！ 星期 六 见。|tài hǎo le! xīngqīliù jiàn.|Tuyệt quá! Thứ bảy gặp.'
  ],
  gram: [
   {t: 'Động từ + 得 + 怎么样？', x: '你 踢 得 怎么样？ Hỏi ai đó làm một việc giỏi hay không.'},
   {t: '会: biết (làm việc gì do học mà có)', x: '你 会 踢 足球 吗？ 不 会。'},
   {t: '踢 足球, 打 篮球', x: 'Bóng đá dùng 踢 (đá), bóng rổ dùng 打 (đánh, chơi).'}
  ],
  ex: [
   {k: 'nghe', q: 'Đại Minh thích môn gì nhất?', o: ['Bóng đá', 'Bóng rổ', 'Bơi'], e: [2]},
   {k: 'nghe', q: 'Tiểu Văn biết chơi môn bóng nào?', o: ['Bóng rổ', 'Bóng đá', 'Không biết môn nào'], e: [5]},
   {k: 'nghe', q: 'Mỗi thứ bảy Đại Minh đá bóng bao lâu?', o: ['2 tiếng', '1 tiếng', 'Cả ngày'], e: [2]},
   {k: 'xep', from: 3, n: 4},
   {k: 'dap', l: 3, o: ['我 最 喜欢 踢 足球。|wǒ zuì xǐhuan tī zúqiú.', '我 喜欢 跑步。|wǒ xǐhuan pǎobù.']},
   {k: 'dien', l: 4, w: '踢', o: ['打', '跑']},
   {k: 'dien', l: 9, w: '完', o: ['着', '在']}
  ]
 },
 {
  id: 'h2hk-11', t: 'Gọi điện chúc Tết cô giáo', hz: '新年快乐', chu: 'Lễ Tết',
  sit: 'Tiểu Văn về Việt Nam ăn Tết, gọi điện chúc Tết cô Vương.',
  goal: 'Chúc năm mới, kể ngắn về Tết, hỏi thăm, hẹn gặp lại.',
  who: {A: 'Tiểu Văn', B: 'Cô Vương'},
  lines: [
   'A|喂， 王 老师， 您 好！ 我 是 小文。|wèi, Wáng lǎoshī, nín hǎo! wǒ shì Xiǎowén.|Alô, em chào cô Vương! Em là Tiểu Văn.',
   'B|小文 你 好！ 你 现在 在 越南 吗？|Xiǎowén nǐ hǎo! nǐ xiànzài zài Yuènán ma?|Chào Tiểu Văn! Em đang ở Việt Nam à?',
   'A|是 的， 我 回家 过年 了。 老师， 新年 快乐！|shì de, wǒ huíjiā guònián le. lǎoshī, xīnnián kuàilè!|Vâng ạ, em về nhà ăn Tết rồi. Cô ơi, chúc mừng năm mới!',
   'B|谢谢， 你 也 新年 快乐！ 越南 也 过 新年 吗？|xièxie, nǐ yě xīnnián kuàilè! Yuènán yě guò xīnnián ma?|Cảm ơn em, chúc em năm mới vui vẻ! Việt Nam cũng ăn Tết à?',
   'A|过， 和 中国 一样。 过年 的 时候， 我们 一 家 人 一起 吃饭。|guò, hé Zhōngguó yíyàng. guònián de shíhou, wǒmen yì jiā rén yìqǐ chīfàn.|Có ạ, giống Trung Quốc. Ngày Tết cả nhà em cùng ăn cơm với nhau.',
   'B|真 好。 你 爸爸 妈妈 身体 都 好 吧？|zhēn hǎo. nǐ bàba māma shēntǐ dōu hǎo ba?|Tốt quá. Bố mẹ em đều khỏe chứ?',
   'A|都 很 好， 谢谢 老师。 您 过年 去 哪儿 了？|dōu hěn hǎo, xièxie lǎoshī. nín guònián qù nǎr le?|Đều khỏe ạ, cảm ơn cô. Tết cô đi đâu ạ?',
   'B|我 在 北京， 和 家人 一起 过年。 天气 很 冷， 下 了 两 天 雪。|wǒ zài Běijīng, hé jiārén yìqǐ guònián. tiānqì hěn lěng, xià le liǎng tiān xuě.|Cô ở Bắc Kinh, ăn Tết cùng gia đình. Trời rất lạnh, tuyết rơi hai ngày liền.',
   'A|我们 这儿 不 冷， 也 没有 雪。|wǒmen zhèr bù lěng, yě méiyǒu xuě.|Chỗ em không lạnh, cũng không có tuyết.',
   'B|你 什么 时候 回 学校？|nǐ shénme shíhou huí xuéxiào?|Khi nào em quay lại trường?',
   'A|下 个 星期 就 回去， 到 了 学校 我 去 看 您。|xià ge xīngqī jiù huíqu, dào le xuéxiào wǒ qù kàn nín.|Tuần sau em quay lại, đến trường em sẽ đến thăm cô.',
   'B|好， 我 等 你。 再见！|hǎo, wǒ děng nǐ. zàijiàn!|Ừ, cô đợi em. Tạm biệt em!'
  ],
  gram: [
   {t: '新年 快乐！ chúc mừng năm mới', x: 'Đáp lại: 谢谢， 你 也 新年 快乐！'},
   {t: 'A 和 B 一样: A giống B', x: '和 中国 一样: giống Trung Quốc.'},
   {t: 'Động từ + 了 + thời lượng + tân ngữ', x: '下 了 两 天 雪: tuyết rơi hai ngày.'}
  ],
  ex: [
   {k: 'nghe', q: 'Tiểu Văn đang ở đâu?', o: ['Ở nhà tại Việt Nam', 'Ở Bắc Kinh', 'Ở trường'], e: [1, 2]},
   {k: 'nghe', q: 'Tết ở Bắc Kinh thời tiết thế nào?', o: ['Rất lạnh, có tuyết', 'Nóng', 'Mưa nhiều'], e: [7]},
   {k: 'nghe', q: 'Khi nào Tiểu Văn quay lại trường?', o: ['Tuần sau', 'Tháng sau', 'Ngày mai'], e: [10]},
   {k: 'xep', from: 0, n: 4},
   {k: 'dap', l: 9, o: ['我 回家 过年 了。|wǒ huíjiā guònián le.', '我们 这儿 不 冷。|wǒmen zhèr bù lěng.']},
   {k: 'dien', l: 4, w: '一样', o: ['一起', '一下']},
   {k: 'dien', l: 2, w: '快乐', o: ['快要', '经常']}
  ]
 },
 {
  id: 'h2hk-12', t: 'Gọi điện xin nghỉ ốm', hz: '请假', chu: 'Sức khỏe, trường lớp',
  sit: 'Tiểu Văn bị ốm, gọi điện cho cô Vương xin nghỉ học.',
  goal: 'Giới thiệu mình khi gọi điện, nói lý do, xin nghỉ, hỏi về bài học.',
  who: {A: 'Tiểu Văn', B: 'Cô Vương'},
  lines: [
   'B|喂， 你 好， 请问 你 是 哪 位？|wèi, nǐ hǎo, qǐngwèn nǐ shì nǎ wèi?|Alô, xin chào, xin hỏi ai đấy ạ?',
   'A|王 老师 好， 我 是 小文。 我 今天 不 舒服， 想 请假。|Wáng lǎoshī hǎo, wǒ shì Xiǎowén. wǒ jīntiān bù shūfu, xiǎng qǐngjià.|Em chào cô Vương, em là Tiểu Văn. Hôm nay em không khỏe, em muốn xin nghỉ.',
   'B|你 怎么 了？|nǐ zěnme le?|Em bị sao thế?',
   'A|我 头 疼， 身体 也 很 累， 昨天 晚上 没 睡 好。|wǒ tóu téng, shēntǐ yě hěn lèi, zuótiān wǎnshang méi shuì hǎo.|Em đau đầu, người cũng mệt, tối qua ngủ không ngon.',
   'B|你 去 医院 看病 了 吗？|nǐ qù yīyuàn kànbìng le ma?|Em đi bệnh viện khám chưa?',
   'A|还 没有。 我 现在 就 去。|hái méiyǒu. wǒ xiànzài jiù qù.|Chưa ạ. Em đi ngay bây giờ.',
   'B|好， 你 好 好 休息。 今天 的 课 你 不用 来 了。|hǎo, nǐ hǎohǎo xiūxi. jīntiān de kè nǐ búyòng lái le.|Ừ, em nghỉ ngơi cho tốt. Hôm nay em không cần đến lớp nữa.',
   'A|谢谢 老师。 今天 学 的 课文， 我 可以 问 同学 吗？|xièxie lǎoshī. jīntiān xué de kèwén, wǒ kěyǐ wèn tóngxué ma?|Cảm ơn cô. Bài khóa hôm nay học, em hỏi bạn được không ạ?',
   'B|可以。 你 让 大明 下课 后 告诉 你。|kěyǐ. nǐ ràng Dàmíng xiàkè hòu gàosu nǐ.|Được. Em nhờ Đại Minh tan học kể cho em.',
   'A|好 的。 我 希望 明天 能 来 上课。|hǎo de. wǒ xīwàng míngtiān néng lái shàngkè.|Vâng ạ. Em mong mai đi học được.',
   'B|身体 最 重要， 好 了 再 来。|shēntǐ zuì zhòngyào, hǎo le zài lái.|Sức khỏe là quan trọng nhất, khỏi rồi hãy đến.',
   'A|知道 了， 谢谢 老师， 再见！|zhīdào le, xièxie lǎoshī, zàijiàn!|Em biết rồi, cảm ơn cô, em chào cô!'
  ],
  gram: [
   {t: '请假: xin nghỉ', x: '我 今天 不 舒服， 想 请假。'},
   {t: '让 + người + động từ: bảo, nhờ ai làm gì', x: '你 让 大明 下课 后 告诉 你。'},
   {t: '… 了 再 …: … xong rồi hãy …', x: '好 了 再 来: khỏi rồi hãy đến.'}
  ],
  ex: [
   {k: 'nghe', q: 'Tiểu Văn gọi điện để làm gì?', o: ['Xin nghỉ học', 'Hỏi giờ thi', 'Mời cô đi ăn'], e: [1]},
   {k: 'nghe', q: 'Tiểu Văn đã đi khám chưa?', o: ['Chưa, sắp đi', 'Đi rồi', 'Không muốn đi'], e: [5]},
   {k: 'nghe', q: 'Ai sẽ cho Tiểu Văn biết bài hôm nay?', o: ['Đại Minh', 'Cô Vương', 'Bố mẹ'], e: [8]},
   {k: 'xep', from: 2, n: 4},
   {k: 'dap', l: 2, o: ['我 是 小文。|wǒ shì Xiǎowén.', '我 现在 就 去。|wǒ xiànzài jiù qù.']},
   {k: 'dien', l: 8, w: '让', o: ['在', '从']},
   {k: 'dien', l: 1, w: '请假', o: ['请问', '请进']}
  ]
 },
 {
  id: 'h2hk-13', t: 'Nhận phòng khách sạn', hz: '在酒店', chu: 'Du lịch',
  sit: 'Tiểu Văn đến khách sạn nhận phòng đã đặt qua điện thoại.',
  goal: 'Nói tên, số ngày ở, hỏi phòng, giờ ăn sáng và đường đi.',
  who: {A: 'Tiểu Văn', B: 'Lễ tân'},
  lines: [
   'A|你 好， 我 昨天 打电话 要 了 一 个 房间。|nǐ hǎo, wǒ zuótiān dǎdiànhuà yào le yí ge fángjiān.|Chào anh, hôm qua tôi đã gọi điện đặt một phòng.',
   'B|您 好， 请问 您 姓 什么？|nín hǎo, qǐngwèn nín xìng shénme?|Chào chị, xin hỏi chị họ gì ạ?',
   'A|我 姓 张， 叫 张 小文。|wǒ xìng Zhāng, jiào Zhāng Xiǎowén.|Tôi họ Trương, tên là Trương Tiểu Văn.',
   'B|好 的， 您 要 住 几 天？|hǎo de, nín yào zhù jǐ tiān?|Vâng, chị ở mấy ngày ạ?',
   'A|住 三 天， 星期 五 走。|zhù sān tiān, xīngqīwǔ zǒu.|Ở ba ngày, thứ sáu đi.',
   'B|您 的 房间 在 八 楼， 右边 第 三 个 房间。|nín de fángjiān zài bā lóu, yòubian dì sān ge fángjiān.|Phòng của chị ở tầng tám, phòng thứ ba bên phải.',
   'A|好。 请问， 早饭 在 哪儿 吃？|hǎo. qǐngwèn, zǎofàn zài nǎr chī?|Vâng. Xin hỏi, ăn sáng ở đâu?',
   'B|在 二 楼， 早上 六 点 半 到 九 点。|zài èr lóu, zǎoshang liù diǎn bàn dào jiǔ diǎn.|Ở tầng hai, từ sáu rưỡi đến chín giờ sáng.',
   'A|酒店 离 地铁 近 吗？|jiǔdiàn lí dìtiě jìn ma?|Khách sạn có gần tàu điện ngầm không?',
   'B|很 近， 出门 往 左 走 五 分钟 就 到。|hěn jìn, chūmén wǎng zuǒ zǒu wǔ fēnzhōng jiù dào.|Rất gần, ra cửa rẽ trái đi năm phút là đến.',
   'A|太 好 了， 谢谢！|tài hǎo le, xièxie!|Tốt quá, cảm ơn!',
   'B|不客气， 有 事 可以 打电话 给 我们。|bú kèqi, yǒu shì kěyǐ dǎdiànhuà gěi wǒmen.|Không có gì, có việc gì chị cứ gọi điện cho chúng tôi.'
  ],
  gram: [
   {t: '住 + thời lượng: ở bao lâu', x: '您 要 住 几 天？ 住 三 天。'},
   {t: 'giờ + 到 + giờ: từ … đến …', x: '早上 六 点 半 到 九 点。'},
   {t: '第 + số + lượng từ: thứ …', x: '右边 第 三 个 房间: phòng thứ ba bên phải.'}
  ],
  ex: [
   {k: 'nghe', q: 'Tiểu Văn ở khách sạn mấy ngày?', o: ['3 ngày', '5 ngày', '8 ngày'], e: [4]},
   {k: 'nghe', q: 'Phòng ở tầng mấy?', o: ['Tầng 8', 'Tầng 2', 'Tầng 3'], e: [5]},
   {k: 'nghe', q: 'Ăn sáng ở đâu?', o: ['Tầng 2', 'Tầng 8', 'Ngoài khách sạn'], e: [7]},
   {k: 'xep', from: 6, n: 4},
   {k: 'dap', l: 8, o: ['在 二 楼。|zài èr lóu.', '住 三 天。|zhù sān tiān.']},
   {k: 'dien', l: 9, w: '往', o: ['离', '对']},
   {k: 'dien', l: 3, w: '几', o: ['多', '什么']}
  ]
 },
 {
  id: 'h2hk-14', t: 'Chọn quà sinh nhật', hz: '生日', chu: 'Bạn bè',
  sit: 'Tiểu Văn và Đại Minh bàn nhau chọn quà sinh nhật cho Tiểu Vương.',
  goal: 'Đưa ý kiến, phản đối nhẹ, đề nghị cách khác, hẹn đi mua.',
  who: {A: 'Tiểu Văn', B: 'Đại Minh'},
  lines: [
   'A|大明， 明天 是 小 王 的 生日， 我们 送 她 什么？|Dàmíng, míngtiān shì Xiǎo Wáng de shēngrì, wǒmen sòng tā shénme?|Đại Minh, mai là sinh nhật Tiểu Vương, mình tặng bạn ấy gì đây?',
   'B|她 喜欢 看 书， 我们 送 她 一 本 书 吧。|tā xǐhuan kàn shū, wǒmen sòng tā yì běn shū ba.|Bạn ấy thích đọc sách, mình tặng bạn ấy một quyển sách nhé.',
   'A|她 的 书 已经 很 多 了。 送 她 一 块 手表， 怎么样？|tā de shū yǐjīng hěn duō le. sòng tā yí kuài shǒubiǎo, zěnmeyàng?|Sách của bạn ấy nhiều lắm rồi. Tặng bạn ấy một chiếc đồng hồ, thế nào?',
   'B|手表 太 贵 了 吧？|shǒubiǎo tài guì le ba?|Đồng hồ đắt quá thì phải?',
   'A|我们 两 个 人 一起 买， 一 个 人 一百 块， 就 不 贵 了。|wǒmen liǎng ge rén yìqǐ mǎi, yí ge rén yìbǎi kuài, jiù bú guì le.|Hai đứa mình cùng mua, mỗi người một trăm tệ thì không đắt nữa.',
   'B|这样 也 好。 她 喜欢 什么 颜色？|zhèyàng yě hǎo. tā xǐhuan shénme yánsè?|Thế cũng được. Bạn ấy thích màu gì?',
   'A|她 经常 穿 白色 的 衣服， 我们 买 白色 的 吧。|tā jīngcháng chuān báisè de yīfu, wǒmen mǎi báisè de ba.|Bạn ấy hay mặc đồ trắng, mình mua màu trắng nhé.',
   'B|好。 我们 什么 时候 去 买？|hǎo. wǒmen shénme shíhou qù mǎi?|Được. Khi nào mình đi mua?',
   'A|今天 下午 下课 后 去 商场 吧。|jīntiān xiàwǔ xiàkè hòu qù shāngchǎng ba.|Chiều nay tan học mình đi trung tâm thương mại nhé.',
   'B|行。 明天 晚上 我们 一起 送 给 她。|xíng. míngtiān wǎnshang wǒmen yìqǐ sòng gěi tā.|Được. Tối mai mình cùng tặng bạn ấy.',
   'A|她 会 很 高兴 的！|tā huì hěn gāoxìng de!|Bạn ấy sẽ vui lắm đây!'
  ],
  gram: [
   {t: '送 + người + vật: tặng ai cái gì', x: '我们 送 她 一 本 书 吧。'},
   {t: '已经 … 了: đã … rồi', x: '她 的 书 已经 很 多 了。'},
   {t: '会 … 的: chắc chắn sẽ …', x: '她 会 很 高兴 的！'}
  ],
  ex: [
   {k: 'nghe', q: 'Vì sao họ không tặng sách?', o: ['Bạn ấy đã có nhiều sách', 'Sách đắt quá', 'Bạn ấy không thích đọc'], e: [2]},
   {k: 'nghe', q: 'Mỗi người góp bao nhiêu tiền?', o: ['100 tệ', '200 tệ', '50 tệ'], e: [4]},
   {k: 'nghe', q: 'Họ chọn màu gì?', o: ['Trắng', 'Đen', 'Đỏ'], e: [6]},
   {k: 'xep', from: 0, n: 4},
   {k: 'dap', l: 3, o: ['她 喜欢 看 书。|tā xǐhuan kàn shū.', '今天 下午 去 商场 吧。|jīntiān xiàwǔ qù shāngchǎng ba.']},
   {k: 'dien', l: 2, w: '已经', o: ['为什么', '因为']},
   {k: 'dien', l: 0, w: '送', o: ['让', '往']}
  ]
 },
 {
  id: 'h2hk-15', t: 'Hỏi bài khó', hz: '问题', chu: 'Học tập',
  sit: 'Buổi tối, Tiểu Văn hỏi Đại Minh mấy câu bài tập khó.',
  goal: 'Hỏi nghĩa của từ, nói mình hiểu hay chưa, nói lý do, khuyên nhủ.',
  who: {A: 'Tiểu Văn', B: 'Đại Minh'},
  lines: [
   'A|大明， 这 个 题 你 会 做 吗？|Dàmíng, zhè ge tí nǐ huì zuò ma?|Đại Minh, câu này cậu biết làm không?',
   'B|哪 个？ 我 看 一下。|nǎ ge? wǒ kàn yíxià.|Câu nào? Để mình xem.',
   'A|这 个 词 是 什么 意思？ 我 不 懂。|zhè ge cí shì shénme yìsi? wǒ bù dǒng.|Từ này nghĩa là gì? Mình không hiểu.',
   'B|这 是 快乐， 意思 和 高兴 一样。|zhè shì kuàilè, yìsi hé gāoxìng yíyàng.|Đây là 快乐, nghĩa giống 高兴 (vui).',
   'A|我 明白 了！ 那 这 个 题 呢？|wǒ míngbai le! nà zhè ge tí ne?|Mình hiểu rồi! Thế còn câu này?',
   'B|这 个 题 有点儿 难， 我 也 不 太 会。|zhè ge tí yǒudiǎnr nán, wǒ yě bú tài huì.|Câu này hơi khó, mình cũng không biết làm lắm.',
   'A|那 我们 明天 去 问 王 老师 吧。|nà wǒmen míngtiān qù wèn Wáng lǎoshī ba.|Vậy mai mình đi hỏi cô Vương nhé.',
   'B|好。 你 为什么 这么 晚 还 在 学习？|hǎo. nǐ wèishénme zhème wǎn hái zài xuéxí?|Ừ. Sao muộn thế này cậu còn đang học?',
   'A|因为 下 个 星期 有 考试， 我 要 好 好 准备。|yīnwèi xià ge xīngqī yǒu kǎoshì, wǒ yào hǎohǎo zhǔnbèi.|Vì tuần sau có bài thi, mình phải chuẩn bị kỹ.',
   'B|别 太 累 了， 早 一点儿 睡觉 吧。|bié tài lèi le, zǎo yìdiǎnr shuìjiào ba.|Đừng mệt quá, ngủ sớm một chút đi.',
   'A|好， 做 完 这 个 题 就 睡。|hǎo, zuò wán zhè ge tí jiù shuì.|Ừ, làm xong câu này là mình ngủ.'
  ],
  gram: [
   {t: '… 是 什么 意思？ … nghĩa là gì?', x: '这 个 词 是 什么 意思？ 意思 和 高兴 一样: nghĩa giống 高兴.'},
   {t: '为什么 …？ 因为 …: vì sao? vì …', x: '你 为什么 这么 晚 还 在 学习？ 因为 下 个 星期 有 考试。'},
   {t: 'Động từ + 完 … 就 …: làm xong … là …', x: '做 完 这 个 题 就 睡。'}
  ],
  ex: [
   {k: 'nghe', q: 'Lúc đầu Tiểu Văn không hiểu điều gì?', o: ['Nghĩa của một từ', 'Cách viết một chữ', 'Giờ thi'], e: [2]},
   {k: 'nghe', q: 'Vì sao Tiểu Văn học muộn?', o: ['Tuần sau có thi', 'Mai có lớp sớm', 'Bạn ấy không buồn ngủ'], e: [8]},
   {k: 'nghe', q: 'Câu khó họ định làm thế nào?', o: ['Mai hỏi cô Vương', 'Bỏ qua không làm', 'Tìm trên mạng'], e: [6]},
   {k: 'xep', from: 4, n: 4},
   {k: 'dap', l: 7, o: ['这 个 题 有点儿 难。|zhè ge tí yǒudiǎnr nán.', '我 明白 了。|wǒ míngbai le.']},
   {k: 'dien', l: 7, w: '为什么', o: ['怎么样', '什么']},
   {k: 'dien', l: 8, w: '因为', o: ['所以', '虽然']}
  ]
 }
];
