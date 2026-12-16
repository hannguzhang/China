/* Đọc hiểu HSK 3 (js/luyen-hsk2.js). Tự soạn cho web này, CHƯA CÓ NGƯỜI BẢN NGỮ DUYỆT.
   Chỉ dùng thẻ HSK 1, HSK 2, HSK 3 và từ mở rộng đã khai trong data-mo-rong.js
   (kiểm tra: python3 tools/kiem-tra-luyen-hsk2.py --cap 3). Mỗi bài 120–220 chữ Hán, dùng ít nhất 6 thẻ HSK 3.
   Cấu trúc giống data-doc-hsk2.js:
   id: mã bài, không đổi sau khi phát hành. g: nhóm (DOC3_GROUPS). lv: độ khó 1 dễ · 2 vừa · 3 khó hơn.
   lines: "chữ (cách theo từ)|pinyin|nghĩa".
   qs: câu hỏi.
     k: mc chọn đáp án · ds đúng/sai · dien điền thông tin · y ý chính · sl suy luận.
     q: câu hỏi (tiếng Việt); với ds và dien là câu tiếng Trung "chữ|pinyin", chỗ trống viết ___.
     o: lựa chọn, đáp án đúng đứng đầu (web tự trộn). ds không có o mà có a: true (đúng) / false (sai).
     e: các câu căn cứ trong bài (đếm từ 0). x: giải thích tiếng Việt. */
