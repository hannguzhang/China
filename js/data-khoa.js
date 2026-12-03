/* Bài khóa của 22 bài (js/khoa.js). Tự soạn cho web này: mỗi bài ba đến năm bài khóa (hội thoại và đoạn văn) có bối cảnh,
   nhân vật xuyên suốt (小文 Tiểu Văn, 大明 Đại Minh, 王老师 cô Vương), chỉ dùng từ đã học đến bài đó cộng một vài từ bổ sung có kiểm soát
   (tên riêng trong js/data-mo-rong.js, hiện gạch chấm, không vào SRS); mọi từ mới đều có trong bài khóa (kiểm tra: python3 tools/kiem-tra-bai-khoa.py).
   Không lấy từ giáo trình nào. lines: vai|chữ|pinyin|nghĩa (vai trống là đoạn văn).
   qs: q câu hỏi, o lựa chọn (đúng đứng đầu), e [bài khóa, dòng chứa đáp án], x giải thích {y: vì sao đúng, n: vì sao hai lựa chọn kia sai, g: từ vựng, ngữ pháp}. */
window.KHOA = {
 "1": {
  "texts": [
   {
    "t": "Lần đầu gặp nhau",
    "hz": "你是大明吗",
    "lines": [
     "A|你 好！ 请问， 你 是 大明 吗？|nǐ hǎo! qǐngwèn, nǐ shì Dàmíng ma?|Chào bạn! Xin hỏi, bạn là Đại Minh phải không?",
     "B|是， 我 是 大明。 你 是 小文 吗？|shì, wǒ shì Dàmíng. nǐ shì Xiǎo Wén ma?|Đúng rồi, mình là Đại Minh. Bạn là Tiểu Văn phải không?",
     "A|是， 我 是 小文。 谢谢 你！|shì, wǒ shì Xiǎo Wén. xièxie nǐ!|Đúng, mình là Tiểu Văn. Cảm ơn bạn (đã ra đón)!",
     "B|不客气。 你 好 吗？|búkèqi. nǐ hǎo ma?|Không có gì. Bạn khỏe không?",
     "A|我 很 好。 你 呢？|wǒ hěn hǎo. nǐ ne?|Mình khỏe. Còn bạn?",
     "B|我 也 很 好。 请坐！|wǒ yě hěn hǎo. qǐngzuò!|Mình cũng khỏe. Bạn ngồi đi!",
     "A|谢谢！|xièxie!|Cảm ơn!"
    ]
   },
   {
    "t": "Đến chơi nhà Đại Minh",
    "hz": "请进",
    "lines": [
     "A|您 好！ 我 是 小文。|nín hǎo! wǒ shì Xiǎo Wén.|Cháu chào bác ạ! Cháu là Tiểu Văn.",
     "B|你 好， 小文！ 请进！|nǐ hǎo, Xiǎo Wén! qǐngjìn!|Chào cháu, Tiểu Văn! Cháu vào đi!",
     "A|谢谢 您！|xièxie nín!|Cháu cảm ơn bác!",
     "B|不客气。 请坐！|búkèqi. qǐngzuò!|Đừng khách sáo. Cháu ngồi đi!",
     "A|谢谢。 您 好 吗？|xièxie. nín hǎo ma?|Cảm ơn bác. Bác có khỏe không ạ?",
     "B|我 很 好。 你们 好 吗？|wǒ hěn hǎo. nǐmen hǎo ma?|Bác khỏe. Các cháu có khỏe không?",
     "A|我们 也 很 好。|wǒmen yě hěn hǎo.|Chúng cháu cũng khỏe ạ."
    ]
   },
   {
    "t": "Của ai vậy?",
    "hz": "是谁的",
    "lines": [
     "A|小文， 是 你 的 吗？|Xiǎo Wén, shì nǐ de ma?|Tiểu Văn, cái này của bạn à?",
     "B|不 是 我 的。|bú shì wǒ de.|Không phải của mình.",
     "A|是 他们 的 吗？|shì tāmen de ma?|Của mấy bạn nam kia à?",
     "B|不 是 他们 的， 也 不 是 她们 的。|bú shì tāmen de, yě bú shì tāmen de.|Không phải của các bạn nam, cũng không phải của các bạn nữ.",
     "A|是 谁 的 呢？|shì shéi de ne?|Vậy là của ai nhỉ?",
     "B|对不起， 是 我 的！|duìbuqǐ, shì wǒ de!|Xin lỗi, là của mình!",
     "A|没关系。|méiguānxi.|Không sao.",
     "B|谢谢 你， 大明！|xièxie nǐ, Dàmíng!|Cảm ơn bạn, Đại Minh!",
     "A|不客气。|búkèqi.|Không có gì."
    ]
   },
   {
    "t": "Xin lỗi!",
    "hz": "对不起",
    "lines": [
     "A|对不起！ 对不起！|duìbuqǐ! duìbuqǐ!|Xin lỗi! Xin lỗi!",
     "B|没关系。|méiguānxi.|Không sao.",
     "A|你 没事儿 吗？|nǐ méishìr ma?|Bạn không sao chứ?",
     "B|我 没事儿。 你 呢？|wǒ méishìr. nǐ ne?|Mình không sao. Còn bạn?",
     "A|我 也 没事儿。 谢谢 你！|wǒ yě méishìr. xièxie nǐ!|Mình cũng không sao. Cảm ơn bạn!",
     "B|没什么。 请问， 你 是 小文 吗？|méishénme. qǐngwèn, nǐ shì Xiǎo Wén ma?|Có gì đâu. Xin hỏi, bạn là Tiểu Văn phải không?",
     "A|是， 我 是 小文。 再见！|shì, wǒ shì Xiǎo Wén. zàijiàn!|Đúng, mình là Tiểu Văn. Tạm biệt!",
     "B|再见！|zàijiàn!|Tạm biệt!"
    ]
   }
  ],
  "qs": [
   {
    "q": "小文 好 吗？|Xiǎo Wén hǎo ma?|Tiểu Văn có khỏe không?",
    "o": [
     "她 很 好|tā hěn hǎo",
     "她 不 好|tā bù hǎo",
     "她 不 是 小文|tā bú shì Xiǎo Wén"
    ],
    "e": [
     0,
     4
    ],
    "x": {
     "y": "Dòng 5 Tiểu Văn trả lời 我很好 (Mình khỏe).",
     "n": [
      "Trong bài không ai nói 不好 (không khỏe).",
      "Ở dòng 3 Tiểu Văn nói 我是小文, nên câu “cô ấy không phải Tiểu Văn” sai."
     ],
     "g": "很 + tính từ làm vị ngữ: 我很好. Hỏi lại bằng 呢: 你呢？ = Còn bạn?"
    }
   },
   {
    "q": "||Bác chủ nhà nói gì khi Tiểu Văn đến?",
    "o": [
     "请进|qǐngjìn",
     "再见|zàijiàn",
     "对不起|duìbuqǐ"
    ],
    "e": [
     1,
     1
    ],
    "x": {
     "y": "Dòng 2 bác nói 请进 (mời vào), sau đó nói 请坐 (mời ngồi).",
     "n": [
      "再见 là tạm biệt, dùng khi chia tay.",
      "对不起 là xin lỗi, không dùng để mời khách."
     ],
     "g": "请 + động từ để mời lịch sự: 请进, 请坐. Với người lớn tuổi dùng 您 thay cho 你."
    }
   },
   {
    "q": "是 谁 的？|shì shéi de?|Đồ đó là của ai?",
    "o": [
     "是 小文 的|shì Xiǎo Wén de",
     "是 他们 的|shì tāmen de",
     "是 她们 的|shì tāmen de"
    ],
    "e": [
     2,
     5
    ],
    "x": {
     "y": "Đại Minh hỏi Tiểu Văn ở dòng 1. Đến dòng 6 Tiểu Văn nhận ra: 对不起，是我的 (Xin lỗi, là của mình).",
     "n": [
      "Dòng 4 nói rõ 不是他们的 (không phải của các bạn nam).",
      "Dòng 4 cũng nói 也不是她们的 (cũng không phải của các bạn nữ kia)."
     ],
     "g": "Sở hữu với 的: 我的, 他们的. Câu hỏi 是谁的？ hỏi “của ai”. 也不是 = cũng không phải."
    }
   },
   {
    "q": "||Được hỏi 你没事儿吗？, B trả lời thế nào?",
    "o": [
     "我 没事儿|wǒ méishìr",
     "不客气|búkèqi",
     "再见|zàijiàn"
    ],
    "e": [
     3,
     3
    ],
    "x": {
     "y": "Dòng 4 B trả lời 我没事儿 (Mình không sao), rồi hỏi lại 你呢？.",
     "n": [
      "不客气 dùng để đáp lời cảm ơn, không trả lời câu hỏi có sao không.",
      "再见 là lời tạm biệt ở cuối bài."
     ],
     "g": "没事儿 = không sao đâu; 没关系 dùng để đáp lời xin lỗi; 没什么 = có gì đâu."
    }
   }
  ]
 },
 "2": {
  "texts": [
   {
    "t": "Mua đồ",
    "hz": "这个多少块",
    "lines": [
     "A|请问， 这 个 多少 块？|qǐngwèn, zhè ge duōshao kuài?|Xin hỏi, cái này bao nhiêu tệ?",
     "B|这 个 一百零八 块。|zhè ge yìbǎilíngbā kuài.|Cái này một trăm lẻ tám tệ.",
     "A|一百零八？ 很 多！ 那 个 呢？|yìbǎilíngbā? hěn duō! nà ge ne?|Một trăm lẻ tám ạ? Nhiều quá! Còn cái kia?",
     "B|那 个 四十 块。|nà ge sìshí kuài.|Cái kia bốn mươi tệ.",
     "A|有 没有 三十 块 的？|yǒu méiyǒu sānshí kuài de?|Có cái nào ba mươi tệ không ạ?",
     "B|没有 了。|méiyǒu le.|Hết rồi.",
     "A|两 个 七十 块， 好 吗？|liǎng ge qīshí kuài, hǎo ma?|Hai cái bảy mươi tệ, được không ạ?",
     "B|好， 两 个 七十 块。|hǎo, liǎng ge qīshí kuài.|Được, hai cái bảy mươi tệ.",
     "A|谢谢！|xièxie!|Cảm ơn!"
    ]
   },
   {
    "t": "Em mấy tuổi rồi?",
    "hz": "你几岁了",
    "lines": [
     "A|你 好！ 你 几 岁 了？|nǐ hǎo! nǐ jǐ suì le?|Chào em! Em mấy tuổi rồi?",
     "B|我 八 岁 了。 你 呢？|wǒ bā suì le. nǐ ne?|Em tám tuổi rồi. Còn chị?",
     "A|我 十九 岁。 你们 有 几 口？|wǒ shíjiǔ suì. nǐmen yǒu jǐ kǒu?|Chị mười chín tuổi. Nhà em có mấy người?",
     "B|我们 有 五 口。 他 是 谁？|wǒmen yǒu wǔ kǒu. tā shì shéi?|Nhà em có năm người. Anh kia là ai thế?",
     "A|他 是 大明， 二十一 岁。|tā shì Dàmíng, èrshíyī suì.|Anh ấy là Đại Minh, hai mươi mốt tuổi.",
     "B|他 是 大明？ 我 也 是 大明！|tā shì Dàmíng? wǒ yě shì Dàmíng!|Anh ấy là Đại Minh ạ? Em cũng tên là Đại Minh!",
     "A|是 吗？ 你 好， 大明！|shì ma? nǐ hǎo, Dàmíng!|Thật à? Chào em, Đại Minh!"
    ]
   },
   {
    "t": "Xếp hàng",
    "hz": "你是第几个",
    "lines": [
     "A|请问， 你 是 第 几 个？|qǐngwèn, nǐ shì dì jǐ ge?|Xin hỏi, bạn là người thứ mấy?",
     "B|我 是 第 六 个。 你 呢， 小文？|wǒ shì dì liù ge. nǐ ne, Xiǎo Wén?|Mình là người thứ sáu. Còn bạn, Tiểu Văn?",
     "A|我 是 第 九 个。 第 一 个 是 哪 个？|wǒ shì dì jiǔ ge. dì yī ge shì nǎ ge?|Mình là người thứ chín. Người thứ nhất là người nào vậy?",
     "B|是 他。 他 是 第二 次 了。|shì tā. tā shì dì'èr cì le.|Là anh ấy. Anh ấy đến lần thứ hai rồi.",
     "A|你 呢？ 你 是 第 几 次？|nǐ ne? nǐ shì dì jǐ cì?|Còn bạn? Bạn là lần thứ mấy?",
     "B|我 是 第 一 次。 你 也 是 第 一 次 吗？|wǒ shì dì yī cì. nǐ yě shì dì yī cì ma?|Mình là lần đầu. Bạn cũng lần đầu à?",
     "A|不 是， 我 是 第 三 次 了！|bú shì, wǒ shì dì sān cì le!|Không, mình là lần thứ ba rồi!"
    ]
   },
   {
    "t": "Chia đôi",
    "hz": "一半是你的",
    "lines": [
     "A|大明， 这 是 什么？|Dàmíng, zhè shì shénme?|Đại Minh, đây là cái gì?",
     "B|这 是 苹果。 我 有 三 个。|zhè shì píngguǒ. wǒ yǒu sān ge.|Đây là táo. Mình có ba quả.",
     "A|哪儿 有 苹果？ 我 没有。|nǎr yǒu píngguǒ? wǒ méiyǒu.|Táo ở đâu thế? Mình không có.",
     "B|没关系， 一半 是 你 的。|méiguānxi, yíbàn shì nǐ de.|Không sao, một nửa là của bạn.",
     "A|三 个 的 一半 是 几 个？|sān ge de yíbàn shì jǐ ge?|Một nửa của ba quả là mấy quả?",
     "B|一 个 半。 这 个 是 你 的， 那 个 的 一半 也 是 你 的。|yí ge bàn. zhè ge shì nǐ de, nà ge de yíbàn yě shì nǐ de.|Một quả rưỡi. Quả này là của bạn, một nửa quả kia cũng là của bạn.",
     "A|谢谢！ 你 的 少 了。|xièxie! nǐ de shǎo le.|Cảm ơn! Phần của bạn ít đi rồi.",
     "B|没事儿！|méishìr!|Không sao đâu!"
    ]
   }
  ],
  "qs": [
   {
    "q": "两 个 多少 块？|liǎng ge duōshao kuài?|Hai cái bao nhiêu tệ?",
    "o": [
     "七十 块|qīshí kuài",
     "四十 块|sìshí kuài",
     "一百零八 块|yìbǎilíngbā kuài"
    ],
    "e": [
     0,
     7
    ],
    "x": {
     "y": "Dòng 8 người bán đồng ý: 好，两个七十块 (Được, hai cái bảy mươi tệ).",
     "n": [
      "四十块 là giá một cái loại thứ hai (dòng 4).",
      "一百零八块 là giá cái đầu tiên (dòng 2)."
     ],
     "g": "Hỏi giá: 多少块？ Số lớn: 一百零八 = 108 (có 零 khi hàng chục bằng 0), 七十 = 70."
    }
   },
   {
    "q": "||Em bé mấy tuổi?",
    "o": [
     "八 岁|bā suì",
     "十九 岁|shíjiǔ suì",
     "二十一 岁|èrshíyī suì"
    ],
    "e": [
     1,
     1
    ],
    "x": {
     "y": "Dòng 2 em bé nói 我八岁了 (Em tám tuổi rồi).",
     "n": [
      "十九岁 là tuổi của Tiểu Văn (dòng 3).",
      "二十一岁 là tuổi của anh Đại Minh (dòng 5)."
     ],
     "g": "Hỏi tuổi trẻ nhỏ dùng 几岁？ (dưới 10 tuổi). 了 cuối câu: 八岁了 = đã tám tuổi rồi."
    }
   },
   {
    "q": "小文 是 第 几 个？|Xiǎo Wén shì dì jǐ ge?|Tiểu Văn là người thứ mấy?",
    "o": [
     "第 九 个|dì jiǔ ge",
     "第 六 个|dì liù ge",
     "第 一 个|dì yī ge"
    ],
    "e": [
     2,
     2
    ],
    "x": {
     "y": "Dòng 3 Tiểu Văn nói 我是第九个 (Mình là người thứ chín).",
     "n": [
      "第六个 là bạn đang nói chuyện với Tiểu Văn (dòng 2).",
      "第一个 là anh đứng đầu hàng (dòng 3, 4)."
     ],
     "g": "Số thứ tự: 第 + số: 第一, 第六, 第九. Hỏi thứ tự: 第几个？"
    }
   },
   {
    "q": "小文 是 第 几 次？|Xiǎo Wén shì dì jǐ cì?|Tiểu Văn đến lần thứ mấy?",
    "o": [
     "第 三 次|dì sān cì",
     "第 一 次|dì yī cì",
     "第二 次|dì'èr cì"
    ],
    "e": [
     2,
     6
    ],
    "x": {
     "y": "Dòng 7 Tiểu Văn nói 我是第三次了 (Mình là lần thứ ba rồi).",
     "n": [
      "第一次 là lần của bạn kia (dòng 6).",
      "第二次 là lần của anh đứng đầu hàng (dòng 4)."
     ],
     "g": "次 = lần: 第二次 = lần thứ hai. 了 cuối câu báo tình hình đã đến mức đó: 第三次了."
    }
   },
   {
    "q": "小文 有 几 个 苹果？|Xiǎo Wén yǒu jǐ ge píngguǒ?|Tiểu Văn được mấy quả táo?",
    "o": [
     "一 个 半|yí ge bàn",
     "三 个|sān ge",
     "两 个|liǎng ge"
    ],
    "e": [
     3,
     5
    ],
    "x": {
     "y": "Đại Minh có ba quả và chia một nửa: dòng 6 nói 一个半 (một quả rưỡi).",
     "n": [
      "三个 là số táo Đại Minh có lúc đầu (dòng 2).",
      "Không có câu nào nói hai quả."
     ],
     "g": "一半 = một nửa; số + 个 + 半 = … rưỡi: 一个半 = một cái rưỡi."
    }
   }
  ]
 },
 "3": {
  "texts": [
   {
    "t": "Người nhà Đại Minh",
    "hz": "这些是你的家人吗",
    "lines": [
     "A|大明， 这些 是 你 的 家人 吗？|Dàmíng, zhèxiē shì nǐ de jiārén ma?|Đại Minh, đây là người nhà bạn à?",
     "B|是。 这 是 我 爷爷， 那 是 我 奶奶。|shì. zhè shì wǒ yéye, nà shì wǒ nǎinai.|Đúng. Đây là ông nội mình, kia là bà nội mình.",
     "A|这 是 你 爸爸 吧？|zhè shì nǐ bàba ba?|Đây là bố bạn phải không?",
     "B|是。 这 是 我 爸爸 和 妈妈。|shì. zhè shì wǒ bàba hé māma.|Đúng. Đây là bố và mẹ mình.",
     "A|那些 小孩儿 呢？ 哪些 是 你 哥哥 的 孩子？|nàxiē xiǎoháir ne? nǎxiē shì nǐ gēge de háizi?|Còn mấy đứa trẻ kia? Những đứa nào là con anh trai bạn?",
     "B|这 是 我 妹妹， 那些 都 是 我 哥哥 的 孩子。|zhè shì wǒ mèimei, nàxiē dōu shì wǒ gēge de háizi.|Đây là em gái mình, những đứa kia đều là con của anh trai mình.",
     "A|你 哥哥 有 几 个 孩子？|nǐ gēge yǒu jǐ ge háizi?|Anh trai bạn có mấy con?",
     "B|三 个， 两 个 儿子， 一 个 女儿。|sān ge, liǎng ge érzi, yí ge nǚ'ér.|Ba đứa, hai con trai, một con gái.",
     "A|你 的 家人 太 多 了！|nǐ de jiārén tài duō le!|Nhà bạn đông người quá!",
     "B|是。 你 的 家人 呢？ 都 在 哪儿？|shì. nǐ de jiārén ne? dōu zài nǎr?|Ừ. Còn người nhà bạn? Đều ở đâu?",
     "A|他们 都 在 越南。|tāmen dōu zài Yuènán.|Mọi người đều ở Việt Nam."
    ]
   },
   {
    "t": "Bé bị lạc mẹ",
    "hz": "小朋友，你怎么了",
    "lines": [
     "A|小朋友， 你 怎么 了？|xiǎopéngyou, nǐ zěnme le?|Bé ơi, em sao thế?",
     "B|我 妈妈 呢？ 我 妈妈 不 在！|wǒ māma ne? wǒ māma bú zài!|Mẹ em đâu rồi? Mẹ em không có ở đây!",
     "A|没事儿， 没事儿。 你 几 岁 了？|méishìr, méishìr. nǐ jǐ suì le?|Không sao, không sao. Em mấy tuổi rồi?",
     "B|我 五 岁。|wǒ wǔ suì.|Em năm tuổi.",
     "A|你 有 哥哥 姐姐 吗？|nǐ yǒu gēge jiějie ma?|Em có anh chị không?",
     "B|有 一 个 姐姐， 她 也 不 在。|yǒu yí ge jiějie, tā yě bú zài.|Có một chị gái, chị ấy cũng không có ở đây.",
     "A|那 是 你 妈妈 吗？|nà shì nǐ māma ma?|Kia có phải mẹ em không?",
     "B|是！ 妈妈！ 谢谢 你！|shì! māma! xièxie nǐ!|Đúng rồi! Mẹ ơi! Em cảm ơn chị!",
     "A|不客气。 再见， 小朋友！|búkèqi. zàijiàn, xiǎopéngyou!|Không có gì. Tạm biệt em nhé!",
     "B|再见！|zàijiàn!|Tạm biệt chị!"
    ]
   },
   {
    "t": "Gia đình Tiểu Văn",
    "hz": "我的家人",
    "lines": [
     "|我 是 小文， 我 的 家人 都 在 越南。|wǒ shì Xiǎo Wén, wǒ de jiārén dōu zài Yuènán.|Mình là Tiểu Văn, người nhà mình đều ở Việt Nam.",
     "|我 有 爸爸、 妈妈 和 一 个 哥哥， 没有 姐姐， 也 没有 弟弟 妹妹。|wǒ yǒu bàba, māma hé yí ge gēge, méiyǒu jiějie, yě méiyǒu dìdi mèimei.|Mình có bố, mẹ và một anh trai, không có chị gái, cũng không có em.",
     "|爸爸 五十二 岁， 妈妈 四十九 岁。|bàba wǔshí'èr suì, māma sìshíjiǔ suì.|Bố năm mươi hai tuổi, mẹ bốn mươi chín tuổi.",
     "|哥哥 二十五 岁， 他 有 一 个 女儿， 两 岁 了。|gēge èrshíwǔ suì, tā yǒu yí ge nǚ'ér, liǎng suì le.|Anh trai hai mươi lăm tuổi, anh có một con gái, bé hai tuổi rồi.",
     "|爷爷 和 奶奶 都 八十 多 岁 了。|yéye hé nǎinai dōu bāshí duō suì le.|Ông bà đều hơn tám mươi tuổi rồi.",
     "|他们 都 很 好， 我 也 很 好。|tāmen dōu hěn hǎo, wǒ yě hěn hǎo.|Mọi người đều khỏe, mình cũng khỏe."
    ]
   },
   {
    "t": "Bà nội hỏi chuyện",
    "hz": "奶奶问小文",
    "lines": [
     "A|小文， 你 爸爸 妈妈 好 吗？|Xiǎo Wén, nǐ bàba māma hǎo ma?|Tiểu Văn, bố mẹ cháu có khỏe không?",
     "B|他们 都 很 好， 谢谢 奶奶！|tāmen dōu hěn hǎo, xièxie nǎinai!|Bố mẹ cháu đều khỏe ạ, cảm ơn bà!",
     "A|你 有 哥哥 吗？|nǐ yǒu gēge ma?|Cháu có anh trai không?",
     "B|有， 我 哥哥 有 一 个 女儿。|yǒu, wǒ gēge yǒu yí ge nǚ'ér.|Có ạ, anh cháu có một con gái.",
     "A|她 几 岁 了？|tā jǐ suì le?|Bé mấy tuổi rồi?",
     "B|两 岁 了。 奶奶， 您 有 几 个 孩子？|liǎng suì le. nǎinai, nín yǒu jǐ ge háizi?|Hai tuổi rồi ạ. Bà ơi, bà có mấy người con ạ?",
     "A|两 个， 都 是 儿子， 没有 女儿。|liǎng ge, dōu shì érzi, méiyǒu nǚ'ér.|Hai người, đều là con trai, không có con gái.",
     "B|大明 的 爸爸 是 哥哥 吧？|Dàmíng de bàba shì gēge ba?|Bố của Đại Minh là anh cả phải không ạ?",
     "A|是。 小文， 你 也 是 我们 的 家人！|shì. Xiǎo Wén, nǐ yě shì wǒmen de jiārén!|Đúng rồi. Tiểu Văn, cháu cũng là người nhà của bà!",
     "B|谢谢 奶奶！|xièxie nǎinai!|Cháu cảm ơn bà!"
    ]
   }
  ],
  "qs": [
   {
    "q": "大明 的 哥哥 有 几 个 孩子？|Dàmíng de gēge yǒu jǐ ge háizi?|Anh trai Đại Minh có mấy con?",
    "o": [
     "三 个|sān ge",
     "两 个|liǎng ge",
     "一 个|yí ge"
    ],
    "e": [
     0,
     7
    ],
    "x": {
     "y": "Dòng 8 Đại Minh nói 三个，两个儿子，一个女儿 (ba đứa: hai con trai, một con gái).",
     "n": [
      "两个 chỉ là số con trai.",
      "一个 chỉ là số con gái."
     ],
     "g": "Câu chữ 有: 你哥哥有几个孩子？ Số + 个 + danh từ: 两个儿子, 一个女儿."
    }
   },
   {
    "q": "小朋友 几 岁？|xiǎopéngyou jǐ suì?|Em bé bị lạc mẹ mấy tuổi?",
    "o": [
     "五 岁|wǔ suì",
     "两 岁|liǎng suì",
     "八 岁|bā suì"
    ],
    "e": [
     1,
     3
    ],
    "x": {
     "y": "Dòng 4 em bé nói 我五岁 (Em năm tuổi).",
     "n": [
      "两岁 là tuổi con gái anh trai Tiểu Văn (bài khóa 3).",
      "Không ai trong bài này tám tuổi."
     ],
     "g": "小朋友 dùng để gọi trẻ em một cách thân thiện. 你怎么了？ = Em sao thế?"
    }
   },
   {
    "q": "小文 有 姐姐 吗？|Xiǎo Wén yǒu jiějie ma?|Tiểu Văn có chị gái không?",
    "o": [
     "没有|méiyǒu",
     "有 一 个|yǒu yí ge",
     "有 两 个|yǒu liǎng ge"
    ],
    "e": [
     2,
     1
    ],
    "x": {
     "y": "Câu 2 nói 没有姐姐，也没有弟弟妹妹: Tiểu Văn không có chị gái, cũng không có em.",
     "n": [
      "Tiểu Văn chỉ có một anh trai (一个哥哥), không có chị gái.",
      "Không có câu nào nói hai chị gái."
     ],
     "g": "Phủ định 有 phải dùng 没有, không dùng 不有: 没有姐姐."
    }
   },
   {
    "q": "||Ông bà của Tiểu Văn bao nhiêu tuổi?",
    "o": [
     "八十 多 岁|bāshí duō suì",
     "五十二 岁|wǔshí'èr suì",
     "四十九 岁|sìshíjiǔ suì"
    ],
    "e": [
     2,
     4
    ],
    "x": {
     "y": "Câu 5 nói 爷爷和奶奶都八十多岁了 (ông bà đều hơn tám mươi tuổi rồi).",
     "n": [
      "五十二岁 là tuổi của bố Tiểu Văn.",
      "四十九岁 là tuổi của mẹ Tiểu Văn."
     ],
     "g": "Số + 多 + 岁 = hơn … tuổi: 八十多岁. 都 (đều) đứng sau chủ ngữ, trước động từ."
    }
   },
   {
    "q": "奶奶 有 几 个 儿子？|nǎinai yǒu jǐ ge érzi?|Bà nội Đại Minh có mấy người con trai?",
    "o": [
     "两 个|liǎng ge",
     "一 个|yí ge",
     "三 个|sān ge"
    ],
    "e": [
     3,
     6
    ],
    "x": {
     "y": "Dòng 7 bà nói 两个，都是儿子，没有女儿 (hai người, đều là con trai).",
     "n": [
      "Bà có hai con trai, không phải một.",
      "三个 là số con của anh trai Đại Minh (bài khóa 1)."
     ],
     "g": "都是 = đều là. 没有女儿 = không có con gái."
    }
   }
  ]
 },
 "4": {
  "texts": [
   {
    "t": "Buổi học đầu tiên",
    "hz": "她是我们的老师",
    "lines": [
     "A|大明， 这儿 有 人 吗？|Dàmíng, zhèr yǒu rén ma?|Đại Minh, chỗ này có ai ngồi chưa?",
     "B|没有， 你 来 这儿 吧。|méiyǒu, nǐ lái zhèr ba.|Chưa có, bạn qua đây ngồi đi.",
     "A|那 个 女人 是 谁？ 是 老师 吗？|nà ge nǚrén shì shéi? shì lǎoshī ma?|Người phụ nữ kia là ai? Có phải cô giáo không?",
     "B|是， 她 是 王 老师。|shì, tā shì Wáng lǎoshī.|Đúng, đó là cô Vương.",
     "A|那些 人 是 谁？|nàxiē rén shì shéi?|Những người kia là ai?",
     "B|他们 都 是 我们 的 同学， 四 个 男生， 六 个 女生。|tāmen dōu shì wǒmen de tóngxué, sì ge nánshēng, liù ge nǚshēng.|Họ đều là bạn học của chúng ta, bốn bạn nam, sáu bạn nữ.",
     "A|那 个 男生 是不是 你 的 朋友？|nà ge nánshēng shìbushì nǐ de péngyou?|Bạn nam kia có phải bạn của cậu không?",
     "B|是， 他 是 我 的 好 朋友。 老师 来 了！|shì, tā shì wǒ de hǎo péngyou. lǎoshī lái le!|Phải, cậu ấy là bạn thân của mình. Cô giáo đến rồi!"
    ]
   },
   {
    "t": "Bố bạn làm nghề gì?",
    "hz": "你爸爸是做什么的",
    "lines": [
     "A|大明， 你 爸爸 是 做 什么 的？|Dàmíng, nǐ bàba shì zuò shénme de?|Đại Minh, bố cậu làm nghề gì?",
     "B|他 是 医生， 他 的 病人 很 多。|tā shì yīshēng, tā de bìngrén hěn duō.|Bố mình là bác sĩ, bệnh nhân của bố rất đông.",
     "A|你 妈妈 呢？ 也 是 医生 吗？|nǐ māma ne? yě shì yīshēng ma?|Còn mẹ cậu? Cũng là bác sĩ à?",
     "B|不 是， 她 是 工人。|bú shì, tā shì gōngrén.|Không, mẹ mình là công nhân.",
     "A|你 哥哥 呢？|nǐ gēge ne?|Còn anh trai cậu?",
     "B|他 也 是 工人。 你 爸爸 妈妈 是 做 什么 的？|tā yě shì gōngrén. nǐ bàba māma shì zuò shénme de?|Anh ấy cũng là công nhân. Bố mẹ cậu làm nghề gì?",
     "A|我 爸爸 是 老师， 妈妈 是 医生。|wǒ bàba shì lǎoshī, māma shì yīshēng.|Bố mình là giáo viên, mẹ mình là bác sĩ.",
     "B|你 妈妈 是 医生， 我 爸爸 也 是 医生！|nǐ māma shì yīshēng, wǒ bàba yě shì yīshēng!|Mẹ cậu là bác sĩ, bố mình cũng là bác sĩ!"
    ]
   },
   {
    "t": "Ở bệnh viện",
    "hz": "医生在哪儿",
    "lines": [
     "A|先生， 请问， 您 是 医生 吗？|xiānsheng, qǐngwèn, nín shì yīshēng ma?|Chú ơi, xin hỏi chú có phải bác sĩ không ạ?",
     "B|不 是， 我 是 病人。|bú shì, wǒ shì bìngrén.|Không, chú là bệnh nhân.",
     "A|对不起。 医生 去 哪儿 了？|duìbuqǐ. yīshēng qù nǎr le?|Cháu xin lỗi. Bác sĩ đi đâu rồi ạ?",
     "B|医生 在 那儿。|yīshēng zài nàr.|Bác sĩ ở đằng kia.",
     "A|是 那 个 男人 吗？|shì nà ge nánrén ma?|Là người đàn ông kia ạ?",
     "B|不 是， 那 个 男人 也 是 病人， 那 个 女人 是 医生。|bú shì, nà ge nánrén yě shì bìngrén, nà ge nǚrén shì yīshēng.|Không, người đàn ông đó cũng là bệnh nhân, người phụ nữ kia mới là bác sĩ.",
     "A|这儿 的 病人 很 多！|zhèr de bìngrén hěn duō!|Ở đây đông bệnh nhân quá!",
     "B|是， 那些 老人 都 是 病人。 你 来 做 什么？|shì, nàxiē lǎorén dōu shì bìngrén. nǐ lái zuò shénme?|Ừ, mấy cụ già kia đều là bệnh nhân. Cháu đến làm gì?",
     "A|我 朋友 的 奶奶 是 病人， 我 和 她 来。|wǒ péngyou de nǎinai shì bìngrén, wǒ hé tā lái.|Bà của bạn cháu bị bệnh, cháu đi cùng bà.",
     "B|你 是 好 孩子！|nǐ shì hǎo háizi!|Cháu ngoan quá!"
    ]
   },
   {
    "t": "Bạn trên mạng",
    "hz": "你是我的网友吗",
    "lines": [
     "A|小姐， 请问， 你 是 我 的 网友 吗？|xiǎojie, qǐngwèn, nǐ shì wǒ de wǎngyǒu ma?|Chị ơi, xin hỏi chị có phải bạn trên mạng của em không?",
     "B|不 是， 我 没有 网友。|bú shì, wǒ méiyǒu wǎngyǒu.|Không phải, chị không có bạn trên mạng.",
     "A|对不起！|duìbuqǐ!|Em xin lỗi!",
     "B|没关系。 你 的 网友 是 男生 吗？|méiguānxi. nǐ de wǎngyǒu shì nánshēng ma?|Không sao. Bạn trên mạng của em là con trai à?",
     "A|不 是， 是 女生， 十九 岁。|bú shì, shì nǚshēng, shíjiǔ suì.|Không ạ, là con gái, mười chín tuổi.",
     "B|那 个 女孩儿 是不是 她？|nà ge nǚháir shìbushì tā?|Cô bé kia có phải bạn ấy không?",
     "A|不 是 她， 是 别人。|bú shì tā, shì biéren.|Không phải bạn ấy, là người khác.",
     "B|那儿 有 一 个 女生， 她 来 了！|nàr yǒu yí ge nǚshēng, tā lái le!|Đằng kia có một bạn nữ, bạn ấy đến rồi kìa!",
     "A|是 她！ 谢谢 你！|shì tā! xièxie nǐ!|Đúng bạn ấy rồi! Em cảm ơn chị!"
    ]
   },
   {
    "t": "Bạn bè của tôi",
    "hz": "我的朋友",
    "lines": [
     "|我 有 很 多 朋友。|wǒ yǒu hěn duō péngyou.|Mình có nhiều bạn.",
     "|大明 是 我 的 同学， 也 是 我 的 好 朋友。|Dàmíng shì wǒ de tóngxué, yě shì wǒ de hǎo péngyou.|Đại Minh là bạn học của mình, cũng là bạn thân của mình.",
     "|他 没有 女朋友， 我 也 没有 男朋友。|tā méiyǒu nǚpéngyou, wǒ yě méiyǒu nánpéngyou.|Cậu ấy không có bạn gái, mình cũng không có bạn trai.",
     "|我 有 一 个 网友， 她 是 女生， 也 是 学生。|wǒ yǒu yí ge wǎngyǒu, tā shì nǚshēng, yě shì xuésheng.|Mình có một người bạn trên mạng, bạn ấy là nữ, cũng là sinh viên.",
     "|大明 的 妹妹 有 一 个 好 朋友， 是 一 个 男孩儿， 八 岁。|Dàmíng de mèimei yǒu yí ge hǎo péngyou, shì yí ge nánháir, bā suì.|Em gái Đại Minh có một người bạn thân, là một bé trai tám tuổi.",
     "|王 老师 是 我们 的 老师， 她 的 学生 都 很 好。|Wáng lǎoshī shì wǒmen de lǎoshī, tā de xuésheng dōu hěn hǎo.|Cô Vương là cô giáo của chúng mình, học sinh của cô đều ngoan.",
     "|我 的 朋友 都 很 好！|wǒ de péngyou dōu hěn hǎo!|Bạn bè của mình đều rất tốt!"
    ]
   }
  ],
  "qs": [
   {
    "q": "||Theo Đại Minh, trong số các bạn học kia có mấy bạn nữ?",
    "o": [
     "六 个|liù ge",
     "四 个|sì ge",
     "十 个|shí ge"
    ],
    "e": [
     0,
     5
    ],
    "x": {
     "y": "Dòng 6 Đại Minh nói 四个男生，六个女生: có sáu bạn nữ.",
     "n": [
      "四个 là số bạn nam.",
      "十个 là tổng số bạn học (4 + 6), không phải số bạn nữ."
     ],
     "g": "Số + 个 + danh từ chỉ người: 四个男生, 六个女生. 他们都是… = họ đều là…"
    }
   },
   {
    "q": "大明 的 妈妈 是 做 什么 的？|Dàmíng de māma shì zuò shénme de?|Mẹ của Đại Minh làm nghề gì?",
    "o": [
     "工人|gōngrén",
     "医生|yīshēng",
     "老师|lǎoshī"
    ],
    "e": [
     1,
     3
    ],
    "x": {
     "y": "Dòng 4 Đại Minh nói 她是工人 (mẹ mình là công nhân).",
     "n": [
      "医生 là nghề của bố Đại Minh (dòng 2).",
      "老师 là nghề của bố Tiểu Văn (dòng 7)."
     ],
     "g": "Hỏi nghề nghiệp: …是做什么的？ Trả lời: 他是医生, 她是工人."
    }
   },
   {
    "q": "小文 的 爸爸 是 做 什么 的？|Xiǎo Wén de bàba shì zuò shénme de?|Bố của Tiểu Văn làm nghề gì?",
    "o": [
     "老师|lǎoshī",
     "医生|yīshēng",
     "工人|gōngrén"
    ],
    "e": [
     1,
     6
    ],
    "x": {
     "y": "Dòng 7 Tiểu Văn nói 我爸爸是老师 (bố mình là giáo viên).",
     "n": [
      "医生 là nghề của mẹ Tiểu Văn và bố Đại Minh.",
      "工人 là nghề của mẹ và anh trai Đại Minh."
     ],
     "g": "是 nối chủ ngữ với nghề nghiệp: 我爸爸是老师，妈妈是医生 (vế sau có thể lược chủ ngữ “我”)."
    }
   },
   {
    "q": "谁 是 医生？|shéi shì yīshēng?|Ai là bác sĩ?",
    "o": [
     "那 个 女人|nà ge nǚrén",
     "那 个 男人|nà ge nánrén",
     "那 个 先生|nà ge xiānsheng"
    ],
    "e": [
     2,
     5
    ],
    "x": {
     "y": "Dòng 6 nói 那个女人是医生 (người phụ nữ kia là bác sĩ).",
     "n": [
      "Dòng 6 nói 那个男人也是病人 (người đàn ông đó cũng là bệnh nhân).",
      "先生 ở dòng 1 trả lời 我是病人, ông ấy là bệnh nhân."
     ],
     "g": "这个 / 那个 + danh từ chỉ người: 那个女人, 那个男人. 也是 = cũng là."
    }
   },
   {
    "q": "小文 的 网友 是 男生 吗？|Xiǎo Wén de wǎngyǒu shì nánshēng ma?|Bạn trên mạng của Tiểu Văn là con trai à?",
    "o": [
     "不 是， 是 女生|bú shì, shì nǚshēng",
     "是， 是 男生|shì, shì nánshēng",
     "她 没有 网友|tā méiyǒu wǎngyǒu"
    ],
    "e": [
     3,
     4
    ],
    "x": {
     "y": "Dòng 5 Tiểu Văn nói 不是，是女生，十九岁 (không, là con gái, mười chín tuổi).",
     "n": [
      "Tiểu Văn nói rõ bạn ấy không phải con trai.",
      "Người không có bạn trên mạng là chị được hỏi nhầm (dòng 2), không phải Tiểu Văn."
     ],
     "g": "Câu hỏi chính phản: 是不是 = có phải… không. Trả lời phủ định: 不是，是…"
    }
   },
   {
    "q": "大明 有 女朋友 吗？|Dàmíng yǒu nǚpéngyou ma?|Đại Minh có bạn gái không?",
    "o": [
     "没有|méiyǒu",
     "有 一 个|yǒu yí ge",
     "有， 是 网友|yǒu, shì wǎngyǒu"
    ],
    "e": [
     4,
     2
    ],
    "x": {
     "y": "Câu 3 nói 他没有女朋友 (cậu ấy không có bạn gái).",
     "n": [
      "Bài nói rõ Đại Minh không có bạn gái.",
      "网友 là bạn trên mạng của Tiểu Văn, không phải bạn gái của Đại Minh."
     ],
     "g": "男朋友 / 女朋友 = bạn trai / bạn gái; 好朋友 = bạn thân. Phủ định 有 dùng 没有."
    }
   }
  ]
 },
 "5": {
  "texts": [
   {
    "t": "Mấy giờ rồi?",
    "hz": "现在几点",
    "lines": [
     "A|早！ 现在 几 点？|zǎo! xiànzài jǐ diǎn?|Chào buổi sáng! Bây giờ mấy giờ rồi?",
     "B|早！ 现在 七 点 五十 分。|zǎo! xiànzài qī diǎn wǔshí fēn.|Chào cậu! Bây giờ bảy giờ năm mươi.",
     "A|王 老师 是不是 八 点 来？|Wáng lǎoshī shìbushì bā diǎn lái?|Có phải tám giờ cô Vương đến không?",
     "B|不 是。 今天 上午 王 老师 不 来， 下午 两 点 来。|bú shì. jīntiān shàngwǔ Wáng lǎoshī bù lái, xiàwǔ liǎng diǎn lái.|Không phải. Sáng nay cô Vương không đến, hai giờ chiều cô mới đến.",
     "A|下午 两 点？ 我们 现在 去 哪儿？|xiàwǔ liǎng diǎn? wǒmen xiànzài qù nǎr?|Hai giờ chiều à? Bây giờ chúng mình đi đâu?",
     "B|我们 有 时间， 去 我 奶奶 那儿 吧。|wǒmen yǒu shíjiān, qù wǒ nǎinai nàr ba.|Chúng mình có thời gian, đến chỗ bà nội mình đi.",
     "A|好。 中午 我们 来 这儿， 好 吗？|hǎo. zhōngwǔ wǒmen lái zhèr, hǎo ma?|Được. Buổi trưa chúng mình quay lại đây nhé?",
     "B|好， 十二 点 半 吧。|hǎo, shí'èr diǎn bàn ba.|Được, mười hai rưỡi nhé."
    ]
   },
   {
    "t": "Bạn đến muộn",
    "hz": "他什么时候来",
    "lines": [
     "A|大明， 你 朋友 来 了 吗？|Dàmíng, nǐ péngyou lái le ma?|Đại Minh, bạn cậu đến chưa?",
     "B|没有。 半天 了， 他 没有 来。|méiyǒu. bàntiān le, tā méiyǒu lái.|Chưa. Lâu lắm rồi mà cậu ấy vẫn chưa đến.",
     "A|现在 几 点 了？|xiànzài jǐ diǎn le?|Bây giờ mấy giờ rồi?",
     "B|十 点 二十 了。|shí diǎn èrshí le.|Mười giờ hai mươi rồi.",
     "A|他 什么 时候 来？ 是不是 十 点？|tā shénme shíhou lái? shìbushì shí diǎn?|Cậu ấy hẹn lúc nào đến? Có phải mười giờ không?",
     "B|是。 昨天 他 也 很 晚， 前天 也 很 晚。|shì. zuótiān tā yě hěn wǎn, qiántiān yě hěn wǎn.|Đúng. Hôm qua cậu ấy cũng muộn, hôm kia cũng muộn.",
     "A|没事儿， 他 一会儿 来 吧。|méishìr, tā yíhuìr lái ba.|Không sao, chắc lát nữa cậu ấy đến thôi.",
     "B|他 来 了！ 太 晚 了！|tā lái le! tài wǎn le!|Cậu ấy đến rồi! Muộn quá!"
    ]
   },
   {
    "t": "Hẹn gặp",
    "hz": "你明天有时间吗",
    "lines": [
     "A|小文， 明天 你 有 时间 吗？|Xiǎo Wén, míngtiān nǐ yǒu shíjiān ma?|Tiểu Văn, mai cậu có rảnh không?",
     "B|明天 白天 没有 时间， 晚上 有。|míngtiān báitiān méiyǒu shíjiān, wǎnshang yǒu.|Ban ngày mai mình không rảnh, buổi tối thì có.",
     "A|晚上 几 点？|wǎnshang jǐ diǎn?|Tối mấy giờ?",
     "B|七 点 半。|qī diǎn bàn.|Bảy rưỡi.",
     "A|七 点 半 太 晚 了。 后天 呢？|qī diǎn bàn tài wǎn le. hòutiān ne?|Bảy rưỡi muộn quá. Ngày kia thì sao?",
     "B|后天 上午 我 有 三 个 小时。|hòutiān shàngwǔ wǒ yǒu sān ge xiǎoshí.|Sáng ngày kia mình có ba tiếng.",
     "A|后天 早上 九 点， 是不是 太 早 了？|hòutiān zǎoshang jiǔ diǎn, shìbushì tài zǎo le?|Chín giờ sáng ngày kia, có sớm quá không?",
     "B|不 早， 九 点 吧！|bù zǎo, jiǔ diǎn ba!|Không sớm đâu, chín giờ nhé!"
    ]
   },
   {
    "t": "Lời nhắn của Đại Minh",
    "hz": "大明的话",
    "lines": [
     "|小文， 你 好！|Xiǎo Wén, nǐ hǎo!|Tiểu Văn, chào cậu!",
     "|今天 上午 王 老师 不 来， 她 下午 两 点 来。|jīntiān shàngwǔ Wáng lǎoshī bù lái, tā xiàwǔ liǎng diǎn lái.|Sáng nay cô Vương không đến, hai giờ chiều cô mới đến.",
     "|中午 我 有 时间， 你 来 我 这儿 吧。|zhōngwǔ wǒ yǒu shíjiān, nǐ lái wǒ zhèr ba.|Buổi trưa mình rảnh, cậu đến chỗ mình nhé.",
     "|我 奶奶 也 在， 她 很 好。|wǒ nǎinai yě zài, tā hěn hǎo.|Bà nội mình cũng ở đây, bà rất vui tính.",
     "|你 一 点 来， 好 吗？|nǐ yī diǎn lái, hǎo ma?|Một giờ cậu đến, được không?",
     "|我们 有 一 个 小时， 两 点 我们 去 王 老师 那儿。|wǒmen yǒu yí ge xiǎoshí, liǎng diǎn wǒmen qù Wáng lǎoshī nàr.|Chúng mình có một tiếng, hai giờ chúng mình đến chỗ cô Vương.",
     "|再见！|zàijiàn!|Hẹn gặp cậu!"
    ]
   }
  ],
  "qs": [
   {
    "q": "王 老师 几 点 来？|Wáng lǎoshī jǐ diǎn lái?|Cô Vương mấy giờ đến?",
    "o": [
     "下午 两 点|xiàwǔ liǎng diǎn",
     "上午 八 点|shàngwǔ bā diǎn",
     "十二 点 半|shí'èr diǎn bàn"
    ],
    "e": [
     0,
     3
    ],
    "x": {
     "y": "Dòng 4 nói 今天上午王老师不来，下午两点来 (sáng nay cô không đến, hai giờ chiều mới đến).",
     "n": [
      "Tiểu Văn đoán tám giờ (dòng 3), nhưng Đại Minh nói không phải.",
      "十二点半 là giờ hai bạn hẹn quay lại (dòng 8)."
     ],
     "g": "Từ chỉ thời gian đứng trước động từ: 下午两点来. Câu hỏi chính phản: 是不是八点来？"
    }
   },
   {
    "q": "现在 几 点 了？|xiànzài jǐ diǎn le?|Lúc Đại Minh trả lời, bây giờ là mấy giờ?",
    "o": [
     "十 点 二十|shí diǎn èrshí",
     "十 点|shí diǎn",
     "两 点 二十|liǎng diǎn èrshí"
    ],
    "e": [
     1,
     3
    ],
    "x": {
     "y": "Dòng 4 Đại Minh nói 十点二十了 (mười giờ hai mươi rồi).",
     "n": [
      "十点 là giờ người bạn hẹn đến (dòng 5), lúc đó đã qua rồi.",
      "两点二十 không có trong bài."
     ],
     "g": "Nói giờ: số + 点 + số phút (分 có thể lược): 十点二十. 了 cuối câu: đã đến giờ đó rồi."
    }
   },
   {
    "q": "||Người bạn của Đại Minh mấy ngày nay đều thế nào?",
    "o": [
     "很 晚|hěn wǎn",
     "很 早|hěn zǎo",
     "没有 来|méiyǒu lái"
    ],
    "e": [
     1,
     5
    ],
    "x": {
     "y": "Dòng 6 nói 昨天他也很晚，前天也很晚 (hôm qua, hôm kia cậu ấy cũng muộn).",
     "n": [
      "Bài không nói cậu ấy đến sớm.",
      "Cuối bài (dòng 8) cậu ấy có đến, chỉ là muộn."
     ],
     "g": "昨天 hôm qua, 前天 hôm kia. 很 + tính từ: 很晚. 太晚了 = muộn quá."
    }
   },
   {
    "q": "||Hai bạn hẹn gặp lúc nào?",
    "o": [
     "后天 早上 九 点|hòutiān zǎoshang jiǔ diǎn",
     "明天 晚上 七 点 半|míngtiān wǎnshang qī diǎn bàn",
     "后天 下午|hòutiān xiàwǔ"
    ],
    "e": [
     2,
     6
    ],
    "x": {
     "y": "Dòng 7 Đại Minh đề nghị 后天早上九点, dòng 8 Tiểu Văn đồng ý 九点吧.",
     "n": [
      "Bảy rưỡi tối mai bị Đại Minh chê muộn quá (dòng 5).",
      "Tiểu Văn chỉ nói buổi sáng ngày kia có ba tiếng, không hẹn buổi chiều."
     ],
     "g": "明天 ngày mai, 后天 ngày kia. 吧 cuối câu để đề nghị hoặc đồng ý nhẹ nhàng: 九点吧."
    }
   },
   {
    "q": "||Đại Minh hẹn Tiểu Văn mấy giờ đến?",
    "o": [
     "一 点|yī diǎn",
     "两 点|liǎng diǎn",
     "十二 点|shí'èr diǎn"
    ],
    "e": [
     3,
     4
    ],
    "x": {
     "y": "Câu 5 viết 你一点来，好吗？ (một giờ cậu đến, được không?).",
     "n": [
      "两点 là giờ hai bạn đến chỗ cô Vương.",
      "Bài chỉ nói “buổi trưa” (中午), không nói mười hai giờ."
     ],
     "g": "…，好吗？ dùng để hỏi ý kiến người nghe. 我这儿 = chỗ mình, 王老师那儿 = chỗ cô Vương."
    }
   }
  ]
 },
 "6": {
  "texts": [
   {
    "t": "Sinh nhật Tiểu Văn",
    "hz": "你的生日是几月几号",
    "lines": [
     "A|小文， 你 的 生日 是 几 月 几 号？|Xiǎo Wén, nǐ de shēngrì shì jǐ yuè jǐ hào?|Tiểu Văn, sinh nhật cậu là ngày mấy tháng mấy?",
     "B|十 月 十二 号。|shí yuè shí'èr hào.|Ngày 12 tháng 10.",
     "A|今天 是 几 号？|jīntiān shì jǐ hào?|Hôm nay là ngày mấy?",
     "B|今天 十 月 九 号， 星期 三。|jīntiān shí yuè jiǔ hào, xīngqī sān.|Hôm nay ngày 9 tháng 10, thứ Tư.",
     "A|十二 号 是 这 个 星期 六！ 那 天 下午 你 有 时间 吗？|shí'èr hào shì zhè ge xīngqī liù! nà tiān xiàwǔ nǐ yǒu shíjiān ma?|Ngày 12 là thứ Bảy tuần này! Chiều hôm đó cậu có rảnh không?",
     "B|有。 怎么 了？|yǒu. zěnme le?|Có. Sao thế?",
     "A|星期 六 下午 三 点， 你 来 我 奶奶 那儿 吧。 我们 都 在。|xīngqī liù xiàwǔ sān diǎn, nǐ lái wǒ nǎinai nàr ba. wǒmen dōu zài.|Ba giờ chiều thứ Bảy, cậu đến chỗ bà nội mình nhé. Cả nhà mình đều ở đó.",
     "B|太 好 了！ 谢谢 你！|tài hǎo le! xièxie nǐ!|Tuyệt quá! Cảm ơn cậu!"
    ]
   },
   {
    "t": "Em sang đây khi nào?",
    "hz": "你是什么时候来的",
    "lines": [
     "A|小文， 你 是 什么 时候 来 的？|Xiǎo Wén, nǐ shì shénme shíhou lái de?|Tiểu Văn, em sang đây khi nào?",
     "B|今年 七 月 来 的。|jīnnián qī yuè lái de.|Em sang hồi tháng Bảy năm nay ạ.",
     "A|你 来 半年 了。 你 的 家人 来 了 吗？|nǐ lái bànnián le. nǐ de jiārén lái le ma?|Em sang được nửa năm rồi. Người nhà em đã sang thăm chưa?",
     "B|我 妈妈 来 了 一 次， 十 月 来 的。|wǒ māma lái le yí cì, shí yuè lái de.|Mẹ em sang một lần rồi ạ, hồi tháng Mười.",
     "A|你 爸爸 呢？|nǐ bàba ne?|Còn bố em?",
     "B|爸爸 没有 来。 下次 爸爸 妈妈 都 来。|bàba méiyǒu lái. xiàcì bàba māma dōu lái.|Bố em chưa sang. Lần sau cả bố và mẹ đều sang.",
     "A|下次 是 什么 时候？|xiàcì shì shénme shíhou?|Lần sau là khi nào?",
     "B|明年 一 月， 新年 的 时候。|míngnián yī yuè, xīnnián de shíhou.|Tháng Một năm sau, dịp năm mới ạ.",
     "A|太 好 了！ 上次 我 没有 时间， 下次 我 也 来！|tài hǎo le! shàngcì wǒ méiyǒu shíjiān, xiàcì wǒ yě lái!|Hay quá! Lần trước cô không có thời gian, lần sau cô cũng đến!"
    ]
   },
   {
    "t": "Mình đến ngay!",
    "hz": "我马上来",
    "lines": [
     "A|大明， 现在 九 点 了， 你 在 哪儿？|Dàmíng, xiànzài jiǔ diǎn le, nǐ zài nǎr?|Đại Minh, chín giờ rồi, cậu đang ở đâu?",
     "B|对不起， 我 马上 来！|duìbuqǐ, wǒ mǎshàng lái!|Xin lỗi, mình đến ngay!",
     "A|王 老师 和 同学 都 来 了。|Wáng lǎoshī hé tóngxué dōu lái le.|Cô Vương và các bạn đều đến rồi.",
     "B|你们 先 去 吧， 我 一会儿 来。|nǐmen xiān qù ba, wǒ yíhuìr lái.|Các cậu đi trước đi, lát nữa mình đến.",
     "A|上次 你 也 是 最后 来 的！|shàngcì nǐ yě shì zuìhòu lái de!|Lần trước cậu cũng là người đến cuối cùng!",
     "B|有时候 我 是 第 一 个！|yǒushíhou wǒ shì dì yī ge!|Có khi mình là người đầu tiên mà!",
     "A|下次 你 先 来， 好 吗？|xiàcì nǐ xiān lái, hǎo ma?|Lần sau cậu đến trước nhé?",
     "B|好， 下次 我 第 一 个 来！|hǎo, xiàcì wǒ dì yī ge lái!|Được, lần sau mình đến đầu tiên!"
    ]
   },
   {
    "t": "Ngày cuối năm",
    "hz": "十二月三十一日",
    "lines": [
     "|今天 的 日期 是 十二 月 三十一 日， 星期 二。|jīntiān de rìqī shì shí'èr yuè sānshíyī rì, xīngqī èr.|Hôm nay là ngày 31 tháng 12, thứ Ba.",
     "|明天 是 一 月 一 日， 是 新年。|míngtiān shì yī yuè yī rì, shì xīnnián.|Ngày mai là ngày 1 tháng 1, năm mới.",
     "|去年 新年 的 时候， 我 在 越南。|qùnián xīnnián de shíhou, wǒ zài Yuènán.|Năm mới năm ngoái, mình ở Việt Nam.",
     "|今年 我 在 这儿， 我 来 这儿 半年 了。|jīnnián wǒ zài zhèr, wǒ lái zhèr bànnián le.|Năm nay mình ở đây, mình sang đây được nửa năm rồi.",
     "|星期天 我 有时 去 王 老师 那儿， 有时 去 大明 奶奶 那儿。|xīngqītiān wǒ yǒushí qù Wáng lǎoshī nàr, yǒushí qù Dàmíng nǎinai nàr.|Chủ nhật mình có khi đến chỗ cô Vương, có khi đến chỗ bà nội Đại Minh.",
     "|明天 上午 十 点， 我 爸爸 妈妈 都 来 这儿！|míngtiān shàngwǔ shí diǎn, wǒ bàba māma dōu lái zhèr!|Mười giờ sáng mai, bố mẹ mình đều sang đây!",
     "|一 月 五 日 是 星期日， 也 是 大明 的 生日。|yī yuè wǔ rì shì xīngqīrì, yě shì Dàmíng de shēngrì.|Ngày 5 tháng 1 là Chủ nhật, cũng là sinh nhật Đại Minh."
    ]
   }
  ],
  "qs": [
   {
    "q": "小文 的 生日 是 几 月 几 号？|Xiǎo Wén de shēngrì shì jǐ yuè jǐ hào?|Sinh nhật Tiểu Văn là ngày nào?",
    "o": [
     "十 月 十二 号|shí yuè shí'èr hào",
     "十 月 九 号|shí yuè jiǔ hào",
     "十二 月 十 号|shí'èr yuè shí hào"
    ],
    "e": [
     0,
     1
    ],
    "x": {
     "y": "Dòng 2 Tiểu Văn nói 十月十二号 (ngày 12 tháng 10).",
     "n": [
      "十月九号 là ngày hôm nay trong bài (dòng 4).",
      "十二月十号 đảo số tháng và số ngày; tiếng Trung nói tháng trước, ngày sau."
     ],
     "g": "Nói ngày: 月 trước, 号 (日) sau: 十月十二号. Hỏi: 几月几号？"
    }
   },
   {
    "q": "十二 号 是 星期 几？|shí'èr hào shì xīngqī jǐ?|Ngày 12 là thứ mấy?",
    "o": [
     "星期 六|xīngqī liù",
     "星期 三|xīngqī sān",
     "星期天|xīngqītiān"
    ],
    "e": [
     0,
     4
    ],
    "x": {
     "y": "Dòng 5 Đại Minh nói 十二号是这个星期六 (ngày 12 là thứ Bảy tuần này).",
     "n": [
      "星期三 là thứ của hôm nay, ngày 9 (dòng 4).",
      "Trong bài này không nhắc đến Chủ nhật."
     ],
     "g": "星期 + số = thứ: 星期三 thứ Tư, 星期六 thứ Bảy; Chủ nhật là 星期天 / 星期日. Hỏi: 星期几？"
    }
   },
   {
    "q": "小文 是 什么 时候 来 的？|Xiǎo Wén shì shénme shíhou lái de?|Tiểu Văn sang đây khi nào?",
    "o": [
     "今年 七 月|jīnnián qī yuè",
     "去年 七 月|qùnián qī yuè",
     "今年 十 月|jīnnián shí yuè"
    ],
    "e": [
     1,
     1
    ],
    "x": {
     "y": "Dòng 2 Tiểu Văn trả lời 今年七月来的 (sang hồi tháng Bảy năm nay).",
     "n": [
      "Bài không nói năm ngoái; cô Vương còn nói em sang được nửa năm (dòng 3).",
      "十月 là lúc mẹ Tiểu Văn sang thăm (dòng 4)."
     ],
     "g": "是…的 nhấn mạnh thời gian của việc đã xảy ra: 你是什么时候来的？ 今年七月来的."
    }
   },
   {
    "q": "上次 谁 是 最后 来 的？|shàngcì shéi shì zuìhòu lái de?|Lần trước ai là người đến cuối cùng?",
    "o": [
     "大明|Dàmíng",
     "小文|Xiǎo Wén",
     "王 老师|Wáng lǎoshī"
    ],
    "e": [
     2,
     4
    ],
    "x": {
     "y": "Dòng 5 Tiểu Văn nói với Đại Minh: 上次你也是最后来的 (lần trước cậu cũng đến cuối cùng).",
     "n": [
      "Tiểu Văn là người đang chờ và trách bạn.",
      "Cô Vương đã đến rồi (dòng 3)."
     ],
     "g": "上次 lần trước, 下次 lần sau, 最后 cuối cùng, 先 trước, 马上 ngay lập tức."
    }
   },
   {
    "q": "大明 的 生日 是 星期 几？|Dàmíng de shēngrì shì xīngqī jǐ?|Sinh nhật Đại Minh vào thứ mấy?",
    "o": [
     "星期日|xīngqīrì",
     "星期 二|xīngqī èr",
     "星期 六|xīngqī liù"
    ],
    "e": [
     3,
     6
    ],
    "x": {
     "y": "Câu 7 viết 一月五日是星期日，也是大明的生日.",
     "n": [
      "星期二 là ngày 31 tháng 12, hôm Tiểu Văn viết bài (câu 1).",
      "星期六 là sinh nhật của Tiểu Văn ở bài khóa 1."
     ],
     "g": "星期日 = 星期天 = Chủ nhật. Trong văn viết hay dùng 日, khi nói hay dùng 号."
    }
   }
  ]
 },
 "7": {
  "texts": [
   {
    "t": "Ở quán ăn",
    "hz": "你们想吃什么",
    "lines": [
     "A|你们 好！ 你们 想 吃 什么？|nǐmen hǎo! nǐmen xiǎng chī shénme?|Chào hai bạn! Hai bạn muốn ăn gì?",
     "B|有 面条儿 吗？|yǒu miàntiáor ma?|Có mì không ạ?",
     "A|今天 没有 面条儿， 有 包子 和 米饭。|jīntiān méiyǒu miàntiáor, yǒu bāozi hé mǐfàn.|Hôm nay không có mì, có bánh bao và cơm.",
     "B|包子 好吃 吗？|bāozi hǎochī ma?|Bánh bao có ngon không ạ?",
     "A|很 好吃， 很 多 人 都 喜欢 吃。|hěn hǎochī, hěn duō rén dōu xǐhuan chī.|Ngon lắm, nhiều người thích ăn.",
     "B|好， 我们 要 六 个 包子、 一 个 菜。|hǎo, wǒmen yào liù ge bāozi, yí ge cài.|Vâng, cho chúng cháu sáu cái bánh bao và một món rau.",
     "A|你们 喝 什么？|nǐmen hē shénme?|Hai bạn uống gì?",
     "B|我 要 一 杯 茶， 他 要 一 杯 水。 谢谢！|wǒ yào yì bēi chá, tā yào yì bēi shuǐ. xièxie!|Cho cháu một cốc trà, bạn ấy một cốc nước. Cảm ơn ạ!"
    ]
   },
   {
    "t": "Đói rồi!",
    "hz": "我饿了",
    "lines": [
     "A|小文， 你 在 做 什么 呢？|Xiǎo Wén, nǐ zài zuò shénme ne?|Tiểu Văn, cậu đang làm gì thế?",
     "B|我 在 想 晚饭 吃 什么 呢。|wǒ zài xiǎng wǎnfàn chī shénme ne.|Mình đang nghĩ xem bữa tối ăn gì.",
     "A|我 饿 了， 也 很 渴。 我们 去 吃饭 吧！|wǒ è le, yě hěn kě. wǒmen qù chīfàn ba!|Mình đói rồi, khát nữa. Chúng mình đi ăn đi!",
     "B|好。 你 想 吃 肉 吗？|hǎo. nǐ xiǎng chī ròu ma?|Được. Cậu muốn ăn thịt không?",
     "A|想。 你 呢？|xiǎng. nǐ ne?|Muốn. Còn cậu?",
     "B|我 不 太 喜欢 吃 肉， 我 想 吃 菜 和 鸡蛋。|wǒ bú tài xǐhuan chī ròu, wǒ xiǎng chī cài hé jīdàn.|Mình không thích ăn thịt lắm, mình muốn ăn rau và trứng.",
     "A|你 喜欢 喝 牛奶 吗？|nǐ xǐhuan hē niúnǎi ma?|Cậu có thích uống sữa không?",
     "B|喜欢。 早上 我 喝 了 一 杯 牛奶。|xǐhuan. zǎoshang wǒ hē le yì bēi niúnǎi.|Thích. Sáng nay mình đã uống một cốc sữa rồi."
    ]
   },
   {
    "t": "Mua cốc tặng bạn",
    "hz": "买杯子",
    "lines": [
     "A|你 好， 我 想 买 一 个 杯子。|nǐ hǎo, wǒ xiǎng mǎi yí ge bēizi.|Chào anh, em muốn mua một cái cốc.",
     "B|你 看， 这 个 杯子 好 吗？|nǐ kàn, zhè ge bēizi hǎo ma?|Em xem, cái cốc này được không?",
     "A|很 好。 多少 块？|hěn hǎo. duōshao kuài?|Được ạ. Bao nhiêu tệ?",
     "B|三十八 块。|sānshíbā kuài.|Ba mươi tám tệ.",
     "A|那 个 呢？|nà ge ne?|Còn cái kia?",
     "B|那 个 二十 块。 你 买 杯子 做 什么？|nà ge èrshí kuài. nǐ mǎi bēizi zuò shénme?|Cái kia hai mươi tệ. Em mua cốc làm gì?",
     "A|我 朋友 喜欢 喝 茶， 一 月 五 号 是 他 的 生日。|wǒ péngyou xǐhuan hē chá, yī yuè wǔ hào shì tā de shēngrì.|Bạn em thích uống trà, ngày 5 tháng 1 là sinh nhật bạn ấy.",
     "B|那 你 买 三十八 块 的 吧， 很 多 人 都 买 这 个。|nà nǐ mǎi sānshíbā kuài de ba, hěn duō rén dōu mǎi zhè ge.|Vậy em mua cái ba mươi tám tệ đi, nhiều người mua cái này lắm.",
     "A|好， 我 要 三十八 块 的。|hǎo, wǒ yào sānshíbā kuài de.|Vâng, em lấy cái ba mươi tám tệ."
    ]
   },
   {
    "t": "Ba bữa trong ngày",
    "hz": "早饭午饭晚饭",
    "lines": [
     "|早上 七 点， 我 吃 早饭。|zǎoshang qī diǎn, wǒ chī zǎofàn.|Bảy giờ sáng, mình ăn sáng.",
     "|我 的 早饭 是 一 个 面包、 一 个 鸡蛋 和 一 杯 牛奶。|wǒ de zǎofàn shì yí ge miànbāo, yí ge jīdàn hé yì bēi niúnǎi.|Bữa sáng của mình là một cái bánh mì, một quả trứng và một cốc sữa.",
     "|中午 我 和 大明 去 吃 午饭， 我 喜欢 吃 米饭， 他 喜欢 吃 面条儿。|zhōngwǔ wǒ hé Dàmíng qù chī wǔfàn, wǒ xǐhuan chī mǐfàn, tā xǐhuan chī miàntiáor.|Buổi trưa mình và Đại Minh đi ăn trưa, mình thích ăn cơm, cậu ấy thích ăn mì.",
     "|下午 我 去 买 了 水果。|xiàwǔ wǒ qù mǎi le shuǐguǒ.|Buổi chiều mình đi mua hoa quả.",
     "|晚饭 我 在 大明 奶奶 那儿 吃， 奶奶 做 的 菜 很 好吃。|wǎnfàn wǒ zài Dàmíng nǎinai nàr chī, nǎinai zuò de cài hěn hǎochī.|Bữa tối mình ăn ở chỗ bà nội Đại Minh, món bà nấu rất ngon.",
     "|最后 我们 吃 水果， 喝 茶。|zuìhòu wǒmen chī shuǐguǒ, hē chá.|Cuối cùng chúng mình ăn hoa quả, uống trà.",
     "|现在 我 不 饿， 也 不 渴！|xiànzài wǒ bú è, yě bù kě!|Bây giờ mình không đói, cũng không khát!"
    ]
   }
  ],
  "qs": [
   {
    "q": "他们 要 了 几 个 包子？|tāmen yào le jǐ ge bāozi?|Hai bạn gọi mấy cái bánh bao?",
    "o": [
     "六 个|liù ge",
     "一 个|yí ge",
     "两 个|liǎng ge"
    ],
    "e": [
     0,
     5
    ],
    "x": {
     "y": "Dòng 6 nói 我们要六个包子、一个菜 (cho chúng cháu sáu cái bánh bao và một món rau).",
     "n": [
      "一个 là số món rau, không phải số bánh bao.",
      "Hai là số người, không phải số bánh bao."
     ],
     "g": "要 + số lượng: gọi món, mua hàng. Lượng từ: 六个包子, 一杯茶."
    }
   },
   {
    "q": "小文 喝 什么？|Xiǎo Wén hē shénme?|Tiểu Văn uống gì?",
    "o": [
     "茶|chá",
     "水|shuǐ",
     "牛奶|niúnǎi"
    ],
    "e": [
     0,
     7
    ],
    "x": {
     "y": "Dòng 8 Tiểu Văn nói 我要一杯茶 (cho cháu một cốc trà).",
     "n": [
      "一杯水 là của bạn đi cùng (他要一杯水).",
      "Ở quán ăn không ai gọi sữa."
     ],
     "g": "Câu động từ: Chủ ngữ + 要 / 喝 + tân ngữ: 我要一杯茶, 他要一杯水."
    }
   },
   {
    "q": "小文 想 吃 什么？|Xiǎo Wén xiǎng chī shénme?|Tối nay Tiểu Văn muốn ăn gì?",
    "o": [
     "菜 和 鸡蛋|cài hé jīdàn",
     "肉|ròu",
     "包子|bāozi"
    ],
    "e": [
     1,
     5
    ],
    "x": {
     "y": "Dòng 6 Tiểu Văn nói 我想吃菜和鸡蛋 (mình muốn ăn rau và trứng).",
     "n": [
      "Đại Minh mới là người muốn ăn thịt; Tiểu Văn nói 不太喜欢吃肉.",
      "Bánh bao là món ở quán ăn trong bài khóa 1."
     ],
     "g": "想 + động từ = muốn làm gì. 不太 + động từ / tính từ = không… lắm: 不太喜欢."
    }
   },
   {
    "q": "小文 买 了 哪 个 杯子？|Xiǎo Wén mǎi le nǎ ge bēizi?|Tiểu Văn mua cái cốc nào?",
    "o": [
     "三十八 块 的|sānshíbā kuài de",
     "二十 块 的|èrshí kuài de",
     "两 个 都 买 了|liǎng ge dōu mǎi le"
    ],
    "e": [
     2,
     8
    ],
    "x": {
     "y": "Dòng 9 Tiểu Văn nói 我要三十八块的 (em lấy cái ba mươi tám tệ).",
     "n": [
      "Cái hai mươi tệ là cái kia (dòng 6), Tiểu Văn không lấy.",
      "Tiểu Văn chỉ muốn mua một cái cốc (dòng 1)."
     ],
     "g": "三十八块的 = cái (giá) 38 tệ: 的 thay cho danh từ đã biết. 买…做什么？ = mua … để làm gì?"
    }
   },
   {
    "q": "小文 的 早饭 是 什么？|Xiǎo Wén de zǎofàn shì shénme?|Bữa sáng của Tiểu Văn gồm những gì?",
    "o": [
     "面包、 鸡蛋 和 牛奶|miànbāo, jīdàn hé niúnǎi",
     "米饭 和 菜|mǐfàn hé cài",
     "面条儿 和 茶|miàntiáor hé chá"
    ],
    "e": [
     3,
     1
    ],
    "x": {
     "y": "Câu 2 viết 我的早饭是一个面包、一个鸡蛋和一杯牛奶.",
     "n": [
      "Cơm là món Tiểu Văn thích ăn buổi trưa.",
      "Mì là món Đại Minh thích, trà là đồ uống buổi tối."
     ],
     "g": "Liệt kê: A、B 和 C. 早饭 bữa sáng, 午饭 bữa trưa, 晚饭 bữa tối."
    }
   }
  ]
 },
 "8": {
  "texts": [
   {
    "t": "Ngày mai nghe viết",
    "hz": "明天有听写",
    "lines": [
     "A|大明， 明天 有 考试 吗？|Dàmíng, míngtiān yǒu kǎoshì ma?|Đại Minh, mai có thi không?",
     "B|没有 考试， 有 听写。|méiyǒu kǎoshì, yǒu tīngxiě.|Không có thi, có nghe viết.",
     "A|考 什么？|kǎo shénme?|Kiểm tra cái gì?",
     "B|第 五 课 的 课文， 在 课本 第 三十六 页。|dì wǔ kè de kèwén, zài kèběn dì sānshíliù yè.|Bài khóa của bài 5, ở trang 36 sách giáo khoa.",
     "A|我 没有 课本， 我 要 买 一 本。|wǒ méiyǒu kèběn, wǒ yào mǎi yì běn.|Mình không có sách giáo khoa, mình phải mua một quyển.",
     "B|你 先 看 我 的 吧。|nǐ xiān kàn wǒ de ba.|Cậu xem tạm của mình trước đi.",
     "A|谢谢！ 明天 几 点 上课？|xièxie! míngtiān jǐ diǎn shàngkè?|Cảm ơn! Mai mấy giờ vào học?",
     "B|八 点 上课， 九 点 半 下课。|bā diǎn shàngkè, jiǔ diǎn bàn xiàkè.|Tám giờ vào học, chín rưỡi tan lớp."
    ]
   },
   {
    "t": "Em gái Đại Minh đi học",
    "hz": "妹妹上学",
    "lines": [
     "A|你 几 点 上学？|nǐ jǐ diǎn shàngxué?|Em mấy giờ đi học?",
     "B|七 点 半 上学， 下午 四 点 放学。|qī diǎn bàn shàngxué, xiàwǔ sì diǎn fàngxué.|Bảy rưỡi em đi học, bốn giờ chiều tan học.",
     "A|你们 班 有 多少 学生？|nǐmen bān yǒu duōshao xuésheng?|Lớp em có bao nhiêu học sinh?",
     "B|有 四十 个。 我 是 小学生， 你 是 大学生， 你 有 考试 吗？|yǒu sìshí ge. wǒ shì xiǎoxuéshēng, nǐ shì dàxuéshēng, nǐ yǒu kǎoshì ma?|Có bốn mươi bạn. Em là học sinh tiểu học, chị là sinh viên, chị có thi không?",
     "A|有， 星期 五 考试。 你 呢？|yǒu, xīngqī wǔ kǎoshì. nǐ ne?|Có, thứ Sáu chị thi. Còn em?",
     "B|我 明天 有 听写， 我 不 喜欢 听写！|wǒ míngtiān yǒu tīngxiě, wǒ bù xǐhuan tīngxiě!|Mai em có nghe viết, em không thích nghe viết!",
     "A|我 教 你 吧！|wǒ jiāo nǐ ba!|Chị dạy em nhé!",
     "B|太 好 了！|tài hǎo le!|Tuyệt quá!"
    ]
   },
   {
    "t": "Trường của tôi",
    "hz": "我的大学",
    "lines": [
     "|我 是 大学生， 在 大学 学习。|wǒ shì dàxuéshēng, zài dàxué xuéxí.|Mình là sinh viên, học ở trường đại học.",
     "|我们 学院 有 八百 个 学生， 我们 班 有 十 个 学生。|wǒmen xuéyuàn yǒu bābǎi ge xuésheng, wǒmen bān yǒu shí ge xuésheng.|Học viện của mình có tám trăm sinh viên, lớp mình có mười sinh viên.",
     "|王 老师 教 我们， 我们 都 很 喜欢 她。|Wáng lǎoshī jiāo wǒmen, wǒmen dōu hěn xǐhuan tā.|Cô Vương dạy chúng mình, chúng mình đều rất quý cô.",
     "|我们 学校 有 一 个 中学 和 一 个 小学， 很 多 中学生 在 那儿 读书。|wǒmen xuéxiào yǒu yí ge zhōngxué hé yí ge xiǎoxué, hěn duō zhōngxuéshēng zài nàr dúshū.|Trường mình có một trường trung học và một trường tiểu học, nhiều học sinh trung học học ở đó.",
     "|我们 上午 在 教学楼 上课， 下午 有时 有 课。|wǒmen shàngwǔ zài jiàoxuélóu shàngkè, xiàwǔ yǒushí yǒu kè.|Buổi sáng chúng mình học ở tòa nhà giảng đường, buổi chiều có khi có tiết.",
     "|下课 了， 我 喜欢 去 买 书。|xiàkè le, wǒ xǐhuan qù mǎi shū.|Tan lớp, mình thích đi mua sách.",
     "|星期 五 有 考试， 我 要 学习 了！|xīngqī wǔ yǒu kǎoshì, wǒ yào xuéxí le!|Thứ Sáu có bài thi, mình phải học bài thôi!"
    ]
   },
   {
    "t": "Quà của Đại Minh",
    "hz": "你买了什么",
    "lines": [
     "A|大明， 你 买 了 什么？|Dàmíng, nǐ mǎi le shénme?|Đại Minh, cậu mua gì thế?",
     "B|我 买 了 两 本 书、 一 个 书包 和 三 个 本子。|wǒ mǎi le liǎng běn shū, yí ge shūbāo hé sān ge běnzi.|Mình mua hai quyển sách, một cái cặp sách và ba quyển vở.",
     "A|书包 是 你 的 吗？|shūbāo shì nǐ de ma?|Cặp sách là của cậu à?",
     "B|不 是， 是 我 妹妹 的。 后天 是 她 的 生日。|bú shì, shì wǒ mèimei de. hòutiān shì tā de shēngrì.|Không, là cho em gái mình. Ngày kia là sinh nhật em ấy.",
     "A|这 两 本 书 呢？|zhè liǎng běn shū ne?|Còn hai quyển sách này?",
     "B|一 本 是 我 的， 一 本 是 你 的。|yì běn shì wǒ de, yì běn shì nǐ de.|Một quyển của mình, một quyển của cậu.",
     "A|我 的？ 这 本 书 有 多少 页？|wǒ de? zhè běn shū yǒu duōshao yè?|Của mình á? Quyển này bao nhiêu trang?",
     "B|三百 页。 你 喜欢 读书， 你 先 看 吧！|sānbǎi yè. nǐ xǐhuan dúshū, nǐ xiān kàn ba!|Ba trăm trang. Cậu thích đọc sách, cậu đọc trước đi!"
    ]
   }
  ],
  "qs": [
   {
    "q": "明天 考 什么？|míngtiān kǎo shénme?|Mai kiểm tra nội dung gì?",
    "o": [
     "第 五 课 的 课文|dì wǔ kè de kèwén",
     "第 三十六 课|dì sānshíliù kè",
     "第 九 课 的 课文|dì jiǔ kè de kèwén"
    ],
    "e": [
     0,
     3
    ],
    "x": {
     "y": "Dòng 4 Đại Minh nói 第五课的课文，在课本第三十六页.",
     "n": [
      "三十六 là số trang, không phải số bài.",
      "Bài khóa không nhắc đến bài 9."
     ],
     "g": "第 + số + 课 = bài thứ…; 第 + số + 页 = trang thứ…. 的 nối định ngữ: 第五课的课文."
    }
   },
   {
    "q": "明天 几 点 下课？|míngtiān jǐ diǎn xiàkè?|Mai mấy giờ tan lớp?",
    "o": [
     "九 点 半|jiǔ diǎn bàn",
     "八 点|bā diǎn",
     "九 点|jiǔ diǎn"
    ],
    "e": [
     0,
     7
    ],
    "x": {
     "y": "Dòng 8 nói 八点上课，九点半下课.",
     "n": [
      "八点 là giờ vào học (上课).",
      "九点 thiếu “rưỡi” (半)."
     ],
     "g": "上课 vào học, 下课 tan lớp; 上学 đi học, 放学 tan học (ở trường phổ thông)."
    }
   },
   {
    "q": "妹妹 下午 几 点 放学？|mèimei xiàwǔ jǐ diǎn fàngxué?|Em gái Đại Minh tan học lúc mấy giờ chiều?",
    "o": [
     "四 点|sì diǎn",
     "七 点 半|qī diǎn bàn",
     "五 点|wǔ diǎn"
    ],
    "e": [
     1,
     1
    ],
    "x": {
     "y": "Dòng 2 em nói 七点半上学，下午四点放学.",
     "n": [
      "七点半 là giờ đi học buổi sáng.",
      "Bài không nhắc đến năm giờ."
     ],
     "g": "Thời gian đứng trước động từ: 下午四点放学, không nói 放学下午四点."
    }
   },
   {
    "q": "小文 的 班 有 几 个 学生？|Xiǎo Wén de bān yǒu jǐ ge xuésheng?|Lớp của Tiểu Văn có mấy sinh viên?",
    "o": [
     "十 个|shí ge",
     "八百 个|bābǎi ge",
     "四十 个|sìshí ge"
    ],
    "e": [
     2,
     1
    ],
    "x": {
     "y": "Câu 2 viết 我们班有十个学生 (lớp mình có mười sinh viên).",
     "n": [
      "八百个 là số sinh viên của cả học viện.",
      "四十个 là sĩ số lớp của em gái Đại Minh (bài khóa 2)."
     ],
     "g": "班 lớp, 学院 học viện. Câu chữ 有: Nơi chốn / tập thể + 有 + số lượng."
    }
   },
   {
    "q": "书包 是 谁 的？|shūbāo shì shéi de?|Cái cặp sách là của ai?",
    "o": [
     "大明 妹妹 的|Dàmíng mèimei de",
     "大明 的|Dàmíng de",
     "小文 的|Xiǎo Wén de"
    ],
    "e": [
     3,
     3
    ],
    "x": {
     "y": "Dòng 4 Đại Minh nói 不是，是我妹妹的。后天是她的生日.",
     "n": [
      "Tiểu Văn hỏi “có phải của cậu không” và Đại Minh nói 不是.",
      "Thứ Đại Minh dành cho Tiểu Văn là một quyển sách (dòng 6)."
     ],
     "g": "Hỏi sở hữu: …是谁的？ / …是你的吗？ Lượng từ: 两本书, 一个书包."
    }
   }
  ]
 },
 "9": {
  "texts": [
   {
    "t": "Bà hỏi chuyện học",
    "hz": "你会写汉字吗",
    "lines": [
     "A|小文， 你 会 说 中文， 也 会 写 汉字 吗？|Xiǎo Wén, nǐ huì shuō Zhōngwén, yě huì xiě hànzì ma?|Tiểu Văn, cháu biết nói tiếng Trung, có biết viết chữ Hán không?",
     "B|会。 我 会 写 三百 个 汉字。|huì. wǒ huì xiě sānbǎi ge hànzì.|Có ạ. Cháu viết được ba trăm chữ Hán.",
     "A|三百 个！ 你 学 汉语 几 年 了？|sānbǎi ge! nǐ xué Hànyǔ jǐ nián le?|Ba trăm chữ! Cháu học tiếng Hán mấy năm rồi?",
     "B|两 年 了。 在 越南 学 了 一 年 半， 在 这儿 学 了 半年。|liǎng nián le. zài Yuènán xué le yì nián bàn, zài zhèr xué le bànnián.|Hai năm rồi ạ. Ở Việt Nam học một năm rưỡi, ở đây học nửa năm.",
     "A|你 能 读 这 个 字 吗？|nǐ néng dú zhè ge zì ma?|Cháu đọc được chữ này không?",
     "B|对不起， 这 个 字 我 不 会 读。|duìbuqǐ, zhè ge zì wǒ bú huì dú.|Cháu xin lỗi, chữ này cháu không biết đọc.",
     "A|没关系， 我 会 读， 我 教 你。|méiguānxi, wǒ huì dú, wǒ jiāo nǐ.|Không sao, bà biết đọc, bà dạy cháu.",
     "B|谢谢 奶奶！ 我 记住 了。|xièxie nǎinai! wǒ jìzhù le.|Cảm ơn bà! Cháu nhớ rồi ạ."
    ]
   },
   {
    "t": "Em quên rồi à?",
    "hz": "这个字怎么读",
    "lines": [
     "A|王 老师， 这 个 字 怎么 读？|Wáng lǎoshī, zhè ge zì zěnme dú?|Cô Vương ơi, chữ này đọc thế nào ạ?",
     "B|这 个 字 我们 学 了， 你 忘 了 吗？|zhè ge zì wǒmen xué le, nǐ wàng le ma?|Chữ này chúng ta học rồi, em quên rồi à?",
     "A|对不起， 我 忘记 了。|duìbuqǐ, wǒ wàngjì le.|Em xin lỗi, em quên mất rồi.",
     "B|没关系。 你 记得 怎么 写 吗？|méiguānxi. nǐ jìde zěnme xiě ma?|Không sao. Em có nhớ cách viết không?",
     "A|记得， 我 会 写。|jìde, wǒ huì xiě.|Nhớ ạ, em biết viết.",
     "B|好， 你 试 试： 写 三 次， 读 三 次。|hǎo, nǐ shì shi: xiě sān cì, dú sān cì.|Được, em thử xem: viết ba lần, đọc ba lần.",
     "A|我 写 了， 也 读 了。 老师， 我 记住 了！|wǒ xiě le, yě dú le. lǎoshī, wǒ jìzhù le!|Em viết rồi, đọc rồi. Cô ơi, em nhớ rồi!",
     "B|很 好！ 你 学习 很 认真。|hěn hǎo! nǐ xuéxí hěn rènzhēn.|Tốt lắm! Em học rất chăm chỉ."
    ]
   },
   {
    "t": "Giờ học tiếng Trung",
    "hz": "中文课",
    "lines": [
     "|我们 学院 的 学生 都 学 外语， 我 学 中文。|wǒmen xuéyuàn de xuésheng dōu xué wàiyǔ, wǒ xué Zhōngwén.|Sinh viên học viện mình đều học ngoại ngữ, mình học tiếng Trung.",
     "|王 老师 上课 的 时候 说 汉语， 她 说 的 话 我 都 明白。|Wáng lǎoshī shàngkè de shíhou shuō Hànyǔ, tā shuō de huà wǒ dōu míngbai.|Trong giờ học cô Vương nói tiếng Hán, lời cô nói mình đều hiểu.",
     "|老师 问， 我们 回答。|lǎoshī wèn, wǒmen huídá.|Cô hỏi, chúng mình trả lời.",
     "|上课 的 时候 不 能 和 同学 说话。|shàngkè de shíhou bù néng hé tóngxué shuōhuà.|Trong giờ học không được nói chuyện với bạn.",
     "|王 老师 教 我们 汉字， 也 教 我们 很 多 知识。|Wáng lǎoshī jiāo wǒmen hànzì, yě jiāo wǒmen hěn duō zhīshi.|Cô Vương dạy chúng mình chữ Hán, cũng dạy chúng mình nhiều kiến thức.",
     "|学 的 汉字， 我 都 写 三 次， 读 三 次。|xué de hànzì, wǒ dōu xiě sān cì, dú sān cì.|Những chữ Hán đã học, mình đều viết ba lần, đọc ba lần.",
     "|我 学习 很 认真， 不 想 忘记 学 的 字。|wǒ xuéxí hěn rènzhēn, bù xiǎng wàngjì xué de zì.|Mình học rất chăm, không muốn quên những chữ đã học."
    ]
   },
   {
    "t": "Học tiếng Việt",
    "hz": "你会说什么外语",
    "lines": [
     "A|小文， 你 会 说 什么 外语？|Xiǎo Wén, nǐ huì shuō shénme wàiyǔ?|Tiểu Văn, cậu biết nói ngoại ngữ gì?",
     "B|我 会 说 中文。 你 呢？ 你 会 说 外语 吗？|wǒ huì shuō Zhōngwén. nǐ ne? nǐ huì shuō wàiyǔ ma?|Mình biết nói tiếng Trung. Còn cậu? Cậu có biết ngoại ngữ không?",
     "A|我 不 会。 我 想 学 越南 话， 你 能 教 我 吗？|wǒ bú huì. wǒ xiǎng xué Yuènán huà, nǐ néng jiāo wǒ ma?|Mình không biết. Mình muốn học tiếng Việt, cậu dạy mình được không?",
     "B|能！ 你 什么 时候 有 时间？|néng! nǐ shénme shíhou yǒu shíjiān?|Được chứ! Khi nào cậu rảnh?",
     "A|星期 六 下午 我 能 来。|xīngqī liù xiàwǔ wǒ néng lái.|Chiều thứ Bảy mình đến được.",
     "B|星期 六 下午 我 不 能， 我 有 课。 星期天 上午 吧。|xīngqī liù xiàwǔ wǒ bù néng, wǒ yǒu kè. xīngqītiān shàngwǔ ba.|Chiều thứ Bảy mình không được, mình có tiết học. Sáng Chủ nhật nhé.",
     "A|好！ 我 会 很 认真！|hǎo! wǒ huì hěn rènzhēn!|Được! Mình sẽ học thật chăm!",
     "B|好， 我 记 了： 星期天 上午 九 点。|hǎo, wǒ jì le: xīngqītiān shàngwǔ jiǔ diǎn.|Được, mình ghi lại rồi: chín giờ sáng Chủ nhật."
    ]
   }
  ],
  "qs": [
   {
    "q": "小文 会 写 多少 个 汉字？|Xiǎo Wén huì xiě duōshao ge hànzì?|Tiểu Văn viết được bao nhiêu chữ Hán?",
    "o": [
     "三百 个|sānbǎi ge",
     "一百 个|yìbǎi ge",
     "三十 个|sānshí ge"
    ],
    "e": [
     0,
     1
    ],
    "x": {
     "y": "Dòng 2 Tiểu Văn nói 我会写三百个汉字.",
     "n": [
      "Bài không nói một trăm chữ.",
      "三十个 thiếu chữ 百 (trăm); bà còn ngạc nhiên 三百个！ ở dòng 3."
     ],
     "g": "会 + động từ: biết làm (nhờ học mà biết): 会说中文, 会写汉字."
    }
   },
   {
    "q": "小文 学 汉语 几 年 了？|Xiǎo Wén xué Hànyǔ jǐ nián le?|Tiểu Văn học tiếng Hán mấy năm rồi?",
    "o": [
     "两 年|liǎng nián",
     "一 年 半|yì nián bàn",
     "半年|bànnián"
    ],
    "e": [
     0,
     3
    ],
    "x": {
     "y": "Dòng 4 nói 两年了。在越南学了一年半，在这儿学了半年 (tổng cộng hai năm).",
     "n": [
      "一年半 chỉ là thời gian học ở Việt Nam.",
      "半年 chỉ là thời gian học ở đây."
     ],
     "g": "Động từ + 了 + thời gian: 学了一年半 (đã học một năm rưỡi). …几年了？ hỏi đã bao nhiêu năm."
    }
   },
   {
    "q": "王 老师 要 小文 做 什么？|Wáng lǎoshī yào Xiǎo Wén zuò shénme?|Cô Vương bảo Tiểu Văn làm gì?",
    "o": [
     "写 三 次， 读 三 次|xiě sān cì, dú sān cì",
     "去 问 大明|qù wèn Dàmíng",
     "写 一 次|xiě yí cì"
    ],
    "e": [
     1,
     5
    ],
    "x": {
     "y": "Dòng 6 cô nói 你试试：写三次，读三次.",
     "n": [
      "Cô không bảo Tiểu Văn hỏi Đại Minh.",
      "Cô bảo viết ba lần, không phải một lần."
     ],
     "g": "试试 = thử xem (lặp động từ cho nhẹ nhàng). 忘了 / 忘记了 = quên rồi; 记住了 = nhớ kỹ rồi."
    }
   },
   {
    "q": "上课 的 时候 不 能 做 什么？|shàngkè de shíhou bù néng zuò shénme?|Trong giờ học không được làm gì?",
    "o": [
     "和 同学 说话|hé tóngxué shuōhuà",
     "回答 老师|huídá lǎoshī",
     "说 汉语|shuō Hànyǔ"
    ],
    "e": [
     2,
     3
    ],
    "x": {
     "y": "Câu 4 viết 上课的时候不能和同学说话.",
     "n": [
      "Câu 3 nói 老师问，我们回答: sinh viên phải trả lời.",
      "Câu 2 nói cô Vương nói tiếng Hán trong giờ học."
     ],
     "g": "能 / 不能: có thể / không được (vì điều kiện hoặc quy định). 和 + người + 说话 = nói chuyện với ai."
    }
   },
   {
    "q": "大明 想 学 什么？|Dàmíng xiǎng xué shénme?|Đại Minh muốn học gì?",
    "o": [
     "越南 话|Yuènán huà",
     "中文|Zhōngwén",
     "汉字|hànzì"
    ],
    "e": [
     3,
     2
    ],
    "x": {
     "y": "Dòng 3 Đại Minh nói 我想学越南话，你能教我吗？",
     "n": [
      "Đại Minh là người Trung Quốc, tiếng Trung là tiếng mẹ đẻ của cậu.",
      "Bài không nói Đại Minh muốn học chữ Hán."
     ],
     "g": "会 (biết, do học) khác 能 (có thể, làm được trong hoàn cảnh này): 我会说中文 / 星期六下午我不能."
    }
   }
  ]
 },
 "10": {
  "texts": [
   {
    "t": "Mẹ đến thăm phòng",
    "hz": "你住在哪里",
    "lines": [
     "A|小文， 你 住 在 哪里？|Xiǎo Wén, nǐ zhù zài nǎlǐ?|Tiểu Văn, con ở chỗ nào?",
     "B|我 住 在 学校， 那 是 我 住 的 楼。|wǒ zhù zài xuéxiào, nà shì wǒ zhù de lóu.|Con ở trong trường, kia là tòa nhà con ở.",
     "A|你 的 房间 在 几 楼？|nǐ de fángjiān zài jǐ lóu?|Phòng con ở tầng mấy?",
     "B|在 五 楼。 这 是 我 的 房间， 请进！|zài wǔ lóu. zhè shì wǒ de fángjiān, qǐngjìn!|Ở tầng năm. Đây là phòng con, mẹ vào đi!",
     "A|你 的 房间 有 电视 吗？|nǐ de fángjiān yǒu diànshì ma?|Phòng con có ti vi không?",
     "B|没有 电视， 有 一 个 电脑。|méiyǒu diànshì, yǒu yí ge diànnǎo.|Không có ti vi, có một cái máy tính.",
     "A|洗手间 在 哪里？|xǐshǒujiān zài nǎlǐ?|Nhà vệ sinh ở đâu?",
     "B|在 这里， 门口 那 间。|zài zhèlǐ, ménkǒu nà jiān.|Ở đây, gian cạnh cửa ra vào ạ.",
     "A|这里 很 好！ 你 爸爸 也 来 看 看 吧。|zhèlǐ hěn hǎo! nǐ bàba yě lái kàn kan ba.|Ở đây tốt đấy! Bố con cũng vào xem đi."
    ]
   },
   {
    "t": "Ví của con đâu?",
    "hz": "我的钱包呢",
    "lines": [
     "A|妈妈， 我 要 去 买 东西， 我 的 钱包 呢？|māma, wǒ yào qù mǎi dōngxi, wǒ de qiánbāo ne?|Mẹ ơi, con đi mua đồ, ví của con đâu rồi?",
     "B|你 的 衣服 在 门口， 你 看 看。|nǐ de yīfu zài ménkǒu, nǐ kàn kan.|Quần áo của con ở cửa ra vào, con xem thử.",
     "A|钱包 在， 钱 也 在。 我 的 手机 呢？|qiánbāo zài, qián yě zài. wǒ de shǒujī ne?|Ví đây rồi, tiền cũng còn. Điện thoại của con đâu?",
     "B|手机 在 楼上。 你 要 打电话 吗？|shǒujī zài lóushàng. nǐ yào dǎdiànhuà ma?|Điện thoại ở trên lầu. Con cần gọi điện à?",
     "A|是， 我 和 小文 去 买 东西， 我 要 打电话。|shì, wǒ hé Xiǎo Wén qù mǎi dōngxi, wǒ yào dǎdiànhuà.|Vâng, con với Tiểu Văn đi mua đồ, con phải gọi điện cho bạn ấy.",
     "B|楼上 的 手机 没有 电 了。|lóushàng de shǒujī méiyǒu diàn le.|Điện thoại trên lầu hết pin rồi.",
     "A|那 怎么 打电话？|nà zěnme dǎdiànhuà?|Thế thì gọi điện bằng gì ạ?",
     "B|家里 有 电话， 这里！|jiālǐ yǒu diànhuà, zhèlǐ!|Trong nhà có điện thoại bàn, đây này!"
    ]
   },
   {
    "t": "Nhà của tôi",
    "hz": "我的家",
    "lines": [
     "|我 家 在 三 楼， 我们 的 房子 有 三 个 房间。|wǒ jiā zài sān lóu, wǒmen de fángzi yǒu sān ge fángjiān.|Nhà mình ở tầng ba, căn hộ có ba phòng.",
     "|爸爸 妈妈 住 一 间， 我 住 一 间， 妹妹 住 一 间。|bàba māma zhù yì jiān, wǒ zhù yì jiān, mèimei zhù yì jiān.|Bố mẹ ở một phòng, mình ở một phòng, em gái ở một phòng.",
     "|爷爷 奶奶 不 住 在 这里， 他们 住 在 楼下。|yéye nǎinai bú zhù zài zhèlǐ, tāmen zhù zài lóuxià.|Ông bà không ở đây, ông bà ở tầng dưới.",
     "|我 的 房间 有 床、 桌子 和 电脑， 没有 电视。|wǒ de fángjiān yǒu chuáng, zhuōzi hé diànnǎo, méiyǒu diànshì.|Phòng mình có giường, bàn và máy tính, không có ti vi.",
     "|爸爸 喜欢 看 电视， 他 的 房间 有 一 个 电视机。|bàba xǐhuan kàn diànshì, tā de fángjiān yǒu yí ge diànshìjī.|Bố thích xem ti vi, phòng bố có một cái ti vi.",
     "|星期天 我 在家 洗 衣服， 星期 一 穿。|xīngqītiān wǒ zàijiā xǐ yīfu, xīngqī yī chuān.|Chủ nhật mình ở nhà giặt quần áo, để thứ Hai mặc.",
     "|我 很 喜欢 我 的 家！|wǒ hěn xǐhuan wǒ de jiā!|Mình rất thích nhà của mình!"
    ]
   },
   {
    "t": "Gọi điện cho mẹ",
    "hz": "打电话",
    "lines": [
     "A|妈妈， 是 我， 小文！|māma, shì wǒ, Xiǎo Wén!|Mẹ ơi, con đây, Tiểu Văn đây!",
     "B|小文！ 你 好 吗？ 你 在 哪里？|Xiǎo Wén! nǐ hǎo ma? nǐ zài nǎlǐ?|Tiểu Văn! Con khỏe không? Con đang ở đâu?",
     "A|我 很 好， 我 在 大明 家里。|wǒ hěn hǎo, wǒ zài Dàmíng jiālǐ.|Con khỏe, con đang ở nhà Đại Minh.",
     "B|你 在 那里 做 什么？|nǐ zài nàlǐ zuò shénme?|Con ở đó làm gì?",
     "A|今天 是 大明 的 生日， 我们 在 吃饭。|jīntiān shì Dàmíng de shēngrì, wǒmen zài chīfàn.|Hôm nay là sinh nhật Đại Minh, bọn con đang ăn cơm.",
     "B|你 有 钱 吗？ 衣服 多 不 多？|nǐ yǒu qián ma? yīfu duō bu duō?|Con có tiền không? Quần áo có đủ không?",
     "A|有 钱， 衣服 也 很 多。 妈妈， 我 的 手机 没有 电 了， 晚上 打电话， 好 吗？|yǒu qián, yīfu yě hěn duō. māma, wǒ de shǒujī méiyǒu diàn le, wǎnshang dǎdiànhuà, hǎo ma?|Con có tiền, quần áo cũng nhiều. Mẹ ơi, điện thoại con sắp hết pin, tối con gọi lại nhé?",
     "B|好！ 再见！|hǎo! zàijiàn!|Ừ! Tạm biệt con!"
    ]
   }
  ],
  "qs": [
   {
    "q": "小文 的 房间 在 几 楼？|Xiǎo Wén de fángjiān zài jǐ lóu?|Phòng của Tiểu Văn ở tầng mấy?",
    "o": [
     "五 楼|wǔ lóu",
     "三 楼|sān lóu",
     "一 楼|yī lóu"
    ],
    "e": [
     0,
     3
    ],
    "x": {
     "y": "Dòng 4 Tiểu Văn nói 在五楼.",
     "n": [
      "三楼 là tầng nhà Đại Minh (bài khóa 3).",
      "Bài không nhắc đến tầng một."
     ],
     "g": "Số + 楼 = tầng…: 五楼. Hỏi: 在几楼？"
    }
   },
   {
    "q": "小文 的 房间 有 什么？|Xiǎo Wén de fángjiān yǒu shénme?|Phòng của Tiểu Văn có gì?",
    "o": [
     "一 个 电脑|yí ge diànnǎo",
     "一 个 电视|yí ge diànshì",
     "电视 和 电脑|diànshì hé diànnǎo"
    ],
    "e": [
     0,
     5
    ],
    "x": {
     "y": "Dòng 6 Tiểu Văn nói 没有电视，有一个电脑.",
     "n": [
      "Tiểu Văn nói rõ không có ti vi.",
      "Chỉ có máy tính, không có ti vi."
     ],
     "g": "Câu chữ 有 và phủ định 没有: 没有电视，有一个电脑."
    }
   },
   {
    "q": "大明 的 钱包 在 哪里？|Dàmíng de qiánbāo zài nǎlǐ?|Ví của Đại Minh ở đâu?",
    "o": [
     "门口|ménkǒu",
     "楼上|lóushàng",
     "楼下|lóuxià"
    ],
    "e": [
     1,
     1
    ],
    "x": {
     "y": "Dòng 2 mẹ nói 你的衣服在门口，你看看; dòng 3 Đại Minh tìm thấy ví ở đó: 钱包在，钱也在.",
     "n": [
      "楼上 là chỗ để điện thoại di động (dòng 4).",
      "Tầng dưới là nơi ông bà Đại Minh ở (bài khóa 3), không liên quan đến cái ví."
     ],
     "g": "在 + nơi chốn: 衣服在门口, 手机在楼上. 看看 = xem thử."
    }
   },
   {
    "q": "||Vì sao Đại Minh không dùng điện thoại di động được?",
    "o": [
     "手机 没有 电 了|shǒujī méiyǒu diàn le",
     "手机 不 在 家里|shǒujī bú zài jiālǐ",
     "他 没有 钱|tā méiyǒu qián"
    ],
    "e": [
     1,
     5
    ],
    "x": {
     "y": "Dòng 6 mẹ nói 楼上的手机没有电了 (điện thoại trên lầu hết pin rồi).",
     "n": [
      "Điện thoại vẫn ở trong nhà, trên lầu (dòng 4).",
      "Dòng 3 nói 钱也在, Đại Minh có tiền."
     ],
     "g": "没有电了 = hết điện, hết pin. 了 cuối câu báo tình hình đã thay đổi."
    }
   },
   {
    "q": "大明 的 爷爷 奶奶 住 在 哪里？|Dàmíng de yéye nǎinai zhù zài nǎlǐ?|Ông bà của Đại Minh sống ở đâu?",
    "o": [
     "楼下|lóuxià",
     "楼上|lóushàng",
     "大明 的 房间|Dàmíng de fángjiān"
    ],
    "e": [
     2,
     2
    ],
    "x": {
     "y": "Câu 3 viết 爷爷奶奶不住在这里，他们住在楼下.",
     "n": [
      "Bài không nói ông bà ở tầng trên.",
      "Phòng của Đại Minh chỉ có Đại Minh ở (câu 2)."
     ],
     "g": "住在 + nơi chốn = sống ở…. 楼上 tầng trên, 楼下 tầng dưới."
    }
   },
   {
    "q": "小文 在 哪里 打电话？|Xiǎo Wén zài nǎlǐ dǎdiànhuà?|Tiểu Văn gọi điện cho mẹ từ đâu?",
    "o": [
     "大明 家里|Dàmíng jiālǐ",
     "越南|Yuènán",
     "学校|xuéxiào"
    ],
    "e": [
     3,
     2
    ],
    "x": {
     "y": "Dòng 3 Tiểu Văn nói 我在大明家里.",
     "n": [
      "Người đang ở Việt Nam là mẹ Tiểu Văn.",
      "Tiểu Văn ở trường, nhưng hôm nay đến nhà Đại Minh dự sinh nhật."
     ],
     "g": "在 + nơi chốn + 做 什么: 你在那里做什么？ 在 + động từ: đang làm: 我们在吃饭."
    }
   }
  ]
 },
 "11": {
  "texts": [
   {
    "t": "Hỏi đường trong trường",
    "hz": "王老师在哪儿",
    "lines": [
     "A|请问， 王 老师 在 哪儿？|qǐngwèn, Wáng lǎoshī zài nǎr?|Xin hỏi, cô Vương ở đâu ạ?",
     "B|她 在 楼上， 二 楼 左边 第 一 个 房间。|tā zài lóushàng, èr lóu zuǒbian dì yī ge fángjiān.|Cô ở trên lầu, phòng đầu tiên bên trái tầng hai.",
     "A|是 这边 吗？|shì zhèbian ma?|Bên này phải không ạ?",
     "B|不 是， 这边 是 右边。 你 上 二 楼， 左边 第 一 个 房间 是 王 老师 的。|bú shì, zhèbian shì yòubian. nǐ shàng èr lóu, zuǒbian dì yī ge fángjiān shì Wáng lǎoshī de.|Không phải, bên này là bên phải. Em lên tầng hai, phòng đầu tiên bên trái là của cô Vương.",
     "A|谢谢！ 洗手间 在 哪儿？|xièxie! xǐshǒujiān zài nǎr?|Cảm ơn ạ! Nhà vệ sinh ở đâu ạ?",
     "B|在 一 楼， 门 的 旁边。|zài yī lóu, mén de pángbiān.|Ở tầng một, bên cạnh cửa.",
     "A|是 外边 那 个 门 吗？|shì wàibian nà ge mén ma?|Có phải cửa bên ngoài kia không ạ?",
     "B|不 是， 是 里边 这 个 门。|bú shì, shì lǐbian zhè ge mén.|Không phải, là cửa bên trong này.",
     "A|谢谢 您！|xièxie nín!|Em cảm ơn ạ!"
    ]
   },
   {
    "t": "Điện thoại đâu rồi?",
    "hz": "我的手机呢",
    "lines": [
     "A|大明， 我 的 手机 呢？ 桌子 上边 没有。|Dàmíng, wǒ de shǒujī ne? zhuōzi shàngbian méiyǒu.|Đại Minh, điện thoại của mình đâu? Trên bàn không có.",
     "B|你 看 看 桌子 下边。|nǐ kàn kan zhuōzi xiàbian.|Cậu xem thử dưới gầm bàn.",
     "A|下边 有 一 个 手机， 不 是 我 的。|xiàbian yǒu yí ge shǒujī, bú shì wǒ de.|Dưới đó có một cái điện thoại, không phải của mình.",
     "B|那 是 我 的！ 你 的 书包 里 有 吗？|nà shì wǒ de! nǐ de shūbāo li yǒu ma?|Đó là của mình! Trong cặp cậu có không?",
     "A|书包 里 也 没有。|shūbāo li yě méiyǒu.|Trong cặp cũng không có.",
     "B|床 上 有 很 多 衣服， 是不是 在 衣服 中间？|chuáng shang yǒu hěn duō yīfu, shìbushì zài yīfu zhōngjiān?|Trên giường nhiều quần áo, có phải ở giữa đống quần áo không?",
     "A|在 这里！ 在 衣服 下边。 谢谢 你！|zài zhèlǐ! zài yīfu xiàbian. xièxie nǐ!|Đây rồi! Ở dưới đống quần áo. Cảm ơn cậu!",
     "B|不客气。 我们 的 手机 都 在 下边！|búkèqi. wǒmen de shǒujī dōu zài xiàbian!|Không có gì. Điện thoại của hai đứa mình đều nằm ở dưới!"
    ]
   },
   {
    "t": "Trường của chúng tôi",
    "hz": "我们的学校",
    "lines": [
     "|这 是 我们 的 大学。|zhè shì wǒmen de dàxué.|Đây là trường đại học của chúng mình.",
     "|学校 的 前边 是 教学楼， 后边 是 我 住 的 楼。|xuéxiào de qiánbian shì jiàoxuélóu, hòubian shì wǒ zhù de lóu.|Phía trước trường là tòa giảng đường, phía sau là tòa nhà mình ở.",
     "|教学楼 的 东边 是 一 个 中学， 西边 是 一 个 小学。|jiàoxuélóu de dōngbian shì yí ge zhōngxué, xībian shì yí ge xiǎoxué.|Phía đông tòa giảng đường là một trường trung học, phía tây là một trường tiểu học.",
     "|学校 的 南边 和 北边 都 有 门， 南边 的 门 人 很 多。|xuéxiào de nánbian hé běibian dōu yǒu mén, nánbian de mén rén hěn duō.|Phía nam và phía bắc trường đều có cổng, cổng phía nam rất đông người.",
     "|我们 班 在 教学楼 三 楼， 左边 是 王 老师 的 房间， 右边 是 洗手间。|wǒmen bān zài jiàoxuélóu sān lóu, zuǒbian shì Wáng lǎoshī de fángjiān, yòubian shì xǐshǒujiān.|Lớp mình ở tầng ba tòa giảng đường, bên trái là phòng cô Vương, bên phải là nhà vệ sinh.",
     "|中午， 我 和 大明 一边 吃饭， 一边 说话。|zhōngwǔ, wǒ hé Dàmíng yìbiān chīfàn, yìbiān shuōhuà.|Buổi trưa, mình và Đại Minh vừa ăn cơm vừa nói chuyện.",
     "|我 很 喜欢 我们 的 学校。|wǒ hěn xǐhuan wǒmen de xuéxiào.|Mình rất thích trường của chúng mình."
    ]
   },
   {
    "t": "Chọn bàn ở quán",
    "hz": "我们坐哪儿",
    "lines": [
     "A|里边 人 很 多， 我们 在 外边 吃 吧。|lǐbian rén hěn duō, wǒmen zài wàibian chī ba.|Bên trong đông người quá, chúng mình ăn ở bên ngoài đi.",
     "B|好。 那边 有 桌子。|hǎo. nàbian yǒu zhuōzi.|Được. Bên kia có bàn.",
     "A|中间 的 桌子 有 人 吗？|zhōngjiān de zhuōzi yǒu rén ma?|Bàn ở giữa có người chưa?",
     "B|有 人。 左边 的 没有 人。|yǒu rén. zuǒbian de méiyǒu rén.|Có người rồi. Bàn bên trái không có ai.",
     "A|好， 我们 去 左边。 你 吃 什么？|hǎo, wǒmen qù zuǒbian. nǐ chī shénme?|Được, chúng mình qua bên trái. Cậu ăn gì?",
     "B|我 吃 面条儿。 你 看， 前边 是 王 老师！|wǒ chī miàntiáor. nǐ kàn, qiánbian shì Wáng lǎoshī!|Mình ăn mì. Cậu nhìn kìa, phía trước là cô Vương!",
     "A|王 老师 后边 的 人 是 谁？|Wáng lǎoshī hòubian de rén shì shéi?|Người phía sau cô Vương là ai thế?",
     "B|是 她 的 先生。|shì tā de xiānsheng.|Là chồng cô.",
     "A|王 老师 好！ 你们 来 这边 吧！|Wáng lǎoshī hǎo! nǐmen lái zhèbian ba!|Chào cô Vương! Cô chú qua bên này đi ạ!"
    ]
   }
  ],
  "qs": [
   {
    "q": "王 老师 的 房间 在 哪儿？|Wáng lǎoshī de fángjiān zài nǎr?|Phòng của cô Vương ở đâu?",
    "o": [
     "二 楼 左边|èr lóu zuǒbian",
     "二 楼 右边|èr lóu yòubian",
     "一 楼|yī lóu"
    ],
    "e": [
     0,
     1
    ],
    "x": {
     "y": "Dòng 2 nói 二楼左边第一个房间; dòng 4 nhắc lại: 左边第一个房间是王老师的.",
     "n": [
      "Dòng 4 nói 这边是右边, phòng cô ở bên trái.",
      "一楼 là chỗ nhà vệ sinh (dòng 6)."
     ],
     "g": "Vị trí: 左边 bên trái, 右边 bên phải, 这边 bên này, 那边 bên kia. 第一个房间 = phòng thứ nhất."
    }
   },
   {
    "q": "洗手间 在 哪儿？|xǐshǒujiān zài nǎr?|Nhà vệ sinh ở đâu?",
    "o": [
     "一 楼 门 的 旁边|yī lóu mén de pángbiān",
     "二 楼 左边|èr lóu zuǒbian",
     "外边|wàibian"
    ],
    "e": [
     0,
     5
    ],
    "x": {
     "y": "Dòng 6 nói 在一楼，门的旁边.",
     "n": [
      "二楼左边 là phòng cô Vương.",
      "Dòng 8 nói là cửa bên trong (里边), không phải bên ngoài."
     ],
     "g": "Danh từ + 的 + từ chỉ vị trí: 门的旁边 = bên cạnh cửa. 旁边 = bên cạnh."
    }
   },
   {
    "q": "小文 的 手机 在 哪儿？|Xiǎo Wén de shǒujī zài nǎr?|Điện thoại của Tiểu Văn ở đâu?",
    "o": [
     "衣服 下边|yīfu xiàbian",
     "桌子 下边|zhuōzi xiàbian",
     "书包 里|shūbāo li"
    ],
    "e": [
     1,
     6
    ],
    "x": {
     "y": "Dòng 7 Tiểu Văn nói 在这里！在衣服下边.",
     "n": [
      "Điện thoại dưới gầm bàn là của Đại Minh (dòng 4).",
      "Dòng 5 nói 书包里也没有."
     ],
     "g": "Từ chỉ vị trí đứng sau danh từ: 桌子上, 书包里, 衣服下边 (khác tiếng Việt: trên bàn, trong cặp)."
    }
   },
   {
    "q": "教学楼 的 东边 是 什么？|jiàoxuélóu de dōngbian shì shénme?|Phía đông tòa giảng đường là gì?",
    "o": [
     "中学|zhōngxué",
     "小学|xiǎoxué",
     "洗手间|xǐshǒujiān"
    ],
    "e": [
     2,
     2
    ],
    "x": {
     "y": "Câu 3 viết 教学楼的东边是一个中学.",
     "n": [
      "小学 ở phía tây (西边).",
      "Nhà vệ sinh ở tầng ba, bên phải lớp học (câu 5)."
     ],
     "g": "Câu 是 chỉ vị trí: Nơi chốn + 是 + vật: 东边是一个中学. 东 đông, 西 tây, 南 nam, 北 bắc."
    }
   },
   {
    "q": "王 老师 后边 的 人 是 谁？|Wáng lǎoshī hòubian de rén shì shéi?|Người phía sau cô Vương là ai?",
    "o": [
     "她 的 先生|tā de xiānsheng",
     "她 的 学生|tā de xuésheng",
     "大明|Dàmíng"
    ],
    "e": [
     3,
     7
    ],
    "x": {
     "y": "Dòng 8 trả lời 是她的先生 (là chồng cô).",
     "n": [
      "Bài không nói người đó là học sinh của cô.",
      "Đại Minh đang ngồi ăn cùng Tiểu Văn."
     ],
     "g": "先生 có nghĩa “ông, ngài” và “chồng”: 她的先生 = chồng của cô ấy."
    }
   }
  ]
 },
 "12": {
  "texts": [
   {
    "t": "Cậu từ đâu đến?",
    "hz": "你从哪儿来",
    "lines": [
     "A|大明， 你 从 哪儿 来？|Dàmíng, nǐ cóng nǎr lái?|Đại Minh, cậu từ đâu đến thế?",
     "B|我 从 我 哥哥 那儿 来。 你 去 哪儿？|wǒ cóng wǒ gēge nàr lái. nǐ qù nǎr?|Mình từ chỗ anh trai mình đến. Cậu đi đâu đấy?",
     "A|我 去 王 老师 家。 你 去 过 王 老师 家 吗？|wǒ qù Wáng lǎoshī jiā. nǐ qù guo Wáng lǎoshī jiā ma?|Mình đến nhà cô Vương. Cậu đến nhà cô Vương bao giờ chưa?",
     "B|没有 去 过。 你 怎么 去？|méiyǒu qù guo. nǐ zěnme qù?|Chưa đến bao giờ. Cậu đi bằng cách nào?",
     "A|我 走路 去。 你 跟 我 去 吧！|wǒ zǒulù qù. nǐ gēn wǒ qù ba!|Mình đi bộ. Cậu đi cùng mình nhé!",
     "B|好！ 几 点 回来？|hǎo! jǐ diǎn huílai?|Được! Mấy giờ về?",
     "A|五 点 回来。 从 三 点 到 五 点， 我们 在 王 老师 家。|wǔ diǎn huílai. cóng sān diǎn dào wǔ diǎn, wǒmen zài Wáng lǎoshī jiā.|Năm giờ về. Từ ba giờ đến năm giờ, chúng mình ở nhà cô Vương.",
     "B|好， 我们 走！|hǎo, wǒmen zǒu!|Được, chúng mình đi thôi!"
    ]
   },
   {
    "t": "Ở nhà cô Vương",
    "hz": "请进来",
    "lines": [
     "A|你们 到 了！ 请 进来！|nǐmen dào le! qǐng jìnlai!|Các em đến rồi! Vào đi!",
     "B|王 老师 好！ 这 是 大明。|Wáng lǎoshī hǎo! zhè shì Dàmíng.|Chào cô Vương! Đây là Đại Minh ạ.",
     "A|大明， 你 好！ 请 坐下。|Dàmíng, nǐ hǎo! qǐng zuòxia.|Chào Đại Minh! Em ngồi đi.",
     "B|谢谢 老师！ 您 先生 呢？|xièxie lǎoshī! nín xiānsheng ne?|Cảm ơn cô! Chú đâu rồi ạ?",
     "A|他 出去 了， 一会儿 回来。|tā chūqu le, yíhuìr huílai.|Chú ra ngoài rồi, lát nữa về.",
     "B|您 的 孩子 呢？|nín de háizi ne?|Còn con cô đâu ạ?",
     "A|他 在 里边 看 电视。|tā zài lǐbian kàn diànshì.|Bé đang xem ti vi ở trong phòng.",
     "B|他 出来 了！ 你 好！|tā chūlai le! nǐ hǎo!|Bé ra rồi kìa! Chào em!"
    ]
   },
   {
    "t": "Một ngày của Đại Minh",
    "hz": "回到家里",
    "lines": [
     "|早上 七 点， 我 从 家里 出来， 走路 去 学校。|zǎoshang qī diǎn, wǒ cóng jiālǐ chūlai, zǒulù qù xuéxiào.|Bảy giờ sáng, mình ra khỏi nhà, đi bộ đến trường.",
     "|七 点 五十， 我 来到 学校 门口， 跑 进 教学楼。|qī diǎn wǔshí, wǒ láidào xuéxiào ménkǒu, pǎo jìn jiàoxuélóu.|Bảy giờ năm mươi, mình đến cổng trường, chạy vào tòa giảng đường.",
     "|王 老师 进来 了， 我们 都 站 起来。|Wáng lǎoshī jìnlai le, wǒmen dōu zhàn qǐlai.|Cô Vương bước vào, chúng mình đều đứng dậy.",
     "|老师 说： 请 坐下。|lǎoshī shuō: qǐng zuòxia.|Cô nói: Mời các em ngồi.",
     "|下午 五 点， 我 回到 家里。|xiàwǔ wǔ diǎn, wǒ huídào jiālǐ.|Năm giờ chiều, mình về đến nhà.",
     "|妹妹 从 房间 里 跑 出来， 说： 哥哥， 你 回来 了！|mèimei cóng fángjiān li pǎo chūlai, shuō: gēge, nǐ huílai le!|Em gái từ trong phòng chạy ra, nói: Anh về rồi!",
     "|我 跟 妹妹 去 楼下 奶奶 那儿 吃 晚饭。|wǒ gēn mèimei qù lóuxià nǎinai nàr chī wǎnfàn.|Mình cùng em gái xuống tầng dưới ăn tối ở chỗ bà nội."
    ]
   },
   {
    "t": "Chúng em về đây ạ",
    "hz": "我们回去了",
    "lines": [
     "A|王 老师， 五 点 了， 我们 回去 了。|Wáng lǎoshī, wǔ diǎn le, wǒmen huíqu le.|Cô Vương ơi, năm giờ rồi, chúng em về ạ.",
     "B|好。 你们 怎么 回去？|hǎo. nǐmen zěnme huíqu?|Ừ. Các em về bằng cách nào?",
     "A|走路 回去。 大明 回家， 我 回 学校。|zǒulù huíqu. Dàmíng huíjiā, wǒ huí xuéxiào.|Đi bộ về ạ. Đại Minh về nhà, em về trường.",
     "B|下次 你们 跟 同学 来 吧！|xiàcì nǐmen gēn tóngxué lái ba!|Lần sau các em rủ các bạn cùng đến nhé!",
     "A|好！ 老师， 您 先生 回来 了！|hǎo! lǎoshī, nín xiānsheng huílai le!|Vâng! Cô ơi, chú về rồi kìa!",
     "B|你们 进去 坐 一会儿 吧。|nǐmen jìnqu zuò yíhuìr ba.|Các em vào trong ngồi một lát đã.",
     "A|不 了， 谢谢！ 我们 走 了， 再见！|bù le, xièxie! wǒmen zǒu le, zàijiàn!|Thôi ạ, cảm ơn cô! Chúng em đi đây, chào cô ạ!",
     "B|再见！|zàijiàn!|Chào các em!"
    ]
   }
  ],
  "qs": [
   {
    "q": "大明 从 哪儿 来？|Dàmíng cóng nǎr lái?|Đại Minh từ đâu đến?",
    "o": [
     "他 哥哥 那儿|tā gēge nàr",
     "王 老师 家|Wáng lǎoshī jiā",
     "学校|xuéxiào"
    ],
    "e": [
     0,
     1
    ],
    "x": {
     "y": "Dòng 2 Đại Minh nói 我从我哥哥那儿来.",
     "n": [
      "Nhà cô Vương là nơi hai bạn sắp đến.",
      "Bài không nói Đại Minh từ trường đến."
     ],
     "g": "从 + nơi chốn + 来 = từ … đến. Người + 那儿 = chỗ của người đó: 我哥哥那儿."
    }
   },
   {
    "q": "大明 去 过 王 老师 家 吗？|Dàmíng qù guo Wáng lǎoshī jiā ma?|Đại Minh đã từng đến nhà cô Vương chưa?",
    "o": [
     "没有 去 过|méiyǒu qù guo",
     "去 过 一 次|qù guo yí cì",
     "去 过 两 次|qù guo liǎng cì"
    ],
    "e": [
     0,
     3
    ],
    "x": {
     "y": "Dòng 4 Đại Minh nói 没有去过 (chưa từng đến).",
     "n": [
      "Đại Minh chưa đến lần nào.",
      "Đại Minh chưa đến lần nào, nên càng không thể là hai lần."
     ],
     "g": "过 sau động từ: đã từng. Phủ định: 没有 + động từ + 过: 没有去过."
    }
   },
   {
    "q": "王 老师 的 先生 去 哪儿 了？|Wáng lǎoshī de xiānsheng qù nǎr le?|Lúc hai bạn đến, chồng cô Vương ở đâu?",
    "o": [
     "出去 了|chūqu le",
     "在 里边|zài lǐbian",
     "在 学校|zài xuéxiào"
    ],
    "e": [
     1,
     4
    ],
    "x": {
     "y": "Dòng 5 cô nói 他出去了，一会儿回来.",
     "n": [
      "Người ở bên trong là con của cô (dòng 7).",
      "Bài không nhắc đến trường học."
     ],
     "g": "Bổ ngữ xu hướng: 出去 ra ngoài (rời xa người nói), 进来 vào (về phía người nói), 回来 quay về."
    }
   },
   {
    "q": "谁 从 房间 里 跑 出来？|shéi cóng fángjiān li pǎo chūlai?|Ai từ trong phòng chạy ra?",
    "o": [
     "大明 的 妹妹|Dàmíng de mèimei",
     "王 老师|Wáng lǎoshī",
     "大明 的 奶奶|Dàmíng de nǎinai"
    ],
    "e": [
     2,
     5
    ],
    "x": {
     "y": "Câu 6 viết 妹妹从房间里跑出来，说：哥哥，你回来了！",
     "n": [
      "Cô Vương bước vào lớp học buổi sáng (câu 3).",
      "Bà nội ở tầng dưới (câu 7)."
     ],
     "g": "Động từ + 出来: chạy ra, đi ra về phía người nói. 从 + nơi chốn + 里 = từ trong…."
    }
   },
   {
    "q": "小文 怎么 回去？|Xiǎo Wén zěnme huíqu?|Tiểu Văn về bằng cách nào?",
    "o": [
     "走路 回去|zǒulù huíqu",
     "跟 王 老师 回去|gēn Wáng lǎoshī huíqu",
     "跑 回去|pǎo huíqu"
    ],
    "e": [
     3,
     2
    ],
    "x": {
     "y": "Dòng 3 Tiểu Văn nói 走路回去。大明回家，我回学校.",
     "n": [
      "Cô Vương ở lại nhà, không đi cùng.",
      "Bài không nói Tiểu Văn chạy về."
     ],
     "g": "怎么 + động từ: hỏi cách làm. 回去 về (nơi khác), 回家 về nhà."
    }
   }
  ]
 },
 "13": {
  "texts": [
   {
    "t": "Kế hoạch đi Bắc Kinh",
    "hz": "我们去北京吧",
    "lines": [
     "A|小文， 你 去 过 北京 吗？|Xiǎo Wén, nǐ qù guo Běijīng ma?|Tiểu Văn, cậu đến Bắc Kinh bao giờ chưa?",
     "B|没有 去 过。 北京 远 吗？|méiyǒu qù guo. Běijīng yuǎn ma?|Chưa đến bao giờ. Bắc Kinh có xa không?",
     "A|很 远。 坐 火车 要 十 个 小时， 坐 飞机 要 两 个 小时。|hěn yuǎn. zuò huǒchē yào shí ge xiǎoshí, zuò fēijī yào liǎng ge xiǎoshí.|Rất xa. Đi tàu hỏa mất mười tiếng, đi máy bay mất hai tiếng.",
     "B|我 想 坐 飞机 去。|wǒ xiǎng zuò fēijī qù.|Mình muốn đi máy bay.",
     "A|好， 我 来 买 机票。 你 有 中国 地图 吗？|hǎo, wǒ lái mǎi jīpiào. nǐ yǒu Zhōngguó dìtú ma?|Được, để mình mua vé máy bay. Cậu có bản đồ Trung Quốc không?",
     "B|有， 在 我 的 手机 里。 你 看， 北京 在 这里。|yǒu, zài wǒ de shǒujī li. nǐ kàn, Běijīng zài zhèlǐ.|Có, trong điện thoại mình. Cậu xem, Bắc Kinh ở đây.",
     "A|我们 星期 五 走， 星期天 回来， 好 吗？|wǒmen xīngqī wǔ zǒu, xīngqītiān huílai, hǎo ma?|Chúng mình thứ Sáu đi, Chủ nhật về, được không?",
     "B|好！ 我们 怎么 去 机场？|hǎo! wǒmen zěnme qù jīchǎng?|Được! Chúng mình ra sân bay bằng gì?",
     "A|我们 打车 去。|wǒmen dǎchē qù.|Chúng mình bắt taxi đi."
    ]
   },
   {
    "t": "Trên đường ra sân bay",
    "hz": "去机场的路上",
    "lines": [
     "|星期 五 早上 八 点， 我 和 大明 打车 去 机场， 我们 上车 的 地点 是 学校 门口。|xīngqī wǔ zǎoshang bā diǎn, wǒ hé Dàmíng dǎchē qù jīchǎng, wǒmen shàngchē de dìdiǎn shì xuéxiào ménkǒu.|Tám giờ sáng thứ Sáu, mình và Đại Minh bắt taxi ra sân bay, chỗ chúng mình lên xe là cổng trường.",
     "|路上 汽车 很 多， 马路 上 人 也 很 多。|lùshang qìchē hěn duō, mǎlù shang rén yě hěn duō.|Trên đường rất nhiều ô tô, ngoài phố người cũng đông.",
     "|开车 的 先生 是 北京 人， 他 说 北京 很 好。|kāichē de xiānsheng shì Běijīng rén, tā shuō Běijīng hěn hǎo.|Bác lái xe là người Bắc Kinh, bác nói Bắc Kinh rất đẹp.",
     "|在 车上， 大明 说： 我们 的 飞机 是 十一 点 的。|zài chēshang, Dàmíng shuō: wǒmen de fēijī shì shíyī diǎn de.|Trên xe, Đại Minh nói: Chuyến bay của chúng mình lúc mười một giờ.",
     "|九 点 半， 我们 在 机场 门口 下车。|jiǔ diǎn bàn, wǒmen zài jīchǎng ménkǒu xiàchē.|Chín rưỡi, chúng mình xuống xe ở cửa sân bay.",
     "|这 是 我 第 一 次 去 北京。|zhè shì wǒ dì yī cì qù Běijīng.|Đây là lần đầu tiên mình đi Bắc Kinh.",
     "|飞机 飞 了 两 个 小时， 下午 一 点 我们 到 了 北京！|fēijī fēi le liǎng ge xiǎoshí, xiàwǔ yī diǎn wǒmen dào le Běijīng!|Máy bay bay hai tiếng, một giờ chiều chúng mình đến Bắc Kinh!"
    ]
   },
   {
    "t": "Trên máy bay",
    "hz": "你是哪国人",
    "lines": [
     "A|你 好！ 你 是 哪 国 人？|nǐ hǎo! nǐ shì nǎ guó rén?|Chào bạn! Bạn là người nước nào?",
     "B|我 是 越南 人。 你 呢？|wǒ shì Yuènán rén. nǐ ne?|Mình là người Việt Nam. Còn bạn?",
     "A|我 是 中国 人。 你 来 中国 学习 吗？|wǒ shì Zhōngguó rén. nǐ lái Zhōngguó xuéxí ma?|Mình là người Trung Quốc. Bạn sang Trung Quốc học à?",
     "B|是， 我 在 大学 学 中文。 你 去 过 国外 吗？|shì, wǒ zài dàxué xué Zhōngwén. nǐ qù guo guówài ma?|Đúng vậy, mình học tiếng Trung ở đại học. Bạn ra nước ngoài bao giờ chưa?",
     "A|去 过， 我 去 过 三 个 国家。|qù guo, wǒ qù guo sān ge guójiā.|Rồi, mình đã đến ba nước.",
     "B|你 去 过 越南 吗？|nǐ qù guo Yuènán ma?|Bạn đến Việt Nam chưa?",
     "A|没有。 我 有 很 多 外国 朋友， 没有 越南 朋友。|méiyǒu. wǒ yǒu hěn duō wàiguó péngyou, méiyǒu Yuènán péngyou.|Chưa. Mình có nhiều bạn nước ngoài, nhưng chưa có bạn Việt Nam nào.",
     "B|现在 你 有 了！|xiànzài nǐ yǒu le!|Bây giờ thì bạn có rồi đấy!"
    ]
   },
   {
    "t": "Hỏi đường ở Bắc Kinh",
    "hz": "车站在哪儿",
    "lines": [
     "A|请问， 车站 在 哪儿？ 我 想 买 车票。|qǐngwèn, chēzhàn zài nǎr? wǒ xiǎng mǎi chēpiào.|Xin hỏi, bến xe ở đâu ạ? Cháu muốn mua vé xe.",
     "B|车站 在 那边， 在 路口 的 左边。|chēzhàn zài nàbian, zài lùkǒu de zuǒbian.|Bến xe ở bên kia, bên trái ngã tư.",
     "A|远 吗？|yuǎn ma?|Có xa không ạ?",
     "B|不 远。 你 看 地图， 车站 在 这里。|bù yuǎn. nǐ kàn dìtú, chēzhàn zài zhèlǐ.|Không xa. Cháu xem bản đồ, bến xe ở chỗ này.",
     "A|谢谢！ 那 是 什么 地方？ 那儿 的 人 很 多。|xièxie! nà shì shénme dìfang? nàr de rén hěn duō.|Cảm ơn ạ! Kia là chỗ nào ạ? Đằng kia đông người quá.",
     "B|那 是 一 个 公园。|nà shì yí ge gōngyuán.|Đó là một công viên.",
     "A|进去 要 买 门票 吗？|jìnqu yào mǎi ménpiào ma?|Vào trong có phải mua vé không ạ?",
     "B|要， 一 个 人 十 块。|yào, yí ge rén shí kuài.|Có, mỗi người mười tệ.",
     "A|谢谢 您！|xièxie nín!|Cháu cảm ơn bác!"
    ]
   }
  ],
  "qs": [
   {
    "q": "坐 飞机 去 北京 要 几 个 小时？|zuò fēijī qù Běijīng yào jǐ ge xiǎoshí?|Đi máy bay đến Bắc Kinh mất mấy tiếng?",
    "o": [
     "两 个 小时|liǎng ge xiǎoshí",
     "十 个 小时|shí ge xiǎoshí",
     "十二 个 小时|shí'èr ge xiǎoshí"
    ],
    "e": [
     0,
     2
    ],
    "x": {
     "y": "Dòng 3 nói 坐飞机要两个小时.",
     "n": [
      "十个小时 là thời gian đi tàu hỏa.",
      "Không có thông tin mười hai tiếng; có thể nhầm cộng hai con số."
     ],
     "g": "坐 + phương tiện = đi bằng…: 坐火车, 坐飞机. 要 + thời gian = mất (bao lâu)."
    }
   },
   {
    "q": "他们 在 哪儿 上车？|tāmen zài nǎr shàngchē?|Hai bạn lên xe taxi ở đâu?",
    "o": [
     "学校 门口|xuéxiào ménkǒu",
     "机场 门口|jīchǎng ménkǒu",
     "路口|lùkǒu"
    ],
    "e": [
     1,
     0
    ],
    "x": {
     "y": "Câu 1 viết 我们上车的地点是学校门口.",
     "n": [
      "Cửa sân bay là chỗ xuống xe (câu 5).",
      "Ngã tư xuất hiện ở bài khóa khác (hỏi đường ở Bắc Kinh)."
     ],
     "g": "Định ngữ đứng trước danh từ: 我们上车的地点 = địa điểm (mà) chúng mình lên xe. 上车 lên xe, 下车 xuống xe."
    }
   },
   {
    "q": "那 个 中国 人 去 过 几 个 国家？|nà ge Zhōngguó rén qù guo jǐ ge guójiā?|Người Trung Quốc trên máy bay đã đến mấy nước?",
    "o": [
     "三 个|sān ge",
     "一 个|yí ge",
     "没有 去 过|méiyǒu qù guo"
    ],
    "e": [
     2,
     4
    ],
    "x": {
     "y": "Dòng 5 người đó nói 我去过三个国家.",
     "n": [
      "Người đó nói rõ là ba nước.",
      "Người đó đã từng ra nước ngoài (去过), chỉ chưa đến Việt Nam."
     ],
     "g": "去过 = đã từng đi. Phủ định: 没有去过. 国家 đất nước, 国外 nước ngoài, 外国朋友 bạn nước ngoài."
    }
   },
   {
    "q": "进 公园 要 多少 钱？|jìn gōngyuán yào duōshao qián?|Vào công viên mất bao nhiêu tiền?",
    "o": [
     "一 个 人 十 块|yí ge rén shí kuài",
     "不 要 钱|bú yào qián",
     "一 个 人 一 块|yí ge rén yí kuài"
    ],
    "e": [
     3,
     7
    ],
    "x": {
     "y": "Dòng 8 người kia nói 要，一个人十块.",
     "n": [
      "Người kia nói phải mua vé (要).",
      "Giá là mười tệ, không phải một tệ."
     ],
     "g": "门票 vé vào cửa, 车票 vé xe, 机票 vé máy bay. 要 ở đây là “cần, phải”."
    }
   }
  ]
 },
 "14": {
  "texts": [
   {
    "t": "Mua hoa quả",
    "hz": "这个水果多少钱",
    "lines": [
     "A|您 好！ 这 个 水果 多少 钱？|nín hǎo! zhè ge shuǐguǒ duōshao qián?|Chào bác! Loại quả này bao nhiêu tiền ạ?",
     "B|一 个 五 块 五 毛。|yí ge wǔ kuài wǔ máo.|Năm tệ rưỡi một quả.",
     "A|太 贵 了！ 有 别的 吗？|tài guì le! yǒu biéde ma?|Đắt quá! Có loại khác không ạ?",
     "B|有， 那 个 一 个 三 块。|yǒu, nà ge yí ge sān kuài.|Có, loại kia ba tệ một quả.",
     "A|好， 我 要 六 个。 多少 钱？|hǎo, wǒ yào liù ge. duōshao qián?|Vâng, cháu lấy sáu quả. Bao nhiêu tiền ạ?",
     "B|十八 块。|shíbā kuài.|Mười tám tệ.",
     "A|给 您 二十 块。|gěi nín èrshí kuài.|Cháu gửi bác hai mươi tệ.",
     "B|找 你 两 块。 这 是 你 的 水果， 拿 好！|zhǎo nǐ liǎng kuài. zhè shì nǐ de shuǐguǒ, ná hǎo!|Bác trả lại cháu hai tệ. Hoa quả của cháu đây, cầm cẩn thận nhé!",
     "A|谢谢！|xièxie!|Cháu cảm ơn bác!"
    ]
   },
   {
    "t": "Tìm túi",
    "hz": "我的包呢",
    "lines": [
     "A|大明， 你 在 找 什么？|Dàmíng, nǐ zài zhǎo shénme?|Đại Minh, cậu đang tìm gì thế?",
     "B|我 找 我 的 包， 包 里 有 很 多 有用 的 东西。|wǒ zhǎo wǒ de bāo, bāo li yǒu hěn duō yǒuyòng de dōngxi.|Mình tìm cái túi, trong túi có nhiều đồ cần dùng.",
     "A|你 去 了 哪些 地方？|nǐ qù le nǎxiē dìfang?|Cậu đã đi những chỗ nào?",
     "B|我 去 了 商店 和 书店。|wǒ qù le shāngdiàn hé shūdiàn.|Mình đi cửa hàng và hiệu sách.",
     "A|你 看， 地上 的 包 是不是 你 的？|nǐ kàn, dìshang de bāo shìbushì nǐ de?|Cậu xem, cái túi dưới đất có phải của cậu không?",
     "B|是！ 我 找到 了！ 谢谢 你！|shì! wǒ zhǎodào le! xièxie nǐ!|Đúng rồi! Mình tìm thấy rồi! Cảm ơn cậu!",
     "A|不客气。 我 能 用 你 的 手机 吗？ 我 的 没有 电 了。|búkèqi. wǒ néng yòng nǐ de shǒujī ma? wǒ de méiyǒu diàn le.|Không có gì. Mình dùng điện thoại của cậu được không? Điện thoại mình hết pin rồi.",
     "B|能， 给 你。|néng, gěi nǐ.|Được, đây."
    ]
   },
   {
    "t": "Quà cho mẹ",
    "hz": "送妈妈的包",
    "lines": [
     "|下午 我 去 了 商场 和 书店。|xiàwǔ wǒ qù le shāngchǎng hé shūdiàn.|Buổi chiều mình đi trung tâm thương mại và hiệu sách.",
     "|在 商场， 我 买 了 一 个 包， 花 了 一百二十 元。|zài shāngchǎng, wǒ mǎi le yí ge bāo, huā le yìbǎi'èrshí yuán.|Ở trung tâm thương mại, mình mua một cái túi, hết một trăm hai mươi tệ.",
     "|在 书店， 我 买 了 一 本 中文 书。|zài shūdiàn, wǒ mǎi le yì běn Zhōngwén shū.|Ở hiệu sách, mình mua một quyển sách tiếng Trung.",
     "|包 是 送 给 我 妈妈 的， 书 是 给 大明 妹妹 的。|bāo shì sòng gěi wǒ māma de, shū shì gěi Dàmíng mèimei de.|Cái túi là để tặng mẹ mình, quyển sách là cho em gái Đại Minh.",
     "|商场 的 东西 很 贵， 别的 东西 我 都 没有 买。|shāngchǎng de dōngxi hěn guì, biéde dōngxi wǒ dōu méiyǒu mǎi.|Đồ ở trung tâm thương mại đắt lắm, những thứ khác mình đều không mua.",
     "|我 的 东西 很 多， 大明 来 了， 他 给 我 拿 东西。|wǒ de dōngxi hěn duō, Dàmíng lái le, tā gěi wǒ ná dōngxi.|Đồ của mình nhiều quá, Đại Minh đến, cậu ấy cầm đồ giúp mình.",
     "|最后 我们 去 饭店 吃 晚饭。|zuìhòu wǒmen qù fàndiàn chī wǎnfàn.|Cuối cùng chúng mình đến nhà hàng ăn tối."
    ]
   },
   {
    "t": "Thư viện ở đâu?",
    "hz": "图书馆在哪儿",
    "lines": [
     "A|请问， 图书馆 在 哪儿？|qǐngwèn, túshūguǎn zài nǎr?|Xin hỏi, thư viện ở đâu ạ?",
     "B|在 医院 的 后边。|zài yīyuàn de hòubian.|Ở phía sau bệnh viện.",
     "A|医院 在 哪儿？|yīyuàn zài nǎr?|Bệnh viện ở đâu ạ?",
     "B|你 看， 前边 有 一 个 电影院， 电影院 的 旁边 是 医院。|nǐ kàn, qiánbian yǒu yí ge diànyǐngyuàn, diànyǐngyuàn de pángbiān shì yīyuàn.|Cháu nhìn kìa, phía trước có một rạp chiếu phim, bên cạnh rạp là bệnh viện.",
     "A|谢谢！ 图书馆 远 吗？|xièxie! túshūguǎn yuǎn ma?|Cảm ơn bác! Thư viện có xa không ạ?",
     "B|不 远， 走路 去 吧。 你 去 图书馆 找 书 吗？|bù yuǎn, zǒulù qù ba. nǐ qù túshūguǎn zhǎo shū ma?|Không xa, cháu đi bộ đi. Cháu đến thư viện tìm sách à?",
     "A|是， 我 要 找 一 本 中文 书， 书店 没有。|shì, wǒ yào zhǎo yì běn Zhōngwén shū, shūdiàn méiyǒu.|Vâng, cháu cần tìm một quyển sách tiếng Trung, hiệu sách không có.",
     "B|图书馆 的 书 很 多， 你 能 找到！|túshūguǎn de shū hěn duō, nǐ néng zhǎodào!|Thư viện nhiều sách lắm, cháu sẽ tìm thấy thôi!"
    ]
   }
  ],
  "qs": [
   {
    "q": "||Người mua lấy mấy quả?",
    "o": [
     "六 个|liù ge",
     "三 个|sān ge",
     "五 个|wǔ ge"
    ],
    "e": [
     0,
     4
    ],
    "x": {
     "y": "Dòng 5 người mua nói 好，我要六个.",
     "n": [
      "三块 là giá một quả loại rẻ, không phải số quả.",
      "五块五毛 là giá một quả loại đắt."
     ],
     "g": "要 + số + lượng từ: 我要六个. Đắt quá: 太贵了."
    }
   },
   {
    "q": "||Người bán trả lại bao nhiêu tiền?",
    "o": [
     "两 块|liǎng kuài",
     "十八 块|shíbā kuài",
     "二十 块|èrshí kuài"
    ],
    "e": [
     0,
     7
    ],
    "x": {
     "y": "Sáu quả giá 十八块, người mua đưa 二十块, nên dòng 8 người bán nói 找你两块.",
     "n": [
      "十八块 là số tiền phải trả.",
      "二十块 là số tiền người mua đưa."
     ],
     "g": "给 + người + tiền: 给您二十块. 找 + người + tiền = trả lại tiền thừa. 块 (nói) = 元 (viết), 毛 = hào."
    }
   },
   {
    "q": "大明 的 包 在 哪儿？|Dàmíng de bāo zài nǎr?|Túi của Đại Minh ở đâu?",
    "o": [
     "地上|dìshang",
     "商店|shāngdiàn",
     "书店|shūdiàn"
    ],
    "e": [
     1,
     4
    ],
    "x": {
     "y": "Dòng 5 Tiểu Văn chỉ 地上的包, dòng 6 Đại Minh nói 我找到了.",
     "n": [
      "Cửa hàng là nơi Đại Minh đã đi qua, túi không ở đó.",
      "Hiệu sách cũng chỉ là nơi Đại Minh đã đi qua."
     ],
     "g": "找 tìm, 找到 tìm thấy (có kết quả). 地上的包 = cái túi ở dưới đất (định ngữ trước danh từ)."
    }
   },
   {
    "q": "包 是 送 给 谁 的？|bāo shì sòng gěi shéi de?|Cái túi là quà tặng ai?",
    "o": [
     "小文 的 妈妈|Xiǎo Wén de māma",
     "大明 的 妹妹|Dàmíng de mèimei",
     "大明|Dàmíng"
    ],
    "e": [
     2,
     3
    ],
    "x": {
     "y": "Câu 4 viết 包是送给我妈妈的 (cái túi là để tặng mẹ mình — mẹ của Tiểu Văn).",
     "n": [
      "Quyển sách mới là cho em gái Đại Minh.",
      "Đại Minh chỉ đến cầm đồ giúp."
     ],
     "g": "送给 + người = tặng cho ai. 是…的 nhấn mạnh đối tượng: 包是送给我妈妈的."
    }
   },
   {
    "q": "图书馆 在 哪儿？|túshūguǎn zài nǎr?|Thư viện ở đâu?",
    "o": [
     "医院 的 后边|yīyuàn de hòubian",
     "电影院 的 旁边|diànyǐngyuàn de pángbiān",
     "医院 的 前边|yīyuàn de qiánbian"
    ],
    "e": [
     3,
     1
    ],
    "x": {
     "y": "Dòng 2 nói 在医院的后边.",
     "n": [
      "Bên cạnh rạp chiếu phim là bệnh viện, không phải thư viện.",
      "Thư viện ở phía sau, không phải phía trước bệnh viện."
     ],
     "g": "Nơi chốn + 的 + 后边 / 旁边 / 前边. Câu 是 chỉ vị trí: 电影院的旁边是医院."
    }
   }
  ]
 },
 "15": {
  "texts": [
   {
    "t": "Sở thích của cậu là gì?",
    "hz": "你的爱好是什么",
    "lines": [
     "A|大明， 你 的 爱好 是 什么？|Dàmíng, nǐ de àihào shì shénme?|Đại Minh, sở thích của cậu là gì?",
     "B|我 爱 打球。 你 呢？|wǒ ài dǎqiú. nǐ ne?|Mình mê chơi bóng. Còn cậu?",
     "A|我 喜欢 唱歌， 也 喜欢 看 电影。|wǒ xǐhuan chànggē, yě xǐhuan kàn diànyǐng.|Mình thích hát, cũng thích xem phim.",
     "B|你 看 过 中国 电影 吗？|nǐ kàn guo Zhōngguó diànyǐng ma?|Cậu xem phim Trung Quốc bao giờ chưa?",
     "A|看 过 一 次， 很 好看！|kàn guo yí cì, hěn hǎokàn!|Xem một lần rồi, hay lắm!",
     "B|明天 放假， 我们 去 电影院 吧！|míngtiān fàngjià, wǒmen qù diànyǐngyuàn ba!|Mai được nghỉ, chúng mình đi rạp chiếu phim đi!",
     "A|好！ 几 点 的 电影？|hǎo! jǐ diǎn de diànyǐng?|Được! Phim mấy giờ?",
     "B|下午 三 点 的。 看 了 电影， 我们 去 打球！|xiàwǔ sān diǎn de. kàn le diànyǐng, wǒmen qù dǎqiú!|Phim ba giờ chiều. Xem phim xong, chúng mình đi chơi bóng!",
     "A|我 不 会 打球， 你 教 我 吧！|wǒ bú huì dǎqiú, nǐ jiāo wǒ ba!|Mình không biết chơi bóng, cậu dạy mình nhé!"
    ]
   },
   {
    "t": "Chỉ đùa thôi!",
    "hz": "我开玩笑呢",
    "lines": [
     "A|小文， 你 唱 的 歌 很 好听！|Xiǎo Wén, nǐ chàng de gē hěn hǎotīng!|Tiểu Văn, cậu hát hay lắm!",
     "B|谢谢！ 这 个 歌 是 我 在 网上 学 的。|xièxie! zhè ge gē shì wǒ zài wǎngshang xué de.|Cảm ơn! Bài này mình học trên mạng đấy.",
     "A|你 能 教 我 唱 吗？|nǐ néng jiāo wǒ chàng ma?|Cậu dạy mình hát được không?",
     "B|能， 你 先 唱 一 次。|néng, nǐ xiān chàng yí cì.|Được, cậu hát thử một lần trước.",
     "A|我 唱 了， 好听 吗？|wǒ chàng le, hǎotīng ma?|Mình hát rồi, có hay không?",
     "B|很 好听！ 你 能 去 电视 上 唱！|hěn hǎotīng! nǐ néng qù diànshì shang chàng!|Hay lắm! Cậu có thể lên ti vi hát được đấy!",
     "A|是 吗？|shì ma?|Thật à?",
     "B|我 开玩笑 呢！|wǒ kāiwánxiào ne!|Mình đùa thôi!",
     "A|你！ 我 打 你！|nǐ! wǒ dǎ nǐ!|Cậu này! Mình đánh cậu bây giờ!"
    ]
   },
   {
    "t": "Ngày nghỉ",
    "hz": "放假了",
    "lines": [
     "|今天 放假， 我 不 去 学校， 在 家里 休息。|jīntiān fàngjià, wǒ bú qù xuéxiào, zài jiālǐ xiūxi.|Hôm nay được nghỉ, mình không đến trường, nghỉ ngơi ở nhà.",
     "|上午 我 在 家里 上网。|shàngwǔ wǒ zài jiālǐ shàngwǎng.|Buổi sáng mình lên mạng ở nhà.",
     "|下午 我 和 小文 去 看 电影， 那 个 电影 很 好看。|xiàwǔ wǒ hé Xiǎo Wén qù kàn diànyǐng, nà ge diànyǐng hěn hǎokàn.|Buổi chiều mình và Tiểu Văn đi xem phim, bộ phim đó rất hay.",
     "|看 了 电影， 我们 去 打球， 很 好玩儿。|kàn le diànyǐng, wǒmen qù dǎqiú, hěn hǎowánr.|Xem phim xong, chúng mình đi chơi bóng, vui lắm.",
     "|晚上 妹妹 唱歌， 她 唱 的 歌 很 好玩儿， 我们 都 笑 了。|wǎnshang mèimei chànggē, tā chàng de gē hěn hǎowánr, wǒmen dōu xiào le.|Buổi tối em gái hát, bài em hát rất buồn cười, cả nhà đều cười.",
     "|十 点 妹妹 睡 了， 十一 点 我 也 去 睡觉。|shí diǎn mèimei shuì le, shíyī diǎn wǒ yě qù shuìjiào.|Mười giờ em gái ngủ, mười một giờ mình cũng đi ngủ.",
     "|放假 能 玩儿， 我 爱 放假！|fàngjià néng wánr, wǒ ài fàngjià!|Ngày nghỉ được đi chơi, mình mê ngày nghỉ!"
    ]
   }
  ],
  "qs": [
   {
    "q": "大明 的 爱好 是 什么？|Dàmíng de àihào shì shénme?|Sở thích của Đại Minh là gì?",
    "o": [
     "打球|dǎqiú",
     "唱歌|chànggē",
     "看 电影|kàn diànyǐng"
    ],
    "e": [
     0,
     1
    ],
    "x": {
     "y": "Dòng 2 Đại Minh nói 我爱打球.",
     "n": [
      "Hát là sở thích của Tiểu Văn (dòng 3).",
      "Xem phim cũng là sở thích Tiểu Văn nói ở dòng 3."
     ],
     "g": "爱 / 喜欢 + động từ: thích làm gì. 爱 mạnh hơn 喜欢. 爱好 = sở thích."
    }
   },
   {
    "q": "电影 是 几 点 的？|diànyǐng shì jǐ diǎn de?|Phim chiếu lúc mấy giờ?",
    "o": [
     "下午 三 点|xiàwǔ sān diǎn",
     "明天 上午|míngtiān shàngwǔ",
     "晚上 三 点|wǎnshang sān diǎn"
    ],
    "e": [
     0,
     7
    ],
    "x": {
     "y": "Dòng 8 Đại Minh nói 下午三点的.",
     "n": [
      "Bài chỉ nói mai được nghỉ, không nói phim buổi sáng.",
      "三点 là buổi chiều (下午), không phải buổi tối."
     ],
     "g": "几点的电影？ = phim lúc mấy giờ? 的 thay cho danh từ: 下午三点的 (电影)."
    }
   },
   {
    "q": "小文 是 在 哪儿 学 的 这 个 歌？|Xiǎo Wén shì zài nǎr xué de zhè ge gē?|Tiểu Văn học bài hát này ở đâu?",
    "o": [
     "网上|wǎngshang",
     "电视 上|diànshì shang",
     "学校|xuéxiào"
    ],
    "e": [
     1,
     1
    ],
    "x": {
     "y": "Dòng 2 Tiểu Văn nói 这个歌是我在网上学的.",
     "n": [
      "Ti vi chỉ xuất hiện trong câu nói đùa của Tiểu Văn (dòng 6).",
      "Bài không nói học ở trường."
     ],
     "g": "是…的 nhấn mạnh nơi chốn của việc đã làm: 是我在网上学的. 网上 trên mạng, 上网 lên mạng."
    }
   },
   {
    "q": "妹妹 几 点 睡？|mèimei jǐ diǎn shuì?|Em gái Đại Minh đi ngủ lúc mấy giờ?",
    "o": [
     "十 点|shí diǎn",
     "十一 点|shíyī diǎn",
     "九 点|jiǔ diǎn"
    ],
    "e": [
     2,
     5
    ],
    "x": {
     "y": "Câu 6 viết 十点妹妹睡了.",
     "n": [
      "十一点 là giờ Đại Minh đi ngủ.",
      "Bài không nhắc đến chín giờ."
     ],
     "g": "睡 / 睡觉 = ngủ. Giờ + chủ ngữ + động từ: 十点妹妹睡了, 十一点我也去睡觉."
    }
   },
   {
    "q": "||Vì sao Tiểu Văn nói 我开玩笑呢？",
    "o": [
     "她 说 大明 能 去 电视 上 唱|tā shuō Dàmíng néng qù diànshì shang chàng",
     "大明 唱 的 歌 不 好听|Dàmíng chàng de gē bù hǎotīng",
     "她 不 会 唱歌|tā bú huì chànggē"
    ],
    "e": [
     1,
     5
    ],
    "x": {
     "y": "Dòng 6 Tiểu Văn nói Đại Minh có thể lên ti vi hát, rồi dòng 8 mới nói đó chỉ là đùa.",
     "n": [
      "Tiểu Văn khen 很好听, không chê Đại Minh hát dở.",
      "Tiểu Văn hát hay (dòng 1) và còn dạy Đại Minh hát."
     ],
     "g": "开玩笑 = nói đùa; …呢 cuối câu làm câu nói nhẹ nhàng: 我开玩笑呢！"
    }
   }
  ]
 },
 "16": {
  "texts": [
   {
    "t": "Bố ơi, mai bố mấy giờ dậy?",
    "hz": "你明天几点起床",
    "lines": [
     "A|爸爸， 你 明天 几 点 起床？|bàba, nǐ míngtiān jǐ diǎn qǐchuáng?|Bố ơi, mai bố mấy giờ dậy?",
     "B|六 点 起床， 七 点 上班。 怎么 了？|liù diǎn qǐchuáng, qī diǎn shàngbān. zěnme le?|Sáu giờ dậy, bảy giờ đi làm. Sao thế?",
     "A|明天 早上 你 能 开车 送 我 去 车站 吗？|míngtiān zǎoshang nǐ néng kāichē sòng wǒ qù chēzhàn ma?|Sáng mai bố lái xe đưa con ra bến xe được không?",
     "B|能。 你 去 车站 干什么？|néng. nǐ qù chēzhàn gànshénme?|Được. Con ra bến xe làm gì?",
     "A|小文 的 朋友 从 北京 来， 我 和 小文 等 她。|Xiǎo Wén de péngyou cóng Běijīng lái, wǒ hé Xiǎo Wén děng tā.|Bạn của Tiểu Văn từ Bắc Kinh đến, con với Tiểu Văn ra đợi bạn ấy.",
     "B|好。 明天 上午 我 要 开会， 不 能 请假， 我们 六 点 半 走。|hǎo. míngtiān shàngwǔ wǒ yào kāihuì, bù néng qǐngjià, wǒmen liù diǎn bàn zǒu.|Được. Sáng mai bố phải họp, không xin nghỉ được, sáu rưỡi chúng ta đi.",
     "A|六 点 半？ 太 早 了！|liù diǎn bàn? tài zǎo le!|Sáu rưỡi á? Sớm quá!",
     "B|那 你 打车 去 吧！|nà nǐ dǎchē qù ba!|Thế thì con bắt taxi mà đi!",
     "A|不， 不！ 我 六 点 起床！|bù, bù! wǒ liù diǎn qǐchuáng!|Thôi, thôi! Con sáu giờ dậy!"
    ]
   },
   {
    "t": "Chuẩn bị buổi họp lớp",
    "hz": "准备开会",
    "lines": [
     "A|下午 两 点 开会， 你们 能 来 帮忙 吗？|xiàwǔ liǎng diǎn kāihuì, nǐmen néng lái bāngmáng ma?|Hai giờ chiều họp lớp, các em đến giúp cô được không?",
     "B|能。 要 我们 干 什么？|néng. yào wǒmen gàn shénme?|Được ạ. Cô cần chúng em làm gì ạ?",
     "A|小文， 请 你 打开 电脑。 大明， 请 你 关上 门。|Xiǎo Wén, qǐng nǐ dǎkāi diànnǎo. Dàmíng, qǐng nǐ guānshang mén.|Tiểu Văn, em mở máy tính giúp cô. Đại Minh, em đóng cửa lại.",
     "B|好。 这些 书 放 在 哪儿？|hǎo. zhèxiē shū fàng zài nǎr?|Vâng. Những quyển sách này để ở đâu ạ?",
     "A|放 在 桌子 上 吧。 你们 有 事 吗？|fàng zài zhuōzi shang ba. nǐmen yǒu shì ma?|Để trên bàn nhé. Các em có bận việc gì không?",
     "B|没有 事， 我们 在 这儿 等 同学。|méiyǒu shì, wǒmen zài zhèr děng tóngxué.|Không có việc gì ạ, chúng em ở đây đợi các bạn.",
     "A|电视 开 着， 你们 去 关 电视 吧。|diànshì kāi zhe, nǐmen qù guān diànshì ba.|Ti vi đang bật, các em ra tắt ti vi đi.",
     "B|好。 老师， 同学 都 来 了！|hǎo. lǎoshī, tóngxué dōu lái le!|Vâng. Cô ơi, các bạn đến cả rồi!"
    ]
   },
   {
    "t": "Giúp mẹ",
    "hz": "帮妈妈",
    "lines": [
     "|今天 妈妈 要 工作， 晚上 七 点 下班。|jīntiān māma yào gōngzuò, wǎnshang qī diǎn xiàbān.|Hôm nay mẹ phải làm việc, bảy giờ tối mới tan làm.",
     "|下午 我 回家， 帮 妈妈 准备 晚饭。|xiàwǔ wǒ huíjiā, bāng māma zhǔnbèi wǎnfàn.|Buổi chiều mình về nhà, giúp mẹ chuẩn bị bữa tối.",
     "|妹妹 也 来 帮忙， 她 洗 水果。|mèimei yě lái bāngmáng, tā xǐ shuǐguǒ.|Em gái cũng đến giúp, em rửa hoa quả.",
     "|饭 做 好 了， 我们 等 妈妈 回来。|fàn zuò hǎo le, wǒmen děng māma huílai.|Cơm nấu xong, chúng mình đợi mẹ về.",
     "|七 点 半， 妈妈 开 门 进来 了。|qī diǎn bàn, māma kāi mén jìnlai le.|Bảy rưỡi, mẹ mở cửa bước vào.",
     "|她 说： 太 好 了， 谢谢 你们！|tā shuō: tài hǎo le, xièxie nǐmen!|Mẹ nói: Tuyệt quá, cảm ơn các con!",
     "|晚上 爷爷 教 我们 几 个 动作， 他 说： 吃 了 饭 要 动 动。|wǎnshang yéye jiāo wǒmen jǐ ge dòngzuò, tā shuō: chī le fàn yào dòng dong.|Buổi tối ông dạy chúng mình mấy động tác, ông nói: Ăn xong phải vận động một chút."
    ]
   },
   {
    "t": "Dậy đi con!",
    "hz": "你起来吧",
    "lines": [
     "A|大明， 九 点 了， 你 怎么 不 起床？|Dàmíng, jiǔ diǎn le, nǐ zěnme bù qǐchuáng?|Đại Minh, chín giờ rồi, sao con chưa dậy?",
     "B|今天 星期天， 我 不 想 动。|jīntiān xīngqītiān, wǒ bù xiǎng dòng.|Hôm nay Chủ nhật, con không muốn nhúc nhích.",
     "A|小文 十 点 来， 你 忘 了 吗？|Xiǎo Wén shí diǎn lái, nǐ wàng le ma?|Mười giờ Tiểu Văn đến, con quên rồi à?",
     "B|我 没有 忘！ 我 马上 起来！|wǒ méiyǒu wàng! wǒ mǎshàng qǐlai!|Con không quên! Con dậy ngay đây!",
     "A|你 的 电脑 开 着， 衣服 放 在 床 上。|nǐ de diànnǎo kāi zhe, yīfu fàng zài chuáng shang.|Máy tính của con vẫn đang bật, quần áo thì vứt trên giường.",
     "B|好， 我 去 关 电脑， 衣服 我 一会儿 洗。|hǎo, wǒ qù guān diànnǎo, yīfu wǒ yíhuìr xǐ.|Vâng, con đi tắt máy tính, quần áo lát nữa con giặt.",
     "A|小文 来 我们 家 干什么？|Xiǎo Wén lái wǒmen jiā gànshénme?|Tiểu Văn đến nhà mình làm gì?",
     "B|她 教 我 越南 话。|tā jiāo wǒ Yuènán huà.|Bạn ấy dạy con tiếng Việt."
    ]
   }
  ],
  "qs": [
   {
    "q": "大明 的 爸爸 明天 几 点 起床？|Dàmíng de bàba míngtiān jǐ diǎn qǐchuáng?|Mai bố Đại Minh mấy giờ dậy?",
    "o": [
     "六 点|liù diǎn",
     "七 点|qī diǎn",
     "六 点 半|liù diǎn bàn"
    ],
    "e": [
     0,
     1
    ],
    "x": {
     "y": "Dòng 2 bố nói 六点起床，七点上班.",
     "n": [
      "七点 là giờ bố đi làm.",
      "六点半 là giờ hai bố con định xuất phát (dòng 6)."
     ],
     "g": "起床 thức dậy, 上班 đi làm, 下班 tan làm. Thời gian đứng trước động từ."
    }
   },
   {
    "q": "爸爸 明天 上午 要 做 什么？|bàba míngtiān shàngwǔ yào zuò shénme?|Sáng mai bố Đại Minh phải làm gì?",
    "o": [
     "开会|kāihuì",
     "请假|qǐngjià",
     "下班|xiàbān"
    ],
    "e": [
     0,
     5
    ],
    "x": {
     "y": "Dòng 6 bố nói 明天上午我要开会，不能请假.",
     "n": [
      "Bố nói 不能请假 (không xin nghỉ được).",
      "Buổi sáng bố đi làm, không phải tan làm."
     ],
     "g": "要 + động từ = phải, sẽ (việc đã định). 不能 = không thể."
    }
   },
   {
    "q": "这些 书 放 在 哪儿？|zhèxiē shū fàng zài nǎr?|Những quyển sách để ở đâu?",
    "o": [
     "桌子 上|zhuōzi shang",
     "地上|dìshang",
     "包 里|bāo li"
    ],
    "e": [
     1,
     4
    ],
    "x": {
     "y": "Dòng 5 cô Vương nói 放在桌子上吧.",
     "n": [
      "Bài không nói để dưới đất.",
      "Bài không nhắc đến cái túi."
     ],
     "g": "Động từ + 在 + nơi chốn: 放在桌子上. 着 chỉ trạng thái đang tiếp diễn: 电视开着."
    }
   },
   {
    "q": "妹妹 帮 妈妈 做 什么？|mèimei bāng māma zuò shénme?|Em gái giúp mẹ việc gì?",
    "o": [
     "洗 水果|xǐ shuǐguǒ",
     "做 饭|zuò fàn",
     "开 门|kāi mén"
    ],
    "e": [
     2,
     2
    ],
    "x": {
     "y": "Câu 3 viết 妹妹也来帮忙，她洗水果.",
     "n": [
      "Người giúp mẹ chuẩn bị bữa tối là Đại Minh (câu 2).",
      "Người mở cửa là mẹ (câu 5)."
     ],
     "g": "帮 + người + động từ: 帮妈妈准备晚饭. 帮忙 = giúp đỡ (không có tân ngữ ngay sau)."
    }
   },
   {
    "q": "小文 来 大明 家 干什么？|Xiǎo Wén lái Dàmíng jiā gànshénme?|Tiểu Văn đến nhà Đại Minh làm gì?",
    "o": [
     "教 大明 越南 话|jiāo Dàmíng Yuènán huà",
     "吃 早饭|chī zǎofàn",
     "帮 大明 洗 衣服|bāng Dàmíng xǐ yīfu"
    ],
    "e": [
     3,
     7
    ],
    "x": {
     "y": "Dòng 8 Đại Minh nói 她教我越南话.",
     "n": [
      "Bài không nói Tiểu Văn đến ăn sáng.",
      "Đại Minh tự nói lát nữa sẽ giặt quần áo (dòng 6)."
     ],
     "g": "干什么 = làm gì (khẩu ngữ, giống 做什么). 教 + người + nội dung: 教我越南话."
    }
   }
  ]
 },
 "17": {
  "texts": [
   {
    "t": "Mình muốn làm quen",
    "hz": "她叫什么名字",
    "lines": [
     "A|小文， 早上 在 车站， 你 的 朋友 叫 什么 名字？ 我 没有 听见。|Xiǎo Wén, zǎoshang zài chēzhàn, nǐ de péngyou jiào shénme míngzi? wǒ méiyǒu tīngjiàn.|Tiểu Văn, sáng nay ở bến xe, bạn cậu tên là gì? Mình không nghe rõ.",
     "B|你 没有 听见？ 你 去 问 她 吧！|nǐ méiyǒu tīngjiàn? nǐ qù wèn tā ba!|Cậu không nghe thấy à? Cậu đi mà hỏi bạn ấy!",
     "A|我 觉得 她 很 好， 我 想 认识 她。|wǒ juéde tā hěn hǎo, wǒ xiǎng rènshi tā.|Mình thấy bạn ấy rất dễ mến, mình muốn làm quen với bạn ấy.",
     "B|是 吗？ 你 知道 她 是 做 什么 的 吗？|shì ma? nǐ zhīdào tā shì zuò shénme de ma?|Thật à? Cậu có biết bạn ấy làm gì không?",
     "A|不 知道。 你 告诉 我 吧！|bù zhīdào. nǐ gàosu wǒ ba!|Không biết. Cậu nói cho mình đi!",
     "B|她 是 大学生， 在 北京 学习 外语。|tā shì dàxuéshēng, zài Běijīng xuéxí wàiyǔ.|Bạn ấy là sinh viên, học ngoại ngữ ở Bắc Kinh.",
     "A|你 能 给 我 介绍 介绍 吗？|nǐ néng gěi wǒ jièshào jieshao ma?|Cậu giới thiệu giúp mình được không?",
     "B|好。 明天 下午 我们 三 个 人 在 图书馆 门口 见面 吧。|hǎo. míngtiān xiàwǔ wǒmen sān ge rén zài túshūguǎn ménkǒu jiànmiàn ba.|Được. Chiều mai ba chúng mình gặp nhau ở cổng thư viện nhé.",
     "A|太 好 了！ 明天 见！|tài hǎo le! míngtiān jiàn!|Tuyệt quá! Mai gặp nhé!"
    ]
   },
   {
    "t": "Đi khám bệnh",
    "hz": "我想去看病",
    "lines": [
     "A|大明， 你 怎么 了？ 我 叫 你， 你 没有 听到 吗？|Dàmíng, nǐ zěnme le? wǒ jiào nǐ, nǐ méiyǒu tīngdào ma?|Đại Minh, cậu sao thế? Mình gọi cậu mà cậu không nghe thấy à?",
     "B|对不起， 我 没有 听到。 我 想 去 看病。|duìbuqǐ, wǒ méiyǒu tīngdào. wǒ xiǎng qù kànbìng.|Xin lỗi, mình không nghe thấy. Mình muốn đi khám bệnh.",
     "A|你 知道 医院 在 哪儿 吗？|nǐ zhīdào yīyuàn zài nǎr ma?|Cậu biết bệnh viện ở đâu không?",
     "B|知道， 在 书店 的 旁边。 我 爸爸 在 那儿 工作。|zhīdào, zài shūdiàn de pángbiān. wǒ bàba zài nàr gōngzuò.|Biết, ở cạnh hiệu sách. Bố mình làm việc ở đó.",
     "A|你 先 喝 水， 我 打车 送 你 去。|nǐ xiān hē shuǐ, wǒ dǎchē sòng nǐ qù.|Cậu uống chút nước đã, mình bắt taxi đưa cậu đi.",
     "B|谢谢 你！ 你 能 告诉 我 爸爸 吗？|xièxie nǐ! nǐ néng gàosu wǒ bàba ma?|Cảm ơn cậu! Cậu báo cho bố mình được không?",
     "A|能， 我 马上 打电话。|néng, wǒ mǎshàng dǎdiànhuà.|Được, mình gọi điện ngay."
    ]
   },
   {
    "t": "Gặp lại bạn cũ",
    "hz": "我的小学同学",
    "lines": [
     "|昨天 我 在 医院 看到 了 一 个 女生。|zuótiān wǒ zài yīyuàn kàndào le yí ge nǚshēng.|Hôm qua ở bệnh viện mình nhìn thấy một bạn nữ.",
     "|我 觉得 我 认识 她， 不 记得 她 的 名字。|wǒ juéde wǒ rènshi tā, bú jìde tā de míngzi.|Mình thấy như đã quen bạn ấy, nhưng không nhớ tên.",
     "|她 也 看见 我 了， 她 说： 你 是 大明 吧？ 我们 是 小学 同学！|tā yě kànjiàn wǒ le, tā shuō: nǐ shì Dàmíng ba? wǒmen shì xiǎoxué tóngxué!|Bạn ấy cũng nhìn thấy mình, bạn ấy nói: Cậu là Đại Minh phải không? Chúng mình là bạn học tiểu học đây!",
     "|我 听 她 说 了 很 多 小学 的 事。|wǒ tīng tā shuō le hěn duō xiǎoxué de shì.|Mình nghe bạn ấy kể nhiều chuyện hồi tiểu học.",
     "|她 得到 了 一 个 好 工作， 现在 在 这 个 医院 上班。|tā dédào le yí ge hǎo gōngzuò, xiànzài zài zhè ge yīyuàn shàngbān.|Bạn ấy có được một công việc tốt, bây giờ làm ở bệnh viện này.",
     "|她 告诉 我， 她 认识 我 爸爸！|tā gàosu wǒ, tā rènshi wǒ bàba!|Bạn ấy nói với mình là bạn ấy quen bố mình!",
     "|我们 星期天 去 吃饭。|wǒmen xīngqītiān qù chīfàn.|Chủ nhật chúng mình đi ăn với nhau."
    ]
   }
  ],
  "qs": [
   {
    "q": "大明 想 做 什么？|Dàmíng xiǎng zuò shénme?|Đại Minh muốn làm gì?",
    "o": [
     "认识 小文 的 朋友|rènshi Xiǎo Wén de péngyou",
     "去 北京 学习|qù Běijīng xuéxí",
     "去 看病|qù kànbìng"
    ],
    "e": [
     0,
     2
    ],
    "x": {
     "y": "Dòng 3 Đại Minh nói 我觉得她很好，我想认识她.",
     "n": [
      "Người học ở Bắc Kinh là bạn của Tiểu Văn (dòng 6).",
      "Đi khám bệnh là chuyện ở bài khóa 2."
     ],
     "g": "认识 = quen biết, làm quen. 觉得 = cảm thấy, nghĩ rằng: 我觉得她很好."
    }
   },
   {
    "q": "小文 的 朋友 是 做 什么 的？|Xiǎo Wén de péngyou shì zuò shénme de?|Bạn của Tiểu Văn làm gì?",
    "o": [
     "大学生|dàxuéshēng",
     "医生|yīshēng",
     "老师|lǎoshī"
    ],
    "e": [
     0,
     5
    ],
    "x": {
     "y": "Dòng 6 Tiểu Văn nói 她是大学生，在北京学习外语.",
     "n": [
      "Bài khóa này không nói ai là bác sĩ.",
      "Bài khóa này không nói ai là giáo viên."
     ],
     "g": "知道 = biết (một thông tin); 告诉 + người = nói cho ai biết: 你告诉我吧."
    }
   },
   {
    "q": "医院 在 哪儿？|yīyuàn zài nǎr?|Bệnh viện ở đâu?",
    "o": [
     "书店 的 旁边|shūdiàn de pángbiān",
     "学校 的 旁边|xuéxiào de pángbiān",
     "图书馆 的 后边|túshūguǎn de hòubian"
    ],
    "e": [
     1,
     3
    ],
    "x": {
     "y": "Dòng 4 Đại Minh nói 在书店的旁边.",
     "n": [
      "Bài không nói bệnh viện ở cạnh trường.",
      "Bài không nhắc đến thư viện."
     ],
     "g": "你知道…吗？ = cậu có biết… không? 听到 / 听见 = nghe thấy (có kết quả); 听 = nghe."
    }
   },
   {
    "q": "那 个 女生 在 哪儿 上班？|nà ge nǚshēng zài nǎr shàngbān?|Bạn nữ đó làm việc ở đâu?",
    "o": [
     "医院|yīyuàn",
     "学校|xuéxiào",
     "书店|shūdiàn"
    ],
    "e": [
     2,
     4
    ],
    "x": {
     "y": "Câu 5 viết 现在在这个医院上班 (bây giờ làm ở bệnh viện này).",
     "n": [
      "Trường tiểu học là nơi hai người từng học chung.",
      "Bài không nhắc đến hiệu sách."
     ],
     "g": "看到 / 看见 = nhìn thấy. 得到 = có được, nhận được: 得到了一个好工作."
    }
   }
  ]
 },
 "18": {
  "texts": [
   {
    "t": "Nhà mới của anh trai",
    "hz": "新房子",
    "lines": [
     "A|大明， 你 哥哥 的 新 房子 多 大？|Dàmíng, nǐ gēge de xīn fángzi duō dà?|Đại Minh, nhà mới của anh trai cậu rộng bao nhiêu?",
     "B|不 太 大， 很 干净， 比 他 的 老 房子 好。|bú tài dà, hěn gānjìng, bǐ tā de lǎo fángzi hǎo.|Không rộng lắm, rất sạch sẽ, tốt hơn nhà cũ của anh ấy.",
     "A|新 房子 比 老 房子 贵 吗？|xīn fángzi bǐ lǎo fángzi guì ma?|Nhà mới có đắt hơn nhà cũ không?",
     "B|贵 多 了。|guì duō le.|Đắt hơn nhiều.",
     "A|那里 冷 吗？|nàlǐ lěng ma?|Ở đó có lạnh không?",
     "B|不 冷 也 不 热。 星期天 我们 去 他 家 玩儿 吧。|bù lěng yě bú rè. xīngqītiān wǒmen qù tā jiā wánr ba.|Không lạnh cũng không nóng. Chủ nhật chúng mình đến nhà anh ấy chơi đi.",
     "A|远 不 远？|yuǎn bu yuǎn?|Có xa không?",
     "B|不 远， 没有 北京 远！|bù yuǎn, méiyǒu Běijīng yuǎn!|Không xa, không xa bằng Bắc Kinh đâu!",
     "A|行， 星期天 去！|xíng, xīngqītiān qù!|Được, Chủ nhật đi!"
    ]
   },
   {
    "t": "Máy tính hỏng rồi",
    "hz": "电脑坏了",
    "lines": [
     "A|我 的 电脑 坏 了， 太 慢 了。|wǒ de diànnǎo huài le, tài màn le.|Máy tính của mình hỏng rồi, chậm quá.",
     "B|你 看， 这 个 白 的 很 好， 比 你 的 快 多 了。|nǐ kàn, zhè ge bái de hěn hǎo, bǐ nǐ de kuài duō le.|Cậu xem, cái màu trắng này tốt lắm, nhanh hơn cái của cậu nhiều.",
     "A|重 吗？|zhòng ma?|Có nặng không?",
     "B|不 重， 很 小。|bú zhòng, hěn xiǎo.|Không nặng, nhỏ lắm.",
     "A|我 觉得 这 个 比 那 个 贵。|wǒ juéde zhè ge bǐ nà ge guì.|Mình thấy cái này đắt hơn cái kia.",
     "B|不对， 你 看 错 了， 这 两 个 一样 贵。|búduì, nǐ kàn cuò le, zhè liǎng ge yíyàng guì.|Không đúng, cậu nhìn nhầm rồi, hai cái này đắt như nhau.",
     "A|是 吗？ 那 我 买 这 个 白 的。|shì ma? nà wǒ mǎi zhè ge bái de.|Thế à? Vậy mình mua cái màu trắng này.",
     "B|对！ 白 的 比 那 个 好！|duì! bái de bǐ nà ge hǎo!|Đúng rồi! Cái trắng tốt hơn cái kia!"
    ]
   },
   {
    "t": "Ai bận hơn?",
    "hz": "你比我忙",
    "lines": [
     "A|小文， 你 今天 忙 吗？|Xiǎo Wén, nǐ jīntiān máng ma?|Tiểu Văn, hôm nay cậu có bận không?",
     "B|很 忙， 也 很 累。 明天 有 一 个 很 重要 的 考试。|hěn máng, yě hěn lèi. míngtiān yǒu yí ge hěn zhòngyào de kǎoshì.|Bận lắm, mệt nữa. Mai có một bài thi rất quan trọng.",
     "A|难 吗？|nán ma?|Có khó không?",
     "B|很 难， 比 上次 的 考试 难。 你 不 忙 吗？|hěn nán, bǐ shàngcì de kǎoshì nán. nǐ bù máng ma?|Khó lắm, khó hơn bài thi lần trước. Cậu không bận à?",
     "A|我 没有 你 忙。 我 想 去 看 电影。|wǒ méiyǒu nǐ máng. wǒ xiǎng qù kàn diànyǐng.|Mình không bận bằng cậu. Mình định đi xem phim.",
     "B|你 去 吧， 我 要 学习。 那 个 电影 有名 吗？|nǐ qù ba, wǒ yào xuéxí. nà ge diànyǐng yǒumíng ma?|Cậu đi đi, mình phải học. Bộ phim đó có nổi tiếng không?",
     "A|很 有名。 你 考 了 试， 我们 去 看 吧！|hěn yǒumíng. nǐ kǎo le shì, wǒmen qù kàn ba!|Nổi tiếng lắm. Cậu thi xong, chúng mình đi xem nhé!"
    ]
   },
   {
    "t": "Đại Minh và gia đình",
    "hz": "大明比妹妹大十三岁",
    "lines": [
     "|大明 今年 二十一 岁， 他 妹妹 八 岁， 大明 比 妹妹 大 十三 岁。|Dàmíng jīnnián èrshíyī suì, tā mèimei bā suì, Dàmíng bǐ mèimei dà shísān suì.|Năm nay Đại Minh hai mươi mốt tuổi, em gái tám tuổi, Đại Minh hơn em gái mười ba tuổi.",
     "|大明 很 高， 比 他 爸爸 高。|Dàmíng hěn gāo, bǐ tā bàba gāo.|Đại Minh rất cao, cao hơn bố cậu ấy.",
     "|他 哥哥 没有 他 高。|tā gēge méiyǒu tā gāo.|Anh trai cậu ấy không cao bằng cậu ấy.",
     "|大明 和 他 哥哥 的 爱好 一样， 都 喜欢 打球。|Dàmíng hé tā gēge de àihào yíyàng, dōu xǐhuan dǎqiú.|Sở thích của Đại Minh và anh trai giống nhau, đều thích chơi bóng.",
     "|大明 的 越南 话 很 差， 他 说 越南 话 很 慢。|Dàmíng de Yuènán huà hěn chà, tā shuō Yuènán huà hěn màn.|Tiếng Việt của Đại Minh còn kém, cậu ấy nói tiếng Việt rất chậm.",
     "|他 说 的 越南 话 有时 对， 有时 不对。|tā shuō de Yuènán huà yǒushí duì, yǒushí búduì.|Tiếng Việt cậu ấy nói có lúc đúng, có lúc sai.",
     "|他 学习 很 认真， 真 是 一 个 好 学生！|tā xuéxí hěn rènzhēn, zhēn shì yí ge hǎo xuésheng!|Cậu ấy học rất chăm, thật là một học trò giỏi!"
    ]
   }
  ],
  "qs": [
   {
    "q": "新 房子 贵 吗？|xīn fángzi guì ma?|Nhà mới của anh trai Đại Minh có đắt không?",
    "o": [
     "比 老 房子 贵 多 了|bǐ lǎo fángzi guì duō le",
     "没有 老 房子 贵|méiyǒu lǎo fángzi guì",
     "和 老 房子 一样 贵|hé lǎo fángzi yíyàng guì"
    ],
    "e": [
     0,
     3
    ],
    "x": {
     "y": "Dòng 3 hỏi nhà mới có đắt hơn không, dòng 4 trả lời 贵多了 (đắt hơn nhiều).",
     "n": [
      "没有老房子贵 nghĩa là “không đắt bằng nhà cũ”, ngược với bài.",
      "一样贵 (đắt như nhau) là chuyện hai cái máy tính ở bài khóa 2."
     ],
     "g": "So sánh: A 比 B + tính từ (+ 多了): 新房子比老房子贵多了. Không bằng: A 没有 B + tính từ."
    }
   },
   {
    "q": "哪 个 电脑 快？|nǎ ge diànnǎo kuài?|Máy tính nào nhanh hơn?",
    "o": [
     "白 的|bái de",
     "坏 了 的|huài le de",
     "两 个 一样 快|liǎng ge yíyàng kuài"
    ],
    "e": [
     1,
     1
    ],
    "x": {
     "y": "Dòng 2 nói 这个白的很好，比你的快多了.",
     "n": [
      "Máy tính hỏng rất chậm (dòng 1).",
      "一样 ở dòng 6 nói về giá, không phải tốc độ."
     ],
     "g": "的 thay cho danh từ: 白的 = cái màu trắng. 一样 + tính từ = … như nhau: 一样贵."
    }
   },
   {
    "q": "小文 明天 有 什么？|Xiǎo Wén míngtiān yǒu shénme?|Mai Tiểu Văn có việc gì?",
    "o": [
     "一 个 重要 的 考试|yí ge zhòngyào de kǎoshì",
     "一 个 电影|yí ge diànyǐng",
     "很 多 工作|hěn duō gōngzuò"
    ],
    "e": [
     2,
     1
    ],
    "x": {
     "y": "Dòng 2 Tiểu Văn nói 明天有一个很重要的考试.",
     "n": [
      "Người định đi xem phim là Đại Minh.",
      "Tiểu Văn là sinh viên, bài nói về bài thi chứ không phải công việc."
     ],
     "g": "很 + tính từ + 的 + danh từ: 很重要的考试. 重要 quan trọng, 难 khó."
    }
   },
   {
    "q": "大明 忙 吗？|Dàmíng máng ma?|Hôm nay Đại Minh có bận không?",
    "o": [
     "没有 小文 忙|méiyǒu Xiǎo Wén máng",
     "比 小文 忙|bǐ Xiǎo Wén máng",
     "和 小文 一样 忙|hé Xiǎo Wén yíyàng máng"
    ],
    "e": [
     2,
     4
    ],
    "x": {
     "y": "Dòng 5 Đại Minh nói 我没有你忙 (mình không bận bằng cậu).",
     "n": [
      "Ngược lại: Tiểu Văn mới là người bận hơn.",
      "Hai người không bận như nhau."
     ],
     "g": "A 没有 B + tính từ = A không … bằng B: 我没有你忙."
    }
   },
   {
    "q": "大明 比 妹妹 大 几 岁？|Dàmíng bǐ mèimei dà jǐ suì?|Đại Minh hơn em gái mấy tuổi?",
    "o": [
     "十三 岁|shísān suì",
     "八 岁|bā suì",
     "二十一 岁|èrshíyī suì"
    ],
    "e": [
     3,
     0
    ],
    "x": {
     "y": "Câu 1 viết 大明比妹妹大十三岁 (21 − 8 = 13).",
     "n": [
      "八岁 là tuổi của em gái.",
      "二十一岁 là tuổi của Đại Minh."
     ],
     "g": "A 比 B + tính từ + số lượng: 大明比妹妹大十三岁 (số lượng đứng sau tính từ)."
    }
   }
  ]
 },
 "19": {
  "texts": [
   {
    "t": "Mình bị ốm rồi",
    "hz": "我生病了",
    "lines": [
     "A|小文， 你 身体 好 吗？|Xiǎo Wén, nǐ shēntǐ hǎo ma?|Tiểu Văn, cậu có khỏe không?",
     "B|不 太 好， 我 生病 了。|bú tài hǎo, wǒ shēngbìng le.|Không khỏe lắm, mình bị ốm rồi.",
     "A|你 去 医院 了 吗？|nǐ qù yīyuàn le ma?|Cậu đi bệnh viện chưa?",
     "B|去 了， 医生 说 要 多 喝 水， 多 休息。|qù le, yīshēng shuō yào duō hē shuǐ, duō xiūxi.|Đi rồi, bác sĩ bảo phải uống nhiều nước, nghỉ ngơi nhiều.",
     "A|别 去 上课 了， 我 帮 你 请假。|bié qù shàngkè le, wǒ bāng nǐ qǐngjià.|Cậu đừng đi học nữa, mình xin nghỉ giúp cậu.",
     "B|谢谢 你！ 你 能 告诉 王 老师 吗？|xièxie nǐ! nǐ néng gàosu Wáng lǎoshī ma?|Cảm ơn cậu! Cậu báo với cô Vương được không?",
     "A|能。 你 想 吃 什么？ 我 给 你 买。|néng. nǐ xiǎng chī shénme? wǒ gěi nǐ mǎi.|Được. Cậu muốn ăn gì? Mình mua cho.",
     "B|我 想 吃 面条儿。|wǒ xiǎng chī miàntiáor.|Mình muốn ăn mì."
    ]
   },
   {
    "t": "Đừng giận nữa",
    "hz": "别生气",
    "lines": [
     "A|大明， 你 怎么 了？ 生气 了 吗？|Dàmíng, nǐ zěnme le? shēngqì le ma?|Đại Minh, cậu sao thế? Giận rồi à?",
     "B|我 妹妹 用 我 的 手机， 手机 坏 了。|wǒ mèimei yòng wǒ de shǒujī, shǒujī huài le.|Em gái mình dùng điện thoại của mình, điện thoại hỏng rồi.",
     "A|别 生气， 她 很 小， 不 知道 怎么 用。|bié shēngqì, tā hěn xiǎo, bù zhīdào zěnme yòng.|Đừng giận, em còn nhỏ, không biết cách dùng.",
     "B|我 身上 没有 钱， 不 能 买 新 的。|wǒ shēnshang méiyǒu qián, bù néng mǎi xīn de.|Trên người mình không có tiền, không mua cái mới được.",
     "A|我 有 一 个 老 手机， 给 你 用 吧。|wǒ yǒu yí ge lǎo shǒujī, gěi nǐ yòng ba.|Mình có một cái điện thoại cũ, cho cậu dùng nhé.",
     "B|谢谢！ 我 不 生气 了！|xièxie! wǒ bù shēngqì le!|Cảm ơn! Mình hết giận rồi!",
     "A|你 妹妹 呢？|nǐ mèimei ne?|Em gái cậu đâu?",
     "B|她 在 房间 里， 不 高兴。 我 去 告诉 她， 我 不 生气 了。|tā zài fángjiān li, bù gāoxìng. wǒ qù gàosu tā, wǒ bù shēngqì le.|Em ở trong phòng, không vui. Mình đi nói với em là mình hết giận rồi."
    ]
   },
   {
    "t": "Ngày mưa",
    "hz": "下雨天",
    "lines": [
     "|今天 天气 不 好， 风 很 大， 下午 下雨 了。|jīntiān tiānqì bù hǎo, fēng hěn dà, xiàwǔ xiàyǔ le.|Hôm nay thời tiết xấu, gió to, buổi chiều trời mưa.",
     "|妹妹 想 出去 玩儿， 妈妈 说： 外边 下雨， 别 出去。|mèimei xiǎng chūqu wánr, māma shuō: wàibian xiàyǔ, bié chūqu.|Em gái muốn ra ngoài chơi, mẹ nói: Bên ngoài đang mưa, đừng ra ngoài.",
     "|妹妹 很 不 高兴。|mèimei hěn bù gāoxìng.|Em gái rất không vui.",
     "|爸爸 说： 别 生气， 我们 在 家里 看 电影 吧！|bàba shuō: bié shēngqì, wǒmen zài jiālǐ kàn diànyǐng ba!|Bố nói: Đừng giận, chúng ta ở nhà xem phim nhé!",
     "|妹妹 高兴 地 笑 了。|mèimei gāoxìng de xiào le.|Em gái vui vẻ cười.",
     "|晚上 没有 雨 了。|wǎnshang méiyǒu yǔ le.|Buổi tối hết mưa.",
     "|明天 天气 很 好， 我们 去 山 上 玩儿。|míngtiān tiānqì hěn hǎo, wǒmen qù shān shang wánr.|Ngày mai thời tiết đẹp, chúng mình lên núi chơi."
    ]
   },
   {
    "t": "Lên núi chơi",
    "hz": "去山上玩儿",
    "lines": [
     "A|你 看， 山 上 的 树 真 多！|nǐ kàn, shān shang de shù zhēn duō!|Cậu xem, trên núi nhiều cây thật!",
     "B|这边 的 花 也 很 好看， 我 想 拿 回家。|zhèbian de huā yě hěn hǎokàn, wǒ xiǎng ná huíjiā.|Hoa bên này cũng đẹp, mình muốn mang về nhà.",
     "A|别 拿！ 看 花 行， 拿 花 不 行。|bié ná! kàn huā xíng, ná huā bù xíng.|Đừng hái! Ngắm hoa thì được, hái hoa thì không.",
     "B|对不起， 我 记住 了。 你 的 病 好 了 吗？|duìbuqǐ, wǒ jìzhù le. nǐ de bìng hǎo le ma?|Xin lỗi, mình nhớ rồi. Cậu khỏi ốm chưa?",
     "A|好 了。 今天 天气 很 好， 我 很 高兴。|hǎo le. jīntiān tiānqì hěn hǎo, wǒ hěn gāoxìng.|Khỏi rồi. Hôm nay trời đẹp, mình vui lắm.",
     "B|我们 去 洗 手， 准备 吃饭 吧。|wǒmen qù xǐ shǒu, zhǔnbèi chīfàn ba.|Chúng mình đi rửa tay, chuẩn bị ăn thôi.",
     "A|好， 我 饿 了！|hǎo, wǒ è le!|Được, mình đói rồi!"
    ]
   }
  ],
  "qs": [
   {
    "q": "医生 说 要 做 什么？|yīshēng shuō yào zuò shénme?|Bác sĩ bảo Tiểu Văn phải làm gì?",
    "o": [
     "多 喝 水， 多 休息|duō hē shuǐ, duō xiūxi",
     "多 吃饭|duō chīfàn",
     "去 上课|qù shàngkè"
    ],
    "e": [
     0,
     3
    ],
    "x": {
     "y": "Dòng 4 nói 医生说要多喝水，多休息.",
     "n": [
      "Bác sĩ không bảo ăn nhiều.",
      "Đại Minh còn khuyên 别去上课了 (đừng đi học nữa)."
     ],
     "g": "多 + động từ = làm nhiều hơn: 多喝水, 多休息. 别 + động từ (+ 了) = đừng (làm nữa)."
    }
   },
   {
    "q": "谁 用 了 大明 的 手机？|shéi yòng le Dàmíng de shǒujī?|Ai đã dùng điện thoại của Đại Minh?",
    "o": [
     "他 妹妹|tā mèimei",
     "小文|Xiǎo Wén",
     "他 妈妈|tā māma"
    ],
    "e": [
     1,
     1
    ],
    "x": {
     "y": "Dòng 2 Đại Minh nói 我妹妹用我的手机，手机坏了.",
     "n": [
      "Tiểu Văn là người cho Đại Minh mượn điện thoại cũ.",
      "Bài không nhắc đến mẹ Đại Minh."
     ],
     "g": "生气 = tức giận. 别生气 = đừng giận. 身上没有钱 = trên người không mang tiền."
    }
   },
   {
    "q": "||Vì sao mẹ bảo em gái đừng ra ngoài?",
    "o": [
     "外边 下雨|wàibian xiàyǔ",
     "妹妹 生病 了|mèimei shēngbìng le",
     "外边 很 热|wàibian hěn rè"
    ],
    "e": [
     2,
     1
    ],
    "x": {
     "y": "Câu 2 mẹ nói 外边下雨，别出去.",
     "n": [
      "Bài không nói em gái bị ốm.",
      "Trời mưa, gió to, không phải trời nóng."
     ],
     "g": "Câu không có chủ ngữ nói về thời tiết: 下雨了. 别 + động từ: lời khuyên, lời cấm."
    }
   },
   {
    "q": "他们 去 洗 什么？|tāmen qù xǐ shénme?|Hai bạn đi rửa gì?",
    "o": [
     "手|shǒu",
     "花|huā",
     "水果|shuǐguǒ"
    ],
    "e": [
     3,
     5
    ],
    "x": {
     "y": "Dòng 6 nói 我们去洗手，准备吃饭吧.",
     "n": [
      "Hoa là thứ không được hái (dòng 3), không phải để rửa.",
      "Bài không nhắc đến hoa quả."
     ],
     "g": "洗手 = rửa tay. 行 / 不行 = được / không được: 看花行，拿花不行."
    }
   }
  ]
 },
 "20": {
  "texts": [
   {
    "t": "Cậu đang làm gì thế?",
    "hz": "你正在干什么",
    "lines": [
     "A|你 正在 干什么？ 我们 要 走 了！|nǐ zhèngzài gànshénme? wǒmen yào zǒu le!|Cậu đang làm gì thế? Chúng mình sắp đi rồi!",
     "B|我 正 找 手机 呢， 还 没 找到。|wǒ zhèng zhǎo shǒujī ne, hái méi zhǎodào.|Mình đang tìm điện thoại, vẫn chưa thấy.",
     "A|你 去 房间 再 找 一 次 吧。|nǐ qù fángjiān zài zhǎo yí cì ba.|Cậu vào phòng tìm lại lần nữa xem.",
     "B|找到 了， 在 书包 里！ 我们 要 打车 吗？|zhǎodào le, zài shūbāo li! wǒmen yào dǎchē ma?|Thấy rồi, ở trong cặp! Chúng mình có cần bắt taxi không?",
     "A|不 远， 走路 去 就 行。|bù yuǎn, zǒulù qù jiù xíng.|Không xa, đi bộ là được.",
     "B|好。 我 常 忘记 手机 在 哪儿。|hǎo. wǒ cháng wàngjì shǒujī zài nǎr.|Được. Mình hay quên điện thoại để ở đâu.",
     "A|是， 你 常常 找 手机！|shì, nǐ chángcháng zhǎo shǒujī!|Đúng thế, cậu suốt ngày tìm điện thoại!"
    ]
   },
   {
    "t": "Quán quen",
    "hz": "你常来吗",
    "lines": [
     "A|你 常 来 这 个 饭店 吗？|nǐ cháng lái zhè ge fàndiàn ma?|Cậu có hay đến quán này không?",
     "B|常常 来， 这儿 的 包子 很 好吃。|chángcháng lái, zhèr de bāozi hěn hǎochī.|Hay đến lắm, bánh bao ở đây rất ngon.",
     "A|你 昨天 也 来 了 吗？|nǐ zuótiān yě lái le ma?|Hôm qua cậu cũng đến à?",
     "B|昨天 没 来， 我 太 忙 了。|zuótiān méi lái, wǒ tài máng le.|Hôm qua không đến, mình bận quá.",
     "A|你 还 想 吃 别的 吗？|nǐ hái xiǎng chī biéde ma?|Cậu còn muốn ăn món khác không?",
     "B|我 还 想 吃 面条儿。 你 呢？|wǒ hái xiǎng chī miàntiáor. nǐ ne?|Mình còn muốn ăn mì. Còn cậu?",
     "A|我 不 吃 了。 下次 我们 再 来！|wǒ bù chī le. xiàcì wǒmen zài lái!|Mình không ăn nữa. Lần sau chúng mình lại đến nhé!"
    ]
   },
   {
    "t": "Anh trai của Đại Minh",
    "hz": "大明的哥哥",
    "lines": [
     "|大明 的 哥哥 比 大明 大 十 岁， 他 是 工人。|Dàmíng de gēge bǐ Dàmíng dà shí suì, tā shì gōngrén.|Anh trai Đại Minh hơn Đại Minh mười tuổi, anh là công nhân.",
     "|从 星期 一 到 星期 五， 他 认真 地 工作， 常常 很 晚 回家。|cóng xīngqī yī dào xīngqī wǔ, tā rènzhēn de gōngzuò, chángcháng hěn wǎn huíjiā.|Từ thứ Hai đến thứ Sáu, anh làm việc chăm chỉ, thường về nhà rất muộn.",
     "|星期天 他 不 上班， 就 跟 孩子 去 玩儿。|xīngqītiān tā bú shàngbān, jiù gēn háizi qù wánr.|Chủ nhật anh không đi làm thì đi chơi với các con.",
     "|他 的 三 个 孩子 都 很 喜欢 他。|tā de sān ge háizi dōu hěn xǐhuan tā.|Ba đứa con của anh đều rất quý bố.",
     "|昨天 我 和 大明 去 他 那儿 的 时候， 他 正在 洗 衣服。|zuótiān wǒ hé Dàmíng qù tā nàr de shíhou, tā zhèngzài xǐ yīfu.|Hôm qua lúc mình và Đại Minh đến chỗ anh, anh đang giặt quần áo.",
     "|他 笑 着 说： 你们 来 了！ 我们 一边 吃饭， 一边 说话。|tā xiào zhe shuō: nǐmen lái le! wǒmen yìbiān chīfàn, yìbiān shuōhuà.|Anh cười nói: Các em đến rồi à! Chúng mình vừa ăn cơm vừa trò chuyện.",
     "|回家 的 时候， 他 说： 下次 再 来！|huíjiā de shíhou, tā shuō: xiàcì zài lái!|Lúc về, anh nói: Lần sau lại đến nhé!"
    ]
   }
  ],
  "qs": [
   {
    "q": "手机 在 哪儿？|shǒujī zài nǎr?|Điện thoại ở đâu?",
    "o": [
     "书包 里|shūbāo li",
     "床 上|chuáng shang",
     "桌子 上|zhuōzi shang"
    ],
    "e": [
     0,
     3
    ],
    "x": {
     "y": "Dòng 4 nói 找到了，在书包里！",
     "n": [
      "Bài không nói điện thoại ở trên giường.",
      "Bài không nhắc đến cái bàn."
     ],
     "g": "正 / 正在 + động từ (+ 呢) = đang: 我正找手机呢. 还没 + động từ = vẫn chưa: 还没找到."
    }
   },
   {
    "q": "他们 怎么 去？|tāmen zěnme qù?|Hai bạn đi bằng cách nào?",
    "o": [
     "走路 去|zǒulù qù",
     "打车 去|dǎchē qù",
     "坐 火车 去|zuò huǒchē qù"
    ],
    "e": [
     0,
     4
    ],
    "x": {
     "y": "Dòng 5 nói 不远，走路去就行.",
     "n": [
      "Có hỏi bắt taxi (dòng 4) nhưng không cần vì không xa.",
      "Bài không nhắc đến tàu hỏa."
     ],
     "g": "就 + 行 = … là được: 走路去就行. 再 + động từ = làm lại, làm thêm lần nữa: 再找一次."
    }
   },
   {
    "q": "||Vì sao hôm qua bạn ấy không đến quán?",
    "o": [
     "太 忙 了|tài máng le",
     "生病 了|shēngbìng le",
     "下雨 了|xiàyǔ le"
    ],
    "e": [
     1,
     3
    ],
    "x": {
     "y": "Dòng 4 nói 昨天没来，我太忙了.",
     "n": [
      "Bài không nói bạn ấy bị ốm.",
      "Bài không nói đến thời tiết."
     ],
     "g": "没 + động từ = đã không, chưa (việc trong quá khứ): 昨天没来. 不 dùng cho thói quen, ý muốn: 我不吃了."
    }
   },
   {
    "q": "昨天 他们 去 的 时候， 哥哥 正在 做 什么？|zuótiān tāmen qù de shíhou, gēge zhèngzài zuò shénme?|Hôm qua lúc hai bạn đến, anh trai Đại Minh đang làm gì?",
    "o": [
     "洗 衣服|xǐ yīfu",
     "工作|gōngzuò",
     "吃饭|chīfàn"
    ],
    "e": [
     2,
     4
    ],
    "x": {
     "y": "Câu 5 viết 他正在洗衣服.",
     "n": [
      "Hôm đó anh trai ở nhà, không đi làm.",
      "Mọi người ăn cơm sau khi hai bạn đến (câu 6)."
     ],
     "g": "…的时候，Chủ ngữ + 正在 + động từ = lúc …, ai đó đang làm gì. 常常 / 常 = thường xuyên."
    }
   }
  ]
 },
 "21": {
  "texts": [
   {
    "t": "Món nào ngon nhất?",
    "hz": "什么最好吃",
    "lines": [
     "A|你 想 喝 什么？|nǐ xiǎng hē shénme?|Cậu muốn uống gì?",
     "B|我 想 喝 一点儿 茶。|wǒ xiǎng hē yìdiǎnr chá.|Mình muốn uống chút trà.",
     "A|这 个 饭店 什么 最 好吃？|zhè ge fàndiàn shénme zuì hǎochī?|Quán này món gì ngon nhất?",
     "B|包子 最 好吃， 面条儿 也 非常 好吃。|bāozi zuì hǎochī, miàntiáor yě fēicháng hǎochī.|Bánh bao ngon nhất, mì cũng rất ngon.",
     "A|这儿 的 人 真 多！|zhèr de rén zhēn duō!|Ở đây đông người thật!",
     "B|是， 最好 早 一点儿 来。|shì, zuìhǎo zǎo yìdiǎnr lái.|Đúng thế, tốt nhất là đến sớm một chút.",
     "A|有的 人 等 了 一 个 小时！|yǒude rén děng le yí ge xiǎoshí!|Có người đợi cả tiếng đồng hồ!",
     "B|我们 今天 很 早， 十一 点 就 来 了。|wǒmen jīntiān hěn zǎo, shíyī diǎn jiù lái le.|Hôm nay chúng mình đến sớm, mười một giờ đã đến rồi."
    ]
   },
   {
    "t": "Đi Bắc Kinh tháng nào đẹp nhất?",
    "hz": "北京十月最好看",
    "lines": [
     "A|王 老师， 您 去 过 北京 吗？|Wáng lǎoshī, nín qù guo Běijīng ma?|Cô Vương ơi, cô đến Bắc Kinh bao giờ chưa ạ?",
     "B|去 过 很 多 次。 你们 上 个 月 也 去 了 吧？|qù guo hěn duō cì. nǐmen shàng ge yuè yě qù le ba?|Cô đến nhiều lần rồi. Tháng trước các em cũng đi phải không?",
     "A|是。 北京 非常 好， 有些 地方 人 太 多 了。|shì. Běijīng fēicháng hǎo, yǒuxiē dìfang rén tài duō le.|Vâng ạ. Bắc Kinh rất đẹp, có những chỗ đông người quá.",
     "B|你们 最好 十 月 去， 十 月 的 北京 最 好看。|nǐmen zuìhǎo shí yuè qù, shí yuè de Běijīng zuì hǎokàn.|Các em nên đi vào tháng Mười, Bắc Kinh tháng Mười đẹp nhất.",
     "A|十 月 冷 不 冷？|shí yuè lěng bu lěng?|Tháng Mười có lạnh không ạ?",
     "B|不 冷 也 不 热。|bù lěng yě bú rè.|Không lạnh cũng không nóng.",
     "A|那 我们 明年 十 月 再 去！|nà wǒmen míngnián shí yuè zài qù!|Vậy tháng Mười năm sau chúng em lại đi!"
    ]
   },
   {
    "t": "Lớp của chúng tôi",
    "hz": "我们班",
    "lines": [
     "|下课 的 时候， 我们 班 的 同学 有的 回家， 有的 去 图书馆。|xiàkè de shíhou, wǒmen bān de tóngxué yǒude huíjiā, yǒude qù túshūguǎn.|Lúc tan lớp, các bạn lớp mình có bạn về nhà, có bạn đến thư viện.",
     "|我 最 喜欢 去 图书馆， 那儿 没有 人 说话。|wǒ zuì xǐhuan qù túshūguǎn, nàr méiyǒu rén shuōhuà.|Mình thích đến thư viện nhất, ở đó không ai nói chuyện.",
     "|昨天 有一些 汉字 我 不 会 写。|zuótiān yǒuyìxiē hànzì wǒ bú huì xiě.|Hôm qua có một số chữ Hán mình không biết viết.",
     "|我 问 大明， 他 非常 认真 地 教 了 我 一些。|wǒ wèn Dàmíng, tā fēicháng rènzhēn de jiāo le wǒ yìxiē.|Mình hỏi Đại Minh, cậu ấy rất tận tình dạy mình một ít.",
     "|有的 字 很 难， 有的 字 不 难。|yǒude zì hěn nán, yǒude zì bù nán.|Có chữ rất khó, có chữ không khó.",
     "|王 老师 说： 最好 常常 写， 常常 读。|Wáng lǎoshī shuō: zuìhǎo chángcháng xiě, chángcháng dú.|Cô Vương nói: Tốt nhất là viết thường xuyên, đọc thường xuyên.",
     "|现在 我 会 写 五百 多 个 汉字 了！|xiànzài wǒ huì xiě wǔbǎi duō ge hànzì le!|Bây giờ mình viết được hơn năm trăm chữ Hán rồi!"
    ]
   }
  ],
  "qs": [
   {
    "q": "这 个 饭店 什么 最 好吃？|zhè ge fàndiàn shénme zuì hǎochī?|Quán này món gì ngon nhất?",
    "o": [
     "包子|bāozi",
     "面条儿|miàntiáor",
     "茶|chá"
    ],
    "e": [
     0,
     3
    ],
    "x": {
     "y": "Dòng 4 nói 包子最好吃，面条儿也非常好吃.",
     "n": [
      "Mì cũng rất ngon (非常好吃) nhưng không phải ngon nhất.",
      "Trà là đồ uống, bài không nói trà ngon nhất."
     ],
     "g": "最 + tính từ = … nhất; 非常 + tính từ = vô cùng, rất. 一点儿 = một chút: 喝一点儿茶, 早一点儿."
    }
   },
   {
    "q": "他们 几 点 来 的？|tāmen jǐ diǎn lái de?|Hôm nay hai bạn đến quán lúc mấy giờ?",
    "o": [
     "十一 点|shíyī diǎn",
     "十二 点|shí'èr diǎn",
     "一 点|yī diǎn"
    ],
    "e": [
     0,
     7
    ],
    "x": {
     "y": "Dòng 8 nói 十一点就来了.",
     "n": [
      "Bài không nhắc đến mười hai giờ.",
      "“Một tiếng” (一个小时) là thời gian có người phải đợi, không phải giờ đến."
     ],
     "g": "就 + động từ + 了 = đã … (sớm hơn mong đợi): 十一点就来了. 有的人 = có người."
    }
   },
   {
    "q": "王 老师 说 什么 时候 去 北京 最好？|Wáng lǎoshī shuō shénme shíhou qù Běijīng zuìhǎo?|Cô Vương nói nên đi Bắc Kinh lúc nào?",
    "o": [
     "十 月|shí yuè",
     "上 个 月|shàng ge yuè",
     "明年 一 月|míngnián yī yuè"
    ],
    "e": [
     1,
     3
    ],
    "x": {
     "y": "Dòng 4 cô nói 你们最好十月去，十月的北京最好看.",
     "n": [
      "上个月 là lúc các bạn đã đi (dòng 2).",
      "Bài không nhắc đến tháng Một."
     ],
     "g": "最好 + động từ = tốt nhất là, nên: 最好十月去. 有些 = có một số: 有些地方人太多了."
    }
   },
   {
    "q": "小文 现在 会 写 多少 汉字？|Xiǎo Wén xiànzài huì xiě duōshao hànzì?|Bây giờ Tiểu Văn viết được bao nhiêu chữ Hán?",
    "o": [
     "五百 多 个|wǔbǎi duō ge",
     "三百 个|sānbǎi ge",
     "一些|yìxiē"
    ],
    "e": [
     2,
     6
    ],
    "x": {
     "y": "Câu 7 viết 现在我会写五百多个汉字了.",
     "n": [
      "三百个 là số chữ Tiểu Văn biết ở bài 9, bây giờ đã nhiều hơn.",
      "一些 là số chữ Đại Minh dạy Tiểu Văn hôm qua."
     ],
     "g": "Số + 多 + lượng từ = hơn…: 五百多个. 有的…，有的… = có cái thì…, có cái thì…."
    }
   }
  ]
 },
 "22": {
  "texts": [
   {
    "t": "Trà hay nước?",
    "hz": "茶还是水",
    "lines": [
     "A|小文， 你 喝 茶 还是 喝 水？|Xiǎo Wén, nǐ hē chá háishi hē shuǐ?|Tiểu Văn, cháu uống trà hay uống nước?",
     "B|喝 茶 吧， 谢谢 奶奶！|hē chá ba, xièxie nǎinai!|Cho cháu trà ạ, cảm ơn bà!",
     "A|家里 还有 包子， 你 要 吗？|jiālǐ háiyǒu bāozi, nǐ yào ma?|Trong nhà còn bánh bao, cháu ăn không?",
     "B|真的 吗？ 我 正 想 吃 呢！|zhēnde ma? wǒ zhèng xiǎng chī ne!|Thật ạ? Cháu đang muốn ăn đây!",
     "A|你 等 一下儿， 我 去 拿。|nǐ děng yíxiàr, wǒ qù ná.|Cháu đợi một chút, bà đi lấy.",
     "B|不用， 奶奶， 我 跟 您 一起 去 拿。|búyòng, nǎinai, wǒ gēn nín yìqǐ qù ná.|Không cần đâu bà, cháu đi lấy cùng bà."
    ]
   },
   {
    "t": "Cùng đi xem phim",
    "hz": "一块儿去看电影",
    "lines": [
     "A|星期天 你 在家 还是 出去？|xīngqītiān nǐ zàijiā háishi chūqu?|Chủ nhật cậu ở nhà hay ra ngoài?",
     "B|这 个 星期 很 累， 我 不大 想 出去。|zhè ge xīngqī hěn lèi, wǒ búdà xiǎng chūqu.|Tuần này mệt quá, mình không muốn ra ngoài lắm.",
     "A|我们 一块儿 去 看 电影 吧， 下午 两 点 的。|wǒmen yíkuàir qù kàn diànyǐng ba, xiàwǔ liǎng diǎn de.|Chúng mình cùng đi xem phim đi, suất hai giờ chiều.",
     "B|要 买 票 吗？|yào mǎi piào ma?|Có phải mua vé không?",
     "A|不用， 我 有 票。|búyòng, wǒ yǒu piào.|Không cần, mình có vé rồi.",
     "B|太 好 了！ 我 上午 休息 一下儿， 下午 跟 你 去。|tài hǎo le! wǒ shàngwǔ xiūxi yíxiàr, xiàwǔ gēn nǐ qù.|Tuyệt quá! Buổi sáng mình nghỉ một chút, buổi chiều đi với cậu."
    ]
   },
   {
    "t": "Nghỉ hè cậu đi đâu?",
    "hz": "你回越南还是在这儿",
    "lines": [
     "A|小文， 放假 了， 你 回 越南 还是 在 这儿？|Xiǎo Wén, fàngjià le, nǐ huí Yuènán háishi zài zhèr?|Tiểu Văn, được nghỉ rồi, cậu về Việt Nam hay ở lại đây?",
     "B|我 回 越南， 我 想 我 的 家人 了。|wǒ huí Yuènán, wǒ xiǎng wǒ de jiārén le.|Mình về Việt Nam, mình nhớ gia đình rồi.",
     "A|你 什么 时候 回来？|nǐ shénme shíhou huílai?|Khi nào cậu quay lại?",
     "B|下 个 月 回来。 你 呢？ 你 去 哪儿 玩儿？|xià ge yuè huílai. nǐ ne? nǐ qù nǎr wánr?|Tháng sau mình quay lại. Còn cậu? Cậu đi đâu chơi?",
     "A|我 还 不 知道。 我 能 跟 你 一起 去 越南 吗？|wǒ hái bù zhīdào. wǒ néng gēn nǐ yìqǐ qù Yuènán ma?|Mình chưa biết nữa. Mình đi Việt Nam cùng cậu được không?",
     "B|真的 吗？ 太 好 了！ 我们 一块儿 去！|zhēnde ma? tài hǎo le! wǒmen yíkuàir qù!|Thật à? Tuyệt quá! Chúng mình cùng đi!",
     "A|我 的 越南 话 不大 好， 你 要 多 教 我！|wǒ de Yuènán huà búdà hǎo, nǐ yào duō jiāo wǒ!|Tiếng Việt của mình chưa tốt lắm, cậu phải dạy mình nhiều vào!",
     "B|没关系， 我 教 你。 我们 是 好 朋友！|méiguānxi, wǒ jiāo nǐ. wǒmen shì hǎo péngyou!|Không sao, mình dạy cậu. Chúng mình là bạn thân mà!"
    ]
   },
   {
    "t": "Nửa năm ở Trung Quốc",
    "hz": "我在中国的半年",
    "lines": [
     "|我 来 中国 半年 多 了。|wǒ lái Zhōngguó bànnián duō le.|Mình sang Trung Quốc được hơn nửa năm rồi.",
     "|我 在 这儿 有 很 多 朋友： 大明、 王 老师， 还有 大明 的 家人。|wǒ zài zhèr yǒu hěn duō péngyou: Dàmíng, Wáng lǎoshī, háiyǒu Dàmíng de jiārén.|Ở đây mình có nhiều bạn: Đại Minh, cô Vương, còn có cả gia đình Đại Minh.",
     "|我 常常 跟 大明 一起 学习， 一起 吃饭， 一起 去 玩儿。|wǒ chángcháng gēn Dàmíng yìqǐ xuéxí, yìqǐ chīfàn, yìqǐ qù wánr.|Mình thường cùng Đại Minh học bài, cùng ăn cơm, cùng đi chơi.",
     "|现在 我 的 汉语 比 来 的 时候 好 多 了。|xiànzài wǒ de Hànyǔ bǐ lái de shíhou hǎo duō le.|Bây giờ tiếng Hán của mình tốt hơn lúc mới sang nhiều.",
     "|有的 时候 我 想 家， 我 就 给 妈妈 打电话。|yǒude shíhou wǒ xiǎng jiā, wǒ jiù gěi māma dǎdiànhuà.|Có những lúc mình nhớ nhà, mình liền gọi điện cho mẹ.",
     "|下 个 月 我 回 越南， 大明 也 跟 我 一块儿 去。|xià ge yuè wǒ huí Yuènán, Dàmíng yě gēn wǒ yíkuàir qù.|Tháng sau mình về Việt Nam, Đại Minh cũng đi cùng mình.",
     "|我 真的 很 高兴！|wǒ zhēnde hěn gāoxìng!|Mình thật sự rất vui!"
    ]
   }
  ],
  "qs": [
   {
    "q": "小文 喝 什么？|Xiǎo Wén hē shénme?|Tiểu Văn uống gì?",
    "o": [
     "茶|chá",
     "水|shuǐ",
     "牛奶|niúnǎi"
    ],
    "e": [
     0,
     1
    ],
    "x": {
     "y": "Bà hỏi 喝茶还是喝水？, dòng 2 Tiểu Văn chọn 喝茶吧.",
     "n": [
      "Nước là lựa chọn Tiểu Văn không chọn.",
      "Bài không nhắc đến sữa."
     ],
     "g": "Câu hỏi lựa chọn: A 还是 B？ Trả lời bằng một bên, không thêm 吗."
    }
   },
   {
    "q": "电影 是 几 点 的？|diànyǐng shì jǐ diǎn de?|Phim chiếu lúc mấy giờ?",
    "o": [
     "下午 两 点|xiàwǔ liǎng diǎn",
     "上午|shàngwǔ",
     "晚上 两 点|wǎnshang liǎng diǎn"
    ],
    "e": [
     1,
     2
    ],
    "x": {
     "y": "Dòng 3 nói 下午两点的.",
     "n": [
      "Buổi sáng bạn ấy định nghỉ ngơi (dòng 6).",
      "两点 là buổi chiều, không phải buổi tối."
     ],
     "g": "一块儿 / 一起 + động từ = cùng làm: 我们一块儿去看电影吧. 不用 = không cần."
    }
   },
   {
    "q": "放假 了， 小文 去 哪儿？|fàngjià le, Xiǎo Wén qù nǎr?|Kỳ nghỉ, Tiểu Văn đi đâu?",
    "o": [
     "回 越南|huí Yuènán",
     "在 这儿|zài zhèr",
     "去 北京|qù Běijīng"
    ],
    "e": [
     2,
     1
    ],
    "x": {
     "y": "Dòng 2 Tiểu Văn nói 我回越南，我想我的家人了.",
     "n": [
      "在这儿 là phương án Đại Minh hỏi nhưng Tiểu Văn không chọn.",
      "Bài không nhắc đến Bắc Kinh."
     ],
     "g": "想 + người = nhớ ai: 我想我的家人了. 还是 dùng trong câu hỏi lựa chọn."
    }
   },
   {
    "q": "谁 跟 小文 一起 去 越南？|shéi gēn Xiǎo Wén yìqǐ qù Yuènán?|Ai đi Việt Nam cùng Tiểu Văn?",
    "o": [
     "大明|Dàmíng",
     "王 老师|Wáng lǎoshī",
     "奶奶|nǎinai"
    ],
    "e": [
     2,
     5
    ],
    "x": {
     "y": "Dòng 5 Đại Minh hỏi 我能跟你一起去越南吗？, dòng 6 Tiểu Văn đồng ý 我们一块儿去！",
     "n": [
      "Bài không nói cô Vương đi cùng.",
      "Bài không nói bà nội đi cùng."
     ],
     "g": "跟 + người + 一起 + động từ = cùng ai làm gì. 真的吗？ = thật à?"
    }
   },
   {
    "q": "小文 想 家 的 时候 做 什么？|Xiǎo Wén xiǎng jiā de shíhou zuò shénme?|Lúc nhớ nhà, Tiểu Văn làm gì?",
    "o": [
     "给 妈妈 打电话|gěi māma dǎdiànhuà",
     "跟 大明 吃饭|gēn Dàmíng chīfàn",
     "去 图书馆|qù túshūguǎn"
    ],
    "e": [
     3,
     4
    ],
    "x": {
     "y": "Câu 5 viết 有的时候我想家，我就给妈妈打电话.",
     "n": [
      "Ăn cơm cùng Đại Minh là việc Tiểu Văn thường làm, không phải lúc nhớ nhà.",
      "Bài khóa này không nhắc đến thư viện."
     ],
     "g": "想家 = nhớ nhà. 就 nối hai việc: khi… thì liền…. 给 + người + 打电话 = gọi điện cho ai."
    }
   }
  ]
 }
};
