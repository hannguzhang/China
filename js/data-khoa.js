/* Bài khóa của 22 bài (js/khoa.js). Tự soạn cho web này theo bố cục giáo trình: mỗi bài hai đến năm bài khóa và câu hỏi,
   chỉ dùng từ đã học đến bài đó, mọi từ mới đều có trong bài khóa (kiểm tra: python3 tools/kiem-tra-bai-khoa.py).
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
   },
   {
    "t": "Của ai vậy",
    "hz": "是谁的",
    "lines": [
     "A|请问， 是 你 的 吗？|qǐngwèn, shì nǐ de ma?|Xin hỏi, cái này của bạn à?",
     "B|不 是 我 的。|bú shì wǒ de.|Không phải của mình.",
     "A|是 谁 的？|shì shéi de?|Của ai vậy?",
     "B|是 她们 的。|shì tāmen de.|Của các bạn nữ kia.",
     "A|也 是 他们 的 吗？|yě shì tāmen de ma?|Cũng là của các bạn nam à?",
     "B|不 是。|bú shì.|Không phải."
    ]
   },
   {
    "t": "Xin lỗi",
    "hz": "对不起",
    "lines": [
     "A|对不起！ 你 没事儿 吗？|duìbuqǐ! nǐ méishìr ma?|Xin lỗi! Bạn không sao chứ?",
     "B|没事儿， 没关系。|méishìr, méiguānxi.|Không sao, không có gì đâu.",
     "A|谢谢 你！|xièxie nǐ!|Cảm ơn bạn!",
     "B|没什么， 再见！|méishénme, zàijiàn!|Có gì đâu, tạm biệt!"
    ]
   },
   {
    "t": "Lời hỏi thăm",
    "hz": "你们好吗",
    "lines": [
     "|你们 好！ 你们 好 吗？|nǐmen hǎo! nǐmen hǎo ma?|Chào các bạn! Các bạn có khỏe không?",
     "|我 很 好， 他 也 很 好。|wǒ hěn hǎo, tā yě hěn hǎo.|Mình khỏe, bạn ấy (nam) cũng khỏe.",
     "|她 也 没事儿。|tā yě méishìr.|Bạn ấy (nữ) cũng không sao.",
     "|谢谢 你们， 再见！|xièxie nǐmen, zàijiàn!|Cảm ơn các bạn, tạm biệt!"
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
    "q": "是 谁 的？|shì shéi de?|Trong bài 3, đồ đó là của ai?",
    "o": [
     "她们 的|tāmen de",
     "你们 的|nǐmen de",
     "我 的|wǒ de"
    ],
    "e": [
     2,
     3
    ]
   },
   {
    "q": "||Trong bài 4, B đáp lại lời xin lỗi thế nào?",
    "o": [
     "没关系|méiguānxi",
     "再见|zàijiàn",
     "谢谢|xièxie"
    ],
    "e": [
     3,
     1
    ]
   },
   {
    "q": "||Trong bài 5, bạn nữ (她) thế nào?",
    "o": [
     "没事儿|méishìr",
     "对不起|duìbuqǐ",
     "没关系|méiguānxi"
    ],
    "e": [
     4,
     2
    ]
   }
  ]
 },
 "2": {
  "texts": [
   {
    "t": "Ở đâu có cái này",
    "hz": "哪儿有这个",
    "lines": [
     "A|请问， 哪儿 有 这 个？|qǐngwèn, nǎr yǒu zhè ge?|Xin hỏi, ở đâu có cái này?",
     "B|哪 个？ 这 个 没有 了， 那 个 有。|nǎ ge? zhè ge méiyǒu le, nà ge yǒu.|Cái nào? Cái này hết rồi, cái kia có.",
     "A|那 个 多少 块？|nà ge duōshao kuài?|Cái kia bao nhiêu tệ?",
     "B|一 个 五 块， 两 个 九 块。|yí ge wǔ kuài, liǎng ge jiǔ kuài.|Một cái năm tệ, hai cái chín tệ.",
     "A|好， 两 个。|hǎo, liǎng ge.|Được, cho hai cái.",
     "B|谢谢！ 再见！|xièxie! zàijiàn!|Cảm ơn! Tạm biệt!"
    ]
   },
   {
    "t": "Mấy tuổi rồi",
    "hz": "几岁了",
    "lines": [
     "A|你 几 岁 了？|nǐ jǐ suì le?|Bạn mấy tuổi rồi?",
     "B|我 八 岁 了。 你 呢？|wǒ bā suì le. nǐ ne?|Mình tám tuổi rồi. Còn bạn?",
     "A|我 十 岁。 你们 有 几 口？|wǒ shí suì. nǐmen yǒu jǐ kǒu?|Mình mười tuổi. Nhà bạn có mấy người?",
     "B|我们 有 四 口。|wǒmen yǒu sì kǒu.|Nhà mình có bốn người."
    ]
   },
   {
    "t": "Cho bạn một nửa",
    "hz": "一半是你的",
    "lines": [
     "A|那 是 什么？ 你 有 几 个？|nà shì shénme? nǐ yǒu jǐ ge?|Kia là cái gì? Bạn có mấy cái?",
     "B|我 有 六 个。 你 呢？|wǒ yǒu liù ge. nǐ ne?|Mình có sáu cái. Còn bạn?",
     "A|我 没有。 他 有 多少？|wǒ méiyǒu. tā yǒu duōshao?|Mình không có. Bạn ấy có bao nhiêu?",
     "B|他 有 很 多， 有 一百零七 个。|tā yǒu hěn duō, yǒu yìbǎilíngqī ge.|Bạn ấy có rất nhiều, có một trăm lẻ bảy cái.",
     "A|我们 的 很 少。|wǒmen de hěn shǎo.|Của chúng mình ít quá.",
     "B|没关系， 我 的 一半 是 你 的。|méiguānxi, wǒ de yíbàn shì nǐ de.|Không sao, một nửa của mình là của bạn.",
     "A|我 有 三 个 了， 谢谢 你！|wǒ yǒu sān ge le, xièxie nǐ!|Mình có ba cái rồi, cảm ơn bạn!"
    ]
   },
   {
    "t": "Lần thứ hai",
    "hz": "第二次",
    "lines": [
     "A|对不起！|duìbuqǐ!|Xin lỗi!",
     "B|没关系。 这 是 第 几 次 了？|méiguānxi. zhè shì dì jǐ cì le?|Không sao. Đây là lần thứ mấy rồi?",
     "A|这 是 第二 次。|zhè shì dì'èr cì.|Đây là lần thứ hai.",
     "B|两 次 不 多， 没事儿。|liǎng cì bù duō, méishìr.|Hai lần không nhiều, không sao đâu."
    ]
   },
   {
    "t": "Của tôi, của bạn ấy",
    "hz": "我的，他的",
    "lines": [
     "|我 九 岁， 他 十 岁。|wǒ jiǔ suì, tā shí suì.|Mình chín tuổi, bạn ấy mười tuổi.",
     "|这 是 我 的， 那 是 他 的。|zhè shì wǒ de, nà shì tā de.|Đây là của mình, kia là của bạn ấy.",
     "|我 有 六 个， 他 有 八 个。|wǒ yǒu liù ge, tā yǒu bā ge.|Mình có sáu cái, bạn ấy có tám cái.",
     "|他 的 多， 我 的 少。|tā de duō, wǒ de shǎo.|Của bạn ấy nhiều, của mình ít.",
     "|没关系， 六 个 也 很 好。|méiguānxi, liù ge yě hěn hǎo.|Không sao, sáu cái cũng tốt rồi."
    ]
   }
  ],
  "qs": [
   {
    "q": "||Trong bài 1, hai cái bao nhiêu tiền?",
    "o": [
     "九 块|jiǔ kuài",
     "五 块|wǔ kuài",
     "十 块|shí kuài"
    ],
    "e": [
     0,
     3
    ]
   },
   {
    "q": "||Trong bài 2, A mấy tuổi?",
    "o": [
     "十 岁|shí suì",
     "八 岁|bā suì",
     "四 岁|sì suì"
    ],
    "e": [
     1,
     2
    ]
   },
   {
    "q": "||Trong bài 3, B có mấy cái?",
    "o": [
     "六 个|liù ge",
     "三 个|sān ge",
     "一百零七 个|yìbǎilíngqī ge"
    ],
    "e": [
     2,
     1
    ]
   },
   {
    "q": "这 是 第 几 次？|zhè shì dì jǐ cì?|Trong bài 4, đây là lần thứ mấy?",
    "o": [
     "第二 次|dì'èr cì",
     "第 一 次|dì yī cì",
     "第 三 次|dì sān cì"
    ],
    "e": [
     3,
     2
    ]
   },
   {
    "q": "||Trong bài 5, \"tôi\" có mấy cái?",
    "o": [
     "六 个|liù ge",
     "八 个|bā ge",
     "十 个|shí ge"
    ],
    "e": [
     4,
     2
    ]
   }
  ]
 },
 "3": {
  "texts": [
   {
    "t": "Người nhà bạn là những ai",
    "hz": "哪些是你的家人",
    "lines": [
     "A|哪些 是 你 的 家人？|nǎxiē shì nǐ de jiārén?|Những ai là người nhà bạn?",
     "B|这些 都 是 我 的 家人。 这 是 我 爸爸 和 妈妈。|zhèxiē dōu shì wǒ de jiārén. zhè shì wǒ bàba hé māma.|Đây đều là người nhà mình. Đây là bố và mẹ mình.",
     "A|这 是 你 姐姐 吧？|zhè shì nǐ jiějie ba?|Đây là chị gái bạn phải không?",
     "B|不 是， 是 我 妹妹， 她 十九 岁。|bú shì, shì wǒ mèimei, tā shíjiǔ suì.|Không phải, là em gái mình, em ấy mười chín tuổi.",
     "A|那些 小孩儿 呢？|nàxiē xiǎoháir ne?|Còn mấy em nhỏ kia?",
     "B|那些 是 我 哥哥 的 孩子， 两 个 儿子， 一 个 女儿。|nàxiē shì wǒ gēge de háizi, liǎng ge érzi, yí ge nǚ'ér.|Đó là các con của anh trai mình, hai con trai, một con gái.",
     "A|太 好 了！|tài hǎo le!|Thích quá!"
    ]
   },
   {
    "t": "Người nhà tôi",
    "hz": "我的家人",
    "lines": [
     "|我 有 爷爷、 奶奶、 爸爸 和 妈妈。|wǒ yǒu yéye, nǎinai, bàba hé māma.|Tôi có ông, bà, bố và mẹ.",
     "|我 有 一 个 哥哥 和 一 个 弟弟， 没有 姐姐， 也 没有 妹妹。|wǒ yǒu yí ge gēge hé yí ge dìdi, méiyǒu jiějie, yě méiyǒu mèimei.|Tôi có một anh trai và một em trai, không có chị gái, cũng không có em gái.",
     "|哥哥 二十 岁， 弟弟 七 岁。|gēge èrshí suì, dìdi qī suì.|Anh trai hai mươi tuổi, em trai bảy tuổi.",
     "|爷爷 和 奶奶 也 都 很 好。|yéye hé nǎinai yě dōu hěn hǎo.|Ông bà cũng đều khỏe."
    ]
   },
   {
    "t": "Bé bị lạc",
    "hz": "小朋友，你怎么了",
    "lines": [
     "A|小朋友， 你 怎么 了？|xiǎopéngyou, nǐ zěnme le?|Bé ơi, cháu làm sao thế?",
     "B|我 妈妈 不 在。|wǒ māma bú zài.|Mẹ cháu không có ở đây ạ.",
     "A|没事儿。 你 几 岁 了？|méishìr. nǐ jǐ suì le?|Không sao đâu. Cháu mấy tuổi rồi?",
     "B|五 岁。 妈妈 在 哪儿？|wǔ suì. māma zài nǎr?|Năm tuổi ạ. Mẹ cháu ở đâu?",
     "A|那 是 你 妈妈 吧？|nà shì nǐ māma ba?|Kia là mẹ cháu phải không?",
     "B|是！ 谢谢 您！|shì! xièxie nín!|Đúng rồi! Cháu cảm ơn ạ!"
    ]
   }
  ],
  "qs": [
   {
    "q": "||Trong bài 1, những người này là gì của B?",
    "o": [
     "家人|jiārén",
     "孩子|háizi",
     "小朋友|xiǎopéngyou"
    ],
    "e": [
     0,
     1
    ]
   },
   {
    "q": "||Trong bài 1, anh trai B có mấy con trai?",
    "o": [
     "两 个|liǎng ge",
     "一 个|yí ge",
     "三 个|sān ge"
    ],
    "e": [
     0,
     5
    ]
   },
   {
    "q": "||Trong bài 2, người kể có em gái không?",
    "o": [
     "没有|méiyǒu",
     "有 一 个|yǒu yí ge",
     "有 两 个|yǒu liǎng ge"
    ],
    "e": [
     1,
     1
    ]
   },
   {
    "q": "小朋友 几 岁 了？|xiǎopéngyou jǐ suì le?|Trong bài 3, em bé mấy tuổi?",
    "o": [
     "五 岁|wǔ suì",
     "七 岁|qī suì",
     "九 岁|jiǔ suì"
    ],
    "e": [
     2,
     3
    ]
   }
  ]
 },
 "4": {
  "texts": [
   {
    "t": "Ai đến thế",
    "hz": "谁来了",
    "lines": [
     "A|谁 来 了？|shéi lái le?|Ai đến thế?",
     "B|我 的 同学 来 了， 四 个 男生 和 两 个 女生。|wǒ de tóngxué lái le, sì ge nánshēng hé liǎng ge nǚshēng.|Bạn học của con đến ạ, bốn bạn nam và hai bạn nữ.",
     "A|那 个 男孩儿 也 是 你 同学 吗？|nà ge nánháir yě shì nǐ tóngxué ma?|Cậu bé kia cũng là bạn học của con à?",
     "B|不 是， 他 是 我 弟弟 的 朋友。|bú shì, tā shì wǒ dìdi de péngyou.|Không ạ, cậu ấy là bạn của em trai con.",
     "A|老师 也 去 吗？|lǎoshī yě qù ma?|Cô giáo cũng đi à?",
     "B|老师 不 去。|lǎoshī bú qù.|Cô giáo không đi ạ.",
     "A|好， 你们 去 吧！|hǎo, nǐmen qù ba!|Được, các con đi đi!"
    ]
   },
   {
    "t": "Bố bạn làm nghề gì",
    "hz": "你爸爸是做什么的",
    "lines": [
     "A|你 爸爸 是 做 什么 的？|nǐ bàba shì zuò shénme de?|Bố bạn làm nghề gì?",
     "B|他 是 医生， 他 的 病人 很 多。|tā shì yīshēng, tā de bìngrén hěn duō.|Bố mình là bác sĩ, bố có rất nhiều bệnh nhân.",
     "A|你 妈妈 也 是 医生 吗？|nǐ māma yě shì yīshēng ma?|Mẹ bạn cũng là bác sĩ à?",
     "B|不 是， 她 是 老师， 有 四十 个 学生。|bú shì, tā shì lǎoshī, yǒu sìshí ge xuésheng.|Không, mẹ mình là giáo viên, có bốn mươi học sinh.",
     "A|你 姐姐 呢？|nǐ jiějie ne?|Còn chị gái bạn?",
     "B|她 是 工人， 她 男朋友 也 是 工人。|tā shì gōngrén, tā nánpéngyou yě shì gōngrén.|Chị ấy là công nhân, bạn trai chị ấy cũng là công nhân.",
     "A|你 哥哥 有 女朋友 吗？|nǐ gēge yǒu nǚpéngyou ma?|Anh trai bạn có bạn gái chưa?",
     "B|没有。|méiyǒu.|Chưa."
    ]
   },
   {
    "t": "Bác sĩ đi đâu rồi",
    "hz": "医生去哪儿了",
    "lines": [
     "A|先生， 请问， 您 是 医生 吗？|xiānsheng, qǐngwèn, nín shì yīshēng ma?|Thưa ông, xin hỏi, ông là bác sĩ ạ?",
     "B|不 是， 我 是 病人。|bú shì, wǒ shì bìngrén.|Không, tôi là bệnh nhân.",
     "A|医生 去 哪儿 了？|yīshēng qù nǎr le?|Bác sĩ đi đâu rồi ạ?",
     "B|医生 在 那儿， 是 那 个 女人。|yīshēng zài nàr, shì nà ge nǚrén.|Bác sĩ ở đằng kia, là cô kia.",
     "A|那 个 男人 呢？ 那 两 个 老人 呢？|nà ge nánrén ne? nà liǎng ge lǎorén ne?|Còn anh kia? Còn hai cụ già kia?",
     "B|他们 都 是 病人。|tāmen dōu shì bìngrén.|Họ đều là bệnh nhân."
    ]
   },
   {
    "t": "Bạn trên mạng",
    "hz": "网友",
    "lines": [
     "A|小姐， 你 好！ 你 是 我 的 网友 吗？|xiǎojie, nǐ hǎo! nǐ shì wǒ de wǎngyǒu ma?|Chào chị! Chị là bạn trên mạng của tôi phải không?",
     "B|不 是， 我 没有 网友。|bú shì, wǒ méiyǒu wǎngyǒu.|Không, tôi không có bạn trên mạng.",
     "A|对不起！|duìbuqǐ!|Xin lỗi!",
     "B|没关系。 那 个 女孩儿 是不是 她？|méiguānxi. nà ge nǚháir shìbushì tā?|Không sao. Cô gái kia có phải bạn ấy không?",
     "A|不 是 她， 是 别人。|bú shì tā, shì biéren.|Không phải bạn ấy, là người khác.",
     "B|你 的 网友 没有 来 这儿 吧。|nǐ de wǎngyǒu méiyǒu lái zhèr ba.|Chắc bạn trên mạng của anh chưa đến đây."
    ]
   },
   {
    "t": "Gia đình và bạn bè",
    "hz": "家人和朋友",
    "lines": [
     "|我 爸爸 是 医生， 妈妈 是 老师。|wǒ bàba shì yīshēng, māma shì lǎoshī.|Bố tôi là bác sĩ, mẹ tôi là giáo viên.",
     "|哥哥 是 工人， 我 是 学生。|gēge shì gōngrén, wǒ shì xuésheng.|Anh trai là công nhân, tôi là học sinh.",
     "|我 有 两 个 好 朋友， 一 个 是 男生， 一 个 是 女生。|wǒ yǒu liǎng ge hǎo péngyou, yí ge shì nánshēng, yí ge shì nǚshēng.|Tôi có hai người bạn thân, một bạn nam, một bạn nữ.",
     "|他们 都 是 我 的 同学。|tāmen dōu shì wǒ de tóngxué.|Các bạn ấy đều là bạn học của tôi.",
     "|我 的 家人 和 朋友 都 很 好。|wǒ de jiārén hé péngyou dōu hěn hǎo.|Gia đình và bạn bè của tôi đều rất tốt."
    ]
   }
  ],
  "qs": [
   {
    "q": "||Trong bài 1, có mấy bạn nam đến?",
    "o": [
     "四 个|sì ge",
     "两 个|liǎng ge",
     "六 个|liù ge"
    ],
    "e": [
     0,
     1
    ]
   },
   {
    "q": "老师 去 吗？|lǎoshī qù ma?|Trong bài 1, cô giáo có đi không?",
    "o": [
     "不 去|bú qù",
     "去|qù",
     "来|lái"
    ],
    "e": [
     0,
     5
    ]
   },
   {
    "q": "||Trong bài 2, mẹ của B làm nghề gì?",
    "o": [
     "老师|lǎoshī",
     "医生|yīshēng",
     "工人|gōngrén"
    ],
    "e": [
     1,
     3
    ]
   },
   {
    "q": "||Trong bài 3, B là ai?",
    "o": [
     "病人|bìngrén",
     "医生|yīshēng",
     "老师|lǎoshī"
    ],
    "e": [
     2,
     1
    ]
   },
   {
    "q": "||Trong bài 5, mẹ của \"tôi\" làm nghề gì?",
    "o": [
     "老师|lǎoshī",
     "医生|yīshēng",
     "工人|gōngrén"
    ],
    "e": [
     4,
     0
    ]
   }
  ]
 },
 "5": {
  "texts": [
   {
    "t": "Cô giáo khi nào đến",
    "hz": "老师什么时候来",
    "lines": [
     "A|早！ 现在 几 点？|zǎo! xiànzài jǐ diǎn?|Chào buổi sáng! Bây giờ mấy giờ?",
     "B|早！ 现在 八 点 十 分。|zǎo! xiànzài bā diǎn shí fēn.|Chào buổi sáng! Bây giờ tám giờ mười.",
     "A|老师 什么 时候 来？|lǎoshī shénme shíhou lái?|Khi nào cô giáo đến?",
     "B|老师 上午 不 来， 下午 两 点 来。|lǎoshī shàngwǔ bù lái, xiàwǔ liǎng diǎn lái.|Buổi sáng cô không đến, hai giờ chiều cô đến.",
     "A|太 晚 了！|tài wǎn le!|Muộn quá!",
     "B|没关系， 我们 有 时间。|méiguānxi, wǒmen yǒu shíjiān.|Không sao, chúng mình có thời gian."
    ]
   },
   {
    "t": "Bạn chưa đến",
    "hz": "他没有来",
    "lines": [
     "A|你 朋友 来 了 吗？|nǐ péngyou lái le ma?|Bạn của bạn đến chưa?",
     "B|没有。 半天 了， 他 没有 来。|méiyǒu. bàntiān le, tā méiyǒu lái.|Chưa. Lâu lắm rồi, cậu ấy chưa đến.",
     "A|昨天 他 来 了 吗？|zuótiān tā lái le ma?|Hôm qua cậu ấy có đến không?",
     "B|昨天 早上 来 了， 前天 中午 也 来 了。|zuótiān zǎoshang lái le, qiántiān zhōngwǔ yě lái le.|Sáng hôm qua có đến, trưa hôm kia cũng đến.",
     "A|没事儿， 他 一会儿 来。|méishìr, tā yíhuìr lái.|Không sao, lát nữa cậu ấy đến.",
     "B|现在 十一 点 了！|xiànzài shíyī diǎn le!|Bây giờ mười một giờ rồi!"
    ]
   },
   {
    "t": "Khi nào có thời gian",
    "hz": "什么时候有时间",
    "lines": [
     "|今天 白天 我 没有 时间， 晚上 有 两 个 小时。|jīntiān báitiān wǒ méiyǒu shíjiān, wǎnshang yǒu liǎng ge xiǎoshí.|Ban ngày hôm nay tôi không có thời gian, buổi tối có hai tiếng.",
     "|明天 中午 我 有 半 个 小时。|míngtiān zhōngwǔ wǒ yǒu bàn ge xiǎoshí.|Trưa mai tôi có nửa tiếng.",
     "|后天 一 天 我 都 有 时间， 我 的 朋友 也 有。|hòutiān yì tiān wǒ dōu yǒu shíjiān, wǒ de péngyou yě yǒu.|Ngày kia cả ngày tôi đều có thời gian, bạn tôi cũng có.",
     "|后天 早上 九 点 他们 来， 太 好 了！|hòutiān zǎoshang jiǔ diǎn tāmen lái, tài hǎo le!|Chín giờ sáng ngày kia họ đến, tốt quá!"
    ]
   }
  ],
  "qs": [
   {
    "q": "老师 几 点 来？|lǎoshī jǐ diǎn lái?|Cô giáo mấy giờ đến?",
    "o": [
     "下午 两 点|xiàwǔ liǎng diǎn",
     "上午 八 点|shàngwǔ bā diǎn",
     "晚上 十一 点|wǎnshang shíyī diǎn"
    ],
    "e": [
     0,
     3
    ]
   },
   {
    "q": "前天 他 什么 时候 来 了？|qiántiān tā shénme shíhou lái le?|Hôm kia cậu ấy đến lúc nào?",
    "o": [
     "中午|zhōngwǔ",
     "早上|zǎoshang",
     "晚上|wǎnshang"
    ],
    "e": [
     1,
     3
    ]
   },
   {
    "q": "||Tối nay người kể có mấy tiếng?",
    "o": [
     "两 个 小时|liǎng ge xiǎoshí",
     "半 个 小时|bàn ge xiǎoshí",
     "三 个 小时|sān ge xiǎoshí"
    ],
    "e": [
     2,
     0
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
     "A|今天 的 日期 是 几 月 几 号？|jīntiān de rìqī shì jǐ yuè jǐ hào?|Hôm nay là ngày mấy tháng mấy?",
     "B|今天 十 月 九 号， 星期 三。|jīntiān shí yuè jiǔ hào, xīngqī sān.|Hôm nay ngày 9 tháng 10, thứ Tư.",
     "A|你 的 生日 是 几 号？|nǐ de shēngrì shì jǐ hào?|Sinh nhật bạn ngày mấy?",
     "B|十 月 十二 号， 这 个 星期 六。|shí yuè shí'èr hào, zhè ge xīngqī liù.|Ngày 12 tháng 10, thứ Bảy tuần này.",
     "A|太 好 了！ 我 有 时间。|tài hǎo le! wǒ yǒu shíjiān.|Tốt quá! Mình có thời gian.",
     "B|你 来 吧！ 我 的 朋友 都 来。|nǐ lái ba! wǒ de péngyou dōu lái.|Bạn đến nhé! Bạn bè mình đều đến."
    ]
   },
   {
    "t": "Chúc mừng năm mới",
    "hz": "新年好",
    "lines": [
     "A|新年 好！|xīnnián hǎo!|Chúc mừng năm mới!",
     "B|新年 好！ 你 爸爸 今年 来 吗？|xīnnián hǎo! nǐ bàba jīnnián lái ma?|Chúc mừng năm mới! Năm nay bố bạn có đến không?",
     "A|今年 不 来， 明年 一 月 来。|jīnnián bù lái, míngnián yī yuè lái.|Năm nay không đến, tháng Một sang năm đến.",
     "B|上次 他 是 什么 时候 来 的？|shàngcì tā shì shénme shíhou lái de?|Lần trước bác ấy đến khi nào?",
     "A|去年， 他 来 了 半年。|qùnián, tā lái le bànnián.|Năm ngoái, bố mình đến nửa năm.",
     "B|下次 我 也 来。|xiàcì wǒ yě lái.|Lần sau mình cũng đến."
    ]
   },
   {
    "t": "Ai đến trước",
    "hz": "谁先来",
    "lines": [
     "A|现在 九 点 了， 你 怎么 不 来？|xiànzài jiǔ diǎn le, nǐ zěnme bù lái?|Bây giờ chín giờ rồi, sao bạn không đến?",
     "B|你们 先 去， 我 马上 来！|nǐmen xiān qù, wǒ mǎshàng lái!|Các bạn đi trước đi, mình đến ngay!",
     "A|上次 你 也 是 最后 来 的。|shàngcì nǐ yě shì zuìhòu lái de.|Lần trước bạn cũng đến cuối cùng.",
     "B|对不起， 下次 我 先 来！|duìbuqǐ, xiàcì wǒ xiān lái!|Xin lỗi, lần sau mình đến trước!"
    ]
   },
   {
    "t": "Chủ nhật",
    "hz": "星期天",
    "lines": [
     "|星期 一、 星期 二 我 没有 时间。|xīngqī yī, xīngqī èr wǒ méiyǒu shíjiān.|Thứ Hai, thứ Ba tôi không có thời gian.",
     "|星期日 我 有时候 有 时间。|xīngqīrì wǒ yǒushíhou yǒu shíjiān.|Chủ nhật có khi tôi có thời gian.",
     "|有时 朋友 来， 有时 我 去。|yǒushí péngyou lái, yǒushí wǒ qù.|Có lúc bạn bè đến, có lúc tôi đi.",
     "|这 个 星期天 是 五 月 三 日， 是 我 妈妈 的 生日。|zhè ge xīngqītiān shì wǔ yuè sān rì, shì wǒ māma de shēngrì.|Chủ nhật này là ngày 3 tháng 5, là sinh nhật mẹ tôi.",
     "|我们 家人 都 来。|wǒmen jiārén dōu lái.|Cả nhà chúng tôi đều đến."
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
     1
    ]
   },
   {
    "q": "||Trong bài 2, năm ngoái bố A đến bao lâu?",
    "o": [
     "半年|bànnián",
     "一 个 月|yí ge yuè",
     "一 天|yì tiān"
    ],
    "e": [
     1,
     4
    ]
   },
   {
    "q": "||Trong bài 3, mấy giờ rồi mà B chưa đến?",
    "o": [
     "九 点|jiǔ diǎn",
     "十 点|shí diǎn",
     "八 点|bā diǎn"
    ],
    "e": [
     2,
     0
    ]
   },
   {
    "q": "五 月 三 日 是 谁 的 生日？|wǔ yuè sān rì shì shéi de shēngrì?|Trong bài 4, ngày 3 tháng 5 là sinh nhật ai?",
    "o": [
     "妈妈|māma",
     "爸爸|bàba",
     "朋友|péngyou"
    ],
    "e": [
     3,
     3
    ]
   }
  ]
 },
 "7": {
  "texts": [
   {
    "t": "Ở quán ăn",
    "hz": "你们要什么",
    "lines": [
     "A|你们 好！ 请坐。 你们 想 吃 什么？|nǐmen hǎo! qǐngzuò. nǐmen xiǎng chī shénme?|Chào các bạn! Mời ngồi. Các bạn muốn ăn gì?",
     "B|有 面条儿 吗？|yǒu miàntiáor ma?|Có mì không ạ?",
     "A|没有 面条儿， 有 包子 和 米饭。|méiyǒu miàntiáor, yǒu bāozi hé mǐfàn.|Không có mì, có bánh bao và cơm.",
     "B|包子 好吃 吗？|bāozi hǎochī ma?|Bánh bao có ngon không?",
     "A|很 好吃， 他们 都 喜欢 吃。|hěn hǎochī, tāmen dōu xǐhuan chī.|Rất ngon, mọi người đều thích ăn.",
     "B|好， 我们 要 四 个 包子。|hǎo, wǒmen yào sì ge bāozi.|Được, chúng tôi lấy bốn cái bánh bao.",
     "A|你们 喝 什么？|nǐmen hē shénme?|Các bạn uống gì?",
     "B|我 要 一 杯 茶， 他 要 一 杯 水， 谢谢。|wǒ yào yì bēi chá, tā yào yì bēi shuǐ, xièxie.|Cho tôi một cốc trà, cho anh ấy một cốc nước, cảm ơn."
    ]
   },
   {
    "t": "Đi ăn đi",
    "hz": "我们去吃饭吧",
    "lines": [
     "A|我 饿 了， 也 很 渴。 你 呢？|wǒ è le, yě hěn kě. nǐ ne?|Mình đói rồi, cũng khát lắm. Còn bạn?",
     "B|我 也 饿 了， 我们 去 吃饭 吧。|wǒ yě è le, wǒmen qù chīfàn ba.|Mình cũng đói rồi, chúng ta đi ăn đi.",
     "A|你 想 吃 肉 吗？|nǐ xiǎng chī ròu ma?|Bạn muốn ăn thịt không?",
     "B|我 不 想 吃 肉， 我 想 吃 菜 和 鸡蛋。|wǒ bù xiǎng chī ròu, wǒ xiǎng chī cài hé jīdàn.|Mình không muốn ăn thịt, mình muốn ăn rau và trứng.",
     "A|你 喜欢 喝 牛奶 吗？|nǐ xǐhuan hē niúnǎi ma?|Bạn thích uống sữa không?",
     "B|不 喜欢， 我 喜欢 喝 茶。|bù xǐhuan, wǒ xǐhuan hē chá.|Không thích, mình thích uống trà."
    ]
   },
   {
    "t": "Mua cốc",
    "hz": "买杯子",
    "lines": [
     "A|你 看， 这 个 杯子 好 吗？|nǐ kàn, zhè ge bēizi hǎo ma?|Bạn xem, cái cốc này được không?",
     "B|很 好。 你 要 买 吗？|hěn hǎo. nǐ yào mǎi ma?|Đẹp đấy. Bạn định mua à?",
     "A|我 想 买 两 个。|wǒ xiǎng mǎi liǎng ge.|Mình muốn mua hai cái.",
     "B|一 个 多少 块？|yí ge duōshao kuài?|Một cái bao nhiêu tệ?",
     "A|九 块。|jiǔ kuài.|Chín tệ.",
     "B|不 多， 买 吧！|bù duō, mǎi ba!|Không nhiều, mua đi!"
    ]
   },
   {
    "t": "Ba bữa ăn",
    "hz": "早饭、午饭、晚饭",
    "lines": [
     "|早上 七 点， 妈妈 去 买 牛奶 和 面包， 我 和 妹妹 吃 早饭。|zǎoshang qī diǎn, māma qù mǎi niúnǎi hé miànbāo, wǒ hé mèimei chī zǎofàn.|Bảy giờ sáng, mẹ đi mua sữa và bánh mì, tôi và em gái ăn sáng.",
     "|午饭 我 喜欢 吃 米饭， 妹妹 喜欢 吃 面条儿。|wǔfàn wǒ xǐhuan chī mǐfàn, mèimei xǐhuan chī miàntiáor.|Bữa trưa tôi thích ăn cơm, em gái thích ăn mì.",
     "|晚饭 爸爸 做 饭， 他 做 的 菜 很 好吃。|wǎnfàn bàba zuò fàn, tā zuò de cài hěn hǎochī.|Bữa tối bố nấu cơm, món bố nấu rất ngon.",
     "|最后 我们 吃 水果， 喝 茶。|zuìhòu wǒmen chī shuǐguǒ, hē chá.|Cuối cùng chúng tôi ăn hoa quả, uống trà."
    ]
   }
  ],
  "qs": [
   {
    "q": "他们 要 几 个 包子？|tāmen yào jǐ ge bāozi?|Trong bài 1, họ gọi mấy cái bánh bao?",
    "o": [
     "四 个|sì ge",
     "两 个|liǎng ge",
     "一 个|yí ge"
    ],
    "e": [
     0,
     5
    ]
   },
   {
    "q": "||Trong bài 2, B muốn ăn gì?",
    "o": [
     "菜 和 鸡蛋|cài hé jīdàn",
     "肉|ròu",
     "面条儿|miàntiáor"
    ],
    "e": [
     1,
     3
    ]
   },
   {
    "q": "||Trong bài 3, A muốn mua gì?",
    "o": [
     "两 个 杯子|liǎng ge bēizi",
     "一 个 杯子|yí ge bēizi",
     "九 个 杯子|jiǔ ge bēizi"
    ],
    "e": [
     2,
     2
    ]
   },
   {
    "q": "晚饭 谁 做 饭？|wǎnfàn shéi zuò fàn?|Trong bài 4, ai nấu bữa tối?",
    "o": [
     "爸爸|bàba",
     "妈妈|māma",
     "妹妹|mèimei"
    ],
    "e": [
     3,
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
     "A|明天 你 有 考试 吗？|míngtiān nǐ yǒu kǎoshì ma?|Ngày mai bạn có thi không?",
     "B|有， 上午 九 点 考试。 你 呢？|yǒu, shàngwǔ jiǔ diǎn kǎoshì. nǐ ne?|Có, chín giờ sáng thi. Còn bạn?",
     "A|我 明天 有 听写。|wǒ míngtiān yǒu tīngxiě.|Mình mai có bài nghe viết.",
     "B|听写 什么？|tīngxiě shénme?|Nghe viết cái gì?",
     "A|第 五 课 的 课文， 在 第 十 页。|dì wǔ kè de kèwén, zài dì shí yè.|Bài khóa của bài 5, ở trang 10.",
     "B|你 有 课本 吗？|nǐ yǒu kèběn ma?|Bạn có sách giáo khoa không?",
     "A|没有， 我 要 买 一 本。|méiyǒu, wǒ yào mǎi yì běn.|Không có, mình phải mua một quyển.",
     "B|你 先 看 我 的 吧。|nǐ xiān kàn wǒ de ba.|Bạn xem tạm của mình đi."
    ]
   },
   {
    "t": "Trường đại học",
    "hz": "你是大学生吗",
    "lines": [
     "A|你 是 大学生 吗？|nǐ shì dàxuéshēng ma?|Bạn là sinh viên à?",
     "B|是， 我 在 大学 学习。|shì, wǒ zài dàxué xuéxí.|Vâng, mình học ở trường đại học.",
     "A|你们 学院 有 多少 学生？|nǐmen xuéyuàn yǒu duōshao xuésheng?|Học viện các bạn có bao nhiêu sinh viên?",
     "B|有 五百 个。|yǒu wǔbǎi ge.|Có năm trăm.",
     "A|你们 几 点 上课？|nǐmen jǐ diǎn shàngkè?|Các bạn mấy giờ vào học?",
     "B|八 点 上课， 十 点 下课。|bā diǎn shàngkè, shí diǎn xiàkè.|Tám giờ vào học, mười giờ tan lớp.",
     "A|教学楼 在 哪儿？|jiàoxuélóu zài nǎr?|Tòa nhà dạy học ở đâu?",
     "B|你 看， 那 是 教学楼。|nǐ kàn, nà shì jiàoxuélóu.|Bạn nhìn kìa, kia là tòa nhà dạy học."
    ]
   },
   {
    "t": "Em trai đi học",
    "hz": "弟弟上学",
    "lines": [
     "|我 弟弟 是 小学生， 他 喜欢 去 学校。|wǒ dìdi shì xiǎoxuéshēng, tā xǐhuan qù xuéxiào.|Em trai tôi là học sinh tiểu học, em thích đến trường.",
     "|他 早上 七 点 半 上学， 下午 四 点 放学。|tā zǎoshang qī diǎn bàn shàngxué, xiàwǔ sì diǎn fàngxué.|Bảy rưỡi sáng em đi học, bốn giờ chiều tan học.",
     "|他们 班 有 三十 个 学生。|tāmen bān yǒu sānshí ge xuésheng.|Lớp em có ba mươi học sinh.",
     "|他 的 书包 很 好， 他 有 五 本 书 和 三 个 本子。|tā de shūbāo hěn hǎo, tā yǒu wǔ běn shū hé sān ge běnzi.|Cặp sách của em rất đẹp, em có năm quyển sách và ba quyển vở."
    ]
   },
   {
    "t": "Nhà tôi thích đọc sách",
    "hz": "我们喜欢读书",
    "lines": [
     "|我 妈妈 是 老师， 在 中学 教 中学生。|wǒ māma shì lǎoshī, zài zhōngxué jiāo zhōngxuéshēng.|Mẹ tôi là giáo viên, dạy học sinh ở trường trung học.",
     "|奶奶 的 学校 是 小学， 她 教 小学生。|nǎinai de xuéxiào shì xiǎoxué, tā jiāo xiǎoxuéshēng.|Trường của bà tôi là trường tiểu học, bà dạy học sinh tiểu học.",
     "|爸爸 喜欢 读书， 他 买 了 很 多 书。|bàba xǐhuan dúshū, tā mǎi le hěn duō shū.|Bố tôi thích đọc sách, bố mua rất nhiều sách.",
     "|明年 我 想 考 大学， 现在 我 要 学习 了！|míngnián wǒ xiǎng kǎo dàxué, xiànzài wǒ yào xuéxí le!|Sang năm tôi muốn thi đại học, bây giờ tôi phải học đây!"
    ]
   }
  ],
  "qs": [
   {
    "q": "课文 在 第 几 页？|kèwén zài dì jǐ yè?|Trong bài 1, bài khóa ở trang mấy?",
    "o": [
     "第 十 页|dì shí yè",
     "第 五 页|dì wǔ yè",
     "第 九 页|dì jiǔ yè"
    ],
    "e": [
     0,
     4
    ]
   },
   {
    "q": "他们 几 点 下课？|tāmen jǐ diǎn xiàkè?|Trong bài 2, họ tan lớp lúc mấy giờ?",
    "o": [
     "十 点|shí diǎn",
     "八 点|bā diǎn",
     "九 点|jiǔ diǎn"
    ],
    "e": [
     1,
     5
    ]
   },
   {
    "q": "弟弟 下午 几 点 放学？|dìdi xiàwǔ jǐ diǎn fàngxué?|Em trai tan học lúc mấy giờ chiều?",
    "o": [
     "四 点|sì diǎn",
     "七 点 半|qī diǎn bàn",
     "三 点|sān diǎn"
    ],
    "e": [
     2,
     1
    ]
   },
   {
    "q": "明年 他 想 做 什么？|míngnián tā xiǎng zuò shénme?|Trong bài 4, sang năm người kể muốn làm gì?",
    "o": [
     "考 大学|kǎo dàxué",
     "教 中学生|jiāo zhōngxuéshēng",
     "买 书|mǎi shū"
    ],
    "e": [
     3,
     3
    ]
   }
  ]
 },
 "9": {
  "texts": [
   {
    "t": "Bạn biết nói tiếng Hán không",
    "hz": "你会说汉语吗",
    "lines": [
     "A|你 会 说 汉语 吗？|nǐ huì shuō Hànyǔ ma?|Bạn biết nói tiếng Hán không?",
     "B|我 会 说， 不 会 写 汉字。 你 呢？|wǒ huì shuō, bú huì xiě hànzì. nǐ ne?|Mình biết nói, không biết viết chữ Hán. Còn bạn?",
     "A|我 会 写。|wǒ huì xiě.|Mình biết viết.",
     "B|你 能 教 我 吗？|nǐ néng jiāo wǒ ma?|Bạn dạy mình được không?",
     "A|能。 你 什么 时候 有 时间？|néng. nǐ shénme shíhou yǒu shíjiān?|Được. Khi nào bạn có thời gian?",
     "B|星期天 下午， 你 能 来 吗？|xīngqītiān xiàwǔ, nǐ néng lái ma?|Chiều Chủ nhật, bạn đến được không?",
     "A|能， 我 下午 两 点 来。|néng, wǒ xiàwǔ liǎng diǎn lái.|Được, hai giờ chiều mình đến."
    ]
   },
   {
    "t": "Chữ này đọc thế nào",
    "hz": "这个字怎么读",
    "lines": [
     "A|这 个 字 怎么 读？|zhè ge zì zěnme dú?|Chữ này đọc thế nào?",
     "B|对不起， 我 忘 了。|duìbuqǐ, wǒ wàng le.|Xin lỗi, mình quên rồi.",
     "A|你 记得 怎么 写 吗？|nǐ jìde zěnme xiě ma?|Bạn nhớ cách viết không?",
     "B|记得， 我 会 写， 我 试 一 次。|jìde, wǒ huì xiě, wǒ shì yí cì.|Nhớ, mình biết viết, để mình thử một lần.",
     "A|太 好 了， 我 记住 了。|tài hǎo le, wǒ jìzhù le.|Hay quá, mình nhớ rồi.",
     "B|我们 去 问 老师 吧， 老师 会 读。|wǒmen qù wèn lǎoshī ba, lǎoshī huì dú.|Chúng mình đi hỏi cô giáo đi, cô biết đọc."
    ]
   },
   {
    "t": "Giờ tiếng Trung",
    "hz": "中文课",
    "lines": [
     "|我们 学校 的 学生 都 学 外语， 我 学 中文。|wǒmen xuéxiào de xuésheng dōu xué wàiyǔ, wǒ xué Zhōngwén.|Học sinh trường tôi đều học ngoại ngữ, tôi học tiếng Trung.",
     "|上课 的 时候， 老师 问， 我们 回答， 不 能 和 同学 说话。|shàngkè de shíhou, lǎoshī wèn, wǒmen huídá, bù néng hé tóngxué shuōhuà.|Trong giờ học, cô giáo hỏi, chúng tôi trả lời, không được nói chuyện với bạn.",
     "|老师 说 的 话 我 都 明白， 她 教 我们 很 多 知识。|lǎoshī shuō de huà wǒ dōu míngbai, tā jiāo wǒmen hěn duō zhīshi.|Lời cô nói tôi đều hiểu, cô dạy chúng tôi nhiều kiến thức.",
     "|我 学习 很 认真， 不 想 忘记 学 的 汉字。|wǒ xuéxí hěn rènzhēn, bù xiǎng wàngjì xué de hànzì.|Tôi học rất chăm, không muốn quên chữ Hán đã học."
    ]
   }
  ],
  "qs": [
   {
    "q": "||Trong bài 1, B không biết làm gì?",
    "o": [
     "写 汉字|xiě hànzì",
     "说 汉语|shuō Hànyǔ",
     "教 汉语|jiāo Hànyǔ"
    ],
    "e": [
     0,
     1
    ]
   },
   {
    "q": "他 星期天 几 点 来？|tā xīngqītiān jǐ diǎn lái?|Trong bài 1, Chủ nhật A đến lúc mấy giờ?",
    "o": [
     "下午 两 点|xiàwǔ liǎng diǎn",
     "上午 九 点|shàngwǔ jiǔ diǎn",
     "晚上 七 点|wǎnshang qī diǎn"
    ],
    "e": [
     0,
     6
    ]
   },
   {
    "q": "他们 去 问 谁？|tāmen qù wèn shéi?|Trong bài 2, họ đi hỏi ai?",
    "o": [
     "老师|lǎoshī",
     "同学|tóngxué",
     "妈妈|māma"
    ],
    "e": [
     1,
     5
    ]
   },
   {
    "q": "上课 的 时候 不 能 做 什么？|shàngkè de shíhou bù néng zuò shénme?|Trong bài 3, trong giờ học không được làm gì?",
    "o": [
     "和 同学 说话|hé tóngxué shuōhuà",
     "回答|huídá",
     "读 课文|dú kèwén"
    ],
    "e": [
     2,
     1
    ]
   }
  ]
 },
 "10": {
  "texts": [
   {
    "t": "Bạn sống ở đâu",
    "hz": "你住在哪里",
    "lines": [
     "A|你 住 在 哪里？|nǐ zhù zài nǎlǐ?|Bạn sống ở đâu?",
     "B|我 住 在 学校， 那里 很 好。 你 呢？|wǒ zhù zài xuéxiào, nàlǐ hěn hǎo. nǐ ne?|Mình ở trong trường, ở đó rất tốt. Còn bạn?",
     "A|我 住 在 家里。|wǒ zhù zài jiālǐ.|Mình ở nhà.",
     "B|你 家 有 几 个 房间？|nǐ jiā yǒu jǐ ge fángjiān?|Nhà bạn có mấy phòng?",
     "A|楼上 有 三 间， 楼下 有 一 间， 有 两 个 洗手间。|lóushàng yǒu sān jiān, lóuxià yǒu yì jiān, yǒu liǎng ge xǐshǒujiān.|Trên lầu có ba phòng, dưới lầu có một phòng, có hai nhà vệ sinh.",
     "B|我 能 去 看 吗？|wǒ néng qù kàn ma?|Mình đến xem được không?",
     "A|能！ 明天 我 在家， 你 来 吧。|néng! míngtiān wǒ zàijiā, nǐ lái ba.|Được! Mai mình ở nhà, bạn đến nhé."
    ]
   },
   {
    "t": "Ví của con đâu",
    "hz": "我的钱包呢",
    "lines": [
     "A|妈妈， 我 要 去 买 东西， 我 的 钱包 呢？|māma, wǒ yào qù mǎi dōngxi, wǒ de qiánbāo ne?|Mẹ ơi, con phải đi mua đồ, ví của con đâu rồi ạ?",
     "B|门口 的 衣服 是 你 的 吗？|ménkǒu de yīfu shì nǐ de ma?|Quần áo ở cửa ra vào là của con à?",
     "A|是， 钱包 在， 钱 也 在。 我 的 手机 呢？|shì, qiánbāo zài, qián yě zài. wǒ de shǒujī ne?|Vâng, ví ở đây, tiền cũng còn. Điện thoại của con đâu ạ?",
     "B|手机 在 楼上。 你 要 打电话 吗？|shǒujī zài lóushàng. nǐ yào dǎ diànhuà ma?|Điện thoại ở trên lầu. Con cần gọi điện à?",
     "A|是， 我 先 去 看， 手机 没有 电 了。|shì, wǒ xiān qù kàn, shǒujī méiyǒu diàn le.|Vâng, để con lên xem, điện thoại hết pin rồi.",
     "B|没关系， 家里 有 电话。|méiguānxi, jiālǐ yǒu diànhuà.|Không sao, trong nhà có điện thoại."
    ]
   },
   {
    "t": "Phòng của tôi",
    "hz": "我的房间",
    "lines": [
     "|我 家 在 三 楼， 这里 的 房子 很 好。|wǒ jiā zài sān lóu, zhèlǐ de fángzi hěn hǎo.|Nhà tôi ở tầng ba, nhà ở đây rất đẹp.",
     "|我 的 房间 有 床、 桌子 和 电脑， 没有 电视。|wǒ de fángjiān yǒu chuáng, zhuōzi hé diànnǎo, méiyǒu diànshì.|Phòng tôi có giường, bàn và máy tính, không có ti vi.",
     "|爸爸 喜欢 看 电视， 他 的 房间 有 一 个 电视机。|bàba xǐhuan kàn diànshì, tā de fángjiān yǒu yí ge diànshìjī.|Bố thích xem ti vi, phòng bố có một cái ti vi.",
     "|星期天 我 在家 洗 衣服， 我 想 星期 一 穿。|xīngqītiān wǒ zàijiā xǐ yīfu, wǒ xiǎng xīngqī yī chuān.|Chủ nhật tôi giặt quần áo ở nhà, tôi muốn mặc vào thứ Hai."
    ]
   }
  ],
  "qs": [
   {
    "q": "||Trong bài 1, nhà A có mấy nhà vệ sinh?",
    "o": [
     "两 个|liǎng ge",
     "一 个|yí ge",
     "三 个|sān ge"
    ],
    "e": [
     0,
     4
    ]
   },
   {
    "q": "手机 在 哪儿？|shǒujī zài nǎr?|Trong bài 2, điện thoại ở đâu?",
    "o": [
     "楼上|lóushàng",
     "楼下|lóuxià",
     "门口|ménkǒu"
    ],
    "e": [
     1,
     3
    ]
   },
   {
    "q": "他 家 在 几 楼？|tā jiā zài jǐ lóu?|Trong bài 3, nhà người kể ở tầng mấy?",
    "o": [
     "三 楼|sān lóu",
     "二 楼|èr lóu",
     "一 楼|yī lóu"
    ],
    "e": [
     2,
     0
    ]
   },
   {
    "q": "星期天 他 洗 什么？|xīngqītiān tā xǐ shénme?|Trong bài 3, Chủ nhật người kể giặt gì?",
    "o": [
     "衣服|yīfu",
     "水果|shuǐguǒ",
     "杯子|bēizi"
    ],
    "e": [
     2,
     3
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
     "B|在 楼上， 二 楼 的 左边。|zài lóushàng, èr lóu de zuǒbian.|Ở trên lầu, bên trái tầng hai.",
     "A|是 这边 吗？|shì zhèbian ma?|Bên này phải không?",
     "B|不 是， 那边 是 右边， 洗手间 在 这边。|bú shì, nàbian shì yòubian, xǐshǒujiān zài zhèbian.|Không phải, bên đó là bên phải, nhà vệ sinh ở bên này.",
     "A|里边 有 人 吗？|lǐbian yǒu rén ma?|Bên trong có người không?",
     "B|没有， 你 去 吧， 我 在 外边。|méiyǒu, nǐ qù ba, wǒ zài wàibian.|Không có, bạn vào đi, mình ở bên ngoài."
    ]
   },
   {
    "t": "Điện thoại ở đâu",
    "hz": "手机在哪儿",
    "lines": [
     "A|我 的 手机 呢？ 桌子 上边 没有。|wǒ de shǒujī ne? zhuōzi shàngbian méiyǒu.|Điện thoại của mình đâu? Trên bàn không có.",
     "B|你 看， 桌子 下边 有 一 个 手机。|nǐ kàn, zhuōzi xiàbian yǒu yí ge shǒujī.|Bạn xem, dưới bàn có một cái điện thoại.",
     "A|不 是 我 的。 书包 里 也 没有。|bú shì wǒ de. shūbāo li yě méiyǒu.|Không phải của mình. Trong cặp cũng không có.",
     "B|床 上 有 很 多 衣服， 手机 在 衣服 中间 吧？|chuáng shang yǒu hěn duō yīfu, shǒujī zài yīfu zhōngjiān ba?|Trên giường có nhiều quần áo, chắc điện thoại ở giữa đống quần áo?",
     "A|在 这边！ 谢谢 你！|zài zhèbian! xièxie nǐ!|Ở bên này! Cảm ơn bạn!"
    ]
   },
   {
    "t": "Trường của chúng tôi",
    "hz": "我们的学校",
    "lines": [
     "|这 是 我们 的 学校， 前边 是 教学楼， 后边 是 我 住 的 楼。|zhè shì wǒmen de xuéxiào, qiánbian shì jiàoxuélóu, hòubian shì wǒ zhù de lóu.|Đây là trường của chúng tôi, phía trước là tòa nhà dạy học, phía sau là tòa nhà tôi ở.",
     "|教学楼 的 东边 是 小学， 西边 是 中学。|jiàoxuélóu de dōngbian shì xiǎoxué, xībian shì zhōngxué.|Phía đông tòa nhà dạy học là trường tiểu học, phía tây là trường trung học.",
     "|学校 的 南边 和 北边 都 有 门。|xuéxiào de nánbian hé běibian dōu yǒu mén.|Phía nam và phía bắc trường đều có cổng.",
     "|我们 班 在 三 楼， 旁边 是 洗手间。|wǒmen bān zài sān lóu, pángbiān shì xǐshǒujiān.|Lớp tôi ở tầng ba, bên cạnh là nhà vệ sinh.",
     "|中午 我 和 同学 一边 吃饭， 一边 说话。|zhōngwǔ wǒ hé tóngxué yìbiān chīfàn, yìbiān shuōhuà.|Buổi trưa tôi và bạn học vừa ăn cơm vừa nói chuyện."
    ]
   }
  ],
  "qs": [
   {
    "q": "洗手间 在 哪儿？|xǐshǒujiān zài nǎr?|Trong bài 1, nhà vệ sinh ở đâu?",
    "o": [
     "二 楼 的 左边|èr lóu de zuǒbian",
     "二 楼 的 右边|èr lóu de yòubian",
     "一 楼|yī lóu"
    ],
    "e": [
     0,
     1
    ]
   },
   {
    "q": "||Trong bài 2, dưới bàn có gì?",
    "o": [
     "一 个 手机|yí ge shǒujī",
     "一 个 书包|yí ge shūbāo",
     "很 多 衣服|hěn duō yīfu"
    ],
    "e": [
     1,
     1
    ]
   },
   {
    "q": "教学楼 的 东边 是 什么？|jiàoxuélóu de dōngbian shì shénme?|Trong bài 3, phía đông tòa nhà dạy học là gì?",
    "o": [
     "小学|xiǎoxué",
     "中学|zhōngxué",
     "大学|dàxué"
    ],
    "e": [
     2,
     1
    ]
   },
   {
    "q": "中午 他们 一边 吃饭， 一边 做 什么？|zhōngwǔ tāmen yìbiān chīfàn, yìbiān zuò shénme?|Trong bài 3, buổi trưa họ vừa ăn vừa làm gì?",
    "o": [
     "说话|shuōhuà",
     "看 书|kàn shū",
     "喝 茶|hē chá"
    ],
    "e": [
     2,
     4
    ]
   }
  ]
 },
 "12": {
  "texts": [
   {
    "t": "Bạn từ đâu đến",
    "hz": "你从哪儿来",
    "lines": [
     "A|你 从 哪儿 来？|nǐ cóng nǎr lái?|Bạn từ đâu đến đấy?",
     "B|我 从 学校 来。 你 去 哪儿？|wǒ cóng xuéxiào lái. nǐ qù nǎr?|Mình từ trường đến. Bạn đi đâu?",
     "A|我 要 回家。|wǒ yào huíjiā.|Mình phải về nhà.",
     "B|你 怎么 回去？|nǐ zěnme huíqu?|Bạn về bằng cách nào?",
     "A|我 走路 回去。 你 来 过 我 家 吗？|wǒ zǒulù huíqu. nǐ lái guo wǒ jiā ma?|Mình đi bộ về. Bạn đến nhà mình bao giờ chưa?",
     "B|没有 来 过。|méiyǒu lái guo.|Chưa đến bao giờ.",
     "A|你 跟 我 来 吧， 我们 走！|nǐ gēn wǒ lái ba, wǒmen zǒu!|Bạn đi cùng mình đi, chúng mình đi nào!"
    ]
   },
   {
    "t": "Mời vào",
    "hz": "请进来",
    "lines": [
     "A|你们 到 了！ 请 进来 坐！|nǐmen dào le! qǐng jìnlai zuò!|Các bạn đến rồi! Mời vào ngồi!",
     "B|谢谢！ 你 爸爸 出去 了 吗？|xièxie! nǐ bàba chūqu le ma?|Cảm ơn! Bố bạn ra ngoài rồi à?",
     "A|他 出去 了， 一会儿 回来。|tā chūqu le, yíhuìr huílai.|Bố mình ra ngoài rồi, lát nữa về.",
     "B|你 弟弟 呢？|nǐ dìdi ne?|Còn em trai bạn?",
     "A|他 在 里边。 你们 先 进去 看 电视 吧。|tā zài lǐbian. nǐmen xiān jìnqu kàn diànshì ba.|Em ấy ở bên trong. Các bạn vào xem ti vi trước đi."
    ]
   },
   {
    "t": "Đi học về",
    "hz": "放学回家",
    "lines": [
     "|早上 七 点， 我 走路 来到 学校。|zǎoshang qī diǎn, wǒ zǒulù láidào xuéxiào.|Bảy giờ sáng, tôi đi bộ đến trường.",
     "|老师 进来 了， 我们 都 站 起来。|lǎoshī jìnlai le, wǒmen dōu zhàn qǐlai.|Cô giáo vào, chúng tôi đều đứng dậy.",
     "|老师 说： 请 坐下。|lǎoshī shuō: qǐng zuòxia.|Cô nói: Mời ngồi xuống.",
     "|下午 四 点， 我 从 学校 回到 家里。|xiàwǔ sì diǎn, wǒ cóng xuéxiào huídào jiālǐ.|Bốn giờ chiều, tôi từ trường về đến nhà.",
     "|弟弟 从 房间 里 跑 出来， 说： 哥哥， 你 回来 了！|dìdi cóng fángjiān li pǎo chūlai, shuō: gēge, nǐ huílai le!|Em trai từ trong phòng chạy ra nói: Anh về rồi!"
    ]
   }
  ],
  "qs": [
   {
    "q": "||Trong bài 1, A về nhà bằng cách nào?",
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
    "q": "||Trong bài 1, B đã đến nhà A bao giờ chưa?",
    "o": [
     "没有 来 过|méiyǒu lái guo",
     "来 过 一 次|lái guo yí cì",
     "来 过 两 次|lái guo liǎng cì"
    ],
    "e": [
     0,
     5
    ]
   },
   {
    "q": "||Trong bài 2, bố của A đâu rồi?",
    "o": [
     "出去 了|chūqu le",
     "在 里边|zài lǐbian",
     "在 学校|zài xuéxiào"
    ],
    "e": [
     1,
     2
    ]
   },
   {
    "q": "谁 从 房间 里 跑 出来？|shéi cóng fángjiān li pǎo chūlai?|Trong bài 3, ai từ trong phòng chạy ra?",
    "o": [
     "弟弟|dìdi",
     "老师|lǎoshī",
     "同学|tóngxué"
    ],
    "e": [
     2,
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
     "A|我 想 去 北京。|wǒ xiǎng qù Běijīng.|Mình muốn đi Bắc Kinh.",
     "B|北京 很 远。 你 怎么 去？ 坐 火车 吗？|Běijīng hěn yuǎn. nǐ zěnme qù? zuò huǒchē ma?|Bắc Kinh xa lắm. Bạn đi bằng gì? Đi tàu hỏa à?",
     "A|不， 我 坐 飞机。 你 看， 机票 在 我 的 手机 里。|bù, wǒ zuò fēijī. nǐ kàn, jīpiào zài wǒ de shǒujī li.|Không, mình đi máy bay. Bạn xem, vé máy bay ở trong điện thoại mình.",
     "B|你 怎么 去 机场？|nǐ zěnme qù jīchǎng?|Bạn ra sân bay bằng cách nào?",
     "A|我 打车 去。|wǒ dǎchē qù.|Mình bắt taxi đi.",
     "B|我 会 开车， 你 坐 我 的 车 去 吧！|wǒ huì kāichē, nǐ zuò wǒ de chē qù ba!|Mình biết lái xe, bạn đi xe mình nhé!"
    ]
   },
   {
    "t": "Mua vé",
    "hz": "买票",
    "lines": [
     "A|请问， 车站 在 哪儿？ 我 想 买 车票。|qǐngwèn, chēzhàn zài nǎr? wǒ xiǎng mǎi chēpiào.|Xin hỏi, bến xe ở đâu? Tôi muốn mua vé xe.",
     "B|你 看 地图， 车站 在 这边， 在 路口 的 左边。|nǐ kàn dìtú, chēzhàn zài zhèbian, zài lùkǒu de zuǒbian.|Bạn xem bản đồ, bến xe ở bên này, bên trái ngã tư.",
     "A|那 是 什么 地方？ 那边 人 很 多。|nà shì shénme dìfang? nàbian rén hěn duō.|Kia là chỗ nào? Bên đó đông người quá.",
     "B|那 是 大学。 你 要 看 吗？ 看 的 人 要 买 门票。|nà shì dàxué. nǐ yào kàn ma? kàn de rén yào mǎi ménpiào.|Kia là trường đại học. Bạn muốn xem không? Vào xem phải mua vé vào cửa.",
     "A|一 个 人 的 票 多少 钱？|yí ge rén de piào duōshao qián?|Vé một người bao nhiêu tiền?",
     "B|十 块 钱。|shí kuài qián.|Mười tệ."
    ]
   },
   {
    "t": "Trên đường đi học",
    "hz": "路上",
    "lines": [
     "|我 家 在 学校 的 东边， 很 远。|wǒ jiā zài xuéxiào de dōngbian, hěn yuǎn.|Nhà tôi ở phía đông trường, rất xa.",
     "|早上 爸爸 开车， 我 和 妹妹 上车。|zǎoshang bàba kāichē, wǒ hé mèimei shàngchē.|Buổi sáng bố lái xe, tôi và em gái lên xe.",
     "|马路 上 汽车 很 多， 路上 的 人 也 很 多。|mǎlù shang qìchē hěn duō, lùshang de rén yě hěn duō.|Trên đường phố nhiều ô tô, người trên đường cũng đông.",
     "|在 车上 我 和 妹妹 看 书。|zài chēshang wǒ hé mèimei kàn shū.|Trên xe tôi và em gái đọc sách.",
     "|妹妹 在 路口 下车， 我 在 车站 下车。|mèimei zài lùkǒu xiàchē, wǒ zài chēzhàn xiàchē.|Em gái xuống ở ngã tư, tôi xuống ở bến xe."
    ]
   },
   {
    "t": "Bạn là người nước nào",
    "hz": "你是哪国人",
    "lines": [
     "A|你 是 哪 国 人？|nǐ shì nǎ guó rén?|Bạn là người nước nào?",
     "B|我 是 中国 人。 你 从 哪 个 国家 来？|wǒ shì Zhōngguó rén. nǐ cóng nǎ ge guójiā lái?|Mình là người Trung Quốc. Bạn đến từ nước nào?",
     "A|我 从 国外 来， 我 想 学 中文。|wǒ cóng guówài lái, wǒ xiǎng xué Zhōngwén.|Mình từ nước ngoài đến, mình muốn học tiếng Trung.",
     "B|你 来 中国 的 时候， 飞机 飞 了 几 个 小时？|nǐ lái Zhōngguó de shíhou, fēijī fēi le jǐ ge xiǎoshí?|Lúc bạn đến Trung Quốc, máy bay bay mấy tiếng?",
     "A|四 个 小时。 你 有 外国 朋友 吗？|sì ge xiǎoshí. nǐ yǒu wàiguó péngyou ma?|Bốn tiếng. Bạn có bạn người nước ngoài không?",
     "B|没有， 你 是 第 一 个！|méiyǒu, nǐ shì dì yī ge!|Chưa có, bạn là người đầu tiên!"
    ]
   },
   {
    "t": "Ngày mai mấy giờ đi",
    "hz": "明天几点走",
    "lines": [
     "A|明天 我们 几 点 走？|míngtiān wǒmen jǐ diǎn zǒu?|Ngày mai chúng ta mấy giờ đi?",
     "B|早上 八 点。|zǎoshang bā diǎn.|Tám giờ sáng.",
     "A|地点 呢？|dìdiǎn ne?|Còn địa điểm?",
     "B|在 学校 门口， 我们 坐 汽车 去。|zài xuéxiào ménkǒu, wǒmen zuò qìchē qù.|Ở cổng trường, chúng ta đi ô tô.",
     "A|好， 我 记住 了。|hǎo, wǒ jìzhù le.|Được, mình nhớ rồi."
    ]
   }
  ],
  "qs": [
   {
    "q": "他 怎么 去 北京？|tā zěnme qù Běijīng?|Trong bài 1, A đi Bắc Kinh bằng gì?",
    "o": [
     "坐 飞机|zuò fēijī",
     "坐 火车|zuò huǒchē",
     "开车|kāichē"
    ],
    "e": [
     0,
     2
    ]
   },
   {
    "q": "一 个 人 的 票 多少 钱？|yí ge rén de piào duōshao qián?|Trong bài 2, vé một người bao nhiêu tiền?",
    "o": [
     "十 块|shí kuài",
     "五 块|wǔ kuài",
     "二十 块|èrshí kuài"
    ],
    "e": [
     1,
     5
    ]
   },
   {
    "q": "妹妹 在 哪儿 下车？|mèimei zài nǎr xiàchē?|Trong bài 3, em gái xuống xe ở đâu?",
    "o": [
     "路口|lùkǒu",
     "车站|chēzhàn",
     "机场|jīchǎng"
    ],
    "e": [
     2,
     4
    ]
   },
   {
    "q": "明天 他们 几 点 走？|míngtiān tāmen jǐ diǎn zǒu?|Trong bài 5, ngày mai họ mấy giờ đi?",
    "o": [
     "八 点|bā diǎn",
     "七 点|qī diǎn",
     "四 点|sì diǎn"
    ],
    "e": [
     4,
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
     "A|您 好！ 您 想 买 什么？|nín hǎo! nín xiǎng mǎi shénme?|Chào bác! Bác muốn mua gì ạ?",
     "B|我 想 买 水果。 这 个 多少 钱？|wǒ xiǎng mǎi shuǐguǒ. zhè ge duōshao qián?|Tôi muốn mua hoa quả. Quả này bao nhiêu tiền?",
     "A|五 块 三 毛。|wǔ kuài sān máo.|Năm tệ ba hào.",
     "B|太 贵 了！ 有 别的 吗？|tài guì le! yǒu biéde ma?|Đắt quá! Có loại khác không?",
     "A|有， 那 个 四 块。|yǒu, nà ge sì kuài.|Có, quả kia bốn tệ.",
     "B|好， 我 买 三 个。 给 你 钱。|hǎo, wǒ mǎi sān ge. gěi nǐ qián.|Được, tôi mua ba quả. Gửi tiền."
    ]
   },
   {
    "t": "Tìm túi",
    "hz": "找包",
    "lines": [
     "A|你 在 找 什么？|nǐ zài zhǎo shénme?|Bạn đang tìm gì?",
     "B|我 找 我 的 包， 包 里 有 很 多 有用 的 东西。|wǒ zhǎo wǒ de bāo, bāo li yǒu hěn duō yǒuyòng de dōngxi.|Mình tìm túi của mình, trong túi có nhiều thứ có ích.",
     "A|你 看， 地上 的 包 是 你 的 吗？|nǐ kàn, dìshang de bāo shì nǐ de ma?|Bạn xem, cái túi dưới đất là của bạn à?",
     "B|是！ 我 找到 了， 谢谢 你！|shì! wǒ zhǎodào le, xièxie nǐ!|Đúng rồi! Mình tìm thấy rồi, cảm ơn bạn!",
     "A|不客气。 我 能 用 你 的 手机 吗？ 我 的 没有 电 了。|búkèqi. wǒ néng yòng nǐ de shǒujī ma? wǒ de méiyǒu diàn le.|Đừng khách sáo. Mình dùng điện thoại của bạn được không? Của mình hết pin rồi.",
     "B|能， 给 你。|néng, gěi nǐ.|Được, đưa bạn này."
    ]
   },
   {
    "t": "Quà cho mẹ",
    "hz": "送妈妈花",
    "lines": [
     "|今天 下午 我 去 了 商场 和 书店。|jīntiān xiàwǔ wǒ qù le shāngchǎng hé shūdiàn.|Chiều nay tôi đi trung tâm thương mại và hiệu sách.",
     "|我 在 商场 买 了 一 个 杯子， 花 了 二十 元。|wǒ zài shāngchǎng mǎi le yí ge bēizi, huā le èrshí yuán.|Tôi mua một cái cốc ở trung tâm thương mại, hết hai mươi đồng.",
     "|我 在 书店 买 了 一 本 妈妈 喜欢 的 书。|wǒ zài shūdiàn mǎi le yì běn māma xǐhuan de shū.|Tôi mua ở hiệu sách một quyển sách mẹ thích.",
     "|明天 是 妈妈 的 生日， 我 要 送 妈妈 花。|míngtiān shì māma de shēngrì, wǒ yào sòng māma huā.|Ngày mai là sinh nhật mẹ, tôi sẽ tặng hoa cho mẹ.",
     "|我 的 东西 太 多 了， 弟弟 也 来 拿。|wǒ de dōngxi tài duō le, dìdi yě lái ná.|Đồ của tôi nhiều quá, em trai cũng đến cầm giúp."
    ]
   },
   {
    "t": "Hỏi đường",
    "hz": "问路",
    "lines": [
     "A|请问， 图书馆 在 哪儿？|qǐngwèn, túshūguǎn zài nǎr?|Xin hỏi, thư viện ở đâu?",
     "B|在 医院 的 后边。|zài yīyuàn de hòubian.|Ở phía sau bệnh viện.",
     "A|医院 在 哪儿？|yīyuàn zài nǎr?|Bệnh viện ở đâu?",
     "B|你 看， 前边 有 一 个 电影院， 电影院 的 旁边 是 医院。|nǐ kàn, qiánbian yǒu yí ge diànyǐngyuàn, diànyǐngyuàn de pángbiān shì yīyuàn.|Bạn nhìn kìa, phía trước có một rạp chiếu phim, bên cạnh rạp là bệnh viện.",
     "A|谢谢！ 这边 有 商店 和 饭店 吗？|xièxie! zhèbian yǒu shāngdiàn hé fàndiàn ma?|Cảm ơn! Bên này có cửa hàng và quán ăn không?",
     "B|有， 都 在 学校 门口。|yǒu, dōu zài xuéxiào ménkǒu.|Có, đều ở cổng trường."
    ]
   }
  ],
  "qs": [
   {
    "q": "||Trong bài 1, khách mua loại giá bao nhiêu một quả?",
    "o": [
     "四 块|sì kuài",
     "五 块 三 毛|wǔ kuài sān máo",
     "三 块|sān kuài"
    ],
    "e": [
     0,
     4
    ]
   },
   {
    "q": "||Trong bài 2, túi của B ở đâu?",
    "o": [
     "地上|dìshang",
     "桌子 上|zhuōzi shang",
     "床 上|chuáng shang"
    ],
    "e": [
     1,
     2
    ]
   },
   {
    "q": "他 要 送 妈妈 什么？|tā yào sòng māma shénme?|Trong bài 3, người kể sẽ tặng mẹ gì?",
    "o": [
     "花|huā",
     "面包|miànbāo",
     "手机|shǒujī"
    ],
    "e": [
     2,
     3
    ]
   },
   {
    "q": "图书馆 在 哪儿？|túshūguǎn zài nǎr?|Trong bài 4, thư viện ở đâu?",
    "o": [
     "医院 的 后边|yīyuàn de hòubian",
     "电影院 的 旁边|diànyǐngyuàn de pángbiān",
     "学校 门口|xuéxiào ménkǒu"
    ],
    "e": [
     3,
     1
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
     "A|我 爱 唱歌， 也 爱 看 电影。|wǒ ài chànggē, yě ài kàn diànyǐng.|Mình thích hát, cũng thích xem phim.",
     "B|中国 电影 好看 吗？|Zhōngguó diànyǐng hǎokàn ma?|Phim Trung Quốc có hay không?",
     "A|很 好看。 今天 休息， 我们 去 电影院 吧。|hěn hǎokàn. jīntiān xiūxi, wǒmen qù diànyǐngyuàn ba.|Rất hay. Hôm nay nghỉ, chúng ta đi rạp chiếu phim đi.",
     "B|太 好 了！ 几 点 去？|tài hǎo le! jǐ diǎn qù?|Hay quá! Mấy giờ đi?",
     "A|下午 三 点。|xiàwǔ sān diǎn.|Ba giờ chiều."
    ]
   },
   {
    "t": "Nói đùa thôi",
    "hz": "我开玩笑呢",
    "lines": [
     "A|你 唱 的 歌 很 好听！|nǐ chàng de gē hěn hǎotīng!|Bạn hát hay lắm!",
     "B|谢谢！ 我 是 在 网上 学 的。|xièxie! wǒ shì zài wǎngshang xué de.|Cảm ơn! Mình học trên mạng đấy.",
     "A|你 会 打 球 吗？|nǐ huì dǎ qiú ma?|Bạn biết chơi bóng không?",
     "B|会。 你 的 球 很 好， 给 我 吧！|huì. nǐ de qiú hěn hǎo, gěi wǒ ba!|Biết. Quả bóng của bạn đẹp đấy, cho mình đi!",
     "A|不 能 给 你， 这 是 我 爸爸 送 我 的。|bù néng gěi nǐ, zhè shì wǒ bàba sòng wǒ de.|Không cho bạn được, quả này bố tặng mình.",
     "B|我 开玩笑 呢！|wǒ kāiwánxiào ne!|Mình đùa thôi mà!"
    ]
   },
   {
    "t": "Ngày nghỉ",
    "hz": "放假了",
    "lines": [
     "|放假 了， 我 不 去 学校， 在家 休息。|fàngjià le, wǒ bú qù xuéxiào, zàijiā xiūxi.|Được nghỉ rồi, tôi không đến trường, nghỉ ngơi ở nhà.",
     "|上午 我 上网， 下午 和 朋友 出去 玩儿。|shàngwǔ wǒ shàngwǎng, xiàwǔ hé péngyou chūqu wánr.|Buổi sáng tôi lên mạng, buổi chiều ra ngoài chơi với bạn.",
     "|晚上 弟弟 唱歌， 很 好玩儿， 我们 都 笑 了。|wǎnshang dìdi chànggē, hěn hǎowánr, wǒmen dōu xiào le.|Buổi tối em trai hát, vui lắm, chúng tôi đều cười.",
     "|十 点 弟弟 睡 了， 十一 点 我 也 去 睡觉。|shí diǎn dìdi shuì le, shíyī diǎn wǒ yě qù shuìjiào.|Mười giờ em trai ngủ, mười một giờ tôi cũng đi ngủ."
    ]
   }
  ],
  "qs": [
   {
    "q": "今天 下午 他们 去 哪儿？|jīntiān xiàwǔ tāmen qù nǎr?|Trong bài 1, chiều nay họ đi đâu?",
    "o": [
     "电影院|diànyǐngyuàn",
     "图书馆|túshūguǎn",
     "商场|shāngchǎng"
    ],
    "e": [
     0,
     4
    ]
   },
   {
    "q": "||Trong bài 2, B học hát ở đâu?",
    "o": [
     "网上|wǎngshang",
     "学校|xuéxiào",
     "电影院|diànyǐngyuàn"
    ],
    "e": [
     1,
     1
    ]
   },
   {
    "q": "||Trong bài 2, ai tặng A quả bóng?",
    "o": [
     "爸爸|bàba",
     "妈妈|māma",
     "弟弟|dìdi"
    ],
    "e": [
     1,
     4
    ]
   },
   {
    "q": "弟弟 几 点 睡？|dìdi jǐ diǎn shuì?|Trong bài 3, em trai ngủ lúc mấy giờ?",
    "o": [
     "十 点|shí diǎn",
     "十一 点|shíyī diǎn",
     "九 点|jiǔ diǎn"
    ],
    "e": [
     2,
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
    "t": "Chuẩn bị họp",
    "hz": "准备开会",
    "lines": [
     "A|下午 两 点 开会， 你 能 来 帮忙 吗？|xiàwǔ liǎng diǎn kāihuì, nǐ néng lái bāngmáng ma?|Hai giờ chiều họp, bạn đến giúp được không?",
     "B|能。 要 我 干 什么？|néng. yào wǒ gàn shénme?|Được. Cần mình làm gì?",
     "A|请 你 打开 电脑， 关上 门。|qǐng nǐ dǎkāi diànnǎo, guānshang mén.|Bạn mở máy tính, đóng cửa lại giúp mình.",
     "B|好。 这些 书 放 在 哪儿？|hǎo. zhèxiē shū fàng zài nǎr?|Được. Những quyển sách này để ở đâu?",
     "A|放 在 桌子 上 吧。 你 有 事 吗？|fàng zài zhuōzi shang ba. nǐ yǒu shì ma?|Để trên bàn đi. Bạn có việc gì không?",
     "B|没有 事， 我 在 这边 等 他们 来。|méiyǒu shì, wǒ zài zhèbian děng tāmen lái.|Không có việc gì, mình ở bên này đợi họ đến."
    ]
   },
   {
    "t": "Giúp mẹ",
    "hz": "帮妈妈",
    "lines": [
     "|今天 妈妈 工作 到 晚上 七 点 半。|jīntiān māma gōngzuò dào wǎnshang qī diǎn bàn.|Hôm nay mẹ làm việc đến bảy rưỡi tối.",
     "|我 放学 回家， 帮 妈妈 准备 晚饭。|wǒ fàngxué huíjiā, bāng māma zhǔnbèi wǎnfàn.|Tôi tan học về nhà, giúp mẹ chuẩn bị bữa tối.",
     "|弟弟 也 来 帮忙， 他 洗 水果。|dìdi yě lái bāngmáng, tā xǐ shuǐguǒ.|Em trai cũng đến giúp, em rửa hoa quả.",
     "|饭 做 好 了， 我们 等 妈妈 回来。|fàn zuò hǎo le, wǒmen děng māma huílai.|Cơm nấu xong, chúng tôi đợi mẹ về.",
     "|八 点， 妈妈 开 门 进来 了， 她 说： 太 好 了， 谢谢 你们！|bā diǎn, māma kāi mén jìnlai le, tā shuō: tài hǎo le, xièxie nǐmen!|Tám giờ, mẹ mở cửa vào, mẹ nói: Tuyệt quá, cảm ơn các con!"
    ]
   },
   {
    "t": "Dậy đi",
    "hz": "你起来吧",
    "lines": [
     "A|九 点 了， 你 怎么 不 起？|jiǔ diǎn le, nǐ zěnme bù qǐ?|Chín giờ rồi, sao con chưa dậy?",
     "B|我 不 想 动。|wǒ bù xiǎng dòng.|Con không muốn cử động.",
     "A|我 教 你 一 个 动作。|wǒ jiāo nǐ yí ge dòngzuò.|Mẹ dạy con một động tác.",
     "B|什么 动作？|shénme dòngzuò?|Động tác gì ạ?",
     "A|电视 开 着， 你 先 下 床， 去 关 电视！|diànshì kāi zhe, nǐ xiān xià chuáng, qù guān diànshì!|Ti vi đang bật, con xuống giường trước, rồi đi tắt ti vi!"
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
    "q": "这些 书 放 在 哪儿？|zhèxiē shū fàng zài nǎr?|Trong bài 2, những quyển sách để ở đâu?",
    "o": [
     "桌子 上|zhuōzi shang",
     "地上|dìshang",
     "包 里|bāo li"
    ],
    "e": [
     1,
     4
    ]
   },
   {
    "q": "弟弟 做 什么？|dìdi zuò shénme?|Trong bài 3, em trai làm gì?",
    "o": [
     "洗 水果|xǐ shuǐguǒ",
     "洗 衣服|xǐ yīfu",
     "做 饭|zuò fàn"
    ],
    "e": [
     2,
     2
    ]
   },
   {
    "q": "||Trong bài 4, A bảo B đi làm gì?",
    "o": [
     "关 电视|guān diànshì",
     "开 电视|kāi diànshì",
     "吃 早饭|chī zǎofàn"
    ],
    "e": [
     3,
     4
    ]
   }
  ]
 },
 "17": {
  "texts": [
   {
    "t": "Bạn có quen cô ấy không",
    "hz": "你认识她吗",
    "lines": [
     "A|你 看见 那 个 女生 了 吗？|nǐ kànjiàn nà ge nǚshēng le ma?|Bạn có nhìn thấy bạn nữ kia không?",
     "B|看见 了， 我 认识 她。|kànjiàn le, wǒ rènshi tā.|Thấy rồi, mình quen bạn ấy.",
     "A|她 叫 什么 名字？|tā jiào shénme míngzi?|Bạn ấy tên là gì?",
     "B|我 不 能 告诉 你， 你 去 问 她 吧。|wǒ bù néng gàosu nǐ, nǐ qù wèn tā ba.|Mình không nói cho bạn được, bạn đi hỏi bạn ấy đi.",
     "A|你 能 给 我 介绍 吗？|nǐ néng gěi wǒ jièshào ma?|Bạn giới thiệu giúp mình được không?",
     "B|好， 明天 下午 两 点， 我们 在 图书馆 见面。|hǎo, míngtiān xiàwǔ liǎng diǎn, wǒmen zài túshūguǎn jiànmiàn.|Được, hai giờ chiều mai chúng ta gặp nhau ở thư viện.",
     "A|太 好 了， 明天 见！|tài hǎo le, míngtiān jiàn!|Hay quá, mai gặp nhé!"
    ]
   },
   {
    "t": "Đi khám bệnh",
    "hz": "去看病",
    "lines": [
     "A|你 怎么 了？ 我 叫 你， 你 没有 听见 吗？|nǐ zěnme le? wǒ jiào nǐ, nǐ méiyǒu tīngjiàn ma?|Bạn sao thế? Mình gọi bạn, bạn không nghe thấy à?",
     "B|对不起， 我 没有 听到。 我 想 去 看病。|duìbuqǐ, wǒ méiyǒu tīngdào. wǒ xiǎng qù kànbìng.|Xin lỗi, mình không nghe thấy. Mình muốn đi khám bệnh.",
     "A|你 知道 医院 在 哪儿 吗？|nǐ zhīdào yīyuàn zài nǎr ma?|Bạn biết bệnh viện ở đâu không?",
     "B|知道， 在 书店 的 旁边。|zhīdào, zài shūdiàn de pángbiān.|Biết, ở bên cạnh hiệu sách.",
     "A|你 先 喝 水， 我 打车 送 你 去。|nǐ xiān hē shuǐ, wǒ dǎchē sòng nǐ qù.|Bạn uống nước đã, mình bắt taxi đưa bạn đi."
    ]
   },
   {
    "t": "Gặp lại bạn cũ",
    "hz": "我的小学同学",
    "lines": [
     "|昨天 我 在 书店 看到 了 一 个 女生。|zuótiān wǒ zài shūdiàn kàndào le yí ge nǚshēng.|Hôm qua tôi nhìn thấy một bạn nữ ở hiệu sách.",
     "|我 觉得 我 认识 她， 不 记得 她 的 名字。|wǒ juéde wǒ rènshi tā, bú jìde tā de míngzi.|Tôi thấy mình quen bạn ấy, nhưng không nhớ tên.",
     "|她 也 看见 我 了， 她 说： 你 是 我 的 小学 同学！|tā yě kànjiàn wǒ le, tā shuō: nǐ shì wǒ de xiǎoxué tóngxué!|Bạn ấy cũng thấy tôi, bạn nói: Cậu là bạn học tiểu học của tớ!",
     "|我 听 她 说 了 很 多 话。|wǒ tīng tā shuō le hěn duō huà.|Tôi nghe bạn ấy kể rất nhiều chuyện.",
     "|她 得到 了 一 个 好 工作， 在 医院 上班。|tā dédào le yí ge hǎo gōngzuò, zài yīyuàn shàngbān.|Bạn ấy có được một công việc tốt, đi làm ở bệnh viện."
    ]
   }
  ],
  "qs": [
   {
    "q": "明天 他们 在 哪儿 见面？|míngtiān tāmen zài nǎr jiànmiàn?|Trong bài 1, ngày mai họ gặp nhau ở đâu?",
    "o": [
     "图书馆|túshūguǎn",
     "学校|xuéxiào",
     "书店|shūdiàn"
    ],
    "e": [
     0,
     5
    ]
   },
   {
    "q": "||Trong bài 2, B muốn làm gì?",
    "o": [
     "去 看病|qù kànbìng",
     "去 书店|qù shūdiàn",
     "打电话|dǎ diànhuà"
    ],
    "e": [
     1,
     1
    ]
   },
   {
    "q": "他 在 哪儿 看到 了 那 个 女生？|tā zài nǎr kàndào le nà ge nǚshēng?|Trong bài 3, người kể nhìn thấy bạn nữ ở đâu?",
    "o": [
     "书店|shūdiàn",
     "医院|yīyuàn",
     "小学|xiǎoxué"
    ],
    "e": [
     2,
     0
    ]
   },
   {
    "q": "那 个 女生 在 哪儿 上班？|nà ge nǚshēng zài nǎr shàngbān?|Trong bài 3, bạn nữ đi làm ở đâu?",
    "o": [
     "医院|yīyuàn",
     "学校|xuéxiào",
     "商场|shāngchǎng"
    ],
    "e": [
     2,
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
     "B|不 大， 很 干净， 比 我 的 老 房子 好。|bú dà, hěn gānjìng, bǐ wǒ de lǎo fángzi hǎo.|Không to, rất sạch, tốt hơn nhà cũ của mình.",
     "A|新 房子 比 老 房子 贵 吗？|xīn fángzi bǐ lǎo fángzi guì ma?|Nhà mới có đắt hơn nhà cũ không?",
     "B|贵 很 多。|guì hěn duō.|Đắt hơn nhiều.",
     "A|房间 里 冷 吗？|fángjiān li lěng ma?|Trong phòng có lạnh không?",
     "B|不 冷 也 不 热。 你 来 我 家 玩儿 吧。|bù lěng yě bú rè. nǐ lái wǒ jiā wánr ba.|Không lạnh cũng không nóng. Bạn đến nhà mình chơi đi.",
     "A|行！ 你 真 好！|xíng! nǐ zhēn hǎo!|Được! Bạn tốt thật!"
    ]
   },
   {
    "t": "Máy tính hỏng rồi",
    "hz": "电脑坏了",
    "lines": [
     "A|我 的 电脑 坏 了， 太 慢 了。|wǒ de diànnǎo huài le, tài màn le.|Máy tính của mình hỏng rồi, chậm quá.",
     "B|你 看， 这 个 白 的 很 好， 比 你 的 快。|nǐ kàn, zhè ge bái de hěn hǎo, bǐ nǐ de kuài.|Bạn xem, cái màu trắng này tốt, nhanh hơn cái của bạn.",
     "A|重 吗？|zhòng ma?|Có nặng không?",
     "B|不 重， 很 小。|bú zhòng, hěn xiǎo.|Không nặng, rất nhỏ.",
     "A|我 觉得 这 个 比 那 个 贵。|wǒ juéde zhè ge bǐ nà ge guì.|Mình thấy cái này đắt hơn cái kia.",
     "B|不对， 你 看 错 了， 钱 是 一样 的。|búduì, nǐ kàn cuò le, qián shì yíyàng de.|Không đúng, bạn xem nhầm rồi, giá như nhau."
    ]
   },
   {
    "t": "Bận hơn tôi",
    "hz": "他比我忙",
    "lines": [
     "A|你 今天 忙 吗？|nǐ jīntiān máng ma?|Hôm nay bạn có bận không?",
     "B|很 忙， 也 很 累。 你 哥哥 呢？|hěn máng, yě hěn lèi. nǐ gēge ne?|Rất bận, cũng rất mệt. Còn anh trai bạn?",
     "A|他 比 我 忙， 他 明天 有 一 个 重要 的 考试。|tā bǐ wǒ máng, tā míngtiān yǒu yí ge zhòngyào de kǎoshì.|Anh ấy bận hơn mình, ngày mai anh có một kỳ thi quan trọng.",
     "B|他 在 哪 个 大学？|tā zài nǎ ge dàxué?|Anh ấy học đại học nào?",
     "A|北京 大学。|Běijīng dàxué.|Đại học Bắc Kinh.",
     "B|那 个 大学 很 有名！ 考试 难 吗？|nà ge dàxué hěn yǒumíng! kǎoshì nán ma?|Trường đó rất nổi tiếng! Thi có khó không?",
     "A|难， 他 说 比 去年 的 难。|nán, tā shuō bǐ qùnián de nán.|Khó, anh ấy nói khó hơn năm ngoái."
    ]
   },
   {
    "t": "Hai người bạn",
    "hz": "两个朋友",
    "lines": [
     "|我 有 两 个 好 朋友， 一 个 高， 一 个 不 高。|wǒ yǒu liǎng ge hǎo péngyou, yí ge gāo, yí ge bù gāo.|Tôi có hai người bạn thân, một người cao, một người không cao.",
     "|高 的 朋友 汉语 不 差， 说话 很 快。|gāo de péngyou Hànyǔ bú chà, shuōhuà hěn kuài.|Người bạn cao tiếng Hán không kém, nói rất nhanh.",
     "|不 高 的 朋友 比 我 大 一 岁， 他 说 的 话 都 很 对。|bù gāo de péngyou bǐ wǒ dà yí suì, tā shuō de huà dōu hěn duì.|Người bạn không cao hơn tôi một tuổi, cậu ấy nói gì cũng đúng.",
     "|他们 的 爱好 一样， 都 喜欢 打球。|tāmen de àihào yíyàng, dōu xǐhuan dǎqiú.|Sở thích của họ giống nhau, đều thích chơi bóng."
    ]
   }
  ],
  "qs": [
   {
    "q": "新 房子 大 吗？|xīn fángzi dà ma?|Trong bài 1, nhà mới có to không?",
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
    "q": "哪 个 电脑 快？|nǎ ge diànnǎo kuài?|Trong bài 2, máy tính nào nhanh hơn?",
    "o": [
     "白 的|bái de",
     "老 的|lǎo de",
     "一样 快|yíyàng kuài"
    ],
    "e": [
     1,
     1
    ]
   },
   {
    "q": "哥哥 明天 有 什么？|gēge míngtiān yǒu shénme?|Trong bài 3, ngày mai anh trai có gì?",
    "o": [
     "考试|kǎoshì",
     "工作|gōngzuò",
     "电影|diànyǐng"
    ],
    "e": [
     2,
     2
    ]
   },
   {
    "q": "他们 都 喜欢 什么？|tāmen dōu xǐhuan shénme?|Trong bài 4, họ đều thích gì?",
    "o": [
     "打球|dǎqiú",
     "唱歌|chànggē",
     "上网|shàngwǎng"
    ],
    "e": [
     3,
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
     "A|别 去 上班 了， 我 帮 你 请假。|bié qù shàngbān le, wǒ bāng nǐ qǐngjià.|Đừng đi làm nữa, mình xin nghỉ giúp bạn.",
     "B|谢谢 你！|xièxie nǐ!|Cảm ơn bạn!"
    ]
   },
   {
    "t": "Đừng giận",
    "hz": "别生气",
    "lines": [
     "A|你 怎么 了？ 生气 了 吗？|nǐ zěnme le? shēngqì le ma?|Bạn sao thế? Giận rồi à?",
     "B|弟弟 用 我 的 手机， 手机 坏 了。|dìdi yòng wǒ de shǒujī, shǒujī huài le.|Em trai dùng điện thoại của mình, hỏng mất rồi.",
     "A|别 生气， 他 很 小， 不 知道 怎么 用。|bié shēngqì, tā hěn xiǎo, bù zhīdào zěnme yòng.|Đừng giận, em ấy còn nhỏ, không biết cách dùng.",
     "B|我 身上 没有 钱， 不 能 买 新 的。|wǒ shēnshang méiyǒu qián, bù néng mǎi xīn de.|Trên người mình không có tiền, không mua cái mới được.",
     "A|我 有 一 个 老 手机， 给 你 用 吧。|wǒ yǒu yí ge lǎo shǒujī, gěi nǐ yòng ba.|Mình có một cái điện thoại cũ, cho bạn dùng đi.",
     "B|谢谢， 我 不 生气 了！|xièxie, wǒ bù shēngqì le!|Cảm ơn, mình hết giận rồi!"
    ]
   },
   {
    "t": "Ngày mưa",
    "hz": "下雨天",
    "lines": [
     "|今天 天气 不 好， 风 很 大， 下午 下雨 了。|jīntiān tiānqì bù hǎo, fēng hěn dà, xiàwǔ xiàyǔ le.|Hôm nay thời tiết xấu, gió to, buổi chiều mưa.",
     "|弟弟 想 出去 玩儿， 妈妈 说： 外边 有 雨， 别 出去。|dìdi xiǎng chūqu wánr, māma shuō: wàibian yǒu yǔ, bié chūqu.|Em trai muốn ra ngoài chơi, mẹ nói: Bên ngoài có mưa, đừng ra ngoài.",
     "|弟弟 生气 了， 爸爸 说： 别 生气， 我们 看 电影 吧！|dìdi shēngqì le, bàba shuō: bié shēngqì, wǒmen kàn diànyǐng ba!|Em trai giận, bố nói: Đừng giận, chúng ta xem phim đi!",
     "|弟弟 高兴 地 笑 了。|dìdi gāoxìng de xiào le.|Em trai vui vẻ cười."
    ]
   },
   {
    "t": "Đi chơi núi",
    "hz": "去山上玩儿",
    "lines": [
     "A|你 看， 山 上 的 树 真 多！|nǐ kàn, shān shang de shù zhēn duō!|Bạn xem, trên núi nhiều cây thật!",
     "B|这边 的 花 也 很 好看， 我 想 拿 回家。|zhèbian de huā yě hěn hǎokàn, wǒ xiǎng ná huíjiā.|Hoa bên này cũng đẹp, mình muốn mang về nhà.",
     "A|别 拿！ 看 花 行， 拿 花 不 行。|bié ná! kàn huā xíng, ná huā bù xíng.|Đừng lấy! Ngắm hoa thì được, lấy hoa thì không.",
     "B|对不起， 我 记住 了。 你 的 病 好 了 吗？|duìbuqǐ, wǒ jìzhù le. nǐ de bìng hǎo le ma?|Xin lỗi, mình nhớ rồi. Bạn khỏi ốm chưa?",
     "A|好 了。 我们 去 洗 手， 准备 吃饭 吧。|hǎo le. wǒmen qù xǐ shǒu, zhǔnbèi chīfàn ba.|Khỏi rồi. Chúng ta đi rửa tay, chuẩn bị ăn cơm đi."
    ]
   }
  ],
  "qs": [
   {
    "q": "医生 说 要 做 什么？|yīshēng shuō yào zuò shénme?|Trong bài 1, bác sĩ bảo phải làm gì?",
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
    "q": "||Trong bài 2, ai đã dùng điện thoại của B?",
    "o": [
     "弟弟|dìdi",
     "妈妈|māma",
     "朋友|péngyou"
    ],
    "e": [
     1,
     1
    ]
   },
   {
    "q": "||Trong bài 3, vì sao mẹ bảo đừng ra ngoài?",
    "o": [
     "外边 有 雨|wàibian yǒu yǔ",
     "弟弟 生病 了|dìdi shēngbìng le",
     "外边 很 热|wàibian hěn rè"
    ],
    "e": [
     2,
     1
    ]
   },
   {
    "q": "他们 去 洗 什么？|tāmen qù xǐ shénme?|Trong bài 4, họ đi rửa gì?",
    "o": [
     "手|shǒu",
     "水果|shuǐguǒ",
     "杯子|bēizi"
    ],
    "e": [
     3,
     4
    ]
   }
  ]
 },
 "20": {
  "texts": [
   {
    "t": "Đang tìm điện thoại",
    "hz": "你正在干什么",
    "lines": [
     "A|你 正在 干什么？ 我们 要 走 了。|nǐ zhèngzài gànshénme? wǒmen yào zǒu le.|Bạn đang làm gì đấy? Chúng mình sắp đi rồi.",
     "B|我 正 找 手机 呢， 还 没 找到。|wǒ zhèng zhǎo shǒujī ne, hái méi zhǎodào.|Mình đang tìm điện thoại, vẫn chưa thấy.",
     "A|你 去 房间 再 找 一 次 吧。|nǐ qù fángjiān zài zhǎo yí cì ba.|Bạn vào phòng tìm lại một lần nữa đi.",
     "B|找到 了， 在 床 上！ 我们 要 打车 吗？|zhǎodào le, zài chuáng shang! wǒmen yào dǎchē ma?|Thấy rồi, ở trên giường! Chúng ta có cần bắt taxi không?",
     "A|不 远， 走路 去 就 行。|bù yuǎn, zǒulù qù jiù xíng.|Không xa, đi bộ là được."
    ]
   },
   {
    "t": "Quán quen",
    "hz": "你常来吗",
    "lines": [
     "A|你 常 来 这 个 饭店 吗？|nǐ cháng lái zhè ge fàndiàn ma?|Bạn hay đến quán này không?",
     "B|常常 来， 这儿 的 包子 很 好吃。|chángcháng lái, zhèr de bāozi hěn hǎochī.|Hay đến, bánh bao ở đây rất ngon.",
     "A|你 昨天 也 来 了 吗？|nǐ zuótiān yě lái le ma?|Hôm qua bạn cũng đến à?",
     "B|昨天 没 来， 我 太 忙 了。|zuótiān méi lái, wǒ tài máng le.|Hôm qua không đến, mình bận quá.",
     "A|你 还 想 吃 别的 吗？|nǐ hái xiǎng chī biéde ma?|Bạn còn muốn ăn món khác không?",
     "B|我 还 想 吃 面条儿。|wǒ hái xiǎng chī miàntiáor.|Mình còn muốn ăn mì."
    ]
   },
   {
    "t": "Chị gái tôi",
    "hz": "我姐姐",
    "lines": [
     "|我 姐姐 比 我 大 三 岁， 她 跟 我 一样 高。|wǒ jiějie bǐ wǒ dà sān suì, tā gēn wǒ yíyàng gāo.|Chị gái hơn tôi ba tuổi, chị cao bằng tôi.",
     "|从 星期 一 到 星期 五， 她 认真 地 工作， 常常 很 晚 回家。|cóng xīngqī yī dào xīngqī wǔ, tā rènzhēn de gōngzuò, chángcháng hěn wǎn huíjiā.|Từ thứ Hai đến thứ Sáu chị làm việc chăm chỉ, thường về nhà rất muộn.",
     "|星期天 她 不 上班， 就 跟 我 去 玩儿。|xīngqītiān tā bú shàngbān, jiù gēn wǒ qù wánr.|Chủ nhật chị không đi làm thì đi chơi với tôi.",
     "|我们 一边 走路， 一边 说话， 她 常 笑 着 听 我 说。|wǒmen yìbiān zǒulù, yìbiān shuōhuà, tā cháng xiào zhe tīng wǒ shuō.|Chúng tôi vừa đi vừa nói chuyện, chị hay cười nghe tôi nói.",
     "|回家 的 时候， 她 说： 我们 下次 再 来！|huíjiā de shíhou, tā shuō: wǒmen xiàcì zài lái!|Lúc về nhà, chị nói: Lần sau chúng ta lại đến nhé!"
    ]
   }
  ],
  "qs": [
   {
    "q": "||Trong bài 1, B tìm thấy điện thoại ở đâu?",
    "o": [
     "床 上|chuáng shang",
     "桌子 上|zhuōzi shang",
     "车上|chēshang"
    ],
    "e": [
     0,
     3
    ]
   },
   {
    "q": "||Trong bài 2, hôm qua vì sao B không đến?",
    "o": [
     "太 忙 了|tài máng le",
     "生病 了|shēngbìng le",
     "下雨 了|xiàyǔ le"
    ],
    "e": [
     1,
     3
    ]
   },
   {
    "q": "星期天 姐姐 做 什么？|xīngqītiān jiějie zuò shénme?|Trong bài 3, Chủ nhật chị gái làm gì?",
    "o": [
     "去 玩儿|qù wánr",
     "上班|shàngbān",
     "学习|xuéxí"
    ],
    "e": [
     2,
     2
    ]
   }
  ]
 },
 "21": {
  "texts": [
   {
    "t": "Món nào ngon nhất",
    "hz": "什么最好吃",
    "lines": [
     "A|你 想 喝 什么？|nǐ xiǎng hē shénme?|Bạn muốn uống gì?",
     "B|我 想 喝 一点儿 茶。|wǒ xiǎng hē yìdiǎnr chá.|Mình muốn uống chút trà.",
     "A|这 个 饭店 的 什么 最 好吃？|zhè ge fàndiàn de shénme zuì hǎochī?|Món gì của quán này ngon nhất?",
     "B|包子 最 好吃， 面条儿 也 非常 好吃。|bāozi zuì hǎochī, miàntiáor yě fēicháng hǎochī.|Bánh bao ngon nhất, mì cũng rất ngon.",
     "A|这儿 的 人 真 多！|zhèr de rén zhēn duō!|Ở đây đông người thật!",
     "B|是， 最好 早 一点儿 来。|shì, zuìhǎo zǎo yìdiǎnr lái.|Đúng thế, tốt nhất là đến sớm một chút."
    ]
   },
   {
    "t": "Đi Bắc Kinh",
    "hz": "你去过北京吗",
    "lines": [
     "A|你 去 过 北京 吗？|nǐ qù guo Běijīng ma?|Bạn đã đến Bắc Kinh chưa?",
     "B|去 过， 去年 我 跟 朋友 去 的。|qù guo, qùnián wǒ gēn péngyou qù de.|Đến rồi, năm ngoái mình đi cùng bạn.",
     "A|从 你 家 到 北京 远 吗？|cóng nǐ jiā dào Běijīng yuǎn ma?|Từ nhà bạn đến Bắc Kinh xa không?",
     "B|非常 远， 坐 飞机 要 四 个 小时。|fēicháng yuǎn, zuò fēijī yào sì ge xiǎoshí.|Rất xa, đi máy bay mất bốn tiếng.",
     "A|我 也 想 去 玩儿。|wǒ yě xiǎng qù wánr.|Mình cũng muốn đi chơi.",
     "B|你 最好 十 月 去， 有些 地方 十 月 最 好看。|nǐ zuìhǎo shí yuè qù, yǒuxiē dìfang shí yuè zuì hǎokàn.|Bạn tốt nhất là đi tháng Mười, có những nơi tháng Mười đẹp nhất."
    ]
   },
   {
    "t": "Lớp chúng tôi",
    "hz": "我们班",
    "lines": [
     "|下课 的 时候， 我们 班 有的 同学 回家， 有的 同学 去 图书馆。|xiàkè de shíhou, wǒmen bān yǒude tóngxué huíjiā, yǒude tóngxué qù túshūguǎn.|Lúc tan học, lớp tôi có bạn về nhà, có bạn đến thư viện.",
     "|我 最 喜欢 图书馆， 那儿 没有 人 说话。|wǒ zuì xǐhuan túshūguǎn, nàr méiyǒu rén shuōhuà.|Tôi thích thư viện nhất, ở đó không ai nói chuyện.",
     "|昨天 有一些 汉字 我 不 会 写。|zuótiān yǒuyìxiē hànzì wǒ bú huì xiě.|Hôm qua có một số chữ Hán tôi không biết viết.",
     "|我 问 同学， 她 非常 认真 地 教 了 我 一些。|wǒ wèn tóngxué, tā fēicháng rènzhēn de jiāo le wǒ yìxiē.|Tôi hỏi bạn học, bạn ấy rất tận tình dạy tôi một ít."
    ]
   }
  ],
  "qs": [
   {
    "q": "饭店 的 什么 最 好吃？|fàndiàn de shénme zuì hǎochī?|Trong bài 1, món gì của quán ngon nhất?",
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
    "q": "坐 飞机 要 多少 时间？|zuò fēijī yào duōshao shíjiān?|Trong bài 2, đi máy bay mất bao lâu?",
    "o": [
     "四 个 小时|sì ge xiǎoshí",
     "三 个 小时|sān ge xiǎoshí",
     "两 个 小时|liǎng ge xiǎoshí"
    ],
    "e": [
     1,
     3
    ]
   },
   {
    "q": "他 最 喜欢 去 哪儿？|tā zuì xǐhuan qù nǎr?|Trong bài 3, người kể thích đến đâu nhất?",
    "o": [
     "图书馆|túshūguǎn",
     "书店|shūdiàn",
     "电影院|diànyǐngyuàn"
    ],
    "e": [
     2,
     1
    ]
   }
  ]
 },
 "22": {
  "texts": [
   {
    "t": "Trà hay nước",
    "hz": "茶还是水",
    "lines": [
     "A|你 喝 茶 还是 喝 水？|nǐ hē chá háishi hē shuǐ?|Bạn uống trà hay uống nước?",
     "B|喝 茶 吧， 谢谢！|hē chá ba, xièxie!|Cho mình trà, cảm ơn!",
     "A|家里 还有 包子， 你 要 吗？|jiālǐ háiyǒu bāozi, nǐ yào ma?|Trong nhà còn có bánh bao, bạn ăn không?",
     "B|真的 吗？ 我 正 想 吃 呢！|zhēnde ma? wǒ zhèng xiǎng chī ne!|Thật à? Mình đang muốn ăn đây!",
     "A|你 等 一下儿， 我 去 拿。|nǐ děng yíxiàr, wǒ qù ná.|Bạn đợi một chút, mình đi lấy.",
     "B|我 跟 你 一起 去 拿。|wǒ gēn nǐ yìqǐ qù ná.|Mình đi lấy cùng bạn."
    ]
   },
   {
    "t": "Cùng đi xem phim",
    "hz": "一块儿去看电影",
    "lines": [
     "A|星期天 你 在家 还是 出去？|xīngqītiān nǐ zàijiā háishi chūqu?|Chủ nhật bạn ở nhà hay ra ngoài?",
     "B|这 个 星期 很 累， 我 不大 想 出去。|zhè ge xīngqī hěn lèi, wǒ búdà xiǎng chūqu.|Tuần này mệt quá, mình không muốn ra ngoài lắm.",
     "A|我们 一块儿 去 看 电影 吧， 下午 两 点 的。|wǒmen yíkuàir qù kàn diànyǐng ba, xiàwǔ liǎng diǎn de.|Chúng ta cùng đi xem phim đi, suất hai giờ chiều.",
     "B|要 买 票 吗？|yào mǎi piào ma?|Có phải mua vé không?",
     "A|不用， 我 有 票。|búyòng, wǒ yǒu piào.|Không cần, mình có vé.",
     "B|太 好 了！ 我 上午 休息 一下儿， 下午 跟 你 去。|tài hǎo le! wǒ shàngwǔ xiūxi yíxiàr, xiàwǔ gēn nǐ qù.|Hay quá! Buổi sáng mình nghỉ một chút, buổi chiều đi với bạn."
    ]
   },
   {
    "t": "Thư viện của chúng tôi",
    "hz": "我们的图书馆",
    "lines": [
     "|下课 的 时候， 我 常 跟 同学 一起 去 图书馆。|xiàkè de shíhou, wǒ cháng gēn tóngxué yìqǐ qù túshūguǎn.|Lúc tan học, tôi hay cùng bạn học đến thư viện.",
     "|一 楼 有 很 多 中文 书， 还有 一些 外语 书， 那些 书 都 很 新。|yī lóu yǒu hěn duō Zhōngwén shū, háiyǒu yìxiē wàiyǔ shū, nàxiē shū dōu hěn xīn.|Tầng một có nhiều sách tiếng Trung, còn có một ít sách ngoại ngữ, những sách đó đều mới.",
     "|二 楼 有 电脑， 学生 能 在 那里 上网。|èr lóu yǒu diànnǎo, xuésheng néng zài nàlǐ shàngwǎng.|Tầng hai có máy tính, sinh viên có thể lên mạng ở đó.",
     "|我 最 喜欢 来 这儿 看 书， 我 觉得 这儿 非常 好。|wǒ zuì xǐhuan lái zhèr kàn shū, wǒ juéde zhèr fēicháng hǎo.|Tôi thích nhất là đến đây đọc sách, tôi thấy chỗ này rất tốt."
    ]
   }
  ],
  "qs": [
   {
    "q": "||Trong bài 1, B muốn uống gì?",
    "o": [
     "茶|chá",
     "水|shuǐ",
     "牛奶|niúnǎi"
    ],
    "e": [
     0,
     1
    ]
   },
   {
    "q": "电影 是 几 点 的？|diànyǐng shì jǐ diǎn de?|Trong bài 2, phim chiếu lúc mấy giờ?",
    "o": [
     "两 点|liǎng diǎn",
     "三 点|sān diǎn",
     "九 点|jiǔ diǎn"
    ],
    "e": [
     1,
     2
    ]
   },
   {
    "q": "哪里 有 电脑？|nǎlǐ yǒu diànnǎo?|Trong bài 3, ở đâu có máy tính?",
    "o": [
     "二 楼|èr lóu",
     "一 楼|yī lóu",
     "三 楼|sān lóu"
    ],
    "e": [
     2,
     2
    ]
   }
  ]
 }
};