window.DOC3_GROUPS = [
 {k: 'song', name: 'Cuộc sống, sức khỏe'},
 {k: 'hoc', name: 'Học tập, trường lớp'},
 {k: 'an', name: 'Ăn uống, mua sắm'},
 {k: 'di', name: 'Đi lại, thời tiết, thiên nhiên'}
];
window.READINGS3 = [
 {
  id: 'h3doc-01', g: 'song', lv: 1, t: 'Nhà mới của tôi', hz: '我的新家', chu: 'Nhà ở',
  lines: [
   '上 个 月 我 搬家 了， 新 家 在 一 个 很 大 的 小区 里。|shàng ge yuè wǒ bānjiā le, xīn jiā zài yí ge hěn dà de xiǎoqū li.|Tháng trước tôi chuyển nhà, nhà mới ở trong một khu dân cư rất lớn.',
   '我 家 在 十二 层， 坐 电梯 上 下 很 方便。|wǒ jiā zài shí\'èr céng, zuò diàntī shàng xià hěn fāngbiàn.|Nhà tôi ở tầng mười hai, đi thang máy lên xuống rất tiện.',
   '小区 的 环境 挺 好 的， 中间 有 一 个 花园， 早上 很 多 老人 在 那儿 锻炼 身体。|xiǎoqū de huánjìng tǐng hǎo de, zhōngjiān yǒu yí ge huāyuán, zǎoshang hěn duō lǎorén zài nàr duànliàn shēntǐ.|Môi trường trong khu khá tốt, ở giữa có một vườn hoa, buổi sáng nhiều người già tập thể dục ở đó.',
   '房子 不 大， 有 两 个 房间 和 一 个 卫生间。|fángzi bú dà, yǒu liǎng ge fángjiān hé yí ge wèishēngjiān.|Căn nhà không lớn, có hai phòng và một nhà vệ sinh.',
   '家 里 有 冰箱、 洗衣机 和 空调， 都 是 新 的。|jiā li yǒu bīngxiāng, xǐyījī hé kōngtiáo, dōu shì xīn de.|Trong nhà có tủ lạnh, máy giặt và điều hòa, đều là đồ mới.',
   '搬家 那 天 我 特别 累， 东西 太 多 了， 我 和 朋友 搬 了 一 天。|bānjiā nà tiān wǒ tèbié lèi, dōngxi tài duō le, wǒ hé péngyou bān le yì tiān.|Hôm chuyển nhà tôi rất mệt, đồ đạc nhiều quá, tôi và bạn chuyển cả một ngày.',
   '晚上 十 点 我们 才 打扫 完。|wǎnshang shí diǎn wǒmen cái dǎsǎo wán.|Mười giờ tối chúng tôi mới dọn dẹp xong.',
   '现在 我 很 满意。 这儿 离 公司 不 远， 小区 旁边 还 有 银行 和 超市。|xiànzài wǒ hěn mǎnyì. zhèr lí gōngsī bù yuǎn, xiǎoqū pángbiān hái yǒu yínháng hé chāoshì.|Bây giờ tôi rất hài lòng. Ở đây cách công ty không xa, cạnh khu còn có ngân hàng và siêu thị.',
   '这 个 周末 我 想 请 朋友 来 我 家 做客。|zhè ge zhōumò wǒ xiǎng qǐng péngyou lái wǒ jiā zuòkè.|Cuối tuần này tôi muốn mời bạn bè đến nhà chơi.'
  ],
  qs: [
   {k: 'mc', q: 'Nhà mới của người viết ở tầng mấy?', o: ['Tầng 12', 'Tầng 2', 'Tầng 20'], e: [1], x: '我 家 在 十二 层: nhà tôi ở tầng mười hai.'},
   {k: 'ds', q: '小区 里 没有 花园。|xiǎoqū li méiyǒu huāyuán.', a: false, e: [2], x: 'Bài viết 中间 有 一 个 花园 (ở giữa có một vườn hoa).'},
   {k: 'dien', q: '晚上 十 点 我们 才 ___ 完。|wǎnshang shí diǎn wǒmen cái ___ wán.', o: ['打扫', '搬家', '锻炼'], e: [6], x: '才 打扫 完: mới dọn dẹp xong. Việc chuyển đồ đã làm cả ngày trước đó.'},
   {k: 'mc', q: 'Vì sao hôm chuyển nhà người viết rất mệt?', o: ['Đồ đạc nhiều, chuyển cả một ngày', 'Phải leo cầu thang', 'Trời quá nóng'], e: [5], x: '东西 太 多 了， 我 和 朋友 搬 了 一 天: đồ quá nhiều, chuyển cả một ngày. Nhà có thang máy.'},
   {k: 'y', q: 'Đoạn văn chủ yếu nói về điều gì?', o: ['Nhà mới và khu dân cư của người viết', 'Cách chọn mua đồ điện', 'Một ngày đi làm của người viết'], e: [0, 7], x: 'Bài giới thiệu nhà mới: tầng, môi trường, phòng, đồ dùng, ngày chuyển nhà và cảm nhận.'},
   {k: 'sl', q: 'Từ đoạn văn có thể đoán điều gì?', o: ['Người viết đi làm không mất nhiều thời gian', 'Người viết không thích nhà mới', 'Nhà mới không có thang máy'], e: [7], x: '离 公司 不 远: cách công ty không xa, nên đi làm không lâu. Người viết 很 满意 và nhà có 电梯.'}
  ]
 },
 {
  id: 'h3doc-02', g: 'di', lv: 1, t: 'Lần đầu đi tàu cao tốc', hz: '第一次坐高铁', chu: 'Đi lại',
  lines: [
   '上 个 星期 我 第 一 次 坐 高铁， 从 北京 去 南京。|shàng ge xīngqī wǒ dì yī cì zuò gāotiě, cóng Běijīng qù Nánjīng.|Tuần trước tôi đi tàu cao tốc lần đầu, từ Bắc Kinh đến Nam Kinh.',
   '我 的 车 是 早上 八 点 的， 朋友 说 必须 早 一点儿 去， 别 迟到。|wǒ de chē shì zǎoshang bā diǎn de, péngyou shuō bìxū zǎo yìdiǎnr qù, bié chídào.|Chuyến của tôi lúc tám giờ sáng, bạn tôi nói phải đi sớm một chút, đừng đến muộn.',
   '我 七 点 就 到 了 北京南站。 车站 很 大， 人 也 很 多。|wǒ qī diǎn jiù dào le Běijīngnánzhàn. chēzhàn hěn dà, rén yě hěn duō.|Bảy giờ tôi đã đến ga Nam Bắc Kinh. Nhà ga rất lớn, người cũng rất đông.',
   '检票 的 时候 不 用 纸 票， 刷 一下 护照 就 可以 了。|jiǎnpiào de shíhou bú yòng zhǐ piào, shuā yíxià hùzhào jiù kěyǐ le.|Lúc soát vé không cần vé giấy, quẹt hộ chiếu là được.',
   '车 上 很 安静， 很 多 人 用 耳机 听 音乐， 也 有 人 在 看 书。|chē shang hěn ānjìng, hěn duō rén yòng ěrjī tīng yīnyuè, yě yǒu rén zài kàn shū.|Trên tàu rất yên tĩnh, nhiều người nghe nhạc bằng tai nghe, cũng có người đọc sách.',
   '高铁 开 得 很 快， 也 很 安全。 只 用 了 四 个 小时， 我 就 到 了 南京。|gāotiě kāi de hěn kuài, yě hěn ānquán. zhǐ yòng le sì ge xiǎoshí, wǒ jiù dào le Nánjīng.|Tàu cao tốc chạy rất nhanh, cũng rất an toàn. Chỉ mất bốn tiếng là tôi đã đến Nam Kinh.',
   '以前 坐 火车 要 十 多 个 小时， 现在 越 来 越 方便 了。|yǐqián zuò huǒchē yào shí duō ge xiǎoshí, xiànzài yuè lái yuè fāngbiàn le.|Trước đây đi tàu hỏa mất hơn mười tiếng, bây giờ càng ngày càng tiện.',
   '下 次 去 外地 旅游， 我 还 打算 选择 坐 高铁。|xià cì qù wàidì lǚyóu, wǒ hái dǎsuan xuǎnzé zuò gāotiě.|Lần sau đi du lịch nơi khác, tôi vẫn định chọn đi tàu cao tốc.'
  ],
  qs: [
   {k: 'mc', q: 'Người viết đi tàu từ đâu đến đâu?', o: ['Từ Bắc Kinh đến Nam Kinh', 'Từ Nam Kinh đến Bắc Kinh', 'Từ Bắc Kinh đến Thượng Hải'], e: [0], x: '从 北京 去 南京: từ Bắc Kinh đến Nam Kinh.'},
   {k: 'ds', q: '检票 的 时候 要 用 纸 票。|jiǎnpiào de shíhou yào yòng zhǐ piào.', a: false, e: [3], x: 'Bài viết 不 用 纸 票， 刷 一下 护照 就 可以 了 (không cần vé giấy, quẹt hộ chiếu là được).'},
   {k: 'dien', q: '只 用 了 ___ 个 小时， 我 就 到 了 南京。|zhǐ yòng le ___ ge xiǎoshí, wǒ jiù dào le Nánjīng.', o: ['四', '八', '十'], e: [5], x: 'Đi tàu cao tốc mất 四 个 小时 (bốn tiếng). 八 点 là giờ tàu chạy, 十 多 个 小时 là đi tàu hỏa trước đây.'},
   {k: 'mc', q: 'Trên tàu thế nào?', o: ['Rất yên tĩnh', 'Rất ồn ào', 'Rất đông, không có chỗ ngồi'], e: [4], x: '车 上 很 安静: trên tàu rất yên tĩnh. Người đông là ở nhà ga.'},
   {k: 'y', q: 'Đoạn văn chủ yếu nói về điều gì?', o: ['Lần đầu người viết đi tàu cao tốc', 'Cách mua vé tàu trên mạng', 'Du lịch ở Nam Kinh'], e: [0, 7], x: 'Bài kể từ lúc đến ga, soát vé, trên tàu, đến nơi và cảm nhận về tàu cao tốc.'},
   {k: 'sl', q: 'Từ đoạn văn có thể đoán điều gì?', o: ['Người viết thấy đi tàu cao tốc thuận tiện', 'Người viết bị lỡ tàu', 'Người viết không thích đi xa'], e: [6, 7], x: 'Người viết nói 越 来 越 方便 và lần sau 还 打算 选择 坐 高铁. Bảy giờ đã đến ga nên không lỡ tàu.'}
  ]
 },
 {
  id: 'h3doc-03', g: 'an', lv: 1, t: 'Đi mua hoa quả', hz: '买水果', chu: 'Mua sắm',
  lines: [
   '我 家 旁边 有 一 个 水果 店， 那儿 的 水果 又 新鲜 又 便宜。|wǒ jiā pángbiān yǒu yí ge shuǐguǒ diàn, nàr de shuǐguǒ yòu xīnxiān yòu piányi.|Cạnh nhà tôi có một cửa hàng hoa quả, hoa quả ở đó vừa tươi vừa rẻ.',
   '昨天 下午 我 去 买 水果。 西瓜 三 块 五 角 一 斤， 香蕉 四 块 一 斤。|zuótiān xiàwǔ wǒ qù mǎi shuǐguǒ. xīguā sān kuài wǔ jiǎo yì jīn, xiāngjiāo sì kuài yì jīn.|Chiều hôm qua tôi đi mua hoa quả. Dưa hấu ba tệ năm hào một cân, chuối bốn tệ một cân.',
   '我 买 了 一 个 西瓜， 八 斤， 还 买 了 两 斤 香蕉。|wǒ mǎi le yí ge xīguā, bā jīn, hái mǎi le liǎng jīn xiāngjiāo.|Tôi mua một quả dưa hấu, tám cân, còn mua hai cân chuối.',
   '一共 三十 六 块。 卖 水果 的 阿姨 很 热情， 只 要 了 我 三十 五 块。|yígòng sānshí liù kuài. mài shuǐguǒ de āyí hěn rèqíng, zhǐ yào le wǒ sānshí wǔ kuài.|Tổng cộng ba mươi sáu tệ. Cô bán hoa quả rất nhiệt tình, chỉ lấy của tôi ba mươi lăm tệ.',
   '回家 以后， 我 把 西瓜 放 在 冰箱 里。|huíjiā yǐhòu, wǒ bǎ xīguā fàng zài bīngxiāng li.|Về nhà, tôi để dưa hấu vào tủ lạnh.',
   '晚上 我 和 妈妈 一起 吃 西瓜。 西瓜 不但 新鲜， 而且 甜 极 了。|wǎnshang wǒ hé māma yìqǐ chī xīguā. xīguā búdàn xīnxiān, érqiě tián jí le.|Buổi tối tôi và mẹ cùng ăn dưa hấu. Dưa không những tươi mà còn ngọt lắm.',
   '妈妈 说， 夏天 吃 冰 西瓜 最 舒服 了。|māma shuō, xiàtiān chī bīng xīguā zuì shūfu le.|Mẹ nói, mùa hè ăn dưa hấu lạnh là dễ chịu nhất.',
   '我 决定 以后 都 去 那儿 买 水果。|wǒ juédìng yǐhòu dōu qù nàr mǎi shuǐguǒ.|Tôi quyết định sau này đều đến đó mua hoa quả.'
  ],
  qs: [
   {k: 'mc', q: 'Một cân dưa hấu giá bao nhiêu?', o: ['3 tệ 5 hào', '4 tệ', '3 tệ'], e: [1], x: '西瓜 三 块 五 角 一 斤. 四 块 là giá một cân chuối.'},
   {k: 'ds', q: '香蕉 比 西瓜 便宜。|xiāngjiāo bǐ xīguā piányi.', a: false, e: [1], x: 'Chuối 四 块 一 斤, dưa hấu 三 块 五 角 一 斤, nên chuối đắt hơn.'},
   {k: 'dien', q: '西瓜 不但 新鲜， 而且 ___ 极 了。|xīguā búdàn xīnxiān, érqiě ___ jí le.', o: ['甜', '旧', '矮'], e: [5], x: '甜 极 了: ngọt lắm.'},
   {k: 'mc', q: 'Người viết để dưa hấu ở đâu?', o: ['Trong tủ lạnh', 'Trên bàn', 'Ngoài vườn'], e: [4], x: '把 西瓜 放 在 冰箱 里: để dưa hấu vào tủ lạnh.'},
   {k: 'y', q: 'Đoạn văn chủ yếu nói về điều gì?', o: ['Một lần đi mua hoa quả và cảm nhận về cửa hàng', 'Cách trồng dưa hấu', 'Mùa hè ở nhà người viết'], e: [0, 7], x: 'Bài kể chuyện mua hoa quả ở cửa hàng cạnh nhà và kết bằng quyết định sẽ mua ở đó.'},
   {k: 'sl', q: 'Có thể đoán gì về cô bán hàng?', o: ['Cô bớt cho người viết 1 tệ', 'Cô bán đắt hơn chỗ khác', 'Cô không có chuối để bán'], e: [3], x: 'Tổng cộng 三十 六 块 nhưng cô 只 要 了 我 三十 五 块, tức bớt 1 tệ.'}
  ]
 },
 {
  id: 'h3doc-04', g: 'hoc', lv: 2, t: 'Ôn bài trước kỳ thi', hz: '考试以前', chu: 'Học tập',
  lines: [
   '下 个 星期 我们 有 汉语 考试， 这 几 天 大家 都 在 努力 复习。|xià ge xīngqī wǒmen yǒu Hànyǔ kǎoshì, zhè jǐ tiān dàjiā dōu zài nǔlì fùxí.|Tuần sau chúng tôi thi tiếng Trung, mấy hôm nay mọi người đều chăm chỉ ôn bài.',
   '王 老师 要求 我们 把 学 过 的 句子 都 读 三 遍。|Wáng lǎoshī yāoqiú wǒmen bǎ xué guo de jùzi dōu dú sān biàn.|Cô Vương yêu cầu chúng tôi đọc tất cả các câu đã học ba lần.',
   '她 说， 读 的 时候 要 清楚， 不 能 太 快。|tā shuō, dú de shíhou yào qīngchu, bù néng tài kuài.|Cô nói, khi đọc phải rõ ràng, không được quá nhanh.',
   '我 一般 先 看 上 课 的 笔记， 然后 做 作业。|wǒ yìbān xiān kàn shàng kè de bǐjì, ránhòu zuò zuòyè.|Tôi thường xem vở ghi trên lớp trước, sau đó làm bài tập.',
   '遇到 不 懂 的 地方， 我 就 去 办公室 问 老师。|yùdào bù dǒng de dìfang, wǒ jiù qù bàngōngshì wèn lǎoshī.|Gặp chỗ không hiểu, tôi lên văn phòng hỏi cô.',
   '老师 讲 得 很 清楚， 我 一 听 就 明白 了。|lǎoshī jiǎng de hěn qīngchu, wǒ yì tīng jiù míngbai le.|Cô giảng rất rõ, tôi nghe một lần là hiểu.',
   '我 的 同学 小文 每天 晚上 还 跟 中国 朋友 练习 说 汉语。|wǒ de tóngxué Xiǎowén měitiān wǎnshang hái gēn Zhōngguó péngyou liànxí shuō Hànyǔ.|Bạn cùng lớp tôi là Tiểu Văn tối nào cũng luyện nói tiếng Trung với bạn Trung Quốc.',
   '她 说 这样 不但 能 复习， 而且 说 得 越 来 越 好。|tā shuō zhèyàng búdàn néng fùxí, érqiě shuō de yuè lái yuè hǎo.|Bạn ấy nói như vậy không những ôn được bài mà còn nói càng ngày càng giỏi.',
   '我 想， 只要 努力， 考试 的 成绩 就 一定 会 好。|wǒ xiǎng, zhǐyào nǔlì, kǎoshì de chéngjì jiù yídìng huì hǎo.|Tôi nghĩ, chỉ cần chăm chỉ thì điểm thi nhất định sẽ tốt.'
  ],
  qs: [
   {k: 'mc', q: 'Cô Vương yêu cầu gì?', o: ['Đọc các câu đã học ba lần', 'Viết chữ Hán mười lần', 'Nghe bài khóa hai lần'], e: [1], x: '把 学 过 的 句子 都 读 三 遍: đọc tất cả các câu đã học ba lần.'},
   {k: 'ds', q: '我 不 懂 的 时候， 去 问 同学。|wǒ bù dǒng de shíhou, qù wèn tóngxué.', a: false, e: [4], x: 'Bài viết 去 办公室 问 老师 (lên văn phòng hỏi cô), không phải hỏi bạn.'},
   {k: 'dien', q: '我 一般 先 看 上 课 的 ___， 然后 做 作业。|wǒ yìbān xiān kàn shàng kè de ___, ránhòu zuò zuòyè.', o: ['笔记', '句子', '办公室'], e: [3], x: '先 看 上 课 的 笔记: xem vở ghi trên lớp trước.'},
   {k: 'mc', q: 'Tiểu Văn ôn bài thêm bằng cách nào?', o: ['Tối nào cũng luyện nói với bạn Trung Quốc', 'Đến thư viện đọc sách', 'Xem phim Trung Quốc'], e: [6], x: '每天 晚上 还 跟 中国 朋友 练习 说 汉语.'},
   {k: 'y', q: 'Đoạn văn chủ yếu nói về điều gì?', o: ['Cách người viết và bạn ôn bài trước kỳ thi', 'Kết quả thi của cả lớp', 'Cô Vương là người thế nào'], e: [0, 8], x: 'Câu đầu nói sắp thi và mọi người đang ôn; các câu sau kể từng cách ôn.'},
   {k: 'sl', q: 'Từ đoạn văn có thể đoán điều gì?', o: ['Người viết tin chăm chỉ thì thi sẽ tốt', 'Người viết rất sợ kỳ thi', 'Cô Vương giảng khó hiểu'], e: [8], x: 'Câu cuối: 只要 努力， 考试 的 成绩 就 一定 会 好. Cô giảng 很 清楚 nên ý thứ ba sai.'}
  ]
 },
 {
  id: 'h3doc-05', g: 'song', lv: 2, t: 'Sau lần bị cảm', hz: '感冒以后', chu: 'Sức khỏe',
  lines: [
   '最近 天气 变化 很 大， 我 感冒 了。|zuìjìn tiānqì biànhuà hěn dà, wǒ gǎnmào le.|Gần đây thời tiết thay đổi nhiều, tôi bị cảm.',
   '那 天 早上 起床 的 时候， 我 突然 觉得 头 很 疼， 还 有点儿 发烧。|nà tiān zǎoshang qǐchuáng de shíhou, wǒ tūrán juéde tóu hěn téng, hái yǒudiǎnr fāshāo.|Sáng hôm đó lúc ngủ dậy, tôi đột nhiên thấy đầu rất đau, còn hơi sốt.',
   '妈妈 很 担心， 马上 带 我 去 医院。|māma hěn dānxīn, mǎshàng dài wǒ qù yīyuàn.|Mẹ rất lo, lập tức đưa tôi đến bệnh viện.',
   '医生 说 不 是 大 问题， 让 我 回家 多 喝 水， 多 休息。|yīshēng shuō bú shì dà wèntí, ràng wǒ huíjiā duō hē shuǐ, duō xiūxi.|Bác sĩ nói không có vấn đề gì lớn, bảo tôi về nhà uống nhiều nước, nghỉ ngơi nhiều.',
   '差不多 一 个 星期， 我 的 病 才 好。|chàbuduō yí ge xīngqī, wǒ de bìng cái hǎo.|Khoảng một tuần sau tôi mới khỏi bệnh.',
   '医生 还 告诉 我， 我 总是 生病， 是 因为 生活 习惯 不 好： 睡 得 太 晚， 也 不 锻炼。|yīshēng hái gàosu wǒ, wǒ zǒngshì shēngbìng, shì yīnwèi shēnghuó xíguàn bù hǎo: shuì de tài wǎn, yě bú duànliàn.|Bác sĩ còn nói với tôi, tôi hay ốm là vì thói quen sinh hoạt không tốt: ngủ quá muộn, cũng không tập thể dục.',
   '从 那 天 开始， 我 每天 晚上 十一 点 以前 睡觉， 周末 和 朋友 去 体育馆 打 羽毛球。|cóng nà tiān kāishǐ, wǒ měitiān wǎnshang shíyī diǎn yǐqián shuìjiào, zhōumò hé péngyou qù tǐyùguǎn dǎ yǔmáoqiú.|Từ hôm đó, tối nào tôi cũng đi ngủ trước mười một giờ, cuối tuần cùng bạn đến nhà thi đấu đánh cầu lông.',
   '现在 我 很 少 感冒， 身体 越 来 越 健康， 心里 也 很 开心。|xiànzài wǒ hěn shǎo gǎnmào, shēntǐ yuè lái yuè jiànkāng, xīnli yě hěn kāixīn.|Bây giờ tôi ít bị cảm, sức khỏe càng ngày càng tốt, trong lòng cũng rất vui.',
   '我 觉得， 关心 自己 的 身体， 应该 从 好 习惯 开始。|wǒ juéde, guānxīn zìjǐ de shēntǐ, yīnggāi cóng hǎo xíguàn kāishǐ.|Tôi thấy, quan tâm đến sức khỏe của mình thì nên bắt đầu từ thói quen tốt.'
  ],
  qs: [
   {k: 'mc', q: 'Bao lâu thì người viết khỏi bệnh?', o: ['Khoảng một tuần', 'Ba ngày', 'Một tháng'], e: [4], x: '差不多 一 个 星期， 我 的 病 才 好: khoảng một tuần mới khỏi.'},
   {k: 'ds', q: '医生 说 我 要 住院。|yīshēng shuō wǒ yào zhùyuàn.', a: false, e: [3], x: 'Bác sĩ nói 不 是 大 问题, bảo về nhà uống nhiều nước, nghỉ ngơi; không cần nằm viện.'},
   {k: 'dien', q: '周末 和 朋友 去 体育馆 打 ___。|zhōumò hé péngyou qù tǐyùguǎn dǎ ___.', o: ['羽毛球', '网球', '篮球'], e: [6], x: '去 体育馆 打 羽毛球: đến nhà thi đấu đánh cầu lông.'},
   {k: 'mc', q: 'Theo bác sĩ, vì sao người viết hay ốm?', o: ['Thói quen sinh hoạt không tốt', 'Thời tiết quá lạnh', 'Ăn quá ít'], e: [5], x: '是 因为 生活 习惯 不 好: ngủ quá muộn và không tập thể dục.'},
   {k: 'y', q: 'Đoạn văn chủ yếu nói về điều gì?', o: ['Lần bị cảm khiến người viết thay đổi thói quen sinh hoạt', 'Cách chữa sốt cho nhanh khỏi', 'Môn cầu lông'], e: [5, 6, 8], x: 'Bài kể chuyện bị cảm, lời bác sĩ, rồi người viết đổi thói quen và thấy khỏe hơn.'},
   {k: 'sl', q: 'Từ đoạn văn có thể đoán điều gì?', o: ['Trước đây người viết thường ngủ sau 11 giờ', 'Người viết không thích thể thao', 'Mẹ người viết là bác sĩ'], e: [5, 6], x: 'Bác sĩ nói người viết 睡 得 太 晚; từ đó mới bắt đầu ngủ trước 11 giờ, nên trước kia hay ngủ muộn hơn.'}
  ]
 },
 {
  id: 'h3doc-06', g: 'di', lv: 2, t: 'Bốn mùa ở thành phố tôi', hz: '四季', chu: 'Thời tiết',
  lines: [
   '我 住 的 城市 四季 很 不同。|wǒ zhù de chéngshì sìjì hěn bùtóng.|Bốn mùa ở thành phố tôi sống rất khác nhau.',
   '春天 花 都 开 了， 公园 里 到处 都 是 人。|chūntiān huā dōu kāi le, gōngyuán li dàochù dōu shì rén.|Mùa xuân hoa nở hết, trong công viên chỗ nào cũng có người.',
   '可是 春天 常常 刮 风， 天气 变化 也 很 大。|kěshì chūntiān chángcháng guā fēng, tiānqì biànhuà yě hěn dà.|Nhưng mùa xuân hay có gió, thời tiết cũng thay đổi nhiều.',
   '夏天 很 热， 也 常常 下雨。 出门 的 时候， 一定 要 带 伞 或者 雨衣。|xiàtiān hěn rè, yě chángcháng xiàyǔ. chūmén de shíhou, yídìng yào dài sǎn huòzhě yǔyī.|Mùa hè rất nóng, cũng hay mưa. Khi ra ngoài nhất định phải mang ô hoặc áo mưa.',
   '秋天 是 我 最 喜欢 的 季节， 不 冷 也 不 热， 很 凉快。|qiūtiān shì wǒ zuì xǐhuan de jìjié, bù lěng yě bú rè, hěn liángkuai.|Mùa thu là mùa tôi thích nhất, không lạnh cũng không nóng, rất mát mẻ.',
   '树 上 的 叶子 变成 了 黄色， 非常 漂亮。|shù shang de yèzi biànchéng le huángsè, fēicháng piàoliang.|Lá trên cây chuyển thành màu vàng, rất đẹp.',
   '冬天 很 冷， 有时候 还 下 雪。|dōngtiān hěn lěng, yǒushíhou hái xià xuě.|Mùa đông rất lạnh, có khi còn có tuyết.',
   '我 每天 都 关注 天气 变化， 根据 天气 决定 穿 什么 衣服。|wǒ měitiān dōu guānzhù tiānqì biànhuà, gēnjù tiānqì juédìng chuān shénme yīfu.|Ngày nào tôi cũng theo dõi tin thời tiết, dựa vào thời tiết để quyết định mặc gì.'
  ],
  qs: [
   {k: 'mc', q: 'Người viết thích mùa nào nhất?', o: ['Mùa thu', 'Mùa xuân', 'Mùa đông'], e: [4], x: '秋天 是 我 最 喜欢 的 季节.'},
   {k: 'ds', q: '夏天 很 少 下雨。|xiàtiān hěn shǎo xiàyǔ.', a: false, e: [3], x: 'Bài viết 夏天 … 也 常常 下雨 (mùa hè cũng hay mưa).'},
   {k: 'dien', q: '树 上 的 叶子 变成 了 ___， 非常 漂亮。|shù shang de yèzi biànchéng le ___, fēicháng piàoliang.', o: ['黄色', '蓝', '白'], e: [5], x: 'Mùa thu lá cây 变成 了 黄色 (chuyển thành màu vàng).'},
   {k: 'mc', q: 'Mùa hè ra ngoài phải mang gì?', o: ['Ô hoặc áo mưa', 'Áo khoác dày', 'Quạt'], e: [3], x: '一定 要 带 伞 或者 雨衣.'},
   {k: 'y', q: 'Đoạn văn chủ yếu nói về điều gì?', o: ['Đặc điểm bốn mùa ở thành phố của người viết', 'Cách chọn quần áo mùa hè', 'Công viên vào mùa xuân'], e: [0], x: 'Câu đầu nêu ý chính 四季 很 不同, các câu sau tả từng mùa.'},
   {k: 'sl', q: 'Từ đoạn văn có thể đoán điều gì?', o: ['Mùa xuân ở đó có hôm lạnh, có hôm ấm', 'Mùa đông ở đó không lạnh', 'Người viết không quan tâm đến thời tiết'], e: [2], x: 'Mùa xuân 天气 变化 也 很 大, nên nhiệt độ lúc lên lúc xuống. Người viết ngày nào cũng 关注 天气 新闻.'}
  ]
 },
 {
  id: 'h3doc-07', g: 'di', lv: 2, t: 'Gấu trúc lớn', hz: '大熊猫', chu: 'Thiên nhiên',
  lines: [
   '大熊猫 是 中国 的 国宝， 全 世界 的 人 都 很 喜爱 它。|dàxióngmāo shì Zhōngguó de guóbǎo, quán shìjiè de rén dōu hěn xǐ\'ài tā.|Gấu trúc lớn là quốc bảo của Trung Quốc, người trên khắp thế giới đều yêu thích nó.',
   '大熊猫 的 脸 是 白色 的， 眼睛 和 耳朵 是 黑色 的， 看 起来 非常 可爱。|dàxióngmāo de liǎn shì báisè de, yǎnjing hé ěrduo shì hēisè de, kàn qǐlái fēicháng kě\'ài.|Mặt gấu trúc màu trắng, mắt và tai màu đen, trông rất đáng yêu.',
   '野生 的 大熊猫 主要 住 在 中国 西南 的 山 里， 现在 只有 一 千 多 只。|yěshēng de dàxióngmāo zhǔyào zhù zài Zhōngguó xīnán de shān li, xiànzài zhǐyǒu yì qiān duō zhī.|Gấu trúc hoang dã chủ yếu sống trong núi ở tây nam Trung Quốc, hiện chỉ có hơn một nghìn con.',
   '大熊猫 主要 吃 竹子， 一 天 要 吃 十 多 个 小时 才 能 吃 饱。|dàxióngmāo zhǔyào chī zhúzi, yì tiān yào chī shí duō ge xiǎoshí cái néng chī bǎo.|Gấu trúc chủ yếu ăn tre trúc, mỗi ngày phải ăn hơn mười tiếng mới no.',
   '很 多 人 以为 大熊猫 很 胖， 跑 得 很 慢， 其实 它们 也 会 爬 树。|hěn duō rén yǐwéi dàxióngmāo hěn pàng, pǎo de hěn màn, qíshí tāmen yě huì pá shù.|Nhiều người tưởng gấu trúc rất béo, chạy rất chậm, thật ra chúng cũng biết trèo cây.',
   '中国 的 一些 动物园 里 也 有 大熊猫， 有 人 每天 照顾 它们。|Zhōngguó de yìxiē dòngwùyuán li yě yǒu dàxióngmāo, yǒu rén měitiān zhàogù tāmen.|Một số vườn thú ở Trung Quốc cũng có gấu trúc, có người chăm sóc chúng hằng ngày.',
   '周末 的 时候， 动物园 里 到处 都 是 来 看 大熊猫 的 游客。|zhōumò de shíhou, dòngwùyuán li dàochù dōu shì lái kàn dàxióngmāo de yóukè.|Vào cuối tuần, trong vườn thú chỗ nào cũng là du khách đến xem gấu trúc.',
   '我 上 个 月 也 去 看 了， 还 照 了 很 多 照片。|wǒ shàng ge yuè yě qù kàn le, hái zhào le hěn duō zhàopiàn.|Tháng trước tôi cũng đi xem, còn chụp rất nhiều ảnh.'
  ],
  qs: [
   {k: 'mc', q: 'Gấu trúc chủ yếu ăn gì?', o: ['Tre trúc', 'Cá', 'Hoa quả'], e: [3], x: '大熊猫 主要 吃 竹子.'},
   {k: 'ds', q: '大熊猫 不 会 爬 树。|dàxióngmāo bú huì pá shù.', a: false, e: [4], x: 'Bài viết 其实 它们 也 会 爬 树 (thật ra chúng cũng biết trèo cây).'},
   {k: 'dien', q: '大熊猫 主要 吃 ___， 一 天 要 吃 十 多 个 小时 才 能 吃 饱。|dàxióngmāo zhǔyào chī ___, yì tiān yào chī shí duō ge xiǎoshí cái néng chī bǎo.', o: ['竹子', '草', '鱼'], e: [3], x: 'Thức ăn chính của gấu trúc là 竹子 (tre trúc).'},
   {k: 'mc', q: 'Nhiều người hiểu lầm gấu trúc thế nào?', o: ['Tưởng chúng béo và chậm chạp', 'Tưởng chúng ăn thịt', 'Tưởng chúng sống ở biển'], e: [4], x: '很 多 人 以为 大熊猫 很 胖， 跑 得 很 慢. 以为 là "tưởng" (nhưng không đúng).'},
   {k: 'y', q: 'Đoạn văn chủ yếu nói về điều gì?', o: ['Giới thiệu về gấu trúc lớn', 'Vườn thú ở Bắc Kinh', 'Cách chụp ảnh động vật'], e: [0], x: 'Bài nói về hình dáng, nơi sống, thức ăn, đặc điểm của gấu trúc và việc mọi người yêu thích chúng.'},
   {k: 'sl', q: 'Từ đoạn văn có thể đoán điều gì?', o: ['Gấu trúc hoang dã hiện không còn nhiều', 'Gấu trúc chỉ sống trong vườn thú', 'Ít người thích gấu trúc'], e: [2], x: 'Gấu trúc hoang dã 只有 一 千 多 只, là con số nhỏ. Bài cũng nói có gấu trúc sống trong núi và cả thế giới yêu thích chúng.'}
  ]
 },
 {
  id: 'h3doc-08', g: 'hoc', lv: 3, t: 'Học hỏi người chăm chỉ', hz: '向身边的人学习', chu: 'Học tập',
  lines: [
   '很 多 人 认为， 学习 好 的 人 都 很 聪明。|hěn duō rén rènwéi, xuéxí hǎo de rén dōu hěn cōngming.|Nhiều người cho rằng người học giỏi đều rất thông minh.',
   '我 以前 也 这么 想， 后来 我 发现 不 是 这样。|wǒ yǐqián yě zhème xiǎng, hòulái wǒ fāxiàn bú shì zhèyàng.|Trước đây tôi cũng nghĩ vậy, sau đó tôi nhận ra không phải thế.',
   '我 有 一 个 同学 叫 大明， 他 去年 来 中国 留学， 汉语 说 得 特别 好。|wǒ yǒu yí ge tóngxué jiào Dàmíng, tā qùnián lái Zhōngguó liúxué, Hànyǔ shuō de tèbié hǎo.|Tôi có một bạn học tên Đại Minh, năm ngoái cậu ấy sang Trung Quốc du học, nói tiếng Trung rất giỏi.',
   '其实 他 不 是 最 聪明 的， 可是 他 特别 努力。|qíshí tā bú shì zuì cōngming de, kěshì tā tèbié nǔlì.|Thật ra cậu ấy không phải người thông minh nhất, nhưng cậu ấy cực kỳ chăm chỉ.',
   '比如， 遇到 不 认识 的 字， 他 马上 查 字典。|bǐrú, yùdào bú rènshi de zì, tā mǎshàng chá zìdiǎn.|Ví dụ, gặp chữ không biết, cậu ấy tra từ điển ngay.',
   '遇到 难题， 他 也 不 害怕。 一 个 办法 不行， 他 就 换 一 个 办法 继续 试。|yùdào nántí, tā yě bú hàipà. yí ge bànfǎ bùxíng, tā jiù huàn yí ge bànfǎ jìxù shì.|Gặp bài khó, cậu ấy cũng không sợ. Một cách không được thì đổi cách khác thử tiếp.',
   '他 说， 学习 没有 容易 的 事， 只有 每天 坚持， 才 能 真正 学 好。|tā shuō, xuéxí méiyǒu róngyì de shì, zhǐyǒu měitiān jiānchí, cái néng zhēnzhèng xué hǎo.|Cậu ấy nói, học tập không có việc gì dễ, chỉ có kiên trì mỗi ngày mới thật sự học giỏi được.',
   '我 很 同意 他 的 话。 现在 我 也 向 他 学习， 每天 继续 努力。|wǒ hěn tóngyì tā de huà. xiànzài wǒ yě xiàng tā xuéxí, měitiān jìxù nǔlì.|Tôi rất đồng ý với lời cậu ấy. Bây giờ tôi cũng học theo cậu ấy, ngày ngày tiếp tục cố gắng.'
  ],
  qs: [
   {k: 'mc', q: 'Đại Minh làm gì khi gặp chữ không biết?', o: ['Tra từ điển ngay', 'Hỏi người viết', 'Bỏ qua'], e: [4], x: '他 马上 查 字典.'},
   {k: 'ds', q: '大明 是 最 聪明 的 学生。|Dàmíng shì zuì cōngming de xuésheng.', a: false, e: [3], x: 'Bài viết 其实 他 不 是 最 聪明 的 (thật ra cậu ấy không phải thông minh nhất).'},
   {k: 'dien', q: '只有 每天 坚持， 才 能 ___ 学 好。|zhǐyǒu měitiān jiānchí, cái néng ___ xué hǎo.', o: ['真正', '容易', '比如'], e: [6], x: '才 能 真正 学 好: mới thật sự học giỏi được.'},
   {k: 'mc', q: 'Gặp bài khó, Đại Minh làm thế nào?', o: ['Không sợ, đổi cách khác thử tiếp', 'Đi hỏi thầy giáo ngay', 'Để lại làm sau'], e: [5], x: '一 个 办法 不行， 他 就 换 一 个 办法 继续 试.'},
   {k: 'y', q: 'Đoạn văn chủ yếu muốn nói gì?', o: ['Học giỏi chủ yếu nhờ chăm chỉ và kiên trì', 'Đại Minh là người thông minh nhất lớp', 'Cách tra từ điển cho nhanh'], e: [3, 6], x: 'Qua câu chuyện Đại Minh, bài cho thấy học giỏi là nhờ 努力, 坚持, không chỉ nhờ 聪明.'},
   {k: 'sl', q: 'Từ đoạn văn có thể đoán điều gì?', o: ['Người viết đã thay đổi suy nghĩ về việc học', 'Người viết không đồng ý với Đại Minh', 'Đại Minh sợ gặp bài khó'], e: [1, 7], x: 'Trước kia người viết nghĩ người học giỏi đều thông minh, 后来 发现 不 是 这样, và nay 很 同意 lời Đại Minh.'}
  ]
 },
 {
  id: 'h3doc-09', g: 'hoc', lv: 2, t: 'Hội thao của trường', hz: '学校运动会', chu: 'Thể thao',
  lines: [
   '上 个 星期 五， 我们 学校 开 了 运动会。|shàng ge xīngqī wǔ, wǒmen xuéxiào kāi le yùndònghuì.|Thứ Sáu tuần trước, trường chúng tôi tổ chức hội thao.',
   '运动会 以前， 老师 让 我们 看 了 比赛 的 名单， 我 参加 的 是 跑步 比赛。|yùndònghuì yǐqián, lǎoshī ràng wǒmen kàn le bǐsài de míngdān, wǒ cānjiā de shì pǎobù bǐsài.|Trước hội thao, thầy cô cho chúng tôi xem danh sách thi đấu, tôi thi chạy.',
   '为了 这 次 比赛， 我 每天 下午 都 在 校园 里 练习 一 个 小时。|wèile zhè cì bǐsài, wǒ měitiān xiàwǔ dōu zài xiàoyuán li liànxí yí ge xiǎoshí.|Để chuẩn bị cho cuộc thi này, chiều nào tôi cũng tập một tiếng trong sân trường.',
   '比赛 那 天， 天气 很 好， 学校 里 的 学生 几乎 都 来 了。|bǐsài nà tiān, tiānqì hěn hǎo, xuéxiào li de xuésheng jīhū dōu lái le.|Hôm thi đấu trời rất đẹp, học sinh trong trường hầu như đều đến.',
   '开始 以前 我 很 紧张， 小文 说， 别 想 太 多， 跑 就 行 了。|kāishǐ yǐqián wǒ hěn jǐnzhāng, Xiǎowén shuō, bié xiǎng tài duō, pǎo jiù xíng le.|Trước khi bắt đầu tôi rất căng thẳng, Tiểu Văn nói: đừng nghĩ nhiều quá, cứ chạy là được.',
   '我 跑 了 第 二 名， 成绩 比 去年 好 多 了。|wǒ pǎo le dì èr míng, chéngjì bǐ qùnián hǎo duō le.|Tôi chạy về thứ hai, thành tích tốt hơn năm ngoái nhiều.',
   '我们 班 的 大明 打 网球， 得分 最 多， 拿 了 第 一 名。|wǒmen bān de Dàmíng dǎ wǎngqiú, défēn zuì duō, ná le dì yī míng.|Đại Minh lớp chúng tôi đánh tennis, ghi điểm nhiều nhất, giành giải nhất.',
   '我 觉得 运动会 不 只是 比赛， 还 让 大家 更 喜欢 体育 了。|wǒ juéde yùndònghuì bù zhǐshì bǐsài, hái ràng dàjiā gèng xǐhuan tǐyù le.|Tôi thấy hội thao không chỉ là thi đấu, mà còn làm mọi người thích thể thao hơn.'
  ],
  qs: [
   {k: 'mc', q: 'Người viết thi môn gì?', o: ['Chạy', 'Tennis', 'Bơi'], e: [1], x: '我 参加 的 是 跑步 比赛. Tennis là môn của Đại Minh.'},
   {k: 'ds', q: '比赛 以前 我 一点儿 也 不 紧张。|bǐsài yǐqián wǒ yìdiǎnr yě bù jǐnzhāng.', a: false, e: [4], x: 'Bài viết 开始 以前 我 很 紧张 (trước khi bắt đầu tôi rất căng thẳng).'},
   {k: 'dien', q: '我 跑 了 第 二 名， 成绩 比 去年 ___ 多 了。|wǒ pǎo le dì èr míng, chéngjì bǐ qùnián ___ duō le.', o: ['好', '慢', '矮'], e: [5], x: '成绩 比 去年 好 多 了: thành tích tốt hơn năm ngoái nhiều.'},
   {k: 'mc', q: 'Đại Minh đạt kết quả gì?', o: ['Giải nhất môn tennis', 'Giải nhì môn chạy', 'Không được giải'], e: [6], x: '得分 最 多， 拿 了 第 一 名.'},
   {k: 'y', q: 'Đoạn văn chủ yếu nói về điều gì?', o: ['Hội thao của trường và kết quả của người viết', 'Cách chạy cho nhanh', 'Đại Minh tập tennis'], e: [0, 5, 7], x: 'Bài kể hội thao từ lúc chuẩn bị, ngày thi, kết quả và cảm nghĩ của người viết.'},
   {k: 'sl', q: 'Từ đoạn văn có thể đoán điều gì?', o: ['Việc tập luyện của người viết có kết quả', 'Người viết không thích thể thao', 'Năm ngoái người viết đứng thứ nhất'], e: [2, 5], x: 'Người viết tập mỗi chiều một tiếng và năm nay 成绩 比 去年 好 多 了, nên năm ngoái không thể đứng nhất.'}
  ]
 },
 {
  id: 'h3doc-10', g: 'an', lv: 3, t: 'Gọi đồ ăn hay tự nấu?', hz: '外卖还是自己做饭', chu: 'Ăn uống',
  lines: [
   '现在 很 多 年轻 人 不 喜欢 做饭， 他们 觉得 点 外卖 更 方便。|xiànzài hěn duō niánqīng rén bù xǐhuan zuòfàn, tāmen juéde diǎn wàimài gèng fāngbiàn.|Bây giờ nhiều người trẻ không thích nấu ăn, họ thấy gọi đồ ăn giao tận nơi tiện hơn.',
   '打开 手机， 看 一下 菜单， 选 好 想 吃 的 菜， 半 个 小时 就 能 送 到。|dǎkāi shǒujī, kàn yíxià càidān, xuǎn hǎo xiǎng chī de cài, bàn ge xiǎoshí jiù néng sòng dào.|Mở điện thoại, xem thực đơn, chọn món muốn ăn, nửa tiếng là được giao đến.',
   '我 以前 也 总是 点 外卖， 有时候 一 天 点 两 三 次。|wǒ yǐqián yě zǒngshì diǎn wàimài, yǒushíhou yì tiān diǎn liǎng sān cì.|Trước đây tôi cũng toàn gọi đồ ăn ngoài, có hôm gọi hai ba lần.',
   '可是 外卖 的 菜 不 一定 健康， 饮料 里 也 有 很 多 糖。|kěshì wàimài de cài bù yídìng jiànkāng, yǐnliào li yě yǒu hěn duō táng.|Nhưng đồ ăn gọi ngoài chưa chắc tốt cho sức khỏe, trong đồ uống cũng có nhiều đường.',
   '后来 我 开始 学 做饭。 刚 开始 的 时候， 我 只 会 做 简单 的 鸡蛋 面。|hòulái wǒ kāishǐ xué zuòfàn. gāng kāishǐ de shíhou, wǒ zhǐ huì zuò jiǎndān de jīdàn miàn.|Sau đó tôi bắt đầu học nấu ăn. Lúc mới bắt đầu, tôi chỉ biết nấu món mì trứng đơn giản.',
   '现在 我 会 做 好 几 个 菜 了， 朋友 来 我 家， 都 说 我 做 的 菜 好吃。|xiànzài wǒ huì zuò hǎo jǐ ge cài le, péngyou lái wǒ jiā, dōu shuō wǒ zuò de cài hǎochī.|Bây giờ tôi đã nấu được nhiều món, bạn bè đến nhà đều khen món tôi nấu ngon.',
   '自己 做饭 不但 健康， 而且 比 外卖 便宜。|zìjǐ zuòfàn búdàn jiànkāng, érqiě bǐ wàimài piányi.|Tự nấu ăn không những tốt cho sức khỏe mà còn rẻ hơn gọi đồ ăn ngoài.',
   '当然， 工作 太 忙 的 时候， 我 还是 会 点 外卖 或者 吃 方便面。|dāngrán, gōngzuò tài máng de shíhou, wǒ háishi huì diǎn wàimài huòzhě chī fāngbiànmiàn.|Tất nhiên, lúc công việc quá bận, tôi vẫn gọi đồ ăn ngoài hoặc ăn mì gói.',
   '我 认为， 最 好 的 办法 是 少 点 外卖， 多 自己 做。|wǒ rènwéi, zuì hǎo de bànfǎ shì shǎo diǎn wàimài, duō zìjǐ zuò.|Tôi cho rằng cách tốt nhất là gọi đồ ăn ngoài ít thôi, tự nấu nhiều hơn.'
  ],
  qs: [
   {k: 'mc', q: 'Gọi đồ ăn qua điện thoại thì bao lâu được giao?', o: ['Nửa tiếng', 'Một tiếng', 'Mười phút'], e: [1], x: '半 个 小时 就 能 送 到: nửa tiếng là được giao đến.'},
   {k: 'ds', q: '自己 做饭 比 外卖 贵。|zìjǐ zuòfàn bǐ wàimài guì.', a: false, e: [6], x: 'Bài viết 自己 做饭 … 比 外卖 便宜 (tự nấu rẻ hơn).'},
   {k: 'dien', q: '刚 开始 的 时候， 我 只 会 做 简单 的 ___。|gāng kāishǐ de shíhou, wǒ zhǐ huì zuò jiǎndān de ___.', o: ['鸡蛋 面', '方便面', '蛋糕'], e: [4], x: 'Lúc mới học nấu, người viết chỉ biết nấu 鸡蛋 面 (mì trứng). 方便面 là thứ ăn khi quá bận.'},
   {k: 'mc', q: 'Vì sao người viết thấy đồ ăn gọi ngoài không tốt?', o: ['Chưa chắc tốt cho sức khỏe, đồ uống nhiều đường', 'Giao hàng quá chậm', 'Thực đơn ít món'], e: [3], x: '外卖 的 菜 不 一定 健康， 饮料 里 也 有 很 多 糖.'},
   {k: 'y', q: 'Đoạn văn chủ yếu nói về điều gì?', o: ['So sánh gọi đồ ăn ngoài và tự nấu ăn', 'Cách gọi đồ ăn bằng điện thoại', 'Cách nấu mì trứng'], e: [0, 6, 8], x: 'Bài nói ưu điểm của gọi đồ ăn ngoài, nhược điểm của nó, cái lợi của tự nấu và ý kiến cuối cùng của người viết.'},
   {k: 'sl', q: 'Từ đoạn văn có thể đoán điều gì?', o: ['Người viết vẫn chưa bỏ hẳn đồ ăn gọi ngoài', 'Người viết rất ghét đồ ăn gọi ngoài', 'Bạn bè không thích món người viết nấu'], e: [7, 8], x: 'Khi quá bận 我 还是 会 点 外卖, và người viết chỉ khuyên 少 点 外卖, không phải bỏ hẳn.'}
  ]
 },
 {
  id: 'h3doc-11', g: 'song', lv: 2, t: 'Hàng xóm người Anh', hz: '我的英国邻居', chu: 'Hàng xóm',
  lines: [
   '去年 我 家 旁边 搬 来 了 一 对 夫妻， 他们 来自 英国。|qùnián wǒ jiā pángbiān bān lái le yí duì fūqī, tāmen láizì Yīngguó.|Năm ngoái cạnh nhà tôi có một đôi vợ chồng chuyển đến, họ đến từ nước Anh.',
   '丈夫 是 画家， 妻子 在 大学 工作。|zhàngfu shì huàjiā, qīzi zài dàxué gōngzuò.|Người chồng là họa sĩ, người vợ làm việc ở trường đại học.',
   '刚 来 的 时候， 他们 不 太 习惯 这儿 的 生活。|gāng lái de shíhou, tāmen bú tài xíguàn zhèr de shēnghuó.|Lúc mới đến, họ chưa quen lắm với cuộc sống ở đây.',
   '比如， 他们 不 会 用 筷子， 也 不 习惯 吃 米饭。|bǐrú, tāmen bú huì yòng kuàizi, yě bù xíguàn chī mǐfàn.|Ví dụ, họ không biết dùng đũa, cũng không quen ăn cơm.',
   '我 常常 去 他们 家 做客， 跟 他们 聊天儿， 教 他们 用 筷子。|wǒ chángcháng qù tāmen jiā zuòkè, gēn tāmen liáotiānr, jiāo tāmen yòng kuàizi.|Tôi thường sang nhà họ chơi, nói chuyện với họ, dạy họ dùng đũa.',
   '他们 也 常常 请客， 给 我 做 西方 的 菜， 还 送 我 礼物。|tāmen yě chángcháng qǐngkè, gěi wǒ zuò xīfāng de cài, hái sòng wǒ lǐwù.|Họ cũng hay mời tôi, nấu món phương Tây cho tôi ăn, còn tặng quà cho tôi.',
   '我 发现， 东方 和 西方 的 文化 有 很 多 不同， 可是 好 邻居 都 很 热情， 也 很 关心 别人。|wǒ fāxiàn, dōngfāng hé xīfāng de wénhuà yǒu hěn duō bùtóng, kěshì hǎo línjū dōu hěn rèqíng, yě hěn guānxīn biérén.|Tôi nhận ra văn hóa phương Đông và phương Tây có nhiều điểm khác, nhưng hàng xóm tốt thì đều nhiệt tình và quan tâm đến người khác.',
   '现在 他们 已经 很 习惯 了， 用 筷子 用 得 比 我 还 好。|xiànzài tāmen yǐjīng hěn xíguàn le, yòng kuàizi yòng de bǐ wǒ hái hǎo.|Bây giờ họ đã quen rồi, dùng đũa còn giỏi hơn cả tôi.',
   '他们 说， 有 我 这样 的 邻居， 在 中国 生活 很 放心。|tāmen shuō, yǒu wǒ zhèyàng de línjū, zài Zhōngguó shēnghuó hěn fàngxīn.|Họ nói, có người hàng xóm như tôi, sống ở Trung Quốc rất yên tâm.'
  ],
  qs: [
   {k: 'mc', q: 'Người chồng làm nghề gì?', o: ['Họa sĩ', 'Giáo viên', 'Bác sĩ'], e: [1], x: '丈夫 是 画家: người chồng là họa sĩ. Người vợ làm việc ở trường đại học.'},
   {k: 'ds', q: '他们 刚 来 的 时候 很 习惯 用 筷子。|tāmen gāng lái de shíhou hěn xíguàn yòng kuàizi.', a: false, e: [3], x: 'Bài viết 他们 不 会 用 筷子 (họ không biết dùng đũa).'},
   {k: 'dien', q: '他们 也 常常 请客， 给 我 做 ___ 的 菜。|tāmen yě chángcháng qǐngkè, gěi wǒ zuò ___ de cài.', o: ['西方', '东方', '南方'], e: [5], x: 'Họ là người Anh nên nấu món 西方 (phương Tây).'},
   {k: 'mc', q: 'Người viết giúp hàng xóm việc gì?', o: ['Dạy họ dùng đũa', 'Dạy họ tiếng Anh', 'Giúp họ dọn nhà'], e: [4], x: '教 他们 用 筷子: dạy họ dùng đũa.'},
   {k: 'y', q: 'Đoạn văn chủ yếu nói về điều gì?', o: ['Tình hàng xóm giữa người viết và đôi vợ chồng người Anh', 'Văn hóa nước Anh', 'Cách dùng đũa'], e: [0, 8], x: 'Bài kể hai bên giúp đỡ, mời nhau và trở thành hàng xóm tốt.'},
   {k: 'sl', q: 'Từ đoạn văn có thể đoán điều gì?', o: ['Bây giờ hai vợ chồng đã quen cuộc sống ở đây', 'Họ sắp về nước', 'Người viết không thích họ'], e: [7], x: '现在 他们 已经 很 习惯 了, còn dùng đũa giỏi hơn người viết.'}
  ]
 },
 {
  id: 'h3doc-12', g: 'song', lv: 2, t: 'Sở thích chụp ảnh', hz: '我的爱好', chu: 'Sở thích',
  lines: [
   '我 对 拍照 特别 感兴趣。 上 初中 的 时候， 爸爸 送 了 我 一 个 相机。|wǒ duì pāizhào tèbié gǎn xìngqù. shàng chūzhōng de shíhou, bàba sòng le wǒ yí ge xiàngjī.|Tôi rất thích chụp ảnh. Hồi học cấp hai, bố tặng tôi một chiếc máy ảnh.',
   '从 那 以后， 我 总是 带 着 它， 到处 照相。|cóng nà yǐhòu, wǒ zǒngshì dài zhe tā, dàochù zhàoxiàng.|Từ đó trở đi, tôi luôn mang nó theo, đi đâu cũng chụp ảnh.',
   '刚 开始 的 时候， 我 的 水平 不 高， 照片 都 很 难看。|gāng kāishǐ de shíhou, wǒ de shuǐpíng bù gāo, zhàopiàn dōu hěn nánkàn.|Lúc mới bắt đầu, trình độ của tôi không cao, ảnh đều rất xấu.',
   '后来 我 在 网上 看 了 很 多 视频， 又 跟 朋友 学习， 水平 提高 了 不 少。|hòulái wǒ zài wǎngshang kàn le hěn duō shìpín, yòu gēn péngyou xuéxí, shuǐpíng tígāo le bù shǎo.|Sau đó tôi xem nhiều video trên mạng, lại học từ bạn bè, trình độ tiến bộ không ít.',
   '我 最 喜欢 拍 早上 刚 出来 的 太阳。|wǒ zuì xǐhuan pāi zǎoshang gāng chūlai de tàiyáng.|Tôi thích nhất là chụp cảnh mặt trời vừa mọc buổi sáng.',
   '为了 拍 到 刚 出来 的 太阳， 有时候 我 早上 四 点 就 起床 去 爬 山。|wèile pāi dào gāng chūlai de tàiyáng, yǒushíhou wǒ zǎoshang sì diǎn jiù qǐchuáng qù pá shān.|Để chụp được mặt trời vừa mọc, có khi bốn giờ sáng tôi đã dậy đi leo núi.',
   '上 个 月， 我 用 一 张 照片 参加 了 一 个 比赛。 比赛 结束 以后， 我 终于 收到 了 他们 的 邮件： 我 得 了 第 三 名！|shàng ge yuè, wǒ yòng yì zhāng zhàopiàn cānjiā le yí ge bǐsài. bǐsài jiéshù yǐhòu, wǒ zhōngyú shōudào le tāmen de yóujiàn: wǒ dé le dì sān míng!|Tháng trước, tôi đem một bức ảnh đi dự một cuộc thi. Cuộc thi kết thúc, cuối cùng tôi cũng nhận được thư của họ: tôi được giải ba!',
   '我 觉得， 有 兴趣 的 事， 做 起来 一点儿 也 不 累。|wǒ juéde, yǒu xìngqù de shì, zuò qǐlái yìdiǎnr yě bú lèi.|Tôi thấy, việc mình có hứng thú thì làm không thấy mệt chút nào.'
  ],
  qs: [
   {k: 'mc', q: 'Ai tặng người viết máy ảnh?', o: ['Bố', 'Mẹ', 'Bạn'], e: [0], x: '爸爸 送 了 我 一 个 相机: bố tặng tôi một chiếc máy ảnh.'},
   {k: 'ds', q: '我 一 开始 就 照 得 很 好。|wǒ yì kāishǐ jiù zhào de hěn hǎo.', a: false, e: [2], x: 'Bài viết 刚 开始 的 时候， 我 的 水平 不 高， 照片 都 很 难看.'},
   {k: 'dien', q: '为了 拍 到 刚 出来 的 太阳， 有时候 我 早上 ___ 点 就 起床 去 爬 山。|wèile pāi dào gāng chūlai de tàiyáng, yǒushíhou wǒ zǎoshang ___ diǎn jiù qǐchuáng qù pá shān.', o: ['四', '六', '八'], e: [5], x: '早上 四 点 就 起床: bốn giờ sáng đã dậy.'},
   {k: 'mc', q: 'Người viết đạt kết quả gì trong cuộc thi ảnh?', o: ['Giải ba', 'Giải nhất', 'Không được giải'], e: [6], x: '我 得 了 第 三 名: tôi được giải ba.'},
   {k: 'y', q: 'Đoạn văn chủ yếu nói về điều gì?', o: ['Sở thích chụp ảnh của người viết', 'Cách leo núi buổi sáng', 'Cách gửi thư điện tử'], e: [0, 7], x: 'Bài kể từ lúc có máy ảnh, cách tiến bộ, đến giải thưởng và cảm nghĩ về sở thích.'},
   {k: 'sl', q: 'Từ đoạn văn có thể đoán điều gì?', o: ['Người viết chịu khó vì sở thích của mình', 'Người viết thấy chụp ảnh rất mệt', 'Bố người viết là thợ chụp ảnh'], e: [5, 7], x: 'Người viết dậy từ bốn giờ sáng để chụp, và nói việc có hứng thú thì 一点儿 也 不 累.'}
  ]
 },
 {
  id: 'h3doc-13', g: 'song', lv: 3, t: 'Ăn Tết ở Trung Quốc', hz: '过春节', chu: 'Lễ Tết',
  lines: [
   '春节 是 中国 最 重要 的 节日。|Chūnjié shì Zhōngguó zuì zhòngyào de jiérì.|Tết Xuân là ngày lễ quan trọng nhất của Trung Quốc.',
   '春节 以前， 很 多 在 外地 工作 的 人 都 要 回家 过节， 火车 和 高铁 上 到处 都 是 人。|Chūnjié yǐqián, hěn duō zài wàidì gōngzuò de rén dōu yào huíjiā guòjié, huǒchē hé gāotiě shang dàochù dōu shì rén.|Trước Tết, nhiều người làm việc ở nơi khác đều về quê ăn Tết, trên tàu hỏa và tàu cao tốc đâu đâu cũng là người.',
   '去年 春节， 我 没有 回 越南， 王 叔叔 和 王 阿姨 请 我 去 他们 家 过节。|qùnián Chūnjié, wǒ méiyǒu huí Yuènán, Wáng shūshu hé Wáng āyí qǐng wǒ qù tāmen jiā guòjié.|Tết năm ngoái tôi không về Việt Nam, chú Vương và cô Vương mời tôi đến nhà họ ăn Tết.',
   '那 天 早上 八 点 我 就 出发 了， 大概 十 点 到 他们 家。|nà tiān zǎoshang bā diǎn wǒ jiù chūfā le, dàgài shí diǎn dào tāmen jiā.|Hôm đó tám giờ sáng tôi đã xuất phát, khoảng mười giờ thì đến nhà họ.',
   '我 和 阿姨 一起 包 饺子， 叔叔 打扫 房间。|wǒ hé āyí yìqǐ bāo jiǎozi, shūshu dǎsǎo fángjiān.|Tôi và cô cùng gói sủi cảo, chú dọn dẹp nhà cửa.',
   '晚上， 他们 的 儿子 和 女儿 刚刚 回来， 大家 一起 吃 了 饭。|wǎnshang, tāmen de érzi hé nǚ\'ér gānggāng huílái, dàjiā yìqǐ chī le fàn.|Buổi tối, con trai và con gái họ vừa về đến, mọi người cùng ăn cơm.',
   '吃 完 饭， 我们 一边 吃 水果， 一边 看 春节 晚会。|chī wán fàn, wǒmen yìbiān chī shuǐguǒ, yìbiān kàn Chūnjié wǎnhuì.|Ăn cơm xong, chúng tôi vừa ăn hoa quả vừa xem chương trình đón Tết.',
   '叔叔 说， 这些 年 中国 发展 得 很 快， 生活 越 来 越 好， 可是 过节 吃 饺子 的 习惯 一直 没有 变。|shūshu shuō, zhèxiē nián Zhōngguó fāzhǎn de hěn kuài, shēnghuó yuè lái yuè hǎo, kěshì guòjié chī jiǎozi de xíguàn yìzhí méiyǒu biàn.|Chú nói, mấy năm nay Trung Quốc phát triển rất nhanh, cuộc sống càng ngày càng tốt, nhưng thói quen ăn sủi cảo ngày Tết thì chẳng bao giờ thay đổi.',
   '我 觉得， 节日 不 只是 吃 好 的、 玩儿 好 的， 更 重要 的 是 和 家人 在 一起。|wǒ juéde, jiérì bù zhǐshì chī hǎo de, wánr hǎo de, gèng zhòngyào de shì hé jiārén zài yìqǐ.|Tôi thấy, ngày lễ không chỉ là ăn ngon, chơi vui, quan trọng hơn là được ở bên người thân.'
  ],
  qs: [
   {k: 'mc', q: 'Tết năm ngoái người viết ăn Tết ở đâu?', o: ['Nhà chú và cô Vương', 'Ở Việt Nam', 'Ở ký túc xá'], e: [2], x: '我 没有 回 越南， 王 叔叔 和 王 阿姨 请 我 去 他们 家 过节.'},
   {k: 'ds', q: '我 十 点 从 家 出发。|wǒ shí diǎn cóng jiā chūfā.', a: false, e: [3], x: 'Người viết 八 点 出发 (xuất phát lúc tám giờ), 十 点 là giờ đến nơi.'},
   {k: 'dien', q: '那 天 早上 八 点 我 就 出发 了， ___ 十 点 到 他们 家。|nà tiān zǎoshang bā diǎn wǒ jiù chūfā le, ___ shí diǎn dào tāmen jiā.', o: ['大概', '一共', '刚刚'], e: [3], x: '大概 十 点: khoảng mười giờ. 大概 đứng trước con số để ước lượng.'},
   {k: 'mc', q: 'Ăn cơm xong mọi người làm gì?', o: ['Vừa ăn hoa quả vừa xem chương trình đón Tết', 'Đi dạo phố', 'Gói sủi cảo'], e: [6], x: '一边 吃 水果， 一边 看 春节 晚会.'},
   {k: 'y', q: 'Đoạn văn chủ yếu nói về điều gì?', o: ['Một cái Tết của người viết ở nhà một gia đình Trung Quốc', 'Lịch sử của Tết Xuân', 'Cách gói sủi cảo'], e: [2, 8], x: 'Sau hai câu giới thiệu Tết, bài kể người viết ăn Tết ở nhà chú cô Vương và cảm nghĩ.'},
   {k: 'sl', q: 'Từ đoạn văn có thể đoán điều gì?', o: ['Người viết cho rằng quan trọng nhất của ngày Tết là ở bên gia đình', 'Người viết thấy Tết rất mệt', 'Chú Vương không thích sủi cảo'], e: [8], x: 'Câu cuối: 更 重要 的 是 和 家人 在 一起.'}
  ]
 },
 {
  id: 'h3doc-14', g: 'hoc', lv: 2, t: 'Sách giấy và sách điện tử', hz: '借书', chu: 'Đọc sách',
  lines: [
   '我 很 喜欢 看 书， 每 个 星期 都 去 学校 的 图书馆 借 书。|wǒ hěn xǐhuan kàn shū, měi ge xīngqī dōu qù xuéxiào de túshūguǎn jiè shū.|Tôi rất thích đọc sách, tuần nào cũng đến thư viện trường mượn sách.',
   '上 个 星期， 我 想 借 一 本 名人 故事， 可是 书 已经 被 别人 借 走 了。|shàng ge xīngqī, wǒ xiǎng jiè yì běn míngrén gùshi, kěshì shū yǐjīng bèi biérén jiè zǒu le.|Tuần trước, tôi muốn mượn một cuốn truyện về người nổi tiếng, nhưng sách đã bị người khác mượn mất.',
   '我 很 着急， 不 知道 怎么办。|wǒ hěn zháojí, bù zhīdào zěnmebàn.|Tôi rất sốt ruột, không biết làm thế nào.',
   '图书馆 的 老师 告诉 我， 学校 的 网站 上 有 很 多 电子书， 这 本 书 也 有。|túshūguǎn de lǎoshī gàosu wǒ, xuéxiào de wǎngzhàn shang yǒu hěn duō diànzǐshū, zhè běn shū yě yǒu.|Cô ở thư viện nói với tôi, trên trang web của trường có nhiều sách điện tử, cuốn này cũng có.',
   '我 先 打开 网站， 然后 写 上 学生 卡 号码， 马上 就 能 看 了。|wǒ xiān dǎkāi wǎngzhàn, ránhòu xiě shang xuésheng kǎ hàomǎ, mǎshàng jiù néng kàn le.|Tôi mở trang web trước, sau đó điền số thẻ sinh viên, đọc được ngay.',
   '我 发现 电子书 很 方便， 在 手机 上 也 能 看， 还 能 查 词典。|wǒ fāxiàn diànzǐshū hěn fāngbiàn, zài shǒujī shang yě néng kàn, hái néng chá cídiǎn.|Tôi thấy sách điện tử rất tiện, đọc được trên điện thoại, còn tra được từ điển.',
   '现在 很 多 留学生 都 用 电子书 学 汉语。|xiànzài hěn duō liúxuéshēng dōu yòng diànzǐshū xué Hànyǔ.|Bây giờ nhiều lưu học sinh dùng sách điện tử để học tiếng Trung.',
   '可是 我 还是 喜欢 纸 的 书， 也 喜欢 在 图书馆 看 报纸。|kěshì wǒ háishi xǐhuan zhǐ de shū, yě xǐhuan zài túshūguǎn kàn bàozhǐ.|Nhưng tôi vẫn thích sách giấy, cũng thích đọc báo ở thư viện.',
   '我 相信， 电子书 和 纸 的 书 都 能 帮助 我们 学习。|wǒ xiāngxìn, diànzǐshū hé zhǐ de shū dōu néng bāngzhù wǒmen xuéxí.|Tôi tin rằng sách điện tử và sách giấy đều giúp được chúng ta học tập.'
  ],
  qs: [
   {k: 'mc', q: 'Vì sao người viết không mượn được sách?', o: ['Sách đã bị người khác mượn', 'Thư viện đóng cửa', 'Người viết quên thẻ'], e: [1], x: '书 已经 被 别人 借 走 了: sách đã bị người khác mượn mất.'},
   {k: 'ds', q: '学校 的 网站 上 没有 这 本 书。|xuéxiào de wǎngzhàn shang méiyǒu zhè běn shū.', a: false, e: [3], x: 'Bài viết 这 本 书 也 有 (cuốn này cũng có trên web).'},
   {k: 'dien', q: '我 先 打开 网站， 然后 写 上 学生 卡 ___， 马上 就 能 看 了。|wǒ xiān dǎkāi wǎngzhàn, ránhòu xiě shang xuésheng kǎ ___, mǎshàng jiù néng kàn le.', o: ['号码', '名字', '词典'], e: [4], x: '写 上 学生 卡 号码: điền số thẻ sinh viên.'},
   {k: 'mc', q: 'Theo người viết, sách điện tử tiện ở điểm nào?', o: ['Đọc được trên điện thoại, tra được từ điển', 'Rẻ hơn sách giấy', 'Có nhiều ảnh đẹp'], e: [5], x: '在 手机 上 也 能 看， 还 能 查 词典.'},
   {k: 'y', q: 'Đoạn văn chủ yếu nói về điều gì?', o: ['Người viết biết đến sách điện tử khi sách bị mượn mất', 'Cách làm thẻ thư viện', 'Chuyện về những người nổi tiếng'], e: [1, 5, 8], x: 'Bài bắt đầu từ việc sách bị mượn, chuyển sang đọc sách điện tử và kết bằng ý kiến về hai loại sách.'},
   {k: 'sl', q: 'Từ đoạn văn có thể đoán điều gì?', o: ['Người viết vẫn sẽ đến thư viện', 'Người viết không đọc sách giấy nữa', 'Lưu học sinh không dùng sách điện tử'], e: [7], x: 'Người viết 还是 喜欢 纸 的 书， 也 喜欢 在 图书馆 看 报纸, nên vẫn đến thư viện.'}
  ]
 },
 {
  id: 'h3doc-15', g: 'hoc', lv: 3, t: 'Dạ hội của lớp', hz: '班级晚会', chu: 'Hoạt động lớp',
  lines: [
   '上 个 月， 我们 班级 开 了 一 个 新年 晚会。|shàng ge yuè, wǒmen bānjí kāi le yí ge xīnnián wǎnhuì.|Tháng trước, lớp chúng tôi tổ chức một buổi dạ hội mừng năm mới.',
   '我们 班 有 二十 个 留学生， 来自 十 个 不同 的 国家。|wǒmen bān yǒu èrshí ge liúxuéshēng, láizì shí ge bùtóng de guójiā.|Lớp tôi có hai mươi lưu học sinh, đến từ mười nước khác nhau.',
   '为了 这 个 晚会， 大家 准备 了 两 个 星期。|wèile zhè ge wǎnhuì, dàjiā zhǔnbèi le liǎng ge xīngqī.|Để có buổi dạ hội này, mọi người đã chuẩn bị hai tuần.',
   '每 个 国家 的 同学 都 要 表演 一 个 节目， 介绍 自己 国家 的 文化。|měi ge guójiā de tóngxué dōu yào biǎoyǎn yí ge jiémù, jièshào zìjǐ guójiā de wénhuà.|Các bạn của mỗi nước đều phải biểu diễn một tiết mục, giới thiệu văn hóa nước mình.',
   '越南 同学 唱 了 越南 的 歌， 英国 同学 讲 了 一 个 故事。|Yuènán tóngxué chàng le Yuènán de gē, Yīngguó tóngxué jiǎng le yí ge gùshi.|Các bạn Việt Nam hát bài hát Việt Nam, bạn người Anh kể một câu chuyện.',
   '我 和 几 个 同学 一起 学 了 跳舞， 在 晚会 上 表演 了 一 个 中国 的 节目。|wǒ hé jǐ ge tóngxué yìqǐ xué le tiàowǔ, zài wǎnhuì shang biǎoyǎn le yí ge Zhōngguó de jiémù.|Tôi và mấy bạn cùng học nhảy, rồi biểu diễn một tiết mục Trung Quốc ở dạ hội.',
   '校长 也 来 了， 他 说 我们 的 节目 特别 好看。|xiàozhǎng yě lái le, tā shuō wǒmen de jiémù tèbié hǎokàn.|Hiệu trưởng cũng đến, thầy nói các tiết mục của chúng tôi rất hay.',
   '晚会 结束 的 时候， 老师 给 每 个 人 送 了 一 个 小 礼物。|wǎnhuì jiéshù de shíhou, lǎoshī gěi měi ge rén sòng le yí ge xiǎo lǐwù.|Lúc dạ hội kết thúc, cô giáo tặng mỗi người một món quà nhỏ.',
   '那 天 我 了解 了 很 多 国家 的 文化， 也 认识 了 很 多 新 朋友。|nà tiān wǒ liǎojiě le hěn duō guójiā de wénhuà, yě rènshi le hěn duō xīn péngyou.|Hôm đó tôi hiểu thêm văn hóa của nhiều nước, cũng quen thêm nhiều bạn mới.'
  ],
  qs: [
   {k: 'mc', q: 'Lớp có bao nhiêu lưu học sinh?', o: ['20 người', '10 người', '12 người'], e: [1], x: '我们 班 有 二十 个 留学生. 十 là số nước.'},
   {k: 'ds', q: '晚会 以前， 大家 没有 准备。|wǎnhuì yǐqián, dàjiā méiyǒu zhǔnbèi.', a: false, e: [2], x: 'Bài viết 大家 准备 了 两 个 星期 (mọi người chuẩn bị hai tuần).'},
   {k: 'dien', q: '每 个 国家 的 同学 都 要 表演 一 个 ___。|měi ge guójiā de tóngxué dōu yào biǎoyǎn yí ge ___.', o: ['节目', '礼物', '国家'], e: [3], x: '表演 一 个 节目: biểu diễn một tiết mục.'},
   {k: 'mc', q: 'Ai đến xem dạ hội và khen các tiết mục?', o: ['Hiệu trưởng', 'Bố mẹ học sinh', 'Bạn ở lớp khác'], e: [6], x: '校长 也 来 了， 他 说 我们 的 节目 特别 好看.'},
   {k: 'y', q: 'Đoạn văn chủ yếu nói về điều gì?', o: ['Buổi dạ hội của lớp với tiết mục của nhiều nước', 'Cách học múa Trung Quốc', 'Hiệu trưởng của trường'], e: [0, 3, 8], x: 'Bài kể việc chuẩn bị, các tiết mục và điều người viết nhận được sau dạ hội.'},
   {k: 'sl', q: 'Từ đoạn văn có thể đoán điều gì?', o: ['Buổi dạ hội giúp các bạn hiểu nhau hơn', 'Buổi dạ hội không vui', 'Chỉ có bạn Việt Nam biểu diễn'], e: [8], x: 'Người viết 了解 了 很 多 国家 的 文化， 也 认识 了 很 多 新 朋友.'}
  ]
 },
 {
  id: 'h3doc-16', g: 'an', lv: 1, t: 'Sinh nhật ở quán ăn', hz: '在饭馆过生日', chu: 'Ăn uống',
  lines: [
   '昨天 是 小文 的 生日， 我们 几 个 朋友 一起 去 饭馆 吃饭。|zuótiān shì Xiǎowén de shēngrì, wǒmen jǐ ge péngyou yìqǐ qù fànguǎn chīfàn.|Hôm qua là sinh nhật Tiểu Văn, mấy người bạn chúng tôi cùng đi ăn ở quán.',
   '那 家 饭馆 很 有名， 服务员 也 很 热情。|nà jiā fànguǎn hěn yǒumíng, fúwùyuán yě hěn rèqíng.|Quán đó rất nổi tiếng, nhân viên phục vụ cũng rất nhiệt tình.',
   '服务员 给 了 我们 菜单， 让 我们 先 选 菜。|fúwùyuán gěi le wǒmen càidān, ràng wǒmen xiān xuǎn cài.|Nhân viên đưa thực đơn, để chúng tôi chọn món trước.',
   '我们 点 了 鸡、 鱼 和 两 个 菜， 每 人 还 有 一 碗 米饭。|wǒmen diǎn le jī, yú hé liǎng ge cài, měi rén hái yǒu yì wǎn mǐfàn.|Chúng tôi gọi gà, cá và hai món nữa, mỗi người còn có một bát cơm.',
   '小文 不 喝 酒， 我们 给 她 点 了 饮料。|Xiǎowén bù hē jiǔ, wǒmen gěi tā diǎn le yǐnliào.|Tiểu Văn không uống rượu, chúng tôi gọi đồ uống cho cô ấy.',
   '菜 很 快 就 来 了。 我 尝 了 一下， 这儿 的 菜 又 好吃 又 不 贵。|cài hěn kuài jiù lái le. wǒ cháng le yíxià, zhèr de cài yòu hǎochī yòu bú guì.|Món ăn mang ra rất nhanh. Tôi nếm thử, món ở đây vừa ngon vừa không đắt.',
   '吃 完 饭， 服务员 送 来 了 一 个 生日 蛋糕 和 冰激凌。|chī wán fàn, fúwùyuán sòng lái le yí ge shēngrì dàngāo hé bīngjīlíng.|Ăn xong, nhân viên mang đến một chiếc bánh sinh nhật và kem.',
   '小文 很 高兴， 说： 你们 太 客气 了， 谢谢 大家！|Xiǎowén hěn gāoxìng, shuō: nǐmen tài kèqi le, xièxie dàjiā!|Tiểu Văn rất vui, nói: Các bạn khách sáo quá, cảm ơn mọi người!'
  ],
  qs: [
   {k: 'mc', q: 'Vì sao mọi người đi ăn ở quán?', o: ['Sinh nhật Tiểu Văn', 'Ăn Tết', 'Vừa thi xong'], e: [0], x: '昨天 是 小文 的 生日.'},
   {k: 'ds', q: '小文 喝 了 很 多 酒。|Xiǎowén hē le hěn duō jiǔ.', a: false, e: [4], x: 'Bài viết 小文 不 喝 酒 (Tiểu Văn không uống rượu), nên mọi người gọi đồ uống cho cô ấy.'},
   {k: 'dien', q: '服务员 给 了 我们 菜单， 让 我们 先 ___ 菜。|fúwùyuán gěi le wǒmen càidān, ràng wǒmen xiān ___ cài.', o: ['选', '尝', '送'], e: [2], x: '先 选 菜: chọn món trước.'},
   {k: 'mc', q: 'Ăn xong, nhân viên mang gì đến?', o: ['Bánh sinh nhật và kem', 'Bia', 'Thêm cơm'], e: [6], x: '送 来 了 一 个 生日 蛋糕 和 冰激凌.'},
   {k: 'y', q: 'Đoạn văn chủ yếu nói về điều gì?', o: ['Bữa tiệc sinh nhật Tiểu Văn ở quán ăn', 'Cách nấu món gà', 'Thực đơn của một quán ăn'], e: [0, 7], x: 'Bài kể mọi người cùng đi ăn mừng sinh nhật Tiểu Văn từ lúc gọi món đến lúc có bánh sinh nhật.'},
   {k: 'sl', q: 'Từ đoạn văn có thể đoán điều gì?', o: ['Quán đã biết hôm đó là sinh nhật Tiểu Văn', 'Tiểu Văn không thích món ăn', 'Các món ở quán rất đắt'], e: [6], x: 'Nhân viên tự mang 生日 蛋糕 đến, nên quán biết đó là sinh nhật. Món gà 又 好吃 又 不 贵.'}
  ]
 },
 {
  id: 'h3doc-17', g: 'an', lv: 2, t: 'Mua quà cho mẹ', hz: '给妈妈买礼物', chu: 'Mua sắm',
  lines: [
   '下 个 星期 是 爸爸 妈妈 结婚 二十 年， 我 想 给 妈妈 买 一 件 礼物。|xià ge xīngqī shì bàba māma jiéhūn èrshí nián, wǒ xiǎng gěi māma mǎi yí jiàn lǐwù.|Tuần sau là tròn hai mươi năm ngày cưới của bố mẹ, tôi muốn mua một món quà cho mẹ.',
   '妈妈 的 衣服 都 很 旧 了， 我 决定 给 她 买 一 条 裙子。|māma de yīfu dōu hěn jiù le, wǒ juédìng gěi tā mǎi yì tiáo qúnzi.|Quần áo của mẹ đều cũ rồi, tôi quyết định mua cho mẹ một chiếc váy.',
   '星期天 我 去 了 商店， 那儿 的 裙子 很 多， 我 看 了 很 久。|xīngqītiān wǒ qù le shāngdiàn, nàr de qúnzi hěn duō, wǒ kàn le hěn jiǔ.|Chủ nhật tôi đến cửa hàng, ở đó có rất nhiều váy, tôi xem rất lâu.',
   '一 条 黄色 的 很 漂亮， 可是 有点儿 短。 还 有 一 条 蓝 的， 比 黄色 的 更 长， 大小 也 合适。|yì tiáo huángsè de hěn piàoliang, kěshì yǒudiǎnr duǎn. hái yǒu yì tiáo lán de, bǐ huángsè de gèng cháng, dàxiǎo yě héshì.|Một chiếc màu vàng rất đẹp nhưng hơi ngắn. Còn một chiếc màu xanh, dài hơn chiếc vàng, cỡ cũng vừa.',
   '服务员 说， 这 条 蓝 的 是 今年 新 到 的， 卖 得 特别 好。|fúwùyuán shuō, zhè tiáo lán de shì jīnnián xīn dào de, mài de tèbié hǎo.|Nhân viên nói chiếc xanh này là hàng mới năm nay, bán rất chạy.',
   '一 条 三百 块， 有点儿 贵， 可是 我 觉得 妈妈 穿 一定 好看。|yì tiáo sānbǎi kuài, yǒudiǎnr guì, kěshì wǒ juéde māma chuān yídìng hǎokàn.|Một chiếc ba trăm tệ, hơi đắt, nhưng tôi thấy mẹ mặc chắc chắn sẽ đẹp.',
   '回家 以后， 我 把 裙子 送 给 了 妈妈。 妈妈 不但 很 喜欢， 而且 马上 就 穿 上 了。|huíjiā yǐhòu, wǒ bǎ qúnzi sòng gěi le māma. māma búdàn hěn xǐhuan, érqiě mǎshàng jiù chuān shang le.|Về nhà, tôi tặng váy cho mẹ. Mẹ không những rất thích mà còn mặc vào ngay.',
   '爸爸 也 说： 好看 极 了！|bàba yě shuō: hǎokàn jí le!|Bố cũng nói: Đẹp lắm!'
  ],
  qs: [
   {k: 'mc', q: 'Vì sao người viết mua quà cho mẹ?', o: ['Kỷ niệm 20 năm ngày cưới của bố mẹ', 'Sinh nhật mẹ', 'Ngày Tết'], e: [0], x: '爸爸 妈妈 结婚 二十 年: tròn hai mươi năm ngày cưới của bố mẹ.'},
   {k: 'ds', q: '黄色 的 裙子 比 蓝 的 长。|huángsè de qúnzi bǐ lán de cháng.', a: false, e: [3], x: 'Chiếc xanh 比 黄色 的 更 长 (dài hơn chiếc vàng), chiếc vàng 有点儿 短.'},
   {k: 'dien', q: '还 有 一 条 蓝 的， 比 黄色 的 更 长， ___ 也 合适。|hái yǒu yì tiáo lán de, bǐ huángsè de gèng cháng, ___ yě héshì.', o: ['大小', '一共', '颜色'], e: [3], x: '大小 也 合适: cỡ cũng vừa.'},
   {k: 'mc', q: 'Chiếc váy giá bao nhiêu?', o: ['300 tệ', '200 tệ', '30 tệ'], e: [5], x: '一 条 三百 块: một chiếc ba trăm tệ.'},
   {k: 'y', q: 'Đoạn văn chủ yếu nói về điều gì?', o: ['Người viết chọn mua váy tặng mẹ', 'Một cửa hàng quần áo mới mở', 'Chuyện bố mẹ người viết kết hôn'], e: [0, 6], x: 'Bài kể lý do mua quà, cách chọn váy và niềm vui của mẹ khi nhận quà.'},
   {k: 'sl', q: 'Từ đoạn văn có thể đoán điều gì?', o: ['Người viết sẵn lòng chi nhiều tiền để mẹ vui', 'Mẹ không thích món quà', 'Váy màu vàng đã bán hết'], e: [5], x: 'Váy 有点儿 贵 nhưng người viết vẫn mua vì nghĩ 妈妈 穿 一定 好看.'}
  ]
 },
 {
  id: 'h3doc-18', g: 'an', lv: 3, t: 'Mua hàng trên mạng', hz: '在网上买东西', chu: 'Mua sắm',
  lines: [
   '现在 很 多 人 喜欢 在 网上 买 东西。|xiànzài hěn duō rén xǐhuan zài wǎngshang mǎi dōngxi.|Bây giờ nhiều người thích mua đồ trên mạng.',
   '在 网站 上， 东西 又 多 又 便宜， 可以 选择 的 也 多。|zài wǎngzhàn shang, dōngxi yòu duō yòu piányi, kěyǐ xuǎnzé de yě duō.|Trên các trang web, hàng vừa nhiều vừa rẻ, có nhiều thứ để lựa chọn.',
   '你 不 用 出门， 用 手机 选 好 东西， 用 银行卡 或者 信用卡 就 能 买。|nǐ bú yòng chūmén, yòng shǒujī xuǎn hǎo dōngxi, yòng yínhángkǎ huòzhě xìnyòngkǎ jiù néng mǎi.|Bạn không cần ra khỏi nhà, chọn hàng bằng điện thoại, dùng thẻ ngân hàng hoặc thẻ tín dụng là mua được.',
   '过 两 三 天， 东西 就 会 送 到 你 家。|guò liǎng sān tiān, dōngxi jiù huì sòng dào nǐ jiā.|Hai ba ngày sau, hàng sẽ được giao đến nhà bạn.',
   '可是 网上 买 东西 也 有 问题。 比如， 衣服 和 鞋 不 能 试， 买 来 的 常常 不 合适。|kěshì wǎngshang mǎi dōngxi yě yǒu wèntí. bǐrú, yīfu hé xié bù néng shì, mǎi lái de chángcháng bù héshì.|Nhưng mua hàng trên mạng cũng có vấn đề. Ví dụ, quần áo và giày không thử được, mua về thường không vừa.',
   '我 上 个 月 在 网上 买 了 一 双 鞋， 照片 上 很 好看， 收到 以后 发现 太 小 了。|wǒ shàng ge yuè zài wǎngshang mǎi le yì shuāng xié, zhàopiàn shang hěn hǎokàn, shōudào yǐhòu fāxiàn tài xiǎo le.|Tháng trước tôi mua một đôi giày trên mạng, trong ảnh rất đẹp, nhận được mới thấy nhỏ quá.',
   '我 只能 换 一 双。 换 鞋 用 了 一 个 星期。|wǒ zhǐnéng huàn yì shuāng. huàn xié yòng le yí ge xīngqī.|Tôi đành phải đổi đôi khác. Đổi giày mất một tuần.',
   '所以 我 认为， 吃 的 和 用 的 东西 可以 在 网上 买； 买 衣服 和 鞋， 最 好 还是 去 商店。|suǒyǐ wǒ rènwéi, chī de hé yòng de dōngxi kěyǐ zài wǎngshang mǎi; mǎi yīfu hé xié, zuì hǎo háishi qù shāngdiàn.|Vì vậy tôi cho rằng đồ ăn và đồ dùng có thể mua trên mạng; mua quần áo và giày thì tốt nhất vẫn nên đến cửa hàng.'
  ],
  qs: [
   {k: 'mc', q: 'Mua hàng trên mạng có thể trả tiền bằng gì?', o: ['Thẻ ngân hàng hoặc thẻ tín dụng', 'Chỉ bằng tiền mặt', 'Không cần trả tiền'], e: [2], x: '用 银行卡 或者 信用卡 就 能 买.'},
   {k: 'ds', q: '在 网上 买 的 衣服 都 很 合适。|zài wǎngshang mǎi de yīfu dōu hěn héshì.', a: false, e: [4], x: 'Bài viết 衣服 和 鞋 不 能 试， 买 来 的 常常 不 合适.'},
   {k: 'dien', q: '收到 以后 发现 太 ___ 了。|shōudào yǐhòu fāxiàn tài ___ le.', o: ['小', '大', '贵'], e: [5], x: 'Đôi giày 太 小 了 (nhỏ quá) nên phải đổi.'},
   {k: 'mc', q: 'Đổi giày mất bao lâu?', o: ['Một tuần', 'Hai ba ngày', 'Một tháng'], e: [6], x: '换 鞋 用 了 一 个 星期. Hai ba ngày là thời gian giao hàng.'},
   {k: 'y', q: 'Đoạn văn chủ yếu nói về điều gì?', o: ['Điểm tiện và điểm bất tiện của mua hàng trên mạng', 'Cách mở thẻ ngân hàng', 'Một đôi giày đẹp'], e: [0, 4, 7], x: 'Bài nêu cái tiện, rồi vấn đề của mua hàng trên mạng, kèm ví dụ đôi giày và ý kiến của người viết.'},
   {k: 'sl', q: 'Từ đoạn văn có thể đoán điều gì?', o: ['Lần sau người viết sẽ mua giày ở cửa hàng', 'Người viết không bao giờ mua hàng trên mạng nữa', 'Giày bán trên mạng luôn quá to'], e: [7], x: 'Người viết cho rằng 买 衣服 和 鞋， 最 好 还是 去 商店, nhưng đồ ăn đồ dùng vẫn có thể mua trên mạng.'}
  ]
 },
 {
  id: 'h3doc-19', g: 'di', lv: 2, t: 'Một ngày ở Nam Kinh', hz: '南京一日游', chu: 'Du lịch',
  lines: [
   '上 个 周末， 我 一 个 人 去 南京 玩儿 了 一 天。|shàng ge zhōumò, wǒ yí ge rén qù Nánjīng wánr le yì tiān.|Cuối tuần trước, tôi đi chơi Nam Kinh một mình một ngày.',
   '我 以前 不 了解 南京， 只 知道 它 是 一 个 有 历史 的 城市。|wǒ yǐqián bù liǎojiě Nánjīng, zhǐ zhīdào tā shì yí ge yǒu lìshǐ de chéngshì.|Trước đây tôi không biết nhiều về Nam Kinh, chỉ biết đó là một thành phố có lịch sử.',
   '我 根据 地图， 先 去 了 老 街。 老 街 很 有名， 游客 特别 多。|wǒ gēnjù dìtú, xiān qù le lǎo jiē. lǎo jiē hěn yǒumíng, yóukè tèbié duō.|Tôi theo bản đồ, đến phố cổ trước. Phố cổ rất nổi tiếng, du khách rất đông.',
   '中午 我 在 附近 的 饭馆 吃 了 南京 菜， 有点儿 甜， 很 好吃。|zhōngwǔ wǒ zài fùjìn de fànguǎn chī le Nánjīng cài, yǒudiǎnr tián, hěn hǎochī.|Buổi trưa tôi ăn món Nam Kinh ở một quán gần đó, hơi ngọt, rất ngon.',
   '下午 我 经过 一 条 河， 河 旁边 有 很 大 的 草地， 很 多 人 坐 在 那儿 聊天儿。|xiàwǔ wǒ jīngguò yì tiáo hé, hé pángbiān yǒu hěn dà de cǎodì, hěn duō rén zuò zài nàr liáotiānr.|Buổi chiều tôi đi qua một con sông, cạnh sông có bãi cỏ rất rộng, nhiều người ngồi đó trò chuyện.',
   '在 那儿， 我 遇见 了 一 个 南京 的 大学生， 我们 聊 了 很 久。|zài nàr, wǒ yùjiàn le yí ge Nánjīng de dàxuéshēng, wǒmen liáo le hěn jiǔ.|Ở đó, tôi tình cờ gặp một sinh viên người Nam Kinh, chúng tôi trò chuyện rất lâu.',
   '他 告诉 我， 平时 南京 人 喜欢 在 河 旁边 走 一 走， 这儿 的 生活 很 慢。|tā gàosu wǒ, píngshí Nánjīng rén xǐhuan zài hé pángbiān zǒu yi zǒu, zhèr de shēnghuó hěn màn.|Cậu ấy kể, ngày thường người Nam Kinh thích đi dạo bên sông, nhịp sống ở đây rất chậm.',
   '虽然 只 去 了 一 天， 可是 我 很 喜欢 这 个 城市， 下 次 还 想 再 来。|suīrán zhǐ qù le yì tiān, kěshì wǒ hěn xǐhuan zhè ge chéngshì, xià cì hái xiǎng zài lái.|Tuy chỉ đi một ngày, nhưng tôi rất thích thành phố này, lần sau vẫn muốn đến nữa.'
  ],
  qs: [
   {k: 'mc', q: 'Người viết đến đâu đầu tiên?', o: ['Phố cổ', 'Trường đại học', 'Bãi cỏ cạnh sông'], e: [2], x: '我 根据 地图， 先 去 了 老 街.'},
   {k: 'ds', q: '我 和 朋友 一起 去 了 南京。|wǒ hé péngyou yìqǐ qù le Nánjīng.', a: false, e: [0], x: 'Bài viết 我 一 个 人 去 南京 (tôi đi Nam Kinh một mình).'},
   {k: 'dien', q: '中午 我 在 附近 的 饭馆 吃 了 南京 菜， 有点儿 ___， 很 好吃。|zhōngwǔ wǒ zài fùjìn de fànguǎn chī le Nánjīng cài, yǒudiǎnr ___, hěn hǎochī.', o: ['甜', '冷', '贵'], e: [3], x: 'Món Nam Kinh 有点儿 甜 (hơi ngọt).'},
   {k: 'mc', q: 'Người viết gặp ai bên sông?', o: ['Một sinh viên người Nam Kinh', 'Một du khách nước ngoài', 'Thầy giáo cũ'], e: [5], x: '我 遇见 了 一 个 南京 的 大学生.'},
   {k: 'y', q: 'Đoạn văn chủ yếu nói về điều gì?', o: ['Một ngày người viết đi chơi Nam Kinh', 'Lịch sử Nam Kinh', 'Các món ăn Nam Kinh'], e: [0, 7], x: 'Bài kể lần lượt buổi sáng, trưa, chiều của chuyến đi và cảm nghĩ về Nam Kinh.'},
   {k: 'sl', q: 'Từ đoạn văn có thể đoán điều gì?', o: ['Người viết muốn quay lại Nam Kinh', 'Người viết thấy Nam Kinh quá đông, không vui', 'Người viết đã sống ở Nam Kinh nhiều năm'], e: [1, 7], x: 'Câu cuối: 下 次 还 想 再 来. Trước đây người viết 不 了解 南京, nên chưa từng sống ở đó.'}
  ]
 },
 {
  id: 'h3doc-20', g: 'di', lv: 3, t: 'Kỳ nghỉ ở vùng biển', hz: '看海的假期', chu: 'Du lịch',
  lines: [
   '今年 夏天 的 假期， 我们 一 家 人 去 南方 看 海。|jīnnián xiàtiān de jiàqī, wǒmen yì jiā rén qù nánfāng kàn hǎi.|Kỳ nghỉ hè năm nay, cả nhà tôi đi miền Nam ngắm biển.',
   '我们 的 飞机 是 上午 九 点 一 刻 起飞， 可是 晚点 了 一 个 小时。|wǒmen de fēijī shì shàngwǔ jiǔ diǎn yí kè qǐfēi, kěshì wǎndiǎn le yí ge xiǎoshí.|Máy bay của chúng tôi cất cánh lúc chín giờ mười lăm sáng, nhưng bị trễ một tiếng.',
   '到 了 以后， 宾馆 的 司机 来 机场 接 我们。 他 很 热情， 说： 欢迎， 欢迎！|dào le yǐhòu, bīnguǎn de sījī lái jīchǎng jiē wǒmen. tā hěn rèqíng, shuō: huānyíng, huānyíng!|Đến nơi, tài xế của khách sạn ra sân bay đón chúng tôi. Anh ấy rất nhiệt tình, nói: Chào mừng, chào mừng!',
   '宾馆 离 海 很 近， 从 房间 就 能 看 到 海。|bīnguǎn lí hǎi hěn jìn, cóng fángjiān jiù néng kàn dào hǎi.|Khách sạn rất gần biển, từ trong phòng đã nhìn thấy biển.',
   '除了 去 海 里 游泳 以外， 我们 还 骑 了 马。|chúle qù hǎi li yóuyǒng yǐwài, wǒmen hái qí le mǎ.|Ngoài bơi ở biển ra, chúng tôi còn cưỡi ngựa.',
   '晚上， 我们 在 宾馆 外面 看 月亮， 那 天 的 月亮 特别 大。|wǎnshang, wǒmen zài bīnguǎn wàimiàn kàn yuèliang, nà tiān de yuèliang tèbié dà.|Buổi tối, chúng tôi ngắm trăng bên ngoài khách sạn, trăng hôm đó rất to.',
   '妈妈 一直 说， 这 次 出来 玩儿 是 爸爸 的 好 主意。|māma yìzhí shuō, zhè cì chūlái wánr shì bàba de hǎo zhǔyi.|Mẹ cứ nói mãi, chuyến đi chơi lần này là ý hay của bố.',
   '我们 都 很 满意， 打算 明年 假期 一定 还 来 这儿。|wǒmen dōu hěn mǎnyì, dǎsuan míngnián jiàqī yídìng hái lái zhèr.|Cả nhà đều rất hài lòng, định kỳ nghỉ năm sau nhất định sẽ lại đến đây.'
  ],
  qs: [
   {k: 'mc', q: 'Máy bay bị trễ bao lâu?', o: ['Một tiếng', 'Mười lăm phút', 'Hai tiếng'], e: [1], x: '晚点 了 一 个 小时: trễ một tiếng. 一 刻 (mười lăm phút) là trong giờ cất cánh 九 点 一 刻.'},
   {k: 'ds', q: '宾馆 离 海 很 远。|bīnguǎn lí hǎi hěn yuǎn.', a: false, e: [3], x: 'Bài viết 宾馆 离 海 很 近, từ phòng đã nhìn thấy biển.'},
   {k: 'dien', q: '除了 去 海 里 游泳 以外， 我们 还 骑 了 ___。|chúle qù hǎi li yóuyǒng yǐwài, wǒmen hái qí le ___.', o: ['马', '自行车', '牛'], e: [4], x: '还 骑 了 马: còn cưỡi ngựa.'},
   {k: 'mc', q: 'Ai ra sân bay đón cả nhà?', o: ['Tài xế của khách sạn', 'Bạn của bố', 'Không có ai đón'], e: [2], x: '宾馆 的 司机 来 机场 接 我们.'},
   {k: 'y', q: 'Đoạn văn chủ yếu nói về điều gì?', o: ['Kỳ nghỉ hè của gia đình người viết ở vùng biển', 'Cách cưỡi ngựa', 'Một chuyến bay bị trễ'], e: [0, 7], x: 'Bài kể chuyến đi từ lúc bay, ở khách sạn, các hoạt động đến cảm nghĩ của cả nhà.'},
   {k: 'sl', q: 'Từ đoạn văn có thể đoán điều gì?', o: ['Cả nhà rất thích chuyến đi này', 'Mẹ không muốn đi', 'Khách sạn phục vụ không tốt'], e: [6, 7], x: 'Mẹ khen đây là 好 主意, cả nhà 很 满意 và muốn năm sau quay lại.'}
  ]
 }
];
