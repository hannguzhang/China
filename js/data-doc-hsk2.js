/* Đọc hiểu HSK 2 (js/luyen-hsk2.js). Tự soạn cho web này, CHƯA CÓ NGƯỜI BẢN NGỮ DUYỆT.
   Chỉ dùng thẻ HSK 1, thẻ HSK 2 và từ mở rộng đã khai (kiểm tra: tools/kiem-tra-luyen-hsk2.py).
   id: mã bài, không đổi sau khi phát hành. g: nhóm (DOC2_GROUPS). lv: độ khó 1 dễ · 2 vừa · 3 khó hơn.
   lines: "chữ (cách theo từ)|pinyin|nghĩa".
   qs: câu hỏi.
     k: mc chọn đáp án · ds đúng/sai · dien điền thông tin · y ý chính · sl suy luận.
     q: câu hỏi (tiếng Việt); với ds và dien là câu tiếng Trung "chữ|pinyin", chỗ trống viết ___.
     o: lựa chọn, đáp án đúng đứng đầu (web tự trộn). ds không có o mà có a: true (đúng) / false (sai).
     e: các câu căn cứ trong bài (đếm từ 0). x: giải thích tiếng Việt. */
window.DOC2_GROUPS = [
 {k: 'song', name: 'Cuộc sống hằng ngày'},
 {k: 'hoc', name: 'Trường lớp, thầy cô'},
 {k: 'an', name: 'Ăn uống, mua sắm'},
 {k: 'di', name: 'Đi lại, du lịch, thời tiết'}
];
window.READINGS2 = [
 {
  id: 'h2doc-01', g: 'song', lv: 1, t: 'Một ngày của Tiểu Văn', hz: '小文的一天', chu: 'Thời gian biểu',
  lines: [
   '小文 是 越南 人， 她 在 北京 的 一 个 大学 学习 汉语。|Xiǎowén shì Yuènán rén, tā zài Běijīng de yí ge dàxué xuéxí Hànyǔ.|Tiểu Văn là người Việt Nam, bạn ấy học tiếng Trung ở một trường đại học tại Bắc Kinh.',
   '她 住 在 学校 里， 离 教室 很 近。|tā zhù zài xuéxiào lǐ, lí jiàoshì hěn jìn.|Bạn ấy ở trong trường, cách lớp học rất gần.',
   '她 每天 早上 六 点 半 起床， 先 去 跑步。|tā měitiān zǎoshang liù diǎn bàn qǐchuáng, xiān qù pǎobù.|Sáng nào bạn ấy cũng dậy lúc sáu giờ rưỡi, trước tiên đi chạy bộ.',
   '跑 完 了， 她 回 房间 吃 早饭。|pǎo wán le, tā huí fángjiān chī zǎofàn.|Chạy xong, bạn ấy về phòng ăn sáng.',
   '上午 她 在 教室 上课， 中午 和 同学 一起 吃 午饭。|shàngwǔ tā zài jiàoshì shàngkè, zhōngwǔ hé tóngxué yìqǐ chī wǔfàn.|Buổi sáng bạn ấy lên lớp, buổi trưa ăn cơm cùng các bạn.',
   '下午 没有 课 的 时候， 她 经常 去 图书馆 看 书。|xiàwǔ méiyǒu kè de shíhou, tā jīngcháng qù túshūguǎn kàn shū.|Buổi chiều khi không có tiết, bạn ấy thường đến thư viện đọc sách.',
   '晚上 她 学习 两 个 小时， 写 汉字， 读 课文。|wǎnshang tā xuéxí liǎng ge xiǎoshí, xiě Hànzì, dú kèwén.|Buổi tối bạn ấy học hai tiếng: viết chữ Hán, đọc bài khóa.',
   '她 十一 点 睡觉。 她 觉得 每天 都 很 忙， 但是 很 快乐。|tā shíyī diǎn shuìjiào. tā juéde měitiān dōu hěn máng, dànshì hěn kuàilè.|Bạn ấy đi ngủ lúc mười một giờ. Bạn ấy thấy ngày nào cũng bận nhưng rất vui.'
  ],
  qs: [
   {k: 'mc', q: 'Tiểu Văn là người nước nào?', o: ['Người Việt Nam', 'Người Trung Quốc', 'Bài không nói'], e: [0], x: 'Câu đầu: 小文 是 越南 人 (Tiểu Văn là người Việt Nam). Bạn ấy chỉ học ở Bắc Kinh.'},
   {k: 'ds', q: '小文 住 的 地方 离 教室 很 远。|Xiǎowén zhù de dìfang lí jiàoshì hěn yuǎn.', a: false, e: [1], x: 'Bài viết 离 教室 很 近 (cách lớp học rất gần), không phải 远 (xa).'},
   {k: 'dien', q: '小文 每天 早上 ___ 点 半 起床。|Xiǎowén měitiān zǎoshang ___ diǎn bàn qǐchuáng.', o: ['六', '七', '十一'], e: [2], x: 'Bài viết 六 点 半 起床 (dậy lúc 6 giờ rưỡi). 十一 点 là giờ đi ngủ.'},
   {k: 'mc', q: 'Buổi chiều không có tiết, Tiểu Văn thường làm gì?', o: ['Đến thư viện đọc sách', 'Đi chạy bộ', 'Về phòng ngủ'], e: [5], x: '经常 去 图书馆 看 书: thường đến thư viện đọc sách. Chạy bộ là việc buổi sáng.'},
   {k: 'y', q: 'Đoạn văn chủ yếu nói về điều gì?', o: ['Một ngày bình thường của Tiểu Văn', 'Cách học chữ Hán cho nhanh', 'Thư viện của trường đại học'], e: [0, 7], x: 'Bài kể lần lượt sáng, trưa, chiều, tối của Tiểu Văn và kết bằng cảm nhận về mỗi ngày.'},
   {k: 'sl', q: 'Từ đoạn văn có thể đoán điều gì?', o: ['Tiểu Văn đi đến lớp không mất nhiều thời gian', 'Tiểu Văn không thích học tiếng Trung', 'Tiểu Văn đi ngủ trước 10 giờ'], e: [1], x: 'Bạn ấy ở trong trường và 离 教室 很 近 nên đi đến lớp nhanh. Hai ý kia trái với bài: bạn ấy 很 快乐 và ngủ lúc 11 giờ.'}
  ]
 },
 {
  id: 'h2doc-02', g: 'hoc', lv: 2, t: 'Cô giáo tiếng Trung của chúng tôi', hz: '我们的汉语老师', chu: 'Thầy cô',
  lines: [
   '我们 的 汉语 老师 姓 王， 我们 都 叫 她 王 老师。|wǒmen de Hànyǔ lǎoshī xìng Wáng, wǒmen dōu jiào tā Wáng lǎoshī.|Cô giáo tiếng Trung của chúng tôi họ Vương, chúng tôi đều gọi cô là cô Vương.',
   '王 老师 个子 不 高， 很 喜欢 穿 红色 的 衣服。|Wáng lǎoshī gèzi bù gāo, hěn xǐhuan chuān hóngsè de yīfu.|Cô Vương dáng người không cao, rất thích mặc quần áo màu đỏ.',
   '她 上课 的 时候 说话 很 慢， 我们 都 听 得 懂。|tā shàngkè de shíhou shuōhuà hěn màn, wǒmen dōu tīng de dǒng.|Lúc lên lớp cô nói rất chậm, chúng tôi đều nghe hiểu.',
   '她 经常 让 我们 两 个 人 一起 说 汉语。|tā jīngcháng ràng wǒmen liǎng ge rén yìqǐ shuō Hànyǔ.|Cô thường cho chúng tôi nói tiếng Trung theo cặp hai người.',
   '我们 说 错 了， 她 也 不 生气， 再 教 我们 一 次。|wǒmen shuō cuò le, tā yě bù shēngqì, zài jiāo wǒmen yí cì.|Chúng tôi nói sai, cô cũng không giận mà dạy lại một lần nữa.',
   '王 老师 还 教 我们 唱 中国 歌。|Wáng lǎoshī hái jiāo wǒmen chàng Zhōngguó gē.|Cô Vương còn dạy chúng tôi hát bài hát Trung Quốc.',
   '下 个 月 是 中国 的 新年， 王 老师 要 回 中国 过年。|xià ge yuè shì Zhōngguó de xīnnián, Wáng lǎoshī yào huí Zhōngguó guònián.|Tháng sau là Tết của Trung Quốc, cô Vương sẽ về Trung Quốc ăn Tết.',
   '我们 都 很 喜欢 王 老师， 希望 她 早 一点儿 回来。|wǒmen dōu hěn xǐhuan Wáng lǎoshī, xīwàng tā zǎo yìdiǎnr huílai.|Chúng tôi đều rất quý cô Vương, mong cô sớm quay lại.'
  ],
  qs: [
   {k: 'mc', q: 'Cô giáo họ gì?', o: ['Họ Vương (王)', 'Họ Trương (张)', 'Bài không nói'], e: [0], x: '我们 的 汉语 老师 姓 王: cô giáo họ Vương.'},
   {k: 'ds', q: '王 老师 个子 很 高。|Wáng lǎoshī gèzi hěn gāo.', a: false, e: [1], x: 'Bài viết 个子 不 高 (dáng người không cao).'},
   {k: 'mc', q: 'Vì sao học sinh nghe hiểu được cô giảng?', o: ['Cô nói rất chậm', 'Cô giảng bằng tiếng Việt', 'Cô viết hết lên bảng'], e: [2], x: '说话 很 慢， 我们 都 听 得 懂: cô nói chậm nên cả lớp nghe hiểu.'},
   {k: 'dien', q: '王 老师 经常 让 我们 两 个 人 ___ 说 汉语。|Wáng lǎoshī jīngcháng ràng wǒmen liǎng ge rén ___ shuō Hànyǔ.', o: ['一起', '一样', '一下'], e: [3], x: '两 个 人 一起 说: hai người cùng nói với nhau (luyện theo cặp).'},
   {k: 'y', q: 'Đoạn văn chủ yếu nói về ai?', o: ['Cô giáo dạy tiếng Trung của người viết', 'Một bạn cùng lớp của người viết', 'Một ca sĩ Trung Quốc'], e: [0, 7], x: 'Từ đầu đến cuối bài đều kể về cô Vương: dáng người, cách dạy và tình cảm của học sinh với cô.'},
   {k: 'sl', q: 'Từ đoạn văn có thể đoán điều gì?', o: ['Cô Vương là người Trung Quốc', 'Cô Vương không biết hát', 'Học sinh không thích cô Vương'], e: [6], x: 'Cô 回 中国 过年 (về Trung Quốc ăn Tết) nên có thể đoán cô là người Trung Quốc. Hai ý kia trái với câu 6 và câu 8 của bài.'}
  ]
 },
 {
  id: 'h2doc-03', g: 'an', lv: 1, t: 'Bữa trưa ở quán ăn', hz: '在饭馆吃饭', chu: 'Ăn uống',
  lines: [
   '星期天 中午， 我 和 妈妈 去 学校 旁边 的 饭馆 吃饭。|xīngqītiān zhōngwǔ, wǒ hé māma qù xuéxiào pángbiān de fànguǎn chīfàn.|Trưa chủ nhật, tôi và mẹ đi ăn ở quán cạnh trường.',
   '这 个 饭馆 不 大， 但是 人 很 多。|zhè ge fànguǎn bú dà, dànshì rén hěn duō.|Quán này không lớn nhưng rất đông người.',
   '服务员 很 快 就 来 了， 问 我们 要 吃 什么。|fúwùyuán hěn kuài jiù lái le, wèn wǒmen yào chī shénme.|Phục vụ đến rất nhanh, hỏi chúng tôi muốn ăn gì.',
   '妈妈 喜欢 吃 鱼， 我们 要 了 一 条 鱼。|māma xǐhuan chī yú, wǒmen yào le yì tiáo yú.|Mẹ thích ăn cá, chúng tôi gọi một con cá.',
   '我 不 太 喜欢 吃 肉， 就 要 了 一 碗 面条儿。|wǒ bú tài xǐhuan chī ròu, jiù yào le yì wǎn miàntiáor.|Tôi không thích ăn thịt lắm nên gọi một bát mì.',
   '妈妈 想 喝 绿茶， 我 要 了 一 杯 奶茶。|māma xiǎng hē lǜchá, wǒ yào le yì bēi nǎichá.|Mẹ muốn uống trà xanh, tôi gọi một cốc trà sữa.',
   '鱼 做 得 很 好吃， 面条儿 也 不错。|yú zuò de hěn hǎochī, miàntiáor yě búcuò.|Cá nấu rất ngon, mì cũng khá ngon.',
   '吃 完 饭， 一共 九十八 块 钱， 不 贵。|chī wán fàn, yígòng jiǔshíbā kuài qián, bú guì.|Ăn xong, tổng cộng chín mươi tám tệ, không đắt.',
   '妈妈 说， 下次 还 要 来 这儿 吃饭。|māma shuō, xiàcì hái yào lái zhèr chīfàn.|Mẹ nói lần sau còn muốn đến đây ăn.'
  ],
  qs: [
   {k: 'mc', q: 'Hai mẹ con đi ăn vào lúc nào?', o: ['Trưa chủ nhật', 'Tối thứ bảy', 'Sáng chủ nhật'], e: [0], x: '星期天 中午: trưa chủ nhật.'},
   {k: 'ds', q: '这 个 饭馆 很 大。|zhè ge fànguǎn hěn dà.', a: false, e: [1], x: 'Bài viết 饭馆 不 大 (quán không lớn), chỉ là đông người.'},
   {k: 'dien', q: '妈妈 想 喝 ___。|māma xiǎng hē ___.', o: ['绿茶', '奶茶', '红茶'], e: [5], x: 'Mẹ muốn uống 绿茶 (trà xanh). 奶茶 (trà sữa) là của người viết.'},
   {k: 'mc', q: 'Bữa ăn hết bao nhiêu tiền?', o: ['98 tệ', '89 tệ', '908 tệ'], e: [7], x: '九十八 块: chín mươi tám tệ.'},
   {k: 'y', q: 'Ý chính của đoạn văn là gì?', o: ['Một bữa trưa ngon ở quán ăn gần trường', 'Cách nấu món cá', 'Vì sao người viết không ăn thịt'], e: [0, 6, 8], x: 'Bài kể cả bữa trưa: đi đâu, gọi món gì, món ăn ngon, giá không đắt và muốn quay lại.'},
   {k: 'sl', q: 'Có thể đoán điều gì?', o: ['Hai mẹ con hài lòng với quán ăn này', 'Quán ăn này rất đắt', 'Người viết rất thích ăn thịt'], e: [7, 8], x: '下次 还 要 来 (lần sau còn muốn đến) cho thấy họ hài lòng. Bài nói 不 贵 và 不 太 喜欢 吃 肉 nên hai ý kia sai.'}
  ]
 },
 {
  id: 'h2doc-04', g: 'di', lv: 2, t: 'Đi du lịch Bắc Kinh', hz: '去北京旅游', chu: 'Du lịch',
  lines: [
   '去年 七 月， 我 和 爸爸 妈妈 去 北京 旅游 了。|qùnián qī yuè, wǒ hé bàba māma qù Běijīng lǚyóu le.|Tháng bảy năm ngoái, tôi cùng bố mẹ đi du lịch Bắc Kinh.',
   '我们 是 坐 飞机 去 的， 从 我 家 到 北京 要 四 个 多 小时。|wǒmen shì zuò fēijī qù de, cóng wǒ jiā dào Běijīng yào sì ge duō xiǎoshí.|Chúng tôi đi bằng máy bay, từ nhà tôi đến Bắc Kinh mất hơn bốn tiếng.',
   '北京 七 月 很 热， 但是 有时候 也 下雨。|Běijīng qī yuè hěn rè, dànshì yǒushíhou yě xiàyǔ.|Tháng bảy Bắc Kinh rất nóng, nhưng đôi khi cũng mưa.',
   '在 北京， 我们 每天 都 坐 地铁 出门， 又 快 又 便宜。|zài Běijīng, wǒmen měitiān dōu zuò dìtiě chūmén, yòu kuài yòu piányi.|Ở Bắc Kinh, ngày nào chúng tôi cũng đi tàu điện ngầm, vừa nhanh vừa rẻ.',
   '我们 去 了 很 多 有名 的 地方， 还 吃 了 很 多 好吃 的 东西。|wǒmen qù le hěn duō yǒumíng de dìfang, hái chī le hěn duō hǎochī de dōngxi.|Chúng tôi đã đến nhiều nơi nổi tiếng, còn ăn nhiều món ngon.',
   '我 最 喜欢 的 是 北京 的 饺子。|wǒ zuì xǐhuan de shì Běijīng de jiǎozi.|Món tôi thích nhất là sủi cảo Bắc Kinh.',
   '爸爸 给 我 买 了 一 块 新 手表。|bàba gěi wǒ mǎi le yí kuài xīn shǒubiǎo.|Bố mua cho tôi một chiếc đồng hồ đeo tay mới.',
   '这 是 我 第 一 次 出国， 我 觉得 非常 有意思。|zhè shì wǒ dì yī cì chūguó, wǒ juéde fēicháng yǒuyìsi.|Đây là lần đầu tôi ra nước ngoài, tôi thấy vô cùng thú vị.',
   '我 希望 明年 还 能 去 中国 旅游。|wǒ xīwàng míngnián hái néng qù Zhōngguó lǚyóu.|Tôi mong năm sau lại được đi du lịch Trung Quốc.'
  ],
  qs: [
   {k: 'mc', q: 'Gia đình người viết đến Bắc Kinh bằng gì?', o: ['Máy bay', 'Tàu hỏa', 'Ô tô'], e: [1], x: '我们 是 坐 飞机 去 的: chúng tôi đi bằng máy bay.'},
   {k: 'ds', q: '在 北京， 他们 每天 都 打车 出门。|zài Běijīng, tāmen měitiān dōu dǎchē chūmén.', a: false, e: [3], x: 'Họ đi 地铁 (tàu điện ngầm), không phải 打车 (đi taxi).'},
   {k: 'dien', q: '从 我 家 到 北京 要 四 个 多 ___。|cóng wǒ jiā dào Běijīng yào sì ge duō ___.', o: ['小时', '分钟', '星期'], e: [1], x: '四 个 多 小时: hơn bốn tiếng. 分钟 (phút) và 星期 (tuần) không hợp.'},
   {k: 'mc', q: 'Ở Bắc Kinh, người viết thích nhất món gì?', o: ['Sủi cảo (饺子)', 'Mì (面条儿)', 'Bánh bao (包子)'], e: [5], x: '我 最 喜欢 的 是 北京 的 饺子: thích nhất sủi cảo.'},
   {k: 'y', q: 'Đoạn văn kể về chuyện gì?', o: ['Chuyến du lịch Bắc Kinh của gia đình người viết', 'Cách đi tàu điện ngầm ở Bắc Kinh', 'Thời tiết Bắc Kinh trong tháng bảy'], e: [0, 8], x: 'Cả bài kể chuyến đi: đi bằng gì, thời tiết, đi lại, ăn gì, mua gì và cảm nhận. Tàu điện và thời tiết chỉ là chi tiết.'},
   {k: 'sl', q: 'Có thể biết điều gì về người viết?', o: ['Trước chuyến này người viết chưa từng ra nước ngoài', 'Người viết không thích Bắc Kinh', 'Người viết đi Bắc Kinh một mình'], e: [7], x: '第一 次 出国: lần đầu ra nước ngoài. Người viết đi cùng bố mẹ và muốn quay lại, nên hai ý kia sai.'}
  ]
 },
 {
  id: 'h2doc-05', g: 'song', lv: 1, t: 'Gia đình tôi', hz: '我的家', chu: 'Gia đình',
  lines: [
   '我 家 有 五 口 人： 爷爷、 奶奶、 爸爸、 妈妈 和 我。|wǒ jiā yǒu wǔ kǒu rén: yéye, nǎinai, bàba, māma hé wǒ.|Nhà tôi có năm người: ông, bà, bố, mẹ và tôi.',
   '我们 的 房子 不 大， 前面 有 很 多 树。|wǒmen de fángzi bú dà, qiánmiàn yǒu hěn duō shù.|Nhà chúng tôi không lớn, phía trước có nhiều cây.',
   '爷爷 奶奶 已经 七十 多 岁 了， 但是 身体 很 好。|yéye nǎinai yǐjīng qīshí duō suì le, dànshì shēntǐ hěn hǎo.|Ông bà đã hơn bảy mươi tuổi nhưng sức khỏe rất tốt.',
   '他们 每天 早上 都 去 公园 走 一 个 小时。|tāmen měitiān zǎoshang dōu qù gōngyuán zǒu yí ge xiǎoshí.|Sáng nào ông bà cũng ra công viên đi bộ một tiếng.',
   '爸爸 在 医院 工作， 他 是 医生， 每天 都 很 忙。|bàba zài yīyuàn gōngzuò, tā shì yīshēng, měitiān dōu hěn máng.|Bố làm ở bệnh viện, bố là bác sĩ, ngày nào cũng rất bận.',
   '妈妈 是 老师， 在 一 个 中学 教 汉语。|māma shì lǎoshī, zài yí ge zhōngxué jiāo Hànyǔ.|Mẹ là giáo viên, dạy tiếng Trung ở một trường trung học.',
   '妈妈 做饭 做 得 很 好吃， 我 最 喜欢 吃 她 做 的 鱼。|māma zuòfàn zuò de hěn hǎochī, wǒ zuì xǐhuan chī tā zuò de yú.|Mẹ nấu ăn rất ngon, tôi thích nhất món cá mẹ làm.',
   '晚上 我们 一 家 人 一起 吃 晚饭， 一起 看 电视。|wǎnshang wǒmen yì jiā rén yìqǐ chī wǎnfàn, yìqǐ kàn diànshì.|Buổi tối cả nhà cùng ăn cơm tối, cùng xem ti vi.',
   '我 很 爱 我 的 家。|wǒ hěn ài wǒ de jiā.|Tôi rất yêu gia đình mình.'
  ],
  qs: [
   {k: 'mc', q: 'Nhà người viết có mấy người?', o: ['Năm người', 'Bốn người', 'Sáu người'], e: [0], x: '我 家 有 五 口 人: nhà có năm người (ông, bà, bố, mẹ, tôi).'},
   {k: 'ds', q: '爷爷 奶奶 身体 不 太 好。|yéye nǎinai shēntǐ bú tài hǎo.', a: false, e: [2], x: 'Bài viết ông bà đã hơn 70 tuổi 但是 身体 很 好 (nhưng sức khỏe rất tốt).'},
   {k: 'dien', q: '爸爸 在 ___ 工作。|bàba zài ___ gōngzuò.', o: ['医院', '中学', '公司'], e: [4], x: 'Bố là bác sĩ, làm ở 医院 (bệnh viện). 中学 là nơi mẹ dạy.'},
   {k: 'mc', q: 'Người viết thích nhất món nào mẹ nấu?', o: ['Cá', 'Sủi cảo', 'Mì'], e: [6], x: '我 最 喜欢 吃 她 做 的 鱼: thích nhất món cá mẹ làm.'},
   {k: 'y', q: 'Đoạn văn chủ yếu nói về điều gì?', o: ['Gia đình của người viết', 'Công việc của bố', 'Ngôi nhà mới'], e: [0, 8], x: 'Bài giới thiệu từng người trong nhà và kết bằng 我 很 爱 我 的 家.'},
   {k: 'sl', q: 'Có thể đoán điều gì?', o: ['Gia đình người viết sống vui vẻ, gắn bó', 'Bố người viết có nhiều thời gian rảnh', 'Người viết ít khi ăn cơm ở nhà'], e: [7, 8], x: 'Cả nhà cùng ăn tối, cùng xem ti vi, người viết rất yêu gia đình. Bố 每天 都 很 忙 nên ý 2 sai; ý 3 trái với câu 8.'}
  ]
 },
 {
  id: 'h2doc-06', g: 'song', lv: 1, t: 'Phòng của tôi', hz: '我的房间', chu: 'Nhà cửa',
  lines: [
   '这 是 我 的 房间， 我 的 房间 不 大， 但是 很 干净。|zhè shì wǒ de fángjiān, wǒ de fángjiān bú dà, dànshì hěn gānjìng.|Đây là phòng của tôi, phòng không lớn nhưng rất sạch.',
   '房间 里 有 床、 桌子 和 椅子。|fángjiān lǐ yǒu chuáng, zhuōzi hé yǐzi.|Trong phòng có giường, bàn và ghế.',
   '床 在 左边， 桌子 在 右边。|chuáng zài zuǒbian, zhuōzi zài yòubian.|Giường ở bên trái, bàn ở bên phải.',
   '桌子 上面 有 电脑 和 很 多 书。|zhuōzi shàngmiàn yǒu diànnǎo hé hěn duō shū.|Trên bàn có máy tính và nhiều sách.',
   '我 每天 在 这儿 学习、 上网。|wǒ měitiān zài zhèr xuéxí, shàngwǎng.|Hằng ngày tôi học và lên mạng ở đây.',
   '床 下面 经常 有 一 只 白色 的 小 猫。|chuáng xiàmiàn jīngcháng yǒu yì zhī báisè de xiǎo māo.|Dưới gầm giường thường có một con mèo nhỏ màu trắng.',
   '它 是 我 的 好 朋友。|tā shì wǒ de hǎo péngyou.|Nó là bạn tốt của tôi.',
   '我 喜欢 我 的 房间， 因为 在 这儿 我 觉得 很 舒服。|wǒ xǐhuan wǒ de fángjiān, yīnwèi zài zhèr wǒ juéde hěn shūfu.|Tôi thích phòng mình vì ở đây tôi thấy rất thoải mái.'
  ],
  qs: [
   {k: 'mc', q: 'Phòng của người viết thế nào?', o: ['Không lớn nhưng sạch', 'Rất lớn và đẹp', 'Nhỏ và bừa bộn'], e: [0], x: '房间 不 大， 但是 很 干净: không lớn nhưng rất sạch.'},
   {k: 'ds', q: '床 在 右边。|chuáng zài yòubian.', a: false, e: [2], x: 'Giường ở 左边 (bên trái), bàn mới ở bên phải.'},
   {k: 'dien', q: '桌子 上面 有 电脑 和 很 多 ___。|zhuōzi shàngmiàn yǒu diànnǎo hé hěn duō ___.', o: ['书', '杯子', '衣服'], e: [3], x: 'Trên bàn có máy tính và nhiều 书 (sách).'},
   {k: 'mc', q: 'Con mèo thường ở đâu?', o: ['Dưới gầm giường', 'Trên bàn', 'Sau ghế'], e: [5], x: '床 下面 经常 有 一 只 白色 的 小 猫.'},
   {k: 'y', q: 'Ý chính của đoạn văn là gì?', o: ['Căn phòng người viết yêu thích', 'Con mèo của người viết', 'Cách dọn phòng cho sạch'], e: [0, 7], x: 'Bài tả căn phòng (đồ đạc, việc làm ở đó) và kết bằng lý do người viết thích nó. Con mèo chỉ là một chi tiết.'},
   {k: 'sl', q: 'Có thể đoán điều gì?', o: ['Người viết nuôi một con mèo', 'Người viết ở chung phòng với bạn', 'Trong phòng không có bàn'], e: [5, 6], x: 'Con mèo hay nằm dưới giường và là "bạn tốt" của người viết, nên có thể đoán đó là mèo người viết nuôi. Ý 3 trái với câu 2.'}
  ]
 },
 {
  id: 'h2doc-07', g: 'song', lv: 2, t: 'Chủ nhật của tôi', hz: '我的星期天', chu: 'Ngày nghỉ',
  lines: [
   '星期天 我 不用 上课， 可以 睡 得 晚 一点儿。|xīngqītiān wǒ búyòng shàngkè, kěyǐ shuì de wǎn yìdiǎnr.|Chủ nhật tôi không phải lên lớp, có thể ngủ muộn hơn một chút.',
   '我 九 点 起床， 吃 完 早饭 就 去 超市 买 东西。|wǒ jiǔ diǎn qǐchuáng, chī wán zǎofàn jiù qù chāoshì mǎi dōngxi.|Tôi dậy lúc chín giờ, ăn sáng xong là đi siêu thị mua đồ.',
   '超市 离 我 家 不 远， 走路 十 分钟 就 到 了。|chāoshì lí wǒ jiā bù yuǎn, zǒulù shí fēnzhōng jiù dào le.|Siêu thị cách nhà tôi không xa, đi bộ mười phút là đến.',
   '我 买 了 水果、 牛奶 和 面包， 一共 花 了 五十 块 钱。|wǒ mǎi le shuǐguǒ, niúnǎi hé miànbāo, yígòng huā le wǔshí kuài qián.|Tôi mua hoa quả, sữa và bánh mì, tổng cộng hết năm mươi tệ.',
   '中午 我 自己 做饭， 做 了 一 碗 面条儿。|zhōngwǔ wǒ zìjǐ zuòfàn, zuò le yì wǎn miàntiáor.|Buổi trưa tôi tự nấu ăn, nấu một bát mì.',
   '下午 我 和 朋友 去 电影院 看 电影。|xiàwǔ wǒ hé péngyou qù diànyǐngyuàn kàn diànyǐng.|Buổi chiều tôi và bạn đi rạp xem phim.',
   '电影 很 有意思， 我们 都 很 喜欢。|diànyǐng hěn yǒuyìsi, wǒmen dōu hěn xǐhuan.|Phim rất hay, chúng tôi đều rất thích.',
   '晚上 我 给 妈妈 打电话， 告诉 她 我 这 个 星期 学 了 什么。|wǎnshang wǒ gěi māma dǎdiànhuà, gàosu tā wǒ zhè ge xīngqī xué le shénme.|Buổi tối tôi gọi điện cho mẹ, kể cho mẹ tuần này tôi đã học những gì.',
   '星期天 虽然 很 忙， 但是 我 过 得 很 快乐。|xīngqītiān suīrán hěn máng, dànshì wǒ guò de hěn kuàilè.|Chủ nhật tuy bận nhưng tôi sống rất vui.'
  ],
  qs: [
   {k: 'mc', q: 'Chủ nhật người viết dậy lúc mấy giờ?', o: ['9 giờ', '7 giờ', '10 giờ'], e: [1], x: '我 九 点 起床: dậy lúc 9 giờ.'},
   {k: 'ds', q: '超市 离 我 家 很 远。|chāoshì lí wǒ jiā hěn yuǎn.', a: false, e: [2], x: 'Bài viết 不 远, đi bộ mười phút là đến.'},
   {k: 'dien', q: '我 买 了 水果、 牛奶 和 面包， 一共 花 了 ___ 块 钱。|wǒ mǎi le shuǐguǒ, niúnǎi hé miànbāo, yígòng huā le ___ kuài qián.', o: ['五十', '十', '十五'], e: [3], x: '一共 花 了 五十 块 钱: tổng cộng hết 50 tệ.'},
   {k: 'mc', q: 'Buổi chiều người viết làm gì?', o: ['Đi xem phim với bạn', 'Tự nấu ăn', 'Gọi điện cho mẹ'], e: [5], x: '下午 … 去 电影院 看 电影. Nấu ăn là buổi trưa, gọi điện là buổi tối.'},
   {k: 'y', q: 'Đoạn văn kể về điều gì?', o: ['Một ngày chủ nhật của người viết', 'Siêu thị gần nhà', 'Một bộ phim hay'], e: [0, 8], x: 'Bài kể lần lượt sáng, trưa, chiều, tối của ngày chủ nhật.'},
   {k: 'sl', q: 'Có thể đoán điều gì?', o: ['Ngày thường người viết phải dậy sớm hơn để đi học', 'Người viết không biết nấu ăn', 'Người viết sống cùng mẹ'], e: [0], x: 'Chủ nhật 不用 上课 nên "có thể ngủ muộn hơn": ngày thường phải dậy sớm. Người viết tự nấu mì và gọi điện cho mẹ, nên hai ý kia sai.'}
  ]
 },
 {
  id: 'h2doc-08', g: 'song', lv: 2, t: 'Sở thích của tôi', hz: '我的爱好', chu: 'Thể thao',
  lines: [
   '我 的 爱好 是 运动。 我 从小 就 喜欢 跑步 和 游泳。|wǒ de àihào shì yùndòng. wǒ cóngxiǎo jiù xǐhuan pǎobù hé yóuyǒng.|Sở thích của tôi là thể thao. Từ nhỏ tôi đã thích chạy bộ và bơi.',
   '现在 我 每天 早上 都 跑 半 个 小时。|xiànzài wǒ měitiān zǎoshang dōu pǎo bàn ge xiǎoshí.|Bây giờ sáng nào tôi cũng chạy nửa tiếng.',
   '星期 六 下午， 我 经常 和 同学 去 学校 外面 踢 足球。|xīngqīliù xiàwǔ, wǒ jīngcháng hé tóngxué qù xuéxiào wàimiàn tī zúqiú.|Chiều thứ bảy, tôi thường cùng bạn ra ngoài trường đá bóng.',
   '我 足球 踢 得 不 太 好， 但是 我 觉得 很 有意思。|wǒ zúqiú tī de bú tài hǎo, dànshì wǒ juéde hěn yǒuyìsi.|Tôi đá bóng không giỏi lắm, nhưng tôi thấy rất vui.',
   '我 的 好 朋友 大明 篮球 打 得 非常 好， 他 也 教 我 打 篮球。|wǒ de hǎo péngyou Dàmíng lánqiú dǎ de fēicháng hǎo, tā yě jiāo wǒ dǎ lánqiú.|Bạn thân tôi là Đại Minh chơi bóng rổ rất giỏi, cậu ấy cũng dạy tôi chơi bóng rổ.',
   '运动 让 我 身体 很 好， 我 很 少 生病。|yùndòng ràng wǒ shēntǐ hěn hǎo, wǒ hěn shǎo shēngbìng.|Thể thao giúp tôi khỏe mạnh, tôi rất ít khi ốm.',
   '电视 上 有 足球 的 时候， 我 和 爸爸 经常 一起 看。|diànshì shang yǒu zúqiú de shíhou, wǒ hé bàba jīngcháng yìqǐ kàn.|Khi trên ti vi có bóng đá, tôi và bố thường cùng xem.',
   '我 希望 大家 都 能 多 运动。|wǒ xīwàng dàjiā dōu néng duō yùndòng.|Tôi mong mọi người đều chịu khó vận động nhiều hơn.'
  ],
  qs: [
   {k: 'mc', q: 'Từ nhỏ người viết đã thích môn gì?', o: ['Chạy bộ và bơi', 'Bóng đá và bóng rổ', 'Chỉ bóng rổ'], e: [0], x: '我 从小 就 喜欢 跑步 和 游泳.'},
   {k: 'ds', q: '我 足球 踢 得 非常 好。|wǒ zúqiú tī de fēicháng hǎo.', a: false, e: [3], x: 'Bài viết 踢 得 不 太 好 (đá không giỏi lắm). Người chơi rất giỏi là Đại Minh, và đó là bóng rổ.'},
   {k: 'dien', q: '我 的 好 朋友 大明 ___ 打 得 非常 好。|wǒ de hǎo péngyou Dàmíng ___ dǎ de fēicháng hǎo.', o: ['篮球', '足球', '游泳'], e: [4], x: 'Đại Minh 篮球 打 得 非常 好 (chơi bóng rổ rất giỏi).'},
   {k: 'mc', q: 'Người viết thường xem bóng đá với ai?', o: ['Với bố', 'Với Đại Minh', 'Với mẹ'], e: [6], x: '我 和 爸爸 经常 一起 看.'},
   {k: 'y', q: 'Ý chính của đoạn văn là gì?', o: ['Sở thích thể thao của người viết', 'Đội bóng của trường', 'Cách chạy bộ đúng'], e: [0, 7], x: 'Câu đầu nói thẳng 我 的 爱好 是 运动, các câu sau kể từng môn.'},
   {k: 'sl', q: 'Có thể đoán điều gì?', o: ['Người viết thấy thể thao tốt cho sức khỏe', 'Người viết đá bóng giỏi nhất lớp', 'Người viết hay bị ốm'], e: [5, 7], x: 'Người viết nói thể thao làm mình khỏe, ít ốm, và mong mọi người vận động nhiều. Hai ý kia trái với câu 4 và câu 6.'}
  ]
 },
 {
  id: 'h2doc-09', g: 'hoc', lv: 1, t: 'Khai giảng rồi', hz: '开学了', chu: 'Trường lớp',
  lines: [
   '今天 是 九 月 一 号， 学校 开学 了。|jīntiān shì jiǔ yuè yī hào, xuéxiào kāixué le.|Hôm nay là ngày 1 tháng 9, trường khai giảng rồi.',
   '早上 七 点， 我 就 到 了 学校。|zǎoshang qī diǎn, wǒ jiù dào le xuéxiào.|Mới bảy giờ sáng tôi đã đến trường.',
   '学校 里 人 很 多， 大家 都 很 高兴。|xuéxiào lǐ rén hěn duō, dàjiā dōu hěn gāoxìng.|Trong trường rất đông người, ai cũng vui.',
   '我 现在 是 高中 学生 了， 我们 的 教室 在 三 楼。|wǒ xiànzài shì gāozhōng xuésheng le, wǒmen de jiàoshì zài sān lóu.|Bây giờ tôi đã là học sinh trung học phổ thông, lớp chúng tôi ở tầng ba.',
   '教室 很 大， 也 很 干净。 我 的 同学 有的 是 新 同学， 有的 是 老 同学。|jiàoshì hěn dà, yě hěn gānjìng. wǒ de tóngxué yǒude shì xīn tóngxué, yǒude shì lǎo tóngxué.|Phòng học rộng và sạch. Bạn cùng lớp có người là bạn mới, có người là bạn cũ.',
   '八 点 王 老师 来 了， 她 是 我们 的 新 老师。|bā diǎn Wáng lǎoshī lái le, tā shì wǒmen de xīn lǎoshī.|Tám giờ cô Vương đến, cô là giáo viên mới của chúng tôi.',
   '王 老师 让 我们 每 个 人 介绍 自己。|Wáng lǎoshī ràng wǒmen měi ge rén jièshào zìjǐ.|Cô Vương bảo mỗi người tự giới thiệu.',
   '下午 老师 给 了 我们 新 课本， 我们 开始 上课 了。|xiàwǔ lǎoshī gěi le wǒmen xīn kèběn, wǒmen kāishǐ shàngkè le.|Buổi chiều cô phát sách mới, chúng tôi bắt đầu học.',
   '我 希望 这 一 年 能 学 到 很 多 知识。|wǒ xīwàng zhè yì nián néng xué dào hěn duō zhīshi.|Tôi mong năm nay học được nhiều kiến thức.'
  ],
  qs: [
   {k: 'mc', q: 'Ngày khai giảng là ngày nào?', o: ['Ngày 1 tháng 9', 'Ngày 9 tháng 1', 'Ngày 1 tháng 8'], e: [0], x: '九 月 一 号: ngày 1 tháng 9 (tiếng Trung nói tháng trước, ngày sau).'},
   {k: 'ds', q: '我们 的 教室 在 二 楼。|wǒmen de jiàoshì zài èr lóu.', a: false, e: [3], x: 'Lớp ở 三 楼 (tầng ba).'},
   {k: 'dien', q: '王 老师 让 我们 每 个 人 介绍 ___。|Wáng lǎoshī ràng wǒmen měi ge rén jièshào ___.', o: ['自己', '老师', '教室'], e: [6], x: '介绍 自己: tự giới thiệu (giới thiệu bản thân).'},
   {k: 'mc', q: 'Người viết đang học cấp nào?', o: ['Trung học phổ thông (高中)', 'Đại học', 'Tiểu học'], e: [3], x: '我 现在 是 高中 学生 了.'},
   {k: 'y', q: 'Ý chính của đoạn văn là gì?', o: ['Ngày khai giảng năm học mới của người viết', 'Cô giáo Vương', 'Phòng học mới'], e: [0, 8], x: 'Bài kể ngày khai giảng từ sáng đến chiều và mong ước cho năm học mới.'},
   {k: 'sl', q: 'Có thể đoán điều gì?', o: ['Người viết đến trường sớm hơn giờ vào lớp', 'Người viết không quen ai trong lớp', 'Người viết không thích đi học'], e: [1, 5], x: 'Người viết đến lúc 7 giờ, 8 giờ cô giáo mới đến. Lớp có 老 同学 (bạn cũ) nên ý 2 sai; người viết mong học được nhiều nên ý 3 sai.'}
  ]
 },
 {
  id: 'h2doc-10', g: 'hoc', lv: 2, t: 'Chuẩn bị thi', hz: '准备考试', chu: 'Học tập',
  lines: [
   '下 个 星期 一 我们 有 汉语 考试。|xià ge xīngqīyī wǒmen yǒu Hànyǔ kǎoshì.|Thứ hai tuần sau chúng tôi có bài thi tiếng Trung.',
   '这 次 考试 很 重要， 所以 大家 都 在 认真 准备。|zhè cì kǎoshì hěn zhòngyào, suǒyǐ dàjiā dōu zài rènzhēn zhǔnbèi.|Kỳ thi này rất quan trọng, nên mọi người đều đang chăm chỉ chuẩn bị.',
   '我 每天 晚上 都 读 课文、 写 汉字。|wǒ měitiān wǎnshang dōu dú kèwén, xiě Hànzì.|Tối nào tôi cũng đọc bài khóa, viết chữ Hán.',
   '有的 词 我 记 不 住， 我 就 写 在 本子 上， 经常 看。|yǒude cí wǒ jì bu zhù, wǒ jiù xiě zài běnzi shang, jīngcháng kàn.|Có từ tôi không nhớ được, tôi viết vào vở và thường xuyên xem lại.',
   '有 问题 的 时候， 我 就 去 问 老师 和 同学。|yǒu wèntí de shíhou, wǒ jiù qù wèn lǎoshī hé tóngxué.|Khi có chỗ không hiểu, tôi đi hỏi thầy cô và bạn.',
   '昨天 我 和 大明 一起 学习 了 三 个 小时。|zuótiān wǒ hé Dàmíng yìqǐ xuéxí le sān ge xiǎoshí.|Hôm qua tôi và Đại Minh cùng học ba tiếng.',
   '他 听 和 说 都 很 好， 但是 汉字 写 得 不 太 好。|tā tīng hé shuō dōu hěn hǎo, dànshì Hànzì xiě de bú tài hǎo.|Cậu ấy nghe và nói đều giỏi, nhưng viết chữ Hán không đẹp lắm.',
   '我 汉字 写 得 不错， 就 教 他 写。 他 教 我 说。|wǒ Hànzì xiě de búcuò, jiù jiāo tā xiě. tā jiāo wǒ shuō.|Tôi viết chữ Hán khá, nên dạy cậu ấy viết. Cậu ấy dạy tôi nói.',
   '我 希望 我们 这 次 考试 都 能 考 得 好。|wǒ xīwàng wǒmen zhè cì kǎoshì dōu néng kǎo de hǎo.|Tôi mong lần thi này cả hai đều thi tốt.'
  ],
  qs: [
   {k: 'mc', q: 'Khi nào có bài thi?', o: ['Thứ hai tuần sau', 'Thứ hai tuần này', 'Ngày mai'], e: [0], x: '下 个 星期 一: thứ hai tuần sau.'},
   {k: 'ds', q: '大明 汉字 写 得 很 好。|Dàmíng Hànzì xiě de hěn hǎo.', a: false, e: [6], x: 'Đại Minh nghe nói giỏi nhưng 汉字 写 得 不 太 好 (viết chữ Hán không đẹp lắm).'},
   {k: 'dien', q: '有的 词 我 记 不 住， 我 就 写 在 ___ 上。|yǒude cí wǒ jì bu zhù, wǒ jiù xiě zài ___ shang.', o: ['本子', '桌子', '电脑'], e: [3], x: '写 在 本子 上: viết vào vở.'},
   {k: 'mc', q: 'Hai bạn giúp nhau thế nào?', o: ['Người viết dạy viết chữ, Đại Minh dạy nói', 'Đại Minh dạy viết chữ cho người viết', 'Cô giáo dạy riêng cho cả hai'], e: [7], x: '我 … 教 他 写。 他 教 我 说。'},
   {k: 'y', q: 'Ý chính của đoạn văn là gì?', o: ['Người viết chuẩn bị cho bài thi tiếng Trung', 'Cách viết chữ Hán đẹp', 'Một ngày ở trường'], e: [0, 1], x: 'Cả bài kể người viết ôn thi thế nào: đọc, viết, ghi từ, hỏi bài, học cùng bạn.'},
   {k: 'sl', q: 'Có thể đoán điều gì?', o: ['Người viết và Đại Minh mỗi người giỏi một mặt', 'Người viết không lo gì về bài thi', 'Đại Minh viết chữ Hán đẹp hơn người viết'], e: [6, 7], x: 'Đại Minh giỏi nghe nói, người viết giỏi viết chữ, nên hai người dạy nhau. Ý 3 trái với câu 7 và câu 8.'}
  ]
 },
 {
  id: 'h2doc-11', g: 'hoc', lv: 3, t: 'Học chữ Hán', hz: '学汉字', chu: 'Học tập',
  lines: [
   '我 学习 汉语 已经 一 年 了。|wǒ xuéxí Hànyǔ yǐjīng yì nián le.|Tôi học tiếng Trung đã được một năm.',
   '我 觉得 说 汉语 不 太 难， 写 汉字 很 难。|wǒ juéde shuō Hànyǔ bú tài nán, xiě Hànzì hěn nán.|Tôi thấy nói tiếng Trung không khó lắm, viết chữ Hán mới khó.',
   '有的 汉字 很 难 写， 我 常常 写 错。|yǒude Hànzì hěn nán xiě, wǒ chángcháng xiě cuò.|Có chữ rất khó viết, tôi hay viết sai.',
   '王 老师 说， 写 汉字 要 多 写、 多 看。|Wáng lǎoshī shuō, xiě Hànzì yào duō xiě, duō kàn.|Cô Vương nói viết chữ Hán phải viết nhiều, nhìn nhiều.',
   '所以 我 每天 用 笔 写 二十 个 汉字。|suǒyǐ wǒ měitiān yòng bǐ xiě èrshí ge Hànzì.|Vì vậy mỗi ngày tôi dùng bút viết hai mươi chữ Hán.',
   '写 的 时候， 我 还 读 出来， 这样 我 能 记住 怎么 读。|xiě de shíhou, wǒ hái dú chūlai, zhèyàng wǒ néng jìzhù zěnme dú.|Lúc viết tôi còn đọc thành tiếng, như vậy tôi nhớ được cách đọc.',
   '现在 我 已经 认识 五百 多 个 汉字 了。|xiànzài wǒ yǐjīng rènshi wǔbǎi duō ge Hànzì le.|Bây giờ tôi đã biết hơn năm trăm chữ Hán.',
   '我 觉得 汉字 很 有意思， 每 个 字 都 有 自己 的 意思。|wǒ juéde Hànzì hěn yǒuyìsi, měi ge zì dōu yǒu zìjǐ de yìsi.|Tôi thấy chữ Hán rất thú vị, chữ nào cũng có nghĩa riêng.',
   '虽然 学 汉字 很 难， 但是 我 很 喜欢。|suīrán xué Hànzì hěn nán, dànshì wǒ hěn xǐhuan.|Tuy học chữ Hán khó nhưng tôi rất thích.'
  ],
  qs: [
   {k: 'mc', q: 'Người viết học tiếng Trung bao lâu rồi?', o: ['Một năm', 'Hai năm', 'Năm tháng'], e: [0], x: '已经 一 年 了: đã được một năm.'},
   {k: 'ds', q: '我 觉得 说 汉语 比 写 汉字 难。|wǒ juéde shuō Hànyǔ bǐ xiě Hànzì nán.', a: false, e: [1], x: 'Ngược lại: nói 不 太 难, viết chữ Hán 很 难.'},
   {k: 'dien', q: '我 每天 用 笔 写 ___ 个 汉字。|wǒ měitiān yòng bǐ xiě ___ ge Hànzì.', o: ['二十', '十二', '五百'], e: [4], x: 'Mỗi ngày viết 二十 (20) chữ. 五百 là số chữ người viết đã biết.'},
   {k: 'mc', q: 'Vì sao người viết vừa viết vừa đọc thành tiếng?', o: ['Để nhớ cách đọc', 'Để cô giáo nghe', 'Để viết nhanh hơn'], e: [5], x: '这样 我 能 记住 怎么 读: như vậy nhớ được cách đọc.'},
   {k: 'y', q: 'Ý chính của đoạn văn là gì?', o: ['Người viết học chữ Hán như thế nào', 'Cô Vương dạy học ra sao', 'Lịch sử của chữ Hán'], e: [0, 8], x: 'Bài kể cái khó của chữ Hán, cách người viết luyện và cảm nhận của người viết.'},
   {k: 'sl', q: 'Có thể đoán điều gì?', o: ['Người viết luyện viết rất chăm chỉ', 'Người viết thấy chữ Hán dễ', 'Người viết không có giáo viên'], e: [4, 6], x: 'Ngày nào cũng viết 20 chữ và đã biết hơn 500 chữ sau một năm. Bài có nhắc cô Vương và nói chữ Hán 很 难, nên hai ý kia sai.'}
  ]
 },
 {
  id: 'h2doc-12', g: 'hoc', lv: 2, t: 'Bạn cùng lớp của tôi', hz: '我的同学', chu: 'Bạn bè',
  lines: [
   '大明 是 我 的 同学， 也 是 我 的 好 朋友。|Dàmíng shì wǒ de tóngxué, yě shì wǒ de hǎo péngyou.|Đại Minh là bạn cùng lớp, cũng là bạn thân của tôi.',
   '他 个子 很 高， 眼睛 很 大， 很 喜欢 笑。|tā gèzi hěn gāo, yǎnjing hěn dà, hěn xǐhuan xiào.|Cậu ấy cao, mắt to, rất hay cười.',
   '大明 是 北京 人， 他 家 离 学校 很 近。|Dàmíng shì Běijīng rén, tā jiā lí xuéxiào hěn jìn.|Đại Minh là người Bắc Kinh, nhà cậu ấy gần trường.',
   '他 学习 很 认真， 上课 的 时候 经常 回答 老师 的 问题。|tā xuéxí hěn rènzhēn, shàngkè de shíhou jīngcháng huídá lǎoshī de wèntí.|Cậu ấy học rất chăm, trong giờ học hay trả lời câu hỏi của thầy cô.',
   '我 有 不 懂 的 地方， 他 都 会 帮 我。|wǒ yǒu bù dǒng de dìfang, tā dōu huì bāng wǒ.|Chỗ nào tôi không hiểu, cậu ấy đều giúp tôi.',
   '大明 很 喜欢 运动， 篮球 打 得 很 好。|Dàmíng hěn xǐhuan yùndòng, lánqiú dǎ de hěn hǎo.|Đại Minh rất thích thể thao, chơi bóng rổ rất giỏi.',
   '他 还 会 唱 很 多 中国 歌， 有时候 在 班 里 唱 给 我们 听。|tā hái huì chàng hěn duō Zhōngguó gē, yǒushíhou zài bān lǐ chàng gěi wǒmen tīng.|Cậu ấy còn biết hát nhiều bài hát Trung Quốc, đôi khi hát cho cả lớp nghe.',
   '大家 都 很 喜欢 他。|dàjiā dōu hěn xǐhuan tā.|Mọi người đều rất quý cậu ấy.'
  ],
  qs: [
   {k: 'mc', q: 'Đại Minh là người ở đâu?', o: ['Bắc Kinh', 'Việt Nam', 'Bài không nói'], e: [2], x: '大明 是 北京 人.'},
   {k: 'ds', q: '大明 个子 不 高。|Dàmíng gèzi bù gāo.', a: false, e: [1], x: 'Bài viết 个子 很 高 (rất cao).'},
   {k: 'dien', q: '大明 上课 的 时候 经常 ___ 老师 的 问题。|Dàmíng shàngkè de shíhou jīngcháng ___ lǎoshī de wèntí.', o: ['回答', '告诉', '介绍'], e: [3], x: '回答 老师 的 问题: trả lời câu hỏi của thầy cô.'},
   {k: 'mc', q: 'Đại Minh chơi giỏi môn thể thao nào?', o: ['Bóng rổ', 'Bóng đá', 'Bơi'], e: [5], x: '篮球 打 得 很 好.'},
   {k: 'y', q: 'Ý chính của đoạn văn là gì?', o: ['Giới thiệu một người bạn cùng lớp', 'Đội bóng rổ của lớp', 'Thành phố Bắc Kinh'], e: [0, 7], x: 'Cả bài tả Đại Minh: ngoại hình, quê, việc học, sở thích và tình cảm của mọi người.'},
   {k: 'sl', q: 'Có thể đoán điều gì?', o: ['Đại Minh vừa học tốt vừa hay giúp bạn', 'Đại Minh không thích hát', 'Người viết không thân với Đại Minh'], e: [3, 4], x: 'Cậu ấy học chăm, hay trả lời câu hỏi và luôn giúp người viết. Ý 2 trái với câu 7, ý 3 trái với câu 1.'}
  ]
 },
 {
  id: 'h2doc-13', g: 'an', lv: 1, t: 'Đi siêu thị', hz: '去超市', chu: 'Mua sắm',
  lines: [
   '今天 下午 我 和 妈妈 去 超市 买 东西。|jīntiān xiàwǔ wǒ hé māma qù chāoshì mǎi dōngxi.|Chiều nay tôi và mẹ đi siêu thị mua đồ.',
   '超市 里 的 东西 很 多， 也 很 便宜。|chāoshì lǐ de dōngxi hěn duō, yě hěn piányi.|Đồ trong siêu thị rất nhiều, cũng rẻ.',
   '妈妈 买 了 两 斤 苹果 和 一 条 鱼。|māma mǎi le liǎng jīn píngguǒ hé yì tiáo yú.|Mẹ mua hai cân táo và một con cá.',
   '我 想 买 牛奶 和 面包， 明天 早上 吃。|wǒ xiǎng mǎi niúnǎi hé miànbāo, míngtiān zǎoshang chī.|Tôi muốn mua sữa và bánh mì để sáng mai ăn.',
   '我们 还 买 了 鸡蛋 和 一些 菜。|wǒmen hái mǎi le jīdàn hé yìxiē cài.|Chúng tôi còn mua trứng và ít rau.',
   '爸爸 喜欢 喝 茶， 妈妈 给 他 买 了 绿茶。|bàba xǐhuan hē chá, māma gěi tā mǎi le lǜchá.|Bố thích uống trà, mẹ mua cho bố trà xanh.',
   '一共 一百 二十 块 钱。|yígòng yìbǎi èrshí kuài qián.|Tổng cộng một trăm hai mươi tệ.',
   '东西 太 多 了， 我 帮 妈妈 拿 了 两 个 包。|dōngxi tài duō le, wǒ bāng māma ná le liǎng ge bāo.|Đồ nhiều quá, tôi xách giúp mẹ hai túi.',
   '回到 家， 爸爸 说 我们 买 了 太 多 东西。|huídào jiā, bàba shuō wǒmen mǎi le tài duō dōngxi.|Về đến nhà, bố nói chúng tôi mua nhiều đồ quá.'
  ],
  qs: [
   {k: 'mc', q: 'Mẹ mua bao nhiêu táo?', o: ['Hai cân (斤)', 'Một cân (斤)', 'Năm cân (斤)'], e: [2], x: '两 斤 苹果: hai cân táo (1 斤 = 0,5 kg).'},
   {k: 'ds', q: '超市 里 的 东西 很 贵。|chāoshì lǐ de dōngxi hěn guì.', a: false, e: [1], x: 'Bài viết 很 便宜 (rẻ).'},
   {k: 'dien', q: '爸爸 喜欢 喝 茶， 妈妈 给 他 买 了 ___。|bàba xǐhuan hē chá, māma gěi tā mǎi le ___.', o: ['绿茶', '红茶', '咖啡'], e: [5], x: 'Mẹ mua 绿茶 (trà xanh) cho bố.'},
   {k: 'mc', q: 'Hết tổng cộng bao nhiêu tiền?', o: ['120 tệ', '102 tệ', '220 tệ'], e: [6], x: '一百 二十 块: một trăm hai mươi tệ.'},
   {k: 'y', q: 'Ý chính của đoạn văn là gì?', o: ['Một buổi đi siêu thị cùng mẹ', 'Món ăn bố thích', 'Cách chọn hoa quả ngon'], e: [0], x: 'Bài kể hai mẹ con đi siêu thị: mua gì, hết bao nhiêu, về nhà ra sao.'},
   {k: 'sl', q: 'Có thể đoán điều gì?', o: ['Sáng mai người viết sẽ ăn sữa và bánh mì', 'Bố cũng đi siêu thị cùng', 'Người viết không thích uống sữa'], e: [3], x: 'Người viết mua sữa và bánh mì 明天 早上 吃. Bố ở nhà (回到 家， 爸爸 说 …) nên ý 2 sai.'}
  ]
 },
 {
  id: 'h2doc-14', g: 'an', lv: 2, t: 'Mua áo', hz: '买衣服', chu: 'Mua sắm',
  lines: [
   '天气 冷 了， 我 想 买 一 件 新 衣服。|tiānqì lěng le, wǒ xiǎng mǎi yí jiàn xīn yīfu.|Trời lạnh rồi, tôi muốn mua một chiếc áo mới.',
   '星期 六 上午， 我 和 姐姐 去 了 学校 旁边 的 商场。|xīngqīliù shàngwǔ, wǒ hé jiějie qù le xuéxiào pángbiān de shāngchǎng.|Sáng thứ bảy, tôi và chị gái đi trung tâm thương mại cạnh trường.',
   '商场 里 的 衣服 很 漂亮， 但是 有点儿 贵。|shāngchǎng lǐ de yīfu hěn piàoliang, dànshì yǒudiǎnr guì.|Quần áo ở đó rất đẹp nhưng hơi đắt.',
   '我 看到 了 一 件 红色 的 衣服， 很 好看。|wǒ kàndào le yí jiàn hóngsè de yīfu, hěn hǎokàn.|Tôi thấy một chiếc áo màu đỏ rất đẹp.',
   '我 试 了 一下， 有点儿 大。|wǒ shì le yíxià, yǒudiǎnr dà.|Tôi mặc thử, hơi rộng.',
   '姐姐 说， 黑色 的 那 件 更 好看， 也 不 大 不 小。|jiějie shuō, hēisè de nà jiàn gèng hǎokàn, yě bú dà bù xiǎo.|Chị nói chiếc màu đen đẹp hơn, lại vừa người.',
   '黑色 的 衣服 三百 块， 姐姐 说 太 贵 了。|hēisè de yīfu sānbǎi kuài, jiějie shuō tài guì le.|Áo đen giá ba trăm tệ, chị nói đắt quá.',
   '最后 我 买 了 一 件 白色 的， 两 百 块。|zuìhòu wǒ mǎi le yí jiàn báisè de, liǎng bǎi kuài.|Cuối cùng tôi mua một chiếc màu trắng, hai trăm tệ.',
   '姐姐 也 买 了 一 条 裤子。 我们 都 很 高兴。|jiějie yě mǎi le yì tiáo kùzi. wǒmen dōu hěn gāoxìng.|Chị cũng mua một chiếc quần. Cả hai đều rất vui.'
  ],
  qs: [
   {k: 'mc', q: 'Vì sao người viết muốn mua áo mới?', o: ['Trời trở lạnh', 'Sắp đến sinh nhật', 'Áo cũ bị hỏng'], e: [0], x: '天气 冷 了: trời lạnh rồi.'},
   {k: 'ds', q: '红色 的 衣服 有点儿 小。|hóngsè de yīfu yǒudiǎnr xiǎo.', a: false, e: [4], x: 'Áo đỏ 有点儿 大 (hơi rộng), không phải nhỏ.'},
   {k: 'dien', q: '最后 我 买 了 一 件 ___ 的。|zuìhòu wǒ mǎi le yí jiàn ___ de.', o: ['白色', '黑色', '红色'], e: [7], x: 'Cuối cùng mua chiếc 白色 (màu trắng).'},
   {k: 'mc', q: 'Chị gái mua gì?', o: ['Một chiếc quần', 'Một chiếc áo đen', 'Không mua gì'], e: [8], x: '姐姐 也 买 了 一 条 裤子.'},
   {k: 'y', q: 'Ý chính của đoạn văn là gì?', o: ['Hai chị em đi mua quần áo', 'Trung tâm thương mại cạnh trường', 'Màu sắc người viết thích nhất'], e: [0, 1, 8], x: 'Bài kể chuyến đi mua áo: vì sao đi, thử áo nào, cuối cùng mua gì.'},
   {k: 'sl', q: 'Có thể đoán điều gì?', o: ['Người viết không mua áo đen vì giá đắt', 'Người viết thích màu đen nhất', 'Chị gái không đi cùng người viết'], e: [6, 7], x: 'Áo đen đẹp và vừa nhưng 太 贵 了, sau đó người viết mua chiếc trắng rẻ hơn.'}
  ]
 },
 {
  id: 'h2doc-15', g: 'an', lv: 2, t: 'Tôi học nấu ăn', hz: '我学做饭', chu: 'Ăn uống',
  lines: [
   '小时候 我 不 会 做饭， 都 是 妈妈 给 我 做。|xiǎoshíhou wǒ bú huì zuòfàn, dōu shì māma gěi wǒ zuò.|Hồi nhỏ tôi không biết nấu ăn, đều là mẹ nấu cho.',
   '上 大学 后， 我 一 个 人 住， 开始 自己 做饭。|shàng dàxué hòu, wǒ yí ge rén zhù, kāishǐ zìjǐ zuòfàn.|Lên đại học, tôi ở một mình nên bắt đầu tự nấu ăn.',
   '第 一 次 做饭 的 时候， 我 做 的 菜 一点儿 也 不 好吃。|dì yī cì zuòfàn de shíhou, wǒ zuò de cài yìdiǎnr yě bù hǎochī.|Lần đầu nấu, món tôi làm chẳng ngon chút nào.',
   '我 就 给 妈妈 打电话， 问 她 怎么 做。|wǒ jiù gěi māma dǎdiànhuà, wèn tā zěnme zuò.|Tôi bèn gọi điện cho mẹ hỏi cách làm.',
   '妈妈 很 高兴， 她 教 我 做 了 很 多 菜。|māma hěn gāoxìng, tā jiāo wǒ zuò le hěn duō cài.|Mẹ rất vui, mẹ dạy tôi nấu nhiều món.',
   '现在 我 会 做 鸡蛋 面条儿， 也 会 做 鱼。|xiànzài wǒ huì zuò jīdàn miàntiáor, yě huì zuò yú.|Bây giờ tôi biết nấu mì trứng, cũng biết nấu cá.',
   '我 做 的 鱼 很 好吃， 同学 们 都 喜欢 吃。|wǒ zuò de yú hěn hǎochī, tóngxué men dōu xǐhuan chī.|Món cá tôi nấu rất ngon, các bạn đều thích ăn.',
   '我 觉得 做饭 很 有意思， 也 比 在 饭馆 吃饭 便宜。|wǒ juéde zuòfàn hěn yǒuyìsi, yě bǐ zài fànguǎn chīfàn piányi.|Tôi thấy nấu ăn rất thú vị, lại rẻ hơn ăn ở quán.',
   '过年 回家 的 时候， 我 要 给 爸爸 妈妈 做 一 次 饭。|guònián huíjiā de shíhou, wǒ yào gěi bàba māma zuò yí cì fàn.|Tết về nhà, tôi sẽ nấu cho bố mẹ một bữa.'
  ],
  qs: [
   {k: 'mc', q: 'Người viết bắt đầu tự nấu ăn khi nào?', o: ['Khi lên đại học và ở một mình', 'Khi còn nhỏ', 'Khi về nhà ăn Tết'], e: [1], x: '上 大学 后， 我 一 个 人 住， 开始 自己 做饭.'},
   {k: 'ds', q: '第 一 次 做 的 菜 很 好吃。|dì yī cì zuò de cài hěn hǎochī.', a: false, e: [2], x: 'Lần đầu món ăn 一点儿 也 不 好吃 (chẳng ngon chút nào).'},
   {k: 'dien', q: '我 就 给 ___ 打电话， 问 她 怎么 做。|wǒ jiù gěi ___ dǎdiànhuà, wèn tā zěnme zuò.', o: ['妈妈', '爸爸', '同学'], e: [3], x: 'Người viết gọi cho 妈妈 (mẹ). Chữ 她 (cô ấy, bà ấy) cũng cho biết đó là phụ nữ.'},
   {k: 'mc', q: 'Bây giờ người viết nấu được món gì?', o: ['Mì trứng và cá', 'Sủi cảo', 'Chỉ nấu được cơm'], e: [5], x: '我 会 做 鸡蛋 面条儿， 也 会 做 鱼.'},
   {k: 'y', q: 'Ý chính của đoạn văn là gì?', o: ['Người viết học nấu ăn', 'Quán ăn gần trường', 'Món cá của mẹ'], e: [0, 7], x: 'Bài kể người viết từ không biết nấu đến nấu được nhiều món và thấy nấu ăn thú vị.'},
   {k: 'sl', q: 'Có thể đoán điều gì?', o: ['Trước khi lên đại học, người viết sống cùng bố mẹ', 'Người viết không thích nấu ăn', 'Các bạn không thích món cá của người viết'], e: [0, 1], x: 'Hồi nhỏ mẹ nấu cho, lên đại học mới "ở một mình", nên trước đó sống cùng gia đình. Hai ý kia trái với câu 7 và câu 8.'}
  ]
 },
 {
  id: 'h2doc-16', g: 'an', lv: 3, t: 'Quán nhỏ dưới nhà', hz: '楼下的小店', chu: 'Ăn uống',
  lines: [
   '我 家 楼下 有 一 个 小 店， 卖 咖啡 和 奶茶。|wǒ jiā lóuxià yǒu yí ge xiǎo diàn, mài kāfēi hé nǎichá.|Dưới nhà tôi có một quán nhỏ bán cà phê và trà sữa.',
   '这 个 店 不 大， 里面 有 五 张 桌子。|zhè ge diàn bú dà, lǐmiàn yǒu wǔ zhāng zhuōzi.|Quán không lớn, bên trong có năm cái bàn.',
   '店 里 的 咖啡 很 不错。|diàn lǐ de kāfēi hěn búcuò.|Cà phê ở quán khá ngon.',
   '每天 早上， 很 多 人 上班 前 来 这儿 买 一 杯 咖啡。|měitiān zǎoshang, hěn duō rén shàngbān qián lái zhèr mǎi yì bēi kāfēi.|Sáng nào cũng có nhiều người đến đây mua một cốc cà phê trước khi đi làm.',
   '我 不 喝 咖啡， 因为 喝 了 晚上 会 睡 不 好。|wǒ bù hē kāfēi, yīnwèi hē le wǎnshang huì shuì bù hǎo.|Tôi không uống cà phê vì uống rồi tối sẽ ngủ không ngon.',
   '我 经常 买 一 杯 奶茶， 一 杯 十五 块。|wǒ jīngcháng mǎi yì bēi nǎichá, yì bēi shíwǔ kuài.|Tôi thường mua một cốc trà sữa, mười lăm tệ một cốc.',
   '卖 奶茶 的 是 一 位 老人， 他 姓 张。|mài nǎichá de shì yí wèi lǎorén, tā xìng Zhāng.|Người bán trà sữa là một ông cụ họ Trương.',
   '张 先生 很 喜欢 和 人 说话， 每 次 都 问 我 学习 怎么样。|Zhāng xiānsheng hěn xǐhuan hé rén shuōhuà, měi cì dōu wèn wǒ xuéxí zěnmeyàng.|Ông Trương rất thích nói chuyện, lần nào cũng hỏi tôi học hành thế nào.',
   '我 觉得 这 个 小 店 让 人 很 舒服。|wǒ juéde zhè ge xiǎo diàn ràng rén hěn shūfu.|Tôi thấy quán nhỏ này làm người ta thấy dễ chịu.'
  ],
  qs: [
   {k: 'mc', q: 'Quán nhỏ ở đâu?', o: ['Dưới tầng nhà người viết', 'Cạnh trường học', 'Trong trung tâm thương mại'], e: [0], x: '我 家 楼下 有 一 个 小 店: dưới nhà có một quán nhỏ.'},
   {k: 'ds', q: '我 每天 都 买 咖啡。|wǒ měitiān dōu mǎi kāfēi.', a: false, e: [4], x: 'Người viết 不 喝 咖啡 (không uống cà phê); người mua cà phê buổi sáng là người đi làm.'},
   {k: 'dien', q: '我 经常 买 一 杯 奶茶， 一 杯 ___ 块。|wǒ jīngcháng mǎi yì bēi nǎichá, yì bēi ___ kuài.', o: ['十五', '五十', '五'], e: [5], x: '一 杯 十五 块: mười lăm tệ một cốc.'},
   {k: 'mc', q: 'Ông Trương thường hỏi người viết điều gì?', o: ['Việc học thế nào', 'Muốn uống gì', 'Nhà ở đâu'], e: [7], x: '每 次 都 问 我 学习 怎么样.'},
   {k: 'y', q: 'Ý chính của đoạn văn là gì?', o: ['Một quán nhỏ dưới nhà mà người viết thích', 'Cách pha cà phê ngon', 'Vì sao không nên uống cà phê'], e: [0, 8], x: 'Bài tả quán, đồ uống, ông chủ, và kết bằng cảm nhận "dễ chịu" của người viết.'},
   {k: 'sl', q: 'Có thể đoán điều gì?', o: ['Ông Trương quen người viết', 'Quán này bán cả cơm trưa', 'Người viết làm việc ở quán'], e: [7], x: 'Lần nào ông cũng hỏi chuyện học hành của người viết, nên hai người quen nhau. Bài không nói quán bán cơm hay người viết làm ở đó.'}
  ]
 },
 {
  id: 'h2doc-17', g: 'di', lv: 1, t: 'Đi học bằng tàu điện ngầm', hz: '坐地铁去学校', chu: 'Đi lại',
  lines: [
   '我 家 离 学校 有点儿 远， 我 每天 坐 地铁 去 学校。|wǒ jiā lí xuéxiào yǒudiǎnr yuǎn, wǒ měitiān zuò dìtiě qù xuéxiào.|Nhà tôi hơi xa trường, ngày nào tôi cũng đi tàu điện ngầm đến trường.',
   '从 我 家 走 五 分钟， 就 能 坐 地铁。|cóng wǒ jiā zǒu wǔ fēnzhōng, jiù néng zuò dìtiě.|Từ nhà tôi đi bộ năm phút là đến chỗ đi tàu điện.',
   '早上 坐 地铁 的 人 很 多， 有时候 没有 地方 坐。|zǎoshang zuò dìtiě de rén hěn duō, yǒushíhou méiyǒu dìfang zuò.|Buổi sáng đi tàu điện rất đông, đôi khi không có chỗ ngồi.',
   '我 就 站 着 听 汉语。|wǒ jiù zhàn zhe tīng Hànyǔ.|Thế là tôi đứng nghe tiếng Trung.',
   '坐 地铁 三十 分钟， 下车 后 再 走 十 分钟， 就 到 学校 了。|zuò dìtiě sānshí fēnzhōng, xiàchē hòu zài zǒu shí fēnzhōng, jiù dào xuéxiào le.|Đi tàu ba mươi phút, xuống tàu đi bộ thêm mười phút là đến trường.',
   '坐 地铁 比 坐 公交车 快 多 了。|zuò dìtiě bǐ zuò gōngjiāochē kuài duō le.|Đi tàu điện nhanh hơn xe buýt nhiều.',
   '下雨 的 时候 也 没 问题。|xiàyǔ de shíhou yě méi wèntí.|Lúc trời mưa cũng không sao.',
   '我 已经 坐 了 两 年 地铁 了。|wǒ yǐjīng zuò le liǎng nián dìtiě le.|Tôi đi tàu điện ngầm đã được hai năm.'
  ],
  qs: [
   {k: 'mc', q: 'Người viết đến trường bằng gì?', o: ['Tàu điện ngầm', 'Xe buýt', 'Đi bộ'], e: [0], x: '我 每天 坐 地铁 去 学校.'},
   {k: 'ds', q: '早上 坐 地铁 的 人 很 少。|zǎoshang zuò dìtiě de rén hěn shǎo.', a: false, e: [2], x: 'Bài viết 人 很 多, đôi khi không có chỗ ngồi.'},
   {k: 'dien', q: '坐 地铁 比 坐 ___ 快 多 了。|zuò dìtiě bǐ zuò ___ kuài duō le.', o: ['公交车', '飞机', '火车'], e: [5], x: 'Bài so tàu điện với 公交车 (xe buýt).'},
   {k: 'mc', q: 'Từ nhà đến trường mất tổng cộng khoảng bao lâu?', o: ['Khoảng 45 phút', '30 phút', '10 phút'], e: [1, 4], x: 'Đi bộ 5 phút + tàu 30 phút + đi bộ 10 phút = khoảng 45 phút.'},
   {k: 'y', q: 'Ý chính của đoạn văn là gì?', o: ['Người viết đi học bằng tàu điện ngầm', 'Tàu điện ngầm ở Bắc Kinh', 'Những ngày trời mưa'], e: [0, 7], x: 'Cả bài kể đường đi học hằng ngày bằng tàu điện của người viết.'},
   {k: 'sl', q: 'Có thể đoán điều gì?', o: ['Người viết tranh thủ học trên tàu', 'Người viết thích đi xe buýt hơn', 'Người viết mới đi tàu điện vài ngày'], e: [3], x: 'Không có chỗ ngồi thì người viết 站 着 听 汉语 (đứng nghe tiếng Trung). Người viết đã đi tàu hai năm và thấy tàu nhanh hơn xe buýt, nên hai ý kia sai.'}
  ]
 },
 {
  id: 'h2doc-18', g: 'di', lv: 2, t: 'Lần đầu thấy tuyết', hz: '第一次看见雪', chu: 'Thời tiết',
  lines: [
   '北京 十二 月 很 冷， 有时候 下 雪。|Běijīng shí\'èr yuè hěn lěng, yǒushíhou xià xuě.|Tháng mười hai ở Bắc Kinh rất lạnh, đôi khi có tuyết.',
   '我 是 越南 人， 越南 很 少 下 雪。|wǒ shì Yuènán rén, Yuènán hěn shǎo xià xuě.|Tôi là người Việt Nam, Việt Nam rất ít khi có tuyết.',
   '去年 十二 月， 我 第 一 次 看见 雪， 非常 高兴。|qùnián shí\'èr yuè, wǒ dì yī cì kànjiàn xuě, fēicháng gāoxìng.|Tháng mười hai năm ngoái, lần đầu tôi thấy tuyết, vui vô cùng.',
   '那 天 是 阴 天， 风 很 大， 雪 下 了 一 天。|nà tiān shì yīn tiān, fēng hěn dà, xuě xià le yì tiān.|Hôm đó trời âm u, gió to, tuyết rơi cả ngày.',
   '第二 天 是 晴 天， 外面 都 是 白色 的， 很 漂亮。|dì èr tiān shì qíng tiān, wàimiàn dōu shì báisè de, hěn piàoliang.|Hôm sau trời nắng, bên ngoài trắng xóa, rất đẹp.',
   '我 和 同学 们 去 外面 玩儿 雪， 玩儿 了 两 个 小时。|wǒ hé tóngxué men qù wàimiàn wánr xuě, wánr le liǎng ge xiǎoshí.|Tôi và các bạn ra ngoài chơi tuyết, chơi hai tiếng.',
   '虽然 很 冷， 但是 我们 都 很 快乐。|suīrán hěn lěng, dànshì wǒmen dōu hěn kuàilè.|Tuy rất lạnh nhưng ai cũng vui.',
   '回到 房间， 我 给 妈妈 打电话， 告诉 她 北京 下 雪 了。|huídào fángjiān, wǒ gěi māma dǎdiànhuà, gàosu tā Běijīng xià xuě le.|Về phòng, tôi gọi điện cho mẹ, kể với mẹ Bắc Kinh có tuyết rồi.',
   '妈妈 让 我 多 穿 衣服， 别 生病。|māma ràng wǒ duō chuān yīfu, bié shēngbìng.|Mẹ dặn tôi mặc nhiều áo, đừng để ốm.'
  ],
  qs: [
   {k: 'mc', q: 'Người viết lần đầu thấy tuyết khi nào?', o: ['Tháng 12 năm ngoái', 'Tháng 12 năm nay', 'Hồi nhỏ ở Việt Nam'], e: [2], x: '去年 十二 月， 我 第 一 次 看见 雪.'},
   {k: 'ds', q: '下 雪 那 天 是 晴 天。|xià xuě nà tiān shì qíng tiān.', a: false, e: [3], x: 'Hôm tuyết rơi là 阴 天 (trời âm u); hôm sau mới là 晴 天.'},
   {k: 'dien', q: '我 和 同学 们 去 外面 玩儿 雪， 玩儿 了 两 个 ___。|wǒ hé tóngxué men qù wàimiàn wánr xuě, wánr le liǎng ge ___.', o: ['小时', '星期', '月'], e: [5], x: '玩儿 了 两 个 小时: chơi hai tiếng.'},
   {k: 'mc', q: 'Mẹ dặn người viết điều gì?', o: ['Mặc nhiều áo, đừng để ốm', 'Về nhà sớm', 'Đừng ra ngoài chơi'], e: [8], x: '妈妈 让 我 多 穿 衣服， 别 生病.'},
   {k: 'y', q: 'Ý chính của đoạn văn là gì?', o: ['Lần đầu người viết thấy tuyết ở Bắc Kinh', 'Thời tiết ở Việt Nam', 'Cuộc gọi cho mẹ'], e: [2, 6], x: 'Bài kể cảm xúc và trải nghiệm khi lần đầu thấy tuyết.'},
   {k: 'sl', q: 'Có thể đoán điều gì?', o: ['Trước đó người viết gần như chưa từng thấy tuyết', 'Người viết không thích trời lạnh', 'Mẹ người viết cũng ở Bắc Kinh'], e: [1, 2], x: 'Việt Nam 很 少 下 雪 và đây là 第 一 次 看见 雪. Người viết gọi điện kể cho mẹ, nên mẹ không ở Bắc Kinh.'}
  ]
 },
 {
  id: 'h2doc-19', g: 'di', lv: 2, t: 'Đi tàu về nhà ăn Tết', hz: '坐火车回家', chu: 'Đi lại, lễ Tết',
  lines: [
   '过年 的 时候， 我 坐 火车 回家。|guònián de shíhou, wǒ zuò huǒchē huíjiā.|Dịp Tết, tôi đi tàu hỏa về nhà.',
   '火车 票 很 难 买， 我 一 个 月 前 就 在 网上 买 了。|huǒchē piào hěn nán mǎi, wǒ yí ge yuè qián jiù zài wǎngshang mǎi le.|Vé tàu rất khó mua, tôi đã mua trên mạng từ một tháng trước.',
   '那 天 火车 上 人 非常 多， 大家 都 要 回家 过年。|nà tiān huǒchē shang rén fēicháng duō, dàjiā dōu yào huíjiā guònián.|Hôm đó trên tàu cực kỳ đông, ai cũng về nhà ăn Tết.',
   '从 北京 到 我 家 要 坐 十二 个 小时。|cóng Běijīng dào wǒ jiā yào zuò shí\'èr ge xiǎoshí.|Từ Bắc Kinh về nhà tôi phải ngồi mười hai tiếng.',
   '在 火车 上， 我 认识 了 一 个 新 朋友。|zài huǒchē shang, wǒ rènshi le yí ge xīn péngyou.|Trên tàu, tôi quen một người bạn mới.',
   '她 也 是 大学生， 她 家 离 我 家 不 远。|tā yě shì dàxuéshēng, tā jiā lí wǒ jiā bù yuǎn.|Bạn ấy cũng là sinh viên, nhà bạn ấy không xa nhà tôi.',
   '我们 一起 吃 东西、 说话， 时间 过 得 很 快。|wǒmen yìqǐ chī dōngxi, shuōhuà, shíjiān guò de hěn kuài.|Chúng tôi cùng ăn, cùng nói chuyện, thời gian trôi rất nhanh.',
   '到 家 的 时候 已经 是 晚上 十 点 了， 爸爸 妈妈 在 门口 等 我。|dào jiā de shíhou yǐjīng shì wǎnshang shí diǎn le, bàba māma zài ménkǒu děng wǒ.|Về đến nhà đã mười giờ tối, bố mẹ đứng ở cửa đợi tôi.',
   '看到 他们， 我 非常 高兴。|kàndào tāmen, wǒ fēicháng gāoxìng.|Thấy bố mẹ, tôi vui vô cùng.'
  ],
  qs: [
   {k: 'mc', q: 'Người viết mua vé tàu khi nào?', o: ['Một tháng trước', 'Một tuần trước', 'Ngay hôm đi'], e: [1], x: '我 一 个 月 前 就 在 网上 买 了.'},
   {k: 'ds', q: '从 北京 到 我 家 要 坐 两 个 小时 火车。|cóng Běijīng dào wǒ jiā yào zuò liǎng ge xiǎoshí huǒchē.', a: false, e: [3], x: 'Phải ngồi 十二 个 小时 (mười hai tiếng), không phải hai tiếng.'},
   {k: 'dien', q: '到 家 的 时候 已经 是 晚上 ___ 点 了。|dào jiā de shíhou yǐjīng shì wǎnshang ___ diǎn le.', o: ['十', '十二', '两'], e: [7], x: 'Về đến nhà lúc 十 点 (mười giờ) tối. 十二 là số tiếng ngồi tàu.'},
   {k: 'mc', q: 'Người viết quen ai trên tàu?', o: ['Một bạn sinh viên', 'Một giáo viên', 'Một bác sĩ'], e: [4, 5], x: '她 也 是 大学生: bạn ấy cũng là sinh viên.'},
   {k: 'y', q: 'Ý chính của đoạn văn là gì?', o: ['Chuyến tàu về nhà ăn Tết', 'Cách mua vé tàu trên mạng', 'Gia đình người viết'], e: [0, 8], x: 'Bài kể chuyến về quê từ lúc mua vé, đi tàu đến khi gặp bố mẹ.'},
   {k: 'sl', q: 'Có thể đoán điều gì?', o: ['Dịp Tết rất nhiều người đi tàu về nhà', 'Người viết thấy chuyến đi rất buồn chán', 'Bố mẹ không biết người viết về'], e: [1, 2], x: 'Vé khó mua, trên tàu cực đông vì ai cũng về ăn Tết. Người viết thấy thời gian trôi nhanh và bố mẹ đứng đợi ở cửa, nên hai ý kia sai.'}
  ]
 },
 {
  id: 'h2doc-20', g: 'di', lv: 1, t: 'Đi chơi công viên', hz: '去公园', chu: 'Đi chơi',
  lines: [
   '今天 天气 很 好， 是 晴 天。|jīntiān tiānqì hěn hǎo, shì qíng tiān.|Hôm nay thời tiết đẹp, trời nắng.',
   '上午 十 点， 我 和 爸爸 妈妈 一起 去 公园。|shàngwǔ shí diǎn, wǒ hé bàba māma yìqǐ qù gōngyuán.|Mười giờ sáng, tôi cùng bố mẹ đi công viên.',
   '我们 是 坐 公交车 去 的， 坐 了 二十 分钟。|wǒmen shì zuò gōngjiāochē qù de, zuò le èrshí fēnzhōng.|Chúng tôi đi xe buýt, ngồi hai mươi phút.',
   '公园 里 有 很 多 人， 有的 人 在 跑步， 有的 人 在 跳舞。|gōngyuán lǐ yǒu hěn duō rén, yǒude rén zài pǎobù, yǒude rén zài tiàowǔ.|Trong công viên rất đông người, có người chạy bộ, có người nhảy múa.',
   '公园 里 还 有 很 多 树 和 花， 树 上 有 很 多 鸟。|gōngyuán lǐ hái yǒu hěn duō shù hé huā, shù shang yǒu hěn duō niǎo.|Công viên còn có nhiều cây và hoa, trên cây có nhiều chim.',
   '我 坐 在 树 下 画 鸟， 画 了 一 个 小时。|wǒ zuò zài shù xià huà niǎo, huà le yí ge xiǎoshí.|Tôi ngồi dưới gốc cây vẽ chim, vẽ một tiếng.',
   '中午 我们 在 公园 旁边 的 饭馆 吃 了 午饭。|zhōngwǔ wǒmen zài gōngyuán pángbiān de fànguǎn chī le wǔfàn.|Buổi trưa chúng tôi ăn ở quán cạnh công viên.',
   '下午 三 点 我们 回家 了。 今天 玩儿 得 很 高兴。|xiàwǔ sān diǎn wǒmen huíjiā le. jīntiān wánr de hěn gāoxìng.|Ba giờ chiều chúng tôi về nhà. Hôm nay chơi rất vui.'
  ],
  qs: [
   {k: 'mc', q: 'Gia đình người viết đến công viên bằng gì?', o: ['Xe buýt', 'Tàu điện ngầm', 'Đi bộ'], e: [2], x: '我们 是 坐 公交车 去 的.'},
   {k: 'ds', q: '公园 里 人 很 少。|gōngyuán lǐ rén hěn shǎo.', a: false, e: [3], x: 'Bài viết 有 很 多 人 (rất đông người).'},
   {k: 'dien', q: '我 坐 在 树 下 画 ___， 画 了 一 个 小时。|wǒ zuò zài shù xià huà ___, huà le yí ge xiǎoshí.', o: ['鸟', '花', '树'], e: [5], x: 'Người viết ngồi dưới gốc cây 画 鸟 (vẽ chim).'},
   {k: 'mc', q: 'Họ ăn trưa ở đâu?', o: ['Ở quán cạnh công viên', 'Ở nhà', 'Trong công viên'], e: [6], x: '在 公园 旁边 的 饭馆 吃 了 午饭.'},
   {k: 'y', q: 'Ý chính của đoạn văn là gì?', o: ['Một ngày đi chơi công viên cùng bố mẹ', 'Các loài chim trong công viên', 'Cách vẽ chim'], e: [0, 7], x: 'Bài kể cả chuyến đi chơi: đi lúc nào, bằng gì, làm gì, ăn ở đâu, về lúc nào.'},
   {k: 'sl', q: 'Có thể đoán điều gì?', o: ['Cả nhà đi chơi khoảng năm tiếng', 'Người viết đi chơi một mình', 'Hôm đó trời mưa'], e: [1, 7], x: 'Đi lúc 10 giờ sáng, về lúc 3 giờ chiều: khoảng năm tiếng. Người viết đi cùng bố mẹ và trời nắng, nên hai ý kia sai.'}
  ]
 }
];
