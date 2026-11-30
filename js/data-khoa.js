/* Bài khóa của 22 bài (js/khoa.js). Tự soạn cho web này theo bố cục giáo trình: mỗi bài hai bài khóa và câu hỏi, chỉ dùng từ đã học đến bài đó.
   Không lấy từ giáo trình nào. lines: vai|chữ|pinyin|nghĩa (vai trống là đoạn văn). qs: q câu hỏi, o lựa chọn (đúng đứng đầu), e [bài khóa, dòng chứa đáp án]. */
window.KHOA = {
 "1": {
  "texts": [
   {
    "t": "Chào hỏi",
    "hz": "你好",
    "lines": [
     "A|你 好！|nǐ hǎo!|Xin chào!",
     "B|你 好！|nǐ hǎo!|Xin chào!",
     "A|你 好 吗？|nǐ hǎo ma?|Bạn khỏe không?",
     "B|我 很 好， 谢谢！ 你 呢？|wǒ hěn hǎo, xièxie! nǐ ne?|Mình khỏe, cảm ơn! Còn bạn?",
     "A|我 也 很 好。|wǒ yě hěn hǎo.|Mình cũng khỏe.",
     "B|再见！|zàijiàn!|Tạm biệt!",
     "A|再见！|zàijiàn!|Tạm biệt!"
    ]
   },
   {
    "t": "Mời vào nhà",
    "hz": "请进",
    "lines": [
     "A|请进！ 请坐！|qǐngjìn! qǐngzuò!|Mời vào! Mời ngồi!",
     "B|谢谢 您！|xièxie nín!|Cảm ơn ạ!",
     "A|不客气。|búkèqi.|Đừng khách sáo.",
     "B|您 好 吗？|nín hǎo ma?|Ông có khỏe không ạ?",
     "A|我 很 好， 你们 呢？|wǒ hěn hǎo, nǐmen ne?|Tôi khỏe, còn các bạn?",
     "B|我们 也 很 好。|wǒmen yě hěn hǎo.|Chúng cháu cũng khỏe ạ."
    ]
   }
  ],
  "qs": [
   {
    "q": "||Trong bài 1, được hỏi \"你好吗？\", B trả lời thế nào?",
    "o": [
     "我 很 好|wǒ hěn hǎo",
     "再见|zàijiàn",
     "对不起|duìbuqǐ"
    ],
    "e": [
     0,
     3
    ]
   },
   {
    "q": "||Trong bài 2, A đáp lại lời cảm ơn thế nào?",
    "o": [
     "不客气|búkèqi",
     "没关系|méiguānxi",
     "你 好|nǐ hǎo"
    ],
    "e": [
     1,
     2
    ]
   },
   {
    "q": "||Trong bài 2, A nói gì khi B đến?",
    "o": [
     "请进， 请坐|qǐngjìn, qǐngzuò",
     "再见|zàijiàn",
     "对不起|duìbuqǐ"
    ],
    "e": [
     1,
     0
    ]
   }
  ]
 },
 "2": {
  "texts": [
   {
    "t": "Hỏi giá",
    "hz": "多少块",
    "lines": [
     "A|请问， 这 个 几 块？|qǐngwèn, zhè ge jǐ kuài?|Xin hỏi, cái này mấy tệ?",
     "B|这 个 五 块。|zhè ge wǔ kuài.|Cái này năm tệ.",
     "A|那 个 呢？|nà ge ne?|Còn cái kia?",
     "B|那 个 八 块。|nà ge bā kuài.|Cái kia tám tệ.",
     "A|那 个 有 多少？|nà ge yǒu duōshao?|Cái kia có bao nhiêu?",
     "B|有 十二 个。|yǒu shí'èr ge.|Có mười hai cái.",
     "A|好， 谢谢 你！|hǎo, xièxie nǐ!|Được, cảm ơn bạn!",
     "B|不客气， 再见！|búkèqi, zàijiàn!|Đừng khách sáo, tạm biệt!"
    ]
   },
   {
    "t": "Mấy tuổi rồi",
    "hz": "几岁了",
    "lines": [
     "A|你 几 岁 了？|nǐ jǐ suì le?|Bạn mấy tuổi rồi?",
     "B|我 九 岁 了。 你 呢？|wǒ jiǔ suì le. nǐ ne?|Mình chín tuổi rồi. Còn bạn?",
     "A|我 十 岁。|wǒ shí suì.|Mình mười tuổi.",
     "B|他 几 岁？|tā jǐ suì?|Bạn ấy mấy tuổi?",
     "A|他 也 十 岁。|tā yě shí suì.|Bạn ấy cũng mười tuổi.",
     "B|她 呢？|tā ne?|Còn bạn nữ kia?",
     "A|她 八 岁 了。|tā bā suì le.|Bạn ấy tám tuổi rồi."
    ]
   }
  ],
  "qs": [
   {
    "q": "||Cái này bao nhiêu tiền?",
    "o": [
     "五 块|wǔ kuài",
     "八 块|bā kuài",
     "十 块|shí kuài"
    ],
    "e": [
     0,
     1
    ]
   },
   {
    "q": "||Cái kia có bao nhiêu cái?",
    "o": [
     "十二 个|shí'èr ge",
     "五 个|wǔ ge",
     "八 个|bā ge"
    ],
    "e": [
     0,
     5
    ]
   },
   {
    "q": "||Trong bài 2, B mấy tuổi?",
    "o": [
     "九 岁|jiǔ suì",
     "十 岁|shí suì",
     "八 岁|bā suì"
    ],
    "e": [
     1,
     1
    ]
   }
  ]
 },
 "3": {
  "texts": [
   {
    "t": "Đây là ai",
    "hz": "这是谁",
    "lines": [
     "A|请问， 这 是 谁？|qǐngwèn, zhè shì shéi?|Xin hỏi, đây là ai?",
     "B|这 是 我 爸爸。|zhè shì wǒ bàba.|Đây là bố mình.",
     "A|那 是 你 妈妈 吗？|nà shì nǐ māma ma?|Kia là mẹ bạn à?",
     "B|不 是， 那 是 我 姐姐。|bú shì, nà shì wǒ jiějie.|Không phải, kia là chị gái mình.",
     "A|你 有 弟弟 吗？|nǐ yǒu dìdi ma?|Bạn có em trai không?",
     "B|没有， 我 有 一 个 妹妹。|méiyǒu, wǒ yǒu yí ge mèimei.|Không có, mình có một em gái.",
     "A|她 几 岁 了？|tā jǐ suì le?|Em ấy mấy tuổi rồi?",
     "B|她 六 岁 了。|tā liù suì le.|Em ấy sáu tuổi rồi."
    ]
   },
   {
    "t": "Gia đình tôi",
    "hz": "我的家人",
    "lines": [
     "|我 有 爸爸、 妈妈、 一 个 哥哥 和 两 个 妹妹。|wǒ yǒu bàba, māma, yí ge gēge hé liǎng ge mèimei.|Tôi có bố, mẹ, một anh trai và hai em gái.",
     "|哥哥 十九 岁。|gēge shíjiǔ suì.|Anh trai mười chín tuổi.",
     "|妹妹 一 个 七 岁， 一 个 五 岁。|mèimei yí ge qī suì, yí ge wǔ suì.|Hai em gái, một em bảy tuổi, một em năm tuổi.",
     "|爷爷 和 奶奶 也 都 很 好。|yéye hé nǎinai yě dōu hěn hǎo.|Ông bà cũng đều khỏe."
    ]
   }
  ],
  "qs": [
   {
    "q": "||Trong bài 1, người kia là ai?",
    "o": [
     "姐姐|jiějie",
     "妈妈|māma",
     "妹妹|mèimei"
    ],
    "e": [
     0,
     3
    ]
   },
   {
    "q": "||Trong bài 1, em gái mấy tuổi?",
    "o": [
     "六 岁|liù suì",
     "七 岁|qī suì",
     "五 岁|wǔ suì"
    ],
    "e": [
     0,
     7
    ]
   },
   {
    "q": "||Trong bài 2, người kể có mấy em gái?",
    "o": [
     "两 个|liǎng ge",
     "一 个|yí ge",
     "三 个|sān ge"
    ],
    "e": [
     1,
     0
    ]
   }
  ]
 },
 "4": {
  "texts": [
   {
    "t": "Bạn là học sinh à",
    "hz": "你是学生吗",
    "lines": [
     "A|你 好！ 你 是 学生 吗？|nǐ hǎo! nǐ shì xuésheng ma?|Chào bạn! Bạn là học sinh à?",
     "B|是， 我 是 学生。 你 也 是 学生 吗？|shì, wǒ shì xuésheng. nǐ yě shì xuésheng ma?|Vâng, em là học sinh. Chị cũng là học sinh ạ?",
     "A|不 是， 我 是 老师。|bú shì, wǒ shì lǎoshī.|Không, chị là giáo viên.",
     "B|她 是 谁？|tā shì shéi?|Chị ấy là ai ạ?",
     "A|她 是 我 的 朋友。|tā shì wǒ de péngyou.|Chị ấy là bạn của chị.",
     "B|她 也 是 老师 吗？|tā yě shì lǎoshī ma?|Chị ấy cũng là giáo viên ạ?",
     "A|不 是， 她 是 医生。|bú shì, tā shì yīshēng.|Không, chị ấy là bác sĩ."
    ]
   },
   {
    "t": "Bạn thân của tôi",
    "hz": "我的好朋友",
    "lines": [
     "|我 有 一 个 好 朋友， 他 是 男生。|wǒ yǒu yí ge hǎo péngyou, tā shì nánshēng.|Tôi có một người bạn thân, cậu ấy là nam.",
     "|他 爸爸 是 工人， 妈妈 是 医生。|tā bàba shì gōngrén, māma shì yīshēng.|Bố cậu ấy là công nhân, mẹ là bác sĩ.",
     "|他 没有 哥哥， 有 一 个 姐姐。|tā méiyǒu gēge, yǒu yí ge jiějie.|Cậu ấy không có anh trai, có một chị gái.",
     "|他 姐姐 也 是 学生。|tā jiějie yě shì xuésheng.|Chị gái cậu ấy cũng là học sinh.",
     "|我 和 他 是 同学。|wǒ hé tā shì tóngxué.|Tôi và cậu ấy là bạn học."
    ]
   }
  ],
  "qs": [
   {
    "q": "||Bạn của A làm nghề gì?",
    "o": [
     "医生|yīshēng",
     "老师|lǎoshī",
     "学生|xuésheng"
    ],
    "e": [
     0,
     6
    ]
   },
   {
    "q": "他 爸爸 是 医生 吗？|tā bàba shì yīshēng ma?|Trong bài 2, bố cậu ấy là bác sĩ à?",
    "o": [
     "不 是， 是 工人|bú shì, shì gōngrén",
     "是 医生|shì yīshēng",
     "不 是， 是 老师|bú shì, shì lǎoshī"
    ],
    "e": [
     1,
     1
    ]
   },
   {
    "q": "他 有 几 个 姐姐？|tā yǒu jǐ ge jiějie?|Trong bài 2, cậu ấy có mấy chị gái?",
    "o": [
     "一 个|yí ge",
     "两 个|liǎng ge",
     "三 个|sān ge"
    ],
    "e": [
     1,
     2
    ]
   }
  ]
 },
 "5": {
  "texts": [
   {
    "t": "Mấy giờ rồi",
    "hz": "现在几点",
    "lines": [
     "A|现在 几 点？|xiànzài jǐ diǎn?|Bây giờ mấy giờ?",
     "B|现在 八 点 半。|xiànzài bā diǎn bàn.|Bây giờ tám rưỡi.",
     "A|你 今天 上午 有 时间 吗？|nǐ jīntiān shàngwǔ yǒu shíjiān ma?|Sáng nay bạn có thời gian không?",
     "B|上午 没有 时间， 下午 有。|shàngwǔ méiyǒu shíjiān, xiàwǔ yǒu.|Buổi sáng không có thời gian, buổi chiều có.",
     "A|下午 几 点？|xiàwǔ jǐ diǎn?|Buổi chiều mấy giờ?",
     "B|三 点， 好 吗？|sān diǎn, hǎo ma?|Ba giờ, được không?",
     "A|好， 再见！|hǎo, zàijiàn!|Được, tạm biệt!",
     "B|再见！|zàijiàn!|Tạm biệt!"
    ]
   },
   {
    "t": "Khi nào có thời gian",
    "hz": "什么时候有时间",
    "lines": [
     "|现在 是 早上 七 点 半。|xiànzài shì zǎoshang qī diǎn bàn.|Bây giờ là bảy rưỡi sáng.",
     "|今天 上午 我 没有 时间， 下午 有 两 个 小时。|jīntiān shàngwǔ wǒ méiyǒu shíjiān, xiàwǔ yǒu liǎng ge xiǎoshí.|Sáng nay tôi không có thời gian, buổi chiều có hai tiếng.",
     "|我 朋友 今天 没有 时间， 明天 有。|wǒ péngyou jīntiān méiyǒu shíjiān, míngtiān yǒu.|Bạn tôi hôm nay không có thời gian, ngày mai có.",
     "|后天 我们 都 有 时间， 太 好 了！|hòutiān wǒmen dōu yǒu shíjiān, tài hǎo le!|Ngày kia chúng tôi đều có thời gian, tốt quá!"
    ]
   }
  ],
  "qs": [
   {
    "q": "||Trong bài 1, bây giờ là mấy giờ?",
    "o": [
     "八 点 半|bā diǎn bàn",
     "七 点 半|qī diǎn bàn",
     "三 点|sān diǎn"
    ],
    "e": [
     0,
     1
    ]
   },
   {
    "q": "他 朋友 什么 时候 有 时间？|tā péngyou shénme shíhou yǒu shíjiān?|Bạn của người kể có thời gian khi nào?",
    "o": [
     "明天|míngtiān",
     "今天 上午|jīntiān shàngwǔ",
     "昨天|zuótiān"
    ],
    "e": [
     1,
     2
    ]
   },
   {
    "q": "||Buổi chiều người kể có mấy tiếng?",
    "o": [
     "两 个 小时|liǎng ge xiǎoshí",
     "三 个 小时|sān ge xiǎoshí",
     "半 个 小时|bàn ge xiǎoshí"
    ],
    "e": [
     1,
     1
    ]
   }
  ]
 },
 "6": {
  "texts": [
   {
    "t": "Hôm nay ngày mấy",
    "hz": "今天几号",
    "lines": [
     "A|今天 几 月 几 号？|jīntiān jǐ yuè jǐ hào?|Hôm nay ngày mấy tháng mấy?",
     "B|今天 十 月 九 号。|jīntiān shí yuè jiǔ hào.|Hôm nay ngày 9 tháng 10.",
     "A|星期 几？|xīngqī jǐ?|Thứ mấy?",
     "B|星期 三。|xīngqī sān.|Thứ Tư.",
     "A|你 的 生日 是 几 月 几 号？|nǐ de shēngrì shì jǐ yuè jǐ hào?|Sinh nhật bạn ngày nào?",
     "B|十 月 十二 号。|shí yuè shí'èr hào.|Ngày 12 tháng 10.",
     "A|星期 六， 太 好 了！|xīngqī liù, tài hǎo le!|Thứ Bảy, tốt quá!",
     "B|你 有 时间 吗？|nǐ yǒu shíjiān ma?|Bạn có thời gian không?",
     "A|有！|yǒu!|Có!"
    ]
   },
   {
    "t": "Sinh nhật",
    "hz": "生日",
    "lines": [
     "|我 今年 二十 岁， 我 的 生日 是 五 月 一 号。|wǒ jīnnián èrshí suì, wǒ de shēngrì shì wǔ yuè yī hào.|Năm nay tôi hai mươi tuổi, sinh nhật tôi là ngày 1 tháng 5.",
     "|我 姐姐 的 生日 是 五 月 三 号。|wǒ jiějie de shēngrì shì wǔ yuè sān hào.|Sinh nhật chị gái tôi là ngày 3 tháng 5.",
     "|去年 我 生日 的 时候， 爸爸 不 在。|qùnián wǒ shēngrì de shíhou, bàba bú zài.|Sinh nhật tôi năm ngoái, bố không có mặt.",
     "|今年 我 的 生日 是 星期天， 爸爸、 妈妈 都 在。|jīnnián wǒ de shēngrì shì xīngqītiān, bàba, māma dōu zài.|Sinh nhật tôi năm nay là Chủ nhật, bố mẹ đều có mặt.",
     "|明年 我 二十一 岁。|míngnián wǒ èrshíyī suì.|Sang năm tôi hai mươi mốt tuổi."
    ]
   }
  ],
  "qs": [
   {
    "q": "今天 星期 几？|jīntiān xīngqī jǐ?|Trong bài 1, hôm nay thứ mấy?",
    "o": [
     "星期 三|xīngqī sān",
     "星期 六|xīngqī liù",
     "星期天|xīngqītiān"
    ],
    "e": [
     0,
     3
    ]
   },
   {
    "q": "姐姐 的 生日 是 几 月 几 号？|jiějie de shēngrì shì jǐ yuè jǐ hào?|Sinh nhật chị gái là ngày nào?",
    "o": [
     "五 月 三 号|wǔ yuè sān hào",
     "五 月 一 号|wǔ yuè yī hào",
     "十 月 九 号|shí yuè jiǔ hào"
    ],
    "e": [
     1,
     1
    ]
   },
   {
    "q": "||Sang năm người kể bao nhiêu tuổi?",
    "o": [
     "二十一 岁|èrshíyī suì",
     "二十 岁|èrshí suì",
     "十二 岁|shí'èr suì"
    ],
    "e": [
     1,
     4
    ]
   }
  ]
 },
 "7": {
  "texts": [
   {
    "t": "Ở quán ăn",
    "hz": "吃什么",
    "lines": [
     "A|你们 好！ 请坐。 你们 吃 什么？|nǐmen hǎo! qǐngzuò. nǐmen chī shénme?|Chào các bạn! Mời ngồi. Các bạn ăn gì?",
     "B|有 面条儿 吗？|yǒu miàntiáor ma?|Có mì không ạ?",
     "A|没有 面条儿， 有 包子 和 米饭。|méiyǒu miàntiáor, yǒu bāozi hé mǐfàn.|Không có mì, có bánh bao và cơm.",
     "B|包子 好吃 吗？|bāozi hǎochī ma?|Bánh bao có ngon không?",
     "A|很 好吃。|hěn hǎochī.|Rất ngon.",
     "B|好， 四 个 包子。|hǎo, sì ge bāozi.|Được, cho bốn cái bánh bao.",
     "A|你们 喝 什么？|nǐmen hē shénme?|Các bạn uống gì?",
     "B|一 杯 茶 和 一 杯 水， 谢谢。|yì bēi chá hé yì bēi shuǐ, xièxie.|Một cốc trà và một cốc nước, cảm ơn."
    ]
   },
   {
    "t": "Ba bữa ăn",
    "hz": "早饭、午饭、晚饭",
    "lines": [
     "|早上 七 点， 我 吃 早饭。|zǎoshang qī diǎn, wǒ chī zǎofàn.|Bảy giờ sáng tôi ăn sáng.",
     "|我 吃 一 个 鸡蛋 和 两 个 面包， 喝 一 杯 牛奶。|wǒ chī yí ge jīdàn hé liǎng ge miànbāo, hē yì bēi niúnǎi.|Tôi ăn một quả trứng và hai cái bánh mì, uống một cốc sữa.",
     "|中午 我 和 同学 吃 午饭， 我们 吃 米饭、 菜 和 肉。|zhōngwǔ wǒ hé tóngxué chī wǔfàn, wǒmen chī mǐfàn, cài hé ròu.|Buổi trưa tôi và bạn học ăn trưa, chúng tôi ăn cơm, rau và thịt.",
     "|晚上 妈妈 的 菜 太 好吃 了！|wǎnshang māma de cài tài hǎochī le!|Buổi tối món ăn của mẹ ngon quá!",
     "|最后 我们 吃 水果。|zuìhòu wǒmen chī shuǐguǒ.|Cuối cùng chúng tôi ăn hoa quả."
    ]
   }
  ],
  "qs": [
   {
    "q": "||Trong bài 1, khách gọi món gì?",
    "o": [
     "包子|bāozi",
     "面条儿|miàntiáor",
     "米饭|mǐfàn"
    ],
    "e": [
     0,
     5
    ]
   },
   {
    "q": "他 早上 喝 什么？|tā zǎoshang hē shénme?|Buổi sáng cậu ấy uống gì?",
    "o": [
     "牛奶|niúnǎi",
     "茶|chá",
     "水|shuǐ"
    ],
    "e": [
     1,
     1
    ]
   },
   {
    "q": "中午 他 和 谁 吃饭？|zhōngwǔ tā hé shéi chīfàn?|Buổi trưa cậu ấy ăn cơm với ai?",
    "o": [
     "同学|tóngxué",
     "妈妈|māma",
     "老师|lǎoshī"
    ],
    "e": [
     1,
     2
    ]
   }
  ]
 },
 "8": {
  "texts": [
   {
    "t": "Ngày mai thi",
    "hz": "明天有考试",
    "lines": [
     "A|你 是 大学生 吗？|nǐ shì dàxuéshēng ma?|Bạn là sinh viên à?",
     "B|是， 我 是 大学生。|shì, wǒ shì dàxuéshēng.|Vâng, mình là sinh viên.",
     "A|你 今天 有 课 吗？|nǐ jīntiān yǒu kè ma?|Hôm nay bạn có tiết không?",
     "B|上午 有 课， 下午 没有。|shàngwǔ yǒu kè, xiàwǔ méiyǒu.|Buổi sáng có tiết, buổi chiều không.",
     "A|明天 有 考试 吗？|míngtiān yǒu kǎoshì ma?|Ngày mai có bài thi không?",
     "B|有， 明天 上午 九 点 考试。|yǒu, míngtiān shàngwǔ jiǔ diǎn kǎoshì.|Có, chín giờ sáng mai thi.",
     "A|你 有 课本 吗？|nǐ yǒu kèběn ma?|Bạn có sách giáo khoa không?",
     "B|有， 这 是 我 的 课本。|yǒu, zhè shì wǒ de kèběn.|Có, đây là sách giáo khoa của mình."
    ]
   },
   {
    "t": "Em trai đi học",
    "hz": "弟弟上学",
    "lines": [
     "|我 弟弟 是 小学生。|wǒ dìdi shì xiǎoxuéshēng.|Em trai tôi là học sinh tiểu học.",
     "|他 早上 七 点 半 上学， 下午 四 点 放学。|tā zǎoshang qī diǎn bàn shàngxué, xiàwǔ sì diǎn fàngxué.|Bảy rưỡi sáng em đi học, bốn giờ chiều tan học.",
     "|他们 班 有 三十 个 学生。|tāmen bān yǒu sānshí ge xuésheng.|Lớp em có ba mươi học sinh.",
     "|他 有 一 个 书包、 五 本 书 和 三 个 本子。|tā yǒu yí ge shūbāo, wǔ běn shū hé sān ge běnzi.|Em có một cái cặp, năm quyển sách và ba quyển vở.",
     "|他 学习 很 好。|tā xuéxí hěn hǎo.|Em học rất giỏi."
    ]
   }
  ],
  "qs": [
   {
    "q": "明天 几 点 考试？|míngtiān jǐ diǎn kǎoshì?|Ngày mai mấy giờ thi?",
    "o": [
     "九 点|jiǔ diǎn",
     "八 点|bā diǎn",
     "四 点|sì diǎn"
    ],
    "e": [
     0,
     5
    ]
   },
   {
    "q": "弟弟 下午 几 点 放学？|dìdi xiàwǔ jǐ diǎn fàngxué?|Em trai tan học lúc mấy giờ chiều?",
    "o": [
     "四 点|sì diǎn",
     "七 点 半|qī diǎn bàn",
     "九 点|jiǔ diǎn"
    ],
    "e": [
     1,
     1
    ]
   },
   {
    "q": "他们 班 有 多少 学生？|tāmen bān yǒu duōshao xuésheng?|Lớp em có bao nhiêu học sinh?",
    "o": [
     "三十 个|sānshí ge",
     "五 个|wǔ ge",
     "三 个|sān ge"
    ],
    "e": [
     1,
     2
    ]
   }
  ]
 },
 "9": {
  "texts": [
   {
    "t": "Chữ này đọc thế nào",
    "hz": "这个字怎么读",
    "lines": [
     "A|你 在 学 什么？|nǐ zài xué shénme?|Bạn đang học gì?",
     "B|我 在 学 汉语。|wǒ zài xué Hànyǔ.|Mình đang học tiếng Hán.",
     "A|这 个 字 怎么 读？|zhè ge zì zěnme dú?|Chữ này đọc thế nào?",
     "B|对不起， 我 忘 了。|duìbuqǐ, wǒ wàng le.|Xin lỗi, mình quên rồi.",
     "A|你 记得 怎么 写 吗？|nǐ jìde zěnme xiě ma?|Bạn nhớ cách viết không?",
     "B|也 不 记得。|yě bú jìde.|Cũng không nhớ.",
     "A|没关系， 问 老师 吧。|méiguānxi, wèn lǎoshī ba.|Không sao, hỏi cô giáo đi.",
     "B|好！|hǎo!|Được!"
    ]
   },
   {
    "t": "Giờ học của chúng tôi",
    "hz": "我们上课",
    "lines": [
     "|我们 班 的 学生 都 学 中文。|wǒmen bān de xuésheng dōu xué Zhōngwén.|Học sinh lớp tôi đều học tiếng Trung.",
     "|上课 的 时候， 老师 问， 我们 回答。|shàngkè de shíhou, lǎoshī wèn, wǒmen huídá.|Trong giờ học, cô giáo hỏi, chúng tôi trả lời.",
     "|下课 的 时候， 我 读 课文， 写 汉字。|xiàkè de shíhou, wǒ dú kèwén, xiě hànzì.|Lúc tan lớp, tôi đọc bài khóa, viết chữ Hán.",
     "|我 学习 很 认真， 不 明白 的 都 问 老师。|wǒ xuéxí hěn rènzhēn, bù míngbai de dōu wèn lǎoshī.|Tôi học rất chăm, chỗ nào không hiểu đều hỏi cô giáo."
    ]
   }
  ],
  "qs": [
   {
    "q": "||Trong bài 1, họ sẽ hỏi ai?",
    "o": [
     "老师|lǎoshī",
     "同学|tóngxué",
     "妈妈|māma"
    ],
    "e": [
     0,
     6
    ]
   },
   {
    "q": "上课 的 时候 谁 回答？|shàngkè de shíhou shéi huídá?|Trong giờ học ai trả lời?",
    "o": [
     "学生|xuésheng",
     "老师|lǎoshī",
     "医生|yīshēng"
    ],
    "e": [
     1,
     1
    ]
   },
   {
    "q": "下课 的 时候 他 写 什么？|xiàkè de shíhou tā xiě shénme?|Lúc tan lớp cậu ấy viết gì?",
    "o": [
     "汉字|hànzì",
     "本子|běnzi",
     "课文|kèwén"
    ],
    "e": [
     1,
     2
    ]
   }
  ]
 },
 "10": {
  "texts": [
   {
    "t": "Bạn sống ở đâu",
    "hz": "你住在哪儿",
    "lines": [
     "A|你 住 在 哪儿？|nǐ zhù zài nǎr?|Bạn sống ở đâu?",
     "B|我 住 在 学校。 你 呢？|wǒ zhù zài xuéxiào. nǐ ne?|Mình ở trong trường. Còn bạn?",
     "A|我 住 在 家里。|wǒ zhù zài jiālǐ.|Mình ở nhà.",
     "B|你 家 有 几 个 房间？|nǐ jiā yǒu jǐ ge fángjiān?|Nhà bạn có mấy phòng?",
     "A|有 三 个 房间 和 一 个 洗手间。|yǒu sān ge fángjiān hé yí ge xǐshǒujiān.|Có ba phòng và một nhà vệ sinh.",
     "B|你 的 房间 有 电脑 吗？|nǐ de fángjiān yǒu diànnǎo ma?|Phòng bạn có máy tính không?",
     "A|有 电脑， 没有 电视。|yǒu diànnǎo, méiyǒu diànshì.|Có máy tính, không có ti vi."
    ]
   },
   {
    "t": "Phòng của tôi",
    "hz": "我的房间",
    "lines": [
     "|我 家 在 三 楼， 有 两 个 房间。|wǒ jiā zài sān lóu, yǒu liǎng ge fángjiān.|Nhà tôi ở tầng ba, có hai phòng.",
     "|我 的 房间 有 床、 桌子 和 电脑。|wǒ de fángjiān yǒu chuáng, zhuōzi hé diànnǎo.|Phòng tôi có giường, bàn và máy tính.",
     "|星期天 我 在家 洗 衣服。|xīngqītiān wǒ zàijiā xǐ yīfu.|Chủ nhật tôi giặt quần áo ở nhà.",
     "|晚上 我 打电话 和 奶奶 说话。|wǎnshang wǒ dǎ diànhuà hé nǎinai shuōhuà.|Buổi tối tôi gọi điện nói chuyện với bà."
    ]
   }
  ],
  "qs": [
   {
    "q": "||Trong bài 1, nhà A có mấy phòng?",
    "o": [
     "三 个|sān ge",
     "两 个|liǎng ge",
     "一 个|yí ge"
    ],
    "e": [
     0,
     4
    ]
   },
   {
    "q": "他 家 在 几 楼？|tā jiā zài jǐ lóu?|Trong bài 2, nhà cậu ấy ở tầng mấy?",
    "o": [
     "三 楼|sān lóu",
     "二 楼|èr lóu",
     "一 楼|yī lóu"
    ],
    "e": [
     1,
     0
    ]
   },
   {
    "q": "星期天 他 洗 什么？|xīngqītiān tā xǐ shénme?|Chủ nhật cậu ấy giặt gì?",
    "o": [
     "衣服|yīfu",
     "水果|shuǐguǒ",
     "杯子|bēizi"
    ],
    "e": [
     1,
     2
    ]
   }
  ]
 },
 "11": {
  "texts": [
   {
    "t": "Nhà vệ sinh ở đâu",
    "hz": "洗手间在哪儿",
    "lines": [
     "A|请问， 洗手间 在 哪儿？|qǐngwèn, xǐshǒujiān zài nǎr?|Xin hỏi nhà vệ sinh ở đâu?",
     "B|在 楼上， 二 楼。|zài lóushàng, èr lóu.|Ở trên lầu, tầng hai.",
     "A|在 二 楼 的 左边 吗？|zài èr lóu de zuǒbian ma?|Ở bên trái tầng hai à?",
     "B|不， 在 右边。|bù, zài yòubian.|Không, ở bên phải.",
     "A|谢谢！ 我 的 书包 呢？|xièxie! wǒ de shūbāo ne?|Cảm ơn! Cặp sách của mình đâu?",
     "B|在 桌子 下边。|zài zhuōzi xiàbian.|Ở dưới bàn."
    ]
   },
   {
    "t": "Trường của chúng tôi",
    "hz": "我们的学校",
    "lines": [
     "|这 是 我们 的 学校。|zhè shì wǒmen de xuéxiào.|Đây là trường của chúng tôi.",
     "|前边 是 教学楼， 后边 是 我 住 的 楼。|qiánbian shì jiàoxuélóu, hòubian shì wǒ zhù de lóu.|Phía trước là tòa nhà dạy học, phía sau là tòa nhà tôi ở.",
     "|教学楼 里 有 很 多 学生。|jiàoxuélóu li yǒu hěn duō xuésheng.|Trong tòa nhà dạy học có rất nhiều học sinh.",
     "|我们 班 在 三 楼， 旁边 是 洗手间。|wǒmen bān zài sān lóu, pángbiān shì xǐshǒujiān.|Lớp tôi ở tầng ba, bên cạnh là nhà vệ sinh.",
     "|我 的 桌子 上 有 书 和 本子。|wǒ de zhuōzi shang yǒu shū hé běnzi.|Trên bàn tôi có sách và vở."
    ]
   }
  ],
  "qs": [
   {
    "q": "||Trong bài 1, nhà vệ sinh ở đâu?",
    "o": [
     "二 楼 的 右边|èr lóu de yòubian",
     "二 楼 的 左边|èr lóu de zuǒbian",
     "一 楼|yī lóu"
    ],
    "e": [
     0,
     3
    ]
   },
   {
    "q": "教学楼 在 哪儿？|jiàoxuélóu zài nǎr?|Tòa nhà dạy học ở đâu?",
    "o": [
     "前边|qiánbian",
     "后边|hòubian",
     "中间|zhōngjiān"
    ],
    "e": [
     1,
     1
    ]
   },
   {
    "q": "他 的 桌子 上 有 什么？|tā de zhuōzi shang yǒu shénme?|Trên bàn cậu ấy có gì?",
    "o": [
     "书 和 本子|shū hé běnzi",
     "手机|shǒujī",
     "电脑|diànnǎo"
    ],
    "e": [
     1,
     4
    ]
   }
  ]
 },
 "12": {
  "texts": [
   {
    "t": "Bạn đi đâu",
    "hz": "你去哪儿",
    "lines": [
     "A|你 去 哪儿？|nǐ qù nǎr?|Bạn đi đâu đấy?",
     "B|我 去 学校。 你 呢？|wǒ qù xuéxiào. nǐ ne?|Mình đến trường. Còn bạn?",
     "A|我 回家。|wǒ huíjiā.|Mình về nhà.",
     "B|你 怎么 回家？|nǐ zěnme huíjiā?|Bạn về nhà bằng cách nào?",
     "A|我 走路 回家。|wǒ zǒulù huíjiā.|Mình đi bộ về.",
     "B|你 几 点 回来？|nǐ jǐ diǎn huílai?|Mấy giờ bạn quay lại?",
     "A|下午 两 点 回来。|xiàwǔ liǎng diǎn huílai.|Hai giờ chiều quay lại.",
     "B|好， 再见！|hǎo, zàijiàn!|Được, tạm biệt!"
    ]
   },
   {
    "t": "Đi học về",
    "hz": "放学回家",
    "lines": [
     "|早上 七 点 我 出去， 走路 去 学校。|zǎoshang qī diǎn wǒ chūqu, zǒulù qù xuéxiào.|Bảy giờ sáng tôi ra khỏi nhà, đi bộ đến trường.",
     "|老师 进来 了， 我们 都 站 起来。|lǎoshī jìnlai le, wǒmen dōu zhàn qǐlai.|Cô giáo vào, chúng tôi đều đứng dậy.",
     "|老师 说： 请 坐下。|lǎoshī shuō: qǐng zuòxia.|Cô nói: Mời ngồi xuống.",
     "|下午 四 点 我 回到 家里。|xiàwǔ sì diǎn wǒ huídào jiālǐ.|Bốn giờ chiều tôi về đến nhà.",
     "|弟弟 跑 出来， 说： 哥哥， 你 回来 了！|dìdi pǎo chūlai, shuō: gēge, nǐ huílai le!|Em trai chạy ra nói: Anh về rồi!"
    ]
   }
  ],
  "qs": [
   {
    "q": "||A về nhà bằng cách nào?",
    "o": [
     "走路|zǒulù",
     "跑|pǎo",
     "不 回家|bù huíjiā"
    ],
    "e": [
     0,
     4
    ]
   },
   {
    "q": "早上 他 几 点 出去？|zǎoshang tā jǐ diǎn chūqu?|Buổi sáng cậu ấy ra khỏi nhà lúc mấy giờ?",
    "o": [
     "七 点|qī diǎn",
     "两 点|liǎng diǎn",
     "四 点|sì diǎn"
    ],
    "e": [
     1,
     0
    ]
   },
   {
    "q": "谁 跑 出来？|shéi pǎo chūlai?|Ai chạy ra?",
    "o": [
     "弟弟|dìdi",
     "老师|lǎoshī",
     "同学|tóngxué"
    ],
    "e": [
     1,
     4
    ]
   }
  ]
 },
 "13": {
  "texts": [
   {
    "t": "Đi Bắc Kinh",
    "hz": "去北京",
    "lines": [
     "A|你 去 哪儿？|nǐ qù nǎr?|Bạn đi đâu?",
     "B|我 去 北京。|wǒ qù Běijīng.|Mình đi Bắc Kinh.",
     "A|你 怎么 去？ 坐 火车 吗？|nǐ zěnme qù? zuò huǒchē ma?|Bạn đi bằng gì? Đi tàu hỏa à?",
     "B|不， 我 坐 飞机。|bù, wǒ zuò fēijī.|Không, mình đi máy bay.",
     "A|机场 远 吗？|jīchǎng yuǎn ma?|Sân bay có xa không?",
     "B|很 远， 我 打车 去 机场。|hěn yuǎn, wǒ dǎchē qù jīchǎng.|Rất xa, mình bắt taxi ra sân bay.",
     "A|你 有 机票 吗？|nǐ yǒu jīpiào ma?|Bạn có vé máy bay chưa?",
     "B|有， 在 手机 里。|yǒu, zài shǒujī li.|Có rồi, ở trong điện thoại."
    ]
   },
   {
    "t": "Trên đường đi học",
    "hz": "路上",
    "lines": [
     "|我 家 在 学校 东边， 很 远。|wǒ jiā zài xuéxiào dōngbian, hěn yuǎn.|Nhà tôi ở phía đông trường, rất xa.",
     "|早上 爸爸 开车， 我 和 妹妹 上车。|zǎoshang bàba kāichē, wǒ hé mèimei shàngchē.|Buổi sáng bố lái xe, tôi và em gái lên xe.",
     "|路上 车 很 多， 人 也 很 多。|lùshang chē hěn duō, rén yě hěn duō.|Trên đường nhiều xe, người cũng đông.",
     "|妹妹 在 路口 下车， 我 在 车站 下车。|mèimei zài lùkǒu xiàchē, wǒ zài chēzhàn xiàchē.|Em gái xuống ở ngã tư, tôi xuống ở bến xe.",
     "|下午 我们 坐 车 回家。|xiàwǔ wǒmen zuò chē huíjiā.|Buổi chiều chúng tôi đi xe về nhà."
    ]
   }
  ],
  "qs": [
   {
    "q": "他 怎么 去 北京？|tā zěnme qù Běijīng?|Cậu ấy đi Bắc Kinh bằng gì?",
    "o": [
     "坐 飞机|zuò fēijī",
     "坐 火车|zuò huǒchē",
     "开车|kāichē"
    ],
    "e": [
     0,
     3
    ]
   },
   {
    "q": "妹妹 在 哪儿 下车？|mèimei zài nǎr xiàchē?|Em gái xuống xe ở đâu?",
    "o": [
     "路口|lùkǒu",
     "车站|chēzhàn",
     "机场|jīchǎng"
    ],
    "e": [
     1,
     3
    ]
   },
   {
    "q": "早上 谁 开车？|zǎoshang shéi kāichē?|Buổi sáng ai lái xe?",
    "o": [
     "爸爸|bàba",
     "妈妈|māma",
     "老师|lǎoshī"
    ],
    "e": [
     1,
     1
    ]
   }
  ]
 },
 "14": {
  "texts": [
   {
    "t": "Mua hoa quả",
    "hz": "买水果",
    "lines": [
     "A|您 好！ 您 买 什么？|nín hǎo! nín mǎi shénme?|Chào bác! Bác mua gì ạ?",
     "B|我 买 水果。 这 个 多少 钱？|wǒ mǎi shuǐguǒ. zhè ge duōshao qián?|Tôi mua hoa quả. Quả này bao nhiêu tiền?",
     "A|五 块 三 毛。|wǔ kuài sān máo.|Năm tệ ba hào.",
     "B|太 贵 了！ 那 个 呢？|tài guì le! nà ge ne?|Đắt quá! Còn quả kia?",
     "A|那 个 四 块。|nà ge sì kuài.|Quả kia bốn tệ.",
     "B|好， 我 买 三 个。|hǎo, wǒ mǎi sān ge.|Được, tôi mua ba quả.",
     "A|十二 块。|shí'èr kuài.|Mười hai tệ ạ.",
     "B|给 你 钱。 再见！|gěi nǐ qián. zàijiàn!|Gửi tiền. Tạm biệt!"
    ]
   },
   {
    "t": "Quà cho mẹ",
    "hz": "送妈妈花",
    "lines": [
     "|今天 下午 我 去 了 商场 和 书店。|jīntiān xiàwǔ wǒ qù le shāngchǎng hé shūdiàn.|Chiều nay tôi đi trung tâm thương mại và hiệu sách.",
     "|我 在 商场 买 了 一 个 杯子， 花 了 二十 块。|wǒ zài shāngchǎng mǎi le yí ge bēizi, huā le èrshí kuài.|Tôi mua một cái cốc ở trung tâm thương mại, hết hai mươi tệ.",
     "|我 在 书店 找到 了 一 本 好 书， 三十五 块。|wǒ zài shūdiàn zhǎodào le yì běn hǎo shū, sānshíwǔ kuài.|Tôi tìm được một quyển sách hay ở hiệu sách, ba mươi lăm tệ.",
     "|明天 是 妈妈 的 生日， 我 给 妈妈 买 了 花。|míngtiān shì māma de shēngrì, wǒ gěi māma mǎi le huā.|Ngày mai là sinh nhật mẹ, tôi đã mua hoa cho mẹ."
    ]
   }
  ],
  "qs": [
   {
    "q": "||Trong bài 1, khách mua loại giá bao nhiêu một quả?",
    "o": [
     "四 块|sì kuài",
     "五 块 三 毛|wǔ kuài sān máo",
     "十二 块|shí'èr kuài"
    ],
    "e": [
     0,
     4
    ]
   },
   {
    "q": "他 在 哪儿 找到 了 好 书？|tā zài nǎr zhǎodào le hǎo shū?|Cậu ấy tìm được sách hay ở đâu?",
    "o": [
     "书店|shūdiàn",
     "商场|shāngchǎng",
     "图书馆|túshūguǎn"
    ],
    "e": [
     1,
     2
    ]
   },
   {
    "q": "他 给 妈妈 买 了 什么？|tā gěi māma mǎi le shénme?|Cậu ấy mua gì cho mẹ?",
    "o": [
     "花|huā",
     "书|shū",
     "杯子|bēizi"
    ],
    "e": [
     1,
     3
    ]
   }
  ]
 },
 "15": {
  "texts": [
   {
    "t": "Sở thích",
    "hz": "你的爱好",
    "lines": [
     "A|你 的 爱好 是 什么？|nǐ de àihào shì shénme?|Sở thích của bạn là gì?",
     "B|我 喜欢 打球。 你 呢？|wǒ xǐhuan dǎqiú. nǐ ne?|Mình thích chơi bóng. Còn bạn?",
     "A|我 喜欢 唱歌。|wǒ xǐhuan chànggē.|Mình thích hát.",
     "B|你 也 喜欢 电影 吗？|nǐ yě xǐhuan diànyǐng ma?|Bạn cũng thích phim chứ?",
     "A|喜欢， 中国 电影 很 好看。|xǐhuan, Zhōngguó diànyǐng hěn hǎokàn.|Thích, phim Trung Quốc rất hay.",
     "B|今天 休息， 我们 去 电影院 吧。|jīntiān xiūxi, wǒmen qù diànyǐngyuàn ba.|Hôm nay nghỉ, chúng ta đi rạp chiếu phim đi.",
     "A|太 好 了！ 几 点 去？|tài hǎo le! jǐ diǎn qù?|Hay quá! Mấy giờ đi?",
     "B|下午 三 点。|xiàwǔ sān diǎn.|Ba giờ chiều."
    ]
   },
   {
    "t": "Ngày nghỉ",
    "hz": "放假了",
    "lines": [
     "|放假 了， 我 在家 休息。|fàngjià le, wǒ zàijiā xiūxi.|Được nghỉ rồi, tôi nghỉ ngơi ở nhà.",
     "|早上 我 九 点 起来， 吃 早饭。|zǎoshang wǒ jiǔ diǎn qǐlai, chī zǎofàn.|Chín giờ sáng tôi dậy, ăn sáng.",
     "|上午 我 上网， 下午 和 朋友 去 打球。|shàngwǔ wǒ shàngwǎng, xiàwǔ hé péngyou qù dǎqiú.|Buổi sáng tôi lên mạng, buổi chiều đi chơi bóng với bạn.",
     "|晚上 弟弟 唱歌， 他 唱 的 歌 很 好玩儿， 我们 都 笑 了。|wǎnshang dìdi chànggē, tā chàng de gē hěn hǎowánr, wǒmen dōu xiào le.|Buổi tối em trai hát, bài em hát rất vui, chúng tôi đều cười.",
     "|十一 点 我 睡觉。|shíyī diǎn wǒ shuìjiào.|Mười một giờ tôi đi ngủ."
    ]
   }
  ],
  "qs": [
   {
    "q": "||Trong bài 1, chiều nay họ đi đâu?",
    "o": [
     "电影院|diànyǐngyuàn",
     "图书馆|túshūguǎn",
     "商场|shāngchǎng"
    ],
    "e": [
     0,
     5
    ]
   },
   {
    "q": "放假 的 时候， 他 早上 几 点 起来？|fàngjià de shíhou, tā zǎoshang jǐ diǎn qǐlai?|Ngày nghỉ, cậu ấy dậy lúc mấy giờ sáng?",
    "o": [
     "九 点|jiǔ diǎn",
     "三 点|sān diǎn",
     "十一 点|shíyī diǎn"
    ],
    "e": [
     1,
     1
    ]
   },
   {
    "q": "晚上 谁 唱歌？|wǎnshang shéi chànggē?|Buổi tối ai hát?",
    "o": [
     "弟弟|dìdi",
     "妹妹|mèimei",
     "朋友|péngyou"
    ],
    "e": [
     1,
     3
    ]
   }
  ]
 },
 "16": {
  "texts": [
   {
    "t": "Một ngày làm việc",
    "hz": "你几点上班",
    "lines": [
     "A|你 早上 几 点 起床？|nǐ zǎoshang jǐ diǎn qǐchuáng?|Buổi sáng bạn dậy lúc mấy giờ?",
     "B|六 点 半 起床。|liù diǎn bàn qǐchuáng.|Sáu rưỡi dậy.",
     "A|几 点 上班？|jǐ diǎn shàngbān?|Mấy giờ đi làm?",
     "B|八 点 上班， 下午 五 点 下班。|bā diǎn shàngbān, xiàwǔ wǔ diǎn xiàbān.|Tám giờ đi làm, năm giờ chiều tan làm.",
     "A|你 在 哪儿 工作？|nǐ zài nǎr gōngzuò?|Bạn làm việc ở đâu?",
     "B|我 在 医院 工作。 你 今天 干什么？|wǒ zài yīyuàn gōngzuò. nǐ jīntiān gànshénme?|Mình làm ở bệnh viện. Hôm nay bạn làm gì?",
     "A|我 请假 了， 在家 休息。|wǒ qǐngjià le, zàijiā xiūxi.|Mình xin nghỉ, nghỉ ngơi ở nhà."
    ]
   },
   {
    "t": "Giúp mẹ",
    "hz": "帮妈妈",
    "lines": [
     "|今天 妈妈 工作 到 晚上 七 点 半。|jīntiān māma gōngzuò dào wǎnshang qī diǎn bàn.|Hôm nay mẹ làm việc đến bảy rưỡi tối.",
     "|我 放学 回家， 帮 妈妈 做 饭。|wǒ fàngxué huíjiā, bāng māma zuò fàn.|Tôi tan học về nhà, giúp mẹ nấu cơm.",
     "|弟弟 也 来 帮忙， 他 洗 水果。|dìdi yě lái bāngmáng, tā xǐ shuǐguǒ.|Em trai cũng đến giúp, em rửa hoa quả.",
     "|饭 做 好 了， 我们 等 妈妈。|fàn zuò hǎo le, wǒmen děng māma.|Cơm nấu xong, chúng tôi đợi mẹ.",
     "|八 点 妈妈 回来 了， 她 说： 太 好 了， 谢谢 你们！|bā diǎn māma huílai le, tā shuō: tài hǎo le, xièxie nǐmen!|Tám giờ mẹ về, mẹ nói: Tuyệt quá, cảm ơn các con!"
    ]
   }
  ],
  "qs": [
   {
    "q": "||Trong bài 1, B làm việc ở đâu?",
    "o": [
     "医院|yīyuàn",
     "学校|xuéxiào",
     "商店|shāngdiàn"
    ],
    "e": [
     0,
     5
    ]
   },
   {
    "q": "弟弟 做 什么？|dìdi zuò shénme?|Em trai làm gì?",
    "o": [
     "洗 水果|xǐ shuǐguǒ",
     "洗 衣服|xǐ yīfu",
     "做 饭|zuò fàn"
    ],
    "e": [
     1,
     2
    ]
   },
   {
    "q": "妈妈 几 点 回来？|māma jǐ diǎn huílai?|Mẹ về lúc mấy giờ?",
    "o": [
     "八 点|bā diǎn",
     "七 点 半|qī diǎn bàn",
     "五 点|wǔ diǎn"
    ],
    "e": [
     1,
     4
    ]
   }
  ]
 },
 "17": {
  "texts": [
   {
    "t": "Bạn có thể dạy mình không",
    "hz": "你能教我吗",
    "lines": [
     "A|你 会 说 汉语 吗？|nǐ huì shuō Hànyǔ ma?|Bạn biết nói tiếng Hán không?",
     "B|会 说， 不 会 写 汉字。|huì shuō, bú huì xiě hànzì.|Biết nói, không biết viết chữ Hán.",
     "A|你 想 学 吗？|nǐ xiǎng xué ma?|Bạn muốn học không?",
     "B|想！ 你 能 教 我 吗？|xiǎng! nǐ néng jiāo wǒ ma?|Muốn! Bạn dạy mình được không?",
     "A|能。|néng.|Được.",
     "B|我们 什么 时候 见面？|wǒmen shénme shíhou jiànmiàn?|Khi nào chúng ta gặp nhau?",
     "A|明天 下午 两 点， 在 图书馆。|míngtiān xiàwǔ liǎng diǎn, zài túshūguǎn.|Hai giờ chiều mai, ở thư viện.",
     "B|好， 我 知道 了。|hǎo, wǒ zhīdào le.|Được, mình biết rồi."
    ]
   },
   {
    "t": "Gặp lại bạn cũ",
    "hz": "我认识她",
    "lines": [
     "|昨天 我 在 书店 看见 了 一 个 女生。|zuótiān wǒ zài shūdiàn kànjiàn le yí ge nǚshēng.|Hôm qua tôi nhìn thấy một bạn nữ ở hiệu sách.",
     "|我 觉得 我 认识 她， 不 记得 她 的 名字。|wǒ juéde wǒ rènshi tā, bú jìde tā de míngzi.|Tôi thấy mình quen bạn ấy, nhưng không nhớ tên.",
     "|她 也 看到 我 了， 她 说： 你 是 我 的 小学 同学！|tā yě kàndào wǒ le, tā shuō: nǐ shì wǒ de xiǎoxué tóngxué!|Bạn ấy cũng thấy tôi, bạn nói: Cậu là bạn học tiểu học của tớ!",
     "|我们 说 了 很 多 话。|wǒmen shuō le hěn duō huà.|Chúng tôi nói rất nhiều chuyện.",
     "|她 现在 是 医生， 在 医院 工作。|tā xiànzài shì yīshēng, zài yīyuàn gōngzuò.|Bây giờ bạn ấy là bác sĩ, làm việc ở bệnh viện."
    ]
   }
  ],
  "qs": [
   {
    "q": "他们 在 哪儿 见面？|tāmen zài nǎr jiànmiàn?|Trong bài 1, họ gặp nhau ở đâu?",
    "o": [
     "图书馆|túshūguǎn",
     "学校|xuéxiào",
     "书店|shūdiàn"
    ],
    "e": [
     0,
     6
    ]
   },
   {
    "q": "他 在 哪儿 看见 了 那 个 女生？|tā zài nǎr kànjiàn le nà ge nǚshēng?|Cậu ấy nhìn thấy bạn nữ ở đâu?",
    "o": [
     "书店|shūdiàn",
     "医院|yīyuàn",
     "小学|xiǎoxué"
    ],
    "e": [
     1,
     0
    ]
   },
   {
    "q": "那 个 女生 做 什么 工作？|nà ge nǚshēng zuò shénme gōngzuò?|Bạn nữ làm nghề gì?",
    "o": [
     "医生|yīshēng",
     "老师|lǎoshī",
     "工人|gōngrén"
    ],
    "e": [
     1,
     4
    ]
   }
  ]
 },
 "18": {
  "texts": [
   {
    "t": "Nhà mới",
    "hz": "新房子",
    "lines": [
     "A|你 的 新 房子 大 吗？|nǐ de xīn fángzi dà ma?|Nhà mới của bạn có to không?",
     "B|不 大， 很 干净。|bú dà, hěn gānjìng.|Không to, rất sạch.",
     "A|贵 吗？|guì ma?|Có đắt không?",
     "B|不 太 贵。|bú tài guì.|Không đắt lắm.",
     "A|你 喜欢 吗？|nǐ xǐhuan ma?|Bạn thích không?",
     "B|很 喜欢， 房间 里 不 冷 也 不 热。|hěn xǐhuan, fángjiān li bù lěng yě bú rè.|Rất thích, trong phòng không lạnh cũng không nóng.",
     "A|真 好！ 你 现在 忙 吗？|zhēn hǎo! nǐ xiànzài máng ma?|Tốt thật! Bây giờ bạn bận không?",
     "B|不 忙， 你 来 我 家 玩儿 吧。|bù máng, nǐ lái wǒ jiā wánr ba.|Không bận, bạn đến nhà mình chơi đi."
    ]
   },
   {
    "t": "Hai người bạn",
    "hz": "两个朋友",
    "lines": [
     "|我 有 两 个 好 朋友， 一 个 很 高， 一 个 不 高。|wǒ yǒu liǎng ge hǎo péngyou, yí ge hěn gāo, yí ge bù gāo.|Tôi có hai người bạn thân, một người rất cao, một người không cao.",
     "|高 的 朋友 是 学生， 他 觉得 汉语 不 难。|gāo de péngyou shì xuésheng, tā juéde Hànyǔ bù nán.|Người bạn cao là sinh viên, cậu ấy thấy tiếng Hán không khó.",
     "|不 高 的 朋友 工作 很 忙， 也 很 累。|bù gāo de péngyou gōngzuò hěn máng, yě hěn lèi.|Người bạn không cao công việc rất bận, cũng rất mệt.",
     "|他们 的 爱好 一样， 都 喜欢 打球。|tāmen de àihào yíyàng, dōu xǐhuan dǎqiú.|Sở thích của họ giống nhau, đều thích chơi bóng."
    ]
   }
  ],
  "qs": [
   {
    "q": "新 房子 大 吗？|xīn fángzi dà ma?|Nhà mới có to không?",
    "o": [
     "不 大|bú dà",
     "很 大|hěn dà",
     "太 大 了|tài dà le"
    ],
    "e": [
     0,
     1
    ]
   },
   {
    "q": "谁 觉得 汉语 不 难？|shéi juéde Hànyǔ bù nán?|Ai thấy tiếng Hán không khó?",
    "o": [
     "高 的 朋友|gāo de péngyou",
     "不 高 的 朋友|bù gāo de péngyou",
     "老师|lǎoshī"
    ],
    "e": [
     1,
     1
    ]
   },
   {
    "q": "他们 都 喜欢 什么？|tāmen dōu xǐhuan shénme?|Họ đều thích gì?",
    "o": [
     "打球|dǎqiú",
     "唱歌|chànggē",
     "上网|shàngwǎng"
    ],
    "e": [
     1,
     3
    ]
   }
  ]
 },
 "19": {
  "texts": [
   {
    "t": "Bị ốm",
    "hz": "我生病了",
    "lines": [
     "A|你 身体 好 吗？|nǐ shēntǐ hǎo ma?|Bạn có khỏe không?",
     "B|不 太 好， 我 生病 了。|bú tài hǎo, wǒ shēngbìng le.|Không khỏe lắm, mình ốm rồi.",
     "A|你 去 医院 了 吗？|nǐ qù yīyuàn le ma?|Bạn đi bệnh viện chưa?",
     "B|去 了， 医生 说 要 多 喝 水。|qù le, yīshēng shuō yào duō hē shuǐ.|Đi rồi, bác sĩ bảo phải uống nhiều nước.",
     "A|你 想 做 什么？|nǐ xiǎng zuò shénme?|Bạn muốn làm gì?",
     "B|我 想 在家 休息。|wǒ xiǎng zàijiā xiūxi.|Mình muốn nghỉ ở nhà.",
     "A|好， 我 帮 你 请假。|hǎo, wǒ bāng nǐ qǐngjià.|Được, mình xin nghỉ giúp bạn.",
     "B|谢谢 你！|xièxie nǐ!|Cảm ơn bạn!"
    ]
   },
   {
    "t": "Ngày mưa",
    "hz": "下雨天",
    "lines": [
     "|今天 天气 不 好， 风 很 大， 下午 下雨 了。|jīntiān tiānqì bù hǎo, fēng hěn dà, xiàwǔ xiàyǔ le.|Hôm nay thời tiết xấu, gió to, buổi chiều mưa.",
     "|弟弟 不 能 出去 打球， 他 生气 了。|dìdi bù néng chūqu dǎqiú, tā shēngqì le.|Em trai không ra ngoài chơi bóng được, em giận.",
     "|爸爸 说： 我们 在家 看 电影 吧！|bàba shuō: wǒmen zàijiā kàn diànyǐng ba!|Bố nói: Chúng ta xem phim ở nhà đi!",
     "|弟弟 笑 了， 他 很 高兴。|dìdi xiào le, tā hěn gāoxìng.|Em trai cười, em rất vui.",
     "|明天 天气 很 好， 我们 去 山 上 玩儿。|míngtiān tiānqì hěn hǎo, wǒmen qù shān shang wánr.|Ngày mai thời tiết đẹp, chúng tôi lên núi chơi."
    ]
   }
  ],
  "qs": [
   {
    "q": "医生 说 要 做 什么？|yīshēng shuō yào zuò shénme?|Bác sĩ bảo phải làm gì?",
    "o": [
     "多 喝 水|duō hē shuǐ",
     "多 吃饭|duō chīfàn",
     "多 走路|duō zǒulù"
    ],
    "e": [
     0,
     3
    ]
   },
   {
    "q": "||Vì sao em trai giận?",
    "o": [
     "不 能 出去 打球|bù néng chūqu dǎqiú",
     "不 能 看 电影|bù néng kàn diànyǐng",
     "生病 了|shēngbìng le"
    ],
    "e": [
     1,
     1
    ]
   },
   {
    "q": "明天 他们 去 哪儿 玩儿？|míngtiān tāmen qù nǎr wánr?|Ngày mai họ đi chơi ở đâu?",
    "o": [
     "山 上|shān shang",
     "电影院|diànyǐngyuàn",
     "商场|shāngchǎng"
    ],
    "e": [
     1,
     4
    ]
   }
  ]
 },
 "20": {
  "texts": [
   {
    "t": "Trà hay nước",
    "hz": "茶还是水",
    "lines": [
     "A|你 喝 茶 还是 喝 水？|nǐ hē chá háishi hē shuǐ?|Bạn uống trà hay uống nước?",
     "B|我 喝 一点儿 茶。|wǒ hē yìdiǎnr chá.|Mình uống chút trà.",
     "A|你 常常 来 这 个 饭店 吗？|nǐ chángcháng lái zhè ge fàndiàn ma?|Bạn hay đến quán này không?",
     "B|常常 来， 这 个 饭店 的 包子 最 好吃。|chángcháng lái, zhè ge fàndiàn de bāozi zuì hǎochī.|Hay đến, bánh bao quán này ngon nhất.",
     "A|你 正在 看 什么 书？|nǐ zhèngzài kàn shénme shū?|Bạn đang đọc sách gì?",
     "B|中文 书， 非常 好看。|Zhōngwén shū, fēicháng hǎokàn.|Sách tiếng Trung, rất hay.",
     "A|你 吃饭 了 吗？|nǐ chīfàn le ma?|Bạn ăn cơm chưa?",
     "B|还 没 吃， 我们 一起 吃 吧。|hái méi chī, wǒmen yìqǐ chī ba.|Chưa ăn, chúng ta cùng ăn đi."
    ]
   },
   {
    "t": "Học cùng nhau",
    "hz": "一起学习",
    "lines": [
     "|我们 班 有些 同学 常常 一起 学习。|wǒmen bān yǒuxiē tóngxué chángcháng yìqǐ xuéxí.|Một số bạn lớp tôi thường học cùng nhau.",
     "|有的 同学 喜欢 在 图书馆， 有的 喜欢 在家。|yǒude tóngxué xǐhuan zài túshūguǎn, yǒude xǐhuan zàijiā.|Có bạn thích ở thư viện, có bạn thích ở nhà.",
     "|我 最 喜欢 图书馆。|wǒ zuì xǐhuan túshūguǎn.|Tôi thích thư viện nhất.",
     "|昨天 我们 都 去 了， 图书馆 里 没有 人 说话。|zuótiān wǒmen dōu qù le, túshūguǎn li méiyǒu rén shuōhuà.|Hôm qua chúng tôi đều đi, trong thư viện không ai nói chuyện.",
     "|学习 了 两 个 小时， 我们 就 去 吃饭 了。|xuéxí le liǎng ge xiǎoshí, wǒmen jiù qù chīfàn le.|Học hai tiếng, chúng tôi liền đi ăn."
    ]
   }
  ],
  "qs": [
   {
    "q": "饭店 的 什么 最 好吃？|fàndiàn de shénme zuì hǎochī?|Món gì của quán ngon nhất?",
    "o": [
     "包子|bāozi",
     "面条儿|miàntiáor",
     "米饭|mǐfàn"
    ],
    "e": [
     0,
     3
    ]
   },
   {
    "q": "他 最 喜欢 在 哪儿 学习？|tā zuì xǐhuan zài nǎr xuéxí?|Cậu ấy thích học ở đâu nhất?",
    "o": [
     "图书馆|túshūguǎn",
     "家里|jiālǐ",
     "学校|xuéxiào"
    ],
    "e": [
     1,
     2
    ]
   },
   {
    "q": "昨天 他们 学习 了 多少 时间？|zuótiān tāmen xuéxí le duōshao shíjiān?|Hôm qua họ học bao lâu?",
    "o": [
     "两 个 小时|liǎng ge xiǎoshí",
     "一 个 小时|yí ge xiǎoshí",
     "三 个 小时|sān ge xiǎoshí"
    ],
    "e": [
     1,
     4
    ]
   }
  ]
 },
 "21": {
  "texts": [
   {
    "t": "Ở đây có ai ngồi không",
    "hz": "这儿有人吗",
    "lines": [
     "A|请问， 这儿 有 人 吗？|qǐngwèn, zhèr yǒu rén ma?|Xin hỏi, chỗ này có ai chưa?",
     "B|没有， 请坐。|méiyǒu, qǐngzuò.|Chưa, mời ngồi.",
     "A|谢谢！ 这些 书 都 是 你 的 吗？|xièxie! zhèxiē shū dōu shì nǐ de ma?|Cảm ơn! Những quyển sách này đều của bạn à?",
     "B|不， 那些 是 我 同学 的。|bù, nàxiē shì wǒ tóngxué de.|Không, những quyển kia là của bạn học mình.",
     "A|你 是 哪 国 人？|nǐ shì nǎ guó rén?|Bạn là người nước nào?",
     "B|我 是 中国 人。 你 是不是 学生？|wǒ shì Zhōngguó rén. nǐ shìbushì xuésheng?|Mình là người Trung Quốc. Bạn có phải sinh viên không?",
     "A|是， 我 在 这里 学 汉语。|shì, wǒ zài zhèlǐ xué Hànyǔ.|Phải, mình học tiếng Hán ở đây.",
     "B|你 住 在 哪里？|nǐ zhù zài nǎlǐ?|Bạn sống ở đâu?",
     "A|我 住 在 学校 里。|wǒ zhù zài xuéxiào li.|Mình sống trong trường."
    ]
   },
   {
    "t": "Thư viện",
    "hz": "我们的图书馆",
    "lines": [
     "|这里 是 我们 的 图书馆。|zhèlǐ shì wǒmen de túshūguǎn.|Đây là thư viện của chúng tôi.",
     "|一 楼 有 很 多 中文 书， 那些 书 都 很 新。|yī lóu yǒu hěn duō Zhōngwén shū, nàxiē shū dōu hěn xīn.|Tầng một có nhiều sách tiếng Trung, những quyển đó đều mới.",
     "|二 楼 有 电脑， 学生 能 在 那里 上网。|èr lóu yǒu diànnǎo, xuésheng néng zài nàlǐ shàngwǎng.|Tầng hai có máy tính, sinh viên có thể lên mạng ở đó.",
     "|我 常 来 这儿 看 书， 我 觉得 这儿 非常 好。|wǒ cháng lái zhèr kàn shū, wǒ juéde zhèr fēicháng hǎo.|Tôi hay đến đây đọc sách, tôi thấy chỗ này rất tốt."
    ]
   }
  ],
  "qs": [
   {
    "q": "那些 书 是 谁 的？|nàxiē shū shì shéi de?|Trong bài 1, những quyển sách kia của ai?",
    "o": [
     "同学 的|tóngxué de",
     "老师 的|lǎoshī de",
     "朋友 的|péngyou de"
    ],
    "e": [
     0,
     3
    ]
   },
   {
    "q": "他 在 这里 学 什么？|tā zài zhèlǐ xué shénme?|Trong bài 1, A học gì ở đây?",
    "o": [
     "汉语|Hànyǔ",
     "唱歌|chànggē",
     "开车|kāichē"
    ],
    "e": [
     0,
     6
    ]
   },
   {
    "q": "哪里 有 电脑？|nǎlǐ yǒu diànnǎo?|Ở đâu có máy tính?",
    "o": [
     "二 楼|èr lóu",
     "一 楼|yī lóu",
     "三 楼|sān lóu"
    ],
    "e": [
     1,
     2
    ]
   }
  ]
 },
 "22": {
  "texts": [
   {
    "t": "Bạn đã đến Bắc Kinh chưa",
    "hz": "你去过北京吗",
    "lines": [
     "A|你 去 过 北京 吗？|nǐ qù guo Běijīng ma?|Bạn đã đến Bắc Kinh chưa?",
     "B|去 过， 去年 我 跟 朋友 一起 去 了。|qù guo, qùnián wǒ gēn péngyou yìqǐ qù le.|Đến rồi, năm ngoái mình đi cùng bạn.",
     "A|从 你 家 到 北京 远 吗？|cóng nǐ jiā dào Běijīng yuǎn ma?|Từ nhà bạn đến Bắc Kinh xa không?",
     "B|很 远， 坐 飞机 要 四 个 小时。|hěn yuǎn, zuò fēijī yào sì ge xiǎoshí.|Rất xa, đi máy bay mất bốn tiếng.",
     "A|坐 火车 呢？|zuò huǒchē ne?|Còn đi tàu hỏa?",
     "B|火车 比 飞机 慢。|huǒchē bǐ fēijī màn.|Tàu hỏa chậm hơn máy bay.",
     "A|你 还 去 过 别的 地方 吗？|nǐ hái qù guo biéde dìfang ma?|Bạn còn đến nơi nào khác không?",
     "B|没 去 过。|méi qù guo.|Chưa."
    ]
   },
   {
    "t": "Chị gái tôi",
    "hz": "我姐姐",
    "lines": [
     "|我 姐姐 比 我 大 三 岁， 她 跟 我 一样 高。|wǒ jiějie bǐ wǒ dà sān suì, tā gēn wǒ yíyàng gāo.|Chị gái hơn tôi ba tuổi, chị cao bằng tôi.",
     "|从 星期 一 到 星期 五， 她 都 上班。|cóng xīngqī yī dào xīngqī wǔ, tā dōu shàngbān.|Từ thứ Hai đến thứ Sáu chị đều đi làm.",
     "|星期天 她 高兴 地 跟 我 去 玩儿。|xīngqītiān tā gāoxìng de gēn wǒ qù wánr.|Chủ nhật chị vui vẻ đi chơi với tôi.",
     "|我们 一边 走路， 一边 说话。|wǒmen yìbiān zǒulù, yìbiān shuōhuà.|Chúng tôi vừa đi vừa nói chuyện.",
     "|她 笑 着 说： 别 走 太 快！|tā xiào zhe shuō: bié zǒu tài kuài!|Chị cười nói: Đừng đi nhanh quá!"
    ]
   }
  ],
  "qs": [
   {
    "q": "他 跟 谁 去 了 北京？|tā gēn shéi qù le Běijīng?|Cậu ấy đi Bắc Kinh với ai?",
    "o": [
     "朋友|péngyou",
     "姐姐|jiějie",
     "同学|tóngxué"
    ],
    "e": [
     0,
     1
    ]
   },
   {
    "q": "坐 飞机 要 多少 时间？|zuò fēijī yào duōshao shíjiān?|Đi máy bay mất bao lâu?",
    "o": [
     "四 个 小时|sì ge xiǎoshí",
     "三 个 小时|sān ge xiǎoshí",
     "两 个 小时|liǎng ge xiǎoshí"
    ],
    "e": [
     0,
     3
    ]
   },
   {
    "q": "星期天 姐姐 做 什么？|xīngqītiān jiějie zuò shénme?|Chủ nhật chị gái làm gì?",
    "o": [
     "去 玩儿|qù wánr",
     "上班|shàngbān",
     "学习|xuéxí"
    ],
    "e": [
     1,
     2
    ]
   }
  ]
 }
};
