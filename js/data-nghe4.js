/* Luyện nghe cấp 4 "Nghe và hiểu" theo dạng đề HSK 1 (js/lesson-practice.js).
   BẢN SOẠN THỬ (bài 1–3: 6 câu/bài, từ bài 4: 10 câu/bài), CHỜ NGƯỜI BẢN NGỮ DUYỆT (docs/DUYET-NGHE-CAP4.md). Chưa duyệt thì chưa đưa lên web.
   Mỗi câu nghe ngắn như đề HSK 1: một câu, hoặc hội thoại hai lượt (mỗi lượt khoảng 3–12 chữ), rồi một câu hỏi, ba lựa chọn có pinyin.
   Ba dạng: 'dap' nghe một câu, chọn câu đáp phù hợp · 'hoi' nghe hội thoại hai lượt rồi trả lời · 'cau' nghe một câu nói rồi trả lời.
   Chỉ dùng từ đã học đến bài đó (cộng tên riêng trong EXT_WORDS); kiểm tra: python3 tools/kiem-tra-nghe-cap4.py
   Cấu trúc giống bài khóa (js/data-khoa.js) để dùng chung phần giải thích: lines vai|chữ|pinyin|nghĩa (vai trống là một người nói),
   qs: một câu hỏi, o lựa chọn (đúng đứng đầu, khi hiện thì xáo), e dòng chứa bằng chứng, x {y vì sao đúng, n vì sao từng lựa chọn sai, g ghi chú}. */
window.NGHE4 = {
 "1": {
  "texts": [
   {
    "id": "n01-1",
    "d": "dap",
    "lines": [
     "A|谢谢 你！|xièxie nǐ!|Cảm ơn bạn!"
    ],
    "qs": [
     {
      "id": "n01-1-c1",
      "q": "||Nên đáp lại thế nào?",
      "o": [
       "不客气。|búkèqi.",
       "没关系。|méiguānxi.",
       "对不起。|duìbuqǐ."
      ],
      "e": 0,
      "x": {
       "y": "Người ta cảm ơn thì đáp 不客气 (đừng khách sáo).",
       "n": [
        "没关系 dùng để đáp lời xin lỗi (对不起).",
        "对不起 là lời xin lỗi, không dùng để đáp lời cảm ơn."
       ],
       "g": "谢谢 → 不客气 · 对不起 → 没关系"
      }
     }
    ]
   },
   {
    "id": "n01-2",
    "d": "dap",
    "lines": [
     "A|对不起！|duìbuqǐ!|Xin lỗi!"
    ],
    "qs": [
     {
      "id": "n01-2-c1",
      "q": "||Nên đáp lại thế nào?",
      "o": [
       "没关系。|méiguānxi.",
       "不客气。|búkèqi.",
       "请坐。|qǐngzuò."
      ],
      "e": 0,
      "x": {
       "y": "Người ta xin lỗi thì đáp 没关系 (không sao).",
       "n": [
        "不客气 dùng để đáp lời cảm ơn.",
        "请坐 là mời ngồi, không phải câu đáp lời xin lỗi."
       ],
       "g": "对不起 → 没关系 / 没事儿"
      }
     }
    ]
   },
   {
    "id": "n01-3",
    "d": "dap",
    "lines": [
     "A|再见！|zàijiàn!|Tạm biệt!"
    ],
    "qs": [
     {
      "id": "n01-3-c1",
      "q": "||Nên đáp lại thế nào?",
      "o": [
       "再见！|zàijiàn!",
       "请进！|qǐngjìn!",
       "没关系。|méiguānxi."
      ],
      "e": 0,
      "x": {
       "y": "Người ta chào tạm biệt thì chào lại 再见.",
       "n": [
        "请进 là mời vào, dùng khi khách đến.",
        "没关系 dùng để đáp lời xin lỗi."
       ],
       "g": "再见 = tạm biệt; đáp lại cũng nói 再见."
      }
     }
    ]
   },
   {
    "id": "n01-4",
    "d": "hoi",
    "lines": [
     "A|你 好 吗？|nǐ hǎo ma?|Bạn khỏe không?",
     "B|我 很 好， 谢谢！|wǒ hěn hǎo, xièxie!|Mình khỏe, cảm ơn!"
    ],
    "qs": [
     {
      "id": "n01-4-c1",
      "q": "||Người trả lời có khỏe không?",
      "o": [
       "很 好|hěn hǎo",
       "不 好|bù hǎo",
       "不 是|bú shì"
      ],
      "e": 1,
      "x": {
       "y": "Người trả lời nói 我很好: mình khỏe.",
       "n": [
        "Người trả lời không nói 不好.",
        "不是 nghĩa là không phải, không trả lời câu hỏi khỏe không."
       ],
       "g": "你好吗？ hỏi thăm sức khỏe; đáp 我很好."
      }
     }
    ]
   },
   {
    "id": "n01-5",
    "d": "hoi",
    "lines": [
     "A|你 是 大明 吗？|nǐ shì Dàmíng ma?|Bạn là Đại Minh à?",
     "B|不 是， 我 是 小文。|bú shì, wǒ shì Xiǎo Wén.|Không phải, mình là Tiểu Văn."
    ],
    "qs": [
     {
      "id": "n01-5-c1",
      "q": "||Người trả lời nói gì về mình?",
      "o": [
       "我 是 小文。|wǒ shì Xiǎo Wén.",
       "我 是 大明。|wǒ shì Dàmíng.",
       "我 很 好。|wǒ hěn hǎo."
      ],
      "e": 1,
      "x": {
       "y": "Người trả lời nói 不是，我是小文: không phải, mình là Tiểu Văn.",
       "n": [
        "大明 là tên người hỏi nhắc tới, người trả lời nói 不是.",
        "Hội thoại không hỏi khỏe không."
       ],
       "g": "……吗？ hỏi có / không; trả lời 不是 rồi nói đúng tên."
      }
     }
    ]
   },
   {
    "id": "n01-6",
    "d": "hoi",
    "lines": [
     "A|请问， 他 是 谁？|qǐngwèn, tā shì shéi?|Xin hỏi, anh ấy là ai?",
     "B|他 是 大明。|tā shì Dàmíng.|Anh ấy là Đại Minh."
    ],
    "qs": [
     {
      "id": "n01-6-c1",
      "q": "他 是 谁？|tā shì shéi?|Anh ấy là ai?",
      "o": [
       "他 是 大明。|tā shì Dàmíng.",
       "他 是 小文。|tā shì Xiǎo Wén.",
       "他 不 是 大明。|tā bú shì Dàmíng."
      ],
      "e": 1,
      "x": {
       "y": "Người trả lời nói 他是大明.",
       "n": [
        "Hội thoại không nhắc tới 小文.",
        "Người trả lời khẳng định 是, không nói 不是."
       ],
       "g": "谁 = ai: 他是谁？ → 他是……"
      }
     }
    ]
   }
  ]
 },
 "2": {
  "texts": [
   {
    "id": "n02-1",
    "d": "hoi",
    "lines": [
     "A|你 几 岁 了？|nǐ jǐ suì le?|Cháu mấy tuổi rồi?",
     "B|我 八 岁。|wǒ bā suì.|Cháu tám tuổi."
    ],
    "qs": [
     {
      "id": "n02-1-c1",
      "q": "||Người trả lời mấy tuổi?",
      "o": [
       "八 岁|bā suì",
       "四 岁|sì suì",
       "十 岁|shí suì"
      ],
      "e": 1,
      "x": {
       "y": "Người trả lời nói 我八岁: tám tuổi.",
       "n": [
        "四 sì (bốn) nghe gần với 十 shí, nhưng câu trả lời là 八 bā.",
        "十 shí là mười, không phải tám."
       ],
       "g": "几岁 hỏi tuổi trẻ nhỏ: 你几岁了？ → 我八岁。"
      }
     }
    ]
   },
   {
    "id": "n02-2",
    "d": "hoi",
    "lines": [
     "A|你 有 几 个 苹果？|nǐ yǒu jǐ ge píngguǒ?|Bạn có mấy quả táo?",
     "B|我 有 两 个。|wǒ yǒu liǎng ge.|Mình có hai quả."
    ],
    "qs": [
     {
      "id": "n02-2-c1",
      "q": "||Người trả lời có mấy quả táo?",
      "o": [
       "两 个|liǎng ge",
       "三 个|sān ge",
       "十 个|shí ge"
      ],
      "e": 1,
      "x": {
       "y": "Người trả lời nói 我有两个: hai quả.",
       "n": [
        "三 là ba.",
        "十 là mười."
       ],
       "g": "Trước lượng từ dùng 两, không dùng 二: 两个."
      }
     }
    ]
   },
   {
    "id": "n02-3",
    "d": "cau",
    "lines": [
     "|我 有 一 个 苹果， 他 有 两 个。|wǒ yǒu yí ge píngguǒ, tā yǒu liǎng ge.|Tôi có một quả táo, anh ấy có hai quả."
    ],
    "qs": [
     {
      "id": "n02-3-c1",
      "q": "他 有 几 个 苹果？|tā yǒu jǐ ge píngguǒ?|Anh ấy có mấy quả táo?",
      "o": [
       "两 个|liǎng ge",
       "一 个|yí ge",
       "三 个|sān ge"
      ],
      "e": 0,
      "x": {
       "y": "Câu nói: 他有两个 (anh ấy có hai quả).",
       "n": [
        "一个 là số táo của người nói (我), không phải của 他.",
        "Câu nói không có số ba."
       ],
       "g": "Nghe kỹ ai có bao nhiêu: 我有……，他有……"
      }
     }
    ]
   },
   {
    "id": "n02-4",
    "d": "hoi",
    "lines": [
     "A|这个 苹果 是 你 的 吗？|zhège píngguǒ shì nǐ de ma?|Quả táo này là của bạn à?",
     "B|不 是， 是 他 的。|bú shì, shì tā de.|Không phải, là của anh ấy."
    ],
    "qs": [
     {
      "id": "n02-4-c1",
      "q": "||Quả táo là của ai?",
      "o": [
       "他 的|tā de",
       "我 的|wǒ de",
       "你 的|nǐ de"
      ],
      "e": 1,
      "x": {
       "y": "Người trả lời nói 不是，是他的: của anh ấy.",
       "n": [
        "Người trả lời nói 不是, nên táo không phải của mình.",
        "你的 là câu người hỏi đặt ra, người trả lời phủ định."
       ],
       "g": "……的 chỉ sở hữu: 他的 = của anh ấy."
      }
     }
    ]
   },
   {
    "id": "n02-5",
    "d": "cau",
    "lines": [
     "|我 有 五十 块， 他 有 一百 块。|wǒ yǒu wǔshí kuài, tā yǒu yìbǎi kuài.|Tôi có năm mươi đồng, anh ấy có một trăm đồng."
    ],
    "qs": [
     {
      "id": "n02-5-c1",
      "q": "||Người nói có bao nhiêu tiền?",
      "o": [
       "五十 块|wǔshí kuài",
       "十五 块|shíwǔ kuài",
       "一百 块|yìbǎi kuài"
      ],
      "e": 0,
      "x": {
       "y": "Người nói: 我有五十块 (năm mươi đồng).",
       "n": [
        "十五 shíwǔ là mười lăm, đảo thứ tự với 五十 wǔshí.",
        "一百块 là tiền của 他."
       ],
       "g": "五十 = 50, 十五 = 15: số đứng trước 十 là hàng chục."
      }
     }
    ]
   },
   {
    "id": "n02-6",
    "d": "dap",
    "lines": [
     "A|你 有 苹果 吗？|nǐ yǒu píngguǒ ma?|Bạn có táo không?"
    ],
    "qs": [
     {
      "id": "n02-6-c1",
      "q": "||Nên đáp lại thế nào?",
      "o": [
       "有， 两 个。|yǒu, liǎng ge.",
       "我 八 岁。|wǒ bā suì.",
       "不客气。|búkèqi."
      ],
      "e": 0,
      "x": {
       "y": "Hỏi 有……吗？ thì đáp 有 hoặc 没有; 有，两个 là có, hai quả.",
       "n": [
        "我八岁 trả lời câu hỏi tuổi.",
        "不客气 dùng để đáp lời cảm ơn."
       ],
       "g": "有……吗？ → 有 / 没有"
      }
     }
    ]
   }
  ]
 },
 "3": {
  "texts": [
   {
    "id": "n03-1",
    "d": "hoi",
    "lines": [
     "A|你 有 哥哥 吗？|nǐ yǒu gēge ma?|Bạn có anh trai không?",
     "B|没有， 我 有 两 个 姐姐。|méiyǒu, wǒ yǒu liǎng ge jiějie.|Không, mình có hai chị gái."
    ],
    "qs": [
     {
      "id": "n03-1-c1",
      "q": "||Người trả lời có gì?",
      "o": [
       "两 个 姐姐|liǎng ge jiějie",
       "两 个 哥哥|liǎng ge gēge",
       "一 个 哥哥|yí ge gēge"
      ],
      "e": 1,
      "x": {
       "y": "Người trả lời nói 没有，我有两个姐姐: không có anh trai, có hai chị gái.",
       "n": [
        "Người trả lời nói 没有 khi được hỏi có anh trai không.",
        "Người trả lời không có anh trai."
       ],
       "g": "有……吗？ → 没有, rồi nói cái mình có."
      }
     }
    ]
   },
   {
    "id": "n03-2",
    "d": "cau",
    "lines": [
     "|我 有 两 只 狗 和 一 只 猫。|wǒ yǒu liǎng zhī gǒu hé yì zhī māo.|Tôi có hai con chó và một con mèo."
    ],
    "qs": [
     {
      "id": "n03-2-c1",
      "q": "||Người nói có mấy con mèo?",
      "o": [
       "一 只|yì zhī",
       "两 只|liǎng zhī",
       "三 只|sān zhī"
      ],
      "e": 0,
      "x": {
       "y": "Câu nói: 一只猫 (một con mèo).",
       "n": [
        "两只 là số chó.",
        "Câu nói không có số ba."
       ],
       "g": "只 là lượng từ cho con vật: 一只猫, 两只狗."
      }
     }
    ]
   },
   {
    "id": "n03-3",
    "d": "hoi",
    "lines": [
     "A|他 是 你 弟弟 吗？|tā shì nǐ dìdi ma?|Cậu ấy là em trai bạn à?",
     "B|不 是， 他 是 我 哥哥。|bú shì, tā shì wǒ gēge.|Không phải, anh ấy là anh trai mình."
    ],
    "qs": [
     {
      "id": "n03-3-c1",
      "q": "他 是 谁？|tā shì shéi?|Người đó là ai?",
      "o": [
       "哥哥|gēge",
       "弟弟|dìdi",
       "爸爸|bàba"
      ],
      "e": 1,
      "x": {
       "y": "Người trả lời nói 他是我哥哥: anh trai.",
       "n": [
        "弟弟 là từ trong câu hỏi, người trả lời nói 不是.",
        "Hội thoại không nhắc tới 爸爸."
       ],
       "g": "哥哥 anh trai · 弟弟 em trai"
      }
     }
    ]
   },
   {
    "id": "n03-4",
    "d": "hoi",
    "lines": [
     "A|你 爸爸 妈妈 好 吗？|nǐ bàba māma hǎo ma?|Bố mẹ bạn có khỏe không?",
     "B|他们 都 很 好， 谢谢！|tāmen dōu hěn hǎo, xièxie!|Bố mẹ mình đều khỏe, cảm ơn!"
    ],
    "qs": [
     {
      "id": "n03-4-c1",
      "q": "||Bố mẹ của người trả lời thế nào?",
      "o": [
       "都 很 好|dōu hěn hǎo",
       "都 不 好|dōu bù hǎo",
       "爸爸 很 好， 妈妈 不 好|bàba hěn hǎo, māma bù hǎo"
      ],
      "e": 1,
      "x": {
       "y": "Người trả lời nói 他们都很好: cả hai đều khỏe.",
       "n": [
        "Người trả lời không nói 不好.",
        "都 nghĩa là cả hai, không phải chỉ một người khỏe."
       ],
       "g": "都 = đều, đứng trước động từ / tính từ: 他们都很好."
      }
     }
    ]
   },
   {
    "id": "n03-5",
    "d": "cau",
    "lines": [
     "|这些 都 是 我 的 猫。|zhèxiē dōu shì wǒ de māo.|Những con này đều là mèo của tôi."
    ],
    "qs": [
     {
      "id": "n03-5-c1",
      "q": "||Người nói đang nói về con vật nào?",
      "o": [
       "猫|māo",
       "狗|gǒu",
       "苹果|píngguǒ"
      ],
      "e": 0,
      "x": {
       "y": "Câu nói: 这些都是我的猫 (những con này đều là mèo của tôi).",
       "n": [
        "Câu nói không nhắc tới 狗.",
        "苹果 là quả táo, không phải con vật."
       ],
       "g": "这些 = những cái / con này; 都 = đều."
      }
     }
    ]
   },
   {
    "id": "n03-6",
    "d": "dap",
    "lines": [
     "A|这 是 你 女儿 吗？|zhè shì nǐ nǚ'ér ma?|Đây là con gái bạn à?"
    ],
    "qs": [
     {
      "id": "n03-6-c1",
      "q": "||Nên đáp lại thế nào?",
      "o": [
       "是， 她 六 岁 了。|shì, tā liù suì le.",
       "没关系。|méiguānxi.",
       "我 也 很 好。|wǒ yě hěn hǎo."
      ],
      "e": 0,
      "x": {
       "y": "Hỏi 是……吗？ thì đáp 是 / 不是; 是，她六岁了 là đúng, cháu sáu tuổi rồi.",
       "n": [
        "没关系 dùng để đáp lời xin lỗi.",
        "我也很好 đáp câu hỏi thăm sức khỏe."
       ],
       "g": "是……吗？ → 是 / 不是"
      }
     }
    ]
   }
  ]
 },
 "4": {
  "texts": [
   {
    "id": "n04-1",
    "d": "hoi",
    "lines": [
     "A|你 是 老师 吗？|nǐ shì lǎoshī ma?|Bạn là giáo viên à?",
     "B|不 是， 我 是 医生。|bú shì, wǒ shì yīshēng.|Không phải, tôi là bác sĩ."
    ],
    "qs": [
     {
      "id": "n04-1-c1",
      "q": "||Người trả lời làm nghề gì?",
      "o": [
       "医生|yīshēng",
       "老师|lǎoshī",
       "学生|xuésheng"
      ],
      "e": 1,
      "x": {
       "y": "Người trả lời nói 我是医生.",
       "n": [
        "老师 là từ trong câu hỏi, người trả lời nói 不是.",
        "Hội thoại không nhắc tới 学生."
       ],
       "g": "老师 giáo viên · 医生 bác sĩ · 学生 học sinh"
      }
     }
    ]
   },
   {
    "id": "n04-2",
    "d": "cau",
    "lines": [
     "|他 是 我 的 同学， 也 是 我 的 朋友。|tā shì wǒ de tóngxué, yě shì wǒ de péngyou.|Anh ấy là bạn học của tôi, cũng là bạn của tôi."
    ],
    "qs": [
     {
      "id": "n04-2-c1",
      "q": "||Anh ấy là gì của người nói?",
      "o": [
       "同学 和 朋友|tóngxué hé péngyou",
       "老师|lǎoshī",
       "男朋友|nán péngyou"
      ],
      "e": 0,
      "x": {
       "y": "Câu nói: 是我的同学，也是我的朋友.",
       "n": [
        "Câu nói không nhắc tới 老师.",
        "朋友 là bạn, 男朋友 là bạn trai."
       ],
       "g": "也 = cũng: 他是……，也是……"
      }
     }
    ]
   },
   {
    "id": "n04-3",
    "d": "dap",
    "lines": [
     "A|你 去 哪儿？|nǐ qù nǎr?|Bạn đi đâu?"
    ],
    "qs": [
     {
      "id": "n04-3-c1",
      "q": "||Nên đáp lại thế nào?",
      "o": [
       "我 去 公司。|wǒ qù gōngsī.",
       "我 是 学生。|wǒ shì xuésheng.",
       "他 是 我 朋友。|tā shì wǒ péngyou."
      ],
      "e": 0,
      "x": {
       "y": "Hỏi 去哪儿 thì trả lời nơi đến: 我去公司.",
       "n": [
        "我是学生 nói nghề, không nói nơi đến.",
        "他是我朋友 nói về người khác."
       ],
       "g": "去 + nơi chốn: 去公司, 去那儿"
      }
     }
    ]
   },
   {
    "id": "n04-4",
    "d": "hoi",
    "lines": [
     "A|你 男朋友 是 做 什么 的？|nǐ nán péngyou shì zuò shénme de?|Bạn trai bạn làm nghề gì?",
     "B|他 是 老师。|tā shì lǎoshī.|Anh ấy là giáo viên."
    ],
    "qs": [
     {
      "id": "n04-4-c1",
      "q": "她 男朋友 是 做 什么 的？|tā nán péngyou shì zuò shénme de?|Bạn trai cô ấy làm nghề gì?",
      "o": [
       "老师|lǎoshī",
       "医生|yīshēng",
       "工人|gōngrén"
      ],
      "e": 1,
      "x": {
       "y": "Người trả lời nói 他是老师.",
       "n": [
        "Hội thoại không nhắc tới 医生.",
        "Hội thoại không nhắc tới 工人."
       ],
       "g": "……是做什么的？ hỏi nghề nghiệp"
      }
     }
    ]
   },
   {
    "id": "n04-5",
    "d": "dap",
    "lines": [
     "A|你 是不是 学生？|nǐ shì bu shì xuésheng?|Bạn có phải là học sinh không?"
    ],
    "qs": [
     {
      "id": "n04-5-c1",
      "q": "||Nên đáp lại thế nào?",
      "o": [
       "是， 我 是 学生。|shì, wǒ shì xuésheng.",
       "我 去 那儿。|wǒ qù nàr.",
       "不客气。|búkèqi."
      ],
      "e": 0,
      "x": {
       "y": "Hỏi 是不是 thì đáp 是 hoặc 不是.",
       "n": [
        "我去那儿 nói nơi đến.",
        "不客气 đáp lời cảm ơn."
       ],
       "g": "是不是 = có phải … không"
      }
     }
    ]
   },
   {
    "id": "n04-6",
    "d": "cau",
    "lines": [
     "|大家 好， 我 是 你们 的 老师。|dàjiā hǎo, wǒ shì nǐmen de lǎoshī.|Chào mọi người, tôi là giáo viên của các em."
    ],
    "qs": [
     {
      "id": "n04-6-c1",
      "q": "||Người nói là ai?",
      "o": [
       "老师|lǎoshī",
       "学生|xuésheng",
       "医生|yīshēng"
      ],
      "e": 0,
      "x": {
       "y": "Câu nói: 我是你们的老师.",
       "n": [
        "学生 là người nghe (你们).",
        "Câu nói không nhắc tới 医生."
       ],
       "g": "大家 = mọi người: 大家好"
      }
     }
    ]
   },
   {
    "id": "n04-7",
    "d": "hoi",
    "lines": [
     "A|你 朋友 来 吗？|nǐ péngyou lái ma?|Bạn của bạn có đến không?",
     "B|他 不 来， 他 去 公司。|tā bù lái, tā qù gōngsī.|Anh ấy không đến, anh ấy đi công ty."
    ],
    "qs": [
     {
      "id": "n04-7-c1",
      "q": "他 去 哪儿？|tā qù nǎr?|Anh ấy đi đâu?",
      "o": [
       "公司|gōngsī",
       "这儿|zhèr",
       "老师 那儿|lǎoshī nàr"
      ],
      "e": 1,
      "x": {
       "y": "Người trả lời nói 他去公司.",
       "n": [
        "他不来: anh ấy không đến đây.",
        "Hội thoại không nhắc tới 老师."
       ],
       "g": "来 đến (gần người nói) · 去 đi (xa người nói)"
      }
     }
    ]
   },
   {
    "id": "n04-8",
    "d": "cau",
    "lines": [
     "|那儿 有 两 个 病人， 一 个 医生。|nàr yǒu liǎng ge bìngrén, yí ge yīshēng.|Ở đó có hai bệnh nhân, một bác sĩ."
    ],
    "qs": [
     {
      "id": "n04-8-c1",
      "q": "那儿 有 几 个 病人？|nàr yǒu jǐ ge bìngrén?|Ở đó có mấy bệnh nhân?",
      "o": [
       "两 个|liǎng ge",
       "一 个|yí ge",
       "三 个|sān ge"
      ],
      "e": 0,
      "x": {
       "y": "Câu nói: 两个病人.",
       "n": [
        "一个 là số bác sĩ.",
        "Câu nói không có số ba."
       ],
       "g": "病人 bệnh nhân · 医生 bác sĩ"
      }
     }
    ]
   },
   {
    "id": "n04-9",
    "d": "hoi",
    "lines": [
     "A|请问， 您 是 王 先生 吗？|qǐngwèn, nín shì Wáng xiānsheng ma?|Xin hỏi, ông là ông Vương phải không?",
     "B|不 是， 我 是 他 的 朋友。|bú shì, wǒ shì tā de péngyou.|Không phải, tôi là bạn của ông ấy."
    ],
    "qs": [
     {
      "id": "n04-9-c1",
      "q": "||Người trả lời là ai?",
      "o": [
       "王 先生 的 朋友|Wáng xiānsheng de péngyou",
       "王 先生|Wáng xiānsheng",
       "王 先生 的 老师|Wáng xiānsheng de lǎoshī"
      ],
      "e": 1,
      "x": {
       "y": "Người trả lời nói 不是，我是他的朋友.",
       "n": [
        "Người trả lời nói 不是 khi được hỏi có phải ông Vương.",
        "Hội thoại không nhắc tới 老师."
       ],
       "g": "先生 = ông (gọi lịch sự): 王先生"
      }
     }
    ]
   },
   {
    "id": "n04-10",
    "d": "dap",
    "lines": [
     "A|你 的 同学 呢？|nǐ de tóngxué ne?|Bạn học của bạn đâu?"
    ],
    "qs": [
     {
      "id": "n04-10-c1",
      "q": "||Nên đáp lại thế nào?",
      "o": [
       "他 去 那儿 了。|tā qù nàr le.",
       "他 是 学生。|tā shì xuésheng.",
       "我 很 好。|wǒ hěn hǎo."
      ],
      "e": 0,
      "x": {
       "y": "……呢？ ở đây hỏi người đó đâu; đáp 他去那儿了.",
       "n": [
        "他是学生 nói nghề, không nói ở đâu.",
        "我很好 đáp câu hỏi thăm sức khỏe."
       ],
       "g": "Danh từ + 呢？ = … đâu rồi?"
      }
     }
    ]
   }
  ]
 },
 "5": {
  "texts": [
   {
    "id": "n05-1",
    "d": "hoi",
    "lines": [
     "A|现在 几 点？|xiànzài jǐ diǎn?|Bây giờ mấy giờ?",
     "B|现在 八 点 半。|xiànzài bā diǎn bàn.|Bây giờ tám giờ rưỡi."
    ],
    "qs": [
     {
      "id": "n05-1-c1",
      "q": "现在 几 点？|xiànzài jǐ diǎn?|Bây giờ mấy giờ?",
      "o": [
       "八 点 半|bā diǎn bàn",
       "八 点|bā diǎn",
       "十 点 半|shí diǎn bàn"
      ],
      "e": 1,
      "x": {
       "y": "Người trả lời nói 八点半.",
       "n": [
        "Có chữ 半 (rưỡi), không phải tám giờ đúng.",
        "十 shí là mười, câu trả lời là 八 bā."
       ],
       "g": "几点 hỏi giờ · 半 = rưỡi"
      }
     }
    ]
   },
   {
    "id": "n05-2",
    "d": "cau",
    "lines": [
     "|他 明天 上午 来 这儿。|tā míngtiān shàngwǔ lái zhèr.|Sáng mai anh ấy đến đây."
    ],
    "qs": [
     {
      "id": "n05-2-c1",
      "q": "他 什么 时候 来？|tā shénme shíhou lái?|Khi nào anh ấy đến?",
      "o": [
       "明天 上午|míngtiān shàngwǔ",
       "今天 上午|jīntiān shàngwǔ",
       "明天 下午|míngtiān xiàwǔ"
      ],
      "e": 0,
      "x": {
       "y": "Câu nói: 明天上午.",
       "n": [
        "今天 là hôm nay, câu nói là 明天.",
        "下午 là buổi chiều, câu nói là 上午."
       ],
       "g": "上午 buổi sáng · 下午 buổi chiều"
      }
     }
    ]
   },
   {
    "id": "n05-3",
    "d": "dap",
    "lines": [
     "A|你 什么 时候 去？|nǐ shénme shíhou qù?|Khi nào bạn đi?"
    ],
    "qs": [
     {
      "id": "n05-3-c1",
      "q": "||Nên đáp lại thế nào?",
      "o": [
       "下午 三 点。|xiàwǔ sān diǎn.",
       "我 去 公司。|wǒ qù gōngsī.",
       "三 个 人。|sān ge rén."
      ],
      "e": 0,
      "x": {
       "y": "Hỏi 什么时候 thì trả lời thời gian.",
       "n": [
        "我去公司 nói nơi đến.",
        "三个人 nói số người."
       ],
       "g": "什么时候 = khi nào"
      }
     }
    ]
   },
   {
    "id": "n05-4",
    "d": "hoi",
    "lines": [
     "A|你 几 点 去 公司？|nǐ jǐ diǎn qù gōngsī?|Mấy giờ bạn đến công ty?",
     "B|早上 七 点 四十 分。|zǎoshang qī diǎn sìshí fēn.|Bảy giờ bốn mươi sáng."
    ],
    "qs": [
     {
      "id": "n05-4-c1",
      "q": "||Người trả lời đến công ty lúc mấy giờ?",
      "o": [
       "七 点 四十 分|qī diǎn sìshí fēn",
       "七 点 十四 分|qī diǎn shísì fēn",
       "十 点 四十 分|shí diǎn sìshí fēn"
      ],
      "e": 1,
      "x": {
       "y": "Người trả lời nói 七点四十分.",
       "n": [
        "十四 shísì là 14, không phải 四十 sìshí (40).",
        "十点 là mười giờ."
       ],
       "g": "Giờ: số + 点 + số + 分"
      }
     }
    ]
   },
   {
    "id": "n05-5",
    "d": "cau",
    "lines": [
     "|我 晚上 有 时间， 白天 没有。|wǒ wǎnshang yǒu shíjiān, báitiān méiyǒu.|Buổi tối tôi có thời gian, ban ngày thì không."
    ],
    "qs": [
     {
      "id": "n05-5-c1",
      "q": "||Khi nào người nói có thời gian?",
      "o": [
       "晚上|wǎnshang",
       "白天|báitiān",
       "中午|zhōngwǔ"
      ],
      "e": 0,
      "x": {
       "y": "Câu nói: 晚上有时间.",
       "n": [
        "白天没有: ban ngày không có thời gian.",
        "Câu nói không nhắc tới 中午."
       ],
       "g": "有时间 có thời gian"
      }
     }
    ]
   },
   {
    "id": "n05-6",
    "d": "hoi",
    "lines": [
     "A|你 昨天 去 公司 了 吗？|nǐ zuótiān qù gōngsī le ma?|Hôm qua bạn có đến công ty không?",
     "B|没有， 我 今天 去。|méiyǒu, wǒ jīntiān qù.|Không, hôm nay tôi đi."
    ],
    "qs": [
     {
      "id": "n05-6-c1",
      "q": "||Người trả lời đến công ty hôm nào?",
      "o": [
       "今天|jīntiān",
       "昨天|zuótiān",
       "明天|míngtiān"
      ],
      "e": 1,
      "x": {
       "y": "Người trả lời nói 没有，我今天去.",
       "n": [
        "Hôm qua người trả lời không đi (没有).",
        "Hội thoại không nhắc tới 明天."
       ],
       "g": "昨天 hôm qua · 今天 hôm nay · 明天 ngày mai"
      }
     }
    ]
   },
   {
    "id": "n05-7",
    "d": "dap",
    "lines": [
     "A|现在 几 点 了？|xiànzài jǐ diǎn le?|Bây giờ mấy giờ rồi?"
    ],
    "qs": [
     {
      "id": "n05-7-c1",
      "q": "||Nên đáp lại thế nào?",
      "o": [
       "十二 点 了。|shí'èr diǎn le.",
       "十二 个 人。|shí'èr ge rén.",
       "十二 岁 了。|shí'èr suì le."
      ],
      "e": 0,
      "x": {
       "y": "Hỏi 几点 thì trả lời giờ: 十二点了.",
       "n": [
        "十二个人 nói số người.",
        "十二岁 nói tuổi."
       ],
       "g": "点 giờ · 个 cái/người · 岁 tuổi"
      }
     }
    ]
   },
   {
    "id": "n05-8",
    "d": "cau",
    "lines": [
     "|我 一会儿 去 老师 那儿。|wǒ yíhuìr qù lǎoshī nàr.|Lát nữa tôi đến chỗ thầy giáo."
    ],
    "qs": [
     {
      "id": "n05-8-c1",
      "q": "||Khi nào người nói đi?",
      "o": [
       "一会儿|yíhuìr",
       "明天|míngtiān",
       "昨天|zuótiān"
      ],
      "e": 0,
      "x": {
       "y": "Câu nói: 一会儿去.",
       "n": [
        "Câu nói không nhắc tới 明天.",
        "昨天 là hôm qua, đã qua rồi."
       ],
       "g": "一会儿 = lát nữa, một lúc"
      }
     }
    ]
   },
   {
    "id": "n05-9",
    "d": "hoi",
    "lines": [
     "A|你 明天 来 吗？|nǐ míngtiān lái ma?|Mai bạn có đến không?",
     "B|明天 不 来， 后天 来。|míngtiān bù lái, hòutiān lái.|Mai không đến, ngày kia đến."
    ],
    "qs": [
     {
      "id": "n05-9-c1",
      "q": "||Khi nào người trả lời đến?",
      "o": [
       "后天|hòutiān",
       "明天|míngtiān",
       "前天|qiántiān"
      ],
      "e": 1,
      "x": {
       "y": "Người trả lời nói 后天来.",
       "n": [
        "明天不来: mai không đến.",
        "前天 là hôm kia, đã qua rồi."
       ],
       "g": "前天 hôm kia · 后天 ngày kia"
      }
     }
    ]
   },
   {
    "id": "n05-10",
    "d": "cau",
    "lines": [
     "|我 上午 在 公司， 下午 在 这儿。|wǒ shàngwǔ zài gōngsī, xiàwǔ zài zhèr.|Buổi sáng tôi ở công ty, buổi chiều ở đây."
    ],
    "qs": [
     {
      "id": "n05-10-c1",
      "q": "||Buổi chiều người nói ở đâu?",
      "o": [
       "这儿|zhèr",
       "公司|gōngsī",
       "那儿|nàr"
      ],
      "e": 0,
      "x": {
       "y": "Câu nói: 下午在这儿.",
       "n": [
        "公司 là nơi buổi sáng.",
        "Câu nói không nhắc tới 那儿."
       ],
       "g": "在 + nơi chốn: ở …"
      }
     }
    ]
   }
  ]
 },
 "6": {
  "texts": [
   {
    "id": "n06-1",
    "d": "hoi",
    "lines": [
     "A|今天 几 月 几 号？|jīntiān jǐ yuè jǐ hào?|Hôm nay ngày mấy tháng mấy?",
     "B|今天 五 月 十 号。|jīntiān wǔ yuè shí hào.|Hôm nay ngày mười tháng năm."
    ],
    "qs": [
     {
      "id": "n06-1-c1",
      "q": "今天 几 月 几 号？|jīntiān jǐ yuè jǐ hào?|Hôm nay ngày mấy tháng mấy?",
      "o": [
       "五 月 十 号|wǔ yuè shí hào",
       "十 月 五 号|shí yuè wǔ hào",
       "五 月 四 号|wǔ yuè sì hào"
      ],
      "e": 1,
      "x": {
       "y": "Người trả lời nói 五月十号.",
       "n": [
        "Đảo ngược tháng và ngày.",
        "四 sì là bốn, câu trả lời là 十 shí."
       ],
       "g": "Ngày tháng: … 月 … 号 (tháng trước, ngày sau)"
      }
     }
    ]
   },
   {
    "id": "n06-2",
    "d": "dap",
    "lines": [
     "A|你 的 生日 是 几 月 几 号？|nǐ de shēngrì shì jǐ yuè jǐ hào?|Sinh nhật bạn là ngày mấy tháng mấy?"
    ],
    "qs": [
     {
      "id": "n06-2-c1",
      "q": "||Nên đáp lại thế nào?",
      "o": [
       "八 月 三 号。|bā yuè sān hào.",
       "星期 三。|xīngqīsān.",
       "我 二十 岁。|wǒ èrshí suì."
      ],
      "e": 0,
      "x": {
       "y": "Hỏi 几月几号 thì trả lời ngày tháng.",
       "n": [
        "星期三 là thứ, không phải ngày tháng.",
        "我二十岁 nói tuổi."
       ],
       "g": "生日 sinh nhật"
      }
     }
    ]
   },
   {
    "id": "n06-3",
    "d": "cau",
    "lines": [
     "|明天 是 星期 六， 我 不 去 公司。|míngtiān shì xīngqīliù, wǒ bú qù gōngsī.|Mai là thứ bảy, tôi không đi công ty."
    ],
    "qs": [
     {
      "id": "n06-3-c1",
      "q": "明天 是 星期 几？|míngtiān shì xīngqī jǐ?|Mai là thứ mấy?",
      "o": [
       "星期 六|xīngqīliù",
       "星期日|xīngqīrì",
       "星期 一|xīngqīyī"
      ],
      "e": 0,
      "x": {
       "y": "Câu nói: 明天是星期六.",
       "n": [
        "星期日 là chủ nhật.",
        "星期一 là thứ hai."
       ],
       "g": "星期一 thứ hai … 星期六 thứ bảy, 星期日 / 星期天 chủ nhật"
      }
     }
    ]
   },
   {
    "id": "n06-4",
    "d": "hoi",
    "lines": [
     "A|你 爸爸 今年 多少 岁？|nǐ bàba jīnnián duōshao suì?|Năm nay bố bạn bao nhiêu tuổi?",
     "B|他 今年 五十 岁。|tā jīnnián wǔshí suì.|Năm nay ông ấy năm mươi tuổi."
    ],
    "qs": [
     {
      "id": "n06-4-c1",
      "q": "||Bố của người trả lời bao nhiêu tuổi?",
      "o": [
       "五十 岁|wǔshí suì",
       "十五 岁|shíwǔ suì",
       "四十 岁|sìshí suì"
      ],
      "e": 1,
      "x": {
       "y": "Người trả lời nói 五十岁.",
       "n": [
        "十五 là 15, đảo thứ tự với 五十.",
        "四十 sìshí là 40."
       ],
       "g": "Hỏi tuổi người lớn: 多少岁"
      }
     }
    ]
   },
   {
    "id": "n06-5",
    "d": "cau",
    "lines": [
     "|我 姐姐 的 生日 是 十二 月 一 号。|wǒ jiějie de shēngrì shì shí'èr yuè yī hào.|Sinh nhật chị gái tôi là ngày một tháng mười hai."
    ],
    "qs": [
     {
      "id": "n06-5-c1",
      "q": "她 的 生日 是 几 月 几 号？|tā de shēngrì shì jǐ yuè jǐ hào?|Sinh nhật cô ấy là ngày mấy tháng mấy?",
      "o": [
       "十二 月 一 号|shí'èr yuè yī hào",
       "十一 月 二 号|shíyī yuè èr hào",
       "十二 月 七 号|shí'èr yuè qī hào"
      ],
      "e": 0,
      "x": {
       "y": "Câu nói: 十二月一号.",
       "n": [
        "十一月二号 đảo số.",
        "七 qī là bảy, câu nói là 一 yī."
       ],
       "g": "Số trong ngày tháng đọc 一 yī, không biến điệu"
      }
     }
    ]
   },
   {
    "id": "n06-6",
    "d": "hoi",
    "lines": [
     "A|你 什么 时候 来？|nǐ shénme shíhou lái?|Khi nào bạn đến?",
     "B|我 马上 来！|wǒ mǎshàng lái!|Tôi đến ngay!"
    ],
    "qs": [
     {
      "id": "n06-6-c1",
      "q": "||Khi nào người trả lời đến?",
      "o": [
       "马上|mǎshàng",
       "明年|míngnián",
       "下次|xià cì"
      ],
      "e": 1,
      "x": {
       "y": "Người trả lời nói 我马上来.",
       "n": [
        "明年 là năm sau.",
        "下次 là lần sau."
       ],
       "g": "马上 = ngay, lập tức"
      }
     }
    ]
   },
   {
    "id": "n06-7",
    "d": "dap",
    "lines": [
     "A|今天 星期 几？|jīntiān xīngqī jǐ?|Hôm nay thứ mấy?"
    ],
    "qs": [
     {
      "id": "n06-7-c1",
      "q": "||Nên đáp lại thế nào?",
      "o": [
       "星期 四。|xīngqīsì.",
       "四 号。|sì hào.",
       "四 点。|sì diǎn."
      ],
      "e": 0,
      "x": {
       "y": "Hỏi 星期几 thì trả lời 星期 + số.",
       "n": [
        "四号 là ngày mùng bốn.",
        "四点 là bốn giờ."
       ],
       "g": "星期几 thứ mấy · 几号 ngày mấy · 几点 mấy giờ"
      }
     }
    ]
   },
   {
    "id": "n06-8",
    "d": "cau",
    "lines": [
     "|上次 他 没有 来， 下次 他 来。|shàng cì tā méiyǒu lái, xià cì tā lái.|Lần trước anh ấy không đến, lần sau anh ấy đến."
    ],
    "qs": [
     {
      "id": "n06-8-c1",
      "q": "||Lần trước anh ấy có đến không?",
      "o": [
       "没有 来|méiyǒu lái",
       "来 了|lái le",
       "马上 来|mǎshàng lái"
      ],
      "e": 0,
      "x": {
       "y": "Câu nói: 上次他没有来.",
       "n": [
        "Anh ấy không đến (没有来).",
        "Câu nói không nhắc tới 马上."
       ],
       "g": "上次 lần trước · 下次 lần sau"
      }
     }
    ]
   },
   {
    "id": "n06-9",
    "d": "hoi",
    "lines": [
     "A|新年 你 去 哪儿？|xīnnián nǐ qù nǎr?|Năm mới bạn đi đâu?",
     "B|我 去 我 朋友 那儿。|wǒ qù wǒ péngyou nàr.|Tôi đến chỗ bạn tôi."
    ],
    "qs": [
     {
      "id": "n06-9-c1",
      "q": "||Năm mới người trả lời đi đâu?",
      "o": [
       "朋友 那儿|péngyou nàr",
       "老师 那儿|lǎoshī nàr",
       "公司|gōngsī"
      ],
      "e": 1,
      "x": {
       "y": "Người trả lời nói 我去我朋友那儿.",
       "n": [
        "Hội thoại không nhắc tới 老师.",
        "Hội thoại không nhắc tới 公司."
       ],
       "g": "Người + 那儿 = chỗ của người đó"
      }
     }
    ]
   },
   {
    "id": "n06-10",
    "d": "cau",
    "lines": [
     "|我 先 去 公司， 下午 去 老师 那儿。|wǒ xiān qù gōngsī, xiàwǔ qù lǎoshī nàr.|Tôi đến công ty trước, buổi chiều đến chỗ thầy giáo."
    ],
    "qs": [
     {
      "id": "n06-10-c1",
      "q": "||Người nói đi đâu trước?",
      "o": [
       "公司|gōngsī",
       "老师 那儿|lǎoshī nàr",
       "医生 那儿|yīshēng nàr"
      ],
      "e": 0,
      "x": {
       "y": "Câu nói: 先去公司.",
       "n": [
        "老师那儿 là nơi đến buổi chiều.",
        "Câu nói không nhắc tới 医生."
       ],
       "g": "先 = trước"
      }
     }
    ]
   }
  ]
 },
 "7": {
  "texts": [
   {
    "id": "n07-1",
    "d": "hoi",
    "lines": [
     "A|你 想 吃 什么？|nǐ xiǎng chī shénme?|Bạn muốn ăn gì?",
     "B|我 想 吃 饺子。|wǒ xiǎng chī jiǎozi.|Tôi muốn ăn sủi cảo."
    ],
    "qs": [
     {
      "id": "n07-1-c1",
      "q": "||Người trả lời muốn ăn gì?",
      "o": [
       "饺子|jiǎozi",
       "包子|bāozi",
       "面条儿|miàntiáor"
      ],
      "e": 1,
      "x": {
       "y": "Người trả lời nói 想吃饺子.",
       "n": [
        "包子 là bánh bao.",
        "面条儿 là mì."
       ],
       "g": "想 + động từ: muốn làm gì"
      }
     }
    ]
   },
   {
    "id": "n07-2",
    "d": "dap",
    "lines": [
     "A|你 喝 茶 吗？|nǐ hē chá ma?|Bạn uống trà không?"
    ],
    "qs": [
     {
      "id": "n07-2-c1",
      "q": "||Nên đáp lại thế nào?",
      "o": [
       "不 喝， 我 要 水。|bù hē, wǒ yào shuǐ.",
       "我 不 饿。|wǒ bú è.",
       "很 好吃。|hěn hǎochī."
      ],
      "e": 0,
      "x": {
       "y": "Hỏi có uống trà không; đáp không uống, muốn nước.",
       "n": [
        "饿 là đói, câu hỏi về đồ uống.",
        "好吃 dùng cho đồ ăn."
       ],
       "g": "喝 uống · 吃 ăn"
      }
     }
    ]
   },
   {
    "id": "n07-3",
    "d": "cau",
    "lines": [
     "|我 早饭 吃 了 两 个 鸡蛋。|wǒ zǎofàn chī le liǎng ge jīdàn.|Bữa sáng tôi ăn hai quả trứng."
    ],
    "qs": [
     {
      "id": "n07-3-c1",
      "q": "||Bữa sáng người nói ăn gì?",
      "o": [
       "两 个 鸡蛋|liǎng ge jīdàn",
       "两 个 包子|liǎng ge bāozi",
       "一 个 面包|yí ge miànbāo"
      ],
      "e": 0,
      "x": {
       "y": "Câu nói: 两个鸡蛋.",
       "n": [
        "Câu nói không nhắc tới 包子.",
        "Câu nói không nhắc tới 面包."
       ],
       "g": "早饭 bữa sáng · 午饭 bữa trưa · 晚饭 bữa tối"
      }
     }
    ]
   },
   {
    "id": "n07-4",
    "d": "hoi",
    "lines": [
     "A|你 饿 吗？|nǐ è ma?|Bạn đói không?",
     "B|我 不 饿， 我 很 渴。|wǒ bú è, wǒ hěn kě.|Tôi không đói, tôi rất khát."
    ],
    "qs": [
     {
      "id": "n07-4-c1",
      "q": "||Người trả lời thế nào?",
      "o": [
       "很 渴|hěn kě",
       "很 饿|hěn è",
       "不 渴|bù kě"
      ],
      "e": 1,
      "x": {
       "y": "Người trả lời nói 我很渴.",
       "n": [
        "Người trả lời nói 不饿.",
        "Người trả lời khát, không phải 不渴."
       ],
       "g": "饿 đói · 渴 khát"
      }
     }
    ]
   },
   {
    "id": "n07-5",
    "d": "cau",
    "lines": [
     "|妈妈 喜欢 喝 茶， 爸爸 喜欢 喝 水。|māma xǐhuan hē chá, bàba xǐhuan hē shuǐ.|Mẹ thích uống trà, bố thích uống nước."
    ],
    "qs": [
     {
      "id": "n07-5-c1",
      "q": "爸爸 喜欢 喝 什么？|bàba xǐhuan hē shénme?|Bố thích uống gì?",
      "o": [
       "水|shuǐ",
       "茶|chá",
       "牛奶|niúnǎi"
      ],
      "e": 0,
      "x": {
       "y": "Câu nói: 爸爸喜欢喝水.",
       "n": [
        "茶 là đồ uống mẹ thích.",
        "Câu nói không nhắc tới 牛奶."
       ],
       "g": "Nghe kỹ ai thích gì: 妈妈……，爸爸……"
      }
     }
    ]
   },
   {
    "id": "n07-6",
    "d": "hoi",
    "lines": [
     "A|这个 包子 好吃 吗？|zhège bāozi hǎochī ma?|Cái bánh bao này ngon không?",
     "B|很 好吃， 你 也 吃 一 个 吧！|hěn hǎochī, nǐ yě chī yí ge ba!|Rất ngon, bạn cũng ăn một cái đi!"
    ],
    "qs": [
     {
      "id": "n07-6-c1",
      "q": "||Bánh bao thế nào?",
      "o": [
       "很 好吃|hěn hǎochī",
       "不 好吃|bù hǎochī",
       "太 多 了|tài duō le"
      ],
      "e": 1,
      "x": {
       "y": "Người trả lời nói 很好吃.",
       "n": [
        "Người trả lời không nói 不好吃.",
        "Hội thoại không nói nhiều quá."
       ],
       "g": "好吃 = ngon · ……吧 = … đi (rủ, mời)"
      }
     }
    ]
   },
   {
    "id": "n07-7",
    "d": "dap",
    "lines": [
     "A|你 要 几 杯 水？|nǐ yào jǐ bēi shuǐ?|Bạn cần mấy cốc nước?"
    ],
    "qs": [
     {
      "id": "n07-7-c1",
      "q": "||Nên đáp lại thế nào?",
      "o": [
       "两 杯。|liǎng bēi.",
       "两 个 人。|liǎng ge rén.",
       "两 点。|liǎng diǎn."
      ],
      "e": 0,
      "x": {
       "y": "Hỏi 几杯 thì đáp số cốc: 两杯.",
       "n": [
        "两个人 nói số người.",
        "两点 nói giờ."
       ],
       "g": "杯 = cốc (lượng từ): 一杯水"
      }
     }
    ]
   },
   {
    "id": "n07-8",
    "d": "cau",
    "lines": [
     "|中午 我 不 想 吃 米饭， 想 吃 面条儿。|zhōngwǔ wǒ bù xiǎng chī mǐfàn, xiǎng chī miàntiáor.|Buổi trưa tôi không muốn ăn cơm, muốn ăn mì."
    ],
    "qs": [
     {
      "id": "n07-8-c1",
      "q": "||Buổi trưa người nói muốn ăn gì?",
      "o": [
       "面条儿|miàntiáor",
       "米饭|mǐfàn",
       "饺子|jiǎozi"
      ],
      "e": 0,
      "x": {
       "y": "Câu nói: 想吃面条儿.",
       "n": [
        "不想吃米饭: không muốn ăn cơm.",
        "Câu nói không nhắc tới 饺子."
       ],
       "g": "不想 = không muốn"
      }
     }
    ]
   },
   {
    "id": "n07-9",
    "d": "hoi",
    "lines": [
     "A|你 去 买 什么？|nǐ qù mǎi shénme?|Bạn đi mua gì?",
     "B|我 去 买 水果 和 牛奶。|wǒ qù mǎi shuǐguǒ hé niúnǎi.|Tôi đi mua hoa quả và sữa."
    ],
    "qs": [
     {
      "id": "n07-9-c1",
      "q": "||Người trả lời đi mua gì?",
      "o": [
       "水果 和 牛奶|shuǐguǒ hé niúnǎi",
       "水果 和 面包|shuǐguǒ hé miànbāo",
       "鸡蛋 和 牛奶|jīdàn hé niúnǎi"
      ],
      "e": 1,
      "x": {
       "y": "Người trả lời nói 水果和牛奶.",
       "n": [
        "Không có 面包.",
        "Không có 鸡蛋."
       ],
       "g": "和 = và"
      }
     }
    ]
   },
   {
    "id": "n07-10",
    "d": "dap",
    "lines": [
     "A|你 喜欢 吃 什么 水果？|nǐ xǐhuan chī shénme shuǐguǒ?|Bạn thích ăn quả gì?"
    ],
    "qs": [
     {
      "id": "n07-10-c1",
      "q": "||Nên đáp lại thế nào?",
      "o": [
       "我 喜欢 吃 苹果。|wǒ xǐhuan chī píngguǒ.",
       "我 喜欢 喝 茶。|wǒ xǐhuan hē chá.",
       "我 想 吃 米饭。|wǒ xiǎng chī mǐfàn."
      ],
      "e": 0,
      "x": {
       "y": "Hỏi quả gì thì đáp tên quả: 苹果.",
       "n": [
        "茶 là đồ uống, không phải hoa quả.",
        "米饭 là cơm, không phải hoa quả."
       ],
       "g": "喜欢 + động từ: thích làm gì"
      }
     }
    ]
   }
  ]
 },
 "8": {
  "texts": [
   {
    "id": "n08-1",
    "d": "hoi",
    "lines": [
     "A|你 几 点 上课？|nǐ jǐ diǎn shàngkè?|Mấy giờ bạn vào học?",
     "B|八 点 上课， 十二 点 下课。|bā diǎn shàngkè, shí'èr diǎn xiàkè.|Tám giờ vào học, mười hai giờ tan học."
    ],
    "qs": [
     {
      "id": "n08-1-c1",
      "q": "||Mấy giờ người trả lời tan học?",
      "o": [
       "十二 点|shí'èr diǎn",
       "八 点|bā diǎn",
       "十 点|shí diǎn"
      ],
      "e": 1,
      "x": {
       "y": "Người trả lời nói 十二点下课.",
       "n": [
        "八点 là giờ vào học (上课).",
        "Hội thoại không nhắc tới 十点."
       ],
       "g": "上课 vào học · 下课 tan học"
      }
     }
    ]
   },
   {
    "id": "n08-2",
    "d": "dap",
    "lines": [
     "A|你 是 大学生 吗？|nǐ shì dàxuéshēng ma?|Bạn là sinh viên đại học à?"
    ],
    "qs": [
     {
      "id": "n08-2-c1",
      "q": "||Nên đáp lại thế nào?",
      "o": [
       "不 是， 我 是 中学生。|bú shì, wǒ shì zhōngxuéshēng.",
       "我 去 上课。|wǒ qù shàngkè.",
       "明天 考试。|míngtiān kǎoshì."
      ],
      "e": 0,
      "x": {
       "y": "Hỏi 是……吗？ thì đáp 是 / 不是.",
       "n": [
        "我去上课 nói việc đang đi làm.",
        "明天考试 nói lịch thi."
       ],
       "g": "小学生 · 中学生 · 大学生"
      }
     }
    ]
   },
   {
    "id": "n08-3",
    "d": "cau",
    "lines": [
     "|我们 班 有 二十 个 学生。|wǒmen bān yǒu èrshí ge xuésheng.|Lớp chúng tôi có hai mươi học sinh."
    ],
    "qs": [
     {
      "id": "n08-3-c1",
      "q": "他们 班 有 多少 学生？|tāmen bān yǒu duōshao xuésheng?|Lớp họ có bao nhiêu học sinh?",
      "o": [
       "二十 个|èrshí ge",
       "十二 个|shí'èr ge",
       "二十二 个|èrshí'èr ge"
      ],
      "e": 0,
      "x": {
       "y": "Câu nói: 二十个学生.",
       "n": [
        "十二 là 12.",
        "二十二 là 22."
       ],
       "g": "班 = lớp"
      }
     }
    ]
   },
   {
    "id": "n08-4",
    "d": "hoi",
    "lines": [
     "A|明天 考试 吗？|míngtiān kǎoshì ma?|Mai có thi không?",
     "B|不 考， 后天 考。|bù kǎo, hòutiān kǎo.|Không thi, ngày kia thi."
    ],
    "qs": [
     {
      "id": "n08-4-c1",
      "q": "||Khi nào thi?",
      "o": [
       "后天|hòutiān",
       "明天|míngtiān",
       "今天|jīntiān"
      ],
      "e": 1,
      "x": {
       "y": "Người trả lời nói 后天考.",
       "n": [
        "明天不考: mai không thi.",
        "Hội thoại không nhắc tới 今天."
       ],
       "g": "考 = thi · 考试 = kỳ thi, đi thi"
      }
     }
    ]
   },
   {
    "id": "n08-5",
    "d": "cau",
    "lines": [
     "|我 有 三 本 书 和 两 个 本子。|wǒ yǒu sān běn shū hé liǎng ge běnzi.|Tôi có ba quyển sách và hai quyển vở."
    ],
    "qs": [
     {
      "id": "n08-5-c1",
      "q": "||Người nói có mấy quyển sách?",
      "o": [
       "三 本|sān běn",
       "两 本|liǎng běn",
       "五 本|wǔ běn"
      ],
      "e": 0,
      "x": {
       "y": "Câu nói: 三本书.",
       "n": [
        "Số hai là số vở (两个本子).",
        "Câu nói không có số năm."
       ],
       "g": "本 = quyển (lượng từ): 一本书"
      }
     }
    ]
   },
   {
    "id": "n08-6",
    "d": "hoi",
    "lines": [
     "A|今天 学习 第 几 课？|jīntiān xuéxí dì jǐ kè?|Hôm nay học bài thứ mấy?",
     "B|第 八 课， 二十 页。|dì bā kè, èrshí yè.|Bài tám, trang hai mươi."
    ],
    "qs": [
     {
      "id": "n08-6-c1",
      "q": "||Hôm nay học bài mấy?",
      "o": [
       "第 八 课|dì bā kè",
       "第 二十 课|dì èrshí kè",
       "第 十 课|dì shí kè"
      ],
      "e": 1,
      "x": {
       "y": "Người trả lời nói 第八课.",
       "n": [
        "二十 là số trang (二十页).",
        "Hội thoại không nhắc tới 第十课."
       ],
       "g": "第 + số + 课: bài thứ … · 页 = trang"
      }
     }
    ]
   },
   {
    "id": "n08-7",
    "d": "dap",
    "lines": [
     "A|你 什么 时候 放学？|nǐ shénme shíhou fàngxué?|Khi nào bạn tan trường?"
    ],
    "qs": [
     {
      "id": "n08-7-c1",
      "q": "||Nên đáp lại thế nào?",
      "o": [
       "下午 四 点。|xiàwǔ sì diǎn.",
       "在 学校。|zài xuéxiào.",
       "第 四 课。|dì sì kè."
      ],
      "e": 0,
      "x": {
       "y": "Hỏi 什么时候 thì trả lời thời gian.",
       "n": [
        "在学校 nói nơi chốn.",
        "第四课 nói bài học."
       ],
       "g": "放学 = tan trường"
      }
     }
    ]
   },
   {
    "id": "n08-8",
    "d": "cau",
    "lines": [
     "|他 是 大学 老师， 教 大学生。|tā shì dàxué lǎoshī, jiāo dàxuéshēng.|Anh ấy là giảng viên đại học, dạy sinh viên."
    ],
    "qs": [
     {
      "id": "n08-8-c1",
      "q": "他 是 做 什么 的？|tā shì zuò shénme de?|Anh ấy làm nghề gì?",
      "o": [
       "大学 老师|dàxué lǎoshī",
       "大学生|dàxuéshēng",
       "中学 老师|zhōngxué lǎoshī"
      ],
      "e": 0,
      "x": {
       "y": "Câu nói: 他是大学老师.",
       "n": [
        "大学生 là người anh ấy dạy.",
        "Câu nói là 大学, không phải 中学."
       ],
       "g": "教 = dạy"
      }
     }
    ]
   },
   {
    "id": "n08-9",
    "d": "hoi",
    "lines": [
     "A|你 去 哪儿？|nǐ qù nǎr?|Bạn đi đâu?",
     "B|我 去 教学楼 上课。|wǒ qù jiàoxuélóu shàngkè.|Tôi đến tòa giảng đường để học."
    ],
    "qs": [
     {
      "id": "n08-9-c1",
      "q": "||Người trả lời đi đâu?",
      "o": [
       "教学楼|jiàoxuélóu",
       "公司|gōngsī",
       "老师 那儿|lǎoshī nàr"
      ],
      "e": 1,
      "x": {
       "y": "Người trả lời nói 去教学楼上课.",
       "n": [
        "Hội thoại không nhắc tới 公司.",
        "Hội thoại không nhắc tới 老师."
       ],
       "g": "教学楼 = tòa nhà giảng đường"
      }
     }
    ]
   },
   {
    "id": "n08-10",
    "d": "dap",
    "lines": [
     "A|今天 有 听写 吗？|jīntiān yǒu tīngxiě ma?|Hôm nay có nghe viết không?"
    ],
    "qs": [
     {
      "id": "n08-10-c1",
      "q": "||Nên đáp lại thế nào?",
      "o": [
       "有， 下午 有。|yǒu, xiàwǔ yǒu.",
       "我 有 两 本 书。|wǒ yǒu liǎng běn shū.",
       "我 是 学生。|wǒ shì xuésheng."
      ],
      "e": 0,
      "x": {
       "y": "Hỏi 有……吗？ thì đáp 有 / 没有.",
       "n": [
        "Câu này nói số sách, không trả lời có nghe viết không.",
        "我是学生 không trả lời câu hỏi."
       ],
       "g": "听写 = nghe viết (chính tả)"
      }
     }
    ]
   }
  ]
 },
 "9": {
  "texts": [
   {
    "id": "n09-1",
    "d": "hoi",
    "lines": [
     "A|你 会 说 汉语 吗？|nǐ huì shuō Hànyǔ ma?|Bạn biết nói tiếng Trung không?",
     "B|我 会 说， 不 会 写。|wǒ huì shuō, bú huì xiě.|Tôi biết nói, không biết viết."
    ],
    "qs": [
     {
      "id": "n09-1-c1",
      "q": "||Người trả lời không biết làm gì?",
      "o": [
       "写|xiě",
       "说|shuō",
       "读|dú"
      ],
      "e": 1,
      "x": {
       "y": "Người trả lời nói 不会写.",
       "n": [
        "会说: biết nói.",
        "Hội thoại không nhắc tới 读."
       ],
       "g": "会 + động từ: biết làm gì (do học mà biết)"
      }
     }
    ]
   },
   {
    "id": "n09-2",
    "d": "dap",
    "lines": [
     "A|这个 字 怎么 读？|zhège zì zěnme dú?|Chữ này đọc thế nào?"
    ],
    "qs": [
     {
      "id": "n09-2-c1",
      "q": "||Nên đáp lại thế nào?",
      "o": [
       "我 也 不 记得 了。|wǒ yě bú jìde le.",
       "我 会 说 汉语。|wǒ huì shuō Hànyǔ.",
       "他 是 我 同学。|tā shì wǒ tóngxué."
      ],
      "e": 0,
      "x": {
       "y": "Không nhớ cách đọc thì đáp 我也不记得了.",
       "n": [
        "Câu này không trả lời cách đọc chữ.",
        "Câu này nói về người khác."
       ],
       "g": "怎么 + động từ: làm thế nào"
      }
     }
    ]
   },
   {
    "id": "n09-3",
    "d": "cau",
    "lines": [
     "|我 忘记 了 老师 的 问题。|wǒ wàngjì le lǎoshī de wèntí.|Tôi quên mất câu hỏi của thầy."
    ],
    "qs": [
     {
      "id": "n09-3-c1",
      "q": "说话 人 忘记 了 什么？|shuōhuàrén wàngjì le shénme?|Người nói quên gì?",
      "o": [
       "老师 的 问题|lǎoshī de wèntí",
       "老师 的 书|lǎoshī de shū",
       "汉字|hànzì"
      ],
      "e": 0,
      "x": {
       "y": "Câu nói: 忘记了老师的问题.",
       "n": [
        "Câu nói không nhắc tới sách.",
        "Câu nói không nhắc tới 汉字."
       ],
       "g": "忘记 = quên · 问题 = câu hỏi, vấn đề"
      }
     }
    ]
   },
   {
    "id": "n09-4",
    "d": "hoi",
    "lines": [
     "A|你 明白 了 吗？|nǐ míngbai le ma?|Bạn hiểu chưa?",
     "B|明白 了， 谢谢 老师！|míngbai le, xièxie lǎoshī!|Hiểu rồi, cảm ơn thầy!"
    ],
    "qs": [
     {
      "id": "n09-4-c1",
      "q": "||Người trả lời thế nào?",
      "o": [
       "明白 了|míngbai le",
       "不 明白|bù míngbai",
       "忘记 了|wàngjì le"
      ],
      "e": 1,
      "x": {
       "y": "Người trả lời nói 明白了.",
       "n": [
        "Người trả lời đã hiểu.",
        "Hội thoại không nói quên."
       ],
       "g": "明白 = hiểu"
      }
     }
    ]
   },
   {
    "id": "n09-5",
    "d": "cau",
    "lines": [
     "|他 学习 很 认真。|tā xuéxí hěn rènzhēn.|Anh ấy học rất chăm chỉ."
    ],
    "qs": [
     {
      "id": "n09-5-c1",
      "q": "||Anh ấy học thế nào?",
      "o": [
       "很 认真|hěn rènzhēn",
       "不 认真|bú rènzhēn",
       "不 明白|bù míngbai"
      ],
      "e": 0,
      "x": {
       "y": "Câu nói: 学习很认真.",
       "n": [
        "Câu nói là 很认真, không có 不.",
        "Câu nói không nhắc tới 明白."
       ],
       "g": "认真 = chăm chỉ, nghiêm túc"
      }
     }
    ]
   },
   {
    "id": "n09-6",
    "d": "hoi",
    "lines": [
     "A|你 能 回答 这个 问题 吗？|nǐ néng huídá zhège wèntí ma?|Bạn trả lời được câu hỏi này không?",
     "B|我 试 一 试。|wǒ shì yi shì.|Để tôi thử xem."
    ],
    "qs": [
     {
      "id": "n09-6-c1",
      "q": "||Người trả lời nói gì?",
      "o": [
       "我 试 一 试|wǒ shì yi shì",
       "我 不 能 回答|wǒ bù néng huídá",
       "我 忘记 了|wǒ wàngjì le"
      ],
      "e": 1,
      "x": {
       "y": "Người trả lời nói 我试一试.",
       "n": [
        "Người trả lời không từ chối.",
        "Hội thoại không nói quên."
       ],
       "g": "Động từ + 一 + động từ: làm thử một chút"
      }
     }
    ]
   },
   {
    "id": "n09-7",
    "d": "dap",
    "lines": [
     "A|你 记住 了 吗？|nǐ jìzhù le ma?|Bạn nhớ chưa?"
    ],
    "qs": [
     {
      "id": "n09-7-c1",
      "q": "||Nên đáp lại thế nào?",
      "o": [
       "记住 了。|jìzhù le.",
       "不客气。|búkèqi.",
       "我 去 上课。|wǒ qù shàngkè."
      ],
      "e": 0,
      "x": {
       "y": "Hỏi 记住了吗 thì đáp 记住了 hoặc 没记住.",
       "n": [
        "不客气 đáp lời cảm ơn.",
        "Câu này không trả lời câu hỏi."
       ],
       "g": "记住 = nhớ được"
      }
     }
    ]
   },
   {
    "id": "n09-8",
    "d": "cau",
    "lines": [
     "|我 会 说 中文， 也 会 写 汉字。|wǒ huì shuō Zhōngwén, yě huì xiě hànzì.|Tôi biết nói tiếng Trung, cũng biết viết chữ Hán."
    ],
    "qs": [
     {
      "id": "n09-8-c1",
      "q": "说话 人 会 写 什么？|shuōhuàrén huì xiě shénme?|Người nói biết viết gì?",
      "o": [
       "汉字|hànzì",
       "课文|kèwén",
       "外语|wàiyǔ"
      ],
      "e": 0,
      "x": {
       "y": "Câu nói: 会写汉字.",
       "n": [
        "Câu nói không nhắc tới 课文.",
        "Câu nói không nhắc tới 外语."
       ],
       "g": "中文 = 汉语 tiếng Trung · 汉字 chữ Hán"
      }
     }
    ]
   },
   {
    "id": "n09-9",
    "d": "hoi",
    "lines": [
     "A|你 问 谁？|nǐ wèn shéi?|Bạn hỏi ai?",
     "B|我 问 王 老师。|wǒ wèn Wáng lǎoshī.|Tôi hỏi cô Vương."
    ],
    "qs": [
     {
      "id": "n09-9-c1",
      "q": "||Người trả lời hỏi ai?",
      "o": [
       "王 老师|Wáng lǎoshī",
       "同学|tóngxué",
       "朋友|péngyou"
      ],
      "e": 1,
      "x": {
       "y": "Người trả lời nói 问王老师.",
       "n": [
        "Hội thoại không nhắc tới 同学.",
        "Hội thoại không nhắc tới 朋友."
       ],
       "g": "问 = hỏi: 问 + người"
      }
     }
    ]
   },
   {
    "id": "n09-10",
    "d": "dap",
    "lines": [
     "A|你 记得 他 吗？|nǐ jìde tā ma?|Bạn còn nhớ anh ấy không?"
    ],
    "qs": [
     {
      "id": "n09-10-c1",
      "q": "||Nên đáp lại thế nào?",
      "o": [
       "记得， 他 是 我 同学。|jìde, tā shì wǒ tóngxué.",
       "我 能 回答。|wǒ néng huídá.",
       "他 会 说 汉语。|tā huì shuō Hànyǔ."
      ],
      "e": 0,
      "x": {
       "y": "Hỏi 记得……吗 thì đáp 记得 / 不记得.",
       "n": [
        "我能回答 không trả lời câu hỏi.",
        "Câu này không nói có nhớ không."
       ],
       "g": "记得 = còn nhớ"
      }
     }
    ]
   }
  ]
 },
 "10": {
  "texts": [
   {
    "id": "n10-1",
    "d": "hoi",
    "lines": [
     "A|你 住 在 哪儿？|nǐ zhù zài nǎr?|Bạn sống ở đâu?",
     "B|我 住 在 楼上。|wǒ zhù zài lóushàng.|Tôi sống ở tầng trên."
    ],
    "qs": [
     {
      "id": "n10-1-c1",
      "q": "||Người trả lời sống ở đâu?",
      "o": [
       "楼上|lóushàng",
       "楼下|lóuxià",
       "门口|ménkǒu"
      ],
      "e": 1,
      "x": {
       "y": "Người trả lời nói 住在楼上.",
       "n": [
        "楼下 là tầng dưới.",
        "Hội thoại không nhắc tới 门口."
       ],
       "g": "住在 + nơi chốn: sống ở …"
      }
     }
    ]
   },
   {
    "id": "n10-2",
    "d": "dap",
    "lines": [
     "A|我 的 手机 呢？|wǒ de shǒujī ne?|Điện thoại của tôi đâu?"
    ],
    "qs": [
     {
      "id": "n10-2-c1",
      "q": "||Nên đáp lại thế nào?",
      "o": [
       "在 那里。|zài nàli.",
       "我 打电话。|wǒ dǎ diànhuà.",
       "两 件。|liǎng jiàn."
      ],
      "e": 0,
      "x": {
       "y": "Hỏi đồ vật đâu thì trả lời nơi chốn: 在那里.",
       "n": [
        "我打电话 nói việc mình làm.",
        "两件 là số lượng quần áo."
       ],
       "g": "这里 / 那里 = 这儿 / 那儿"
      }
     }
    ]
   },
   {
    "id": "n10-3",
    "d": "cau",
    "lines": [
     "|我 家 有 三 个 房间。|wǒ jiā yǒu sān ge fángjiān.|Nhà tôi có ba phòng."
    ],
    "qs": [
     {
      "id": "n10-3-c1",
      "q": "说话 人 家 有 几 个 房间？|shuōhuàrén jiā yǒu jǐ ge fángjiān?|Nhà người nói có mấy phòng?",
      "o": [
       "三 个|sān ge",
       "两 个|liǎng ge",
       "四 个|sì ge"
      ],
      "e": 0,
      "x": {
       "y": "Câu nói: 三个房间.",
       "n": [
        "Câu nói không có số hai.",
        "Câu nói không có số bốn."
       ],
       "g": "房间 = phòng · 房子 = nhà, ngôi nhà"
      }
     }
    ]
   },
   {
    "id": "n10-4",
    "d": "hoi",
    "lines": [
     "A|你 在家 做 什么？|nǐ zài jiā zuò shénme?|Bạn ở nhà làm gì?",
     "B|我 在家 洗 衣服。|wǒ zài jiā xǐ yīfu.|Tôi ở nhà giặt quần áo."
    ],
    "qs": [
     {
      "id": "n10-4-c1",
      "q": "||Người trả lời làm gì ở nhà?",
      "o": [
       "洗 衣服|xǐ yīfu",
       "看 电视|kàn diànshì",
       "打电话|dǎ diànhuà"
      ],
      "e": 1,
      "x": {
       "y": "Người trả lời nói 在家洗衣服.",
       "n": [
        "Hội thoại không nhắc tới 电视.",
        "Hội thoại không nhắc tới 打电话."
       ],
       "g": "洗 = rửa, giặt: 洗衣服"
      }
     }
    ]
   },
   {
    "id": "n10-5",
    "d": "cau",
    "lines": [
     "|这 件 衣服 是 我 姐姐 的。|zhè jiàn yīfu shì wǒ jiějie de.|Chiếc áo này là của chị gái tôi."
    ],
    "qs": [
     {
      "id": "n10-5-c1",
      "q": "这 件 衣服 是 谁 的？|zhè jiàn yīfu shì shéi de?|Chiếc áo này là của ai?",
      "o": [
       "姐姐 的|jiějie de",
       "妹妹 的|mèimei de",
       "妈妈 的|māma de"
      ],
      "e": 0,
      "x": {
       "y": "Câu nói: 是我姐姐的.",
       "n": [
        "妹妹 là em gái.",
        "Câu nói không nhắc tới 妈妈."
       ],
       "g": "件 = chiếc (lượng từ cho quần áo)"
      }
     }
    ]
   },
   {
    "id": "n10-6",
    "d": "hoi",
    "lines": [
     "A|你 有 钱 吗？|nǐ yǒu qián ma?|Bạn có tiền không?",
     "B|没有， 我 的 钱包 在家。|méiyǒu, wǒ de qiánbāo zài jiā.|Không, ví của tôi để ở nhà."
    ],
    "qs": [
     {
      "id": "n10-6-c1",
      "q": "||Ví của người trả lời ở đâu?",
      "o": [
       "在家|zài jiā",
       "在 门口|zài ménkǒu",
       "在 楼下|zài lóuxià"
      ],
      "e": 1,
      "x": {
       "y": "Người trả lời nói 钱包在家.",
       "n": [
        "Hội thoại không nhắc tới 门口.",
        "Hội thoại không nhắc tới 楼下."
       ],
       "g": "钱 tiền · 钱包 ví"
      }
     }
    ]
   },
   {
    "id": "n10-7",
    "d": "dap",
    "lines": [
     "A|你 穿 哪 件 衣服？|nǐ chuān nǎ jiàn yīfu?|Bạn mặc chiếc áo nào?"
    ],
    "qs": [
     {
      "id": "n10-7-c1",
      "q": "||Nên đáp lại thế nào?",
      "o": [
       "这 件。|zhè jiàn.",
       "三 件。|sān jiàn.",
       "我 洗 衣服。|wǒ xǐ yīfu."
      ],
      "e": 0,
      "x": {
       "y": "Hỏi 哪件 (chiếc nào) thì đáp 这件 / 那件.",
       "n": [
        "三件 trả lời bao nhiêu chiếc.",
        "Câu này nói việc giặt áo."
       ],
       "g": "哪 + lượng từ: … nào"
      }
     }
    ]
   },
   {
    "id": "n10-8",
    "d": "cau",
    "lines": [
     "|我 的 电脑 在 房间， 手机 在 门口。|wǒ de diànnǎo zài fángjiān, shǒujī zài ménkǒu.|Máy tính của tôi ở trong phòng, điện thoại ở cửa."
    ],
    "qs": [
     {
      "id": "n10-8-c1",
      "q": "说话 人 的 手机 在 哪儿？|shuōhuàrén de shǒujī zài nǎr?|Điện thoại của người nói ở đâu?",
      "o": [
       "门口|ménkǒu",
       "房间|fángjiān",
       "洗手间|xǐshǒujiān"
      ],
      "e": 0,
      "x": {
       "y": "Câu nói: 手机在门口.",
       "n": [
        "房间 là chỗ để máy tính.",
        "Câu nói không nhắc tới 洗手间."
       ],
       "g": "电脑 máy tính · 手机 điện thoại"
      }
     }
    ]
   },
   {
    "id": "n10-9",
    "d": "hoi",
    "lines": [
     "A|洗手间 在 哪里？|xǐshǒujiān zài nǎli?|Nhà vệ sinh ở đâu?",
     "B|在 楼下。|zài lóuxià.|Ở tầng dưới."
    ],
    "qs": [
     {
      "id": "n10-9-c1",
      "q": "洗手间 在 哪儿？|xǐshǒujiān zài nǎr?|Nhà vệ sinh ở đâu?",
      "o": [
       "楼下|lóuxià",
       "楼上|lóushàng",
       "门口|ménkǒu"
      ],
      "e": 1,
      "x": {
       "y": "Người trả lời nói 在楼下.",
       "n": [
        "楼上 là tầng trên.",
        "Hội thoại không nhắc tới 门口."
       ],
       "g": "哪里 = 哪儿 ở đâu"
      }
     }
    ]
   },
   {
    "id": "n10-10",
    "d": "dap",
    "lines": [
     "A|喂， 你 在家 吗？|wèi, nǐ zài jiā ma?|A lô, bạn có ở nhà không?"
    ],
    "qs": [
     {
      "id": "n10-10-c1",
      "q": "||Nên đáp lại thế nào?",
      "o": [
       "不 在， 我 在 公司。|bú zài, wǒ zài gōngsī.",
       "我 打电话。|wǒ dǎ diànhuà.",
       "我 家 有 电视。|wǒ jiā yǒu diànshì."
      ],
      "e": 0,
      "x": {
       "y": "Hỏi 在家吗 thì đáp 在 / 不在 và nói mình ở đâu.",
       "n": [
        "Câu này không trả lời có ở nhà không.",
        "Câu này nói nhà có tivi."
       ],
       "g": "喂 = a lô (nghe điện thoại)"
      }
     }
    ]
   }
  ]
 },
 "11": {
  "texts": [
   {
    "id": "n11-1",
    "d": "hoi",
    "lines": [
     "A|我 的 书 呢？|wǒ de shū ne?|Sách của tôi đâu?",
     "B|在 桌子 上。|zài zhuōzi shang.|Ở trên bàn."
    ],
    "qs": [
     {
      "id": "n11-1-c1",
      "q": "书 在 哪儿？|shū zài nǎr?|Sách ở đâu?",
      "o": [
       "桌子 上|zhuōzi shang",
       "桌子 下|zhuōzi xià",
       "椅子 上|yǐzi shang"
      ],
      "e": 1,
      "x": {
       "y": "Người trả lời nói 在桌子上.",
       "n": [
        "下 là dưới, câu trả lời là 上.",
        "椅子 là ghế, câu trả lời là 桌子 (bàn)."
       ],
       "g": "Danh từ + 上 / 下 / 里: trên / dưới / trong"
      }
     }
    ]
   },
   {
    "id": "n11-2",
    "d": "cau",
    "lines": [
     "|洗手间 在 左边， 不 在 右边。|xǐshǒujiān zài zuǒbian, bú zài yòubian.|Nhà vệ sinh ở bên trái, không phải bên phải."
    ],
    "qs": [
     {
      "id": "n11-2-c1",
      "q": "洗手间 在 哪儿？|xǐshǒujiān zài nǎr?|Nhà vệ sinh ở đâu?",
      "o": [
       "左边|zuǒbian",
       "右边|yòubian",
       "前边|qiánbian"
      ],
      "e": 0,
      "x": {
       "y": "Câu nói: 在左边.",
       "n": [
        "不在右边: không ở bên phải.",
        "Câu nói không nhắc tới 前边."
       ],
       "g": "左边 bên trái · 右边 bên phải"
      }
     }
    ]
   },
   {
    "id": "n11-3",
    "d": "dap",
    "lines": [
     "A|你 在 哪儿？|nǐ zài nǎr?|Bạn đang ở đâu?"
    ],
    "qs": [
     {
      "id": "n11-3-c1",
      "q": "||Nên đáp lại thế nào?",
      "o": [
       "我 在 楼 外边。|wǒ zài lóu wàibian.",
       "我 是 学生。|wǒ shì xuésheng.",
       "三 点 半。|sān diǎn bàn."
      ],
      "e": 0,
      "x": {
       "y": "Hỏi 在哪儿 thì trả lời nơi chốn.",
       "n": [
        "我是学生 nói nghề.",
        "三点半 nói giờ."
       ],
       "g": "外边 bên ngoài · 里边 bên trong"
      }
     }
    ]
   },
   {
    "id": "n11-4",
    "d": "hoi",
    "lines": [
     "A|你 家 在 哪儿？|nǐ jiā zài nǎr?|Nhà bạn ở đâu?",
     "B|在 学校 后边。|zài xuéxiào hòubian.|Ở phía sau trường."
    ],
    "qs": [
     {
      "id": "n11-4-c1",
      "q": "||Nhà người trả lời ở đâu?",
      "o": [
       "学校 后边|xuéxiào hòubian",
       "学校 前边|xuéxiào qiánbian",
       "学校 里边|xuéxiào lǐbian"
      ],
      "e": 1,
      "x": {
       "y": "Người trả lời nói 在学校后边.",
       "n": [
        "前边 là phía trước.",
        "里边 là bên trong."
       ],
       "g": "前边 phía trước · 后边 phía sau"
      }
     }
    ]
   },
   {
    "id": "n11-5",
    "d": "cau",
    "lines": [
     "|我 的 左边 是 大明， 右边 是 小文。|wǒ de zuǒbian shì Dàmíng, yòubian shì Xiǎo Wén.|Bên trái tôi là Đại Minh, bên phải là Tiểu Văn."
    ],
    "qs": [
     {
      "id": "n11-5-c1",
      "q": "谁 在 说话 人 的 右边？|shéi zài shuōhuàrén de yòubian?|Ai ở bên phải người nói?",
      "o": [
       "小文|Xiǎo Wén",
       "大明|Dàmíng",
       "王 老师|Wáng lǎoshī"
      ],
      "e": 0,
      "x": {
       "y": "Câu nói: 右边是小文.",
       "n": [
        "大明 ở bên trái.",
        "Câu nói không nhắc tới 王老师."
       ],
       "g": "Nghe kỹ 左边 / 右边"
      }
     }
    ]
   },
   {
    "id": "n11-6",
    "d": "hoi",
    "lines": [
     "A|猫 在 哪儿？|māo zài nǎr?|Con mèo đâu?",
     "B|在 床 下边。|zài chuáng xiàbian.|Ở dưới gầm giường."
    ],
    "qs": [
     {
      "id": "n11-6-c1",
      "q": "猫 在 哪儿？|māo zài nǎr?|Con mèo ở đâu?",
      "o": [
       "床 下边|chuáng xiàbian",
       "床 上边|chuáng shàngbian",
       "门 外边|mén wàibian"
      ],
      "e": 1,
      "x": {
       "y": "Người trả lời nói 在床下边.",
       "n": [
        "上边 là phía trên.",
        "Hội thoại không nhắc tới 门."
       ],
       "g": "上边 phía trên · 下边 phía dưới"
      }
     }
    ]
   },
   {
    "id": "n11-7",
    "d": "dap",
    "lines": [
     "A|你 的 公司 在 哪儿？|nǐ de gōngsī zài nǎr?|Công ty của bạn ở đâu?"
    ],
    "qs": [
     {
      "id": "n11-7-c1",
      "q": "||Nên đáp lại thế nào?",
      "o": [
       "在 学校 东边。|zài xuéxiào dōngbian.",
       "八 点。|bā diǎn.",
       "两 个 人。|liǎng ge rén."
      ],
      "e": 0,
      "x": {
       "y": "Hỏi 在哪儿 thì trả lời nơi chốn.",
       "n": [
        "八点 nói giờ.",
        "两个人 nói số người."
       ],
       "g": "东边 phía đông · 西边 phía tây · 南边 phía nam · 北边 phía bắc"
      }
     }
    ]
   },
   {
    "id": "n11-8",
    "d": "cau",
    "lines": [
     "|中间 那个 人 是 我 哥哥。|zhōngjiān nàge rén shì wǒ gēge.|Người ở giữa là anh trai tôi."
    ],
    "qs": [
     {
      "id": "n11-8-c1",
      "q": "||Người ở giữa là ai?",
      "o": [
       "哥哥|gēge",
       "弟弟|dìdi",
       "爸爸|bàba"
      ],
      "e": 0,
      "x": {
       "y": "Câu nói: 中间那个人是我哥哥.",
       "n": [
        "Câu nói không nhắc tới 弟弟.",
        "Câu nói không nhắc tới 爸爸."
       ],
       "g": "中间 = ở giữa"
      }
     }
    ]
   },
   {
    "id": "n11-9",
    "d": "hoi",
    "lines": [
     "A|里边 有 人 吗？|lǐbian yǒu rén ma?|Bên trong có người không?",
     "B|没有， 他们 都 在 外边。|méiyǒu, tāmen dōu zài wàibian.|Không, họ đều ở bên ngoài."
    ],
    "qs": [
     {
      "id": "n11-9-c1",
      "q": "||Mọi người ở đâu?",
      "o": [
       "外边|wàibian",
       "里边|lǐbian",
       "楼上|lóushàng"
      ],
      "e": 1,
      "x": {
       "y": "Người trả lời nói 他们都在外边.",
       "n": [
        "里边没有人: bên trong không có ai.",
        "Hội thoại không nhắc tới 楼上."
       ],
       "g": "都 = đều"
      }
     }
    ]
   },
   {
    "id": "n11-10",
    "d": "hoi",
    "lines": [
     "A|你 的 书包 在 哪儿？|nǐ de shūbāo zài nǎr?|Cặp sách của bạn ở đâu?",
     "B|在 椅子 旁边。|zài yǐzi pángbiān.|Ở bên cạnh ghế."
    ],
    "qs": [
     {
      "id": "n11-10-c1",
      "q": "||Cặp sách ở đâu?",
      "o": [
       "椅子 旁边|yǐzi pángbiān",
       "椅子 上边|yǐzi shàngbian",
       "桌子 下边|zhuōzi xiàbian"
      ],
      "e": 1,
      "x": {
       "y": "Người trả lời nói 在椅子旁边.",
       "n": [
        "上边 là phía trên.",
        "Hội thoại nói 椅子, không phải 桌子."
       ],
       "g": "旁边 = bên cạnh"
      }
     }
    ]
   }
  ]
 },
 "12": {
  "texts": [
   {
    "id": "n12-1",
    "d": "hoi",
    "lines": [
     "A|你 什么 时候 回家？|nǐ shénme shíhou huíjiā?|Khi nào bạn về nhà?",
     "B|晚上 七 点 回家。|wǎnshang qī diǎn huíjiā.|Bảy giờ tối về nhà."
    ],
    "qs": [
     {
      "id": "n12-1-c1",
      "q": "||Người trả lời về nhà lúc mấy giờ?",
      "o": [
       "晚上 七 点|wǎnshang qī diǎn",
       "早上 七 点|zǎoshang qī diǎn",
       "晚上 十 点|wǎnshang shí diǎn"
      ],
      "e": 1,
      "x": {
       "y": "Người trả lời nói 晚上七点.",
       "n": [
        "早上 là buổi sáng.",
        "十 shí là mười, câu trả lời là 七 qī."
       ],
       "g": "回家 = về nhà"
      }
     }
    ]
   },
   {
    "id": "n12-2",
    "d": "dap",
    "lines": [
     "A|请进！|qǐngjìn!|Mời vào!"
    ],
    "qs": [
     {
      "id": "n12-2-c1",
      "q": "||Nên đáp lại thế nào?",
      "o": [
       "谢谢！|xièxie!",
       "再见！|zàijiàn!",
       "没关系。|méiguānxi."
      ],
      "e": 0,
      "x": {
       "y": "Được mời vào thì cảm ơn: 谢谢.",
       "n": [
        "再见 là chào khi đi.",
        "没关系 đáp lời xin lỗi."
       ],
       "g": "请进 mời vào · 请坐 mời ngồi"
      }
     }
    ]
   },
   {
    "id": "n12-3",
    "d": "cau",
    "lines": [
     "|我 从 家 走路 去 学校。|wǒ cóng jiā zǒulù qù xuéxiào.|Tôi đi bộ từ nhà đến trường."
    ],
    "qs": [
     {
      "id": "n12-3-c1",
      "q": "说话 人 怎么 去 学校？|shuōhuàrén zěnme qù xuéxiào?|Người nói đến trường bằng cách nào?",
      "o": [
       "走路|zǒulù",
       "跑 去|pǎo qù",
       "跟 妈妈 去|gēn māma qù"
      ],
      "e": 0,
      "x": {
       "y": "Câu nói: 走路去学校.",
       "n": [
        "Câu nói không nhắc tới 跑.",
        "Câu nói không nhắc tới 妈妈."
       ],
       "g": "从 A 去 B: từ A đến B"
      }
     }
    ]
   },
   {
    "id": "n12-4",
    "d": "hoi",
    "lines": [
     "A|你 跟 谁 去？|nǐ gēn shéi qù?|Bạn đi với ai?",
     "B|我 跟 我 姐姐 去。|wǒ gēn wǒ jiějie qù.|Tôi đi với chị gái."
    ],
    "qs": [
     {
      "id": "n12-4-c1",
      "q": "||Người trả lời đi với ai?",
      "o": [
       "姐姐|jiějie",
       "妹妹|mèimei",
       "哥哥|gēge"
      ],
      "e": 1,
      "x": {
       "y": "Người trả lời nói 跟我姐姐去.",
       "n": [
        "妹妹 là em gái.",
        "哥哥 là anh trai."
       ],
       "g": "跟 + người: cùng với ai"
      }
     }
    ]
   },
   {
    "id": "n12-5",
    "d": "cau",
    "lines": [
     "|他 回来 了， 现在 在 房间 里。|tā huílai le, xiànzài zài fángjiān lǐ.|Anh ấy về rồi, bây giờ đang ở trong phòng."
    ],
    "qs": [
     {
      "id": "n12-5-c1",
      "q": "他 现在 在 哪儿？|tā xiànzài zài nǎr?|Bây giờ anh ấy ở đâu?",
      "o": [
       "房间 里|fángjiān lǐ",
       "门口|ménkǒu",
       "外边|wàibian"
      ],
      "e": 0,
      "x": {
       "y": "Câu nói: 现在在房间里.",
       "n": [
        "Câu nói không nhắc tới 门口.",
        "Anh ấy đã về, không ở ngoài."
       ],
       "g": "回来 = trở về (về phía người nói)"
      }
     }
    ]
   },
   {
    "id": "n12-6",
    "d": "hoi",
    "lines": [
     "A|你 到 了 吗？|nǐ dào le ma?|Bạn tới chưa?",
     "B|到 了， 我 在 门口。|dào le, wǒ zài ménkǒu.|Tới rồi, tôi ở cửa."
    ],
    "qs": [
     {
      "id": "n12-6-c1",
      "q": "||Người trả lời đang ở đâu?",
      "o": [
       "门口|ménkǒu",
       "房间 里|fángjiān lǐ",
       "楼上|lóushàng"
      ],
      "e": 1,
      "x": {
       "y": "Người trả lời nói 我在门口.",
       "n": [
        "Hội thoại không nhắc tới 房间.",
        "Hội thoại không nhắc tới 楼上."
       ],
       "g": "到 = tới, đến nơi"
      }
     }
    ]
   },
   {
    "id": "n12-7",
    "d": "dap",
    "lines": [
     "A|你 从 哪儿 来？|nǐ cóng nǎr lái?|Bạn từ đâu đến?"
    ],
    "qs": [
     {
      "id": "n12-7-c1",
      "q": "||Nên đáp lại thế nào?",
      "o": [
       "我 从 家 来。|wǒ cóng jiā lái.",
       "我 走路 来。|wǒ zǒulù lái.",
       "我 明天 来。|wǒ míngtiān lái."
      ],
      "e": 0,
      "x": {
       "y": "Hỏi 从哪儿 thì trả lời nơi xuất phát.",
       "n": [
        "走路来 trả lời đến bằng cách nào.",
        "明天来 trả lời khi nào đến."
       ],
       "g": "从 = từ"
      }
     }
    ]
   },
   {
    "id": "n12-8",
    "d": "cau",
    "lines": [
     "|请 大家 站 起来。|qǐng dàjiā zhàn qǐlai.|Mời mọi người đứng lên."
    ],
    "qs": [
     {
      "id": "n12-8-c1",
      "q": "||Người nói muốn mọi người làm gì?",
      "o": [
       "站 起来|zhàn qǐlai",
       "坐下|zuòxia",
       "出去|chūqu"
      ],
      "e": 0,
      "x": {
       "y": "Câu nói: 站起来.",
       "n": [
        "坐下 là ngồi xuống, ngược lại.",
        "Câu nói không nhắc tới 出去."
       ],
       "g": "站起来 đứng lên · 坐下 ngồi xuống"
      }
     }
    ]
   },
   {
    "id": "n12-9",
    "d": "hoi",
    "lines": [
     "A|妈妈 呢？|māma ne?|Mẹ đâu?",
     "B|她 出去 了， 一会儿 回来。|tā chūqu le, yíhuìr huílai.|Mẹ ra ngoài rồi, lát nữa về."
    ],
    "qs": [
     {
      "id": "n12-9-c1",
      "q": "||Mẹ đâu rồi?",
      "o": [
       "出去 了|chūqu le",
       "在 楼上|zài lóushàng",
       "在 房间 里|zài fángjiān lǐ"
      ],
      "e": 1,
      "x": {
       "y": "Người trả lời nói 她出去了.",
       "n": [
        "Hội thoại không nhắc tới 楼上.",
        "Mẹ không ở trong phòng, mẹ ra ngoài."
       ],
       "g": "出去 ra ngoài · 回来 trở về"
      }
     }
    ]
   },
   {
    "id": "n12-10",
    "d": "dap",
    "lines": [
     "A|你 去 过 那儿 吗？|nǐ qù guo nàr ma?|Bạn đã từng đến đó chưa?"
    ],
    "qs": [
     {
      "id": "n12-10-c1",
      "q": "||Nên đáp lại thế nào?",
      "o": [
       "去 过 一 次。|qù guo yí cì.",
       "我 跑 去。|wǒ pǎo qù.",
       "我 在 这儿。|wǒ zài zhèr."
      ],
      "e": 0,
      "x": {
       "y": "Hỏi 去过……吗 thì đáp 去过 / 没去过.",
       "n": [
        "我跑去 trả lời đi bằng cách nào.",
        "我在这儿 trả lời đang ở đâu."
       ],
       "g": "Động từ + 过: đã từng"
      }
     }
    ]
   }
  ]
 },
 "13": {
  "texts": [
   {
    "id": "n13-1",
    "d": "hoi",
    "lines": [
     "A|你 怎么 去 机场？|nǐ zěnme qù jīchǎng?|Bạn đến sân bay bằng gì?",
     "B|我 打车 去。|wǒ dǎchē qù.|Tôi đi taxi."
    ],
    "qs": [
     {
      "id": "n13-1-c1",
      "q": "||Người trả lời đến sân bay bằng gì?",
      "o": [
       "打车|dǎchē",
       "开车|kāichē",
       "坐 火车|zuò huǒchē"
      ],
      "e": 1,
      "x": {
       "y": "Người trả lời nói 打车去.",
       "n": [
        "开车 là tự lái xe.",
        "Hội thoại không nhắc tới 火车."
       ],
       "g": "打车 = gọi taxi · 开车 = lái xe"
      }
     }
    ]
   },
   {
    "id": "n13-2",
    "d": "cau",
    "lines": [
     "|我 明天 坐 飞机 去 北京。|wǒ míngtiān zuò fēijī qù Běijīng.|Ngày mai tôi đi máy bay đến Bắc Kinh."
    ],
    "qs": [
     {
      "id": "n13-2-c1",
      "q": "说话 人 明天 去 哪儿？|shuōhuàrén míngtiān qù nǎr?|Ngày mai người nói đi đâu?",
      "o": [
       "北京|Běijīng",
       "国外|guówài",
       "车站|chēzhàn"
      ],
      "e": 0,
      "x": {
       "y": "Câu nói: 去北京.",
       "n": [
        "Câu nói không nhắc tới 国外.",
        "Câu nói không nhắc tới 车站."
       ],
       "g": "坐 + phương tiện: đi bằng …"
      }
     }
    ]
   },
   {
    "id": "n13-3",
    "d": "dap",
    "lines": [
     "A|车站 远 吗？|chēzhàn yuǎn ma?|Bến xe có xa không?"
    ],
    "qs": [
     {
      "id": "n13-3-c1",
      "q": "||Nên đáp lại thế nào?",
      "o": [
       "不 远， 走路 十 分钟。|bù yuǎn, zǒulù shí fēnzhōng.",
       "我 坐 火车。|wǒ zuò huǒchē.",
       "我 有 车票。|wǒ yǒu chēpiào."
      ],
      "e": 0,
      "x": {
       "y": "Hỏi 远吗 thì đáp xa / không xa.",
       "n": [
        "Câu này nói đi bằng gì.",
        "Câu này nói có vé."
       ],
       "g": "远 = xa"
      }
     }
    ]
   },
   {
    "id": "n13-4",
    "d": "hoi",
    "lines": [
     "A|你 买 机票 了 吗？|nǐ mǎi jīpiào le ma?|Bạn mua vé máy bay chưa?",
     "B|买 了， 是 后天 的。|mǎi le, shì hòutiān de.|Mua rồi, vé ngày kia."
    ],
    "qs": [
     {
      "id": "n13-4-c1",
      "q": "||Vé máy bay là ngày nào?",
      "o": [
       "后天 的|hòutiān de",
       "明天 的|míngtiān de",
       "今天 的|jīntiān de"
      ],
      "e": 1,
      "x": {
       "y": "Người trả lời nói 是后天的.",
       "n": [
        "Hội thoại không nhắc tới 明天.",
        "Hội thoại không nhắc tới 今天."
       ],
       "g": "机票 vé máy bay · 车票 vé xe"
      }
     }
    ]
   },
   {
    "id": "n13-5",
    "d": "cau",
    "lines": [
     "|我 哥哥 会 开车， 我 不 会。|wǒ gēge huì kāichē, wǒ bú huì.|Anh tôi biết lái xe, tôi thì không."
    ],
    "qs": [
     {
      "id": "n13-5-c1",
      "q": "谁 会 开车？|shéi huì kāichē?|Ai biết lái xe?",
      "o": [
       "哥哥|gēge",
       "爸爸|bàba",
       "弟弟|dìdi"
      ],
      "e": 0,
      "x": {
       "y": "Câu nói: 我哥哥会开车.",
       "n": [
        "Câu nói không nhắc tới 爸爸.",
        "Câu nói không nhắc tới 弟弟."
       ],
       "g": "会 = biết (làm gì)"
      }
     }
    ]
   },
   {
    "id": "n13-6",
    "d": "hoi",
    "lines": [
     "A|这儿 有 出租车 吗？|zhèr yǒu chūzūchē ma?|Ở đây có taxi không?",
     "B|有， 在 路口 那边。|yǒu, zài lùkǒu nàbian.|Có, ở phía ngã tư kia."
    ],
    "qs": [
     {
      "id": "n13-6-c1",
      "q": "||Taxi ở đâu?",
      "o": [
       "路口 那边|lùkǒu nàbian",
       "车站 里|chēzhàn lǐ",
       "马路 上|mǎlù shang"
      ],
      "e": 1,
      "x": {
       "y": "Người trả lời nói 在路口那边.",
       "n": [
        "Hội thoại không nhắc tới 车站.",
        "Hội thoại không nhắc tới 马路."
       ],
       "g": "路口 = ngã tư, đầu đường"
      }
     }
    ]
   },
   {
    "id": "n13-7",
    "d": "dap",
    "lines": [
     "A|你 是 哪 国 人？|nǐ shì nǎ guó rén?|Bạn là người nước nào?"
    ],
    "qs": [
     {
      "id": "n13-7-c1",
      "q": "||Nên đáp lại thế nào?",
      "o": [
       "我 是 越南 人。|wǒ shì Yuènán rén.",
       "我 在 北京。|wǒ zài Běijīng.",
       "我 坐 飞机。|wǒ zuò fēijī."
      ],
      "e": 0,
      "x": {
       "y": "Hỏi 哪国人 thì đáp tên nước + 人.",
       "n": [
        "我在北京 nói đang ở đâu.",
        "我坐飞机 nói đi bằng gì."
       ],
       "g": "国 = nước · 中国人 người Trung Quốc"
      }
     }
    ]
   },
   {
    "id": "n13-8",
    "d": "cau",
    "lines": [
     "|去 那个 地方 要 开车 两 个 小时。|qù nàge dìfang yào kāichē liǎng ge xiǎoshí.|Đến chỗ đó phải lái xe hai tiếng."
    ],
    "qs": [
     {
      "id": "n13-8-c1",
      "q": "||Lái xe đến đó mất bao lâu?",
      "o": [
       "两 个 小时|liǎng ge xiǎoshí",
       "两 分钟|liǎng fēnzhōng",
       "十二 个 小时|shí'èr ge xiǎoshí"
      ],
      "e": 0,
      "x": {
       "y": "Câu nói: 两个小时.",
       "n": [
        "分钟 là phút, câu nói là 小时 (giờ).",
        "十二 là mười hai."
       ],
       "g": "小时 = tiếng (giờ đồng hồ) · 分钟 = phút"
      }
     }
    ]
   },
   {
    "id": "n13-9",
    "d": "hoi",
    "lines": [
     "A|你 在 哪儿 下车？|nǐ zài nǎr xiàchē?|Bạn xuống xe ở đâu?",
     "B|我 在 机场 下车。|wǒ zài jīchǎng xiàchē.|Tôi xuống xe ở sân bay."
    ],
    "qs": [
     {
      "id": "n13-9-c1",
      "q": "||Người trả lời xuống xe ở đâu?",
      "o": [
       "机场|jīchǎng",
       "车站|chēzhàn",
       "路口|lùkǒu"
      ],
      "e": 1,
      "x": {
       "y": "Người trả lời nói 在机场下车.",
       "n": [
        "Hội thoại không nhắc tới 车站.",
        "Hội thoại không nhắc tới 路口."
       ],
       "g": "上车 lên xe · 下车 xuống xe"
      }
     }
    ]
   },
   {
    "id": "n13-10",
    "d": "hoi",
    "lines": [
     "A|你 有 地图 吗？|nǐ yǒu dìtú ma?|Bạn có bản đồ không?",
     "B|没有， 我 的 手机 上 有。|méiyǒu, wǒ de shǒujī shang yǒu.|Không, trên điện thoại tôi có."
    ],
    "qs": [
     {
      "id": "n13-10-c1",
      "q": "||Bản đồ ở đâu?",
      "o": [
       "手机 上|shǒujī shang",
       "车 上|chē shang",
       "书包 里|shūbāo lǐ"
      ],
      "e": 1,
      "x": {
       "y": "Người trả lời nói 手机上有.",
       "n": [
        "Hội thoại không nhắc tới 车.",
        "Hội thoại không nhắc tới 书包."
       ],
       "g": "地图 = bản đồ"
      }
     }
    ]
   }
  ]
 },
 "14": {
  "texts": [
   {
    "id": "n14-1",
    "d": "hoi",
    "lines": [
     "A|这个 多少 钱？|zhège duōshao qián?|Cái này bao nhiêu tiền?",
     "B|二十五 块。|èrshíwǔ kuài.|Hai mươi lăm đồng."
    ],
    "qs": [
     {
      "id": "n14-1-c1",
      "q": "这个 多少 钱？|zhège duōshao qián?|Cái này bao nhiêu tiền?",
      "o": [
       "二十五 块|èrshíwǔ kuài",
       "二十 块|èrshí kuài",
       "五十二 块|wǔshí'èr kuài"
      ],
      "e": 1,
      "x": {
       "y": "Người trả lời nói 二十五块.",
       "n": [
        "Còn 五 ở cuối: 25, không phải 20.",
        "五十二 là 52, đảo số."
       ],
       "g": "多少钱 = bao nhiêu tiền · 块 = đồng (khẩu ngữ của 元)"
      }
     }
    ]
   },
   {
    "id": "n14-2",
    "d": "dap",
    "lines": [
     "A|你 要 去 超市 吗？|nǐ yào qù chāoshì ma?|Bạn định đi siêu thị à?"
    ],
    "qs": [
     {
      "id": "n14-2-c1",
      "q": "||Nên đáp lại thế nào?",
      "o": [
       "是， 我 去 买 水果。|shì, wǒ qù mǎi shuǐguǒ.",
       "太 贵 了。|tài guì le.",
       "我 在 医院。|wǒ zài yīyuàn."
      ],
      "e": 0,
      "x": {
       "y": "Hỏi có đi siêu thị không; đáp 是 và nói mua gì.",
       "n": [
        "太贵了 nói giá đắt.",
        "我在医院 nói đang ở đâu."
       ],
       "g": "要 + động từ: định, sắp làm gì"
      }
     }
    ]
   },
   {
    "id": "n14-3",
    "d": "cau",
    "lines": [
     "|这 件 衣服 不 贵， 八十 块。|zhè jiàn yīfu bú guì, bāshí kuài.|Chiếc áo này không đắt, tám mươi đồng."
    ],
    "qs": [
     {
      "id": "n14-3-c1",
      "q": "这 件 衣服 多少 钱？|zhè jiàn yīfu duōshao qián?|Chiếc áo này bao nhiêu tiền?",
      "o": [
       "八十 块|bāshí kuài",
       "十八 块|shíbā kuài",
       "八 块|bā kuài"
      ],
      "e": 0,
      "x": {
       "y": "Câu nói: 八十块.",
       "n": [
        "十八 là 18.",
        "八块 là 8."
       ],
       "g": "贵 đắt · 便宜 rẻ"
      }
     }
    ]
   },
   {
    "id": "n14-4",
    "d": "hoi",
    "lines": [
     "A|你 在 找 什么？|nǐ zài zhǎo shénme?|Bạn đang tìm gì?",
     "B|我 在 找 我 的 包。|wǒ zài zhǎo wǒ de bāo.|Tôi đang tìm túi của tôi."
    ],
    "qs": [
     {
      "id": "n14-4-c1",
      "q": "||Người trả lời đang tìm gì?",
      "o": [
       "包|bāo",
       "书|shū",
       "手机|shǒujī"
      ],
      "e": 1,
      "x": {
       "y": "Người trả lời nói 找我的包.",
       "n": [
        "Hội thoại không nhắc tới 书.",
        "Hội thoại không nhắc tới 手机."
       ],
       "g": "找 = tìm · 在 + động từ = đang"
      }
     }
    ]
   },
   {
    "id": "n14-5",
    "d": "cau",
    "lines": [
     "|我 想 去 书店 买 两 本 书。|wǒ xiǎng qù shūdiàn mǎi liǎng běn shū.|Tôi muốn đến hiệu sách mua hai quyển sách."
    ],
    "qs": [
     {
      "id": "n14-5-c1",
      "q": "说话 人 想 去 哪儿？|shuōhuàrén xiǎng qù nǎr?|Người nói muốn đi đâu?",
      "o": [
       "书店|shūdiàn",
       "图书馆|túshūguǎn",
       "商店|shāngdiàn"
      ],
      "e": 0,
      "x": {
       "y": "Câu nói: 去书店.",
       "n": [
        "图书馆 là thư viện, nơi mượn sách.",
        "Câu nói là 书店, không phải 商店."
       ],
       "g": "书店 hiệu sách · 图书馆 thư viện · 商店 cửa hàng"
      }
     }
    ]
   },
   {
    "id": "n14-6",
    "d": "hoi",
    "lines": [
     "A|这些 花 是 谁 送 的？|zhèxiē huā shì shéi sòng de?|Những bông hoa này ai tặng?",
     "B|是 我 男朋友 送 的。|shì wǒ nán péngyou sòng de.|Là bạn trai tôi tặng."
    ],
    "qs": [
     {
      "id": "n14-6-c1",
      "q": "花 是 谁 送 的？|huā shì shéi sòng de?|Hoa là ai tặng?",
      "o": [
       "男朋友|nán péngyou",
       "爸爸|bàba",
       "同学|tóngxué"
      ],
      "e": 1,
      "x": {
       "y": "Người trả lời nói 我男朋友送的.",
       "n": [
        "Hội thoại không nhắc tới 爸爸.",
        "Hội thoại không nhắc tới 同学."
       ],
       "g": "是……的 nhấn mạnh ai / khi nào / ở đâu: 是谁送的？"
      }
     }
    ]
   },
   {
    "id": "n14-7",
    "d": "dap",
    "lines": [
     "A|这个 太 贵 了！|zhège tài guì le!|Cái này đắt quá!"
    ],
    "qs": [
     {
      "id": "n14-7-c1",
      "q": "||Nên đáp lại thế nào?",
      "o": [
       "那个 便宜， 三十 块。|nàge piányi, sānshí kuài.",
       "我 不 饿。|wǒ bú è.",
       "不客气。|búkèqi."
      ],
      "e": 0,
      "x": {
       "y": "Chê đắt thì người bán giới thiệu cái rẻ hơn.",
       "n": [
        "饿 là đói, không liên quan.",
        "不客气 đáp lời cảm ơn."
       ],
       "g": "太……了 = quá …"
      }
     }
    ]
   },
   {
    "id": "n14-8",
    "d": "cau",
    "lines": [
     "|医院 在 电影院 旁边。|yīyuàn zài diànyǐngyuàn pángbiān.|Bệnh viện ở bên cạnh rạp chiếu phim."
    ],
    "qs": [
     {
      "id": "n14-8-c1",
      "q": "医院 在 哪儿？|yīyuàn zài nǎr?|Bệnh viện ở đâu?",
      "o": [
       "电影院 旁边|diànyǐngyuàn pángbiān",
       "图书馆 旁边|túshūguǎn pángbiān",
       "饭店 旁边|fàndiàn pángbiān"
      ],
      "e": 0,
      "x": {
       "y": "Câu nói: 在电影院旁边.",
       "n": [
        "Câu nói không nhắc tới 图书馆.",
        "Câu nói không nhắc tới 饭店."
       ],
       "g": "电影院 rạp chiếu phim · 医院 bệnh viện"
      }
     }
    ]
   },
   {
    "id": "n14-9",
    "d": "hoi",
    "lines": [
     "A|你 给 我 拿 一 杯 水， 好 吗？|nǐ gěi wǒ ná yì bēi shuǐ, hǎo ma?|Bạn lấy cho tôi một cốc nước được không?",
     "B|好， 马上 来。|hǎo, mǎshàng lái.|Được, có ngay."
    ],
    "qs": [
     {
      "id": "n14-9-c1",
      "q": "||Người hỏi muốn gì?",
      "o": [
       "一 杯 水|yì bēi shuǐ",
       "一 杯 茶|yì bēi chá",
       "一 个 包|yí ge bāo"
      ],
      "e": 0,
      "x": {
       "y": "Người hỏi nói 拿一杯水.",
       "n": [
        "Hội thoại không nhắc tới 茶.",
        "Hội thoại không nhắc tới 包."
       ],
       "g": "给 + người + động từ: làm gì cho ai"
      }
     }
    ]
   },
   {
    "id": "n14-10",
    "d": "dap",
    "lines": [
     "A|你 找到 你 的 手机 了 吗？|nǐ zhǎodào nǐ de shǒujī le ma?|Bạn tìm thấy điện thoại chưa?"
    ],
    "qs": [
     {
      "id": "n14-10-c1",
      "q": "||Nên đáp lại thế nào?",
      "o": [
       "找到 了， 在 包 里。|zhǎodào le, zài bāo lǐ.",
       "我 在 超市。|wǒ zài chāoshì.",
       "很 便宜。|hěn piányi."
      ],
      "e": 0,
      "x": {
       "y": "Hỏi 找到了吗 thì đáp 找到了 / 没找到.",
       "n": [
        "Câu này nói đang ở đâu.",
        "Câu này nói giá."
       ],
       "g": "找 tìm · 找到 tìm thấy"
      }
     }
    ]
   }
  ]
 },
 "15": {
  "texts": [
   {
    "id": "n15-1",
    "d": "hoi",
    "lines": [
     "A|你 的 爱好 是 什么？|nǐ de àihào shì shénme?|Sở thích của bạn là gì?",
     "B|我 喜欢 唱歌。|wǒ xǐhuan chànggē.|Tôi thích hát."
    ],
    "qs": [
     {
      "id": "n15-1-c1",
      "q": "||Người trả lời thích gì?",
      "o": [
       "唱歌|chànggē",
       "打球|dǎqiú",
       "上网|shàngwǎng"
      ],
      "e": 1,
      "x": {
       "y": "Người trả lời nói 喜欢唱歌.",
       "n": [
        "Hội thoại không nhắc tới 打球.",
        "Hội thoại không nhắc tới 上网."
       ],
       "g": "爱好 = sở thích"
      }
     }
    ]
   },
   {
    "id": "n15-2",
    "d": "dap",
    "lines": [
     "A|这个 电影 好看 吗？|zhège diànyǐng hǎokàn ma?|Phim này hay không?"
    ],
    "qs": [
     {
      "id": "n15-2-c1",
      "q": "||Nên đáp lại thế nào?",
      "o": [
       "很 好看。|hěn hǎokàn.",
       "很 好吃。|hěn hǎochī.",
       "很 好听。|hěn hǎotīng."
      ],
      "e": 0,
      "x": {
       "y": "Phim thì dùng 好看 (xem hay).",
       "n": [
        "好吃 dùng cho đồ ăn.",
        "好听 dùng cho bài hát, âm thanh."
       ],
       "g": "好看 xem hay / đẹp · 好听 nghe hay · 好吃 ngon"
      }
     }
    ]
   },
   {
    "id": "n15-3",
    "d": "cau",
    "lines": [
     "|明天 放假， 我 想 在家 休息。|míngtiān fàngjià, wǒ xiǎng zài jiā xiūxi.|Mai được nghỉ, tôi muốn ở nhà nghỉ ngơi."
    ],
    "qs": [
     {
      "id": "n15-3-c1",
      "q": "说话 人 明天 想 做 什么？|shuōhuàrén míngtiān xiǎng zuò shénme?|Mai người nói muốn làm gì?",
      "o": [
       "在家 休息|zài jiā xiūxi",
       "去 打球|qù dǎqiú",
       "看 电影|kàn diànyǐng"
      ],
      "e": 0,
      "x": {
       "y": "Câu nói: 想在家休息.",
       "n": [
        "Câu nói không nhắc tới 打球.",
        "Câu nói không nhắc tới 电影."
       ],
       "g": "放假 được nghỉ · 休息 nghỉ ngơi"
      }
     }
    ]
   },
   {
    "id": "n15-4",
    "d": "hoi",
    "lines": [
     "A|下午 去 打球 吗？|xiàwǔ qù dǎqiú ma?|Chiều đi đánh bóng không?",
     "B|不 去， 我 想 睡觉。|bú qù, wǒ xiǎng shuìjiào.|Không đi, tôi muốn ngủ."
    ],
    "qs": [
     {
      "id": "n15-4-c1",
      "q": "||Người trả lời muốn làm gì?",
      "o": [
       "睡觉|shuìjiào",
       "打球|dǎqiú",
       "上网|shàngwǎng"
      ],
      "e": 1,
      "x": {
       "y": "Người trả lời nói 想睡觉.",
       "n": [
        "Người trả lời nói 不去 đánh bóng.",
        "Hội thoại không nhắc tới 上网."
       ],
       "g": "睡觉 = ngủ"
      }
     }
    ]
   },
   {
    "id": "n15-5",
    "d": "cau",
    "lines": [
     "|我 妹妹 爱 上网， 不 爱 看 书。|wǒ mèimei ài shàngwǎng, bú ài kàn shū.|Em gái tôi thích lên mạng, không thích đọc sách."
    ],
    "qs": [
     {
      "id": "n15-5-c1",
      "q": "妹妹 爱 做 什么？|mèimei ài zuò shénme?|Em gái thích làm gì?",
      "o": [
       "上网|shàngwǎng",
       "看 书|kàn shū",
       "唱歌|chànggē"
      ],
      "e": 0,
      "x": {
       "y": "Câu nói: 爱上网.",
       "n": [
        "不爱看书: không thích đọc sách.",
        "Câu nói không nhắc tới 唱歌."
       ],
       "g": "爱 + động từ = rất thích làm gì"
      }
     }
    ]
   },
   {
    "id": "n15-6",
    "d": "hoi",
    "lines": [
     "A|这个 歌 好听 吗？|zhège gē hǎotīng ma?|Bài hát này hay không?",
     "B|好听， 我 也 会 唱。|hǎotīng, wǒ yě huì chàng.|Hay, tôi cũng biết hát."
    ],
    "qs": [
     {
      "id": "n15-6-c1",
      "q": "||Người trả lời nói gì?",
      "o": [
       "我 也 会 唱|wǒ yě huì chàng",
       "不 好听|bù hǎotīng",
       "我 不 会 唱|wǒ bú huì chàng"
      ],
      "e": 1,
      "x": {
       "y": "Người trả lời nói 我也会唱.",
       "n": [
        "Người trả lời nói 好听.",
        "Người trả lời nói 会唱."
       ],
       "g": "唱 hát · 歌 bài hát · 唱歌 hát"
      }
     }
    ]
   },
   {
    "id": "n15-7",
    "d": "dap",
    "lines": [
     "A|你 在 笑 什么？|nǐ zài xiào shénme?|Bạn đang cười gì thế?"
    ],
    "qs": [
     {
      "id": "n15-7-c1",
      "q": "||Nên đáp lại thế nào?",
      "o": [
       "他 在 开玩笑。|tā zài kāi wánxiào.",
       "我 想 睡觉。|wǒ xiǎng shuìjiào.",
       "我 去 打球。|wǒ qù dǎqiú."
      ],
      "e": 0,
      "x": {
       "y": "Hỏi cười gì thì nói lý do: 他在开玩笑.",
       "n": [
        "Câu này không giải thích vì sao cười.",
        "Câu này không giải thích vì sao cười."
       ],
       "g": "笑 cười · 开玩笑 nói đùa"
      }
     }
    ]
   },
   {
    "id": "n15-8",
    "d": "cau",
    "lines": [
     "|那儿 很 好玩儿， 我们 明天 去 吧。|nàr hěn hǎowánr, wǒmen míngtiān qù ba.|Chỗ đó vui lắm, mai chúng ta đi nhé."
    ],
    "qs": [
     {
      "id": "n15-8-c1",
      "q": "他们 什么 时候 去？|tāmen shénme shíhou qù?|Khi nào họ đi?",
      "o": [
       "明天|míngtiān",
       "今天|jīntiān",
       "后天|hòutiān"
      ],
      "e": 0,
      "x": {
       "y": "Câu nói: 我们明天去吧.",
       "n": [
        "Câu nói không nhắc tới 今天.",
        "Câu nói không nhắc tới 后天."
       ],
       "g": "好玩儿 = vui, thú vị (chơi vui)"
      }
     }
    ]
   },
   {
    "id": "n15-9",
    "d": "hoi",
    "lines": [
     "A|晚上 你 做 什么？|wǎnshang nǐ zuò shénme?|Tối bạn làm gì?",
     "B|我 在 网上 看 电影。|wǒ zài wǎngshang kàn diànyǐng.|Tôi xem phim trên mạng."
    ],
    "qs": [
     {
      "id": "n15-9-c1",
      "q": "||Buổi tối người trả lời làm gì?",
      "o": [
       "看 电影|kàn diànyǐng",
       "唱歌|chànggē",
       "打球|dǎqiú"
      ],
      "e": 1,
      "x": {
       "y": "Người trả lời nói 在网上看电影.",
       "n": [
        "Hội thoại không nhắc tới 唱歌.",
        "Hội thoại không nhắc tới 打球."
       ],
       "g": "网上 trên mạng · 上网 lên mạng"
      }
     }
    ]
   },
   {
    "id": "n15-10",
    "d": "dap",
    "lines": [
     "A|你 什么 时候 放假？|nǐ shénme shíhou fàngjià?|Khi nào bạn được nghỉ?"
    ],
    "qs": [
     {
      "id": "n15-10-c1",
      "q": "||Nên đáp lại thế nào?",
      "o": [
       "下 个 月。|xià ge yuè.",
       "在 电影院。|zài diànyǐngyuàn.",
       "我 爱 唱歌。|wǒ ài chànggē."
      ],
      "e": 0,
      "x": {
       "y": "Hỏi 什么时候 thì trả lời thời gian.",
       "n": [
        "在电影院 nói nơi chốn.",
        "我爱唱歌 nói sở thích."
       ],
       "g": "下个月 tháng sau"
      }
     }
    ]
   }
  ]
 },
 "16": {
  "texts": [
   {
    "id": "n16-1",
    "d": "hoi",
    "lines": [
     "A|你 几 点 起床？|nǐ jǐ diǎn qǐchuáng?|Mấy giờ bạn dậy?",
     "B|六 点 半 起床。|liù diǎn bàn qǐchuáng.|Sáu giờ rưỡi dậy."
    ],
    "qs": [
     {
      "id": "n16-1-c1",
      "q": "||Người trả lời dậy lúc mấy giờ?",
      "o": [
       "六 点 半|liù diǎn bàn",
       "七 点 半|qī diǎn bàn",
       "六 点|liù diǎn"
      ],
      "e": 1,
      "x": {
       "y": "Người trả lời nói 六点半.",
       "n": [
        "七 qī là bảy.",
        "Có 半, không phải sáu giờ đúng."
       ],
       "g": "起床 = dậy (ra khỏi giường)"
      }
     }
    ]
   },
   {
    "id": "n16-2",
    "d": "cau",
    "lines": [
     "|我 今天 下午 要 开会， 不 能 去。|wǒ jīntiān xiàwǔ yào kāihuì, bù néng qù.|Chiều nay tôi phải họp, không đi được."
    ],
    "qs": [
     {
      "id": "n16-2-c1",
      "q": "说话 人 今天 下午 做 什么？|shuōhuàrén jīntiān xiàwǔ zuò shénme?|Chiều nay người nói làm gì?",
      "o": [
       "开会|kāihuì",
       "请假|qǐngjià",
       "休息|xiūxi"
      ],
      "e": 0,
      "x": {
       "y": "Câu nói: 下午要开会.",
       "n": [
        "Câu nói không nhắc tới 请假.",
        "Câu nói không nhắc tới 休息."
       ],
       "g": "开会 = họp · 不能 = không thể"
      }
     }
    ]
   },
   {
    "id": "n16-3",
    "d": "dap",
    "lines": [
     "A|你 在 干 什么？|nǐ zài gàn shénme?|Bạn đang làm gì?"
    ],
    "qs": [
     {
      "id": "n16-3-c1",
      "q": "||Nên đáp lại thế nào?",
      "o": [
       "我 在 准备 考试。|wǒ zài zhǔnbèi kǎoshì.",
       "我 在家。|wǒ zài jiā.",
       "八 点 下班。|bā diǎn xiàbān."
      ],
      "e": 0,
      "x": {
       "y": "Hỏi 在干什么 thì trả lời việc đang làm.",
       "n": [
        "我在家 trả lời đang ở đâu.",
        "八点下班 trả lời mấy giờ tan làm."
       ],
       "g": "干什么 = làm gì (khẩu ngữ)"
      }
     }
    ]
   },
   {
    "id": "n16-4",
    "d": "hoi",
    "lines": [
     "A|你 能 帮 我 吗？|nǐ néng bāng wǒ ma?|Bạn giúp tôi được không?",
     "B|对不起， 我 在 等 人。|duìbuqǐ, wǒ zài děng rén.|Xin lỗi, tôi đang đợi người."
    ],
    "qs": [
     {
      "id": "n16-4-c1",
      "q": "||Người trả lời đang làm gì?",
      "o": [
       "等 人|děng rén",
       "开会|kāihuì",
       "工作|gōngzuò"
      ],
      "e": 1,
      "x": {
       "y": "Người trả lời nói 我在等人.",
       "n": [
        "Hội thoại không nhắc tới 开会.",
        "Hội thoại không nhắc tới 工作."
       ],
       "g": "帮 giúp · 等 đợi"
      }
     }
    ]
   },
   {
    "id": "n16-5",
    "d": "cau",
    "lines": [
     "|爸爸 晚上 七 点 下班。|bàba wǎnshang qī diǎn xiàbān.|Bố bảy giờ tối tan làm."
    ],
    "qs": [
     {
      "id": "n16-5-c1",
      "q": "爸爸 几 点 下班？|bàba jǐ diǎn xiàbān?|Bố mấy giờ tan làm?",
      "o": [
       "晚上 七 点|wǎnshang qī diǎn",
       "早上 七 点|zǎoshang qī diǎn",
       "晚上 十 点|wǎnshang shí diǎn"
      ],
      "e": 0,
      "x": {
       "y": "Câu nói: 晚上七点下班.",
       "n": [
        "Tan làm buổi tối, không phải 早上.",
        "十 shí là mười."
       ],
       "g": "上班 đi làm · 下班 tan làm"
      }
     }
    ]
   },
   {
    "id": "n16-6",
    "d": "hoi",
    "lines": [
     "A|门 开 着 吗？|mén kāi zhe ma?|Cửa có đang mở không?",
     "B|开 着， 我 去 关上。|kāi zhe, wǒ qù guānshang.|Đang mở, tôi đi đóng lại."
    ],
    "qs": [
     {
      "id": "n16-6-c1",
      "q": "||Người trả lời sẽ làm gì?",
      "o": [
       "关上 门|guānshang mén",
       "打开 门|dǎkāi mén",
       "出去|chūqu"
      ],
      "e": 1,
      "x": {
       "y": "Người trả lời nói 我去关上.",
       "n": [
        "Cửa đang mở rồi, không cần mở.",
        "Hội thoại không nhắc tới 出去."
       ],
       "g": "Động từ + 着: trạng thái đang tiếp diễn · 开 mở · 关 đóng"
      }
     }
    ]
   },
   {
    "id": "n16-7",
    "d": "dap",
    "lines": [
     "A|你 明天 上班 吗？|nǐ míngtiān shàngbān ma?|Mai bạn có đi làm không?"
    ],
    "qs": [
     {
      "id": "n16-7-c1",
      "q": "||Nên đáp lại thế nào?",
      "o": [
       "不 上班， 我 请假 了。|bú shàngbān, wǒ qǐngjià le.",
       "我 在 工作。|wǒ zài gōngzuò.",
       "很 好。|hěn hǎo."
      ],
      "e": 0,
      "x": {
       "y": "Hỏi có đi làm không; đáp không, đã xin nghỉ.",
       "n": [
        "我在工作 nói việc đang làm bây giờ.",
        "很好 không trả lời câu hỏi."
       ],
       "g": "请假 = xin nghỉ"
      }
     }
    ]
   },
   {
    "id": "n16-8",
    "d": "cau",
    "lines": [
     "|东西 放 在 桌子 上 吧。|dōngxi fàng zài zhuōzi shang ba.|Để đồ lên bàn đi."
    ],
    "qs": [
     {
      "id": "n16-8-c1",
      "q": "||Người nói bảo để đồ ở đâu?",
      "o": [
       "桌子 上|zhuōzi shang",
       "床 上|chuáng shang",
       "门口|ménkǒu"
      ],
      "e": 0,
      "x": {
       "y": "Câu nói: 放在桌子上.",
       "n": [
        "Câu nói không nhắc tới 床.",
        "Câu nói không nhắc tới 门口."
       ],
       "g": "放在 + nơi chốn: để ở …"
      }
     }
    ]
   },
   {
    "id": "n16-9",
    "d": "hoi",
    "lines": [
     "A|你 找 我 有 事 吗？|nǐ zhǎo wǒ yǒu shì ma?|Bạn tìm tôi có việc gì không?",
     "B|有， 你 能 帮忙 吗？|yǒu, nǐ néng bāngmáng ma?|Có, bạn giúp được không?"
    ],
    "qs": [
     {
      "id": "n16-9-c1",
      "q": "||Người trả lời muốn gì?",
      "o": [
       "请 他 帮忙|qǐng tā bāngmáng",
       "请假|qǐngjià",
       "开会|kāihuì"
      ],
      "e": 1,
      "x": {
       "y": "Người trả lời nói 你能帮忙吗.",
       "n": [
        "Hội thoại không nhắc tới 请假.",
        "Hội thoại không nhắc tới 开会."
       ],
       "g": "有事 = có việc · 帮忙 = giúp đỡ"
      }
     }
    ]
   },
   {
    "id": "n16-10",
    "d": "dap",
    "lines": [
     "A|你 准备 好 了 吗？|nǐ zhǔnbèi hǎo le ma?|Bạn chuẩn bị xong chưa?"
    ],
    "qs": [
     {
      "id": "n16-10-c1",
      "q": "||Nên đáp lại thế nào?",
      "o": [
       "好 了， 我们 走 吧。|hǎo le, wǒmen zǒu ba.",
       "我 不 工作。|wǒ bù gōngzuò.",
       "我 去 开会。|wǒ qù kāihuì."
      ],
      "e": 0,
      "x": {
       "y": "Hỏi chuẩn bị xong chưa; đáp 好了.",
       "n": [
        "Câu này không trả lời câu hỏi.",
        "Câu này không trả lời câu hỏi."
       ],
       "g": "Động từ + 好: làm xong"
      }
     }
    ]
   }
  ]
 },
 "17": {
  "texts": [
   {
    "id": "n17-1",
    "d": "hoi",
    "lines": [
     "A|你 认识 他 吗？|nǐ rènshi tā ma?|Bạn có quen anh ấy không?",
     "B|认识， 他 是 我 同学。|rènshi, tā shì wǒ tóngxué.|Quen, anh ấy là bạn học của tôi."
    ],
    "qs": [
     {
      "id": "n17-1-c1",
      "q": "||Anh ấy là gì của người trả lời?",
      "o": [
       "同学|tóngxué",
       "老师|lǎoshī",
       "哥哥|gēge"
      ],
      "e": 1,
      "x": {
       "y": "Người trả lời nói 他是我同学.",
       "n": [
        "Hội thoại không nhắc tới 老师.",
        "Hội thoại không nhắc tới 哥哥."
       ],
       "g": "认识 = quen biết"
      }
     }
    ]
   },
   {
    "id": "n17-2",
    "d": "dap",
    "lines": [
     "A|你 叫 什么 名字？|nǐ jiào shénme míngzi?|Bạn tên là gì?"
    ],
    "qs": [
     {
      "id": "n17-2-c1",
      "q": "||Nên đáp lại thế nào?",
      "o": [
       "我 叫 小文。|wǒ jiào Xiǎo Wén.",
       "我 二十 岁。|wǒ èrshí suì.",
       "我 是 越南 人。|wǒ shì Yuènán rén."
      ],
      "e": 0,
      "x": {
       "y": "Hỏi tên thì đáp 我叫…….",
       "n": [
        "我二十岁 nói tuổi.",
        "我是越南人 nói quốc tịch."
       ],
       "g": "叫 = tên là · 名字 = tên"
      }
     }
    ]
   },
   {
    "id": "n17-3",
    "d": "cau",
    "lines": [
     "|我 告诉 你， 明天 不 上课。|wǒ gàosu nǐ, míngtiān bú shàngkè.|Tôi nói cho bạn biết, mai không học."
    ],
    "qs": [
     {
      "id": "n17-3-c1",
      "q": "||Người nói báo tin gì?",
      "o": [
       "明天 不 上课|míngtiān bú shàngkè",
       "明天 考试|míngtiān kǎoshì",
       "今天 不 上课|jīntiān bú shàngkè"
      ],
      "e": 0,
      "x": {
       "y": "Câu nói: 明天不上课.",
       "n": [
        "Câu nói không nhắc tới 考试.",
        "Câu nói là 明天, không phải 今天."
       ],
       "g": "告诉 = nói cho biết"
      }
     }
    ]
   },
   {
    "id": "n17-4",
    "d": "hoi",
    "lines": [
     "A|你 听见 了 吗？|nǐ tīngjiàn le ma?|Bạn có nghe thấy không?",
     "B|没有， 你 说 什么？|méiyǒu, nǐ shuō shénme?|Không, bạn nói gì?"
    ],
    "qs": [
     {
      "id": "n17-4-c1",
      "q": "||Người trả lời có nghe thấy không?",
      "o": [
       "没有 听见|méiyǒu tīngjiàn",
       "听见 了|tīngjiàn le",
       "看见 了|kànjiàn le"
      ],
      "e": 1,
      "x": {
       "y": "Người trả lời nói 没有 và hỏi lại 你说什么.",
       "n": [
        "Người trả lời không nghe thấy.",
        "看见 là nhìn thấy, không phải nghe thấy."
       ],
       "g": "听见 nghe thấy · 看见 nhìn thấy"
      }
     }
    ]
   },
   {
    "id": "n17-5",
    "d": "cau",
    "lines": [
     "|我 觉得 这个 电影 很 好看。|wǒ juéde zhège diànyǐng hěn hǎokàn.|Tôi thấy bộ phim này rất hay."
    ],
    "qs": [
     {
      "id": "n17-5-c1",
      "q": "||Người nói thấy bộ phim thế nào?",
      "o": [
       "很 好看|hěn hǎokàn",
       "不 好看|bù hǎokàn",
       "很 好听|hěn hǎotīng"
      ],
      "e": 0,
      "x": {
       "y": "Câu nói: 很好看.",
       "n": [
        "Câu nói là 很好看, không có 不.",
        "好听 dùng cho âm thanh, câu nói là 好看."
       ],
       "g": "觉得 = cảm thấy, cho rằng"
      }
     }
    ]
   },
   {
    "id": "n17-6",
    "d": "hoi",
    "lines": [
     "A|你 知道 他 去 哪儿 了 吗？|nǐ zhīdào tā qù nǎr le ma?|Bạn có biết anh ấy đi đâu không?",
     "B|他 去 医院 看病 了。|tā qù yīyuàn kànbìng le.|Anh ấy đi bệnh viện khám bệnh rồi."
    ],
    "qs": [
     {
      "id": "n17-6-c1",
      "q": "他 去 哪儿 了？|tā qù nǎr le?|Anh ấy đi đâu rồi?",
      "o": [
       "医院|yīyuàn",
       "学校|xuéxiào",
       "公司|gōngsī"
      ],
      "e": 1,
      "x": {
       "y": "Người trả lời nói 去医院看病了.",
       "n": [
        "Hội thoại không nhắc tới 学校.",
        "Hội thoại không nhắc tới 公司."
       ],
       "g": "看病 = đi khám bệnh"
      }
     }
    ]
   },
   {
    "id": "n17-7",
    "d": "dap",
    "lines": [
     "A|我们 在 哪儿 见面？|wǒmen zài nǎr jiànmiàn?|Chúng ta gặp nhau ở đâu?"
    ],
    "qs": [
     {
      "id": "n17-7-c1",
      "q": "||Nên đáp lại thế nào?",
      "o": [
       "在 学校 门口。|zài xuéxiào ménkǒu.",
       "下午 三 点。|xiàwǔ sān diǎn.",
       "我 认识 他。|wǒ rènshi tā."
      ],
      "e": 0,
      "x": {
       "y": "Hỏi 在哪儿 thì trả lời nơi chốn.",
       "n": [
        "下午三点 trả lời mấy giờ.",
        "我认识他 không trả lời câu hỏi."
       ],
       "g": "见面 = gặp mặt"
      }
     }
    ]
   },
   {
    "id": "n17-8",
    "d": "cau",
    "lines": [
     "|我 看见 小文 在 图书馆。|wǒ kànjiàn Xiǎo Wén zài túshūguǎn.|Tôi thấy Tiểu Văn ở thư viện."
    ],
    "qs": [
     {
      "id": "n17-8-c1",
      "q": "小文 在 哪儿？|Xiǎo Wén zài nǎr?|Tiểu Văn ở đâu?",
      "o": [
       "图书馆|túshūguǎn",
       "书店|shūdiàn",
       "电影院|diànyǐngyuàn"
      ],
      "e": 0,
      "x": {
       "y": "Câu nói: 小文在图书馆.",
       "n": [
        "书店 là hiệu sách.",
        "Câu nói không nhắc tới 电影院."
       ],
       "g": "看见 = nhìn thấy"
      }
     }
    ]
   },
   {
    "id": "n17-9",
    "d": "hoi",
    "lines": [
     "A|这 是 我 的 朋友 大明。|zhè shì wǒ de péngyou Dàmíng.|Đây là bạn tôi, Đại Minh.",
     "B|你 好！ 我 叫 小文。|nǐ hǎo! wǒ jiào Xiǎo Wén.|Chào bạn! Tôi tên là Tiểu Văn."
    ],
    "qs": [
     {
      "id": "n17-9-c1",
      "q": "||Người thứ hai tên là gì?",
      "o": [
       "小文|Xiǎo Wén",
       "大明|Dàmíng",
       "不 知道|bù zhīdào"
      ],
      "e": 1,
      "x": {
       "y": "Người thứ hai nói 我叫小文.",
       "n": [
        "大明 là người được giới thiệu.",
        "Người thứ hai có nói tên mình."
       ],
       "g": "Giới thiệu: 这是…… · 我叫……"
      }
     }
    ]
   },
   {
    "id": "n17-10",
    "d": "dap",
    "lines": [
     "A|你 知道 他 的 电话 吗？|nǐ zhīdào tā de diànhuà ma?|Bạn biết số điện thoại của anh ấy không?"
    ],
    "qs": [
     {
      "id": "n17-10-c1",
      "q": "||Nên đáp lại thế nào?",
      "o": [
       "不 知道， 你 问 小文 吧。|bù zhīdào, nǐ wèn Xiǎo Wén ba.",
       "我 没有 手机。|wǒ méiyǒu shǒujī.",
       "他 叫 大明。|tā jiào Dàmíng."
      ],
      "e": 0,
      "x": {
       "y": "Hỏi 知道……吗 thì đáp 知道 / 不知道.",
       "n": [
        "Câu này nói mình không có điện thoại, không trả lời câu hỏi.",
        "Câu này nói tên, không nói số điện thoại."
       ],
       "g": "知道 = biết (một thông tin)"
      }
     }
    ]
   }
  ]
 },
 "18": {
  "texts": [
   {
    "id": "n18-1",
    "d": "hoi",
    "lines": [
     "A|今天 冷 吗？|jīntiān lěng ma?|Hôm nay lạnh không?",
     "B|不 冷， 很 热。|bù lěng, hěn rè.|Không lạnh, rất nóng."
    ],
    "qs": [
     {
      "id": "n18-1-c1",
      "q": "||Hôm nay thời tiết thế nào?",
      "o": [
       "很 热|hěn rè",
       "很 冷|hěn lěng",
       "不 热|bú rè"
      ],
      "e": 1,
      "x": {
       "y": "Người trả lời nói 不冷，很热.",
       "n": [
        "Người trả lời nói 不冷.",
        "Người trả lời nói 很热."
       ],
       "g": "冷 lạnh · 热 nóng"
      }
     }
    ]
   },
   {
    "id": "n18-2",
    "d": "dap",
    "lines": [
     "A|你 忙 吗？|nǐ máng ma?|Bạn bận không?"
    ],
    "qs": [
     {
      "id": "n18-2-c1",
      "q": "||Nên đáp lại thế nào?",
      "o": [
       "很 忙， 我 很 累。|hěn máng, wǒ hěn lèi.",
       "很 漂亮。|hěn piàoliang.",
       "不对。|bú duì."
      ],
      "e": 0,
      "x": {
       "y": "Hỏi 忙吗 thì đáp bận / không bận.",
       "n": [
        "漂亮 là đẹp, không trả lời câu hỏi.",
        "不对 là không đúng."
       ],
       "g": "忙 bận · 累 mệt"
      }
     }
    ]
   },
   {
    "id": "n18-3",
    "d": "cau",
    "lines": [
     "|我 的 房间 比 他 的 大。|wǒ de fángjiān bǐ tā de dà.|Phòng của tôi to hơn phòng của anh ấy."
    ],
    "qs": [
     {
      "id": "n18-3-c1",
      "q": "||Phòng của ai to hơn?",
      "o": [
       "说话 人 的|shuōhuàrén de",
       "他 的|tā de",
       "一样 大|yíyàng dà"
      ],
      "e": 0,
      "x": {
       "y": "Câu nói: 我的房间比他的大.",
       "n": [
        "Phòng của 他 nhỏ hơn.",
        "Câu nói so sánh, không phải bằng nhau."
       ],
       "g": "A 比 B + tính từ: A … hơn B"
      }
     }
    ]
   },
   {
    "id": "n18-4",
    "d": "hoi",
    "lines": [
     "A|这个 问题 难 吗？|zhège wèntí nán ma?|Câu hỏi này khó không?",
     "B|不 难， 我 会。|bù nán, wǒ huì.|Không khó, tôi biết làm."
    ],
    "qs": [
     {
      "id": "n18-4-c1",
      "q": "||Người trả lời thấy câu hỏi thế nào?",
      "o": [
       "不 难|bù nán",
       "很 难|hěn nán",
       "很 重要|hěn zhòngyào"
      ],
      "e": 1,
      "x": {
       "y": "Người trả lời nói 不难.",
       "n": [
        "Người trả lời nói 不难.",
        "Hội thoại không nhắc tới 重要."
       ],
       "g": "难 = khó"
      }
     }
    ]
   },
   {
    "id": "n18-5",
    "d": "cau",
    "lines": [
     "|我 的 手机 坏 了， 我 想 买 新 的。|wǒ de shǒujī huài le, wǒ xiǎng mǎi xīn de.|Điện thoại tôi hỏng rồi, tôi muốn mua cái mới."
    ],
    "qs": [
     {
      "id": "n18-5-c1",
      "q": "说话 人 想 买 什么？|shuōhuàrén xiǎng mǎi shénme?|Người nói muốn mua gì?",
      "o": [
       "新 手机|xīn shǒujī",
       "新 电脑|xīn diànnǎo",
       "新 衣服|xīn yīfu"
      ],
      "e": 0,
      "x": {
       "y": "Câu nói: 手机坏了，想买新的.",
       "n": [
        "Câu nói không nhắc tới 电脑.",
        "Câu nói không nhắc tới 衣服."
       ],
       "g": "坏 hỏng · 新 mới · 新的 = cái mới"
      }
     }
    ]
   },
   {
    "id": "n18-6",
    "d": "hoi",
    "lines": [
     "A|这 件 衣服 怎么样？|zhè jiàn yīfu zěnmeyàng?|Chiếc áo này thế nào?",
     "B|很 漂亮， 也 不 贵。|hěn piàoliang, yě bú guì.|Rất đẹp, cũng không đắt."
    ],
    "qs": [
     {
      "id": "n18-6-c1",
      "q": "这 件 衣服 怎么样？|zhè jiàn yīfu zěnmeyàng?|Chiếc áo này thế nào?",
      "o": [
       "漂亮， 不 贵|piàoliang, bú guì",
       "漂亮， 很 贵|piàoliang, hěn guì",
       "不 漂亮|bú piàoliang"
      ],
      "e": 1,
      "x": {
       "y": "Người trả lời nói 很漂亮，也不贵.",
       "n": [
        "Người trả lời nói 不贵.",
        "Người trả lời nói 很漂亮."
       ],
       "g": "怎么样 = thế nào"
      }
     }
    ]
   },
   {
    "id": "n18-7",
    "d": "dap",
    "lines": [
     "A|这个 字 我 写 对 了 吗？|zhège zì wǒ xiě duì le ma?|Chữ này tôi viết đúng chưa?"
    ],
    "qs": [
     {
      "id": "n18-7-c1",
      "q": "||Nên đáp lại thế nào?",
      "o": [
       "不对， 你 写 错 了。|bú duì, nǐ xiě cuò le.",
       "很 干净。|hěn gānjìng.",
       "很 有名。|hěn yǒumíng."
      ],
      "e": 0,
      "x": {
       "y": "Hỏi đúng chưa thì đáp 对 / 不对.",
       "n": [
        "干净 là sạch sẽ.",
        "有名 là nổi tiếng."
       ],
       "g": "Động từ + 对 / 错: làm đúng / sai"
      }
     }
    ]
   },
   {
    "id": "n18-8",
    "d": "cau",
    "lines": [
     "|这 两 个 杯子 一样 大。|zhè liǎng ge bēizi yíyàng dà.|Hai cái cốc này to bằng nhau."
    ],
    "qs": [
     {
      "id": "n18-8-c1",
      "q": "||Hai cái cốc thế nào?",
      "o": [
       "一样 大|yíyàng dà",
       "一 个 大， 一 个 小|yí ge dà, yí ge xiǎo",
       "都 很 小|dōu hěn xiǎo"
      ],
      "e": 0,
      "x": {
       "y": "Câu nói: 一样大.",
       "n": [
        "Câu nói là bằng nhau, không phải một to một nhỏ.",
        "Câu nói không nhắc tới 小."
       ],
       "g": "A 和 B 一样 + tính từ: … như nhau"
      }
     }
    ]
   },
   {
    "id": "n18-9",
    "d": "hoi",
    "lines": [
     "A|车 太 慢 了！|chē tài màn le!|Xe chậm quá!",
     "B|路上 车 很 多。|lùshang chē hěn duō.|Trên đường nhiều xe."
    ],
    "qs": [
     {
      "id": "n18-9-c1",
      "q": "||Vì sao xe chậm?",
      "o": [
       "路上 车 很 多|lùshang chē hěn duō",
       "车 坏 了|chē huài le",
       "路 很 远|lù hěn yuǎn"
      ],
      "e": 1,
      "x": {
       "y": "Người trả lời nói 路上车很多.",
       "n": [
        "Hội thoại không nói xe hỏng.",
        "Hội thoại không nói đường xa."
       ],
       "g": "快 nhanh · 慢 chậm"
      }
     }
    ]
   },
   {
    "id": "n18-10",
    "d": "dap",
    "lines": [
     "A|明天 八 点 见， 行 吗？|míngtiān bā diǎn jiàn, xíng ma?|Mai tám giờ gặp, được không?"
    ],
    "qs": [
     {
      "id": "n18-10-c1",
      "q": "||Nên đáp lại thế nào?",
      "o": [
       "行， 明天 见！|xíng, míngtiān jiàn!",
       "很 重。|hěn zhòng.",
       "太 难 了。|tài nán le."
      ],
      "e": 0,
      "x": {
       "y": "Hỏi 行吗 thì đáp 行 (được).",
       "n": [
        "重 là nặng.",
        "难 là khó."
       ],
       "g": "行 = được, ổn"
      }
     }
    ]
   }
  ]
 },
 "19": {
  "texts": [
   {
    "id": "n19-1",
    "d": "hoi",
    "lines": [
     "A|明天 天气 怎么样？|míngtiān tiānqì zěnmeyàng?|Mai thời tiết thế nào?",
     "B|明天 下雨。|míngtiān xiàyǔ.|Mai có mưa."
    ],
    "qs": [
     {
      "id": "n19-1-c1",
      "q": "明天 天气 怎么样？|míngtiān tiānqì zěnmeyàng?|Mai thời tiết thế nào?",
      "o": [
       "下雨|xiàyǔ",
       "下 雪|xià xuě",
       "很 热|hěn rè"
      ],
      "e": 1,
      "x": {
       "y": "Người trả lời nói 明天下雨.",
       "n": [
        "雪 là tuyết, câu trả lời là 雨 (mưa).",
        "Hội thoại không nhắc tới 热."
       ],
       "g": "下雨 mưa · 下雪 có tuyết"
      }
     }
    ]
   },
   {
    "id": "n19-2",
    "d": "dap",
    "lines": [
     "A|你 怎么 了？|nǐ zěnme le?|Bạn sao vậy?"
    ],
    "qs": [
     {
      "id": "n19-2-c1",
      "q": "||Nên đáp lại thế nào?",
      "o": [
       "我 有点儿 不 舒服。|wǒ yǒudiǎnr bù shūfu.",
       "明天 下雨。|míngtiān xiàyǔ.",
       "我 去 打球。|wǒ qù dǎqiú."
      ],
      "e": 0,
      "x": {
       "y": "Hỏi 怎么了 thì nói mình bị làm sao.",
       "n": [
        "Câu này nói thời tiết.",
        "Câu này nói việc sẽ làm."
       ],
       "g": "怎么了 = sao thế · 有点儿 = hơi"
      }
     }
    ]
   },
   {
    "id": "n19-3",
    "d": "cau",
    "lines": [
     "|外边 风 很 大， 你 别 出去 了。|wàibian fēng hěn dà, nǐ bié chūqu le.|Ngoài trời gió to, bạn đừng ra ngoài nữa."
    ],
    "qs": [
     {
      "id": "n19-3-c1",
      "q": "||Người nói bảo đừng làm gì?",
      "o": [
       "出去|chūqu",
       "睡觉|shuìjiào",
       "回家|huíjiā"
      ],
      "e": 0,
      "x": {
       "y": "Câu nói: 你别出去了.",
       "n": [
        "Câu nói không nhắc tới 睡觉.",
        "Câu nói không nhắc tới 回家."
       ],
       "g": "别 + động từ = đừng …"
      }
     }
    ]
   },
   {
    "id": "n19-4",
    "d": "hoi",
    "lines": [
     "A|你 身体 好 吗？|nǐ shēntǐ hǎo ma?|Sức khỏe bạn thế nào?",
     "B|不 太 好， 我 生病 了。|bú tài hǎo, wǒ shēngbìng le.|Không tốt lắm, tôi ốm rồi."
    ],
    "qs": [
     {
      "id": "n19-4-c1",
      "q": "||Người trả lời thế nào?",
      "o": [
       "生病 了|shēngbìng le",
       "很 好|hěn hǎo",
       "生气 了|shēngqì le"
      ],
      "e": 1,
      "x": {
       "y": "Người trả lời nói 我生病了.",
       "n": [
        "Người trả lời nói 不太好.",
        "生气 là tức giận, câu trả lời là 生病 (ốm)."
       ],
       "g": "生病 ốm · 生气 giận"
      }
     }
    ]
   },
   {
    "id": "n19-5",
    "d": "cau",
    "lines": [
     "|今天 我 很 高兴， 我 朋友 来 了。|jīntiān wǒ hěn gāoxìng, wǒ péngyou lái le.|Hôm nay tôi rất vui, bạn tôi đến."
    ],
    "qs": [
     {
      "id": "n19-5-c1",
      "q": "||Hôm nay người nói thế nào?",
      "o": [
       "很 高兴|hěn gāoxìng",
       "很 生气|hěn shēngqì",
       "生病 了|shēngbìng le"
      ],
      "e": 0,
      "x": {
       "y": "Câu nói: 我很高兴.",
       "n": [
        "Câu nói không nhắc tới 生气.",
        "Câu nói không nhắc tới 生病."
       ],
       "g": "高兴 = vui"
      }
     }
    ]
   },
   {
    "id": "n19-6",
    "d": "hoi",
    "lines": [
     "A|山 上 冷 吗？|shān shang lěng ma?|Trên núi có lạnh không?",
     "B|很 冷， 山 上 有 雪。|hěn lěng, shān shang yǒu xuě.|Rất lạnh, trên núi có tuyết."
    ],
    "qs": [
     {
      "id": "n19-6-c1",
      "q": "||Trên núi có gì?",
      "o": [
       "雪|xuě",
       "雨|yǔ",
       "花|huā"
      ],
      "e": 1,
      "x": {
       "y": "Người trả lời nói 山上有雪.",
       "n": [
        "雨 là mưa.",
        "Hội thoại không nhắc tới 花."
       ],
       "g": "山 núi · 雪 tuyết"
      }
     }
    ]
   },
   {
    "id": "n19-7",
    "d": "dap",
    "lines": [
     "A|你 的 手 怎么 了？|nǐ de shǒu zěnme le?|Tay bạn sao thế?"
    ],
    "qs": [
     {
      "id": "n19-7-c1",
      "q": "||Nên đáp lại thế nào?",
      "o": [
       "没事儿。|méishìr.",
       "天气 很 好。|tiānqì hěn hǎo.",
       "我 很 高兴。|wǒ hěn gāoxìng."
      ],
      "e": 0,
      "x": {
       "y": "Hỏi bị sao thì có thể đáp 没事儿 (không sao).",
       "n": [
        "Câu này nói thời tiết.",
        "Câu này không trả lời câu hỏi."
       ],
       "g": "手 = tay"
      }
     }
    ]
   },
   {
    "id": "n19-8",
    "d": "cau",
    "lines": [
     "|我 家 门口 有 很 多 树。|wǒ jiā ménkǒu yǒu hěn duō shù.|Trước cửa nhà tôi có nhiều cây."
    ],
    "qs": [
     {
      "id": "n19-8-c1",
      "q": "||Trước cửa nhà người nói có gì?",
      "o": [
       "很 多 树|hěn duō shù",
       "很 多 花|hěn duō huā",
       "很 多 车|hěn duō chē"
      ],
      "e": 0,
      "x": {
       "y": "Câu nói: 很多树.",
       "n": [
        "Câu nói không nhắc tới 花.",
        "Câu nói không nhắc tới 车."
       ],
       "g": "树 = cây"
      }
     }
    ]
   },
   {
    "id": "n19-9",
    "d": "hoi",
    "lines": [
     "A|你 别 生气 了。|nǐ bié shēngqì le.|Bạn đừng giận nữa.",
     "B|好， 我 不 生气 了。|hǎo, wǒ bù shēngqì le.|Được, tôi không giận nữa."
    ],
    "qs": [
     {
      "id": "n19-9-c1",
      "q": "||Người trả lời nói gì?",
      "o": [
       "不 生气 了|bù shēngqì le",
       "很 生气|hěn shēngqì",
       "生病 了|shēngbìng le"
      ],
      "e": 1,
      "x": {
       "y": "Người trả lời nói 我不生气了.",
       "n": [
        "Người trả lời đã thôi giận.",
        "Hội thoại không nói ốm."
       ],
       "g": "……了 ở cuối: thay đổi tình huống (không … nữa)"
      }
     }
    ]
   },
   {
    "id": "n19-10",
    "d": "hoi",
    "lines": [
     "A|今天 有 风 吗？|jīntiān yǒu fēng ma?|Hôm nay có gió không?",
     "B|有， 风 不 大。|yǒu, fēng bú dà.|Có, gió không to."
    ],
    "qs": [
     {
      "id": "n19-10-c1",
      "q": "||Hôm nay gió thế nào?",
      "o": [
       "有 风， 不 大|yǒu fēng, bú dà",
       "没有 风|méiyǒu fēng",
       "风 很 大|fēng hěn dà"
      ],
      "e": 1,
      "x": {
       "y": "Người trả lời nói 有，风不大.",
       "n": [
        "Người trả lời nói 有 (có gió).",
        "Người trả lời nói 不大."
       ],
       "g": "风 = gió"
      }
     }
    ]
   }
  ]
 },
 "20": {
  "texts": [
   {
    "id": "n20-1",
    "d": "hoi",
    "lines": [
     "A|你 吃饭 了 吗？|nǐ chīfàn le ma?|Bạn ăn cơm chưa?",
     "B|还 没 吃。|hái méi chī.|Vẫn chưa ăn."
    ],
    "qs": [
     {
      "id": "n20-1-c1",
      "q": "||Người trả lời ăn cơm chưa?",
      "o": [
       "还 没 吃|hái méi chī",
       "吃 了|chī le",
       "不 想 吃|bù xiǎng chī"
      ],
      "e": 1,
      "x": {
       "y": "Người trả lời nói 还没吃.",
       "n": [
        "Người trả lời chưa ăn.",
        "Người trả lời không nói không muốn ăn."
       ],
       "g": "还没 + động từ = vẫn chưa …"
      }
     }
    ]
   },
   {
    "id": "n20-2",
    "d": "dap",
    "lines": [
     "A|你 常常 来 这儿 吗？|nǐ chángcháng lái zhèr ma?|Bạn có hay đến đây không?"
    ],
    "qs": [
     {
      "id": "n20-2-c1",
      "q": "||Nên đáp lại thế nào?",
      "o": [
       "不 常 来。|bù cháng lái.",
       "我 正在 吃饭。|wǒ zhèngzài chīfàn.",
       "再见。|zàijiàn."
      ],
      "e": 0,
      "x": {
       "y": "Hỏi có hay đến không; đáp 常来 / 不常来.",
       "n": [
        "Câu này nói đang làm gì.",
        "再见 là chào tạm biệt."
       ],
       "g": "常常 = thường, hay"
      }
     }
    ]
   },
   {
    "id": "n20-3",
    "d": "cau",
    "lines": [
     "|他 正在 打电话， 你 等 一会儿。|tā zhèngzài dǎ diànhuà, nǐ děng yíhuìr.|Anh ấy đang gọi điện, bạn đợi một lát."
    ],
    "qs": [
     {
      "id": "n20-3-c1",
      "q": "他 正在 做 什么？|tā zhèngzài zuò shénme?|Anh ấy đang làm gì?",
      "o": [
       "打电话|dǎ diànhuà",
       "吃饭|chīfàn",
       "睡觉|shuìjiào"
      ],
      "e": 0,
      "x": {
       "y": "Câu nói: 他正在打电话.",
       "n": [
        "Câu nói không nhắc tới 吃饭.",
        "Câu nói không nhắc tới 睡觉."
       ],
       "g": "正在 + động từ = đang …"
      }
     }
    ]
   },
   {
    "id": "n20-4",
    "d": "hoi",
    "lines": [
     "A|你 明天 还 来 吗？|nǐ míngtiān hái lái ma?|Mai bạn còn đến nữa không?",
     "B|来， 我 明天 再 来。|lái, wǒ míngtiān zài lái.|Có, mai tôi lại đến."
    ],
    "qs": [
     {
      "id": "n20-4-c1",
      "q": "||Khi nào người trả lời lại đến?",
      "o": [
       "明天|míngtiān",
       "今天|jīntiān",
       "后天|hòutiān"
      ],
      "e": 1,
      "x": {
       "y": "Người trả lời nói 明天再来.",
       "n": [
        "Hội thoại không nhắc tới 今天.",
        "Hội thoại không nhắc tới 后天."
       ],
       "g": "再 = lại (việc chưa xảy ra) · 还 = còn"
      }
     }
    ]
   },
   {
    "id": "n20-5",
    "d": "cau",
    "lines": [
     "|我 八 点 上课， 七 点 就 到 了。|wǒ bā diǎn shàngkè, qī diǎn jiù dào le.|Tám giờ tôi vào học, bảy giờ đã tới rồi."
    ],
    "qs": [
     {
      "id": "n20-5-c1",
      "q": "||Người nói tới lúc mấy giờ?",
      "o": [
       "七 点|qī diǎn",
       "八 点|bā diǎn",
       "九 点|jiǔ diǎn"
      ],
      "e": 0,
      "x": {
       "y": "Câu nói: 七点就到了.",
       "n": [
        "八点 là giờ vào học.",
        "Câu nói không nhắc tới 九点."
       ],
       "g": "就 = đã (sớm hơn dự kiến)"
      }
     }
    ]
   },
   {
    "id": "n20-6",
    "d": "hoi",
    "lines": [
     "A|小文 在 吗？|Xiǎo Wén zài ma?|Tiểu Văn có đó không?",
     "B|在， 她 正在 睡觉。|zài, tā zhèngzài shuìjiào.|Có, cô ấy đang ngủ."
    ],
    "qs": [
     {
      "id": "n20-6-c1",
      "q": "小文 正在 做 什么？|Xiǎo Wén zhèngzài zuò shénme?|Tiểu Văn đang làm gì?",
      "o": [
       "睡觉|shuìjiào",
       "上网|shàngwǎng",
       "学习|xuéxí"
      ],
      "e": 1,
      "x": {
       "y": "Người trả lời nói 她正在睡觉.",
       "n": [
        "Hội thoại không nhắc tới 上网.",
        "Hội thoại không nhắc tới 学习."
       ],
       "g": "正在 = đang"
      }
     }
    ]
   },
   {
    "id": "n20-7",
    "d": "dap",
    "lines": [
     "A|你 再 说 一 次， 好 吗？|nǐ zài shuō yí cì, hǎo ma?|Bạn nói lại một lần nữa được không?"
    ],
    "qs": [
     {
      "id": "n20-7-c1",
      "q": "||Nên đáp lại thế nào?",
      "o": [
       "好， 我 再 说 一 次。|hǎo, wǒ zài shuō yí cì.",
       "我 常常 来。|wǒ chángcháng lái.",
       "还 没 吃。|hái méi chī."
      ],
      "e": 0,
      "x": {
       "y": "Được nhờ nói lại thì đáp 好 và nói lại.",
       "n": [
        "Câu này không trả lời câu nhờ.",
        "Câu này không trả lời câu nhờ."
       ],
       "g": "再说一次 = nói lại lần nữa"
      }
     }
    ]
   },
   {
    "id": "n20-8",
    "d": "cau",
    "lines": [
     "|我 常常 跟 爸爸 去 打球。|wǒ chángcháng gēn bàba qù dǎqiú.|Tôi hay cùng bố đi đánh bóng."
    ],
    "qs": [
     {
      "id": "n20-8-c1",
      "q": "||Người nói hay đi đánh bóng với ai?",
      "o": [
       "爸爸|bàba",
       "哥哥|gēge",
       "同学|tóngxué"
      ],
      "e": 0,
      "x": {
       "y": "Câu nói: 跟爸爸去打球.",
       "n": [
        "Câu nói không nhắc tới 哥哥.",
        "Câu nói không nhắc tới 同学."
       ],
       "g": "跟 + người = cùng với ai"
      }
     }
    ]
   },
   {
    "id": "n20-9",
    "d": "hoi",
    "lines": [
     "A|你 到 了 没有？|nǐ dào le méiyǒu?|Bạn tới chưa?",
     "B|还 没 到， 我 还 在 路上。|hái méi dào, wǒ hái zài lùshang.|Chưa tới, tôi vẫn đang trên đường."
    ],
    "qs": [
     {
      "id": "n20-9-c1",
      "q": "||Người trả lời đang ở đâu?",
      "o": [
       "路上|lùshang",
       "家里|jiālǐ",
       "门口|ménkǒu"
      ],
      "e": 1,
      "x": {
       "y": "Người trả lời nói 我还在路上.",
       "n": [
        "Hội thoại không nhắc tới 家里.",
        "Người trả lời chưa tới, không ở cửa."
       ],
       "g": "……了没有？ = … chưa?"
      }
     }
    ]
   },
   {
    "id": "n20-10",
    "d": "dap",
    "lines": [
     "A|你 没 去 学校 吗？|nǐ méi qù xuéxiào ma?|Bạn không đến trường à?"
    ],
    "qs": [
     {
      "id": "n20-10-c1",
      "q": "||Nên đáp lại thế nào?",
      "o": [
       "没 去， 我 生病 了。|méi qù, wǒ shēngbìng le.",
       "明天 下雨。|míngtiān xiàyǔ.",
       "我 再 去 一 次。|wǒ zài qù yí cì."
      ],
      "e": 0,
      "x": {
       "y": "Hỏi 没去……吗 thì đáp 没去 và nói lý do.",
       "n": [
        "Câu này nói thời tiết.",
        "Câu này không trả lời có đi hay không."
       ],
       "g": "没 + động từ = không / chưa (việc đã qua)"
      }
     }
    ]
   }
  ]
 },
 "21": {
  "texts": [
   {
    "id": "n21-1",
    "d": "hoi",
    "lines": [
     "A|你 最 喜欢 喝 什么？|nǐ zuì xǐhuan hē shénme?|Bạn thích uống gì nhất?",
     "B|我 最 喜欢 喝 牛奶。|wǒ zuì xǐhuan hē niúnǎi.|Tôi thích uống sữa nhất."
    ],
    "qs": [
     {
      "id": "n21-1-c1",
      "q": "||Người trả lời thích uống gì nhất?",
      "o": [
       "牛奶|niúnǎi",
       "茶|chá",
       "水|shuǐ"
      ],
      "e": 1,
      "x": {
       "y": "Người trả lời nói 最喜欢喝牛奶.",
       "n": [
        "Hội thoại không nhắc tới 茶.",
        "Hội thoại không nhắc tới 水."
       ],
       "g": "最 = nhất"
      }
     }
    ]
   },
   {
    "id": "n21-2",
    "d": "dap",
    "lines": [
     "A|你 要 喝 一点儿 水 吗？|nǐ yào hē yìdiǎnr shuǐ ma?|Bạn uống chút nước không?"
    ],
    "qs": [
     {
      "id": "n21-2-c1",
      "q": "||Nên đáp lại thế nào?",
      "o": [
       "好， 谢谢！|hǎo, xièxie!",
       "非常 好看。|fēicháng hǎokàn.",
       "有的 人 去。|yǒude rén qù."
      ],
      "e": 0,
      "x": {
       "y": "Được mời uống nước thì đáp 好，谢谢.",
       "n": [
        "好看 không liên quan tới uống nước.",
        "Câu này không trả lời lời mời."
       ],
       "g": "一点儿 = một chút"
      }
     }
    ]
   },
   {
    "id": "n21-3",
    "d": "cau",
    "lines": [
     "|今天 非常 冷， 你 最好 别 出去。|jīntiān fēicháng lěng, nǐ zuìhǎo bié chūqu.|Hôm nay rất lạnh, tốt nhất bạn đừng ra ngoài."
    ],
    "qs": [
     {
      "id": "n21-3-c1",
      "q": "今天 天气 怎么样？|jīntiān tiānqì zěnmeyàng?|Hôm nay thời tiết thế nào?",
      "o": [
       "非常 冷|fēicháng lěng",
       "非常 热|fēicháng rè",
       "不 冷|bù lěng"
      ],
      "e": 0,
      "x": {
       "y": "Câu nói: 今天非常冷.",
       "n": [
        "Câu nói là 冷, không phải 热.",
        "Câu nói là 非常冷."
       ],
       "g": "非常 = rất, vô cùng · 最好 = tốt nhất là"
      }
     }
    ]
   },
   {
    "id": "n21-4",
    "d": "hoi",
    "lines": [
     "A|你们 班 的 同学 都 去 吗？|nǐmen bān de tóngxué dōu qù ma?|Các bạn trong lớp đều đi à?",
     "B|有的 去， 有的 不 去。|yǒude qù, yǒude bú qù.|Có bạn đi, có bạn không."
    ],
    "qs": [
     {
      "id": "n21-4-c1",
      "q": "||Các bạn trong lớp có đi hết không?",
      "o": [
       "有的 去， 有的 不 去|yǒude qù, yǒude bú qù",
       "都 去|dōu qù",
       "都 不 去|dōu bú qù"
      ],
      "e": 1,
      "x": {
       "y": "Người trả lời nói 有的去，有的不去.",
       "n": [
        "Không phải tất cả đều đi.",
        "Có người đi."
       ],
       "g": "有的……，有的…… = có người …, có người …"
      }
     }
    ]
   },
   {
    "id": "n21-5",
    "d": "cau",
    "lines": [
     "|我 买 了 一些 水果 和 一点儿 肉。|wǒ mǎi le yìxiē shuǐguǒ hé yìdiǎnr ròu.|Tôi mua ít hoa quả và một chút thịt."
    ],
    "qs": [
     {
      "id": "n21-5-c1",
      "q": "说话 人 买 了 什么？|shuōhuàrén mǎi le shénme?|Người nói mua gì?",
      "o": [
       "水果 和 肉|shuǐguǒ hé ròu",
       "水果 和 鸡蛋|shuǐguǒ hé jīdàn",
       "面包 和 肉|miànbāo hé ròu"
      ],
      "e": 0,
      "x": {
       "y": "Câu nói: 水果和肉.",
       "n": [
        "Không có 鸡蛋.",
        "Không có 面包."
       ],
       "g": "一些 một vài, một ít · 一点儿 một chút"
      }
     }
    ]
   },
   {
    "id": "n21-6",
    "d": "hoi",
    "lines": [
     "A|这个 汉字 难 吗？|zhège hànzì nán ma?|Chữ Hán này khó không?",
     "B|有 一点儿 难。|yǒu yìdiǎnr nán.|Hơi khó."
    ],
    "qs": [
     {
      "id": "n21-6-c1",
      "q": "||Người trả lời thấy chữ này thế nào?",
      "o": [
       "有 一点儿 难|yǒu yìdiǎnr nán",
       "非常 难|fēicháng nán",
       "不 难|bù nán"
      ],
      "e": 1,
      "x": {
       "y": "Người trả lời nói 有一点儿难.",
       "n": [
        "Chỉ hơi khó, không phải 非常.",
        "Người trả lời nói có khó."
       ],
       "g": "有一点儿 + tính từ = hơi …"
      }
     }
    ]
   },
   {
    "id": "n21-7",
    "d": "dap",
    "lines": [
     "A|哪个 最 便宜？|nǎge zuì piányi?|Cái nào rẻ nhất?"
    ],
    "qs": [
     {
      "id": "n21-7-c1",
      "q": "||Nên đáp lại thế nào?",
      "o": [
       "这个 最 便宜。|zhège zuì piányi.",
       "非常 好吃。|fēicháng hǎochī.",
       "我 有 一些。|wǒ yǒu yìxiē."
      ],
      "e": 0,
      "x": {
       "y": "Hỏi 哪个 thì chỉ ra cái đó: 这个.",
       "n": [
        "好吃 không trả lời câu hỏi giá.",
        "Câu này không trả lời cái nào."
       ],
       "g": "哪个 = cái nào"
      }
     }
    ]
   },
   {
    "id": "n21-8",
    "d": "cau",
    "lines": [
     "|有些 学生 喜欢 上网， 有些 喜欢 打球。|yǒuxiē xuésheng xǐhuan shàngwǎng, yǒuxiē xǐhuan dǎqiú.|Có học sinh thích lên mạng, có học sinh thích đánh bóng."
    ],
    "qs": [
     {
      "id": "n21-8-c1",
      "q": "||Câu nói nói về điều gì?",
      "o": [
       "学生 的 爱好|xuésheng de àihào",
       "学生 的 考试|xuésheng de kǎoshì",
       "学生 的 老师|xuésheng de lǎoshī"
      ],
      "e": 0,
      "x": {
       "y": "Câu nói kể học sinh thích gì: đó là sở thích.",
       "n": [
        "Câu nói không nhắc tới thi.",
        "Câu nói không nhắc tới giáo viên."
       ],
       "g": "有些 = có một số"
      }
     }
    ]
   },
   {
    "id": "n21-9",
    "d": "hoi",
    "lines": [
     "A|你 觉得 哪个 饭店 最 好？|nǐ juéde nǎge fàndiàn zuì hǎo?|Bạn thấy nhà hàng nào tốt nhất?",
     "B|学校 旁边 的 那个 最 好。|xuéxiào pángbiān de nàge zuì hǎo.|Cái cạnh trường là tốt nhất."
    ],
    "qs": [
     {
      "id": "n21-9-c1",
      "q": "||Nhà hàng nào tốt nhất?",
      "o": [
       "学校 旁边 的|xuéxiào pángbiān de",
       "医院 旁边 的|yīyuàn pángbiān de",
       "公司 旁边 的|gōngsī pángbiān de"
      ],
      "e": 1,
      "x": {
       "y": "Người trả lời nói 学校旁边的那个最好.",
       "n": [
        "Hội thoại không nhắc tới 医院.",
        "Hội thoại không nhắc tới 公司."
       ],
       "g": "饭店 = nhà hàng, khách sạn"
      }
     }
    ]
   },
   {
    "id": "n21-10",
    "d": "hoi",
    "lines": [
     "A|你 的 中文 怎么样？|nǐ de Zhōngwén zěnmeyàng?|Tiếng Trung của bạn thế nào?",
     "B|我 会 说 一点儿。|wǒ huì shuō yìdiǎnr.|Tôi biết nói một chút."
    ],
    "qs": [
     {
      "id": "n21-10-c1",
      "q": "||Người trả lời nói tiếng Trung thế nào?",
      "o": [
       "会 说 一点儿|huì shuō yìdiǎnr",
       "非常 好|fēicháng hǎo",
       "不 会 说|bú huì shuō"
      ],
      "e": 1,
      "x": {
       "y": "Người trả lời nói 会说一点儿.",
       "n": [
        "Chỉ một chút, không phải 非常好.",
        "Người trả lời có biết nói."
       ],
       "g": "Động từ + 一点儿 = … một chút"
      }
     }
    ]
   }
  ]
 },
 "22": {
  "texts": [
   {
    "id": "n22-1",
    "d": "hoi",
    "lines": [
     "A|我们 一起 去 吃饭， 好 吗？|wǒmen yìqǐ qù chīfàn, hǎo ma?|Chúng mình cùng đi ăn nhé?",
     "B|好， 我们 走 吧。|hǎo, wǒmen zǒu ba.|Được, mình đi thôi."
    ],
    "qs": [
     {
      "id": "n22-1-c1",
      "q": "||Người trả lời nói gì?",
      "o": [
       "好， 一起 去|hǎo, yìqǐ qù",
       "不 去|bú qù",
       "我 吃 了|wǒ chī le"
      ],
      "e": 1,
      "x": {
       "y": "Người trả lời nói 好，我们走吧.",
       "n": [
        "Người trả lời đồng ý đi.",
        "Hội thoại không nói đã ăn."
       ],
       "g": "一起 = cùng nhau"
      }
     }
    ]
   },
   {
    "id": "n22-2",
    "d": "dap",
    "lines": [
     "A|你 喝 茶 还是 喝 水？|nǐ hē chá háishi hē shuǐ?|Bạn uống trà hay uống nước?"
    ],
    "qs": [
     {
      "id": "n22-2-c1",
      "q": "||Nên đáp lại thế nào?",
      "o": [
       "喝 茶 吧。|hē chá ba.",
       "可以。|kěyǐ.",
       "不用。|búyòng."
      ],
      "e": 0,
      "x": {
       "y": "Câu hỏi lựa chọn 还是 thì chọn một: 喝茶吧.",
       "n": [
        "可以 không chọn trà hay nước.",
        "不用 không chọn trà hay nước."
       ],
       "g": "A 还是 B？ = A hay B?"
      }
     }
    ]
   },
   {
    "id": "n22-3",
    "d": "cau",
    "lines": [
     "|明天 你 不用 来， 我 一 个 人 去。|míngtiān nǐ búyòng lái, wǒ yí ge rén qù.|Mai bạn không cần đến, tôi đi một mình."
    ],
    "qs": [
     {
      "id": "n22-3-c1",
      "q": "||Ngày mai ai đi?",
      "o": [
       "说话 人 一 个 人|shuōhuàrén yí ge rén",
       "两 个 人 一起|liǎng ge rén yìqǐ",
       "都 不 去|dōu bú qù"
      ],
      "e": 0,
      "x": {
       "y": "Câu nói: 我一个人去.",
       "n": [
        "Người nghe không cần đến, không đi cùng.",
        "Người nói vẫn đi."
       ],
       "g": "不用 = không cần · 一个人 = một mình"
      }
     }
    ]
   },
   {
    "id": "n22-4",
    "d": "hoi",
    "lines": [
     "A|我 可以 进来 吗？|wǒ kěyǐ jìnlai ma?|Tôi vào được không?",
     "B|可以， 请坐。|kěyǐ, qǐngzuò.|Được, mời ngồi."
    ],
    "qs": [
     {
      "id": "n22-4-c1",
      "q": "||Người trả lời nói gì?",
      "o": [
       "可以 进来|kěyǐ jìnlai",
       "不 可以|bù kěyǐ",
       "等 一会儿|děng yíhuìr"
      ],
      "e": 1,
      "x": {
       "y": "Người trả lời nói 可以.",
       "n": [
        "Người trả lời đồng ý.",
        "Hội thoại không bảo đợi."
       ],
       "g": "可以 = được phép"
      }
     }
    ]
   },
   {
    "id": "n22-5",
    "d": "cau",
    "lines": [
     "|上课 的 时候 不要 上网。|shàngkè de shíhou búyào shàngwǎng.|Trong giờ học đừng lên mạng."
    ],
    "qs": [
     {
      "id": "n22-5-c1",
      "q": "||Trong giờ học không được làm gì?",
      "o": [
       "上网|shàngwǎng",
       "说话|shuōhuà",
       "写 汉字|xiě hànzì"
      ],
      "e": 0,
      "x": {
       "y": "Câu nói: 不要上网.",
       "n": [
        "Câu nói không nhắc tới 说话.",
        "Câu nói không nhắc tới 写汉字."
       ],
       "g": "不要 + động từ = đừng …"
      }
     }
    ]
   },
   {
    "id": "n22-6",
    "d": "hoi",
    "lines": [
     "A|你 真的 要 走 吗？|nǐ zhēnde yào zǒu ma?|Bạn thật sự phải đi à?",
     "B|真的， 我 还有 事。|zhēnde, wǒ hái yǒu shì.|Thật, tôi còn có việc."
    ],
    "qs": [
     {
      "id": "n22-6-c1",
      "q": "||Vì sao người trả lời phải đi?",
      "o": [
       "还有 事|hái yǒu shì",
       "生病 了|shēngbìng le",
       "要 上课|yào shàngkè"
      ],
      "e": 1,
      "x": {
       "y": "Người trả lời nói 我还有事.",
       "n": [
        "Hội thoại không nói ốm.",
        "Hội thoại không nhắc tới 上课."
       ],
       "g": "真的 = thật · 还有 = còn có"
      }
     }
    ]
   },
   {
    "id": "n22-7",
    "d": "dap",
    "lines": [
     "A|你 等 我 一下儿， 好 吗？|nǐ děng wǒ yíxiàr, hǎo ma?|Bạn đợi tôi một chút nhé?"
    ],
    "qs": [
     {
      "id": "n22-7-c1",
      "q": "||Nên đáp lại thế nào?",
      "o": [
       "好， 我 在 门口 等 你。|hǎo, wǒ zài ménkǒu děng nǐ.",
       "不大。|bú dà.",
       "还有 一些。|hái yǒu yìxiē."
      ],
      "e": 0,
      "x": {
       "y": "Được nhờ đợi thì đáp 好 và nói đợi ở đâu.",
       "n": [
        "不大 là không to.",
        "Câu này không trả lời lời nhờ."
       ],
       "g": "一下儿 = một chút, một lát"
      }
     }
    ]
   },
   {
    "id": "n22-8",
    "d": "cau",
    "lines": [
     "|这个 房间 不大， 但是 很 干净。|zhège fángjiān bú dà, dànshì hěn gānjìng.|Phòng này không to, nhưng rất sạch."
    ],
    "qs": [
     {
      "id": "n22-8-c1",
      "q": "这个 房间 怎么样？|zhège fángjiān zěnmeyàng?|Phòng này thế nào?",
      "o": [
       "不大， 很 干净|bú dà, hěn gānjìng",
       "很 大， 很 干净|hěn dà, hěn gānjìng",
       "不大， 不 干净|bú dà, bù gānjìng"
      ],
      "e": 0,
      "x": {
       "y": "Câu nói: 不大，但是很干净.",
       "n": [
        "Câu nói là 不大.",
        "Câu nói là 很干净."
       ],
       "g": "不大 không to · 但是 nhưng"
      }
     }
    ]
   },
   {
    "id": "n22-9",
    "d": "hoi",
    "lines": [
     "A|你 跟 我们 一块儿 去 吗？|nǐ gēn wǒmen yíkuàir qù ma?|Bạn đi cùng chúng tôi không?",
     "B|不 了， 我 还是 在家 休息 吧。|bù le, wǒ háishi zài jiā xiūxi ba.|Thôi, tôi ở nhà nghỉ thì hơn."
    ],
    "qs": [
     {
      "id": "n22-9-c1",
      "q": "||Người trả lời sẽ làm gì?",
      "o": [
       "在家 休息|zài jiā xiūxi",
       "一块儿 去|yíkuàir qù",
       "去 上课|qù shàngkè"
      ],
      "e": 1,
      "x": {
       "y": "Người trả lời nói 我还是在家休息吧.",
       "n": [
        "Người trả lời nói 不了, không đi.",
        "Hội thoại không nhắc tới 上课."
       ],
       "g": "还是……吧 = thôi thì … (chọn sau khi cân nhắc) · 一块儿 = 一起"
      }
     }
    ]
   },
   {
    "id": "n22-10",
    "d": "dap",
    "lines": [
     "A|谢谢 你 帮 我！|xièxie nǐ bāng wǒ!|Cảm ơn bạn đã giúp tôi!"
    ],
    "qs": [
     {
      "id": "n22-10-c1",
      "q": "||Nên đáp lại thế nào?",
      "o": [
       "不客气。|búkèqi.",
       "对不起。|duìbuqǐ.",
       "可以。|kěyǐ."
      ],
      "e": 0,
      "x": {
       "y": "Được cảm ơn thì đáp 不客气.",
       "n": [
        "对不起 là xin lỗi.",
        "可以 là được phép, không đáp lời cảm ơn."
       ],
       "g": "谢谢 → 不客气"
      }
     }
    ]
   }
  ]
 },
 "23": {
  "texts": [
   {
    "id": "n23-1",
    "d": "hoi",
    "lines": [
     "A|小文， 你们 什么 时候 开学？|Xiǎo Wén, nǐmen shénme shíhou kāixué?|Tiểu Văn, khi nào các bạn khai giảng?",
     "B|下 个 星期 一 开学。|xià ge xīngqīyī kāixué.|Thứ hai tuần sau khai giảng."
    ],
    "qs": [
     {
      "id": "n23-1-c1",
      "q": "小文 他们 什么 时候 开学？|Xiǎo Wén tāmen shénme shíhou kāixué?|Khi nào lớp Tiểu Văn khai giảng?",
      "o": [
       "下 个 星期 一|xià ge xīngqīyī",
       "这 个 星期 一|zhè ge xīngqīyī",
       "下 个 月|xià ge yuè"
      ],
      "e": 1,
      "x": {
       "y": "Tiểu Văn nói 下个星期一开学.",
       "n": [
        "这个星期一 là thứ hai tuần này.",
        "下个月 là tháng sau."
       ],
       "g": "开学 = khai giảng · 下个星期 tuần sau"
      }
     }
    ]
   },
   {
    "id": "n23-2",
    "d": "cau",
    "lines": [
     "|我 弟弟 今年 上 高中 了， 他 在 三 班。|wǒ dìdi jīnnián shàng gāozhōng le, tā zài sān bān.|Em trai tôi năm nay lên cấp ba rồi, nó học lớp ba."
    ],
    "qs": [
     {
      "id": "n23-2-c1",
      "q": "弟弟 今年 上 什么 学校？|dìdi jīnnián shàng shénme xuéxiào?|Năm nay em trai học trường gì?",
      "o": [
       "高中|gāozhōng",
       "小学|xiǎoxué",
       "大学|dàxué"
      ],
      "e": 0,
      "x": {
       "y": "Câu nói: 今年上高中了.",
       "n": [
        "Câu nói không nhắc tới 小学.",
        "Câu nói không nhắc tới 大学."
       ],
       "g": "高中 = trung học phổ thông (cấp ba)"
      }
     }
    ]
   },
   {
    "id": "n23-3",
    "d": "hoi",
    "lines": [
     "A|这个 词 是 什么 意思？|zhège cí shì shénme yìsi?|Từ này nghĩa là gì?",
     "B|我 也 不 懂， 我们 问 老师 吧。|wǒ yě bù dǒng, wǒmen wèn lǎoshī ba.|Mình cũng không hiểu, mình hỏi thầy đi."
    ],
    "qs": [
     {
      "id": "n23-3-c1",
      "q": "他们 要 做 什么？|tāmen yào zuò shénme?|Họ định làm gì?",
      "o": [
       "问 老师|wèn lǎoshī",
       "回家|huíjiā",
       "写 词|xiě cí"
      ],
      "e": 1,
      "x": {
       "y": "Người thứ hai nói 我们问老师吧.",
       "n": [
        "Hội thoại không nói về nhà.",
        "Họ không định viết từ."
       ],
       "g": "懂 = hiểu · 意思 = nghĩa"
      }
     }
    ]
   },
   {
    "id": "n23-4",
    "d": "hoi",
    "lines": [
     "A|大明， 你 的 笔 呢？|Dàmíng, nǐ de bǐ ne?|Đại Minh, bút của bạn đâu?",
     "B|在 教室 里， 我 忘 了 拿。|zài jiàoshì lǐ, wǒ wàng le ná.|Ở trong lớp, mình quên mang."
    ],
    "qs": [
     {
      "id": "n23-4-c1",
      "q": "大明 的 笔 在 哪儿？|Dàmíng de bǐ zài nǎr?|Bút của Đại Minh ở đâu?",
      "o": [
       "教室 里|jiàoshì lǐ",
       "书包 里|shūbāo lǐ",
       "家里|jiālǐ"
      ],
      "e": 1,
      "x": {
       "y": "Đại Minh nói 在教室里.",
       "n": [
        "Hội thoại không nhắc tới 书包.",
        "Hội thoại không nhắc tới 家里."
       ],
       "g": "笔 bút · 教室 phòng học"
      }
     }
    ]
   },
   {
    "id": "n23-5",
    "d": "cau",
    "lines": [
     "|这个 电影 没意思， 我 看 了 一会儿 就 睡觉 了。|zhège diànyǐng méi yìsi, wǒ kàn le yíhuìr jiù shuìjiào le.|Bộ phim này chán, tôi xem một lúc là ngủ luôn."
    ],
    "qs": [
     {
      "id": "n23-5-c1",
      "q": "说话 人 觉得 这个 电影 怎么样？|shuōhuàrén juéde zhège diànyǐng zěnmeyàng?|Người nói thấy bộ phim thế nào?",
      "o": [
       "没意思|méi yìsi",
       "很 有意思|hěn yǒu yìsi",
       "很 好听|hěn hǎotīng"
      ],
      "e": 0,
      "x": {
       "y": "Câu nói: 这个电影没意思.",
       "n": [
        "Ngược nghĩa với 没意思.",
        "好听 dùng cho âm thanh."
       ],
       "g": "有意思 thú vị · 没意思 chán"
      }
     }
    ]
   },
   {
    "id": "n23-6",
    "d": "hoi",
    "lines": [
     "A|考试 开始 了 吗？|kǎoshì kāishǐ le ma?|Thi bắt đầu chưa?",
     "B|还 没有， 九 点 开始。|hái méiyǒu, jiǔ diǎn kāishǐ.|Chưa, chín giờ bắt đầu."
    ],
    "qs": [
     {
      "id": "n23-6-c1",
      "q": "考试 几 点 开始？|kǎoshì jǐ diǎn kāishǐ?|Mấy giờ bắt đầu thi?",
      "o": [
       "九 点|jiǔ diǎn",
       "八 点|bā diǎn",
       "十 点|shí diǎn"
      ],
      "e": 1,
      "x": {
       "y": "Người thứ hai nói 九点开始.",
       "n": [
        "Hội thoại không nhắc tới 八点.",
        "Hội thoại không nhắc tới 十点."
       ],
       "g": "开始 = bắt đầu"
      }
     }
    ]
   },
   {
    "id": "n23-7",
    "d": "hoi",
    "lines": [
     "A|这些 题 难 不 难？|zhèxiē tí nán bu nán?|Những câu này có khó không?",
     "B|不 难， 我 都 会 做。|bù nán, wǒ dōu huì zuò.|Không khó, mình đều biết làm."
    ],
    "qs": [
     {
      "id": "n23-7-c1",
      "q": "这些 题 怎么样？|zhèxiē tí zěnmeyàng?|Những câu này thế nào?",
      "o": [
       "不 难|bù nán",
       "很 难|hěn nán",
       "有 一点儿 难|yǒu yìdiǎnr nán"
      ],
      "e": 1,
      "x": {
       "y": "Người thứ hai nói 不难.",
       "n": [
        "Người thứ hai nói 不难.",
        "Người thứ hai nói 不难, không phải hơi khó."
       ],
       "g": "题 = câu, bài (bài tập, đề)"
      }
     }
    ]
   },
   {
    "id": "n23-8",
    "d": "cau",
    "lines": [
     "|王 老师 的 课 很 有意思， 学生 都 喜欢 上 她 的 课。|Wáng lǎoshī de kè hěn yǒu yìsi, xuésheng dōu xǐhuan shàng tā de kè.|Giờ học của cô Vương rất thú vị, học sinh đều thích học cô."
    ],
    "qs": [
     {
      "id": "n23-8-c1",
      "q": "王 老师 的 课 怎么样？|Wáng lǎoshī de kè zěnmeyàng?|Giờ học của cô Vương thế nào?",
      "o": [
       "很 有意思|hěn yǒu yìsi",
       "没意思|méi yìsi",
       "很 难|hěn nán"
      ],
      "e": 0,
      "x": {
       "y": "Câu nói: 王老师的课很有意思.",
       "n": [
        "Ngược nghĩa.",
        "Câu nói không nhắc tới 难."
       ],
       "g": "上课 = lên lớp, học"
      }
     }
    ]
   },
   {
    "id": "n23-9",
    "d": "hoi",
    "lines": [
     "A|小文， 你 听 懂 了 吗？|Xiǎo Wén, nǐ tīng dǒng le ma?|Tiểu Văn, bạn nghe hiểu chưa?",
     "B|没 听 懂， 请 你 再 说 一 次。|méi tīng dǒng, qǐng nǐ zài shuō yí cì.|Chưa hiểu, bạn nói lại lần nữa nhé."
    ],
    "qs": [
     {
      "id": "n23-9-c1",
      "q": "小文 听 懂 了 吗？|Xiǎo Wén tīng dǒng le ma?|Tiểu Văn nghe hiểu chưa?",
      "o": [
       "没 听 懂|méi tīng dǒng",
       "听 懂 了|tīng dǒng le",
       "不 想 听|bù xiǎng tīng"
      ],
      "e": 1,
      "x": {
       "y": "Tiểu Văn nói 没听懂.",
       "n": [
        "Tiểu Văn chưa hiểu.",
        "Tiểu Văn muốn nghe lại, không phải không muốn nghe."
       ],
       "g": "听懂 = nghe hiểu · 没 + động từ = chưa"
      }
     }
    ]
   },
   {
    "id": "n23-10",
    "d": "hoi",
    "lines": [
     "A|开学 第 一 天， 你 觉得 怎么样？|kāixué dì yī tiān, nǐ juéde zěnmeyàng?|Ngày đầu khai giảng, bạn thấy thế nào?",
     "B|很 好， 我们 的 教室 又 大 又 干净。|hěn hǎo, wǒmen de jiàoshì yòu dà yòu gānjìng.|Rất tốt, phòng học của bọn mình vừa to vừa sạch."
    ],
    "qs": [
     {
      "id": "n23-10-c1",
      "q": "他们 的 教室 怎么样？|tāmen de jiàoshì zěnmeyàng?|Phòng học của họ thế nào?",
      "o": [
       "又 大 又 干净|yòu dà yòu gānjìng",
       "不 大， 很 干净|bú dà, hěn gānjìng",
       "很 大， 不 干净|hěn dà, bù gānjìng"
      ],
      "e": 1,
      "x": {
       "y": "Người thứ hai nói 又大又干净.",
       "n": [
        "Phòng học to, không phải 不大.",
        "Phòng học sạch, không phải 不干净."
       ],
       "g": "又……又…… = vừa … vừa …"
      }
     }
    ]
   }
  ]
 },
 "24": {
  "texts": [
   {
    "id": "n24-1",
    "d": "hoi",
    "lines": [
     "A|您 好， 请问 您 姓 什么？|nín hǎo, qǐngwèn nín xìng shénme?|Chào ông, xin hỏi ông họ gì?",
     "B|我 姓 王， 叫 王 大明。|wǒ xìng Wáng, jiào Wáng Dàmíng.|Tôi họ Vương, tên là Vương Đại Minh."
    ],
    "qs": [
     {
      "id": "n24-1-c1",
      "q": "他 叫 什么 名字？|tā jiào shénme míngzi?|Ông ấy tên là gì?",
      "o": [
       "王 大明|Wáng Dàmíng",
       "王 小文|Wáng Xiǎo Wén",
       "张 大明|Zhāng Dàmíng"
      ],
      "e": 1,
      "x": {
       "y": "Người thứ hai nói 我姓王，叫王大明.",
       "n": [
        "Hội thoại không nhắc tới 小文.",
        "Người thứ hai họ 王, không phải 张."
       ],
       "g": "姓 = họ · 叫 = tên là"
      }
     }
    ]
   },
   {
    "id": "n24-2",
    "d": "cau",
    "lines": [
     "|这 位 是 我 的 妻子， 她 是 医生。|zhè wèi shì wǒ de qīzi, tā shì yīshēng.|Vị này là vợ tôi, cô ấy là bác sĩ."
    ],
    "qs": [
     {
      "id": "n24-2-c1",
      "q": "说话 人 的 妻子 做 什么 工作？|shuōhuàrén de qīzi zuò shénme gōngzuò?|Vợ người nói làm nghề gì?",
      "o": [
       "医生|yīshēng",
       "老师|lǎoshī",
       "工人|gōngrén"
      ],
      "e": 0,
      "x": {
       "y": "Câu nói: 她是医生.",
       "n": [
        "Câu nói không nhắc tới 老师.",
        "Câu nói không nhắc tới 工人."
       ],
       "g": "位 = vị (lượng từ lịch sự cho người) · 妻子 = vợ"
      }
     }
    ]
   },
   {
    "id": "n24-3",
    "d": "hoi",
    "lines": [
     "A|你 丈夫 在家 吗？|nǐ zhàngfu zài jiā ma?|Chồng chị có ở nhà không?",
     "B|不 在， 他 去 公司 了。|bú zài, tā qù gōngsī le.|Không, anh ấy đi công ty rồi."
    ],
    "qs": [
     {
      "id": "n24-3-c1",
      "q": "她 丈夫 去 哪儿 了？|tā zhàngfu qù nǎr le?|Chồng cô ấy đi đâu rồi?",
      "o": [
       "公司|gōngsī",
       "医院|yīyuàn",
       "学校|xuéxiào"
      ],
      "e": 1,
      "x": {
       "y": "Người thứ hai nói 他去公司了.",
       "n": [
        "Hội thoại không nhắc tới 医院.",
        "Hội thoại không nhắc tới 学校."
       ],
       "g": "丈夫 = chồng"
      }
     }
    ]
   },
   {
    "id": "n24-4",
    "d": "cau",
    "lines": [
     "|我 从小 就 喜欢 唱歌， 小时候 常常 唱 给 妈妈 听。|wǒ cóngxiǎo jiù xǐhuan chànggē, xiǎoshíhou chángcháng chàng gěi māma tīng.|Tôi thích hát từ nhỏ, hồi nhỏ hay hát cho mẹ nghe."
    ],
    "qs": [
     {
      "id": "n24-4-c1",
      "q": "说话 人 从小 喜欢 做 什么？|shuōhuàrén cóngxiǎo xǐhuan zuò shénme?|Từ nhỏ người nói thích làm gì?",
      "o": [
       "唱歌|chànggē",
       "打球|dǎqiú",
       "看 书|kàn shū"
      ],
      "e": 0,
      "x": {
       "y": "Câu nói: 从小就喜欢唱歌.",
       "n": [
        "Câu nói không nhắc tới 打球.",
        "Câu nói không nhắc tới 看书."
       ],
       "g": "从小 = từ nhỏ · 小时候 = hồi nhỏ"
      }
     }
    ]
   },
   {
    "id": "n24-5",
    "d": "hoi",
    "lines": [
     "A|这 是 谁 的 书？|zhè shì shéi de shū?|Đây là sách của ai?",
     "B|是 我 自己 的， 不 是 图书馆 的。|shì wǒ zìjǐ de, bú shì túshūguǎn de.|Là của tôi, không phải của thư viện."
    ],
    "qs": [
     {
      "id": "n24-5-c1",
      "q": "这 本 书 是 谁 的？|zhè běn shū shì shéi de?|Quyển sách này của ai?",
      "o": [
       "他 自己 的|tā zìjǐ de",
       "图书馆 的|túshūguǎn de",
       "老师 的|lǎoshī de"
      ],
      "e": 1,
      "x": {
       "y": "Người thứ hai nói 是我自己的.",
       "n": [
        "Người thứ hai nói 不是图书馆的.",
        "Hội thoại không nhắc tới 老师."
       ],
       "g": "自己 = tự mình, của mình"
      }
     }
    ]
   },
   {
    "id": "n24-6",
    "d": "hoi",
    "lines": [
     "A|请 写 一下 你 的 姓名。|qǐng xiě yíxià nǐ de xìngmíng.|Vui lòng viết họ tên của bạn.",
     "B|好 的， 写 在 这儿 吗？|hǎo de, xiě zài zhèr ma?|Vâng, viết ở đây ạ?"
    ],
    "qs": [
     {
      "id": "n24-6-c1",
      "q": "他 要 写 什么？|tā yào xiě shénme?|Anh ấy phải viết gì?",
      "o": [
       "姓名|xìngmíng",
       "电话|diànhuà",
       "生日|shēngrì"
      ],
      "e": 0,
      "x": {
       "y": "Người thứ nhất nói 写一下你的姓名.",
       "n": [
        "Hội thoại không nhắc tới 电话.",
        "Hội thoại không nhắc tới 生日."
       ],
       "g": "姓名 = họ và tên"
      }
     }
    ]
   },
   {
    "id": "n24-7",
    "d": "cau",
    "lines": [
     "|啊， 你 就 是 大明 啊！ 我 常 听 小文 说 你。|a, nǐ jiù shì Dàmíng a! wǒ cháng tīng Xiǎo Wén shuō nǐ.|À, bạn chính là Đại Minh à! Tôi hay nghe Tiểu Văn nói về bạn."
    ],
    "qs": [
     {
      "id": "n24-7-c1",
      "q": "说话 人 常 听 谁 说 大明？|shuōhuàrén cháng tīng shéi shuō Dàmíng?|Người nói hay nghe ai nói về Đại Minh?",
      "o": [
       "小文|Xiǎo Wén",
       "王 老师|Wáng lǎoshī",
       "他 妻子|tā qīzi"
      ],
      "e": 0,
      "x": {
       "y": "Câu nói: 我常听小文说你.",
       "n": [
        "Câu nói không nhắc tới 王老师.",
        "Câu nói không nhắc tới 妻子."
       ],
       "g": "啊 = à (ngạc nhiên) · 就是 = chính là"
      }
     }
    ]
   },
   {
    "id": "n24-8",
    "d": "hoi",
    "lines": [
     "A|你 小时候 住 在 哪儿？|nǐ xiǎoshíhou zhù zài nǎr?|Hồi nhỏ bạn sống ở đâu?",
     "B|小时候 住 在 北京， 现在 住 在 这儿。|xiǎoshíhou zhù zài Běijīng, xiànzài zhù zài zhèr.|Hồi nhỏ sống ở Bắc Kinh, bây giờ sống ở đây."
    ],
    "qs": [
     {
      "id": "n24-8-c1",
      "q": "他 小时候 住 在 哪儿？|tā xiǎoshíhou zhù zài nǎr?|Hồi nhỏ anh ấy sống ở đâu?",
      "o": [
       "北京|Běijīng",
       "这儿|zhèr",
       "国外|guówài"
      ],
      "e": 1,
      "x": {
       "y": "Người thứ hai nói 小时候住在北京.",
       "n": [
        "这儿 là nơi ở bây giờ.",
        "Hội thoại không nhắc tới 国外."
       ],
       "g": "Nghe kỹ 小时候 (hồi nhỏ) và 现在 (bây giờ)"
      }
     }
    ]
   },
   {
    "id": "n24-9",
    "d": "hoi",
    "lines": [
     "A|你 和 你 丈夫 是 怎么 认识 的？|nǐ hé nǐ zhàngfu shì zěnme rènshi de?|Chị và chồng quen nhau thế nào?",
     "B|我们 是 大学 同学。|wǒmen shì dàxué tóngxué.|Chúng tôi là bạn học đại học."
    ],
    "qs": [
     {
      "id": "n24-9-c1",
      "q": "他们 是 怎么 认识 的？|tāmen shì zěnme rènshi de?|Họ quen nhau thế nào?",
      "o": [
       "是 大学 同学|shì dàxué tóngxué",
       "是 中学 同学|shì zhōngxué tóngxué",
       "在 公司 认识 的|zài gōngsī rènshi de"
      ],
      "e": 1,
      "x": {
       "y": "Người thứ hai nói 我们是大学同学.",
       "n": [
        "Là đại học, không phải trung học.",
        "Hội thoại không nhắc tới 公司."
       ],
       "g": "是……的 nhấn mạnh cách thức: 是怎么认识的？"
      }
     }
    ]
   },
   {
    "id": "n24-10",
    "d": "cau",
    "lines": [
     "|王 先生 的 妻子 是 老师， 他 自己 是 医生。|Wáng xiānsheng de qīzi shì lǎoshī, tā zìjǐ shì yīshēng.|Vợ ông Vương là giáo viên, còn ông ấy là bác sĩ."
    ],
    "qs": [
     {
      "id": "n24-10-c1",
      "q": "王 先生 做 什么 工作？|Wáng xiānsheng zuò shénme gōngzuò?|Ông Vương làm nghề gì?",
      "o": [
       "医生|yīshēng",
       "老师|lǎoshī",
       "工人|gōngrén"
      ],
      "e": 0,
      "x": {
       "y": "Câu nói: 他自己是医生.",
       "n": [
        "老师 là nghề của vợ ông ấy.",
        "Câu nói không nhắc tới 工人."
       ],
       "g": "Nghe kỹ ai làm nghề gì: 妻子……，他自己……"
      }
     }
    ]
   }
  ]
 },
 "25": {
  "texts": [
   {
    "id": "n25-1",
    "d": "hoi",
    "lines": [
     "A|你 喜欢 什么 颜色？|nǐ xǐhuan shénme yánsè?|Bạn thích màu gì?",
     "B|我 喜欢 红色， 不 喜欢 黑色。|wǒ xǐhuan hóngsè, bù xǐhuan hēisè.|Mình thích màu đỏ, không thích màu đen."
    ],
    "qs": [
     {
      "id": "n25-1-c1",
      "q": "他 喜欢 什么 颜色？|tā xǐhuan shénme yánsè?|Anh ấy thích màu gì?",
      "o": [
       "红色|hóngsè",
       "黑色|hēisè",
       "绿色|lǜsè"
      ],
      "e": 1,
      "x": {
       "y": "Người thứ hai nói 我喜欢红色.",
       "n": [
        "Người thứ hai nói 不喜欢黑色.",
        "Hội thoại không nhắc tới 绿色."
       ],
       "g": "颜色 = màu sắc"
      }
     }
    ]
   },
   {
    "id": "n25-2",
    "d": "cau",
    "lines": [
     "|我 的 裤子 太 长 了， 我 想 买 新 的。|wǒ de kùzi tài cháng le, wǒ xiǎng mǎi xīn de.|Quần của tôi dài quá, tôi muốn mua cái mới."
    ],
    "qs": [
     {
      "id": "n25-2-c1",
      "q": "说话 人 的 裤子 怎么样？|shuōhuàrén de kùzi zěnmeyàng?|Quần của người nói thế nào?",
      "o": [
       "太 长 了|tài cháng le",
       "太 小 了|tài xiǎo le",
       "太 贵 了|tài guì le"
      ],
      "e": 0,
      "x": {
       "y": "Câu nói: 裤子太长了.",
       "n": [
        "Câu nói không nói nhỏ.",
        "Câu nói không nói đắt."
       ],
       "g": "长 = dài · 裤子 = quần"
      }
     }
    ]
   },
   {
    "id": "n25-3",
    "d": "hoi",
    "lines": [
     "A|这 件 白色 的 衣服 怎么样？|zhè jiàn báisè de yīfu zěnmeyàng?|Chiếc áo màu trắng này thế nào?",
     "B|不错， 那 件 红色 的 也 很 好看。|búcuò, nà jiàn hóngsè de yě hěn hǎokàn.|Không tệ, chiếc màu đỏ kia cũng rất đẹp."
    ],
    "qs": [
     {
      "id": "n25-3-c1",
      "q": "他 觉得 白色 的 衣服 怎么样？|tā juéde báisè de yīfu zěnmeyàng?|Anh ấy thấy chiếc áo trắng thế nào?",
      "o": [
       "不错|búcuò",
       "不 好看|bù hǎokàn",
       "太 贵 了|tài guì le"
      ],
      "e": 1,
      "x": {
       "y": "Người thứ hai nói 不错.",
       "n": [
        "Người thứ hai không chê.",
        "Hội thoại không nhắc tới giá."
       ],
       "g": "不错 = không tệ, khá tốt"
      }
     }
    ]
   },
   {
    "id": "n25-4",
    "d": "hoi",
    "lines": [
     "A|你 的 衣服 这么 漂亮， 在 哪儿 买 的？|nǐ de yīfu zhème piàoliang, zài nǎr mǎi de?|Áo của bạn đẹp thế, mua ở đâu vậy?",
     "B|在 学校 旁边 的 商店 买 的。|zài xuéxiào pángbiān de shāngdiàn mǎi de.|Mua ở cửa hàng cạnh trường."
    ],
    "qs": [
     {
      "id": "n25-4-c1",
      "q": "衣服 是 在 哪儿 买 的？|yīfu shì zài nǎr mǎi de?|Chiếc áo mua ở đâu?",
      "o": [
       "学校 旁边 的 商店|xuéxiào pángbiān de shāngdiàn",
       "医院 旁边 的 商店|yīyuàn pángbiān de shāngdiàn",
       "网上|wǎngshang"
      ],
      "e": 1,
      "x": {
       "y": "Người thứ hai nói 在学校旁边的商店买的.",
       "n": [
        "Hội thoại không nhắc tới 医院.",
        "Hội thoại không nói mua trên mạng."
       ],
       "g": "这么 + tính từ = … thế này"
      }
     }
    ]
   },
   {
    "id": "n25-5",
    "d": "cau",
    "lines": [
     "|我 妹妹 很 喜欢 绿色， 她 的 书包 也 是 绿色 的。|wǒ mèimei hěn xǐhuan lǜsè, tā de shūbāo yě shì lǜsè de.|Em gái tôi rất thích màu xanh lá, cặp sách của nó cũng màu xanh lá."
    ],
    "qs": [
     {
      "id": "n25-5-c1",
      "q": "妹妹 的 书包 是 什么 颜色 的？|mèimei de shūbāo shì shénme yánsè de?|Cặp sách của em gái màu gì?",
      "o": [
       "绿色 的|lǜsè de",
       "红色 的|hóngsè de",
       "白色 的|báisè de"
      ],
      "e": 0,
      "x": {
       "y": "Câu nói: 她的书包也是绿色的.",
       "n": [
        "Câu nói không nhắc tới 红色.",
        "Câu nói không nhắc tới 白色."
       ],
       "g": "……色的 = màu …"
      }
     }
    ]
   },
   {
    "id": "n25-6",
    "d": "hoi",
    "lines": [
     "A|天 这么 冷， 你 怎么 穿 这么 少？|tiān zhème lěng, nǐ zěnme chuān zhème shǎo?|Trời lạnh thế này, sao bạn mặc ít thế?",
     "B|没事儿， 我 一会儿 就 回家。|méishìr, wǒ yíhuìr jiù huíjiā.|Không sao, lát nữa mình về nhà rồi."
    ],
    "qs": [
     {
      "id": "n25-6-c1",
      "q": "天气 怎么样？|tiānqì zěnmeyàng?|Thời tiết thế nào?",
      "o": [
       "很 冷|hěn lěng",
       "很 热|hěn rè",
       "下雨 了|xiàyǔ le"
      ],
      "e": 0,
      "x": {
       "y": "Người thứ nhất nói 天这么冷.",
       "n": [
        "Ngược nghĩa với 冷.",
        "Hội thoại không nói mưa."
       ],
       "g": "怎么 + động từ = sao lại …"
      }
     }
    ]
   },
   {
    "id": "n25-7",
    "d": "hoi",
    "lines": [
     "A|那 件 黑色 的 多少 钱？|nà jiàn hēisè de duōshao qián?|Chiếc màu đen kia bao nhiêu tiền?",
     "B|三百 块， 红色 的 便宜 一点儿。|sānbǎi kuài, hóngsè de piányi yìdiǎnr.|Ba trăm đồng, chiếc màu đỏ rẻ hơn một chút."
    ],
    "qs": [
     {
      "id": "n25-7-c1",
      "q": "黑色 的 衣服 多少 钱？|hēisè de yīfu duōshao qián?|Chiếc áo đen bao nhiêu tiền?",
      "o": [
       "三百 块|sānbǎi kuài",
       "三十 块|sānshí kuài",
       "一百 块|yìbǎi kuài"
      ],
      "e": 1,
      "x": {
       "y": "Người thứ hai nói 三百块.",
       "n": [
        "三十 là 30.",
        "Hội thoại không nhắc tới 一百."
       ],
       "g": "Tính từ + 一点儿 = … hơn một chút"
      }
     }
    ]
   },
   {
    "id": "n25-8",
    "d": "cau",
    "lines": [
     "|这个 颜色 不错， 你 穿 很 好看。|zhège yánsè búcuò, nǐ chuān hěn hǎokàn.|Màu này được đấy, bạn mặc rất đẹp."
    ],
    "qs": [
     {
      "id": "n25-8-c1",
      "q": "说话 人 觉得 这个 颜色 怎么样？|shuōhuàrén juéde zhège yánsè zěnmeyàng?|Người nói thấy màu này thế nào?",
      "o": [
       "不错|búcuò",
       "不 好看|bù hǎokàn",
       "太 长 了|tài cháng le"
      ],
      "e": 0,
      "x": {
       "y": "Câu nói: 这个颜色不错.",
       "n": [
        "Người nói khen, không chê.",
        "长 dùng cho độ dài, không nói về màu."
       ],
       "g": "不错 = khá tốt"
      }
     }
    ]
   },
   {
    "id": "n25-9",
    "d": "hoi",
    "lines": [
     "A|你 怎么 买 了 那么 多 衣服？|nǐ zěnme mǎi le nàme duō yīfu?|Sao bạn mua nhiều quần áo thế?",
     "B|今天 商场 的 衣服 很 便宜。|jīntiān shāngchǎng de yīfu hěn piányi.|Hôm nay quần áo ở trung tâm thương mại rất rẻ."
    ],
    "qs": [
     {
      "id": "n25-9-c1",
      "q": "今天 商场 的 衣服 怎么样？|jīntiān shāngchǎng de yīfu zěnmeyàng?|Hôm nay quần áo ở trung tâm thương mại thế nào?",
      "o": [
       "很 便宜|hěn piányi",
       "很 贵|hěn guì",
       "很 长|hěn cháng"
      ],
      "e": 1,
      "x": {
       "y": "Người thứ hai nói 很便宜.",
       "n": [
        "Ngược nghĩa.",
        "Hội thoại không nói dài."
       ],
       "g": "那么 + tính từ = … thế kia"
      }
     }
    ]
   },
   {
    "id": "n25-10",
    "d": "cau",
    "lines": [
     "|小文 今天 穿 了 一 件 白色 的 衣服 和 黑色 的 裤子。|Xiǎo Wén jīntiān chuān le yí jiàn báisè de yīfu hé hēisè de kùzi.|Hôm nay Tiểu Văn mặc áo trắng và quần đen."
    ],
    "qs": [
     {
      "id": "n25-10-c1",
      "q": "小文 的 裤子 是 什么 颜色 的？|Xiǎo Wén de kùzi shì shénme yánsè de?|Quần của Tiểu Văn màu gì?",
      "o": [
       "黑色 的|hēisè de",
       "白色 的|báisè de",
       "红色 的|hóngsè de"
      ],
      "e": 0,
      "x": {
       "y": "Câu nói: 黑色的裤子.",
       "n": [
        "白色 là màu áo.",
        "Câu nói không nhắc tới 红色."
       ],
       "g": "Nghe kỹ màu nào đi với đồ nào"
      }
     }
    ]
   }
  ]
 },
 "26": {
  "texts": [
   {
    "id": "n26-1",
    "d": "hoi",
    "lines": [
     "A|你 要 喝 咖啡 还是 喝 茶？|nǐ yào hē kāfēi háishi hē chá?|Bạn uống cà phê hay trà?",
     "B|我 不 喝 咖啡， 给 我 一 杯 绿茶 吧。|wǒ bù hē kāfēi, gěi wǒ yì bēi lǜchá ba.|Mình không uống cà phê, cho mình một cốc trà xanh."
    ],
    "qs": [
     {
      "id": "n26-1-c1",
      "q": "他 要 喝 什么？|tā yào hē shénme?|Anh ấy uống gì?",
      "o": [
       "绿茶|lǜchá",
       "咖啡|kāfēi",
       "红茶|hóngchá"
      ],
      "e": 1,
      "x": {
       "y": "Người thứ hai nói 给我一杯绿茶吧.",
       "n": [
        "Người thứ hai nói 不喝咖啡.",
        "Hội thoại không nhắc tới 红茶."
       ],
       "g": "红茶 trà đen · 绿茶 trà xanh · 奶茶 trà sữa"
      }
     }
    ]
   },
   {
    "id": "n26-2",
    "d": "cau",
    "lines": [
     "|学校 旁边 有 一 个 饭馆， 那儿 的 鱼 很 好吃。|xuéxiào pángbiān yǒu yí ge fànguǎn, nàr de yú hěn hǎochī.|Cạnh trường có một quán ăn, cá ở đó rất ngon."
    ],
    "qs": [
     {
      "id": "n26-2-c1",
      "q": "那个 饭馆 什么 好吃？|nàge fànguǎn shénme hǎochī?|Quán ăn đó món gì ngon?",
      "o": [
       "鱼|yú",
       "面条儿|miàntiáor",
       "饺子|jiǎozi"
      ],
      "e": 0,
      "x": {
       "y": "Câu nói: 那儿的鱼很好吃.",
       "n": [
        "Câu nói không nhắc tới 面条儿.",
        "Câu nói không nhắc tới 饺子."
       ],
       "g": "饭馆 = quán ăn"
      }
     }
    ]
   },
   {
    "id": "n26-3",
    "d": "hoi",
    "lines": [
     "A|我们 晚上 住 哪个 酒店？|wǒmen wǎnshang zhù nǎge jiǔdiàn?|Tối nay chúng ta ở khách sạn nào?",
     "B|住 机场 旁边 的 那个 酒店。|zhù jīchǎng pángbiān de nàge jiǔdiàn.|Ở khách sạn cạnh sân bay."
    ],
    "qs": [
     {
      "id": "n26-3-c1",
      "q": "他们 晚上 住 在 哪儿？|tāmen wǎnshang zhù zài nǎr?|Tối nay họ ở đâu?",
      "o": [
       "机场 旁边 的 酒店|jīchǎng pángbiān de jiǔdiàn",
       "学校 旁边 的 酒店|xuéxiào pángbiān de jiǔdiàn",
       "朋友 家|péngyou jiā"
      ],
      "e": 1,
      "x": {
       "y": "Người thứ hai nói 住机场旁边的那个酒店.",
       "n": [
        "Hội thoại không nhắc tới 学校.",
        "Hội thoại không nói ở nhà bạn."
       ],
       "g": "酒店 = khách sạn"
      }
     }
    ]
   },
   {
    "id": "n26-4",
    "d": "hoi",
    "lines": [
     "A|服务员， 我们 要 一 条 鱼。|fúwùyuán, wǒmen yào yì tiáo yú.|Phục vụ ơi, cho chúng tôi một con cá.",
     "B|好 的， 还 要 别的 吗？|hǎo de, hái yào bié de ma?|Vâng, anh chị còn gọi gì nữa không?"
    ],
    "qs": [
     {
      "id": "n26-4-c1",
      "q": "他们 要 了 什么？|tāmen yào le shénme?|Họ gọi gì?",
      "o": [
       "一 条 鱼|yì tiáo yú",
       "两 条 鱼|liǎng tiáo yú",
       "一 杯 茶|yì bēi chá"
      ],
      "e": 0,
      "x": {
       "y": "Người thứ nhất nói 我们要一条鱼.",
       "n": [
        "Gọi một con, không phải hai.",
        "Hội thoại không nhắc tới 茶."
       ],
       "g": "条 = con (lượng từ cho cá), sợi, chiếc (quần)"
      }
     }
    ]
   },
   {
    "id": "n26-5",
    "d": "cau",
    "lines": [
     "|我 每天 早上 都 喝 一 杯 咖啡。|wǒ měitiān zǎoshang dōu hē yì bēi kāfēi.|Sáng nào tôi cũng uống một cốc cà phê."
    ],
    "qs": [
     {
      "id": "n26-5-c1",
      "q": "说话 人 早上 喝 什么？|shuōhuàrén zǎoshang hē shénme?|Buổi sáng người nói uống gì?",
      "o": [
       "咖啡|kāfēi",
       "奶茶|nǎichá",
       "牛奶|niúnǎi"
      ],
      "e": 0,
      "x": {
       "y": "Câu nói: 喝一杯咖啡.",
       "n": [
        "Câu nói không nhắc tới 奶茶.",
        "Câu nói không nhắc tới 牛奶."
       ],
       "g": "每天……都…… = ngày nào cũng …"
      }
     }
    ]
   },
   {
    "id": "n26-6",
    "d": "hoi",
    "lines": [
     "A|这个 字 是 这样 写 吗？|zhège zì shì zhèyàng xiě ma?|Chữ này viết thế này phải không?",
     "B|不对， 不 是 这样 写 的。|bú duì, bú shì zhèyàng xiě de.|Không đúng, không phải viết thế này."
    ],
    "qs": [
     {
      "id": "n26-6-c1",
      "q": "这个 字 写 对 了 吗？|zhège zì xiě duì le ma?|Chữ này viết đúng chưa?",
      "o": [
       "写 错 了|xiě cuò le",
       "写 对 了|xiě duì le",
       "没 写|méi xiě"
      ],
      "e": 1,
      "x": {
       "y": "Người thứ hai nói 不对，不是这样写的.",
       "n": [
        "Người thứ hai nói 不对.",
        "Chữ đã được viết rồi."
       ],
       "g": "这样 = thế này · 那样 = thế kia"
      }
     }
    ]
   },
   {
    "id": "n26-7",
    "d": "hoi",
    "lines": [
     "A|你 喜欢 喝 奶茶 吗？|nǐ xǐhuan hē nǎichá ma?|Bạn thích uống trà sữa không?",
     "B|喜欢， 我 一 天 喝 两 杯。|xǐhuan, wǒ yì tiān hē liǎng bēi.|Thích, mình một ngày uống hai cốc."
    ],
    "qs": [
     {
      "id": "n26-7-c1",
      "q": "他 一 天 喝 几 杯 奶茶？|tā yì tiān hē jǐ bēi nǎichá?|Một ngày anh ấy uống mấy cốc trà sữa?",
      "o": [
       "两 杯|liǎng bēi",
       "一 杯|yì bēi",
       "三 杯|sān bēi"
      ],
      "e": 1,
      "x": {
       "y": "Người thứ hai nói 一天喝两杯.",
       "n": [
        "一 là \"một ngày\", không phải số cốc.",
        "Hội thoại không có số ba."
       ],
       "g": "一天 + động từ + số lượng: mỗi ngày …"
      }
     }
    ]
   },
   {
    "id": "n26-8",
    "d": "cau",
    "lines": [
     "|这 家 饭馆 的 菜 不 贵， 也 很 好吃。|zhè jiā fànguǎn de cài bú guì, yě hěn hǎochī.|Món ăn quán này không đắt, cũng rất ngon."
    ],
    "qs": [
     {
      "id": "n26-8-c1",
      "q": "这 家 饭馆 怎么样？|zhè jiā fànguǎn zěnmeyàng?|Quán ăn này thế nào?",
      "o": [
       "不 贵， 好吃|bú guì, hǎochī",
       "很 贵， 好吃|hěn guì, hǎochī",
       "不 贵， 不 好吃|bú guì, bù hǎochī"
      ],
      "e": 0,
      "x": {
       "y": "Câu nói: 不贵，也很好吃.",
       "n": [
        "Câu nói là 不贵.",
        "Câu nói là 很好吃."
       ],
       "g": "家 = lượng từ cho cửa hàng, quán"
      }
     }
    ]
   },
   {
    "id": "n26-9",
    "d": "hoi",
    "lines": [
     "A|红茶 和 绿茶， 你 喜欢 哪个？|hóngchá hé lǜchá, nǐ xǐhuan nǎge?|Trà đen và trà xanh, bạn thích loại nào?",
     "B|我 更 喜欢 红茶。|wǒ gèng xǐhuan hóngchá.|Mình thích trà đen hơn."
    ],
    "qs": [
     {
      "id": "n26-9-c1",
      "q": "他 更 喜欢 什么？|tā gèng xǐhuan shénme?|Anh ấy thích gì hơn?",
      "o": [
       "红茶|hóngchá",
       "绿茶|lǜchá",
       "奶茶|nǎichá"
      ],
      "e": 1,
      "x": {
       "y": "Người thứ hai nói 更喜欢红茶.",
       "n": [
        "绿茶 là lựa chọn còn lại.",
        "Hội thoại không nhắc tới 奶茶."
       ],
       "g": "更 = càng, hơn"
      }
     }
    ]
   },
   {
    "id": "n26-10",
    "d": "cau",
    "lines": [
     "|你 别 那样 说， 他 不 是 那样 的 人。|nǐ bié nàyàng shuō, tā bú shì nàyàng de rén.|Bạn đừng nói vậy, anh ấy không phải người như thế."
    ],
    "qs": [
     {
      "id": "n26-10-c1",
      "q": "说话 人 觉得 他 是 那样 的 人 吗？|shuōhuàrén juéde tā shì nàyàng de rén ma?|Người nói có nghĩ anh ấy là người như thế không?",
      "o": [
       "不 是|bú shì",
       "是|shì",
       "不 知道|bù zhīdào"
      ],
      "e": 0,
      "x": {
       "y": "Câu nói: 他不是那样的人.",
       "n": [
        "Người nói phủ định.",
        "Người nói khẳng định rõ, không phải không biết."
       ],
       "g": "别 + động từ = đừng · 那样 = như thế"
      }
     }
    ]
   }
  ]
 },
 "27": {
  "texts": [
   {
    "id": "n27-1",
    "d": "hoi",
    "lines": [
     "A|你 家 离 学校 远 吗？|nǐ jiā lí xuéxiào yuǎn ma?|Nhà bạn có xa trường không?",
     "B|不 远， 很 近， 走路 五 分钟 就 到 了。|bù yuǎn, hěn jìn, zǒulù wǔ fēnzhōng jiù dào le.|Không xa, rất gần, đi bộ năm phút là tới."
    ],
    "qs": [
     {
      "id": "n27-1-c1",
      "q": "他 家 离 学校 怎么样？|tā jiā lí xuéxiào zěnmeyàng?|Nhà anh ấy cách trường thế nào?",
      "o": [
       "很 近|hěn jìn",
       "很 远|hěn yuǎn",
       "要 坐 车|yào zuò chē"
      ],
      "e": 1,
      "x": {
       "y": "Người thứ hai nói 不远，很近.",
       "n": [
        "Ngược nghĩa.",
        "Đi bộ năm phút, không cần đi xe."
       ],
       "g": "A 离 B 远 / 近: A cách B xa / gần"
      }
     }
    ]
   },
   {
    "id": "n27-2",
    "d": "cau",
    "lines": [
     "|超市 就 在 前面， 往 前 走 就 到 了。|chāoshì jiù zài qiánmiàn, wǎng qián zǒu jiù dào le.|Siêu thị ở ngay phía trước, đi thẳng là tới."
    ],
    "qs": [
     {
      "id": "n27-2-c1",
      "q": "超市 在 哪儿？|chāoshì zài nǎr?|Siêu thị ở đâu?",
      "o": [
       "前面|qiánmiàn",
       "后面|hòumiàn",
       "外面|wàimiàn"
      ],
      "e": 0,
      "x": {
       "y": "Câu nói: 超市就在前面.",
       "n": [
        "Ngược nghĩa.",
        "Câu nói không nhắc tới 外面."
       ],
       "g": "往 + hướng + 走: đi về phía …"
      }
     }
    ]
   },
   {
    "id": "n27-3",
    "d": "hoi",
    "lines": [
     "A|请问， 洗手间 在 哪儿？|qǐngwèn, xǐshǒujiān zài nǎr?|Xin hỏi, nhà vệ sinh ở đâu?",
     "B|往 左 走， 就 在 那个 门 后面。|wǎng zuǒ zǒu, jiù zài nàge mén hòumiàn.|Đi sang trái, ở ngay sau cánh cửa kia."
    ],
    "qs": [
     {
      "id": "n27-3-c1",
      "q": "洗手间 在 哪儿？|xǐshǒujiān zài nǎr?|Nhà vệ sinh ở đâu?",
      "o": [
       "那个 门 后面|nàge mén hòumiàn",
       "那个 门 前面|nàge mén qiánmiàn",
       "楼上|lóushàng"
      ],
      "e": 1,
      "x": {
       "y": "Người thứ hai nói 就在那个门后面.",
       "n": [
        "Ở phía sau, không phải phía trước.",
        "Hội thoại không nhắc tới 楼上."
       ],
       "g": "后面 phía sau · 前面 phía trước"
      }
     }
    ]
   },
   {
    "id": "n27-4",
    "d": "cau",
    "lines": [
     "|我 的 手机 不 在 桌子 上面， 在 下面。|wǒ de shǒujī bú zài zhuōzi shàngmiàn, zài xiàmiàn.|Điện thoại của tôi không ở trên bàn, ở dưới bàn."
    ],
    "qs": [
     {
      "id": "n27-4-c1",
      "q": "说话 人 的 手机 在 哪儿？|shuōhuàrén de shǒujī zài nǎr?|Điện thoại người nói ở đâu?",
      "o": [
       "桌子 下面|zhuōzi xiàmiàn",
       "桌子 上面|zhuōzi shàngmiàn",
       "书包 里面|shūbāo lǐmiàn"
      ],
      "e": 0,
      "x": {
       "y": "Câu nói: 在下面.",
       "n": [
        "Câu nói là 不在桌子上面.",
        "Câu nói không nhắc tới 书包."
       ],
       "g": "上面 phía trên · 下面 phía dưới"
      }
     }
    ]
   },
   {
    "id": "n27-5",
    "d": "hoi",
    "lines": [
     "A|外面 冷 不 冷？|wàimiàn lěng bu lěng?|Bên ngoài có lạnh không?",
     "B|很 冷， 你 多 穿 一点儿 衣服。|hěn lěng, nǐ duō chuān yìdiǎnr yīfu.|Rất lạnh, bạn mặc thêm áo vào."
    ],
    "qs": [
     {
      "id": "n27-5-c1",
      "q": "外面 天气 怎么样？|wàimiàn tiānqì zěnmeyàng?|Thời tiết bên ngoài thế nào?",
      "o": [
       "很 冷|hěn lěng",
       "很 热|hěn rè",
       "不 冷|bù lěng"
      ],
      "e": 1,
      "x": {
       "y": "Người thứ hai nói 很冷.",
       "n": [
        "Ngược nghĩa.",
        "Người thứ hai nói 很冷."
       ],
       "g": "多 + động từ + 一点儿: … thêm một chút"
      }
     }
    ]
   },
   {
    "id": "n27-6",
    "d": "hoi",
    "lines": [
     "A|机场 离 这儿 有 多 远？|jīchǎng lí zhèr yǒu duō yuǎn?|Sân bay cách đây bao xa?",
     "B|很 远， 开车 要 一 个 小时。|hěn yuǎn, kāichē yào yí ge xiǎoshí.|Rất xa, lái xe mất một tiếng."
    ],
    "qs": [
     {
      "id": "n27-6-c1",
      "q": "开车 去 机场 要 多 长 时间？|kāichē qù jīchǎng yào duō cháng shíjiān?|Lái xe đến sân bay mất bao lâu?",
      "o": [
       "一 个 小时|yí ge xiǎoshí",
       "半 个 小时|bàn ge xiǎoshí",
       "两 个 小时|liǎng ge xiǎoshí"
      ],
      "e": 1,
      "x": {
       "y": "Người thứ hai nói 开车要一个小时.",
       "n": [
        "Không phải nửa tiếng.",
        "Không phải hai tiếng."
       ],
       "g": "多远 = bao xa · 多长时间 = bao lâu"
      }
     }
    ]
   },
   {
    "id": "n27-7",
    "d": "cau",
    "lines": [
     "|大明 坐 在 小文 后面， 王 老师 坐 在 前面。|Dàmíng zuò zài Xiǎo Wén hòumiàn, Wáng lǎoshī zuò zài qiánmiàn.|Đại Minh ngồi sau Tiểu Văn, cô Vương ngồi phía trước."
    ],
    "qs": [
     {
      "id": "n27-7-c1",
      "q": "谁 坐 在 前面？|shéi zuò zài qiánmiàn?|Ai ngồi phía trước?",
      "o": [
       "王 老师|Wáng lǎoshī",
       "大明|Dàmíng",
       "小文|Xiǎo Wén"
      ],
      "e": 0,
      "x": {
       "y": "Câu nói: 王老师坐在前面.",
       "n": [
        "Đại Minh ngồi sau Tiểu Văn.",
        "Tiểu Văn ngồi trước Đại Minh, nhưng người ngồi phía trên cùng là cô Vương."
       ],
       "g": "Nghe kỹ ai ngồi ở đâu"
      }
     }
    ]
   },
   {
    "id": "n27-8",
    "d": "hoi",
    "lines": [
     "A|你 的 钱包 在 哪儿？|nǐ de qiánbāo zài nǎr?|Ví của bạn ở đâu?",
     "B|在 书包 里面， 你 帮 我 拿 一下。|zài shūbāo lǐmiàn, nǐ bāng wǒ ná yíxià.|Ở trong cặp sách, bạn lấy giúp mình nhé."
    ],
    "qs": [
     {
      "id": "n27-8-c1",
      "q": "钱包 在 哪儿？|qiánbāo zài nǎr?|Ví ở đâu?",
      "o": [
       "书包 里面|shūbāo lǐmiàn",
       "桌子 上面|zhuōzi shàngmiàn",
       "床 下面|chuáng xiàmiàn"
      ],
      "e": 1,
      "x": {
       "y": "Người thứ hai nói 在书包里面.",
       "n": [
        "Hội thoại không nhắc tới 桌子.",
        "Hội thoại không nhắc tới 床."
       ],
       "g": "里面 bên trong · 外面 bên ngoài"
      }
     }
    ]
   },
   {
    "id": "n27-9",
    "d": "hoi",
    "lines": [
     "A|我们 往 哪儿 走？|wǒmen wǎng nǎr zǒu?|Chúng ta đi hướng nào?",
     "B|往 东 走， 医院 就 在 路口。|wǎng dōng zǒu, yīyuàn jiù zài lùkǒu.|Đi về phía đông, bệnh viện ở ngay ngã tư."
    ],
    "qs": [
     {
      "id": "n27-9-c1",
      "q": "医院 在 哪儿？|yīyuàn zài nǎr?|Bệnh viện ở đâu?",
      "o": [
       "路口|lùkǒu",
       "车站|chēzhàn",
       "学校 后面|xuéxiào hòumiàn"
      ],
      "e": 1,
      "x": {
       "y": "Người thứ hai nói 医院就在路口.",
       "n": [
        "Hội thoại không nhắc tới 车站.",
        "Hội thoại không nhắc tới 学校."
       ],
       "g": "往东走 = đi về phía đông"
      }
     }
    ]
   },
   {
    "id": "n27-10",
    "d": "cau",
    "lines": [
     "|我 家 离 公司 很 近， 我 每天 走路 去 上班。|wǒ jiā lí gōngsī hěn jìn, wǒ měitiān zǒulù qù shàngbān.|Nhà tôi gần công ty, ngày nào tôi cũng đi bộ đi làm."
    ],
    "qs": [
     {
      "id": "n27-10-c1",
      "q": "说话 人 怎么 去 上班？|shuōhuàrén zěnme qù shàngbān?|Người nói đi làm bằng cách nào?",
      "o": [
       "走路|zǒulù",
       "开车|kāichē",
       "打车|dǎchē"
      ],
      "e": 0,
      "x": {
       "y": "Câu nói: 每天走路去上班.",
       "n": [
        "Câu nói không nhắc tới 开车.",
        "Câu nói không nhắc tới 打车."
       ],
       "g": "近 = gần"
      }
     }
    ]
   }
  ]
 },
 "28": {
  "texts": [
   {
    "id": "n28-1",
    "d": "hoi",
    "lines": [
     "A|你 怎么 去 公司？|nǐ zěnme qù gōngsī?|Bạn đến công ty bằng gì?",
     "B|我 坐 地铁 去， 坐 公交车 太 慢 了。|wǒ zuò dìtiě qù, zuò gōngjiāochē tài màn le.|Mình đi tàu điện ngầm, đi xe buýt chậm quá."
    ],
    "qs": [
     {
      "id": "n28-1-c1",
      "q": "他 怎么 去 公司？|tā zěnme qù gōngsī?|Anh ấy đến công ty bằng gì?",
      "o": [
       "坐 地铁|zuò dìtiě",
       "坐 公交车|zuò gōngjiāochē",
       "开车|kāichē"
      ],
      "e": 1,
      "x": {
       "y": "Người thứ hai nói 我坐地铁去.",
       "n": [
        "Người thứ hai chê 公交车 chậm.",
        "Hội thoại không nhắc tới 开车."
       ],
       "g": "地铁 tàu điện ngầm · 公交车 xe buýt"
      }
     }
    ]
   },
   {
    "id": "n28-2",
    "d": "cau",
    "lines": [
     "|今年 放假 我 想 跟 家人 去 国外 旅游。|jīnnián fàngjià wǒ xiǎng gēn jiārén qù guówài lǚyóu.|Kỳ nghỉ năm nay tôi muốn cùng gia đình đi du lịch nước ngoài."
    ],
    "qs": [
     {
      "id": "n28-2-c1",
      "q": "说话 人 放假 想 做 什么？|shuōhuàrén fàngjià xiǎng zuò shénme?|Kỳ nghỉ người nói muốn làm gì?",
      "o": [
       "去 国外 旅游|qù guówài lǚyóu",
       "在家 休息|zài jiā xiūxi",
       "去 公司 上班|qù gōngsī shàngbān"
      ],
      "e": 0,
      "x": {
       "y": "Câu nói: 去国外旅游.",
       "n": [
        "Câu nói không nói ở nhà.",
        "Câu nói không nói đi làm."
       ],
       "g": "旅游 = du lịch"
      }
     }
    ]
   },
   {
    "id": "n28-3",
    "d": "hoi",
    "lines": [
     "A|你 什么 时候 出门？|nǐ shénme shíhou chūmén?|Khi nào bạn ra khỏi nhà?",
     "B|吃 了 早饭 就 出门。|chī le zǎofàn jiù chūmén.|Ăn sáng xong là đi."
    ],
    "qs": [
     {
      "id": "n28-3-c1",
      "q": "他 什么 时候 出门？|tā shénme shíhou chūmén?|Khi nào anh ấy ra khỏi nhà?",
      "o": [
       "吃 了 早饭|chī le zǎofàn",
       "吃 了 午饭|chī le wǔfàn",
       "晚上|wǎnshang"
      ],
      "e": 1,
      "x": {
       "y": "Người thứ hai nói 吃了早饭就出门.",
       "n": [
        "午饭 là bữa trưa.",
        "Hội thoại không nhắc tới 晚上."
       ],
       "g": "……了……就……: xong … là …"
      }
     }
    ]
   },
   {
    "id": "n28-4",
    "d": "hoi",
    "lines": [
     "A|小文， 你 下来 一下！|Xiǎo Wén, nǐ xiàlai yíxià!|Tiểu Văn, xuống đây một chút!",
     "B|好， 我 马上 下去。|hǎo, wǒ mǎshàng xiàqu.|Được, mình xuống ngay."
    ],
    "qs": [
     {
      "id": "n28-4-c1",
      "q": "小文 要 做 什么？|Xiǎo Wén yào zuò shénme?|Tiểu Văn sẽ làm gì?",
      "o": [
       "下 楼|xià lóu",
       "上 楼|shàng lóu",
       "出国|chūguó"
      ],
      "e": 1,
      "x": {
       "y": "Tiểu Văn nói 我马上下去.",
       "n": [
        "Ngược hướng.",
        "Hội thoại không nhắc tới 出国."
       ],
       "g": "下来 xuống (về phía người nói) · 下去 xuống (rời người nói)"
      }
     }
    ]
   },
   {
    "id": "n28-5",
    "d": "cau",
    "lines": [
     "|我 哥哥 明年 要 出国 学习。|wǒ gēge míngnián yào chūguó xuéxí.|Năm sau anh trai tôi sẽ đi du học."
    ],
    "qs": [
     {
      "id": "n28-5-c1",
      "q": "哥哥 明年 要 做 什么？|gēge míngnián yào zuò shénme?|Năm sau anh trai sẽ làm gì?",
      "o": [
       "出国 学习|chūguó xuéxí",
       "出国 旅游|chūguó lǚyóu",
       "去 北京 工作|qù Běijīng gōngzuò"
      ],
      "e": 0,
      "x": {
       "y": "Câu nói: 出国学习.",
       "n": [
        "Đi học, không phải đi du lịch.",
        "Câu nói không nhắc tới 北京."
       ],
       "g": "出国 = ra nước ngoài"
      }
     }
    ]
   },
   {
    "id": "n28-6",
    "d": "hoi",
    "lines": [
     "A|这儿 有 去 机场 的 公交车 吗？|zhèr yǒu qù jīchǎng de gōngjiāochē ma?|Ở đây có xe buýt đi sân bay không?",
     "B|没有， 你 坐 地铁 吧， 很 快。|méiyǒu, nǐ zuò dìtiě ba, hěn kuài.|Không có, bạn đi tàu điện ngầm đi, nhanh lắm."
    ],
    "qs": [
     {
      "id": "n28-6-c1",
      "q": "去 机场 坐 什么 好？|qù jīchǎng zuò shénme hǎo?|Đến sân bay nên đi bằng gì?",
      "o": [
       "地铁|dìtiě",
       "公交车|gōngjiāochē",
       "出租车|chūzūchē"
      ],
      "e": 1,
      "x": {
       "y": "Người thứ hai nói 你坐地铁吧.",
       "n": [
        "Không có xe buýt đi sân bay.",
        "Hội thoại không nhắc tới 出租车."
       ],
       "g": "……吧 = … đi (khuyên)"
      }
     }
    ]
   },
   {
    "id": "n28-7",
    "d": "hoi",
    "lines": [
     "A|你 过来 一下， 好 吗？|nǐ guòlai yíxià, hǎo ma?|Bạn lại đây một chút được không?",
     "B|等 一下， 我 马上 过去。|děng yíxià, wǒ mǎshàng guòqu.|Đợi chút, mình qua ngay."
    ],
    "qs": [
     {
      "id": "n28-7-c1",
      "q": "他 什么 时候 过去？|tā shénme shíhou guòqu?|Khi nào anh ấy qua?",
      "o": [
       "马上|mǎshàng",
       "明天|míngtiān",
       "不 过去|bú guòqu"
      ],
      "e": 1,
      "x": {
       "y": "Người thứ hai nói 我马上过去.",
       "n": [
        "Hội thoại không nhắc tới 明天.",
        "Người thứ hai đồng ý qua."
       ],
       "g": "过来 lại đây · 过去 qua đó"
      }
     }
    ]
   },
   {
    "id": "n28-8",
    "d": "cau",
    "lines": [
     "|坐 公交车 去 那儿 要 一 个 多 小时。|zuò gōngjiāochē qù nàr yào yí ge duō xiǎoshí.|Đi xe buýt đến đó mất hơn một tiếng."
    ],
    "qs": [
     {
      "id": "n28-8-c1",
      "q": "坐 公交车 去 那儿 要 多 长 时间？|zuò gōngjiāochē qù nàr yào duō cháng shíjiān?|Đi xe buýt đến đó mất bao lâu?",
      "o": [
       "一 个 多 小时|yí ge duō xiǎoshí",
       "半 个 小时|bàn ge xiǎoshí",
       "两 个 小时|liǎng ge xiǎoshí"
      ],
      "e": 0,
      "x": {
       "y": "Câu nói: 一个多小时.",
       "n": [
        "Không phải nửa tiếng.",
        "Không phải hai tiếng."
       ],
       "g": "Số + 个 + 多 + 小时 = hơn … tiếng"
      }
     }
    ]
   },
   {
    "id": "n28-9",
    "d": "hoi",
    "lines": [
     "A|你 去 过 哪些 国家 旅游？|nǐ qù guo nǎxiē guójiā lǚyóu?|Bạn đã đi du lịch những nước nào?",
     "B|我 还 没 出 过 国 呢。|wǒ hái méi chū guo guó ne.|Mình vẫn chưa ra nước ngoài lần nào."
    ],
    "qs": [
     {
      "id": "n28-9-c1",
      "q": "他 去 过 国外 吗？|tā qù guo guówài ma?|Anh ấy đã đi nước ngoài chưa?",
      "o": [
       "没 去 过|méi qù guo",
       "去 过 一 次|qù guo yí cì",
       "去 过 很 多 次|qù guo hěn duō cì"
      ],
      "e": 1,
      "x": {
       "y": "Người thứ hai nói 还没出过国呢.",
       "n": [
        "Người thứ hai chưa đi lần nào.",
        "Người thứ hai chưa đi lần nào."
       ],
       "g": "还没……过……呢 = vẫn chưa từng …"
      }
     }
    ]
   },
   {
    "id": "n28-10",
    "d": "cau",
    "lines": [
     "|山 上 很 漂亮， 我们 走 上去 吧。|shān shang hěn piàoliang, wǒmen zǒu shàngqu ba.|Trên núi rất đẹp, chúng ta đi bộ lên đi."
    ],
    "qs": [
     {
      "id": "n28-10-c1",
      "q": "说话 人 想 怎么 上 山？|shuōhuàrén xiǎng zěnme shàng shān?|Người nói muốn lên núi bằng cách nào?",
      "o": [
       "走 上去|zǒu shàngqu",
       "坐 车 上去|zuò chē shàngqu",
       "不 想 上去|bù xiǎng shàngqu"
      ],
      "e": 0,
      "x": {
       "y": "Câu nói: 我们走上去吧.",
       "n": [
        "Câu nói không nhắc tới xe.",
        "Người nói muốn lên."
       ],
       "g": "上去 = đi lên (rời người nói)"
      }
     }
    ]
   }
  ]
 },
 "29": {
  "texts": [
   {
    "id": "n29-1",
    "d": "hoi",
    "lines": [
     "A|你 喜欢 什么 运动？|nǐ xǐhuan shénme yùndòng?|Bạn thích môn thể thao nào?",
     "B|我 喜欢 打 篮球， 也 喜欢 游泳。|wǒ xǐhuan dǎ lánqiú, yě xǐhuan yóuyǒng.|Mình thích chơi bóng rổ, cũng thích bơi."
    ],
    "qs": [
     {
      "id": "n29-1-c1",
      "q": "他 喜欢 什么 运动？|tā xǐhuan shénme yùndòng?|Anh ấy thích môn thể thao nào?",
      "o": [
       "篮球 和 游泳|lánqiú hé yóuyǒng",
       "足球 和 游泳|zúqiú hé yóuyǒng",
       "篮球 和 跑步|lánqiú hé pǎobù"
      ],
      "e": 1,
      "x": {
       "y": "Người thứ hai nói 打篮球，也喜欢游泳.",
       "n": [
        "Bóng rổ, không phải bóng đá.",
        "Bơi, không phải chạy bộ."
       ],
       "g": "运动 = thể thao, vận động"
      }
     }
    ]
   },
   {
    "id": "n29-2",
    "d": "cau",
    "lines": [
     "|我 每天 早上 跑步 半 个 小时。|wǒ měitiān zǎoshang pǎobù bàn ge xiǎoshí.|Sáng nào tôi cũng chạy bộ nửa tiếng."
    ],
    "qs": [
     {
      "id": "n29-2-c1",
      "q": "说话 人 每天 早上 做 什么？|shuōhuàrén měitiān zǎoshang zuò shénme?|Sáng nào người nói cũng làm gì?",
      "o": [
       "跑步|pǎobù",
       "游泳|yóuyǒng",
       "踢 足球|tī zúqiú"
      ],
      "e": 0,
      "x": {
       "y": "Câu nói: 每天早上跑步.",
       "n": [
        "Câu nói không nhắc tới 游泳.",
        "Câu nói không nhắc tới 足球."
       ],
       "g": "跑步 = chạy bộ"
      }
     }
    ]
   },
   {
    "id": "n29-3",
    "d": "hoi",
    "lines": [
     "A|你 汉语 说 得 真 好！|nǐ Hànyǔ shuō de zhēn hǎo!|Bạn nói tiếng Trung giỏi thật!",
     "B|谢谢， 我 学 了 两 年 了。|xièxie, wǒ xué le liǎng nián le.|Cảm ơn, mình học được hai năm rồi."
    ],
    "qs": [
     {
      "id": "n29-3-c1",
      "q": "他 学 汉语 多 长 时间 了？|tā xué Hànyǔ duō cháng shíjiān le?|Anh ấy học tiếng Trung bao lâu rồi?",
      "o": [
       "两 年|liǎng nián",
       "两 个 月|liǎng ge yuè",
       "一 年|yì nián"
      ],
      "e": 1,
      "x": {
       "y": "Người thứ hai nói 学了两年了.",
       "n": [
        "Năm, không phải tháng.",
        "Hai năm, không phải một năm."
       ],
       "g": "Động từ + 得 + 很 / 真 + tính từ: làm … thế nào"
      }
     }
    ]
   },
   {
    "id": "n29-4",
    "d": "hoi",
    "lines": [
     "A|这些 题 你 做 完 了 吗？|zhèxiē tí nǐ zuò wán le ma?|Những câu này bạn làm xong chưa?",
     "B|还 没 做 完， 还有 三 个。|hái méi zuò wán, hái yǒu sān ge.|Chưa làm xong, còn ba câu."
    ],
    "qs": [
     {
      "id": "n29-4-c1",
      "q": "还有 几 个 题 没 做？|hái yǒu jǐ ge tí méi zuò?|Còn mấy câu chưa làm?",
      "o": [
       "三 个|sān ge",
       "两 个|liǎng ge",
       "五 个|wǔ ge"
      ],
      "e": 1,
      "x": {
       "y": "Người thứ hai nói 还有三个.",
       "n": [
        "Hội thoại không có số hai.",
        "Hội thoại không có số năm."
       ],
       "g": "Động từ + 完 = làm xong"
      }
     }
    ]
   },
   {
    "id": "n29-5",
    "d": "cau",
    "lines": [
     "|我 妹妹 很 喜欢 跳舞， 她 从小 就 学 跳舞。|wǒ mèimei hěn xǐhuan tiàowǔ, tā cóngxiǎo jiù xué tiàowǔ.|Em gái tôi rất thích nhảy, nó học nhảy từ nhỏ."
    ],
    "qs": [
     {
      "id": "n29-5-c1",
      "q": "妹妹 从小 学 什么？|mèimei cóngxiǎo xué shénme?|Từ nhỏ em gái học gì?",
      "o": [
       "跳舞|tiàowǔ",
       "唱歌|chànggē",
       "游泳|yóuyǒng"
      ],
      "e": 0,
      "x": {
       "y": "Câu nói: 从小就学跳舞.",
       "n": [
        "Câu nói không nhắc tới 唱歌.",
        "Câu nói không nhắc tới 游泳."
       ],
       "g": "跳舞 = nhảy múa · 从小 = từ nhỏ"
      }
     }
    ]
   },
   {
    "id": "n29-6",
    "d": "hoi",
    "lines": [
     "A|下午 我们 去 踢 足球， 好 吗？|xiàwǔ wǒmen qù tī zúqiú, hǎo ma?|Chiều mình đi đá bóng nhé?",
     "B|不 去 了， 今天 太 热 了。|bú qù le, jīntiān tài rè le.|Thôi không đi, hôm nay nóng quá."
    ],
    "qs": [
     {
      "id": "n29-6-c1",
      "q": "今天 天气 怎么样？|jīntiān tiānqì zěnmeyàng?|Hôm nay thời tiết thế nào?",
      "o": [
       "太 热 了|tài rè le",
       "太 冷 了|tài lěng le",
       "下雨 了|xiàyǔ le"
      ],
      "e": 1,
      "x": {
       "y": "Người thứ hai nói 今天太热了.",
       "n": [
        "Ngược nghĩa.",
        "Hội thoại không nói mưa."
       ],
       "g": "踢足球 đá bóng · 打篮球 chơi bóng rổ"
      }
     }
    ]
   },
   {
    "id": "n29-7",
    "d": "hoi",
    "lines": [
     "A|你 会 游泳 吗？|nǐ huì yóuyǒng ma?|Bạn biết bơi không?",
     "B|会， 我 一 个 星期 游 三 次。|huì, wǒ yí ge xīngqī yóu sān cì.|Biết, mình bơi một tuần ba lần."
    ],
    "qs": [
     {
      "id": "n29-7-c1",
      "q": "他 一 个 星期 游 几 次？|tā yí ge xīngqī yóu jǐ cì?|Một tuần anh ấy bơi mấy lần?",
      "o": [
       "三 次|sān cì",
       "一 次|yí cì",
       "七 次|qī cì"
      ],
      "e": 1,
      "x": {
       "y": "Người thứ hai nói 一个星期游三次.",
       "n": [
        "一 là \"một tuần\", không phải số lần.",
        "Hội thoại không có số bảy."
       ],
       "g": "游 = bơi · 游泳 = bơi lội"
      }
     }
    ]
   },
   {
    "id": "n29-8",
    "d": "cau",
    "lines": [
     "|大明 跑 得 很 快， 他 是 我们 班 第 一 名。|Dàmíng pǎo de hěn kuài, tā shì wǒmen bān dì yī míng.|Đại Minh chạy rất nhanh, cậu ấy đứng thứ nhất lớp tôi."
    ],
    "qs": [
     {
      "id": "n29-8-c1",
      "q": "大明 跑 得 怎么样？|Dàmíng pǎo de zěnmeyàng?|Đại Minh chạy thế nào?",
      "o": [
       "很 快|hěn kuài",
       "很 慢|hěn màn",
       "不 快|bú kuài"
      ],
      "e": 0,
      "x": {
       "y": "Câu nói: 跑得很快.",
       "n": [
        "Ngược nghĩa.",
        "Câu nói là 很快."
       ],
       "g": "第一名 = hạng nhất"
      }
     }
    ]
   },
   {
    "id": "n29-9",
    "d": "hoi",
    "lines": [
     "A|电影 几 点 完？|diànyǐng jǐ diǎn wán?|Mấy giờ phim kết thúc?",
     "B|十 点 半， 完 了 我们 一起 回家。|shí diǎn bàn, wán le wǒmen yìqǐ huíjiā.|Mười giờ rưỡi, xong rồi mình cùng về."
    ],
    "qs": [
     {
      "id": "n29-9-c1",
      "q": "电影 几 点 完？|diànyǐng jǐ diǎn wán?|Mấy giờ phim kết thúc?",
      "o": [
       "十 点 半|shí diǎn bàn",
       "十 点|shí diǎn",
       "九 点 半|jiǔ diǎn bàn"
      ],
      "e": 1,
      "x": {
       "y": "Người thứ hai nói 十点半.",
       "n": [
        "Có 半, không phải mười giờ đúng.",
        "九 jiǔ là chín."
       ],
       "g": "完 = xong, hết"
      }
     }
    ]
   },
   {
    "id": "n29-10",
    "d": "cau",
    "lines": [
     "|运动 对 身体 好， 你 也 跟 我 一起 去 吧。|yùndòng duì shēntǐ hǎo, nǐ yě gēn wǒ yìqǐ qù ba.|Vận động tốt cho sức khỏe, bạn cũng đi cùng tôi đi."
    ],
    "qs": [
     {
      "id": "n29-10-c1",
      "q": "说话 人 觉得 运动 怎么样？|shuōhuàrén juéde yùndòng zěnmeyàng?|Người nói thấy vận động thế nào?",
      "o": [
       "对 身体 好|duì shēntǐ hǎo",
       "太 累 了|tài lèi le",
       "没意思|méi yìsi"
      ],
      "e": 0,
      "x": {
       "y": "Câu nói: 运动对身体好.",
       "n": [
        "Câu nói không nói mệt.",
        "Câu nói không nói chán."
       ],
       "g": "A 对 B 好 = A tốt cho B"
      }
     }
    ]
   }
  ]
 },
 "30": {
  "texts": [
   {
    "id": "n30-1",
    "d": "hoi",
    "lines": [
     "A|你 怎么 了？|nǐ zěnme le?|Bạn sao thế?",
     "B|我 头 疼， 有点儿 不 舒服。|wǒ tóu téng, yǒudiǎnr bù shūfu.|Mình đau đầu, hơi khó chịu."
    ],
    "qs": [
     {
      "id": "n30-1-c1",
      "q": "他 哪儿 不 舒服？|tā nǎr bù shūfu?|Anh ấy khó chịu ở đâu?",
      "o": [
       "头 疼|tóu téng",
       "眼睛 疼|yǎnjing téng",
       "手 疼|shǒu téng"
      ],
      "e": 1,
      "x": {
       "y": "Người thứ hai nói 我头疼.",
       "n": [
        "Hội thoại không nhắc tới 眼睛.",
        "Hội thoại không nhắc tới 手."
       ],
       "g": "疼 = đau · 舒服 = dễ chịu"
      }
     }
    ]
   },
   {
    "id": "n30-2",
    "d": "cau",
    "lines": [
     "|因为 下雨， 所以 我们 今天 不 去 踢 足球 了。|yīnwèi xiàyǔ, suǒyǐ wǒmen jīntiān bú qù tī zúqiú le.|Vì trời mưa nên hôm nay chúng tôi không đi đá bóng nữa."
    ],
    "qs": [
     {
      "id": "n30-2-c1",
      "q": "他们 为什么 不 去 踢 足球？|tāmen wèishénme bú qù tī zúqiú?|Vì sao họ không đi đá bóng?",
      "o": [
       "因为 下雨|yīnwèi xiàyǔ",
       "因为 太 热|yīnwèi tài rè",
       "因为 生病 了|yīnwèi shēngbìng le"
      ],
      "e": 0,
      "x": {
       "y": "Câu nói: 因为下雨.",
       "n": [
        "Câu nói không nói nóng.",
        "Câu nói không nói ốm."
       ],
       "g": "因为……，所以…… = vì … nên …"
      }
     }
    ]
   },
   {
    "id": "n30-3",
    "d": "hoi",
    "lines": [
     "A|你 为什么 没 来 上课？|nǐ wèishénme méi lái shàngkè?|Sao bạn không đến lớp?",
     "B|我 生病 了， 去 医院 看病 了。|wǒ shēngbìng le, qù yīyuàn kànbìng le.|Mình bị ốm, đi bệnh viện khám rồi."
    ],
    "qs": [
     {
      "id": "n30-3-c1",
      "q": "他 为什么 没 来 上课？|tā wèishénme méi lái shàngkè?|Vì sao anh ấy không đến lớp?",
      "o": [
       "生病 了|shēngbìng le",
       "去 旅游 了|qù lǚyóu le",
       "去 上班 了|qù shàngbān le"
      ],
      "e": 1,
      "x": {
       "y": "Người thứ hai nói 我生病了.",
       "n": [
        "Hội thoại không nói du lịch.",
        "Hội thoại không nói đi làm."
       ],
       "g": "为什么 = tại sao"
      }
     }
    ]
   },
   {
    "id": "n30-4",
    "d": "hoi",
    "lines": [
     "A|药店 在 哪儿？|yàodiàn zài nǎr?|Hiệu thuốc ở đâu?",
     "B|在 医院 旁边， 离 这儿 不 远。|zài yīyuàn pángbiān, lí zhèr bù yuǎn.|Ở cạnh bệnh viện, cách đây không xa."
    ],
    "qs": [
     {
      "id": "n30-4-c1",
      "q": "药店 在 哪儿？|yàodiàn zài nǎr?|Hiệu thuốc ở đâu?",
      "o": [
       "医院 旁边|yīyuàn pángbiān",
       "学校 旁边|xuéxiào pángbiān",
       "超市 旁边|chāoshì pángbiān"
      ],
      "e": 1,
      "x": {
       "y": "Người thứ hai nói 在医院旁边.",
       "n": [
        "Hội thoại không nhắc tới 学校.",
        "Hội thoại không nhắc tới 超市."
       ],
       "g": "药 thuốc · 药店 hiệu thuốc"
      }
     }
    ]
   },
   {
    "id": "n30-5",
    "d": "cau",
    "lines": [
     "|我 哥哥 个子 很 高， 比 我 高 很 多。|wǒ gēge gèzi hěn gāo, bǐ wǒ gāo hěn duō.|Anh trai tôi rất cao, cao hơn tôi nhiều."
    ],
    "qs": [
     {
      "id": "n30-5-c1",
      "q": "谁 的 个子 高？|shéi de gèzi gāo?|Ai cao hơn?",
      "o": [
       "哥哥|gēge",
       "说话 人|shuōhuàrén",
       "一样 高|yíyàng gāo"
      ],
      "e": 0,
      "x": {
       "y": "Câu nói: 哥哥……比我高很多.",
       "n": [
        "Người nói thấp hơn.",
        "Câu nói so sánh, không phải bằng nhau."
       ],
       "g": "个子 = vóc dáng, chiều cao · A 比 B 高 = A cao hơn B"
      }
     }
    ]
   },
   {
    "id": "n30-6",
    "d": "hoi",
    "lines": [
     "A|这个 药 一 天 吃 几 次？|zhège yào yì tiān chī jǐ cì?|Thuốc này một ngày uống mấy lần?",
     "B|一 天 三 次， 饭 后 吃。|yì tiān sān cì, fàn hòu chī.|Một ngày ba lần, uống sau bữa ăn."
    ],
    "qs": [
     {
      "id": "n30-6-c1",
      "q": "这个 药 一 天 吃 几 次？|zhège yào yì tiān chī jǐ cì?|Thuốc này một ngày uống mấy lần?",
      "o": [
       "三 次|sān cì",
       "两 次|liǎng cì",
       "一 次|yí cì"
      ],
      "e": 1,
      "x": {
       "y": "Người thứ hai nói 一天三次.",
       "n": [
        "Hội thoại không có số hai.",
        "一 là \"một ngày\", không phải số lần."
       ],
       "g": "Tiếng Trung nói 吃药 (ăn thuốc) = uống thuốc"
      }
     }
    ]
   },
   {
    "id": "n30-7",
    "d": "hoi",
    "lines": [
     "A|你 的 眼睛 怎么 了？|nǐ de yǎnjing zěnme le?|Mắt bạn sao thế?",
     "B|有点儿 疼， 我 昨天 睡觉 太 晚 了。|yǒudiǎnr téng, wǒ zuótiān shuìjiào tài wǎn le.|Hơi đau, hôm qua mình ngủ muộn quá."
    ],
    "qs": [
     {
      "id": "n30-7-c1",
      "q": "他 的 眼睛 怎么 了？|tā de yǎnjing zěnme le?|Mắt anh ấy bị sao?",
      "o": [
       "有点儿 疼|yǒudiǎnr téng",
       "很 好|hěn hǎo",
       "看 不 见|kàn bu jiàn"
      ],
      "e": 1,
      "x": {
       "y": "Người thứ hai nói 有点儿疼.",
       "n": [
        "Mắt đang đau, không phải bình thường.",
        "Hội thoại không nói không nhìn thấy."
       ],
       "g": "眼睛 = mắt"
      }
     }
    ]
   },
   {
    "id": "n30-8",
    "d": "cau",
    "lines": [
     "|因为 天气 太 冷， 所以 很 多 人 生病 了。|yīnwèi tiānqì tài lěng, suǒyǐ hěn duō rén shēngbìng le.|Vì trời lạnh quá nên nhiều người bị ốm."
    ],
    "qs": [
     {
      "id": "n30-8-c1",
      "q": "很 多 人 为什么 生病 了？|hěn duō rén wèishénme shēngbìng le?|Vì sao nhiều người bị ốm?",
      "o": [
       "天气 太 冷|tiānqì tài lěng",
       "天气 太 热|tiānqì tài rè",
       "工作 太 累|gōngzuò tài lèi"
      ],
      "e": 0,
      "x": {
       "y": "Câu nói: 因为天气太冷.",
       "n": [
        "Ngược nghĩa.",
        "Câu nói không nhắc tới công việc."
       ],
       "g": "所以 = cho nên"
      }
     }
    ]
   },
   {
    "id": "n30-9",
    "d": "hoi",
    "lines": [
     "A|你 身体 不 舒服， 为什么 还 来 上班？|nǐ shēntǐ bù shūfu, wèishénme hái lái shàngbān?|Bạn không khỏe, sao còn đi làm?",
     "B|今天 有 一 个 很 重要 的 会。|jīntiān yǒu yí ge hěn zhòngyào de huì.|Hôm nay có một cuộc họp rất quan trọng."
    ],
    "qs": [
     {
      "id": "n30-9-c1",
      "q": "他 为什么 来 上班？|tā wèishénme lái shàngbān?|Vì sao anh ấy đi làm?",
      "o": [
       "有 重要 的 会|yǒu zhòngyào de huì",
       "不 想 休息|bù xiǎng xiūxi",
       "身体 很 好|shēntǐ hěn hǎo"
      ],
      "e": 1,
      "x": {
       "y": "Người thứ hai nói 今天有一个很重要的会.",
       "n": [
        "Hội thoại không nói không muốn nghỉ.",
        "Người thứ hai đang không khỏe."
       ],
       "g": "会 = cuộc họp (开会 = họp)"
      }
     }
    ]
   },
   {
    "id": "n30-10",
    "d": "cau",
    "lines": [
     "|我 吃 了 药， 现在 舒服 多 了。|wǒ chī le yào, xiànzài shūfu duō le.|Tôi uống thuốc rồi, giờ dễ chịu hơn nhiều."
    ],
    "qs": [
     {
      "id": "n30-10-c1",
      "q": "说话 人 现在 怎么样？|shuōhuàrén xiànzài zěnmeyàng?|Bây giờ người nói thế nào?",
      "o": [
       "舒服 多 了|shūfu duō le",
       "还 很 疼|hái hěn téng",
       "想 去 医院|xiǎng qù yīyuàn"
      ],
      "e": 0,
      "x": {
       "y": "Câu nói: 现在舒服多了.",
       "n": [
        "Câu nói không nói còn đau.",
        "Câu nói không nói muốn đi viện."
       ],
       "g": "Tính từ + 多了 = … hơn nhiều"
      }
     }
    ]
   }
  ]
 },
 "31": {
  "texts": [
   {
    "id": "n31-1",
    "d": "hoi",
    "lines": [
     "A|快要 过年 了， 你 回家 吗？|kuàiyào guònián le, nǐ huíjiā ma?|Sắp Tết rồi, bạn có về nhà không?",
     "B|回， 我 已经 买 好 火车 票 了。|huí, wǒ yǐjīng mǎi hǎo huǒchē piào le.|Về, mình đã mua vé tàu rồi."
    ],
    "qs": [
     {
      "id": "n31-1-c1",
      "q": "他 买 了 什么？|tā mǎi le shénme?|Anh ấy đã mua gì?",
      "o": [
       "火车 票|huǒchē piào",
       "飞机 票|fēijī piào",
       "手表|shǒubiǎo"
      ],
      "e": 1,
      "x": {
       "y": "Người thứ hai nói 买好火车票了.",
       "n": [
        "Vé tàu, không phải vé máy bay.",
        "Hội thoại không nhắc tới 手表."
       ],
       "g": "快要……了 = sắp … rồi · 已经……了 = đã … rồi"
      }
     }
    ]
   },
   {
    "id": "n31-2",
    "d": "cau",
    "lines": [
     "|我 每 周 去 两 次 图书馆。|wǒ měi zhōu qù liǎng cì túshūguǎn.|Mỗi tuần tôi đến thư viện hai lần."
    ],
    "qs": [
     {
      "id": "n31-2-c1",
      "q": "说话 人 每 周 去 几 次 图书馆？|shuōhuàrén měi zhōu qù jǐ cì túshūguǎn?|Mỗi tuần người nói đến thư viện mấy lần?",
      "o": [
       "两 次|liǎng cì",
       "一 次|yí cì",
       "三 次|sān cì"
      ],
      "e": 0,
      "x": {
       "y": "Câu nói: 每周去两次.",
       "n": [
        "Câu nói không có số một.",
        "Câu nói không có số ba."
       ],
       "g": "每 = mỗi · 周 = tuần"
      }
     }
    ]
   },
   {
    "id": "n31-3",
    "d": "hoi",
    "lines": [
     "A|新年 快乐！|xīnnián kuàilè!|Chúc mừng năm mới!",
     "B|新年 快乐！ 你 什么 时候 来 我 家 玩儿？|xīnnián kuàilè! nǐ shénme shíhou lái wǒ jiā wánr?|Chúc mừng năm mới! Khi nào bạn đến nhà mình chơi?"
    ],
    "qs": [
     {
      "id": "n31-3-c1",
      "q": "第 二 个 人 请 他 做 什么？|dì èr ge rén qǐng tā zuò shénme?|Người thứ hai mời anh ấy làm gì?",
      "o": [
       "来 家里 玩儿|lái jiālǐ wánr",
       "一起 吃饭|yìqǐ chīfàn",
       "去 旅游|qù lǚyóu"
      ],
      "e": 1,
      "x": {
       "y": "Người thứ hai hỏi 什么时候来我家玩儿.",
       "n": [
        "Hội thoại không nhắc tới ăn cơm.",
        "Hội thoại không nhắc tới du lịch."
       ],
       "g": "快乐 = vui vẻ · 新年快乐 = chúc mừng năm mới"
      }
     }
    ]
   },
   {
    "id": "n31-4",
    "d": "hoi",
    "lines": [
     "A|你 的 手表 真 漂亮， 多少 钱？|nǐ de shǒubiǎo zhēn piàoliang, duōshao qián?|Đồng hồ của bạn đẹp thật, bao nhiêu tiền?",
     "B|一 万 块， 是 我 丈夫 送 的。|yí wàn kuài, shì wǒ zhàngfu sòng de.|Mười nghìn đồng, chồng mình tặng."
    ],
    "qs": [
     {
      "id": "n31-4-c1",
      "q": "这 块 手表 多少 钱？|zhè kuài shǒubiǎo duōshao qián?|Chiếc đồng hồ này bao nhiêu tiền?",
      "o": [
       "一 万 块|yí wàn kuài",
       "一 千 块|yì qiān kuài",
       "十 万 块|shí wàn kuài"
      ],
      "e": 1,
      "x": {
       "y": "Người thứ hai nói 一万块.",
       "n": [
        "一千 là 1000.",
        "十万 là 100000."
       ],
       "g": "万 = vạn (10000) · 千 = nghìn"
      }
     }
    ]
   },
   {
    "id": "n31-5",
    "d": "cau",
    "lines": [
     "|现在 已经 十一 点 了， 你 快 睡觉 吧。|xiànzài yǐjīng shíyī diǎn le, nǐ kuài shuìjiào ba.|Bây giờ đã mười một giờ rồi, con mau đi ngủ đi."
    ],
    "qs": [
     {
      "id": "n31-5-c1",
      "q": "现在 几 点 了？|xiànzài jǐ diǎn le?|Bây giờ mấy giờ rồi?",
      "o": [
       "十一 点|shíyī diǎn",
       "十 点|shí diǎn",
       "十二 点|shí'èr diǎn"
      ],
      "e": 0,
      "x": {
       "y": "Câu nói: 已经十一点了.",
       "n": [
        "Không phải mười giờ.",
        "Không phải mười hai giờ."
       ],
       "g": "快 + động từ + 吧 = mau … đi"
      }
     }
    ]
   },
   {
    "id": "n31-6",
    "d": "hoi",
    "lines": [
     "A|你 经常 来 这个 饭馆 吗？|nǐ jīngcháng lái zhège fànguǎn ma?|Bạn hay đến quán này không?",
     "B|是 啊， 我 每 个 星期 都 来。|shì a, wǒ měi ge xīngqī dōu lái.|Đúng vậy, tuần nào mình cũng đến."
    ],
    "qs": [
     {
      "id": "n31-6-c1",
      "q": "他 经常 来 这个 饭馆 吗？|tā jīngcháng lái zhège fànguǎn ma?|Anh ấy có hay đến quán này không?",
      "o": [
       "每 个 星期 都 来|měi ge xīngqī dōu lái",
       "第 一 次 来|dì yī cì lái",
       "很 少 来|hěn shǎo lái"
      ],
      "e": 1,
      "x": {
       "y": "Người thứ hai nói 每个星期都来.",
       "n": [
        "Không phải lần đầu.",
        "Ngược nghĩa với 经常."
       ],
       "g": "经常 = thường xuyên"
      }
     }
    ]
   },
   {
    "id": "n31-7",
    "d": "hoi",
    "lines": [
     "A|电影 快要 开始 了， 他们 怎么 还 没 来？|diànyǐng kuàiyào kāishǐ le, tāmen zěnme hái méi lái?|Phim sắp bắt đầu rồi, sao họ vẫn chưa đến?",
     "B|他们 已经 在 路上 了。|tāmen yǐjīng zài lùshang le.|Họ đang trên đường rồi."
    ],
    "qs": [
     {
      "id": "n31-7-c1",
      "q": "他们 现在 在 哪儿？|tāmen xiànzài zài nǎr?|Bây giờ họ ở đâu?",
      "o": [
       "路上|lùshang",
       "电影院|diànyǐngyuàn",
       "家里|jiālǐ"
      ],
      "e": 1,
      "x": {
       "y": "Người thứ hai nói 已经在路上了.",
       "n": [
        "Họ chưa tới rạp.",
        "Họ đã ra khỏi nhà."
       ],
       "g": "还没 = vẫn chưa"
      }
     }
    ]
   },
   {
    "id": "n31-8",
    "d": "cau",
    "lines": [
     "|过年 的 时候， 我们 家 每 个 人 都 很 快乐。|guònián de shíhou, wǒmen jiā měi ge rén dōu hěn kuàilè.|Dịp Tết, mọi người trong nhà tôi đều rất vui."
    ],
    "qs": [
     {
      "id": "n31-8-c1",
      "q": "过年 的 时候 他们 家 怎么样？|guònián de shíhou tāmen jiā zěnmeyàng?|Dịp Tết nhà họ thế nào?",
      "o": [
       "都 很 快乐|dōu hěn kuàilè",
       "都 很 忙|dōu hěn máng",
       "都 很 累|dōu hěn lèi"
      ],
      "e": 0,
      "x": {
       "y": "Câu nói: 每个人都很快乐.",
       "n": [
        "Câu nói không nói bận.",
        "Câu nói không nói mệt."
       ],
       "g": "过年 = ăn Tết"
      }
     }
    ]
   },
   {
    "id": "n31-9",
    "d": "hoi",
    "lines": [
     "A|你们 一 周 上 几 天 课？|nǐmen yì zhōu shàng jǐ tiān kè?|Các bạn một tuần học mấy ngày?",
     "B|五 天， 星期 六 和 星期日 休息。|wǔ tiān, xīngqīliù hé xīngqīrì xiūxi.|Năm ngày, thứ bảy và chủ nhật nghỉ."
    ],
    "qs": [
     {
      "id": "n31-9-c1",
      "q": "他们 一 周 上 几 天 课？|tāmen yì zhōu shàng jǐ tiān kè?|Họ một tuần học mấy ngày?",
      "o": [
       "五 天|wǔ tiān",
       "六 天|liù tiān",
       "七 天|qī tiān"
      ],
      "e": 1,
      "x": {
       "y": "Người thứ hai nói 五天.",
       "n": [
        "六 là thứ bảy (星期六), không phải số ngày học.",
        "Họ nghỉ hai ngày."
       ],
       "g": "上课 = đi học"
      }
     }
    ]
   },
   {
    "id": "n31-10",
    "d": "cau",
    "lines": [
     "|这 件 事 我 已经 告诉 他 了。|zhè jiàn shì wǒ yǐjīng gàosu tā le.|Việc này tôi đã nói với anh ấy rồi."
    ],
    "qs": [
     {
      "id": "n31-10-c1",
      "q": "说话 人 告诉 他 了 吗？|shuōhuàrén gàosu tā le ma?|Người nói đã nói với anh ấy chưa?",
      "o": [
       "已经 告诉 了|yǐjīng gàosu le",
       "还 没 告诉|hái méi gàosu",
       "不 想 告诉|bù xiǎng gàosu"
      ],
      "e": 0,
      "x": {
       "y": "Câu nói: 已经告诉他了.",
       "n": [
        "Ngược nghĩa.",
        "Người nói đã nói rồi."
       ],
       "g": "已经……了 = đã … rồi"
      }
     }
    ]
   }
  ]
 },
 "32": {
  "texts": [
   {
    "id": "n32-1",
    "d": "hoi",
    "lines": [
     "A|明天 天气 怎么样？|míngtiān tiānqì zěnmeyàng?|Mai thời tiết thế nào?",
     "B|明天 是 晴 天， 不 会 下雨。|míngtiān shì qíng tiān, bú huì xiàyǔ.|Mai trời nắng, sẽ không mưa."
    ],
    "qs": [
     {
      "id": "n32-1-c1",
      "q": "明天 天气 怎么样？|míngtiān tiānqì zěnmeyàng?|Mai thời tiết thế nào?",
      "o": [
       "晴 天|qíng tiān",
       "阴 天|yīn tiān",
       "下雨|xiàyǔ"
      ],
      "e": 1,
      "x": {
       "y": "Người thứ hai nói 明天是晴天.",
       "n": [
        "阴天 là trời âm u.",
        "Người thứ hai nói 不会下雨."
       ],
       "g": "晴 nắng · 阴 âm u · 不会 + động từ = sẽ không"
      }
     }
    ]
   },
   {
    "id": "n32-2",
    "d": "cau",
    "lines": [
     "|今天 虽然 是 阴 天， 但是 不 冷。|jīntiān suīrán shì yīn tiān, dànshì bù lěng.|Hôm nay tuy trời âm u nhưng không lạnh."
    ],
    "qs": [
     {
      "id": "n32-2-c1",
      "q": "今天 天气 怎么样？|jīntiān tiānqì zěnmeyàng?|Hôm nay thời tiết thế nào?",
      "o": [
       "阴 天， 不 冷|yīn tiān, bù lěng",
       "晴 天， 很 冷|qíng tiān, hěn lěng",
       "下雨， 很 冷|xiàyǔ, hěn lěng"
      ],
      "e": 0,
      "x": {
       "y": "Câu nói: 阴天，但是不冷.",
       "n": [
        "Không phải trời nắng, và không lạnh.",
        "Câu nói không nói mưa."
       ],
       "g": "虽然……，但是…… = tuy … nhưng …"
      }
     }
    ]
   },
   {
    "id": "n32-3",
    "d": "hoi",
    "lines": [
     "A|不好意思， 我 来 晚 了。|bù hǎo yìsi, wǒ lái wǎn le.|Xin lỗi, mình đến muộn.",
     "B|没关系， 电影 还 没 开始。|méiguānxi, diànyǐng hái méi kāishǐ.|Không sao, phim vẫn chưa bắt đầu."
    ],
    "qs": [
     {
      "id": "n32-3-c1",
      "q": "电影 开始 了 吗？|diànyǐng kāishǐ le ma?|Phim bắt đầu chưa?",
      "o": [
       "还 没 开始|hái méi kāishǐ",
       "已经 开始 了|yǐjīng kāishǐ le",
       "快要 完 了|kuàiyào wán le"
      ],
      "e": 1,
      "x": {
       "y": "Người thứ hai nói 电影还没开始.",
       "n": [
        "Ngược nghĩa.",
        "Phim chưa bắt đầu nên không thể sắp hết."
       ],
       "g": "不好意思 = ngại quá, xin lỗi (nhẹ)"
      }
     }
    ]
   },
   {
    "id": "n32-4",
    "d": "hoi",
    "lines": [
     "A|大明 明天 来 吗？|Dàmíng míngtiān lái ma?|Mai Đại Minh có đến không?",
     "B|他 可能 不 来， 他 有 事情。|tā kěnéng bù lái, tā yǒu shìqing.|Có lẽ cậu ấy không đến, cậu ấy có việc."
    ],
    "qs": [
     {
      "id": "n32-4-c1",
      "q": "大明 明天 来 吗？|Dàmíng míngtiān lái ma?|Mai Đại Minh có đến không?",
      "o": [
       "可能 不 来|kěnéng bù lái",
       "会 来|huì lái",
       "已经 来 了|yǐjīng lái le"
      ],
      "e": 1,
      "x": {
       "y": "Người thứ hai nói 他可能不来.",
       "n": [
        "Người thứ hai nói có lẽ không đến.",
        "Ngày mai chưa tới nên chưa thể đã đến."
       ],
       "g": "可能 = có lẽ · 事情 = việc"
      }
     }
    ]
   },
   {
    "id": "n32-5",
    "d": "cau",
    "lines": [
     "|妈妈 让 我 早 一点儿 回家。|māma ràng wǒ zǎo yìdiǎnr huíjiā.|Mẹ bảo tôi về nhà sớm một chút."
    ],
    "qs": [
     {
      "id": "n32-5-c1",
      "q": "妈妈 让 说话 人 做 什么？|māma ràng shuōhuàrén zuò shénme?|Mẹ bảo người nói làm gì?",
      "o": [
       "早 一点儿 回家|zǎo yìdiǎnr huíjiā",
       "晚 一点儿 回家|wǎn yìdiǎnr huíjiā",
       "去 买 东西|qù mǎi dōngxi"
      ],
      "e": 0,
      "x": {
       "y": "Câu nói: 让我早一点儿回家.",
       "n": [
        "Ngược nghĩa.",
        "Câu nói không nói đi mua đồ."
       ],
       "g": "A 让 B + động từ = A bảo B làm gì"
      }
     }
    ]
   },
   {
    "id": "n32-6",
    "d": "hoi",
    "lines": [
     "A|你 希望 明年 做 什么？|nǐ xīwàng míngnián zuò shénme?|Năm sau bạn mong làm gì?",
     "B|我 希望 能 去 中国 学习 汉语。|wǒ xīwàng néng qù Zhōngguó xuéxí Hànyǔ.|Mình mong được sang Trung Quốc học tiếng Trung."
    ],
    "qs": [
     {
      "id": "n32-6-c1",
      "q": "他 希望 明年 做 什么？|tā xīwàng míngnián zuò shénme?|Năm sau anh ấy mong làm gì?",
      "o": [
       "去 中国 学习|qù Zhōngguó xuéxí",
       "去 中国 旅游|qù Zhōngguó lǚyóu",
       "在 公司 工作|zài gōngsī gōngzuò"
      ],
      "e": 1,
      "x": {
       "y": "Người thứ hai nói 去中国学习汉语.",
       "n": [
        "Đi học, không phải du lịch.",
        "Hội thoại không nhắc tới công ty."
       ],
       "g": "希望 = hy vọng, mong"
      }
     }
    ]
   },
   {
    "id": "n32-7",
    "d": "hoi",
    "lines": [
     "A|外面 那么 多 鸟， 真 漂亮！|wàimiàn nàme duō niǎo, zhēn piàoliang!|Bên ngoài nhiều chim thế, đẹp quá!",
     "B|是 啊， 今天 天气 好， 鸟 都 出来 了。|shì a, jīntiān tiānqì hǎo, niǎo dōu chūlai le.|Đúng vậy, hôm nay trời đẹp, chim đều ra hết rồi."
    ],
    "qs": [
     {
      "id": "n32-7-c1",
      "q": "他们 看见 了 什么？|tāmen kànjiàn le shénme?|Họ nhìn thấy gì?",
      "o": [
       "很 多 鸟|hěn duō niǎo",
       "很 多 花|hěn duō huā",
       "很 多 树|hěn duō shù"
      ],
      "e": 0,
      "x": {
       "y": "Hai người nói về 鸟.",
       "n": [
        "Hội thoại không nhắc tới 花.",
        "Hội thoại không nhắc tới 树."
       ],
       "g": "鸟 = chim"
      }
     }
    ]
   },
   {
    "id": "n32-8",
    "d": "cau",
    "lines": [
     "|虽然 他 很 忙， 但 他 每天 都 去 运动。|suīrán tā hěn máng, dàn tā měitiān dōu qù yùndòng.|Tuy anh ấy rất bận nhưng ngày nào cũng đi vận động."
    ],
    "qs": [
     {
      "id": "n32-8-c1",
      "q": "他 每天 都 做 什么？|tā měitiān dōu zuò shénme?|Ngày nào anh ấy cũng làm gì?",
      "o": [
       "运动|yùndòng",
       "工作|gōngzuò",
       "休息|xiūxi"
      ],
      "e": 0,
      "x": {
       "y": "Câu nói: 每天都去运动.",
       "n": [
        "Câu nói nói anh ấy bận, nhưng việc ngày nào cũng làm là vận động.",
        "Câu nói không nói nghỉ."
       ],
       "g": "但 = 但是 nhưng"
      }
     }
    ]
   },
   {
    "id": "n32-9",
    "d": "hoi",
    "lines": [
     "A|不好意思， 你 能 让 一下 吗？|bù hǎo yìsi, nǐ néng ràng yíxià ma?|Xin lỗi, bạn tránh một chút được không?",
     "B|好 的， 你 先 过去 吧。|hǎo de, nǐ xiān guòqu ba.|Vâng, bạn qua trước đi."
    ],
    "qs": [
     {
      "id": "n32-9-c1",
      "q": "第 一 个 人 想 做 什么？|dì yī ge rén xiǎng zuò shénme?|Người thứ nhất muốn làm gì?",
      "o": [
       "过去|guòqu",
       "坐下|zuòxia",
       "回家|huíjiā"
      ],
      "e": 1,
      "x": {
       "y": "Người thứ hai nói 你先过去吧: người thứ nhất muốn đi qua.",
       "n": [
        "Hội thoại không nói ngồi.",
        "Hội thoại không nói về nhà."
       ],
       "g": "让一下 = tránh một chút, nhường đường"
      }
     }
    ]
   },
   {
    "id": "n32-10",
    "d": "cau",
    "lines": [
     "|这 件 事情 很 重要， 你 别 忘 了。|zhè jiàn shìqing hěn zhòngyào, nǐ bié wàng le.|Việc này rất quan trọng, bạn đừng quên nhé."
    ],
    "qs": [
     {
      "id": "n32-10-c1",
      "q": "说话 人 让 他 别 做 什么？|shuōhuàrén ràng tā bié zuò shénme?|Người nói bảo anh ấy đừng làm gì?",
      "o": [
       "忘 了 这 件 事情|wàng le zhè jiàn shìqing",
       "告诉 别人|gàosu biéren",
       "去 上班|qù shàngbān"
      ],
      "e": 0,
      "x": {
       "y": "Câu nói: 你别忘了.",
       "n": [
        "Câu nói không nhắc tới nói với người khác.",
        "Câu nói không nhắc tới đi làm."
       ],
       "g": "别忘了 = đừng quên"
      }
     }
    ]
   }
  ]
 },
 "33": {
  "texts": [
   {
    "id": "n33-1",
    "d": "hoi",
    "lines": [
     "A|大明， 你 的 行李 多 吗？|Dàmíng, nǐ de xíngli duō ma?|Đại Minh, hành lý của cậu có nhiều không?",
     "B|不 多， 就 一 个 箱子 和 一 个 包。|bù duō, jiù yí ge xiāngzi hé yí ge bāo.|Không nhiều, chỉ một cái va li và một cái túi."
    ],
    "qs": [
     {
      "id": "n33-1-c1",
      "q": "大明 带 了 什么 行李？|Dàmíng dài le shénme xíngli?|Đại Minh mang theo hành lý gì?",
      "o": [
       "一 个 箱子 和 一 个 包|yí ge xiāngzi hé yí ge bāo",
       "两 个 箱子|liǎng ge xiāngzi",
       "两 个 包|liǎng ge bāo"
      ],
      "e": 1,
      "x": {
       "y": "Đại Minh nói 就一个箱子和一个包.",
       "n": [
        "Chỉ có một cái va li, không phải hai.",
        "Chỉ có một cái túi, không phải hai."
       ],
       "g": "行李 = hành lý · 箱子 = va li · 就 = chỉ"
      }
     }
    ]
   },
   {
    "id": "n33-2",
    "d": "hoi",
    "lines": [
     "A|小文， 你 为什么 很 着急？|Xiǎo Wén, nǐ wèishénme hěn zháojí?|Tiểu Văn, sao cậu sốt ruột thế?",
     "B|我 的 护照 不见 了， 我 以为 在 包 里。|wǒ de hùzhào bú jiàn le, wǒ yǐwéi zài bāo li.|Hộ chiếu của mình không thấy đâu, mình tưởng nó ở trong túi."
    ],
    "qs": [
     {
      "id": "n33-2-c1",
      "q": "小文 的 什么 东西 不见 了？|Xiǎo Wén de shénme dōngxi bú jiàn le?|Đồ gì của Tiểu Văn không thấy đâu?",
      "o": [
       "护照|hùzhào",
       "包|bāo",
       "手机|shǒujī"
      ],
      "e": 1,
      "x": {
       "y": "Tiểu Văn nói 我的护照不见了.",
       "n": [
        "Tiểu Văn tưởng hộ chiếu ở trong túi; cái túi không mất.",
        "Hội thoại không nhắc tới 手机."
       ],
       "g": "不见了 = không thấy đâu nữa · 以为 = tưởng (là), mà thực ra không phải"
      }
     }
    ]
   },
   {
    "id": "n33-3",
    "d": "hoi",
    "lines": [
     "A|您 好， 请 问 服务台 在 哪儿？|nín hǎo, qǐng wèn fúwùtái zài nǎr?|Chào anh, xin hỏi quầy phục vụ ở đâu?",
     "B|在 那儿， 门口 的 右边。|zài nàr, ménkǒu de yòubian.|Ở đằng kia, bên phải cửa ra vào."
    ],
    "qs": [
     {
      "id": "n33-3-c1",
      "q": "服务台 在 哪儿？|fúwùtái zài nǎr?|Quầy phục vụ ở đâu?",
      "o": [
       "门口 的 右边|ménkǒu de yòubian",
       "门口 的 左边|ménkǒu de zuǒbian",
       "洗手间 的 旁边|xǐshǒujiān de pángbiān"
      ],
      "e": 1,
      "x": {
       "y": "Người thứ hai nói 门口的右边.",
       "n": [
        "右边 là bên phải, không phải 左边 (bên trái).",
        "Hội thoại không nhắc tới 洗手间."
       ],
       "g": "服务台 = quầy phục vụ · 右边 = bên phải"
      }
     }
    ]
   },
   {
    "id": "n33-4",
    "d": "hoi",
    "lines": [
     "A|你 哥哥 多 高？|nǐ gēge duō gāo?|Anh trai cậu cao bao nhiêu?",
     "B|他 身高 一 米 八， 比 我 高。|tā shēngāo yì mǐ bā, bǐ wǒ gāo.|Anh ấy cao một mét tám, cao hơn mình."
    ],
    "qs": [
     {
      "id": "n33-4-c1",
      "q": "哥哥 身高 多少？|gēge shēngāo duōshao?|Anh trai cao bao nhiêu?",
      "o": [
       "一 米 八|yì mǐ bā",
       "一 米 六|yì mǐ liù",
       "一 米 七|yì mǐ qī"
      ],
      "e": 1,
      "x": {
       "y": "Người thứ hai nói 他身高一米八.",
       "n": [
        "一米六 là 1 mét 60.",
        "一米七 là 1 mét 70."
       ],
       "g": "身高 = chiều cao · 米 = mét · 一米八 = 1 mét 80"
      }
     }
    ]
   },
   {
    "id": "n33-5",
    "d": "hoi",
    "lines": [
     "A|大明， 你 来 机场 接 我 了 吗？|Dàmíng, nǐ lái jīchǎng jiē wǒ le ma?|Đại Minh, cậu ra sân bay đón mình chưa?",
     "B|小文， 我 已经 到 了。 你 在 哪儿？|Xiǎo Wén, wǒ yǐjīng dào le. nǐ zài nǎr?|Tiểu Văn, mình đến rồi. Cậu đang ở đâu?",
     "A|我 在 门口， 穿 着 红色 的 上衣。|wǒ zài ménkǒu, chuānzhe hóngsè de shàngyī.|Mình ở cửa ra, đang mặc áo màu đỏ.",
     "B|好， 我 看到 你 了！|hǎo, wǒ kàndào nǐ le!|Được, mình thấy cậu rồi!"
    ],
    "qs": [
     {
      "id": "n33-5-c1",
      "q": "小文 穿 着 什么 颜色 的 上衣？|Xiǎo Wén chuānzhe shénme yánsè de shàngyī?|Tiểu Văn mặc áo màu gì?",
      "o": [
       "红色|hóngsè",
       "白色|báisè",
       "黑色|hēisè"
      ],
      "e": 2,
      "x": {
       "y": "Tiểu Văn nói 穿着红色的上衣.",
       "n": [
        "Hội thoại không nhắc tới 白色.",
        "Hội thoại không nhắc tới 黑色."
       ],
       "g": "着 = đang (trạng thái kéo dài) · 上衣 = áo (mặc phía trên)"
      }
     }
    ]
   },
   {
    "id": "n33-6",
    "d": "hoi",
    "lines": [
     "A|您 好， 我 的 箱子 丢 了。|nín hǎo, wǒ de xiāngzi diū le.|Chào anh, va li của tôi bị mất rồi.",
     "B|别 着急。 您 的 箱子 是 什么 颜色 的？|bié zháojí. nín de xiāngzi shì shénme yánsè de?|Chị đừng sốt ruột. Va li của chị màu gì?",
     "A|黑色 的， 不 太 大。|hēisè de, bú tài dà.|Màu đen, không to lắm.",
     "B|请 您 写 一下儿 手机 号码， 我们 找到 了 就 给 您 打 电话。|qǐng nín xiě yíxiàr shǒujī hàomǎ, wǒmen zhǎodào le jiù gěi nín dǎ diànhuà.|Chị viết số điện thoại di động vào đây, chúng tôi tìm được sẽ gọi cho chị."
    ],
    "qs": [
     {
      "id": "n33-6-c1",
      "q": "要 写 什么？|yào xiě shénme?|Phải viết gì?",
      "o": [
       "手机 号码|shǒujī hàomǎ",
       "姓名|xìngmíng",
       "箱子 的 颜色|xiāngzi de yánsè"
      ],
      "e": 3,
      "x": {
       "y": "Người thứ hai nói 请您写一下儿手机号码.",
       "n": [
        "Hội thoại không nhắc tới viết 姓名.",
        "Màu va li được hỏi bằng lời (黑色的), không phải viết."
       ],
       "g": "号码 = số · 丢 = mất, đánh rơi · 找到 = tìm thấy"
      }
     }
    ]
   },
   {
    "id": "n33-7",
    "d": "hoi",
    "lines": [
     "A|照片 里 的 这 个 人 是 谁？|zhàopiàn li de zhè ge rén shì shéi?|Người này trong ảnh là ai?",
     "B|是 我 姐姐。 她 那 时候 头发 很 短。|shì wǒ jiějie. tā nà shíhou tóufa hěn duǎn.|Là chị gái mình. Hồi đó tóc chị ấy rất ngắn.",
     "A|现在 呢？|xiànzài ne?|Còn bây giờ?",
     "B|现在 头发 很 长， 人 也 瘦 了。|xiànzài tóufa hěn cháng, rén yě shòu le.|Bây giờ tóc rất dài, người cũng gầy đi."
    ],
    "qs": [
     {
      "id": "n33-7-c1",
      "q": "姐姐 现在 怎么样？|jiějie xiànzài zěnmeyàng?|Chị gái bây giờ thế nào?",
      "o": [
       "头发 很 长|tóufa hěn cháng",
       "头发 很 短|tóufa hěn duǎn",
       "个子 高 了|gèzi gāo le"
      ],
      "e": 3,
      "x": {
       "y": "Người thứ hai nói 现在头发很长.",
       "n": [
        "头发很短 là hồi trước (那时候).",
        "Hội thoại nói 瘦了 (gầy đi), không nói cao lên."
       ],
       "g": "那时候 = hồi đó · 瘦 = gầy · 长 cháng = dài"
      }
     }
    ]
   },
   {
    "id": "n33-8",
    "d": "cau",
    "lines": [
     "|今天 我 去 机场 接 朋友。 他 的 飞机 下午 三 点 到， 我 两 点 半 就 到 了 机场。|jīntiān wǒ qù jīchǎng jiē péngyou. tā de fēijī xiàwǔ sān diǎn dào, wǒ liǎng diǎn bàn jiù dào le jīchǎng.|Hôm nay tôi ra sân bay đón bạn. Máy bay của bạn ấy ba giờ chiều đến, hai rưỡi tôi đã đến sân bay rồi."
    ],
    "qs": [
     {
      "id": "n33-8-c1",
      "q": "朋友 的 飞机 几 点 到？|péngyou de fēijī jǐ diǎn dào?|Máy bay của người bạn mấy giờ đến?",
      "o": [
       "三 点|sān diǎn",
       "两 点 半|liǎng diǎn bàn",
       "三 点 半|sān diǎn bàn"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 他的飞机下午三点到.",
       "n": [
        "两点半 là lúc người nói đến sân bay.",
        "Đoạn nói không nhắc tới 三点半."
       ],
       "g": "接 = đón · 就 = đã (sớm hơn)"
      }
     }
    ]
   },
   {
    "id": "n33-9",
    "d": "cau",
    "lines": [
     "|我 以为 我 的 手机 丢 了， 很 着急， 但是 它 就 在 我 的 包 里。|wǒ yǐwéi wǒ de shǒujī diū le, hěn zháojí, dànshì tā jiù zài wǒ de bāo li.|Tôi tưởng điện thoại của mình bị mất, rất sốt ruột, nhưng nó ở ngay trong túi của tôi."
    ],
    "qs": [
     {
      "id": "n33-9-c1",
      "q": "手机 在 哪儿？|shǒujī zài nǎr?|Điện thoại ở đâu?",
      "o": [
       "在 包 里|zài bāo li",
       "丢 了|diū le",
       "在 家 里|zài jiā li"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 它就在我的包里.",
       "n": [
        "以为 = tưởng (mà sai): người nói tưởng mất, thực ra không mất.",
        "Đoạn nói không nhắc tới 家."
       ],
       "g": "以为 = tưởng là (mà sai) · 着急 = sốt ruột"
      }
     }
    ]
   },
   {
    "id": "n33-10",
    "d": "cau",
    "lines": [
     "|小文 是 我 的 朋友， 她 二十 岁， 很 年轻， 头发 很 长， 喜欢 穿 白色 的 衬衫。|Xiǎo Wén shì wǒ de péngyou, tā èrshí suì, hěn niánqīng, tóufa hěn cháng, xǐhuan chuān báisè de chènshān.|Tiểu Văn là bạn tôi, cô ấy hai mươi tuổi, rất trẻ, tóc rất dài, thích mặc áo sơ mi màu trắng."
    ],
    "qs": [
     {
      "id": "n33-10-c1",
      "q": "小文 喜欢 穿 什么？|Xiǎo Wén xǐhuan chuān shénme?|Tiểu Văn thích mặc gì?",
      "o": [
       "白色 的 衬衫|báisè de chènshān",
       "红色 的 衬衫|hóngsè de chènshān",
       "黑色 的 上衣|hēisè de shàngyī"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 喜欢穿白色的衬衫.",
       "n": [
        "Đoạn nói không nhắc tới màu đỏ.",
        "Đoạn nói không nhắc tới áo đen."
       ],
       "g": "衬衫 = áo sơ mi · 年轻 = trẻ"
      }
     }
    ]
   }
  ]
 },
 "34": {
  "texts": [
   {
    "id": "n34-1",
    "d": "hoi",
    "lines": [
     "A|服务员， 请 给 我们 菜单。|fúwùyuán, qǐng gěi wǒmen càidān.|Phục vụ ơi, cho chúng tôi thực đơn.",
     "B|好 的， 这 是 菜单， 您 看 一下儿。|hǎo de, zhè shì càidān, nín kàn yíxiàr.|Vâng, thực đơn đây, mời anh xem."
    ],
    "qs": [
     {
      "id": "n34-1-c1",
      "q": "他们 要 什么？|tāmen yào shénme?|Họ cần gì?",
      "o": [
       "菜单|càidān",
       "筷子|kuàizi",
       "饮料|yǐnliào"
      ],
      "e": 0,
      "x": {
       "y": "Người thứ nhất nói 请给我们菜单.",
       "n": [
        "Hội thoại không nhắc tới 筷子.",
        "Hội thoại không nhắc tới 饮料."
       ],
       "g": "菜单 = thực đơn · 服务员 = nhân viên phục vụ"
      }
     }
    ]
   },
   {
    "id": "n34-2",
    "d": "hoi",
    "lines": [
     "A|小文， 你 想 喝 什么 饮料？|Xiǎo Wén, nǐ xiǎng hē shénme yǐnliào?|Tiểu Văn, cậu muốn uống gì?",
     "B|我 不 喝 咖啡， 喝 牛奶 吧。|wǒ bù hē kāfēi, hē niúnǎi ba.|Mình không uống cà phê, uống sữa đi."
    ],
    "qs": [
     {
      "id": "n34-2-c1",
      "q": "小文 想 喝 什么？|Xiǎo Wén xiǎng hē shénme?|Tiểu Văn muốn uống gì?",
      "o": [
       "牛奶|niúnǎi",
       "咖啡|kāfēi",
       "茶|chá"
      ],
      "e": 1,
      "x": {
       "y": "Tiểu Văn nói 喝牛奶吧.",
       "n": [
        "Tiểu Văn nói 我不喝咖啡.",
        "Hội thoại không nhắc tới 茶."
       ],
       "g": "饮料 = đồ uống · 牛奶 = sữa"
      }
     }
    ]
   },
   {
    "id": "n34-3",
    "d": "hoi",
    "lines": [
     "A|大明， 这 个 蛋糕 很 好吃， 你 尝 一下儿。|Dàmíng, zhè ge dàngāo hěn hǎochī, nǐ cháng yíxiàr.|Đại Minh, cái bánh này ngon lắm, cậu nếm thử đi.",
     "B|真 的 很 好吃， 我 还 想 吃 一 块。|zhēn de hěn hǎochī, wǒ hái xiǎng chī yí kuài.|Ngon thật, mình còn muốn ăn thêm một miếng."
    ],
    "qs": [
     {
      "id": "n34-3-c1",
      "q": "大明 觉得 蛋糕 怎么样？|Dàmíng juéde dàngāo zěnmeyàng?|Đại Minh thấy cái bánh thế nào?",
      "o": [
       "很 好吃|hěn hǎochī",
       "不 好吃|bù hǎochī",
       "太 贵 了|tài guì le"
      ],
      "e": 1,
      "x": {
       "y": "Đại Minh nói 真的很好吃.",
       "n": [
        "Đại Minh nói ngon, còn muốn ăn thêm.",
        "Hội thoại không nhắc tới giá."
       ],
       "g": "尝 = nếm · 一块 = một miếng"
      }
     }
    ]
   },
   {
    "id": "n34-4",
    "d": "hoi",
    "lines": [
     "A|小文， 你 会 用 筷子 吗？|Xiǎo Wén, nǐ huì yòng kuàizi ma?|Tiểu Văn, cậu biết dùng đũa không?",
     "B|不 太 会， 给 我 一 个 勺子 吧。|bú tài huì, gěi wǒ yí ge sháozi ba.|Không giỏi lắm, cho mình một cái thìa đi."
    ],
    "qs": [
     {
      "id": "n34-4-c1",
      "q": "小文 要 什么？|Xiǎo Wén yào shénme?|Tiểu Văn cần gì?",
      "o": [
       "勺子|sháozi",
       "筷子|kuàizi",
       "碗|wǎn"
      ],
      "e": 1,
      "x": {
       "y": "Tiểu Văn nói 给我一个勺子吧.",
       "n": [
        "Tiểu Văn nói 不太会 dùng đũa.",
        "Hội thoại không nhắc tới 碗."
       ],
       "g": "勺子 = cái thìa · 筷子 = đũa"
      }
     }
    ]
   },
   {
    "id": "n34-5",
    "d": "hoi",
    "lines": [
     "A|大明， 今天 晚上 我们 吃 什么？|Dàmíng, jīntiān wǎnshang wǒmen chī shénme?|Đại Minh, tối nay mình ăn gì?",
     "B|我 很 累， 不 想 做饭。 我们 点 外卖 吧。|wǒ hěn lèi, bù xiǎng zuòfàn. wǒmen diǎn wàimài ba.|Mình mệt lắm, không muốn nấu cơm. Mình gọi đồ ăn giao tận nơi đi.",
     "A|好 啊。 你 想 吃 什么？|hǎo a. nǐ xiǎng chī shénme?|Được đấy. Cậu muốn ăn gì?",
     "B|简单 一点儿， 米饭 和 鸡 就 可以。|jiǎndān yìdiǎnr, mǐfàn hé jī jiù kěyǐ.|Đơn giản thôi, cơm với gà là được."
    ],
    "qs": [
     {
      "id": "n34-5-c1",
      "q": "他们 今天 晚上 怎么 吃饭？|tāmen jīntiān wǎnshang zěnme chīfàn?|Tối nay họ ăn cơm thế nào?",
      "o": [
       "点 外卖|diǎn wàimài",
       "在 家 做饭|zài jiā zuòfàn",
       "去 饭馆|qù fànguǎn"
      ],
      "e": 1,
      "x": {
       "y": "Đại Minh nói 我们点外卖吧.",
       "n": [
        "Đại Minh nói 不想做饭.",
        "Hội thoại không nhắc tới đi quán ăn."
       ],
       "g": "外卖 = đồ ăn giao tận nơi · 点 = gọi (món) · 简单 = đơn giản"
      }
     }
    ]
   },
   {
    "id": "n34-6",
    "d": "hoi",
    "lines": [
     "A|服务员， 我们 要 一 只 鸡， 两 碗 米饭。|fúwùyuán, wǒmen yào yì zhī jī, liǎng wǎn mǐfàn.|Phục vụ ơi, chúng tôi lấy một con gà, hai bát cơm.",
     "B|好 的。 要 不 要 饮料？|hǎo de. yào bu yào yǐnliào?|Vâng. Có lấy đồ uống không ạ?",
     "A|不 要 了， 谢谢。 再 给 我们 两 双 筷子。|bú yào le, xièxie. zài gěi wǒmen liǎng shuāng kuàizi.|Thôi, cảm ơn. Cho chúng tôi thêm hai đôi đũa.",
     "B|好 的， 请 等 一下儿。|hǎo de, qǐng děng yíxiàr.|Vâng, xin đợi một chút."
    ],
    "qs": [
     {
      "id": "n34-6-c1",
      "q": "他们 要 了 几 碗 米饭？|tāmen yào le jǐ wǎn mǐfàn?|Họ gọi mấy bát cơm?",
      "o": [
       "两 碗|liǎng wǎn",
       "一 碗|yì wǎn",
       "三 碗|sān wǎn"
      ],
      "e": 0,
      "x": {
       "y": "Người thứ nhất gọi 两碗米饭.",
       "n": [
        "一 là 一只鸡 (một con gà), không phải số bát cơm.",
        "Hội thoại không nhắc tới 三碗."
       ],
       "g": "碗 = bát · 双 = đôi · 只 = con (lượng từ)"
      }
     }
    ]
   },
   {
    "id": "n34-7",
    "d": "hoi",
    "lines": [
     "A|好久 不见！ 你 好 吗？|hǎojiǔ bú jiàn! nǐ hǎo ma?|Lâu rồi không gặp! Cậu khỏe không?",
     "B|很 好。 走， 我 请 你 吃 冰激凌。|hěn hǎo. zǒu, wǒ qǐng nǐ chī bīngjīlíng.|Rất tốt. Đi nào, mình mời cậu ăn kem.",
     "A|太 好 了！ 我 要 一 个 大 的。|tài hǎo le! wǒ yào yí ge dà de.|Tuyệt quá! Mình lấy một cái to.",
     "B|不 用 客气， 你 想 吃 几 个 都 可以。|bú yòng kèqi, nǐ xiǎng chī jǐ ge dōu kěyǐ.|Đừng khách sáo, cậu muốn ăn mấy cái cũng được."
    ],
    "qs": [
     {
      "id": "n34-7-c1",
      "q": "他们 要 去 吃 什么？|tāmen yào qù chī shénme?|Họ sắp đi ăn gì?",
      "o": [
       "冰激凌|bīngjīlíng",
       "蛋糕|dàngāo",
       "方便面|fāngbiànmiàn"
      ],
      "e": 1,
      "x": {
       "y": "Người thứ hai nói 我请你吃冰激凌.",
       "n": [
        "Hội thoại không nhắc tới 蛋糕.",
        "Hội thoại không nhắc tới 方便面."
       ],
       "g": "好久不见 = lâu rồi không gặp · 请 = mời · 客气 = khách sáo"
      }
     }
    ]
   },
   {
    "id": "n34-8",
    "d": "cau",
    "lines": [
     "|这 家 饭馆 的 菜 又 好吃 又 便宜， 服务员 也 很 热情， 所以 每 天 都 有 很 多 人。|zhè jiā fànguǎn de cài yòu hǎochī yòu piányi, fúwùyuán yě hěn rèqíng, suǒyǐ měi tiān dōu yǒu hěn duō rén.|Món ở quán này vừa ngon vừa rẻ, nhân viên phục vụ cũng rất nhiệt tình, nên ngày nào cũng rất đông người."
    ],
    "qs": [
     {
      "id": "n34-8-c1",
      "q": "这 家 饭馆 怎么样？|zhè jiā fànguǎn zěnmeyàng?|Quán này thế nào?",
      "o": [
       "又 好吃 又 便宜|yòu hǎochī yòu piányi",
       "菜 很 贵|cài hěn guì",
       "人 很 少|rén hěn shǎo"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 又好吃又便宜.",
       "n": [
        "便宜 (rẻ) ngược với 贵 (đắt).",
        "Đoạn nói 每天都有很多人."
       ],
       "g": "又…又… = vừa… vừa… · 热情 = nhiệt tình"
      }
     }
    ]
   },
   {
    "id": "n34-9",
    "d": "cau",
    "lines": [
     "|我 工作 很 忙， 中午 常常 没有 时间 去 吃饭， 就 吃 方便面。|wǒ gōngzuò hěn máng, zhōngwǔ chángcháng méiyǒu shíjiān qù chīfàn, jiù chī fāngbiànmiàn.|Tôi làm việc rất bận, buổi trưa thường không có thời gian đi ăn, nên ăn mì ăn liền."
    ],
    "qs": [
     {
      "id": "n34-9-c1",
      "q": "说话 人 中午 常常 吃 什么？|shuōhuà rén zhōngwǔ chángcháng chī shénme?|Buổi trưa người nói thường ăn gì?",
      "o": [
       "方便面|fāngbiànmiàn",
       "米饭|mǐfàn",
       "外卖|wàimài"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 就吃方便面.",
       "n": [
        "Đoạn nói không nhắc tới 米饭.",
        "Đoạn nói không nhắc tới 外卖."
       ],
       "g": "方便面 = mì ăn liền · 常常 = thường"
      }
     }
    ]
   },
   {
    "id": "n34-10",
    "d": "cau",
    "lines": [
     "|今天 我 做 了 蛋糕。 做 蛋糕 很 简单， 有 鸡蛋、 牛奶 和 糖 就 可以 了。|jīntiān wǒ zuò le dàngāo. zuò dàngāo hěn jiǎndān, yǒu jīdàn, niúnǎi hé táng jiù kěyǐ le.|Hôm nay tôi làm bánh ngọt. Làm bánh rất đơn giản, có trứng, sữa và đường là được."
    ],
    "qs": [
     {
      "id": "n34-10-c1",
      "q": "做 蛋糕 要 用 什么？|zuò dàngāo yào yòng shénme?|Làm bánh cần dùng gì?",
      "o": [
       "鸡蛋 和 糖|jīdàn hé táng",
       "米饭 和 鸡|mǐfàn hé jī",
       "咖啡 和 茶|kāfēi hé chá"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 有鸡蛋、牛奶和糖就可以了.",
       "n": [
        "Đoạn nói không nhắc tới 米饭 và 鸡.",
        "Đoạn nói không nhắc tới 咖啡 và 茶."
       ],
       "g": "简单 = đơn giản · 糖 = đường"
      }
     }
    ]
   }
  ]
 },
 "35": {
  "texts": [
   {
    "id": "n35-1",
    "d": "hoi",
    "lines": [
     "A|大明， 你 家 住 几 层？|Dàmíng, nǐ jiā zhù jǐ céng?|Đại Minh, nhà cậu ở tầng mấy?",
     "B|十二 层， 有点儿 高。|shí'èr céng, yǒudiǎnr gāo.|Tầng mười hai, hơi cao."
    ],
    "qs": [
     {
      "id": "n35-1-c1",
      "q": "大明 家 住 几 层？|Dàmíng jiā zhù jǐ céng?|Nhà Đại Minh ở tầng mấy?",
      "o": [
       "十二 层|shí'èr céng",
       "二十 层|èrshí céng",
       "两 层|liǎng céng"
      ],
      "e": 1,
      "x": {
       "y": "Đại Minh nói 十二层.",
       "n": [
        "二十 là hai mươi, ngược thứ tự với 十二.",
        "Hội thoại không nhắc tới 两层."
       ],
       "g": "层 = tầng · 有点儿 = hơi"
      }
     }
    ]
   },
   {
    "id": "n35-2",
    "d": "hoi",
    "lines": [
     "A|小文， 听说 你 搬家 了？|Xiǎo Wén, tīngshuō nǐ bānjiā le?|Tiểu Văn, nghe nói cậu chuyển nhà rồi à?",
     "B|对， 新 家 离 公司 很 近， 环境 也 挺 好 的。|duì, xīn jiā lí gōngsī hěn jìn, huánjìng yě tǐng hǎo de.|Ừ, nhà mới gần công ty, môi trường cũng khá tốt."
    ],
    "qs": [
     {
      "id": "n35-2-c1",
      "q": "小文 的 新 家 怎么样？|Xiǎo Wén de xīn jiā zěnmeyàng?|Nhà mới của Tiểu Văn thế nào?",
      "o": [
       "离 公司 很 近|lí gōngsī hěn jìn",
       "离 公司 很 远|lí gōngsī hěn yuǎn",
       "环境 不 好|huánjìng bù hǎo"
      ],
      "e": 1,
      "x": {
       "y": "Tiểu Văn nói 离公司很近.",
       "n": [
        "远 (xa) ngược với 近 (gần).",
        "Tiểu Văn nói 环境也挺好的."
       ],
       "g": "听说 = nghe nói · 搬家 = chuyển nhà · 挺…的 = khá"
      }
     }
    ]
   },
   {
    "id": "n35-3",
    "d": "hoi",
    "lines": [
     "A|大明， 你 去 哪儿？|Dàmíng, nǐ qù nǎr?|Đại Minh, cậu đi đâu đấy?",
     "B|去 银行 办 一 张 信用卡。|qù yínháng bàn yì zhāng xìnyòngkǎ.|Đi ngân hàng làm một cái thẻ tín dụng."
    ],
    "qs": [
     {
      "id": "n35-3-c1",
      "q": "大明 去 银行 做 什么？|Dàmíng qù yínháng zuò shénme?|Đại Minh đến ngân hàng làm gì?",
      "o": [
       "办 信用卡|bàn xìnyòngkǎ",
       "换 钱|huàn qián",
       "办 银行卡|bàn yínhángkǎ"
      ],
      "e": 1,
      "x": {
       "y": "Đại Minh nói 办一张信用卡.",
       "n": [
        "Hội thoại không nhắc tới đổi tiền.",
        "银行卡 là thẻ ngân hàng, khác 信用卡 (thẻ tín dụng)."
       ],
       "g": "办 = làm (thủ tục) · 张 = tấm, chiếc (lượng từ)"
      }
     }
    ]
   },
   {
    "id": "n35-4",
    "d": "hoi",
    "lines": [
     "A|房间 里 太 热 了。|fángjiān li tài rè le.|Trong phòng nóng quá.",
     "B|空调 坏 了， 明天 才 有 人 来 换。|kōngtiáo huài le, míngtiān cái yǒu rén lái huàn.|Điều hòa hỏng rồi, mai mới có người đến thay."
    ],
    "qs": [
     {
      "id": "n35-4-c1",
      "q": "房间 里 为什么 很 热？|fángjiān li wèishénme hěn rè?|Vì sao trong phòng rất nóng?",
      "o": [
       "空调 坏 了|kōngtiáo huài le",
       "灯 坏 了|dēng huài le",
       "没有 空调|méiyǒu kōngtiáo"
      ],
      "e": 1,
      "x": {
       "y": "Người thứ hai nói 空调坏了.",
       "n": [
        "Hội thoại không nhắc tới 灯.",
        "Phòng có điều hòa, chỉ là bị hỏng."
       ],
       "g": "坏了 = hỏng rồi · 才 = mới (muộn hơn mong muốn) · 换 = thay"
      }
     }
    ]
   },
   {
    "id": "n35-5",
    "d": "hoi",
    "lines": [
     "A|咱们 今天 打扫 一下儿 房间 吧。|zánmen jīntiān dǎsǎo yíxiàr fángjiān ba.|Hôm nay chúng mình dọn phòng đi.",
     "B|好。 小文， 我 扫 地， 你 洗 衣服。|hǎo. Xiǎo Wén, wǒ sǎo dì, nǐ xǐ yīfu.|Được. Tiểu Văn, mình quét nhà, cậu giặt quần áo.",
     "A|洗衣机 在 哪儿？|xǐyījī zài nǎr?|Máy giặt ở đâu?",
     "B|在 卫生间 里。|zài wèishēngjiān li.|Ở trong nhà vệ sinh."
    ],
    "qs": [
     {
      "id": "n35-5-c1",
      "q": "洗衣机 在 哪儿？|xǐyījī zài nǎr?|Máy giặt ở đâu?",
      "o": [
       "卫生间 里|wèishēngjiān li",
       "房间 里|fángjiān li",
       "花园 里|huāyuán li"
      ],
      "e": 3,
      "x": {
       "y": "Người thứ hai nói 在卫生间里.",
       "n": [
        "Họ dọn phòng, nhưng máy giặt không ở trong phòng.",
        "Hội thoại không nhắc tới 花园."
       ],
       "g": "打扫 = quét dọn · 扫地 = quét nhà · 洗衣机 = máy giặt"
      }
     }
    ]
   },
   {
    "id": "n35-6",
    "d": "hoi",
    "lines": [
     "A|这 个 小区 怎么样？|zhè ge xiǎoqū zěnmeyàng?|Khu nhà này thế nào?",
     "B|挺 好 的， 有 一 个 很 大 的 花园。|tǐng hǎo de, yǒu yí ge hěn dà de huāyuán.|Khá tốt, có một vườn hoa rất to.",
     "A|离 学校 远 吗？ 我 女儿 上 初中。|lí xuéxiào yuǎn ma? wǒ nǚ'ér shàng chūzhōng.|Có xa trường không? Con gái tôi học cấp hai.",
     "B|不 远， 走路 十 分钟 就 到 了。|bù yuǎn, zǒulù shí fēnzhōng jiù dào le.|Không xa, đi bộ mười phút là đến."
    ],
    "qs": [
     {
      "id": "n35-6-c1",
      "q": "从 小区 到 学校 要 多 长 时间？|cóng xiǎoqū dào xuéxiào yào duō cháng shíjiān?|Từ khu nhà đến trường mất bao lâu?",
      "o": [
       "走路 十 分钟|zǒulù shí fēnzhōng",
       "走路 二十 分钟|zǒulù èrshí fēnzhōng",
       "开车 十 分钟|kāichē shí fēnzhōng"
      ],
      "e": 3,
      "x": {
       "y": "Người thứ hai nói 走路十分钟就到了.",
       "n": [
        "Hội thoại nói mười phút, không phải hai mươi phút.",
        "Hội thoại nói đi bộ, không nói lái xe."
       ],
       "g": "小区 = khu dân cư · 初中 = trung học cơ sở · 花园 = vườn hoa"
      }
     }
    ]
   },
   {
    "id": "n35-7",
    "d": "hoi",
    "lines": [
     "A|大明， 你 怎么 才 回来？|Dàmíng, nǐ zěnme cái huílai?|Đại Minh, sao giờ cậu mới về?",
     "B|我 去 超市 买 了 很 多 东西。|wǒ qù chāoshì mǎi le hěn duō dōngxi.|Mình đi siêu thị mua nhiều đồ lắm.",
     "A|买 什么 了？|mǎi shénme le?|Mua gì thế?",
     "B|饮料、 纸 和 灯。 我们 家 的 灯 坏 了。|yǐnliào, zhǐ hé dēng. wǒmen jiā de dēng huài le.|Đồ uống, giấy và đèn. Đèn nhà mình hỏng rồi."
    ],
    "qs": [
     {
      "id": "n35-7-c1",
      "q": "大明 为什么 买 灯？|Dàmíng wèishénme mǎi dēng?|Vì sao Đại Minh mua đèn?",
      "o": [
       "家 里 的 灯 坏 了|jiā li de dēng huài le",
       "灯 很 便宜|dēng hěn piányi",
       "要 送 朋友|yào sòng péngyou"
      ],
      "e": 3,
      "x": {
       "y": "Đại Minh nói 我们家的灯坏了.",
       "n": [
        "Hội thoại không nhắc tới giá đèn.",
        "Hội thoại không nhắc tới tặng bạn."
       ],
       "g": "才 = mới (muộn hơn mong đợi) · 坏 = hỏng · 纸 = giấy"
      }
     }
    ]
   },
   {
    "id": "n35-8",
    "d": "cau",
    "lines": [
     "|我们 小区 环境 很 好， 有 花园， 也 有 超市， 买 东西 很 方便。|wǒmen xiǎoqū huánjìng hěn hǎo, yǒu huāyuán, yě yǒu chāoshì, mǎi dōngxi hěn fāngbiàn.|Khu nhà chúng tôi môi trường rất tốt, có vườn hoa, cũng có siêu thị, mua đồ rất tiện."
    ],
    "qs": [
     {
      "id": "n35-8-c1",
      "q": "这 个 小区 有 什么？|zhè ge xiǎoqū yǒu shénme?|Khu nhà này có gì?",
      "o": [
       "花园 和 超市|huāyuán hé chāoshì",
       "银行 和 医院|yínháng hé yīyuàn",
       "学校 和 花园|xuéxiào hé huāyuán"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 有花园，也有超市.",
       "n": [
        "Đoạn nói không nhắc tới 银行 và 医院.",
        "Có 花园 nhưng đoạn nói không nhắc tới 学校."
       ],
       "g": "环境 = môi trường · 方便 = tiện"
      }
     }
    ]
   },
   {
    "id": "n35-9",
    "d": "cau",
    "lines": [
     "|我 今天 太 忙 了， 晚上 十一 点 才 回 家， 回 家 就 睡觉 了。|wǒ jīntiān tài máng le, wǎnshang shíyī diǎn cái huí jiā, huí jiā jiù shuìjiào le.|Hôm nay tôi bận quá, mười một giờ đêm mới về nhà, về đến nhà là đi ngủ luôn."
    ],
    "qs": [
     {
      "id": "n35-9-c1",
      "q": "说话 人 几 点 回 家？|shuōhuà rén jǐ diǎn huí jiā?|Người nói về nhà lúc mấy giờ?",
      "o": [
       "十一 点|shíyī diǎn",
       "十 点|shí diǎn",
       "七 点|qī diǎn"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 晚上十一点才回家.",
       "n": [
        "Đoạn nói không nhắc tới 十点.",
        "Đoạn nói không nhắc tới 七点."
       ],
       "g": "才 = mới (muộn) · 忙 = bận"
      }
     }
    ]
   },
   {
    "id": "n35-10",
    "d": "cau",
    "lines": [
     "|我 的 银行卡 丢 了， 我 需要 去 银行 换 一 张 新 的。|wǒ de yínhángkǎ diū le, wǒ xūyào qù yínháng huàn yì zhāng xīn de.|Thẻ ngân hàng của tôi bị mất, tôi cần đến ngân hàng đổi một cái mới."
    ],
    "qs": [
     {
      "id": "n35-10-c1",
      "q": "说话 人 为什么 要 去 银行？|shuōhuà rén wèishénme yào qù yínháng?|Vì sao người nói phải đến ngân hàng?",
      "o": [
       "银行卡 丢 了|yínhángkǎ diū le",
       "想 办 信用卡|xiǎng bàn xìnyòngkǎ",
       "要 换 钱|yào huàn qián"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 我的银行卡丢了.",
       "n": [
        "Đoạn nói không nhắc tới 信用卡.",
        "换 ở đây là đổi thẻ mới, không phải đổi tiền."
       ],
       "g": "需要 = cần · 换 = đổi"
      }
     }
    ]
   }
  ]
 },
 "36": {
  "texts": [
   {
    "id": "n36-1",
    "d": "hoi",
    "lines": [
     "A|小文， 你 的 飞机 几 点 起飞？|Xiǎo Wén, nǐ de fēijī jǐ diǎn qǐfēi?|Tiểu Văn, máy bay của cậu mấy giờ cất cánh?",
     "B|八 点 一 刻， 但是 晚点 了。|bā diǎn yí kè, dànshì wǎndiǎn le.|Tám giờ mười lăm, nhưng bị trễ rồi."
    ],
    "qs": [
     {
      "id": "n36-1-c1",
      "q": "小文 的 飞机 怎么 了？|Xiǎo Wén de fēijī zěnme le?|Máy bay của Tiểu Văn làm sao?",
      "o": [
       "晚点 了|wǎndiǎn le",
       "起飞 了|qǐfēi le",
       "到 了|dào le"
      ],
      "e": 1,
      "x": {
       "y": "Tiểu Văn nói 但是晚点了.",
       "n": [
        "Máy bay bị trễ, chưa cất cánh.",
        "Hội thoại không nói máy bay đã đến."
       ],
       "g": "起飞 = cất cánh · 一刻 = 15 phút · 晚点 = trễ giờ"
      }
     }
    ]
   },
   {
    "id": "n36-2",
    "d": "hoi",
    "lines": [
     "A|大明， 你 对 这 个 宾馆 满意 吗？|Dàmíng, nǐ duì zhè ge bīnguǎn mǎnyì ma?|Đại Minh, cậu có hài lòng với khách sạn này không?",
     "B|很 满意， 房间 很 干净， 离 海 也 很 近。|hěn mǎnyì, fángjiān hěn gānjìng, lí hǎi yě hěn jìn.|Rất hài lòng, phòng rất sạch, cũng gần biển."
    ],
    "qs": [
     {
      "id": "n36-2-c1",
      "q": "大明 觉得 宾馆 怎么样？|Dàmíng juéde bīnguǎn zěnmeyàng?|Đại Minh thấy khách sạn thế nào?",
      "o": [
       "很 满意|hěn mǎnyì",
       "不 满意|bù mǎnyì",
       "离 海 很 远|lí hǎi hěn yuǎn"
      ],
      "e": 1,
      "x": {
       "y": "Đại Minh nói 很满意.",
       "n": [
        "Đại Minh hài lòng, không phải không hài lòng.",
        "Đại Minh nói 离海也很近 (gần biển)."
       ],
       "g": "宾馆 = khách sạn · 满意 = hài lòng · 海 = biển"
      }
     }
    ]
   },
   {
    "id": "n36-3",
    "d": "hoi",
    "lines": [
     "A|小文， 假期 你 想 去 哪儿 玩儿？|Xiǎo Wén, jiàqī nǐ xiǎng qù nǎr wánr?|Tiểu Văn, kỳ nghỉ cậu muốn đi chơi đâu?",
     "B|我 想 去 草原 骑 马。|wǒ xiǎng qù cǎoyuán qí mǎ.|Mình muốn lên thảo nguyên cưỡi ngựa."
    ],
    "qs": [
     {
      "id": "n36-3-c1",
      "q": "小文 想 去 草原 做 什么？|Xiǎo Wén xiǎng qù cǎoyuán zuò shénme?|Tiểu Văn muốn lên thảo nguyên làm gì?",
      "o": [
       "骑 马|qí mǎ",
       "看 海|kàn hǎi",
       "看 月亮|kàn yuèliang"
      ],
      "e": 1,
      "x": {
       "y": "Tiểu Văn nói 骑马.",
       "n": [
        "Hội thoại không nhắc tới biển.",
        "Hội thoại không nhắc tới mặt trăng."
       ],
       "g": "假期 = kỳ nghỉ · 草原 = thảo nguyên · 骑 = cưỡi"
      }
     }
    ]
   },
   {
    "id": "n36-4",
    "d": "hoi",
    "lines": [
     "A|大明， 除了 牙刷， 你 还 要 带 什么？|Dàmíng, chúle yáshuā, nǐ hái yào dài shénme?|Đại Minh, ngoài bàn chải đánh răng ra, cậu còn phải mang gì?",
     "B|还 要 带 相机 和 护照。|hái yào dài xiàngjī hé hùzhào.|Còn phải mang máy ảnh và hộ chiếu."
    ],
    "qs": [
     {
      "id": "n36-4-c1",
      "q": "大明 还 要 带 什么？|Dàmíng hái yào dài shénme?|Đại Minh còn phải mang gì?",
      "o": [
       "相机 和 护照|xiàngjī hé hùzhào",
       "手机 和 电脑|shǒujī hé diànnǎo",
       "衣服 和 书|yīfu hé shū"
      ],
      "e": 1,
      "x": {
       "y": "Đại Minh nói 还要带相机和护照.",
       "n": [
        "Hội thoại không nhắc tới 手机 và 电脑.",
        "Hội thoại không nhắc tới 衣服 và 书."
       ],
       "g": "除了…还… = ngoài… ra còn… · 牙刷 = bàn chải đánh răng · 相机 = máy ảnh"
      }
     }
    ]
   },
   {
    "id": "n36-5",
    "d": "hoi",
    "lines": [
     "A|司机 先生， 去 机场 要 多 长 时间？|sījī xiānsheng, qù jīchǎng yào duō cháng shíjiān?|Anh tài xế ơi, ra sân bay mất bao lâu?",
     "B|一 个 小时。 您 的 飞机 几 点 起飞？|yí ge xiǎoshí. nín de fēijī jǐ diǎn qǐfēi?|Một tiếng. Máy bay của anh mấy giờ cất cánh?",
     "A|十 点 一 刻。|shí diǎn yí kè.|Mười giờ mười lăm.",
     "B|没 问题， 我们 一定 能 到。|méi wèntí, wǒmen yídìng néng dào.|Không vấn đề gì, chúng ta nhất định đến kịp."
    ],
    "qs": [
     {
      "id": "n36-5-c1",
      "q": "飞机 几 点 起飞？|fēijī jǐ diǎn qǐfēi?|Máy bay mấy giờ cất cánh?",
      "o": [
       "十 点 一 刻|shí diǎn yí kè",
       "十 点|shí diǎn",
       "十一 点|shíyī diǎn"
      ],
      "e": 2,
      "x": {
       "y": "Người thứ nhất nói 十点一刻.",
       "n": [
        "十点一刻 là 10 giờ 15, không phải đúng 10 giờ.",
        "十一点 là 11 giờ; một tiếng là thời gian đi đường."
       ],
       "g": "司机 = tài xế · 一刻 = 15 phút · 一定 = nhất định"
      }
     }
    ]
   },
   {
    "id": "n36-6",
    "d": "hoi",
    "lines": [
     "A|欢迎 你们 来 我们 宾馆！|huānyíng nǐmen lái wǒmen bīnguǎn!|Chào mừng các anh chị đến khách sạn chúng tôi!",
     "B|谢谢。 我们 的 房间 在 几 层？|xièxie. wǒmen de fángjiān zài jǐ céng?|Cảm ơn. Phòng chúng tôi ở tầng mấy?",
     "A|在 八 层。 从 房间 可以 看到 海。|zài bā céng. cóng fángjiān kěyǐ kàndào hǎi.|Ở tầng tám. Từ phòng có thể nhìn thấy biển.",
     "B|太 好 了， 我们 特别 喜欢 海。|tài hǎo le, wǒmen tèbié xǐhuan hǎi.|Tuyệt quá, chúng tôi đặc biệt thích biển."
    ],
    "qs": [
     {
      "id": "n36-6-c1",
      "q": "从 房间 能 看到 什么？|cóng fángjiān néng kàndào shénme?|Từ phòng nhìn thấy được gì?",
      "o": [
       "海|hǎi",
       "草原|cǎoyuán",
       "花园|huāyuán"
      ],
      "e": 2,
      "x": {
       "y": "Người thứ nhất nói 从房间可以看到海.",
       "n": [
        "Hội thoại không nhắc tới 草原.",
        "Hội thoại không nhắc tới 花园."
       ],
       "g": "欢迎 = hoan nghênh, chào mừng · 特别 = đặc biệt"
      }
     }
    ]
   },
   {
    "id": "n36-7",
    "d": "hoi",
    "lines": [
     "A|小文， 你 一直 在 看 手机， 看 什么 呢？|Xiǎo Wén, nǐ yìzhí zài kàn shǒujī, kàn shénme ne?|Tiểu Văn, cậu cứ xem điện thoại suốt, xem gì thế?",
     "B|我 在 看 假期 去 哪儿 玩儿。|wǒ zài kàn jiàqī qù nǎr wánr.|Mình đang xem kỳ nghỉ đi chơi đâu.",
     "A|我 有 个 好 主意， 我们 去 看 海 吧。|wǒ yǒu ge hǎo zhǔyi, wǒmen qù kàn hǎi ba.|Mình có ý này hay, chúng mình đi ngắm biển đi.",
     "B|好 啊， 我 一直 想 去 看 海。|hǎo a, wǒ yìzhí xiǎng qù kàn hǎi.|Hay đấy, mình vẫn luôn muốn đi ngắm biển."
    ],
    "qs": [
     {
      "id": "n36-7-c1",
      "q": "小文 在 手机 上 看 什么？|Xiǎo Wén zài shǒujī shang kàn shénme?|Tiểu Văn xem gì trên điện thoại?",
      "o": [
       "假期 去 哪儿 玩儿|jiàqī qù nǎr wánr",
       "看 海 的 照片|kàn hǎi de zhàopiàn",
       "买 机票|mǎi jīpiào"
      ],
      "e": 1,
      "x": {
       "y": "Tiểu Văn nói 我在看假期去哪儿玩儿.",
       "n": [
        "Ngắm biển là ý kiến sau đó, không phải xem ảnh biển.",
        "Hội thoại không nhắc tới mua vé máy bay."
       ],
       "g": "一直 = suốt, luôn · 主意 = ý kiến, ý tưởng"
      }
     }
    ]
   },
   {
    "id": "n36-8",
    "d": "cau",
    "lines": [
     "|这 次 假期 我们 去 了 草原。 那儿 有 很 多 牛 和 羊， 晚上 的 月亮 特别 大。|zhè cì jiàqī wǒmen qù le cǎoyuán. nàr yǒu hěn duō niú hé yáng, wǎnshang de yuèliang tèbié dà.|Kỳ nghỉ lần này chúng tôi lên thảo nguyên. Ở đó có rất nhiều bò và cừu, mặt trăng buổi tối đặc biệt to."
    ],
    "qs": [
     {
      "id": "n36-8-c1",
      "q": "草原 上 有 很 多 什么？|cǎoyuán shang yǒu hěn duō shénme?|Trên thảo nguyên có nhiều gì?",
      "o": [
       "牛 和 羊|niú hé yáng",
       "马 和 羊|mǎ hé yáng",
       "牛 和 马|niú hé mǎ"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 有很多牛和羊.",
       "n": [
        "Có 羊 nhưng đoạn nói không nhắc tới 马.",
        "Có 牛 nhưng đoạn nói không nhắc tới 马."
       ],
       "g": "牛 = bò · 羊 = dê, cừu · 月亮 = mặt trăng"
      }
     }
    ]
   },
   {
    "id": "n36-9",
    "d": "cau",
    "lines": [
     "|除了 小文 以外， 我们 班 的 同学 都 去 过 北京。|chúle Xiǎo Wén yǐwài, wǒmen bān de tóngxué dōu qù guo Běijīng.|Trừ Tiểu Văn ra, các bạn lớp chúng tôi đều đã đi Bắc Kinh."
    ],
    "qs": [
     {
      "id": "n36-9-c1",
      "q": "谁 没 去 过 北京？|shéi méi qù guo Běijīng?|Ai chưa đi Bắc Kinh?",
      "o": [
       "小文|Xiǎo Wén",
       "说话 人|shuōhuà rén",
       "大明|Dàmíng"
      ],
      "e": 0,
      "x": {
       "y": "除了小文以外…都去过 = trừ Tiểu Văn ra thì ai cũng đi rồi, nên Tiểu Văn chưa đi.",
       "n": [
        "Người nói thuộc 我们班, đều đã đi.",
        "Đoạn nói không nhắc tới 大明."
       ],
       "g": "除了…以外，…都… = trừ… ra, … đều"
      }
     }
    ]
   },
   {
    "id": "n36-10",
    "d": "cau",
    "lines": [
     "|我们 的 飞机 晚点 了， 九 点 半 才 能 起飞， 还 要 等 一 个 小时。|wǒmen de fēijī wǎndiǎn le, jiǔ diǎn bàn cái néng qǐfēi, hái yào děng yí ge xiǎoshí.|Máy bay của chúng tôi bị trễ, chín rưỡi mới cất cánh được, còn phải đợi một tiếng nữa."
    ],
    "qs": [
     {
      "id": "n36-10-c1",
      "q": "他们 还 要 等 多 长 时间？|tāmen hái yào děng duō cháng shíjiān?|Họ còn phải đợi bao lâu?",
      "o": [
       "一 个 小时|yí ge xiǎoshí",
       "半 个 小时|bàn ge xiǎoshí",
       "两 个 小时|liǎng ge xiǎoshí"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 还要等一个小时.",
       "n": [
        "半 (rưỡi) chỉ có trong 九点半, là giờ cất cánh.",
        "Đoạn nói không nhắc tới 两个小时."
       ],
       "g": "晚点 = trễ giờ · 才 = mới · 等 = đợi"
      }
     }
    ]
   }
  ]
 },
 "37": {
  "texts": [
   {
    "id": "n37-1",
    "d": "hoi",
    "lines": [
     "A|大明， 你 对 什么 感兴趣？|Dàmíng, nǐ duì shénme gǎn xìngqù?|Đại Minh, cậu có hứng thú với cái gì?",
     "B|我 对 音乐 很 感兴趣， 也 喜欢 照相。|wǒ duì yīnyuè hěn gǎn xìngqù, yě xǐhuan zhàoxiàng.|Mình rất thích âm nhạc, cũng thích chụp ảnh."
    ],
    "qs": [
     {
      "id": "n37-1-c1",
      "q": "大明 对 什么 感兴趣？|Dàmíng duì shénme gǎn xìngqù?|Đại Minh có hứng thú với cái gì?",
      "o": [
       "音乐|yīnyuè",
       "运动|yùndòng",
       "电影|diànyǐng"
      ],
      "e": 1,
      "x": {
       "y": "Đại Minh nói 我对音乐很感兴趣.",
       "n": [
        "Hội thoại không nhắc tới 运动.",
        "Hội thoại không nhắc tới 电影."
       ],
       "g": "对…感兴趣 = có hứng thú với… · 照相 = chụp ảnh"
      }
     }
    ]
   },
   {
    "id": "n37-2",
    "d": "hoi",
    "lines": [
     "A|小文， 你 收到 我 的 邮件 了 吗？|Xiǎo Wén, nǐ shōudào wǒ de yóujiàn le ma?|Tiểu Văn, cậu nhận được email của mình chưa?",
     "B|还 没有。 我 今天 没 看 电脑。|hái méiyǒu. wǒ jīntiān méi kàn diànnǎo.|Chưa. Hôm nay mình chưa xem máy tính."
    ],
    "qs": [
     {
      "id": "n37-2-c1",
      "q": "小文 收到 邮件 了 吗？|Xiǎo Wén shōudào yóujiàn le ma?|Tiểu Văn đã nhận được email chưa?",
      "o": [
       "还 没有|hái méiyǒu",
       "收到 了|shōudào le",
       "收到 两 封|shōudào liǎng fēng"
      ],
      "e": 1,
      "x": {
       "y": "Tiểu Văn nói 还没有.",
       "n": [
        "Tiểu Văn chưa nhận được.",
        "Hội thoại không nhắc tới hai bức thư."
       ],
       "g": "收到 = nhận được · 邮件 = thư điện tử"
      }
     }
    ]
   },
   {
    "id": "n37-3",
    "d": "hoi",
    "lines": [
     "A|小文， 这 双 鞋 怎么样？|Xiǎo Wén, zhè shuāng xié zěnmeyàng?|Tiểu Văn, đôi giày này thế nào?",
     "B|颜色 太 难看 了， 换 一 双 吧。|yánsè tài nánkàn le, huàn yì shuāng ba.|Màu xấu quá, đổi đôi khác đi."
    ],
    "qs": [
     {
      "id": "n37-3-c1",
      "q": "小文 觉得 这 双 鞋 怎么样？|Xiǎo Wén juéde zhè shuāng xié zěnmeyàng?|Tiểu Văn thấy đôi giày này thế nào?",
      "o": [
       "颜色 难看|yánsè nánkàn",
       "很 好看|hěn hǎokàn",
       "太 贵 了|tài guì le"
      ],
      "e": 1,
      "x": {
       "y": "Tiểu Văn nói 颜色太难看了.",
       "n": [
        "难看 (xấu) ngược với 好看 (đẹp).",
        "Hội thoại không nhắc tới giá."
       ],
       "g": "鞋 = giày · 难看 = xấu, khó coi · 双 = đôi"
      }
     }
    ]
   },
   {
    "id": "n37-4",
    "d": "hoi",
    "lines": [
     "A|大明， 你 每 天 怎么 锻炼 身体？|Dàmíng, nǐ měi tiān zěnme duànliàn shēntǐ?|Đại Minh, ngày nào cậu tập thể dục thế nào?",
     "B|我 早上 去 爬 山。|wǒ zǎoshang qù pá shān.|Buổi sáng mình đi leo núi."
    ],
    "qs": [
     {
      "id": "n37-4-c1",
      "q": "大明 每 天 早上 做 什么？|Dàmíng měi tiān zǎoshang zuò shénme?|Sáng nào Đại Minh cũng làm gì?",
      "o": [
       "爬 山|pá shān",
       "跑步|pǎobù",
       "游泳|yóuyǒng"
      ],
      "e": 1,
      "x": {
       "y": "Đại Minh nói 我早上去爬山.",
       "n": [
        "Hội thoại không nhắc tới 跑步.",
        "Hội thoại không nhắc tới 游泳."
       ],
       "g": "锻炼 = rèn luyện, tập thể dục · 爬山 = leo núi"
      }
     }
    ]
   },
   {
    "id": "n37-5",
    "d": "hoi",
    "lines": [
     "A|小文， 你 怎么 了？ 为什么 哭？|Xiǎo Wén, nǐ zěnme le? wèishénme kū?|Tiểu Văn, cậu sao thế? Sao lại khóc?",
     "B|我 考试 没 考 好， 很 难过。|wǒ kǎoshì méi kǎo hǎo, hěn nánguò.|Mình thi không tốt, buồn lắm.",
     "A|别 难过 了， 下 次 一定 能 考 好。|bié nánguò le, xià cì yídìng néng kǎo hǎo.|Đừng buồn nữa, lần sau nhất định sẽ thi tốt.",
     "B|谢谢 你， 我 要 多 学习。|xièxie nǐ, wǒ yào duō xuéxí.|Cảm ơn cậu, mình phải học nhiều hơn."
    ],
    "qs": [
     {
      "id": "n37-5-c1",
      "q": "小文 为什么 哭？|Xiǎo Wén wèishénme kū?|Vì sao Tiểu Văn khóc?",
      "o": [
       "考试 没 考 好|kǎoshì méi kǎo hǎo",
       "东西 丢 了|dōngxi diū le",
       "身体 不 舒服|shēntǐ bù shūfu"
      ],
      "e": 1,
      "x": {
       "y": "Tiểu Văn nói 我考试没考好.",
       "n": [
        "Hội thoại không nhắc tới mất đồ.",
        "Hội thoại không nhắc tới sức khỏe."
       ],
       "g": "哭 = khóc · 难过 = buồn"
      }
     }
    ]
   },
   {
    "id": "n37-6",
    "d": "hoi",
    "lines": [
     "A|大明， 你 拍照 的 水平 真 高！|Dàmíng, nǐ pāizhào de shuǐpíng zhēn gāo!|Đại Minh, trình độ chụp ảnh của cậu cao thật!",
     "B|哈哈， 谢谢！ 我 常常 早上 去 拍照。|hāha, xièxie! wǒ chángcháng zǎoshang qù pāizhào.|Ha ha, cảm ơn! Mình thường đi chụp ảnh vào buổi sáng.",
     "A|为什么 早上 去？|wèishénme zǎoshang qù?|Sao lại đi buổi sáng?",
     "B|早上 的 太阳 很 好看， 人 也 少。|zǎoshang de tàiyáng hěn hǎokàn, rén yě shǎo.|Mặt trời buổi sáng rất đẹp, người cũng ít."
    ],
    "qs": [
     {
      "id": "n37-6-c1",
      "q": "大明 为什么 早上 去 拍照？|Dàmíng wèishénme zǎoshang qù pāizhào?|Vì sao Đại Minh đi chụp ảnh buổi sáng?",
      "o": [
       "太阳 好看， 人 少|tàiyáng hǎokàn, rén shǎo",
       "早上 有 时间|zǎoshang yǒu shíjiān",
       "早上 不 冷|zǎoshang bù lěng"
      ],
      "e": 3,
      "x": {
       "y": "Đại Minh nói 早上的太阳很好看，人也少.",
       "n": [
        "Hội thoại không nói buổi sáng Đại Minh rảnh.",
        "Hội thoại không nhắc tới thời tiết lạnh hay không."
       ],
       "g": "拍照 = chụp ảnh · 水平 = trình độ · 太阳 = mặt trời"
      }
     }
    ]
   },
   {
    "id": "n37-7",
    "d": "hoi",
    "lines": [
     "A|音乐 会 几 点 结束？|yīnyuè huì jǐ diǎn jiéshù?|Buổi hòa nhạc mấy giờ kết thúc?",
     "B|九 点 半。|jiǔ diǎn bàn.|Chín rưỡi.",
     "A|太 晚 了， 我 明天 还 要 上班。|tài wǎn le, wǒ míngtiān hái yào shàngbān.|Muộn quá, mai mình còn phải đi làm.",
     "B|那 我们 早 一点儿 走 吧。|nà wǒmen zǎo yìdiǎnr zǒu ba.|Vậy mình về sớm một chút nhé."
    ],
    "qs": [
     {
      "id": "n37-7-c1",
      "q": "音乐 会 几 点 结束？|yīnyuè huì jǐ diǎn jiéshù?|Buổi hòa nhạc mấy giờ kết thúc?",
      "o": [
       "九 点 半|jiǔ diǎn bàn",
       "八 点|bā diǎn",
       "十 点 半|shí diǎn bàn"
      ],
      "e": 1,
      "x": {
       "y": "Người thứ hai nói 九点半.",
       "n": [
        "Hội thoại không nhắc tới 八点.",
        "Hội thoại không nhắc tới 十点半."
       ],
       "g": "结束 = kết thúc · 音乐会 = buổi hòa nhạc"
      }
     }
    ]
   },
   {
    "id": "n37-8",
    "d": "cau",
    "lines": [
     "|我 给 奶奶 写 了 一 封 信， 奶奶 终于 收到 了， 特别 高兴。|wǒ gěi nǎinai xiě le yì fēng xìn, nǎinai zhōngyú shōudào le, tèbié gāoxìng.|Tôi viết cho bà một bức thư, cuối cùng bà cũng nhận được, vui lắm."
    ],
    "qs": [
     {
      "id": "n37-8-c1",
      "q": "奶奶 为什么 高兴？|nǎinai wèishénme gāoxìng?|Vì sao bà vui?",
      "o": [
       "收到 了 信|shōudào le xìn",
       "收到 了 邮件|shōudào le yóujiàn",
       "收到 了 照片|shōudào le zhàopiàn"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 写了一封信，奶奶终于收到了.",
       "n": [
        "邮件 là thư điện tử; đoạn nói là thư viết tay (信).",
        "Đoạn nói không nhắc tới 照片."
       ],
       "g": "封 = bức, lá (thư) · 终于 = cuối cùng (cũng) · 信 = thư"
      }
     }
    ]
   },
   {
    "id": "n37-9",
    "d": "cau",
    "lines": [
     "|今天 比较 冷， 我 穿 了 大衣 去 上班。|jīntiān bǐjiào lěng, wǒ chuān le dàyī qù shàngbān.|Hôm nay khá lạnh, tôi mặc áo khoác dài đi làm."
    ],
    "qs": [
     {
      "id": "n37-9-c1",
      "q": "今天 天气 怎么样？|jīntiān tiānqì zěnmeyàng?|Thời tiết hôm nay thế nào?",
      "o": [
       "比较 冷|bǐjiào lěng",
       "很 热|hěn rè",
       "下雨 了|xiàyǔ le"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 今天比较冷.",
       "n": [
        "热 (nóng) ngược với 冷 (lạnh).",
        "Đoạn nói không nhắc tới mưa."
       ],
       "g": "比较 = tương đối, khá · 大衣 = áo khoác dài"
      }
     }
    ]
   },
   {
    "id": "n37-10",
    "d": "cau",
    "lines": [
     "|我 弟弟 不 太 喜欢 锻炼， 但是 对 打 篮球 很 感兴趣。|wǒ dìdi bú tài xǐhuan duànliàn, dànshì duì dǎ lánqiú hěn gǎn xìngqù.|Em trai tôi không thích tập thể dục lắm, nhưng rất thích chơi bóng rổ."
    ],
    "qs": [
     {
      "id": "n37-10-c1",
      "q": "弟弟 对 什么 感兴趣？|dìdi duì shénme gǎn xìngqù?|Em trai có hứng thú với cái gì?",
      "o": [
       "打 篮球|dǎ lánqiú",
       "音乐|yīnyuè",
       "爬 山|pá shān"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 对打篮球很感兴趣.",
       "n": [
        "Đoạn nói không nhắc tới 音乐.",
        "Đoạn nói không nhắc tới 爬山."
       ],
       "g": "锻炼 = rèn luyện · 感兴趣 = có hứng thú"
      }
     }
    ]
   }
  ]
 },
 "38": {
  "texts": [
   {
    "id": "n38-1",
    "d": "hoi",
    "lines": [
     "A|请 问， 这 是 去 北京 的 高铁 吗？|qǐng wèn, zhè shì qù Běijīng de gāotiě ma?|Xin hỏi, đây có phải tàu cao tốc đi Bắc Kinh không?",
     "B|不 是， 去 北京 的 高铁 在 后面。|bú shì, qù Běijīng de gāotiě zài hòumiàn.|Không phải, tàu cao tốc đi Bắc Kinh ở phía sau."
    ],
    "qs": [
     {
      "id": "n38-1-c1",
      "q": "去 北京 的 高铁 在 哪儿？|qù Běijīng de gāotiě zài nǎr?|Tàu cao tốc đi Bắc Kinh ở đâu?",
      "o": [
       "在 后面|zài hòumiàn",
       "在 前面|zài qiánmiàn",
       "在 这儿|zài zhèr"
      ],
      "e": 1,
      "x": {
       "y": "Người thứ hai nói 在后面.",
       "n": [
        "前面 (phía trước) ngược với 后面 (phía sau).",
        "Người thứ hai nói 不是, tức tàu ở đây không đi Bắc Kinh."
       ],
       "g": "高铁 = tàu cao tốc · 后面 = phía sau"
      }
     }
    ]
   },
   {
    "id": "n38-2",
    "d": "hoi",
    "lines": [
     "A|快 走 吧， 我们 要 迟到 了！|kuài zǒu ba, wǒmen yào chídào le!|Đi nhanh lên, chúng mình sắp muộn rồi!",
     "B|别 急， 还 有 二十 分钟。|bié jí, hái yǒu èrshí fēnzhōng.|Đừng vội, còn hai mươi phút nữa."
    ],
    "qs": [
     {
      "id": "n38-2-c1",
      "q": "还 有 多 长 时间？|hái yǒu duō cháng shíjiān?|Còn bao nhiêu thời gian?",
      "o": [
       "二十 分钟|èrshí fēnzhōng",
       "十 分钟|shí fēnzhōng",
       "一 个 小时|yí ge xiǎoshí"
      ],
      "e": 1,
      "x": {
       "y": "Người thứ hai nói 还有二十分钟.",
       "n": [
        "Hội thoại không nhắc tới 十分钟.",
        "Hội thoại không nhắc tới 一个小时."
       ],
       "g": "迟到 = đến muộn · 急 = vội"
      }
     }
    ]
   },
   {
    "id": "n38-3",
    "d": "hoi",
    "lines": [
     "A|小文， 走路 的 时候 别 看 手机， 要 小心。|Xiǎo Wén, zǒulù de shíhou bié kàn shǒujī, yào xiǎoxīn.|Tiểu Văn, lúc đi bộ đừng xem điện thoại, phải cẩn thận.",
     "B|好 的， 我 知道 了。 安全 最 重要！|hǎo de, wǒ zhīdào le. ānquán zuì zhòngyào!|Vâng, mình biết rồi. An toàn là quan trọng nhất!"
    ],
    "qs": [
     {
      "id": "n38-3-c1",
      "q": "走路 的 时候 不 应该 做 什么？|zǒulù de shíhou bù yīnggāi zuò shénme?|Lúc đi bộ không nên làm gì?",
      "o": [
       "看 手机|kàn shǒujī",
       "看 红绿灯|kàn hónglǜdēng",
       "走 路边|zǒu lùbiān"
      ],
      "e": 0,
      "x": {
       "y": "Người thứ nhất nói 走路的时候别看手机.",
       "n": [
        "Nhìn đèn giao thông là việc nên làm, hội thoại không cấm.",
        "Hội thoại không nhắc tới đi ven đường."
       ],
       "g": "小心 = cẩn thận · 安全 = an toàn"
      }
     }
    ]
   },
   {
    "id": "n38-4",
    "d": "hoi",
    "lines": [
     "A|大明， 如果 明天 下雨， 你 还 去 吗？|Dàmíng, rúguǒ míngtiān xiàyǔ, nǐ hái qù ma?|Đại Minh, nếu mai trời mưa, cậu còn đi không?",
     "B|下雨 就 不 去 了， 在 家 看 书。|xiàyǔ jiù bú qù le, zài jiā kàn shū.|Mưa thì không đi nữa, ở nhà đọc sách."
    ],
    "qs": [
     {
      "id": "n38-4-c1",
      "q": "如果 下雨， 大明 做 什么？|rúguǒ xiàyǔ, Dàmíng zuò shénme?|Nếu trời mưa, Đại Minh làm gì?",
      "o": [
       "在 家 看 书|zài jiā kàn shū",
       "还 去|hái qù",
       "去 看 电影|qù kàn diànyǐng"
      ],
      "e": 1,
      "x": {
       "y": "Đại Minh nói 下雨就不去了，在家看书.",
       "n": [
        "Đại Minh nói 不去了.",
        "Hội thoại không nhắc tới xem phim."
       ],
       "g": "如果…就… = nếu… thì…"
      }
     }
    ]
   },
   {
    "id": "n38-5",
    "d": "hoi",
    "lines": [
     "A|您 好， 检票 了， 请 给 我 看 一下儿 您 的 车票。|nín hǎo, jiǎnpiào le, qǐng gěi wǒ kàn yíxiàr nín de chēpiào.|Chào anh, soát vé đây, cho tôi xem vé tàu của anh.",
     "B|对不起， 我 的 车票 在 手机 上。|duìbuqǐ, wǒ de chēpiào zài shǒujī shang.|Xin lỗi, vé của tôi ở trên điện thoại.",
     "A|没关系， 手机 上 的 也 可以。|méiguānxi, shǒujī shang de yě kěyǐ.|Không sao, vé trên điện thoại cũng được.",
     "B|好 的， 请 您 看。|hǎo de, qǐng nín kàn.|Vâng, mời anh xem."
    ],
    "qs": [
     {
      "id": "n38-5-c1",
      "q": "车票 在 哪儿？|chēpiào zài nǎr?|Vé tàu ở đâu?",
      "o": [
       "在 手机 上|zài shǒujī shang",
       "在 包 里|zài bāo li",
       "在 箱子 里|zài xiāngzi li"
      ],
      "e": 1,
      "x": {
       "y": "Người thứ hai nói 我的车票在手机上.",
       "n": [
        "Hội thoại không nhắc tới 包.",
        "Hội thoại không nhắc tới 箱子."
       ],
       "g": "检票 = soát vé · 车票 = vé tàu, vé xe"
      }
     }
    ]
   },
   {
    "id": "n38-6",
    "d": "hoi",
    "lines": [
     "A|大明， 你 以前 坐 过 高铁 吗？|Dàmíng, nǐ yǐqián zuò guo gāotiě ma?|Đại Minh, trước đây cậu đi tàu cao tốc bao giờ chưa?",
     "B|没 坐 过。 高铁 怎么样？|méi zuò guo. gāotiě zěnmeyàng?|Chưa đi bao giờ. Tàu cao tốc thế nào?",
     "A|又 快 又 安静， 很 舒服。|yòu kuài yòu ānjìng, hěn shūfu.|Vừa nhanh vừa yên tĩnh, rất dễ chịu.",
     "B|那 下 次 我 也 坐 高铁。|nà xià cì wǒ yě zuò gāotiě.|Vậy lần sau mình cũng đi tàu cao tốc."
    ],
    "qs": [
     {
      "id": "n38-6-c1",
      "q": "大明 以前 坐 过 高铁 吗？|Dàmíng yǐqián zuò guo gāotiě ma?|Trước đây Đại Minh đã đi tàu cao tốc chưa?",
      "o": [
       "没 坐 过|méi zuò guo",
       "坐 过 一 次|zuò guo yí cì",
       "常常 坐|chángcháng zuò"
      ],
      "e": 1,
      "x": {
       "y": "Đại Minh nói 没坐过.",
       "n": [
        "Đại Minh nói 没坐过, tức là chưa đi lần nào.",
        "Đại Minh chưa đi bao giờ, nên không thể là 常常坐 (thường đi)."
       ],
       "g": "以前 = trước đây · 安静 = yên tĩnh · 过 = đã từng"
      }
     }
    ]
   },
   {
    "id": "n38-7",
    "d": "hoi",
    "lines": [
     "A|小文， 你 打算 怎么 去 北京南站？|Xiǎo Wén, nǐ dǎsuàn zěnme qù Běijīng Nánzhàn?|Tiểu Văn, cậu định đến ga Nam Bắc Kinh bằng gì?",
     "B|坐 地铁， 地铁 比 出租车 快。|zuò dìtiě, dìtiě bǐ chūzūchē kuài.|Đi tàu điện ngầm, tàu điện ngầm nhanh hơn taxi.",
     "A|那 你 必须 早 一点儿 走， 八 点 的 高铁 不 等 人。|nà nǐ bìxū zǎo yìdiǎnr zǒu, bā diǎn de gāotiě bù děng rén.|Vậy cậu phải đi sớm một chút, tàu cao tốc tám giờ không đợi ai đâu.",
     "B|好， 我 七 点 就 走。|hǎo, wǒ qī diǎn jiù zǒu.|Được, bảy giờ mình đi luôn."
    ],
    "qs": [
     {
      "id": "n38-7-c1",
      "q": "小文 打算 怎么 去 北京南站？|Xiǎo Wén dǎsuàn zěnme qù Běijīng Nánzhàn?|Tiểu Văn định đến ga Nam Bắc Kinh bằng gì?",
      "o": [
       "坐 地铁|zuò dìtiě",
       "坐 出租车|zuò chūzūchē",
       "坐 公交车|zuò gōngjiāochē"
      ],
      "e": 1,
      "x": {
       "y": "Tiểu Văn nói 坐地铁.",
       "n": [
        "Tiểu Văn chỉ so sánh: tàu điện ngầm nhanh hơn taxi.",
        "Hội thoại không nhắc tới xe buýt."
       ],
       "g": "打算 = dự định · 必须 = phải · 北京南站 = ga Nam Bắc Kinh"
      }
     }
    ]
   },
   {
    "id": "n38-8",
    "d": "cau",
    "lines": [
     "|以前 我 常常 迟到， 后来 我 每 天 早 半 个 小时 起床， 就 不 迟到 了。|yǐqián wǒ chángcháng chídào, hòulái wǒ měi tiān zǎo bàn ge xiǎoshí qǐchuáng, jiù bù chídào le.|Trước đây tôi hay đến muộn, sau đó ngày nào tôi cũng dậy sớm nửa tiếng, thế là không muộn nữa."
    ],
    "qs": [
     {
      "id": "n38-8-c1",
      "q": "说话 人 现在 怎么样？|shuōhuà rén xiànzài zěnmeyàng?|Người nói bây giờ thế nào?",
      "o": [
       "不 迟到 了|bù chídào le",
       "常常 迟到|chángcháng chídào",
       "起床 很 晚|qǐchuáng hěn wǎn"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 就不迟到了.",
       "n": [
        "常常迟到 là trước đây (以前).",
        "Người nói dậy sớm hơn, không phải muộn."
       ],
       "g": "以前 = trước đây · 后来 = sau đó · 迟到 = đến muộn"
      }
     }
    ]
   },
   {
    "id": "n38-9",
    "d": "cau",
    "lines": [
     "|坐 高铁 的 时候 要 安静， 听 音乐 必须 用 耳机。|zuò gāotiě de shíhou yào ānjìng, tīng yīnyuè bìxū yòng ěrjī.|Khi đi tàu cao tốc phải giữ yên tĩnh, nghe nhạc phải dùng tai nghe."
    ],
    "qs": [
     {
      "id": "n38-9-c1",
      "q": "在 高铁 上 听 音乐 要 用 什么？|zài gāotiě shang tīng yīnyuè yào yòng shénme?|Nghe nhạc trên tàu cao tốc phải dùng gì?",
      "o": [
       "耳机|ěrjī",
       "充电宝|chōngdiànbǎo",
       "电脑|diànnǎo"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 听音乐必须用耳机.",
       "n": [
        "Đoạn nói không nhắc tới 充电宝.",
        "Đoạn nói không nhắc tới 电脑."
       ],
       "g": "安静 = yên tĩnh · 必须 = phải · 耳机 = tai nghe"
      }
     }
    ]
   },
   {
    "id": "n38-10",
    "d": "cau",
    "lines": [
     "|越 来 越 多 的 人 选择 坐 高铁， 因为 高铁 又 快 又 安全。|yuè lái yuè duō de rén xuǎnzé zuò gāotiě, yīnwèi gāotiě yòu kuài yòu ānquán.|Ngày càng nhiều người chọn đi tàu cao tốc, vì tàu cao tốc vừa nhanh vừa an toàn."
    ],
    "qs": [
     {
      "id": "n38-10-c1",
      "q": "为什么 很 多 人 选择 坐 高铁？|wèishénme hěn duō rén xuǎnzé zuò gāotiě?|Vì sao nhiều người chọn đi tàu cao tốc?",
      "o": [
       "又 快 又 安全|yòu kuài yòu ānquán",
       "很 便宜|hěn piányi",
       "可以 睡觉|kěyǐ shuìjiào"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 因为高铁又快又安全.",
       "n": [
        "Đoạn nói không nhắc tới giá.",
        "Đoạn nói không nhắc tới ngủ."
       ],
       "g": "越来越 = càng ngày càng · 选择 = lựa chọn · 安全 = an toàn"
      }
     }
    ]
   }
  ]
 },
 "39": {
  "texts": [
   {
    "id": "n39-1",
    "d": "hoi",
    "lines": [
     "A|小文， 这 条 裙子 合适 吗？|Xiǎo Wén, zhè tiáo qúnzi héshì ma?|Tiểu Văn, chiếc váy này có vừa không?",
     "B|有点儿 短， 我 想 换 一 条 长 的。|yǒudiǎnr duǎn, wǒ xiǎng huàn yì tiáo cháng de.|Hơi ngắn, mình muốn đổi một chiếc dài."
    ],
    "qs": [
     {
      "id": "n39-1-c1",
      "q": "小文 觉得 裙子 怎么样？|Xiǎo Wén juéde qúnzi zěnmeyàng?|Tiểu Văn thấy chiếc váy thế nào?",
      "o": [
       "有点儿 短|yǒudiǎnr duǎn",
       "有点儿 长|yǒudiǎnr cháng",
       "太 贵 了|tài guì le"
      ],
      "e": 1,
      "x": {
       "y": "Tiểu Văn nói 有点儿短.",
       "n": [
        "Tiểu Văn muốn đổi chiếc dài, vì chiếc này ngắn.",
        "Hội thoại không nhắc tới giá."
       ],
       "g": "裙子 = váy · 合适 = vừa, phù hợp · 条 = chiếc (lượng từ)"
      }
     }
    ]
   },
   {
    "id": "n39-2",
    "d": "hoi",
    "lines": [
     "A|西瓜 多少 钱 一 斤？|xīguā duōshao qián yì jīn?|Dưa hấu bao nhiêu tiền một cân?",
     "B|两 块 五， 很 新鲜， 也 很 甜。|liǎng kuài wǔ, hěn xīnxiān, yě hěn tián.|Hai tệ rưỡi, rất tươi, cũng rất ngọt."
    ],
    "qs": [
     {
      "id": "n39-2-c1",
      "q": "西瓜 多少 钱 一 斤？|xīguā duōshao qián yì jīn?|Dưa hấu bao nhiêu tiền một cân?",
      "o": [
       "两 块 五|liǎng kuài wǔ",
       "两 块|liǎng kuài",
       "五 块|wǔ kuài"
      ],
      "e": 1,
      "x": {
       "y": "Người thứ hai nói 两块五 (2,5 tệ).",
       "n": [
        "两块 là 2 tệ, thiếu năm hào.",
        "五 ở đây là năm hào (五毛), không phải năm tệ."
       ],
       "g": "斤 = cân (0,5 kg) · 新鲜 = tươi · 甜 = ngọt"
      }
     }
    ]
   },
   {
    "id": "n39-3",
    "d": "hoi",
    "lines": [
     "A|大明， 你 的 自行车 是 新 的 吗？|Dàmíng, nǐ de zìxíngchē shì xīn de ma?|Đại Minh, xe đạp của cậu là xe mới à?",
     "B|不 是， 是 旧 的， 是 我 哥哥 的。|bú shì, shì jiù de, shì wǒ gēge de.|Không, xe cũ, là của anh trai mình."
    ],
    "qs": [
     {
      "id": "n39-3-c1",
      "q": "大明 的 自行车 是 谁 的？|Dàmíng de zìxíngchē shì shéi de?|Xe đạp của Đại Minh là của ai?",
      "o": [
       "哥哥 的|gēge de",
       "爸爸 的|bàba de",
       "新 买 的|xīn mǎi de"
      ],
      "e": 1,
      "x": {
       "y": "Đại Minh nói 是我哥哥的.",
       "n": [
        "Hội thoại không nhắc tới 爸爸.",
        "Đại Minh nói xe 旧 (cũ), không phải mới mua."
       ],
       "g": "自行车 = xe đạp · 旧 = cũ"
      }
     }
    ]
   },
   {
    "id": "n39-4",
    "d": "hoi",
    "lines": [
     "A|这 两 件 衣服， 你 决定 买 哪 件？|zhè liǎng jiàn yīfu, nǐ juédìng mǎi nǎ jiàn?|Hai cái áo này, cậu quyết định mua cái nào?",
     "B|黄色 的 那 件， 大小 更 合适。|huángsè de nà jiàn, dàxiǎo gèng héshì.|Cái màu vàng, cỡ vừa hơn."
    ],
    "qs": [
     {
      "id": "n39-4-c1",
      "q": "要 买 哪 件 衣服？|yào mǎi nǎ jiàn yīfu?|Định mua cái áo nào?",
      "o": [
       "黄色 的|huángsè de",
       "白色 的|báisè de",
       "两 件 都 买|liǎng jiàn dōu mǎi"
      ],
      "e": 1,
      "x": {
       "y": "Người thứ hai nói 黄色的那件.",
       "n": [
        "Hội thoại không nhắc tới màu trắng.",
        "Chỉ chọn một cái (哪件 → 那件)."
       ],
       "g": "决定 = quyết định · 大小 = kích cỡ · 更 = hơn"
      }
     }
    ]
   },
   {
    "id": "n39-5",
    "d": "hoi",
    "lines": [
     "A|你 好， 香蕉 怎么 卖？|nǐ hǎo, xiāngjiāo zěnme mài?|Chào chị, chuối bán thế nào?",
     "B|三 块 一 斤。|sān kuài yì jīn.|Ba tệ một cân.",
     "A|我 要 两 斤， 再 要 一 个 西瓜。|wǒ yào liǎng jīn, zài yào yí ge xīguā.|Tôi lấy hai cân, lấy thêm một quả dưa hấu.",
     "B|好 的， 一共 二十 块。|hǎo de, yígòng èrshí kuài.|Vâng, tổng cộng hai mươi tệ."
    ],
    "qs": [
     {
      "id": "n39-5-c1",
      "q": "一共 多少 钱？|yígòng duōshao qián?|Tổng cộng bao nhiêu tiền?",
      "o": [
       "二十 块|èrshí kuài",
       "三 块|sān kuài",
       "六 块|liù kuài"
      ],
      "e": 3,
      "x": {
       "y": "Người thứ hai nói 一共二十块.",
       "n": [
        "三块 là giá một cân chuối.",
        "六块 chỉ là tiền hai cân chuối, chưa có dưa hấu."
       ],
       "g": "怎么卖 = bán thế nào (hỏi giá) · 一共 = tổng cộng · 香蕉 = chuối"
      }
     }
    ]
   },
   {
    "id": "n39-6",
    "d": "hoi",
    "lines": [
     "A|小文， 你 哥哥 什么 时候 结婚？|Xiǎo Wén, nǐ gēge shénme shíhou jiéhūn?|Tiểu Văn, anh trai cậu khi nào cưới?",
     "B|下 个 月， 我 要 买 一 条 新 裙子。|xià ge yuè, wǒ yào mǎi yì tiáo xīn qúnzi.|Tháng sau, mình phải mua một chiếc váy mới.",
     "A|买 什么 颜色 的？|mǎi shénme yánsè de?|Mua màu gì?",
     "B|黄色 的， 不但 好看， 而且 不 太 贵。|huángsè de, búdàn hǎokàn, érqiě bú tài guì.|Màu vàng, không những đẹp mà còn không đắt lắm."
    ],
    "qs": [
     {
      "id": "n39-6-c1",
      "q": "小文 为什么 要 买 新 裙子？|Xiǎo Wén wèishénme yào mǎi xīn qúnzi?|Vì sao Tiểu Văn phải mua váy mới?",
      "o": [
       "哥哥 要 结婚|gēge yào jiéhūn",
       "要 去 旅游|yào qù lǚyóu",
       "裙子 旧 了|qúnzi jiù le"
      ],
      "e": 1,
      "x": {
       "y": "Anh trai Tiểu Văn tháng sau cưới, nên Tiểu Văn mua váy mới.",
       "n": [
        "Hội thoại không nhắc tới đi du lịch.",
        "Hội thoại không nói váy cũ."
       ],
       "g": "结婚 = kết hôn · 不但…而且… = không những… mà còn…"
      }
     }
    ]
   },
   {
    "id": "n39-7",
    "d": "hoi",
    "lines": [
     "A|大明， 你 现在 多少 公斤？|Dàmíng, nǐ xiànzài duōshao gōngjīn?|Đại Minh, bây giờ cậu bao nhiêu cân?",
     "B|七十 公斤， 比 去年 瘦 了。|qīshí gōngjīn, bǐ qùnián shòu le.|Bảy mươi cân, gầy hơn năm ngoái.",
     "A|你 每 天 骑 自行车 上班 吧？|nǐ měi tiān qí zìxíngchē shàngbān ba?|Ngày nào cậu cũng đạp xe đi làm phải không?",
     "B|对， 不但 很 方便， 而且 能 锻炼 身体。|duì, búdàn hěn fāngbiàn, érqiě néng duànliàn shēntǐ.|Đúng, không những tiện mà còn rèn luyện được sức khỏe."
    ],
    "qs": [
     {
      "id": "n39-7-c1",
      "q": "大明 现在 多少 公斤？|Dàmíng xiànzài duōshao gōngjīn?|Đại Minh bây giờ bao nhiêu cân?",
      "o": [
       "七十 公斤|qīshí gōngjīn",
       "十七 公斤|shíqī gōngjīn",
       "七十 斤|qīshí jīn"
      ],
      "e": 1,
      "x": {
       "y": "Đại Minh nói 七十公斤.",
       "n": [
        "十七 là mười bảy, ngược thứ tự với 七十.",
        "斤 là nửa cân, 七十斤 chỉ là 35 kg."
       ],
       "g": "公斤 = ki-lô-gam · 骑 = đạp, cưỡi · 不但…而且… = không những… mà còn…"
      }
     }
    ]
   },
   {
    "id": "n39-8",
    "d": "cau",
    "lines": [
     "|这 家 商店 的 水果 又 新鲜 又 便宜， 我 买 了 三 斤 香蕉， 一共 十二 块。|zhè jiā shāngdiàn de shuǐguǒ yòu xīnxiān yòu piányi, wǒ mǎi le sān jīn xiāngjiāo, yígòng shí'èr kuài.|Hoa quả cửa hàng này vừa tươi vừa rẻ, tôi mua ba cân chuối, tổng cộng mười hai tệ."
    ],
    "qs": [
     {
      "id": "n39-8-c1",
      "q": "说话 人 买 了 多少 香蕉？|shuōhuà rén mǎi le duōshao xiāngjiāo?|Người nói mua bao nhiêu chuối?",
      "o": [
       "三 斤|sān jīn",
       "两 斤|liǎng jīn",
       "十二 斤|shí'èr jīn"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 买了三斤香蕉.",
       "n": [
        "Đoạn nói không nhắc tới 两斤.",
        "十二 là số tiền (十二块), không phải số cân."
       ],
       "g": "新鲜 = tươi · 斤 = cân · 一共 = tổng cộng"
      }
     }
    ]
   },
   {
    "id": "n39-9",
    "d": "cau",
    "lines": [
     "|天气 热 极 了， 我 想 喝 一点儿 冰 的 饮料， 再 吃 一 块 西瓜。|tiānqì rè jí le, wǒ xiǎng hē yìdiǎnr bīng de yǐnliào, zài chī yí kuài xīguā.|Trời nóng quá, tôi muốn uống chút đồ uống lạnh, rồi ăn thêm một miếng dưa hấu."
    ],
    "qs": [
     {
      "id": "n39-9-c1",
      "q": "说话 人 想 喝 什么？|shuōhuà rén xiǎng hē shénme?|Người nói muốn uống gì?",
      "o": [
       "冰 的 饮料|bīng de yǐnliào",
       "热 的 茶|rè de chá",
       "牛奶|niúnǎi"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 想喝一点儿冰的饮料.",
       "n": [
        "热 là trời nóng, không phải trà nóng.",
        "Đoạn nói không nhắc tới 牛奶."
       ],
       "g": "…极了 = cực kỳ… · 冰 = lạnh (đá) · 西瓜 = dưa hấu"
      }
     }
    ]
   },
   {
    "id": "n39-10",
    "d": "cau",
    "lines": [
     "|我 的 手机 太 旧 了， 常常 开机 很 慢， 我 决定 买 一 个 新 的。|wǒ de shǒujī tài jiù le, chángcháng kāijī hěn màn, wǒ juédìng mǎi yí ge xīn de.|Điện thoại của tôi cũ quá rồi, thường mở máy rất chậm, tôi quyết định mua cái mới."
    ],
    "qs": [
     {
      "id": "n39-10-c1",
      "q": "说话 人 为什么 要 买 新 手机？|shuōhuà rén wèishénme yào mǎi xīn shǒujī?|Vì sao người nói muốn mua điện thoại mới?",
      "o": [
       "手机 太 旧 了|shǒujī tài jiù le",
       "手机 丢 了|shǒujī diū le",
       "手机 太 贵 了|shǒujī tài guì le"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 我的手机太旧了.",
       "n": [
        "Đoạn nói không nhắc tới mất điện thoại.",
        "Đoạn nói không nhắc tới giá."
       ],
       "g": "旧 = cũ · 开机 = mở máy · 决定 = quyết định"
      }
     }
    ]
   }
  ]
 },
 "40": {
  "texts": [
   {
    "id": "n40-1",
    "d": "hoi",
    "lines": [
     "A|大明， 听说 你 住院 了？|Dàmíng, tīngshuō nǐ zhùyuàn le?|Đại Minh, nghe nói cậu nằm viện à?",
     "B|对， 我 明天 就 出院 了。|duì, wǒ míngtiān jiù chūyuàn le.|Ừ, mai mình ra viện rồi."
    ],
    "qs": [
     {
      "id": "n40-1-c1",
      "q": "大明 什么 时候 出院？|Dàmíng shénme shíhou chūyuàn?|Khi nào Đại Minh ra viện?",
      "o": [
       "明天|míngtiān",
       "今天|jīntiān",
       "下 个 星期|xià ge xīngqī"
      ],
      "e": 1,
      "x": {
       "y": "Đại Minh nói 我明天就出院了.",
       "n": [
        "Đại Minh nói ngày mai, không phải hôm nay.",
        "Hội thoại không nhắc tới tuần sau."
       ],
       "g": "住院 = nằm viện · 出院 = ra viện"
      }
     }
    ]
   },
   {
    "id": "n40-2",
    "d": "hoi",
    "lines": [
     "A|小文， 你 怎么 了？|Xiǎo Wén, nǐ zěnme le?|Tiểu Văn, cậu sao thế?",
     "B|我 感冒 了， 还 有点儿 发烧。|wǒ gǎnmào le, hái yǒudiǎnr fāshāo.|Mình bị cảm, còn hơi sốt."
    ],
    "qs": [
     {
      "id": "n40-2-c1",
      "q": "小文 怎么 了？|Xiǎo Wén zěnme le?|Tiểu Văn làm sao?",
      "o": [
       "感冒 了|gǎnmào le",
       "腿 疼|tuǐ téng",
       "耳朵 疼|ěrduo téng"
      ],
      "e": 1,
      "x": {
       "y": "Tiểu Văn nói 我感冒了.",
       "n": [
        "Hội thoại không nhắc tới 腿.",
        "Hội thoại không nhắc tới 耳朵."
       ],
       "g": "感冒 = cảm cúm · 发烧 = sốt"
      }
     }
    ]
   },
   {
    "id": "n40-3",
    "d": "hoi",
    "lines": [
     "A|大明， 最近 你 怎么 不 去 打 羽毛球 了？|Dàmíng, zuìjìn nǐ zěnme bú qù dǎ yǔmáoqiú le?|Đại Minh, dạo này sao cậu không đi đánh cầu lông nữa?",
     "B|我 的 腿 有点儿 疼， 医生 说 要 多 休息。|wǒ de tuǐ yǒudiǎnr téng, yīshēng shuō yào duō xiūxi.|Chân mình hơi đau, bác sĩ bảo phải nghỉ nhiều."
    ],
    "qs": [
     {
      "id": "n40-3-c1",
      "q": "大明 为什么 不 去 打 羽毛球？|Dàmíng wèishénme bú qù dǎ yǔmáoqiú?|Vì sao Đại Minh không đi đánh cầu lông?",
      "o": [
       "腿 疼|tuǐ téng",
       "太 忙 了|tài máng le",
       "不 喜欢|bù xǐhuan"
      ],
      "e": 1,
      "x": {
       "y": "Đại Minh nói 我的腿有点儿疼.",
       "n": [
        "Hội thoại không nói Đại Minh bận.",
        "Hội thoại không nói Đại Minh không thích."
       ],
       "g": "最近 = dạo này · 羽毛球 = cầu lông · 腿 = chân"
      }
     }
    ]
   },
   {
    "id": "n40-4",
    "d": "hoi",
    "lines": [
     "A|小文， 别 担心， 你 的 身体 很 健康。|Xiǎo Wén, bié dānxīn, nǐ de shēntǐ hěn jiànkāng.|Tiểu Văn, đừng lo, sức khỏe của cậu rất tốt.",
     "B|太 好 了， 我 心里 很 开心。|tài hǎo le, wǒ xīnli hěn kāixīn.|Tốt quá, trong lòng mình rất vui."
    ],
    "qs": [
     {
      "id": "n40-4-c1",
      "q": "小文 现在 心里 怎么样？|Xiǎo Wén xiànzài xīnli zěnmeyàng?|Trong lòng Tiểu Văn bây giờ thế nào?",
      "o": [
       "很 开心|hěn kāixīn",
       "很 担心|hěn dānxīn",
       "很 难过|hěn nánguò"
      ],
      "e": 1,
      "x": {
       "y": "Tiểu Văn nói 我心里很开心.",
       "n": [
        "别担心 = đừng lo, nên Tiểu Văn không còn lo.",
        "Hội thoại không nói Tiểu Văn buồn."
       ],
       "g": "担心 = lo lắng · 健康 = khỏe mạnh · 开心 = vui vẻ"
      }
     }
    ]
   },
   {
    "id": "n40-5",
    "d": "hoi",
    "lines": [
     "A|医生， 我 今天 突然 发烧 了。|yīshēng, wǒ jīntiān tūrán fāshāo le.|Bác sĩ ơi, hôm nay tôi đột nhiên bị sốt.",
     "B|你 最近 睡觉 怎么样？|nǐ zuìjìn shuìjiào zěnmeyàng?|Dạo này anh ngủ thế nào?",
     "A|不 太 好， 每 天 一 点 才 睡。|bú tài hǎo, měi tiān yì diǎn cái shuì.|Không tốt lắm, ngày nào cũng một giờ sáng mới ngủ.",
     "B|这 种 习惯 不 好， 以后 要 早 一点儿 睡。|zhè zhǒng xíguàn bù hǎo, yǐhòu yào zǎo yìdiǎnr shuì.|Thói quen này không tốt, sau này phải ngủ sớm hơn."
    ],
    "qs": [
     {
      "id": "n40-5-c1",
      "q": "医生 说 以后 要 怎么样？|yīshēng shuō yǐhòu yào zěnmeyàng?|Bác sĩ nói sau này phải thế nào?",
      "o": [
       "早 一点儿 睡|zǎo yìdiǎnr shuì",
       "多 吃 药|duō chī yào",
       "多 运动|duō yùndòng"
      ],
      "e": 3,
      "x": {
       "y": "Bác sĩ nói 以后要早一点儿睡.",
       "n": [
        "Hội thoại không nhắc tới uống thuốc.",
        "Hội thoại không nhắc tới vận động."
       ],
       "g": "突然 = đột nhiên · 种 = loại · 习惯 = thói quen · 以后 = sau này"
      }
     }
    ]
   },
   {
    "id": "n40-6",
    "d": "hoi",
    "lines": [
     "A|小文， 你 每 天 去 体育馆 吗？|Xiǎo Wén, nǐ měi tiān qù tǐyùguǎn ma?|Tiểu Văn, ngày nào cậu cũng đến nhà thi đấu à?",
     "B|差不多 每 天 都 去， 我 打 羽毛球。|chàbuduō měi tiān dōu qù, wǒ dǎ yǔmáoqiú.|Gần như ngày nào cũng đi, mình đánh cầu lông.",
     "A|打 多 长 时间？|dǎ duō cháng shíjiān?|Đánh bao lâu?",
     "B|一 个 小时。|yí ge xiǎoshí.|Một tiếng."
    ],
    "qs": [
     {
      "id": "n40-6-c1",
      "q": "小文 在 体育馆 做 什么？|Xiǎo Wén zài tǐyùguǎn zuò shénme?|Tiểu Văn làm gì ở nhà thi đấu?",
      "o": [
       "打 羽毛球|dǎ yǔmáoqiú",
       "游泳|yóuyǒng",
       "跑步|pǎobù"
      ],
      "e": 1,
      "x": {
       "y": "Tiểu Văn nói 我打羽毛球.",
       "n": [
        "Hội thoại không nhắc tới 游泳.",
        "Hội thoại không nhắc tới 跑步."
       ],
       "g": "体育馆 = nhà thi đấu · 差不多 = gần như"
      }
     }
    ]
   },
   {
    "id": "n40-7",
    "d": "hoi",
    "lines": [
     "A|大明， 你 出院 以后 要 注意 什么？|Dàmíng, nǐ chūyuàn yǐhòu yào zhùyì shénme?|Đại Minh, ra viện rồi cậu phải chú ý gì?",
     "B|医生 说 要 多 休息， 不 能 太 累。|yīshēng shuō yào duō xiūxi, bù néng tài lèi.|Bác sĩ bảo phải nghỉ ngơi nhiều, không được quá mệt.",
     "A|其他 的 呢？|qítā de ne?|Còn gì khác không?",
     "B|还 要 多 吃 水果。|hái yào duō chī shuǐguǒ.|Còn phải ăn nhiều hoa quả."
    ],
    "qs": [
     {
      "id": "n40-7-c1",
      "q": "大明 出院 以后 要 注意 什么？|Dàmíng chūyuàn yǐhòu yào zhùyì shénme?|Ra viện rồi Đại Minh phải chú ý gì?",
      "o": [
       "多 休息|duō xiūxi",
       "多 运动|duō yùndòng",
       "多 工作|duō gōngzuò"
      ],
      "e": 1,
      "x": {
       "y": "Đại Minh nói 医生说要多休息.",
       "n": [
        "Hội thoại không nhắc tới vận động.",
        "Bác sĩ nói 不能太累, không phải làm việc nhiều."
       ],
       "g": "注意 = chú ý · 其他 = khác"
      }
     }
    ]
   },
   {
    "id": "n40-8",
    "d": "cau",
    "lines": [
     "|我 奶奶 住院 了， 我 很 担心。 今天 医生 说 奶奶 差不多 好 了， 下 个 星期 就 可以 出院。|wǒ nǎinai zhùyuàn le, wǒ hěn dānxīn. jīntiān yīshēng shuō nǎinai chàbuduō hǎo le, xià ge xīngqī jiù kěyǐ chūyuàn.|Bà tôi nằm viện, tôi rất lo. Hôm nay bác sĩ nói bà gần khỏi rồi, tuần sau là có thể ra viện."
    ],
    "qs": [
     {
      "id": "n40-8-c1",
      "q": "奶奶 什么 时候 可以 出院？|nǎinai shénme shíhou kěyǐ chūyuàn?|Khi nào bà có thể ra viện?",
      "o": [
       "下 个 星期|xià ge xīngqī",
       "今天|jīntiān",
       "明天|míngtiān"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 下个星期就可以出院.",
       "n": [
        "今天 là lúc bác sĩ nói, không phải ngày ra viện.",
        "Đoạn nói không nhắc tới 明天."
       ],
       "g": "担心 = lo lắng · 差不多 = gần như · 出院 = ra viện"
      }
     }
    ]
   },
   {
    "id": "n40-9",
    "d": "cau",
    "lines": [
     "|健康 很 重要。 我 每 天 早上 跑步， 晚上 十 点 就 睡觉， 这 是 我 的 好 习惯。|jiànkāng hěn zhòngyào. wǒ měi tiān zǎoshang pǎobù, wǎnshang shí diǎn jiù shuìjiào, zhè shì wǒ de hǎo xíguàn.|Sức khỏe rất quan trọng. Sáng nào tôi cũng chạy bộ, tối mười giờ là ngủ, đó là thói quen tốt của tôi."
    ],
    "qs": [
     {
      "id": "n40-9-c1",
      "q": "说话 人 每 天 早上 做 什么？|shuōhuà rén měi tiān zǎoshang zuò shénme?|Sáng nào người nói cũng làm gì?",
      "o": [
       "跑步|pǎobù",
       "打 羽毛球|dǎ yǔmáoqiú",
       "游泳|yóuyǒng"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 每天早上跑步.",
       "n": [
        "Đoạn nói không nhắc tới cầu lông.",
        "Đoạn nói không nhắc tới 游泳."
       ],
       "g": "健康 = sức khỏe · 习惯 = thói quen"
      }
     }
    ]
   },
   {
    "id": "n40-10",
    "d": "cau",
    "lines": [
     "|最近 天气 很 冷， 很 多 人 感冒 了， 大家 要 注意 身体。|zuìjìn tiānqì hěn lěng, hěn duō rén gǎnmào le, dàjiā yào zhùyì shēntǐ.|Dạo này trời rất lạnh, nhiều người bị cảm, mọi người phải chú ý sức khỏe."
    ],
    "qs": [
     {
      "id": "n40-10-c1",
      "q": "很 多 人 怎么 了？|hěn duō rén zěnme le?|Nhiều người làm sao?",
      "o": [
       "感冒 了|gǎnmào le",
       "住院 了|zhùyuàn le",
       "胖 了|pàng le"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 很多人感冒了.",
       "n": [
        "Đoạn nói không nhắc tới nằm viện.",
        "Đoạn nói không nhắc tới béo."
       ],
       "g": "最近 = dạo này · 感冒 = cảm · 注意 = chú ý"
      }
     }
    ]
   }
  ]
 },
 "41": {
  "texts": [
   {
    "id": "n41-1",
    "d": "hoi",
    "lines": [
     "A|大明， 你 参加 运动会 吗？|Dàmíng, nǐ cānjiā yùndònghuì ma?|Đại Minh, cậu tham gia hội thao không?",
     "B|参加， 我 参加 网球 比赛。|cānjiā, wǒ cānjiā wǎngqiú bǐsài.|Có, mình tham gia thi quần vợt."
    ],
    "qs": [
     {
      "id": "n41-1-c1",
      "q": "大明 参加 什么 比赛？|Dàmíng cānjiā shénme bǐsài?|Đại Minh tham gia thi môn gì?",
      "o": [
       "网球|wǎngqiú",
       "羽毛球|yǔmáoqiú",
       "足球|zúqiú"
      ],
      "e": 1,
      "x": {
       "y": "Đại Minh nói 我参加网球比赛.",
       "n": [
        "Hội thoại không nhắc tới cầu lông.",
        "Hội thoại không nhắc tới bóng đá."
       ],
       "g": "参加 = tham gia · 运动会 = hội thao · 网球 = quần vợt"
      }
     }
    ]
   },
   {
    "id": "n41-2",
    "d": "hoi",
    "lines": [
     "A|小文， 昨天 的 比赛 成绩 怎么样？|Xiǎo Wén, zuótiān de bǐsài chéngjì zěnmeyàng?|Tiểu Văn, thành tích trận đấu hôm qua thế nào?",
     "B|很 好， 我们 得分 最 多。|hěn hǎo, wǒmen défēn zuì duō.|Rất tốt, chúng mình ghi điểm nhiều nhất."
    ],
    "qs": [
     {
      "id": "n41-2-c1",
      "q": "昨天 比赛 的 成绩 怎么样？|zuótiān bǐsài de chéngjì zěnmeyàng?|Thành tích trận đấu hôm qua thế nào?",
      "o": [
       "很 好|hěn hǎo",
       "不 好|bù hǎo",
       "还 没有 成绩|hái méiyǒu chéngjì"
      ],
      "e": 1,
      "x": {
       "y": "Tiểu Văn nói 很好，我们得分最多.",
       "n": [
        "Ngược nghĩa với 很好.",
        "Trận đấu là hôm qua và đã có kết quả."
       ],
       "g": "成绩 = thành tích · 得分 = ghi điểm"
      }
     }
    ]
   },
   {
    "id": "n41-3",
    "d": "hoi",
    "lines": [
     "A|球场 上 好多 人 啊！|qiúchǎng shang hǎoduō rén a!|Trên sân bóng đông người quá!",
     "B|对， 校园 里 的 网球 比赛 开始 了。|duì, xiàoyuán li de wǎngqiú bǐsài kāishǐ le.|Ừ, giải quần vợt trong trường bắt đầu rồi."
    ],
    "qs": [
     {
      "id": "n41-3-c1",
      "q": "球场 上 为什么 人 很 多？|qiúchǎng shang wèishénme rén hěn duō?|Vì sao trên sân bóng đông người?",
      "o": [
       "网球 比赛 开始 了|wǎngqiú bǐsài kāishǐ le",
       "运动会 结束 了|yùndònghuì jiéshù le",
       "在 上 体育 课|zài shàng tǐyù kè"
      ],
      "e": 1,
      "x": {
       "y": "Người thứ hai nói 网球比赛开始了.",
       "n": [
        "Hội thoại nói bắt đầu, không phải kết thúc.",
        "Hội thoại không nhắc tới giờ thể dục."
       ],
       "g": "好多 = rất nhiều · 球场 = sân bóng · 校园 = khuôn viên trường"
      }
     }
    ]
   },
   {
    "id": "n41-4",
    "d": "hoi",
    "lines": [
     "A|大明， 明天 比赛， 你 紧张 吗？|Dàmíng, míngtiān bǐsài, nǐ jǐnzhāng ma?|Đại Minh, mai thi đấu rồi, cậu có căng thẳng không?",
     "B|很 紧张， 我 昨天 几乎 没 睡觉。|hěn jǐnzhāng, wǒ zuótiān jīhū méi shuìjiào.|Căng thẳng lắm, hôm qua mình gần như không ngủ."
    ],
    "qs": [
     {
      "id": "n41-4-c1",
      "q": "大明 怎么样？|Dàmíng zěnmeyàng?|Đại Minh thế nào?",
      "o": [
       "很 紧张|hěn jǐnzhāng",
       "不 紧张|bù jǐnzhāng",
       "睡 得 很 好|shuì de hěn hǎo"
      ],
      "e": 1,
      "x": {
       "y": "Đại Minh nói 很紧张.",
       "n": [
        "Ngược nghĩa với 很紧张.",
        "Đại Minh nói 几乎没睡觉."
       ],
       "g": "紧张 = căng thẳng · 几乎 = gần như"
      }
     }
    ]
   },
   {
    "id": "n41-5",
    "d": "hoi",
    "lines": [
     "A|小文， 你 每 天 练 多 长 时间 网球？|Xiǎo Wén, nǐ měi tiān liàn duō cháng shíjiān wǎngqiú?|Tiểu Văn, mỗi ngày cậu tập quần vợt bao lâu?",
     "B|两 个 小时。|liǎng ge xiǎoshí.|Hai tiếng.",
     "A|为什么 每 天 练 两 个 小时？|wèishénme měi tiān liàn liǎng ge xiǎoshí?|Sao ngày nào cũng tập hai tiếng?",
     "B|为了 参加 下 个 月 的 比赛。|wèile cānjiā xià ge yuè de bǐsài.|Để tham gia giải đấu tháng sau."
    ],
    "qs": [
     {
      "id": "n41-5-c1",
      "q": "小文 为什么 每 天 练 网球？|Xiǎo Wén wèishénme měi tiān liàn wǎngqiú?|Vì sao ngày nào Tiểu Văn cũng tập quần vợt?",
      "o": [
       "为了 参加 比赛|wèile cānjiā bǐsài",
       "为了 锻炼 身体|wèile duànliàn shēntǐ",
       "为了 认识 朋友|wèile rènshi péngyou"
      ],
      "e": 3,
      "x": {
       "y": "Tiểu Văn nói 为了参加下个月的比赛.",
       "n": [
        "Hội thoại không nhắc tới rèn luyện sức khỏe.",
        "Hội thoại không nhắc tới làm quen bạn."
       ],
       "g": "练 = tập · 为了 = để (mục đích)"
      }
     }
    ]
   },
   {
    "id": "n41-6",
    "d": "hoi",
    "lines": [
     "A|大明， 比赛 以后 我们 去 喝 啤酒 吧。|Dàmíng, bǐsài yǐhòu wǒmen qù hē píjiǔ ba.|Đại Minh, thi đấu xong mình đi uống bia nhé.",
     "B|不行， 明天 还 有 比赛。|bùxíng, míngtiān hái yǒu bǐsài.|Không được, mai còn có trận đấu.",
     "A|只是 喝 一点儿。|zhǐshì hē yìdiǎnr.|Chỉ uống một chút thôi mà.",
     "B|也 不行， 这 会 影响 成绩。|yě bùxíng, zhè huì yǐngxiǎng chéngjì.|Cũng không được, việc này sẽ ảnh hưởng thành tích."
    ],
    "qs": [
     {
      "id": "n41-6-c1",
      "q": "大明 为什么 不 去 喝 啤酒？|Dàmíng wèishénme bú qù hē píjiǔ?|Vì sao Đại Minh không đi uống bia?",
      "o": [
       "明天 还 有 比赛|míngtiān hái yǒu bǐsài",
       "不 喜欢 啤酒|bù xǐhuan píjiǔ",
       "身体 不 舒服|shēntǐ bù shūfu"
      ],
      "e": 1,
      "x": {
       "y": "Đại Minh nói 明天还有比赛.",
       "n": [
        "Hội thoại không nói Đại Minh không thích bia.",
        "Hội thoại không nhắc tới sức khỏe."
       ],
       "g": "啤酒 = bia · 只是 = chỉ là · 影响 = ảnh hưởng"
      }
     }
    ]
   },
   {
    "id": "n41-7",
    "d": "hoi",
    "lines": [
     "A|你 知道 刘长春 吗？|nǐ zhīdào Liú Chángchūn ma?|Bạn có biết Lưu Trường Xuân không?",
     "B|知道， 他 是 很 早 以前 的 中国 运动员。|zhīdào, tā shì hěn zǎo yǐqián de Zhōngguó yùndòngyuán.|Biết, ông ấy là vận động viên Trung Quốc từ rất lâu trước đây.",
     "A|他 参加 过 奥运会 吗？|tā cānjiā guo Àoyùnhuì ma?|Ông ấy từng tham gia Thế vận hội chưa?",
     "B|参加 过， 很 多 人 都 知道 他。|cānjiā guo, hěn duō rén dōu zhīdào tā.|Từng tham gia rồi, nhiều người biết ông ấy."
    ],
    "qs": [
     {
      "id": "n41-7-c1",
      "q": "刘长春 是 什么 人？|Liú Chángchūn shì shénme rén?|Lưu Trường Xuân là người thế nào?",
      "o": [
       "运动员|yùndòngyuán",
       "老师|lǎoshī",
       "医生|yīshēng"
      ],
      "e": 1,
      "x": {
       "y": "Người thứ hai nói 他是很早以前的中国运动员.",
       "n": [
        "Hội thoại không nhắc tới 老师.",
        "Hội thoại không nhắc tới 医生."
       ],
       "g": "运动员 = vận động viên · 奥运会 = Thế vận hội · 以前 = trước đây"
      }
     }
    ]
   },
   {
    "id": "n41-8",
    "d": "cau",
    "lines": [
     "|我们 学校 的 运动会 主要 有 跑步、 游泳 和 网球， 好多 同学 都 参加 了。|wǒmen xuéxiào de yùndònghuì zhǔyào yǒu pǎobù, yóuyǒng hé wǎngqiú, hǎoduō tóngxué dōu cānjiā le.|Hội thao trường chúng tôi chủ yếu có chạy, bơi và quần vợt, rất nhiều bạn đã tham gia."
    ],
    "qs": [
     {
      "id": "n41-8-c1",
      "q": "运动会 主要 有 什么？|yùndònghuì zhǔyào yǒu shénme?|Hội thao chủ yếu có những gì?",
      "o": [
       "跑步、 游泳 和 网球|pǎobù, yóuyǒng hé wǎngqiú",
       "足球 和 篮球|zúqiú hé lánqiú",
       "羽毛球 和 网球|yǔmáoqiú hé wǎngqiú"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 主要有跑步、游泳和网球.",
       "n": [
        "Đoạn nói không nhắc tới bóng đá và bóng rổ.",
        "Có 网球 nhưng đoạn nói không nhắc tới cầu lông."
       ],
       "g": "主要 = chủ yếu · 好多 = rất nhiều"
      }
     }
    ]
   },
   {
    "id": "n41-9",
    "d": "cau",
    "lines": [
     "|这 次 比赛 我 很 紧张， 成绩 不 太 好， 但是 我 学 到 了 很 多。|zhè cì bǐsài wǒ hěn jǐnzhāng, chéngjì bú tài hǎo, dànshì wǒ xué dào le hěn duō.|Lần thi đấu này tôi rất căng thẳng, thành tích không tốt lắm, nhưng tôi học được rất nhiều."
    ],
    "qs": [
     {
      "id": "n41-9-c1",
      "q": "说话 人 这 次 的 成绩 怎么样？|shuōhuà rén zhè cì de chéngjì zěnmeyàng?|Thành tích lần này của người nói thế nào?",
      "o": [
       "不 太 好|bú tài hǎo",
       "很 好|hěn hǎo",
       "比 以前 好|bǐ yǐqián hǎo"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 成绩不太好.",
       "n": [
        "Ngược nghĩa với 不太好.",
        "Đoạn nói không so với trước đây."
       ],
       "g": "紧张 = căng thẳng · 成绩 = thành tích"
      }
     }
    ]
   },
   {
    "id": "n41-10",
    "d": "cau",
    "lines": [
     "|为了 参加 世界 比赛， 这 个 运动员 每 天 练习 五 个 小时。|wèile cānjiā shìjiè bǐsài, zhè ge yùndòngyuán měi tiān liànxí wǔ ge xiǎoshí.|Để tham gia giải đấu thế giới, vận động viên này mỗi ngày luyện tập năm tiếng."
    ],
    "qs": [
     {
      "id": "n41-10-c1",
      "q": "运动员 每 天 练习 几 个 小时？|yùndòngyuán měi tiān liànxí jǐ ge xiǎoshí?|Vận động viên mỗi ngày luyện tập mấy tiếng?",
      "o": [
       "五 个 小时|wǔ ge xiǎoshí",
       "两 个 小时|liǎng ge xiǎoshí",
       "十 个 小时|shí ge xiǎoshí"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 每天练习五个小时.",
       "n": [
        "Đoạn nói không nhắc tới 两个小时.",
        "Đoạn nói không nhắc tới 十个小时."
       ],
       "g": "为了 = để · 世界 = thế giới · 练习 = luyện tập"
      }
     }
    ]
   }
  ]
 },
 "42": {
  "texts": [
   {
    "id": "n42-1",
    "d": "hoi",
    "lines": [
     "A|王 老师， 今天 的 作业 是 什么？|Wáng lǎoshī, jīntiān de zuòyè shì shénme?|Cô Vương, bài tập hôm nay là gì ạ?",
     "B|把 黑板 上 的 句子 写 三 遍。|bǎ hēibǎn shang de jùzi xiě sān biàn.|Viết các câu trên bảng ba lượt."
    ],
    "qs": [
     {
      "id": "n42-1-c1",
      "q": "今天 的 作业 是 什么？|jīntiān de zuòyè shì shénme?|Bài tập hôm nay là gì?",
      "o": [
       "写 黑板 上 的 句子|xiě hēibǎn shang de jùzi",
       "复习 数学|fùxí shùxué",
       "写 对话|xiě duìhuà"
      ],
      "e": 1,
      "x": {
       "y": "Cô Vương nói 把黑板上的句子写三遍.",
       "n": [
        "Hội thoại không nhắc tới toán.",
        "Phải viết câu trên bảng, không phải viết hội thoại."
       ],
       "g": "作业 = bài tập · 把 = đem (câu chữ 把) · 遍 = lượt"
      }
     }
    ]
   },
   {
    "id": "n42-2",
    "d": "hoi",
    "lines": [
     "A|大明， 你 去 哪儿？|Dàmíng, nǐ qù nǎr?|Đại Minh, cậu đi đâu?",
     "B|去 办公室 找 王 老师， 我 有 一 个 问题 不 清楚。|qù bàngōngshì zhǎo Wáng lǎoshī, wǒ yǒu yí ge wèntí bù qīngchu.|Đến văn phòng tìm cô Vương, mình có chỗ chưa rõ."
    ],
    "qs": [
     {
      "id": "n42-2-c1",
      "q": "大明 去 办公室 做 什么？|Dàmíng qù bàngōngshì zuò shénme?|Đại Minh đến văn phòng làm gì?",
      "o": [
       "找 王 老师|zhǎo Wáng lǎoshī",
       "打 电话|dǎ diànhuà",
       "写 作业|xiě zuòyè"
      ],
      "e": 1,
      "x": {
       "y": "Đại Minh nói 去办公室找王老师.",
       "n": [
        "Hội thoại không nhắc tới gọi điện.",
        "Hội thoại không nhắc tới làm bài tập."
       ],
       "g": "办公室 = văn phòng · 清楚 = rõ ràng"
      }
     }
    ]
   },
   {
    "id": "n42-3",
    "d": "hoi",
    "lines": [
     "A|小文， 你 几 年级 了？|Xiǎo Wén, nǐ jǐ niánjí le?|Tiểu Văn, em học lớp mấy rồi?",
     "B|三 年级， 我 最 喜欢 历史 课。|sān niánjí, wǒ zuì xǐhuan lìshǐ kè.|Lớp ba, em thích nhất môn lịch sử."
    ],
    "qs": [
     {
      "id": "n42-3-c1",
      "q": "小文 最 喜欢 什么 课？|Xiǎo Wén zuì xǐhuan shénme kè?|Tiểu Văn thích nhất môn gì?",
      "o": [
       "历史|lìshǐ",
       "数学|shùxué",
       "体育|tǐyù"
      ],
      "e": 1,
      "x": {
       "y": "Tiểu Văn nói 我最喜欢历史课.",
       "n": [
        "Hội thoại không nhắc tới toán.",
        "Hội thoại không nhắc tới thể dục."
       ],
       "g": "年级 = lớp, khối · 历史 = lịch sử"
      }
     }
    ]
   },
   {
    "id": "n42-4",
    "d": "hoi",
    "lines": [
     "A|这 个 字 你 认识 吗？|zhè ge zì nǐ rènshi ma?|Chữ này bạn có biết không?",
     "B|不 认识， 我们 看 一下儿 字典 吧。|bú rènshi, wǒmen kàn yíxiàr zìdiǎn ba.|Không biết, mình xem từ điển đi."
    ],
    "qs": [
     {
      "id": "n42-4-c1",
      "q": "他们 要 看 什么？|tāmen yào kàn shénme?|Họ định xem gì?",
      "o": [
       "字典|zìdiǎn",
       "笔记|bǐjì",
       "黑板|hēibǎn"
      ],
      "e": 1,
      "x": {
       "y": "Người thứ hai nói 我们看一下儿字典吧.",
       "n": [
        "Hội thoại không nhắc tới 笔记.",
        "Hội thoại không nhắc tới 黑板."
       ],
       "g": "字典 = từ điển (chữ) · 认识 = biết, nhận ra"
      }
     }
    ]
   },
   {
    "id": "n42-5",
    "d": "hoi",
    "lines": [
     "A|王 老师， 我 的 汉语 水平 怎么 提高？|Wáng lǎoshī, wǒ de Hànyǔ shuǐpíng zěnme tígāo?|Cô Vương, làm sao nâng cao trình độ tiếng Trung của em ạ?",
     "B|你 要 多 听， 多 说。|nǐ yào duō tīng, duō shuō.|Em phải nghe nhiều, nói nhiều.",
     "A|我 一般 只 看 书。|wǒ yìbān zhǐ kàn shū.|Em thường chỉ đọc sách.",
     "B|看 书 也 好， 但是 还 要 多 跟 中国 人 说话。|kàn shū yě hǎo, dànshì hái yào duō gēn Zhōngguó rén shuōhuà.|Đọc sách cũng tốt, nhưng còn phải nói chuyện nhiều với người Trung Quốc."
    ],
    "qs": [
     {
      "id": "n42-5-c1",
      "q": "王 老师 说 还 要 多 做 什么？|Wáng lǎoshī shuō hái yào duō zuò shénme?|Cô Vương nói còn phải làm nhiều gì?",
      "o": [
       "跟 中国 人 说话|gēn Zhōngguó rén shuōhuà",
       "看 书|kàn shū",
       "写 句子|xiě jùzi"
      ],
      "e": 3,
      "x": {
       "y": "Cô Vương nói 还要多跟中国人说话.",
       "n": [
        "Đọc sách là việc người học vẫn làm; cô nói còn phải làm thêm việc khác.",
        "Hội thoại không nhắc tới viết câu."
       ],
       "g": "提高 = nâng cao · 水平 = trình độ · 一般 = thường"
      }
     }
    ]
   },
   {
    "id": "n42-6",
    "d": "hoi",
    "lines": [
     "A|小文， 你 前年 就 来 中国 了 吗？|Xiǎo Wén, nǐ qiánnián jiù lái Zhōngguó le ma?|Tiểu Văn, từ năm kia cậu đã sang Trung Quốc rồi à?",
     "B|对， 前年 九 月 来 的。|duì, qiánnián jiǔ yuè lái de.|Ừ, tháng chín năm kia mình sang.",
     "A|你 打算 什么 时候 回 国？|nǐ dǎsuàn shénme shíhou huí guó?|Cậu định khi nào về nước?",
     "B|后年， 我 要 先 学 好 语言。|hòunián, wǒ yào xiān xué hǎo yǔyán.|Năm sau nữa, mình phải học giỏi ngôn ngữ trước đã."
    ],
    "qs": [
     {
      "id": "n42-6-c1",
      "q": "小文 什么 时候 回 国？|Xiǎo Wén shénme shíhou huí guó?|Khi nào Tiểu Văn về nước?",
      "o": [
       "后年|hòunián",
       "前年|qiánnián",
       "明年|míngnián"
      ],
      "e": 3,
      "x": {
       "y": "Tiểu Văn nói 后年.",
       "n": [
        "前年 là năm Tiểu Văn sang Trung Quốc.",
        "Hội thoại không nhắc tới 明年."
       ],
       "g": "前年 = năm kia · 后年 = năm sau nữa · 语言 = ngôn ngữ"
      }
     }
    ]
   },
   {
    "id": "n42-7",
    "d": "hoi",
    "lines": [
     "A|大明， 你 遇到 问题 一般 怎么 办？|Dàmíng, nǐ yùdào wèntí yìbān zěnme bàn?|Đại Minh, gặp vấn đề cậu thường làm thế nào?",
     "B|先 看 笔记， 再 问 老师。|xiān kàn bǐjì, zài wèn lǎoshī.|Xem vở ghi trước, rồi hỏi thầy cô.",
     "A|老师 讲 得 清楚 吗？|lǎoshī jiǎng de qīngchu ma?|Thầy cô giảng có rõ không?",
     "B|当然 清楚， 王 老师 讲 得 很 好。|dāngrán qīngchu, Wáng lǎoshī jiǎng de hěn hǎo.|Đương nhiên rõ, cô Vương giảng rất hay."
    ],
    "qs": [
     {
      "id": "n42-7-c1",
      "q": "大明 遇到 问题 先 做 什么？|Dàmíng yùdào wèntí xiān zuò shénme?|Gặp vấn đề Đại Minh làm gì trước?",
      "o": [
       "看 笔记|kàn bǐjì",
       "问 老师|wèn lǎoshī",
       "看 字典|kàn zìdiǎn"
      ],
      "e": 1,
      "x": {
       "y": "Đại Minh nói 先看笔记.",
       "n": [
        "问老师 là việc làm sau (再).",
        "Hội thoại không nhắc tới 字典."
       ],
       "g": "遇到 = gặp phải · 笔记 = vở ghi · 讲 = giảng · 当然 = đương nhiên"
      }
     }
    ]
   },
   {
    "id": "n42-8",
    "d": "cau",
    "lines": [
     "|王 老师 要求 我们 每 天 复习 一 个 小时， 把 新 句子 读 五 遍。|Wáng lǎoshī yāoqiú wǒmen měi tiān fùxí yí ge xiǎoshí, bǎ xīn jùzi dú wǔ biàn.|Cô Vương yêu cầu chúng tôi mỗi ngày ôn tập một tiếng, đọc câu mới năm lượt."
    ],
    "qs": [
     {
      "id": "n42-8-c1",
      "q": "新 句子 要 读 几 遍？|xīn jùzi yào dú jǐ biàn?|Câu mới phải đọc mấy lượt?",
      "o": [
       "五 遍|wǔ biàn",
       "一 遍|yí biàn",
       "三 遍|sān biàn"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 把新句子读五遍.",
       "n": [
        "一 là 一个小时 ôn tập, không phải số lượt đọc.",
        "Đoạn nói không nhắc tới 三遍."
       ],
       "g": "要求 = yêu cầu · 复习 = ôn tập · 遍 = lượt"
      }
     }
    ]
   },
   {
    "id": "n42-9",
    "d": "cau",
    "lines": [
     "|我 弟弟 上 二 年级， 他 学习 很 努力， 数学 成绩 特别 好。|wǒ dìdi shàng èr niánjí, tā xuéxí hěn nǔlì, shùxué chéngjì tèbié hǎo.|Em trai tôi học lớp hai, em ấy học rất chăm, điểm toán đặc biệt tốt."
    ],
    "qs": [
     {
      "id": "n42-9-c1",
      "q": "弟弟 什么 成绩 特别 好？|dìdi shénme chéngjì tèbié hǎo?|Môn nào của em trai đặc biệt tốt?",
      "o": [
       "数学|shùxué",
       "历史|lìshǐ",
       "体育|tǐyù"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 数学成绩特别好.",
       "n": [
        "Đoạn nói không nhắc tới lịch sử.",
        "Đoạn nói không nhắc tới thể dục."
       ],
       "g": "努力 = chăm chỉ · 数学 = toán · 成绩 = thành tích, điểm"
      }
     }
    ]
   },
   {
    "id": "n42-10",
    "d": "cau",
    "lines": [
     "|上课 的 时候 我 用 铅笔 写 笔记， 下课 以后 再 写 在 本子 上。|shàngkè de shíhou wǒ yòng qiānbǐ xiě bǐjì, xiàkè yǐhòu zài xiě zài běnzi shang.|Lúc lên lớp tôi ghi chép bằng bút chì, tan học rồi mới chép vào vở."
    ],
    "qs": [
     {
      "id": "n42-10-c1",
      "q": "说话 人 上课 的 时候 用 什么 写 笔记？|shuōhuà rén shàngkè de shíhou yòng shénme xiě bǐjì?|Lúc lên lớp người nói ghi chép bằng gì?",
      "o": [
       "铅笔|qiānbǐ",
       "电脑|diànnǎo",
       "手机|shǒujī"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 用铅笔写笔记.",
       "n": [
        "Đoạn nói không nhắc tới máy tính.",
        "Đoạn nói không nhắc tới điện thoại."
       ],
       "g": "铅笔 = bút chì · 笔记 = ghi chép"
      }
     }
    ]
   }
  ]
 },
 "43": {
  "texts": [
   {
    "id": "n43-1",
    "d": "hoi",
    "lines": [
     "A|老张， 明天 的 会议 几 点 开始？|Lǎo Zhāng, míngtiān de huìyì jǐ diǎn kāishǐ?|Anh Trương, cuộc họp ngày mai mấy giờ bắt đầu?",
     "B|九 点， 在 三 层 的 会议 室。|jiǔ diǎn, zài sān céng de huìyì shì.|Chín giờ, ở phòng họp tầng ba."
    ],
    "qs": [
     {
      "id": "n43-1-c1",
      "q": "会议 几 点 开始？|huìyì jǐ diǎn kāishǐ?|Cuộc họp mấy giờ bắt đầu?",
      "o": [
       "九 点|jiǔ diǎn",
       "三 点|sān diǎn",
       "十 点|shí diǎn"
      ],
      "e": 1,
      "x": {
       "y": "Anh Trương nói 九点.",
       "n": [
        "三 là tầng ba (三层), không phải ba giờ.",
        "Hội thoại không nhắc tới 十点."
       ],
       "g": "会议 = cuộc họp · 室 = phòng · 老张 = anh Trương"
      }
     }
    ]
   },
   {
    "id": "n43-2",
    "d": "hoi",
    "lines": [
     "A|经理， 我 想 下 个 星期 休假。|jīnglǐ, wǒ xiǎng xià ge xīngqī xiūjià.|Thưa giám đốc, tôi muốn nghỉ phép tuần sau.",
     "B|可以， 你 给 我 发 一 个 邮件 吧。|kěyǐ, nǐ gěi wǒ fā yí ge yóujiàn ba.|Được, anh gửi cho tôi một email nhé."
    ],
    "qs": [
     {
      "id": "n43-2-c1",
      "q": "经理 说 要 做 什么？|jīnglǐ shuō yào zuò shénme?|Giám đốc nói phải làm gì?",
      "o": [
       "发 邮件|fā yóujiàn",
       "打 电话|dǎ diànhuà",
       "写 信|xiě xìn"
      ],
      "e": 1,
      "x": {
       "y": "Giám đốc nói 你给我发一个邮件吧.",
       "n": [
        "Hội thoại không nhắc tới gọi điện.",
        "邮件 là email, không phải thư viết tay (信)."
       ],
       "g": "经理 = giám đốc · 休假 = nghỉ phép · 发 = gửi"
      }
     }
    ]
   },
   {
    "id": "n43-3",
    "d": "hoi",
    "lines": [
     "A|小文， 你 愿意 离开 北京 吗？|Xiǎo Wén, nǐ yuànyì líkāi Běijīng ma?|Tiểu Văn, cậu có muốn rời Bắc Kinh không?",
     "B|愿意， 我 想 去 一 个 新 城市 生活。|yuànyì, wǒ xiǎng qù yí ge xīn chéngshì shēnghuó.|Muốn, mình muốn đến sống ở một thành phố mới."
    ],
    "qs": [
     {
      "id": "n43-3-c1",
      "q": "小文 愿意 离开 北京 吗？|Xiǎo Wén yuànyì líkāi Běijīng ma?|Tiểu Văn có muốn rời Bắc Kinh không?",
      "o": [
       "愿意|yuànyì",
       "不 愿意|bú yuànyì",
       "还 没 决定|hái méi juédìng"
      ],
      "e": 1,
      "x": {
       "y": "Tiểu Văn nói 愿意.",
       "n": [
        "Ngược nghĩa với 愿意.",
        "Tiểu Văn trả lời rõ là muốn."
       ],
       "g": "愿意 = muốn, bằng lòng · 离开 = rời khỏi · 生活 = sống"
      }
     }
    ]
   },
   {
    "id": "n43-4",
    "d": "hoi",
    "lines": [
     "A|电脑 的 声音 太 难听 了。|diànnǎo de shēngyīn tài nántīng le.|Tiếng máy tính khó nghe quá.",
     "B|看来 电脑 坏 了， 我们 找 人 来 看 一下儿 吧。|kànlái diànnǎo huài le, wǒmen zhǎo rén lái kàn yíxiàr ba.|Xem ra máy tính hỏng rồi, mình tìm người đến xem nhé."
    ],
    "qs": [
     {
      "id": "n43-4-c1",
      "q": "电脑 怎么 了？|diànnǎo zěnme le?|Máy tính làm sao?",
      "o": [
       "声音 很 难听|shēngyīn hěn nántīng",
       "太 旧 了|tài jiù le",
       "丢 了|diū le"
      ],
      "e": 0,
      "x": {
       "y": "Người thứ nhất nói 电脑的声音太难听了.",
       "n": [
        "Hội thoại không nói máy tính cũ.",
        "Hội thoại không nói máy tính bị mất."
       ],
       "g": "声音 = âm thanh · 难听 = khó nghe · 看来 = xem ra"
      }
     }
    ]
   },
   {
    "id": "n43-5",
    "d": "hoi",
    "lines": [
     "A|老张， 你 的 笔记本 电脑 呢？|Lǎo Zhāng, nǐ de bǐjìběn diànnǎo ne?|Anh Trương, máy tính xách tay của anh đâu?",
     "B|我 忘 在 办公室 了。|wǒ wàng zài bàngōngshì le.|Tôi để quên ở văn phòng rồi.",
     "A|那 你 只能 用 我 的 了。|nà nǐ zhǐnéng yòng wǒ de le.|Vậy anh chỉ có thể dùng của tôi thôi.",
     "B|谢谢， 我 用 完 就 给 你。|xièxie, wǒ yòng wán jiù gěi nǐ.|Cảm ơn, tôi dùng xong sẽ trả anh."
    ],
    "qs": [
     {
      "id": "n43-5-c1",
      "q": "老张 的 电脑 在 哪儿？|Lǎo Zhāng de diànnǎo zài nǎr?|Máy tính của anh Trương ở đâu?",
      "o": [
       "办公室|bàngōngshì",
       "家 里|jiā li",
       "会议 室|huìyì shì"
      ],
      "e": 1,
      "x": {
       "y": "Anh Trương nói 我忘在办公室了.",
       "n": [
        "Hội thoại không nhắc tới nhà.",
        "Hội thoại không nhắc tới phòng họp."
       ],
       "g": "笔记本电脑 = máy tính xách tay · 只能 = chỉ có thể"
      }
     }
    ]
   },
   {
    "id": "n43-6",
    "d": "hoi",
    "lines": [
     "A|经理， 这 个 问题 怎么 解决？|jīnglǐ, zhè ge wèntí zěnme jiějué?|Thưa giám đốc, vấn đề này giải quyết thế nào?",
     "B|你 有 什么 办法？|nǐ yǒu shénme bànfǎ?|Anh có cách gì không?",
     "A|我们 可以 问 一下儿 其他 同事。|wǒmen kěyǐ wèn yíxiàr qítā tóngshì.|Chúng ta có thể hỏi các đồng nghiệp khác.",
     "B|好， 或者 你 给 老张 打 个 电话。|hǎo, huòzhě nǐ gěi Lǎo Zhāng dǎ ge diànhuà.|Được, hoặc anh gọi điện cho anh Trương."
    ],
    "qs": [
     {
      "id": "n43-6-c1",
      "q": "经理 说 可以 给 谁 打 电话？|jīnglǐ shuō kěyǐ gěi shéi dǎ diànhuà?|Giám đốc nói có thể gọi điện cho ai?",
      "o": [
       "老张|Lǎo Zhāng",
       "经理|jīnglǐ",
       "王 老师|Wáng lǎoshī"
      ],
      "e": 3,
      "x": {
       "y": "Giám đốc nói 或者你给老张打个电话.",
       "n": [
        "Người gợi ý là giám đốc, không phải người được gọi.",
        "Hội thoại không nhắc tới cô Vương."
       ],
       "g": "解决 = giải quyết · 办法 = cách · 或者 = hoặc · 同事 = đồng nghiệp"
      }
     }
    ]
   },
   {
    "id": "n43-7",
    "d": "hoi",
    "lines": [
     "A|大明， 你 在 城市 里 生活 习惯 吗？|Dàmíng, nǐ zài chéngshì li shēnghuó xíguàn ma?|Đại Minh, cậu sống ở thành phố có quen không?",
     "B|不 太 习惯， 城市 里 人 太 多 了。|bú tài xíguàn, chéngshì li rén tài duō le.|Không quen lắm, thành phố đông người quá.",
     "A|那 你 为什么 不 离开？|nà nǐ wèishénme bù líkāi?|Thế sao cậu không đi?",
     "B|我 在 这儿 有 很 好 的 工作 机会。|wǒ zài zhèr yǒu hěn hǎo de gōngzuò jīhuì.|Ở đây mình có cơ hội làm việc rất tốt."
    ],
    "qs": [
     {
      "id": "n43-7-c1",
      "q": "大明 为什么 不 离开 城市？|Dàmíng wèishénme bù líkāi chéngshì?|Vì sao Đại Minh không rời thành phố?",
      "o": [
       "有 好 的 工作 机会|yǒu hǎo de gōngzuò jīhuì",
       "喜欢 人 多|xǐhuan rén duō",
       "家 在 这儿|jiā zài zhèr"
      ],
      "e": 3,
      "x": {
       "y": "Đại Minh nói 我在这儿有很好的工作机会.",
       "n": [
        "Đại Minh nói 人太多了 là điều không quen.",
        "Hội thoại không nhắc tới nhà ở đây."
       ],
       "g": "习惯 = quen · 机会 = cơ hội · 离开 = rời đi"
      }
     }
    ]
   },
   {
    "id": "n43-8",
    "d": "cau",
    "lines": [
     "|我 给 经理 发 了 邮件， 但是 经理 一直 没有 回。 看来 经理 很 忙， 我 只能 明天 去 办公室 找 经理。|wǒ gěi jīnglǐ fā le yóujiàn, dànshì jīnglǐ yìzhí méiyǒu huí. kànlái jīnglǐ hěn máng, wǒ zhǐnéng míngtiān qù bàngōngshì zhǎo jīnglǐ.|Tôi gửi email cho giám đốc, nhưng giám đốc mãi không trả lời. Xem ra giám đốc rất bận, tôi chỉ có thể mai đến văn phòng tìm giám đốc."
    ],
    "qs": [
     {
      "id": "n43-8-c1",
      "q": "说话 人 明天 要 做 什么？|shuōhuà rén míngtiān yào zuò shénme?|Ngày mai người nói định làm gì?",
      "o": [
       "去 办公室 找 经理|qù bàngōngshì zhǎo jīnglǐ",
       "再 发 邮件|zài fā yóujiàn",
       "给 经理 打 电话|gěi jīnglǐ dǎ diànhuà"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 明天去办公室找经理.",
       "n": [
        "Email đã gửi rồi, đoạn nói không nói gửi lại.",
        "Đoạn nói không nhắc tới gọi điện."
       ],
       "g": "看来 = xem ra · 只能 = chỉ có thể · 回 = trả lời (thư)"
      }
     }
    ]
   },
   {
    "id": "n43-9",
    "d": "cau",
    "lines": [
     "|老张 下 个 星期 休假， 有 问题 可以 发 到 他 的 邮箱， 或者 给 我 打 电话。|Lǎo Zhāng xià ge xīngqī xiūjià, yǒu wèntí kěyǐ fā dào tā de yóuxiāng, huòzhě gěi wǒ dǎ diànhuà.|Anh Trương tuần sau nghỉ phép, có vấn đề có thể gửi vào hộp thư của anh ấy, hoặc gọi điện cho tôi."
    ],
    "qs": [
     {
      "id": "n43-9-c1",
      "q": "老张 什么 时候 休假？|Lǎo Zhāng shénme shíhou xiūjià?|Khi nào anh Trương nghỉ phép?",
      "o": [
       "下 个 星期|xià ge xīngqī",
       "这 个 星期|zhè ge xīngqī",
       "下 个 月|xià ge yuè"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 下个星期休假.",
       "n": [
        "Đoạn nói tuần sau, không phải tuần này.",
        "Đoạn nói không nhắc tới tháng sau."
       ],
       "g": "休假 = nghỉ phép · 邮箱 = hộp thư · 或者 = hoặc"
      }
     }
    ]
   },
   {
    "id": "n43-10",
    "d": "cau",
    "lines": [
     "|我 怕 在 会议 上 说话， 因为 我 的 声音 很 小。|wǒ pà zài huìyì shang shuōhuà, yīnwèi wǒ de shēngyīn hěn xiǎo.|Tôi sợ nói trong cuộc họp, vì giọng tôi rất nhỏ."
    ],
    "qs": [
     {
      "id": "n43-10-c1",
      "q": "说话 人 怕 什么？|shuōhuà rén pà shénme?|Người nói sợ gì?",
      "o": [
       "在 会议 上 说话|zài huìyì shang shuōhuà",
       "见 经理|jiàn jīnglǐ",
       "声音 太 大|shēngyīn tài dà"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 我怕在会议上说话.",
       "n": [
        "Đoạn nói không nhắc tới giám đốc.",
        "Đoạn nói giọng 很小 (rất nhỏ), không phải to."
       ],
       "g": "怕 = sợ · 声音 = giọng, âm thanh · 会议 = cuộc họp"
      }
     }
    ]
   }
  ]
 },
 "44": {
  "texts": [
   {
    "id": "n44-1",
    "d": "hoi",
    "lines": [
     "A|小文， 你 最 喜欢 哪 个 季节？|Xiǎo Wén, nǐ zuì xǐhuan nǎ ge jìjié?|Tiểu Văn, cậu thích mùa nào nhất?",
     "B|秋天， 天气 很 凉快。|qiūtiān, tiānqì hěn liángkuai.|Mùa thu, trời rất mát."
    ],
    "qs": [
     {
      "id": "n44-1-c1",
      "q": "小文 最 喜欢 哪 个 季节？|Xiǎo Wén zuì xǐhuan nǎ ge jìjié?|Tiểu Văn thích mùa nào nhất?",
      "o": [
       "秋天|qiūtiān",
       "春天|chūntiān",
       "夏天|xiàtiān"
      ],
      "e": 1,
      "x": {
       "y": "Tiểu Văn nói 秋天.",
       "n": [
        "Hội thoại không nhắc tới mùa xuân.",
        "Hội thoại không nhắc tới mùa hè."
       ],
       "g": "季节 = mùa · 秋天 = mùa thu · 凉快 = mát mẻ"
      }
     }
    ]
   },
   {
    "id": "n44-2",
    "d": "hoi",
    "lines": [
     "A|大明， 刚才 下雨 了 吗？|Dàmíng, gāngcái xiàyǔ le ma?|Đại Minh, vừa nãy trời mưa à?",
     "B|下 了， 我 没 带 伞， 跟 同事 借 了 一 把。|xià le, wǒ méi dài sǎn, gēn tóngshì jiè le yì bǎ.|Mưa rồi, mình không mang ô, mượn của đồng nghiệp một cái."
    ],
    "qs": [
     {
      "id": "n44-2-c1",
      "q": "大明 带 伞 了 吗？|Dàmíng dài sǎn le ma?|Đại Minh có mang ô không?",
      "o": [
       "没 带|méi dài",
       "带 了|dài le",
       "带 了 雨衣|dài le yǔyī"
      ],
      "e": 1,
      "x": {
       "y": "Đại Minh nói 我没带伞.",
       "n": [
        "Ngược nghĩa với 没带.",
        "Hội thoại không nhắc tới áo mưa."
       ],
       "g": "刚才 = vừa nãy · 伞 = ô · 借 = mượn · 把 = cái (lượng từ)"
      }
     }
    ]
   },
   {
    "id": "n44-3",
    "d": "hoi",
    "lines": [
     "A|这儿 的 冬天 冷 吗？|zhèr de dōngtiān lěng ma?|Mùa đông ở đây có lạnh không?",
     "B|不 冷， 这儿 在 西南， 四季 都 差不多。|bù lěng, zhèr zài xīnán, sìjì dōu chàbuduō.|Không lạnh, ở đây là vùng tây nam, bốn mùa đều gần như nhau."
    ],
    "qs": [
     {
      "id": "n44-3-c1",
      "q": "这儿 的 冬天 怎么样？|zhèr de dōngtiān zěnmeyàng?|Mùa đông ở đây thế nào?",
      "o": [
       "不 冷|bù lěng",
       "很 冷|hěn lěng",
       "很 热|hěn rè"
      ],
      "e": 1,
      "x": {
       "y": "Người thứ hai nói 不冷.",
       "n": [
        "Ngược nghĩa với 不冷.",
        "Hội thoại nói bốn mùa gần như nhau, không nói nóng."
       ],
       "g": "冬天 = mùa đông · 西南 = tây nam · 四季 = bốn mùa"
      }
     }
    ]
   },
   {
    "id": "n44-4",
    "d": "hoi",
    "lines": [
     "A|你 看 新闻 了 吗？ 明天 天气 怎么样？|nǐ kàn xīnwén le ma? míngtiān tiānqì zěnmeyàng?|Bạn xem tin tức chưa? Mai thời tiết thế nào?",
     "B|新闻 说 明天 下雨， 你 要 带 伞。|xīnwén shuō míngtiān xiàyǔ, nǐ yào dài sǎn.|Tin tức nói mai mưa, bạn phải mang ô."
    ],
    "qs": [
     {
      "id": "n44-4-c1",
      "q": "明天 天气 怎么样？|míngtiān tiānqì zěnmeyàng?|Ngày mai thời tiết thế nào?",
      "o": [
       "下雨|xiàyǔ",
       "很 热|hěn rè",
       "很 凉快|hěn liángkuai"
      ],
      "e": 1,
      "x": {
       "y": "Người thứ hai nói 新闻说明天下雨.",
       "n": [
        "Hội thoại không nhắc tới nóng.",
        "Hội thoại không nhắc tới mát."
       ],
       "g": "新闻 = tin tức · 伞 = ô"
      }
     }
    ]
   },
   {
    "id": "n44-5",
    "d": "hoi",
    "lines": [
     "A|小文， 工作日 你 一般 几 点 起床？|Xiǎo Wén, gōngzuòrì nǐ yìbān jǐ diǎn qǐchuáng?|Tiểu Văn, ngày làm việc cậu thường mấy giờ dậy?",
     "B|六 点 半。|liù diǎn bàn.|Sáu rưỡi.",
     "A|不 上班 的 时候 呢？|bú shàngbān de shíhou ne?|Còn hôm không đi làm?",
     "B|九 点， 起床 以后 去 公园。|jiǔ diǎn, qǐchuáng yǐhòu qù gōngyuán.|Chín giờ, dậy rồi đi công viên."
    ],
    "qs": [
     {
      "id": "n44-5-c1",
      "q": "工作日 小文 几 点 起床？|gōngzuòrì Xiǎo Wén jǐ diǎn qǐchuáng?|Ngày làm việc Tiểu Văn mấy giờ dậy?",
      "o": [
       "六 点 半|liù diǎn bàn",
       "九 点|jiǔ diǎn",
       "七 点|qī diǎn"
      ],
      "e": 1,
      "x": {
       "y": "Tiểu Văn nói 六点半.",
       "n": [
        "九点 là giờ dậy hôm không đi làm.",
        "Hội thoại không nhắc tới 七点."
       ],
       "g": "工作日 = ngày làm việc · 一般 = thường · 公园 = công viên"
      }
     }
    ]
   },
   {
    "id": "n44-6",
    "d": "hoi",
    "lines": [
     "A|春天 到 了， 公园 里 的 花 都 开 了。|chūntiān dào le, gōngyuán li de huā dōu kāi le.|Mùa xuân đến rồi, hoa trong công viên nở hết rồi.",
     "B|是 啊， 我们 去 公园 照相 吧。|shì a, wǒmen qù gōngyuán zhàoxiàng ba.|Đúng thế, mình đi công viên chụp ảnh đi.",
     "A|好， 但是 你 刚才 说 你 很 累。|hǎo, dànshì nǐ gāngcái shuō nǐ hěn lèi.|Được, nhưng vừa nãy cậu nói cậu rất mệt mà.",
     "B|看到 花 开 了， 我 就 不 累 了。|kàndào huā kāi le, wǒ jiù bú lèi le.|Thấy hoa nở là mình hết mệt."
    ],
    "qs": [
     {
      "id": "n44-6-c1",
      "q": "他们 要 去 公园 做 什么？|tāmen yào qù gōngyuán zuò shénme?|Họ định đến công viên làm gì?",
      "o": [
       "照相|zhàoxiàng",
       "看 船|kàn chuán",
       "跑步|pǎobù"
      ],
      "e": 1,
      "x": {
       "y": "Người thứ hai nói 我们去公园照相吧.",
       "n": [
        "Hội thoại không nhắc tới thuyền.",
        "Hội thoại không nhắc tới chạy bộ."
       ],
       "g": "春天 = mùa xuân · 花开了 = hoa nở rồi · 刚才 = vừa nãy"
      }
     }
    ]
   },
   {
    "id": "n44-7",
    "d": "hoi",
    "lines": [
     "A|大明， 你 关注 天气 变化 吗？|Dàmíng, nǐ guānzhù tiānqì biànhuà ma?|Đại Minh, cậu có theo dõi thời tiết thay đổi không?",
     "B|很 关注， 我 每 天 都 看 手机 上 的 天气。|hěn guānzhù, wǒ měi tiān dōu kàn shǒujī shang de tiānqì.|Theo dõi lắm, ngày nào mình cũng xem thời tiết trên điện thoại.",
     "A|为什么？|wèishénme?|Sao vậy?",
     "B|我 每 天 要 坐 船 去 上班。|wǒ měi tiān yào zuò chuán qù shàngbān.|Ngày nào mình cũng phải đi thuyền đi làm."
    ],
    "qs": [
     {
      "id": "n44-7-c1",
      "q": "大明 为什么 关注 天气？|Dàmíng wèishénme guānzhù tiānqì?|Vì sao Đại Minh theo dõi thời tiết?",
      "o": [
       "要 坐 船 上班|yào zuò chuán shàngbān",
       "喜欢 下雨|xǐhuan xiàyǔ",
       "要 去 公园|yào qù gōngyuán"
      ],
      "e": 3,
      "x": {
       "y": "Đại Minh nói 我每天要坐船去上班.",
       "n": [
        "Hội thoại không nói Đại Minh thích mưa.",
        "Hội thoại không nhắc tới công viên."
       ],
       "g": "关注 = theo dõi, chú ý · 变化 = sự thay đổi · 船 = thuyền"
      }
     }
    ]
   },
   {
    "id": "n44-8",
    "d": "cau",
    "lines": [
     "|北京 的 秋天 很 短。 天气 变化 很 快， 刚才 还 很 热， 现在 就 凉快 了。|Běijīng de qiūtiān hěn duǎn. tiānqì biànhuà hěn kuài, gāngcái hái hěn rè, xiànzài jiù liángkuai le.|Mùa thu Bắc Kinh rất ngắn. Thời tiết thay đổi rất nhanh, vừa nãy còn nóng, bây giờ đã mát rồi."
    ],
    "qs": [
     {
      "id": "n44-8-c1",
      "q": "北京 的 秋天 怎么样？|Běijīng de qiūtiān zěnmeyàng?|Mùa thu Bắc Kinh thế nào?",
      "o": [
       "很 短|hěn duǎn",
       "很 长|hěn cháng",
       "很 热|hěn rè"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 北京的秋天很短.",
       "n": [
        "Ngược nghĩa với 很短.",
        "很热 chỉ là lúc vừa nãy, không phải cả mùa thu."
       ],
       "g": "秋天 = mùa thu · 变化 = thay đổi · 凉快 = mát"
      }
     }
    ]
   },
   {
    "id": "n44-9",
    "d": "cau",
    "lines": [
     "|夏天 下雨 的 时候， 我 不 喜欢 打 伞， 一般 穿 雨衣。|xiàtiān xiàyǔ de shíhou, wǒ bù xǐhuan dǎ sǎn, yìbān chuān yǔyī.|Mùa hè lúc trời mưa, tôi không thích che ô, thường mặc áo mưa."
    ],
    "qs": [
     {
      "id": "n44-9-c1",
      "q": "说话 人 下雨 的 时候 一般 穿 什么？|shuōhuà rén xiàyǔ de shíhou yìbān chuān shénme?|Lúc trời mưa người nói thường mặc gì?",
      "o": [
       "雨衣|yǔyī",
       "大衣|dàyī",
       "衬衫|chènshān"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 一般穿雨衣.",
       "n": [
        "Đoạn nói không nhắc tới áo khoác dài.",
        "Đoạn nói không nhắc tới áo sơ mi."
       ],
       "g": "夏天 = mùa hè · 打伞 = che ô · 雨衣 = áo mưa"
      }
     }
    ]
   },
   {
    "id": "n44-10",
    "d": "cau",
    "lines": [
     "|东北 的 冬天 很 冷， 东南 的 冬天 不 太 冷， 我 喜欢 住 在 东南。|dōngběi de dōngtiān hěn lěng, dōngnán de dōngtiān bú tài lěng, wǒ xǐhuan zhù zài dōngnán.|Mùa đông vùng đông bắc rất lạnh, mùa đông vùng đông nam không lạnh lắm, tôi thích sống ở đông nam."
    ],
    "qs": [
     {
      "id": "n44-10-c1",
      "q": "说话 人 喜欢 住 在 哪儿？|shuōhuà rén xǐhuan zhù zài nǎr?|Người nói thích sống ở đâu?",
      "o": [
       "东南|dōngnán",
       "东北|dōngběi",
       "西南|xīnán"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 我喜欢住在东南.",
       "n": [
        "东北 là nơi mùa đông rất lạnh.",
        "Đoạn nói không nhắc tới tây nam."
       ],
       "g": "东北 = đông bắc · 东南 = đông nam · 冬天 = mùa đông"
      }
     }
    ]
   }
  ]
 },
 "45": {
  "texts": [
   {
    "id": "n45-1",
    "d": "hoi",
    "lines": [
     "A|小文， 你 的 新 邻居 是 哪 国 人？|Xiǎo Wén, nǐ de xīn línjū shì nǎ guó rén?|Tiểu Văn, hàng xóm mới của cậu là người nước nào?",
     "B|他们 来自 英国， 是 一 对 夫妻。|tāmen láizì Yīngguó, shì yí duì fūqī.|Họ đến từ nước Anh, là một cặp vợ chồng."
    ],
    "qs": [
     {
      "id": "n45-1-c1",
      "q": "小文 的 邻居 来自 哪儿？|Xiǎo Wén de línjū láizì nǎr?|Hàng xóm của Tiểu Văn đến từ đâu?",
      "o": [
       "英国|Yīngguó",
       "中国|Zhōngguó",
       "越南|Yuènán"
      ],
      "e": 1,
      "x": {
       "y": "Tiểu Văn nói 他们来自英国.",
       "n": [
        "Hội thoại không nói họ là người Trung Quốc.",
        "Hội thoại không nhắc tới Việt Nam."
       ],
       "g": "邻居 = hàng xóm · 来自 = đến từ · 夫妻 = vợ chồng"
      }
     }
    ]
   },
   {
    "id": "n45-2",
    "d": "hoi",
    "lines": [
     "A|大明， 你 是 北方 人 还是 南方 人？|Dàmíng, nǐ shì běifāng rén háishi nánfāng rén?|Đại Minh, cậu là người miền bắc hay miền nam?",
     "B|我 是 南方 人， 但是 我 爱人 是 北方 人。|wǒ shì nánfāng rén, dànshì wǒ àiren shì běifāng rén.|Mình là người miền nam, nhưng vợ mình là người miền bắc."
    ],
    "qs": [
     {
      "id": "n45-2-c1",
      "q": "大明 是 哪儿 的 人？|Dàmíng shì nǎr de rén?|Đại Minh là người ở đâu?",
      "o": [
       "南方|nánfāng",
       "北方|běifāng",
       "西方|xīfāng"
      ],
      "e": 1,
      "x": {
       "y": "Đại Minh nói 我是南方人.",
       "n": [
        "北方人 là vợ của Đại Minh (爱人).",
        "Hội thoại không nhắc tới 西方."
       ],
       "g": "北方 = miền bắc · 南方 = miền nam · 爱人 = vợ, chồng"
      }
     }
    ]
   },
   {
    "id": "n45-3",
    "d": "hoi",
    "lines": [
     "A|今天 晚上 我 请客， 你们 来 我 家 做客 吧。|jīntiān wǎnshang wǒ qǐngkè, nǐmen lái wǒ jiā zuòkè ba.|Tối nay mình mời, các cậu đến nhà mình chơi nhé.",
     "B|太 好 了， 我们 带 什么 礼物 呢？|tài hǎo le, wǒmen dài shénme lǐwù ne?|Tuyệt quá, bọn mình mang quà gì đây?"
    ],
    "qs": [
     {
      "id": "n45-3-c1",
      "q": "今天 晚上 他们 去 哪儿？|jīntiān wǎnshang tāmen qù nǎr?|Tối nay họ đi đâu?",
      "o": [
       "去 朋友 家|qù péngyou jiā",
       "去 饭馆|qù fànguǎn",
       "去 晚会|qù wǎnhuì"
      ],
      "e": 0,
      "x": {
       "y": "Người thứ nhất nói 你们来我家做客吧.",
       "n": [
        "请客 ở đây là mời đến nhà, không nói đi quán.",
        "Hội thoại không nhắc tới dạ hội."
       ],
       "g": "请客 = mời khách · 做客 = làm khách · 礼物 = quà"
      }
     }
    ]
   },
   {
    "id": "n45-4",
    "d": "hoi",
    "lines": [
     "A|小文， 这 个 菜 的 做法 难 吗？|Xiǎo Wén, zhè ge cài de zuòfǎ nán ma?|Tiểu Văn, cách làm món này có khó không?",
     "B|不 难， 加 一点儿 糖 就 好 了。|bù nán, jiā yìdiǎnr táng jiù hǎo le.|Không khó, thêm chút đường là được."
    ],
    "qs": [
     {
      "id": "n45-4-c1",
      "q": "做 这 个 菜 要 加 什么？|zuò zhè ge cài yào jiā shénme?|Làm món này cần thêm gì?",
      "o": [
       "糖|táng",
       "酒|jiǔ",
       "水|shuǐ"
      ],
      "e": 1,
      "x": {
       "y": "Tiểu Văn nói 加一点儿糖就好了.",
       "n": [
        "Hội thoại không nhắc tới rượu.",
        "Hội thoại không nhắc tới nước."
       ],
       "g": "做法 = cách làm · 加 = thêm"
      }
     }
    ]
   },
   {
    "id": "n45-5",
    "d": "hoi",
    "lines": [
     "A|大明， 昨天 的 晚会 怎么样？|Dàmíng, zuótiān de wǎnhuì zěnmeyàng?|Đại Minh, buổi dạ hội hôm qua thế nào?",
     "B|很 有意思， 来 了 好多 客人。|hěn yǒu yìsi, lái le hǎoduō kèrén.|Rất thú vị, có rất nhiều khách đến.",
     "A|你们 玩儿 到 几 点？|nǐmen wánr dào jǐ diǎn?|Các cậu chơi đến mấy giờ?",
     "B|直到 十二 点 才 回 家。|zhídào shí'èr diǎn cái huí jiā.|Mãi đến mười hai giờ mới về nhà."
    ],
    "qs": [
     {
      "id": "n45-5-c1",
      "q": "大明 几 点 回 家？|Dàmíng jǐ diǎn huí jiā?|Đại Minh về nhà lúc mấy giờ?",
      "o": [
       "十二 点|shí'èr diǎn",
       "十 点|shí diǎn",
       "两 点|liǎng diǎn"
      ],
      "e": 3,
      "x": {
       "y": "Đại Minh nói 直到十二点才回家.",
       "n": [
        "Hội thoại không nhắc tới 十点.",
        "十二 là mười hai, không phải hai."
       ],
       "g": "晚会 = dạ hội · 客人 = khách · 直到 = mãi đến"
      }
     }
    ]
   },
   {
    "id": "n45-6",
    "d": "hoi",
    "lines": [
     "A|你 去 邻居 家 做客， 带 了 什么 礼物？|nǐ qù línjū jiā zuòkè, dài le shénme lǐwù?|Cậu đến nhà hàng xóm chơi, mang quà gì?",
     "B|我 带 了 一 盘 水果。|wǒ dài le yì pán shuǐguǒ.|Mình mang một đĩa hoa quả.",
     "A|他们 喜欢 吗？|tāmen xǐhuan ma?|Họ có thích không?",
     "B|很 喜欢， 他们 说 下 次 请 我 喝 茶。|hěn xǐhuan, tāmen shuō xià cì qǐng wǒ hē chá.|Rất thích, họ nói lần sau mời mình uống trà."
    ],
    "qs": [
     {
      "id": "n45-6-c1",
      "q": "邻居 下 次 请 喝 什么？|línjū xià cì qǐng hē shénme?|Lần sau hàng xóm mời uống gì?",
      "o": [
       "茶|chá",
       "酒|jiǔ",
       "咖啡|kāfēi"
      ],
      "e": 3,
      "x": {
       "y": "Người thứ hai nói 他们说下次请我喝茶.",
       "n": [
        "Hội thoại không nhắc tới rượu.",
        "Hội thoại không nhắc tới cà phê."
       ],
       "g": "做客 = làm khách · 盘 = đĩa (lượng từ) · 礼物 = quà"
      }
     }
    ]
   },
   {
    "id": "n45-7",
    "d": "hoi",
    "lines": [
     "A|小文， 你 有 几 个 姐妹？|Xiǎo Wén, nǐ yǒu jǐ ge jiěmèi?|Tiểu Văn, cậu có mấy chị em gái?",
     "B|两 个， 一 个 姐姐， 一 个 妹妹。|liǎng ge, yí ge jiějie, yí ge mèimei.|Hai người, một chị gái, một em gái.",
     "A|她们 做 什么 工作？|tāmen zuò shénme gōngzuò?|Họ làm nghề gì?",
     "B|姐姐 是 画家， 妹妹 还 在 上 大学。|jiějie shì huàjiā, mèimei hái zài shàng dàxué.|Chị gái là họa sĩ, em gái còn đang học đại học."
    ],
    "qs": [
     {
      "id": "n45-7-c1",
      "q": "小文 的 姐姐 做 什么 工作？|Xiǎo Wén de jiějie zuò shénme gōngzuò?|Chị gái Tiểu Văn làm nghề gì?",
      "o": [
       "画家|huàjiā",
       "老师|lǎoshī",
       "学生|xuésheng"
      ],
      "e": 3,
      "x": {
       "y": "Tiểu Văn nói 姐姐是画家.",
       "n": [
        "Hội thoại không nhắc tới giáo viên.",
        "Người đang đi học là em gái, không phải chị gái."
       ],
       "g": "姐妹 = chị em gái · 画家 = họa sĩ"
      }
     }
    ]
   },
   {
    "id": "n45-8",
    "d": "cau",
    "lines": [
     "|我 的 邻居 是 一 对 英国 夫妻， 他们 对 中国 文化 很 感兴趣， 常常 来 我 家 聊天儿。|wǒ de línjū shì yí duì Yīngguó fūqī, tāmen duì Zhōngguó wénhuà hěn gǎn xìngqù, chángcháng lái wǒ jiā liáotiānr.|Hàng xóm của tôi là một cặp vợ chồng người Anh, họ rất thích văn hóa Trung Quốc, thường đến nhà tôi nói chuyện."
    ],
    "qs": [
     {
      "id": "n45-8-c1",
      "q": "邻居 对 什么 感兴趣？|línjū duì shénme gǎn xìngqù?|Hàng xóm có hứng thú với cái gì?",
      "o": [
       "中国 文化|Zhōngguó wénhuà",
       "中国 菜|Zhōngguó cài",
       "音乐|yīnyuè"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 对中国文化很感兴趣.",
       "n": [
        "Đoạn nói không nhắc tới món ăn.",
        "Đoạn nói không nhắc tới âm nhạc."
       ],
       "g": "文化 = văn hóa · 夫妻 = vợ chồng · 聊天儿 = nói chuyện"
      }
     }
    ]
   },
   {
    "id": "n45-9",
    "d": "cau",
    "lines": [
     "|南方 人 和 北方 人 的 习惯 不同。 我 是 北方 人， 喜欢 吃 饺子， 我 爱人 是 南方 人， 喜欢 吃 米饭。|nánfāng rén hé běifāng rén de xíguàn bùtóng. wǒ shì běifāng rén, xǐhuan chī jiǎozi, wǒ àiren shì nánfāng rén, xǐhuan chī mǐfàn.|Thói quen của người miền nam và miền bắc khác nhau. Tôi là người miền bắc, thích ăn sủi cảo, vợ tôi là người miền nam, thích ăn cơm."
    ],
    "qs": [
     {
      "id": "n45-9-c1",
      "q": "说话 人 的 爱人 喜欢 吃 什么？|shuōhuà rén de àiren xǐhuan chī shénme?|Vợ của người nói thích ăn gì?",
      "o": [
       "米饭|mǐfàn",
       "饺子|jiǎozi",
       "鸡蛋|jīdàn"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 我爱人是南方人，喜欢吃米饭.",
       "n": [
        "饺子 là món người nói thích.",
        "Đoạn nói không nhắc tới trứng."
       ],
       "g": "不同 = khác nhau · 习惯 = thói quen · 爱人 = vợ, chồng"
      }
     }
    ]
   },
   {
    "id": "n45-10",
    "d": "cau",
    "lines": [
     "|明天 有 雨 的话， 晚会 就 在 家 里 开。 你 放心， 客人 都 知道 了。|míngtiān yǒu yǔ dehuà, wǎnhuì jiù zài jiā li kāi. nǐ fàngxīn, kèrén dōu zhīdào le.|Nếu mai có mưa thì dạ hội tổ chức ở trong nhà. Bạn yên tâm, khách đều biết rồi."
    ],
    "qs": [
     {
      "id": "n45-10-c1",
      "q": "下雨 的话， 晚会 在 哪儿 开？|xiàyǔ dehuà, wǎnhuì zài nǎr kāi?|Nếu trời mưa, dạ hội tổ chức ở đâu?",
      "o": [
       "在 家 里|zài jiā li",
       "在 公园|zài gōngyuán",
       "在 饭馆|zài fànguǎn"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 明天有雨的话，晚会就在家里开.",
       "n": [
        "Đoạn nói không nhắc tới công viên.",
        "Đoạn nói không nhắc tới quán ăn."
       ],
       "g": "…的话 = nếu… thì · 放心 = yên tâm · 客人 = khách"
      }
     }
    ]
   }
  ]
 },
 "46": {
  "texts": [
   {
    "id": "n46-1",
    "d": "hoi",
    "lines": [
     "A|大明， 我 的 词典 呢？|Dàmíng, wǒ de cídiǎn ne?|Đại Minh, từ điển của mình đâu?",
     "B|对不起， 被 我 的 同学 借 走 了。|duìbuqǐ, bèi wǒ de tóngxué jiè zǒu le.|Xin lỗi, bị bạn học của mình mượn mất rồi."
    ],
    "qs": [
     {
      "id": "n46-1-c1",
      "q": "词典 怎么 了？|cídiǎn zěnme le?|Cuốn từ điển làm sao?",
      "o": [
       "被 同学 借 走 了|bèi tóngxué jiè zǒu le",
       "丢 了|diū le",
       "在 大明 家|zài Dàmíng jiā"
      ],
      "e": 1,
      "x": {
       "y": "Đại Minh nói 被我的同学借走了.",
       "n": [
        "Từ điển bị mượn, không phải mất.",
        "Hội thoại không nói từ điển ở nhà Đại Minh."
       ],
       "g": "被 = bị (câu bị động) · 词典 = từ điển · 借走 = mượn đi"
      }
     }
    ]
   },
   {
    "id": "n46-2",
    "d": "hoi",
    "lines": [
     "A|小文， 你 每 天 看 报纸 吗？|Xiǎo Wén, nǐ měi tiān kàn bàozhǐ ma?|Tiểu Văn, ngày nào cậu cũng đọc báo à?",
     "B|不 看 报纸， 我 一般 在 网站 上 看 新闻。|bú kàn bàozhǐ, wǒ yìbān zài wǎngzhàn shang kàn xīnwén.|Không đọc báo, mình thường xem tin trên trang web."
    ],
    "qs": [
     {
      "id": "n46-2-c1",
      "q": "小文 一般 在 哪儿 看 新闻？|Xiǎo Wén yìbān zài nǎr kàn xīnwén?|Tiểu Văn thường xem tin tức ở đâu?",
      "o": [
       "网站 上|wǎngzhàn shang",
       "报纸 上|bàozhǐ shang",
       "电视 上|diànshì shang"
      ],
      "e": 1,
      "x": {
       "y": "Tiểu Văn nói 我一般在网站上看新闻.",
       "n": [
        "Tiểu Văn nói 不看报纸.",
        "Hội thoại không nhắc tới tivi."
       ],
       "g": "报纸 = báo · 网站 = trang web · 新闻 = tin tức"
      }
     }
    ]
   },
   {
    "id": "n46-3",
    "d": "hoi",
    "lines": [
     "A|晚会 上 你们 班级 表演 什么 节目？|wǎnhuì shang nǐmen bānjí biǎoyǎn shénme jiémù?|Ở dạ hội lớp các cậu biểu diễn tiết mục gì?",
     "B|我们 先 唱歌， 然后 跳舞。|wǒmen xiān chànggē, ránhòu tiàowǔ.|Bọn mình hát trước, sau đó nhảy."
    ],
    "qs": [
     {
      "id": "n46-3-c1",
      "q": "他们 先 表演 什么？|tāmen xiān biǎoyǎn shénme?|Họ biểu diễn gì trước?",
      "o": [
       "唱歌|chànggē",
       "跳舞|tiàowǔ",
       "讲 故事|jiǎng gùshi"
      ],
      "e": 1,
      "x": {
       "y": "Người thứ hai nói 我们先唱歌.",
       "n": [
        "跳舞 là tiết mục sau (然后).",
        "Hội thoại không nhắc tới kể chuyện."
       ],
       "g": "表演 = biểu diễn · 节目 = tiết mục · 然后 = sau đó"
      }
     }
    ]
   },
   {
    "id": "n46-4",
    "d": "hoi",
    "lines": [
     "A|校长 要 来 我们 班 听 课， 我 很 紧张。|xiàozhǎng yào lái wǒmen bān tīng kè, wǒ hěn jǐnzhāng.|Hiệu trưởng sắp đến lớp mình dự giờ, mình căng thẳng lắm.",
     "B|别 怕， 我 相信 你 能 讲 好。|bié pà, wǒ xiāngxìn nǐ néng jiǎng hǎo.|Đừng sợ, mình tin cậu giảng tốt được."
    ],
    "qs": [
     {
      "id": "n46-4-c1",
      "q": "谁 要 来 听 课？|shéi yào lái tīng kè?|Ai sắp đến dự giờ?",
      "o": [
       "校长|xiàozhǎng",
       "留学生|liúxuéshēng",
       "经理|jīnglǐ"
      ],
      "e": 0,
      "x": {
       "y": "Người thứ nhất nói 校长要来我们班听课.",
       "n": [
        "Hội thoại không nhắc tới lưu học sinh.",
        "Hội thoại không nhắc tới giám đốc."
       ],
       "g": "校长 = hiệu trưởng · 相信 = tin · 听课 = dự giờ"
      }
     }
    ]
   },
   {
    "id": "n46-5",
    "d": "hoi",
    "lines": [
     "A|大明， 你 在 看 什么 书？|Dàmíng, nǐ zài kàn shénme shū?|Đại Minh, cậu đang đọc sách gì?",
     "B|一 本 名人 的 故事。|yì běn míngrén de gùshi.|Một cuốn chuyện về người nổi tiếng.",
     "A|是 纸 书 吗？|shì zhǐ shū ma?|Là sách giấy à?",
     "B|不 是， 是 电子书， 在 手机 上 看 很 方便。|bú shì, shì diànzǐshū, zài shǒujī shang kàn hěn fāngbiàn.|Không, là sách điện tử, đọc trên điện thoại rất tiện."
    ],
    "qs": [
     {
      "id": "n46-5-c1",
      "q": "大明 看 的 是 什么 书？|Dàmíng kàn de shì shénme shū?|Đại Minh đọc loại sách gì?",
      "o": [
       "电子书|diànzǐshū",
       "纸 书|zhǐ shū",
       "词典|cídiǎn"
      ],
      "e": 3,
      "x": {
       "y": "Đại Minh nói 是电子书.",
       "n": [
        "Đại Minh nói 不是 khi được hỏi có phải sách giấy không.",
        "Hội thoại không nhắc tới từ điển."
       ],
       "g": "名人 = người nổi tiếng · 故事 = câu chuyện · 电子书 = sách điện tử"
      }
     }
    ]
   },
   {
    "id": "n46-6",
    "d": "hoi",
    "lines": [
     "A|我 的 自行车 被 人 骑 走 了， 怎么办？|wǒ de zìxíngchē bèi rén qí zǒu le, zěnmebàn?|Xe đạp của mình bị người ta đạp đi mất rồi, làm sao đây?",
     "B|别 着急， 先 去 问 一下儿 学校 的 服务台。|bié zháojí, xiān qù wèn yíxiàr xuéxiào de fúwùtái.|Đừng sốt ruột, trước tiên đi hỏi quầy phục vụ của trường.",
     "A|好， 然后 呢？|hǎo, ránhòu ne?|Được, sau đó thì sao?",
     "B|然后 给 校长 发 个 邮件。|ránhòu gěi xiàozhǎng fā ge yóujiàn.|Sau đó gửi email cho hiệu trưởng."
    ],
    "qs": [
     {
      "id": "n46-6-c1",
      "q": "先 要 做 什么？|xiān yào zuò shénme?|Trước tiên phải làm gì?",
      "o": [
       "去 问 服务台|qù wèn fúwùtái",
       "给 校长 发 邮件|gěi xiàozhǎng fā yóujiàn",
       "买 新 自行车|mǎi xīn zìxíngchē"
      ],
      "e": 1,
      "x": {
       "y": "Người thứ hai nói 先去问一下儿学校的服务台.",
       "n": [
        "Gửi email cho hiệu trưởng là việc làm sau (然后).",
        "Hội thoại không nhắc tới mua xe mới."
       ],
       "g": "被 = bị · 怎么办 = làm sao đây · 然后 = sau đó"
      }
     }
    ]
   },
   {
    "id": "n46-7",
    "d": "hoi",
    "lines": [
     "A|小文， 你们 班级 有 留学生 吗？|Xiǎo Wén, nǐmen bānjí yǒu liúxuéshēng ma?|Tiểu Văn, lớp các cậu có lưu học sinh không?",
     "B|有 五 个， 都 来自 英国。|yǒu wǔ ge, dōu láizì Yīngguó.|Có năm bạn, đều đến từ nước Anh.",
     "A|他们 汉语 怎么样？|tāmen Hànyǔ zěnmeyàng?|Tiếng Trung của họ thế nào?",
     "B|说 得 很 好， 还 会 讲 中国 故事。|shuō de hěn hǎo, hái huì jiǎng Zhōngguó gùshi.|Nói rất giỏi, còn biết kể chuyện Trung Quốc."
    ],
    "qs": [
     {
      "id": "n46-7-c1",
      "q": "小文 班 里 有 几 个 留学生？|Xiǎo Wén bān li yǒu jǐ ge liúxuéshēng?|Lớp Tiểu Văn có mấy lưu học sinh?",
      "o": [
       "五 个|wǔ ge",
       "两 个|liǎng ge",
       "十 个|shí ge"
      ],
      "e": 1,
      "x": {
       "y": "Tiểu Văn nói 有五个.",
       "n": [
        "Hội thoại không nhắc tới 两个.",
        "Hội thoại không nhắc tới 十个."
       ],
       "g": "班级 = lớp · 留学生 = lưu học sinh · 讲故事 = kể chuyện"
      }
     }
    ]
   },
   {
    "id": "n46-8",
    "d": "cau",
    "lines": [
     "|昨天 我 在 网站 上 看 了 一 个 视频， 一 个 小 孩子 在 很 多 人 面前 跳舞， 跳 得 非常 好。|zuótiān wǒ zài wǎngzhàn shang kàn le yí ge shìpín, yí ge xiǎo háizi zài hěn duō rén miànqián tiàowǔ, tiào de fēicháng hǎo.|Hôm qua tôi xem một video trên mạng, một em bé nhảy trước rất nhiều người, nhảy rất hay."
    ],
    "qs": [
     {
      "id": "n46-8-c1",
      "q": "视频 里 的 孩子 在 做 什么？|shìpín li de háizi zài zuò shénme?|Đứa trẻ trong video đang làm gì?",
      "o": [
       "跳舞|tiàowǔ",
       "唱歌|chànggē",
       "讲 故事|jiǎng gùshi"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 一个小孩子在很多人面前跳舞.",
       "n": [
        "Đoạn nói không nhắc tới hát.",
        "Đoạn nói không nhắc tới kể chuyện."
       ],
       "g": "视频 = video · 面前 = trước mặt · 跳 = nhảy"
      }
     }
    ]
   },
   {
    "id": "n46-9",
    "d": "cau",
    "lines": [
     "|我 的 书 被 弟弟 拿 走 了， 我 只能 先 看 电子书。|wǒ de shū bèi dìdi ná zǒu le, wǒ zhǐnéng xiān kàn diànzǐshū.|Sách của tôi bị em trai lấy mất rồi, tôi chỉ có thể đọc sách điện tử trước."
    ],
    "qs": [
     {
      "id": "n46-9-c1",
      "q": "说话 人 的 书 怎么 了？|shuōhuà rén de shū zěnme le?|Sách của người nói làm sao?",
      "o": [
       "被 弟弟 拿 走 了|bèi dìdi ná zǒu le",
       "丢 了|diū le",
       "被 同学 借 走 了|bèi tóngxué jiè zǒu le"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 我的书被弟弟拿走了.",
       "n": [
        "Sách bị em trai lấy, không phải mất.",
        "Đoạn nói em trai, không phải bạn học."
       ],
       "g": "被 = bị · 只能 = chỉ có thể · 电子书 = sách điện tử"
      }
     }
    ]
   },
   {
    "id": "n46-10",
    "d": "cau",
    "lines": [
     "|校长 说， 留学生 晚会 下 个 星期 开， 每 个 班级 要 表演 一 个 节目。|xiàozhǎng shuō, liúxuéshēng wǎnhuì xià ge xīngqī kāi, měi ge bānjí yào biǎoyǎn yí ge jiémù.|Hiệu trưởng nói dạ hội lưu học sinh tuần sau tổ chức, mỗi lớp phải biểu diễn một tiết mục."
    ],
    "qs": [
     {
      "id": "n46-10-c1",
      "q": "每 个 班级 要 做 什么？|měi ge bānjí yào zuò shénme?|Mỗi lớp phải làm gì?",
      "o": [
       "表演 一 个 节目|biǎoyǎn yí ge jiémù",
       "看 一 个 视频|kàn yí ge shìpín",
       "写 一 个 故事|xiě yí ge gùshi"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 每个班级要表演一个节目.",
       "n": [
        "Đoạn nói không nhắc tới xem video.",
        "Đoạn nói không nhắc tới viết truyện."
       ],
       "g": "校长 = hiệu trưởng · 晚会 = dạ hội · 节目 = tiết mục"
      }
     }
    ]
   }
  ]
 },
 "47": {
  "texts": [
   {
    "id": "n47-1",
    "d": "hoi",
    "lines": [
     "A|大明， 你 是 南京 人 吗？|Dàmíng, nǐ shì Nánjīng rén ma?|Đại Minh, cậu là người Nam Kinh à?",
     "B|差不多 吧， 我 在 南京 住 了 十 年。|chàbuduō ba, wǒ zài Nánjīng zhù le shí nián.|Gần như vậy, mình sống ở Nam Kinh mười năm rồi."
    ],
    "qs": [
     {
      "id": "n47-1-c1",
      "q": "大明 在 南京 住 了 多 长 时间？|Dàmíng zài Nánjīng zhù le duō cháng shíjiān?|Đại Minh sống ở Nam Kinh bao lâu?",
      "o": [
       "十 年|shí nián",
       "半 年|bàn nián",
       "两 年|liǎng nián"
      ],
      "e": 1,
      "x": {
       "y": "Đại Minh nói 我在南京住了十年.",
       "n": [
        "Hội thoại không nhắc tới nửa năm.",
        "Hội thoại không nhắc tới 两年."
       ],
       "g": "南京 = Nam Kinh · 差不多 = gần như"
      }
     }
    ]
   },
   {
    "id": "n47-2",
    "d": "hoi",
    "lines": [
     "A|小文， 南京 附近 有 什么 景点？|Xiǎo Wén, Nánjīng fùjìn yǒu shénme jǐngdiǎn?|Tiểu Văn, gần Nam Kinh có điểm tham quan nào?",
     "B|有 很 多， 平时 游客 也 很 多。|yǒu hěn duō, píngshí yóukè yě hěn duō.|Có nhiều lắm, ngày thường du khách cũng đông."
    ],
    "qs": [
     {
      "id": "n47-2-c1",
      "q": "南京 附近 的 景点 怎么样？|Nánjīng fùjìn de jǐngdiǎn zěnmeyàng?|Các điểm tham quan gần Nam Kinh thế nào?",
      "o": [
       "有 很 多|yǒu hěn duō",
       "很 少|hěn shǎo",
       "没有 游客|méiyǒu yóukè"
      ],
      "e": 1,
      "x": {
       "y": "Tiểu Văn nói 有很多.",
       "n": [
        "Ngược nghĩa với 很多.",
        "Tiểu Văn nói 游客也很多 (du khách cũng đông)."
       ],
       "g": "附近 = gần đây, xung quanh · 景点 = điểm tham quan · 游客 = du khách · 平时 = ngày thường"
      }
     }
    ]
   },
   {
    "id": "n47-3",
    "d": "hoi",
    "lines": [
     "A|你 去 过 黄河 吗？|nǐ qù guo Huáng Hé ma?|Bạn đã đến sông Hoàng Hà chưa?",
     "B|去 过， 我们 经过 一 段 黄河， 河 边 有 很 大 的 草地。|qù guo, wǒmen jīngguò yí duàn Huáng Hé, hé biān yǒu hěn dà de cǎodì.|Đến rồi, chúng tôi đi qua một đoạn Hoàng Hà, bên sông có bãi cỏ rất rộng."
    ],
    "qs": [
     {
      "id": "n47-3-c1",
      "q": "河 边 有 什么？|hé biān yǒu shénme?|Bên sông có gì?",
      "o": [
       "草地|cǎodì",
       "公园|gōngyuán",
       "学校|xuéxiào"
      ],
      "e": 1,
      "x": {
       "y": "Người thứ hai nói 河边有很大的草地.",
       "n": [
        "Hội thoại không nhắc tới công viên.",
        "Hội thoại không nhắc tới trường học."
       ],
       "g": "黄河 = sông Hoàng Hà · 经过 = đi qua · 段 = đoạn · 草地 = bãi cỏ"
      }
     }
    ]
   },
   {
    "id": "n47-4",
    "d": "hoi",
    "lines": [
     "A|大明， 你 平时 喜欢 玩儿 游戏 吗？|Dàmíng, nǐ píngshí xǐhuan wánr yóuxì ma?|Đại Minh, ngày thường cậu có thích chơi trò chơi không?",
     "B|不 太 喜欢， 我 喜欢 跟 朋友 聊天儿。|bú tài xǐhuan, wǒ xǐhuan gēn péngyou liáotiānr.|Không thích lắm, mình thích tán gẫu với bạn bè."
    ],
    "qs": [
     {
      "id": "n47-4-c1",
      "q": "大明 平时 喜欢 做 什么？|Dàmíng píngshí xǐhuan zuò shénme?|Ngày thường Đại Minh thích làm gì?",
      "o": [
       "跟 朋友 聊天儿|gēn péngyou liáotiānr",
       "玩儿 游戏|wánr yóuxì",
       "看 视频|kàn shìpín"
      ],
      "e": 1,
      "x": {
       "y": "Đại Minh nói 我喜欢跟朋友聊天儿.",
       "n": [
        "Đại Minh nói 不太喜欢 chơi trò chơi.",
        "Hội thoại không nhắc tới video."
       ],
       "g": "平时 = ngày thường · 游戏 = trò chơi · 聊天儿 = tán gẫu"
      }
     }
    ]
   },
   {
    "id": "n47-5",
    "d": "hoi",
    "lines": [
     "A|小文， 听说 你 在 外地 工作？|Xiǎo Wén, tīngshuō nǐ zài wàidì gōngzuò?|Tiểu Văn, nghe nói cậu làm việc ở tỉnh khác?",
     "B|对， 在 西北。|duì, zài xīběi.|Ừ, ở vùng tây bắc.",
     "A|那儿 冷 不 冷？|nàr lěng bu lěng?|Ở đó có lạnh không?",
     "B|冬天 很 冷， 夏天 很 凉快。|dōngtiān hěn lěng, xiàtiān hěn liángkuai.|Mùa đông rất lạnh, mùa hè rất mát."
    ],
    "qs": [
     {
      "id": "n47-5-c1",
      "q": "小文 在 哪儿 工作？|Xiǎo Wén zài nǎr gōngzuò?|Tiểu Văn làm việc ở đâu?",
      "o": [
       "西北|xīběi",
       "东北|dōngběi",
       "南京|Nánjīng"
      ],
      "e": 1,
      "x": {
       "y": "Tiểu Văn nói 在西北.",
       "n": [
        "Hội thoại không nhắc tới đông bắc.",
        "Hội thoại không nhắc tới Nam Kinh."
       ],
       "g": "外地 = nơi khác, tỉnh khác · 西北 = tây bắc"
      }
     }
    ]
   },
   {
    "id": "n47-6",
    "d": "hoi",
    "lines": [
     "A|大明， 你 在 南京 遇见 谁 了？|Dàmíng, nǐ zài Nánjīng yùjiàn shéi le?|Đại Minh, ở Nam Kinh cậu tình cờ gặp ai?",
     "B|遇见 了 我 的 中学 同学。|yùjiàn le wǒ de zhōngxué tóngxué.|Gặp bạn học cấp hai cấp ba của mình.",
     "A|你们 关系 好 吗？|nǐmen guānxi hǎo ma?|Hai cậu thân không?",
     "B|很 好， 我们 聊 了 三 个 小时。|hěn hǎo, wǒmen liáo le sān ge xiǎoshí.|Thân lắm, bọn mình nói chuyện ba tiếng liền."
    ],
    "qs": [
     {
      "id": "n47-6-c1",
      "q": "他们 聊 了 多 长 时间？|tāmen liáo le duō cháng shíjiān?|Họ nói chuyện bao lâu?",
      "o": [
       "三 个 小时|sān ge xiǎoshí",
       "一 个 小时|yí ge xiǎoshí",
       "半 个 小时|bàn ge xiǎoshí"
      ],
      "e": 3,
      "x": {
       "y": "Đại Minh nói 我们聊了三个小时.",
       "n": [
        "Hội thoại không nhắc tới một tiếng.",
        "Hội thoại không nhắc tới nửa tiếng."
       ],
       "g": "遇见 = tình cờ gặp · 关系 = quan hệ · 聊 = nói chuyện"
      }
     }
    ]
   },
   {
    "id": "n47-7",
    "d": "hoi",
    "lines": [
     "A|小文， 你 了解 南京 吗？|Xiǎo Wén, nǐ liǎojiě Nánjīng ma?|Tiểu Văn, cậu có hiểu về Nam Kinh không?",
     "B|不 太 了解， 我 只 去 过 一 次。|bú tài liǎojiě, wǒ zhǐ qù guo yí cì.|Không hiểu lắm, mình mới đi một lần.",
     "A|我 在 那儿 住 过， 可以 给 你 介绍 一下儿。|wǒ zài nàr zhù guo, kěyǐ gěi nǐ jièshào yíxiàr.|Mình từng sống ở đó, có thể giới thiệu cho cậu.",
     "B|太 好 了， 可是 我 下 个 月 才 去。|tài hǎo le, kěshì wǒ xià ge yuè cái qù.|Tốt quá, nhưng tháng sau mình mới đi."
    ],
    "qs": [
     {
      "id": "n47-7-c1",
      "q": "小文 什么 时候 去 南京？|Xiǎo Wén shénme shíhou qù Nánjīng?|Khi nào Tiểu Văn đi Nam Kinh?",
      "o": [
       "下 个 月|xià ge yuè",
       "下 个 星期|xià ge xīngqī",
       "明天|míngtiān"
      ],
      "e": 3,
      "x": {
       "y": "Tiểu Văn nói 我下个月才去.",
       "n": [
        "Hội thoại không nhắc tới tuần sau.",
        "Hội thoại không nhắc tới ngày mai."
       ],
       "g": "了解 = hiểu, tìm hiểu · 可是 = nhưng · 介绍 = giới thiệu"
      }
     }
    ]
   },
   {
    "id": "n47-8",
    "d": "cau",
    "lines": [
     "|我 家 附近 有 一 条 河， 河 水 很 蓝， 平时 很 多 人 在 河 边 的 草地 上 玩儿。|wǒ jiā fùjìn yǒu yì tiáo hé, hé shuǐ hěn lán, píngshí hěn duō rén zài hé biān de cǎodì shang wánr.|Gần nhà tôi có một con sông, nước sông rất xanh, ngày thường nhiều người chơi trên bãi cỏ ven sông."
    ],
    "qs": [
     {
      "id": "n47-8-c1",
      "q": "河 水 是 什么 颜色 的？|hé shuǐ shì shénme yánsè de?|Nước sông màu gì?",
      "o": [
       "蓝 的|lán de",
       "绿色 的|lǜsè de",
       "黄色 的|huángsè de"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 河水很蓝.",
       "n": [
        "绿 có thể là màu cỏ, đoạn nói không nói nước màu xanh lá.",
        "Đoạn nói không nhắc tới màu vàng."
       ],
       "g": "附近 = gần · 河 = sông · 蓝 = xanh lam · 草地 = bãi cỏ"
      }
     }
    ]
   },
   {
    "id": "n47-9",
    "d": "cau",
    "lines": [
     "|根据 新闻， 今年 来 南京 的 游客 比 去年 多， 很 多 人 是 从 外地 来 的。|gēnjù xīnwén, jīnnián lái Nánjīng de yóukè bǐ qùnián duō, hěn duō rén shì cóng wàidì lái de.|Theo tin tức, du khách đến Nam Kinh năm nay đông hơn năm ngoái, nhiều người đến từ tỉnh khác."
    ],
    "qs": [
     {
      "id": "n47-9-c1",
      "q": "今年 来 南京 的 游客 怎么样？|jīnnián lái Nánjīng de yóukè zěnmeyàng?|Du khách đến Nam Kinh năm nay thế nào?",
      "o": [
       "比 去年 多|bǐ qùnián duō",
       "比 去年 少|bǐ qùnián shǎo",
       "跟 去年 一样|gēn qùnián yíyàng"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 今年来南京的游客比去年多.",
       "n": [
        "Ngược nghĩa với 多.",
        "Đoạn nói nhiều hơn, không phải bằng năm ngoái."
       ],
       "g": "根据 = căn cứ vào, theo · 游客 = du khách · 外地 = tỉnh khác"
      }
     }
    ]
   },
   {
    "id": "n47-10",
    "d": "cau",
    "lines": [
     "|我 是 外地 人， 可是 在 南京 生活 了 很 久， 所以 朋友 都 说 我 是 半 个 南京 人。|wǒ shì wàidì rén, kěshì zài Nánjīng shēnghuó le hěn jiǔ, suǒyǐ péngyou dōu shuō wǒ shì bàn ge Nánjīng rén.|Tôi là người tỉnh khác, nhưng sống ở Nam Kinh rất lâu rồi, nên bạn bè đều nói tôi là nửa người Nam Kinh."
    ],
    "qs": [
     {
      "id": "n47-10-c1",
      "q": "朋友 说 说话 人 是 什么 人？|péngyou shuō shuōhuà rén shì shénme rén?|Bạn bè nói người nói là người thế nào?",
      "o": [
       "半 个 南京 人|bàn ge Nánjīng rén",
       "外地 人|wàidì rén",
       "南京 人|Nánjīng rén"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 朋友都说我是半个南京人.",
       "n": [
        "外地人 là người nói tự nhận, không phải lời bạn bè.",
        "Bạn bè nói \"một nửa\", không nói hẳn là người Nam Kinh."
       ],
       "g": "外地 = tỉnh khác · 可是 = nhưng · 半个 = một nửa"
      }
     }
    ]
   }
  ]
 },
 "48": {
  "texts": [
   {
    "id": "n48-1",
    "d": "hoi",
    "lines": [
     "A|小文， 周末 我们 去 动物园 吧。|Xiǎo Wén, zhōumò wǒmen qù dòngwùyuán ba.|Tiểu Văn, cuối tuần mình đi vườn thú nhé.",
     "B|好 啊， 我 想 看 大熊猫。|hǎo a, wǒ xiǎng kàn dàxióngmāo.|Hay đấy, mình muốn xem gấu trúc."
    ],
    "qs": [
     {
      "id": "n48-1-c1",
      "q": "小文 想 看 什么？|Xiǎo Wén xiǎng kàn shénme?|Tiểu Văn muốn xem gì?",
      "o": [
       "大熊猫|dàxióngmāo",
       "马|mǎ",
       "羊|yáng"
      ],
      "e": 1,
      "x": {
       "y": "Tiểu Văn nói 我想看大熊猫.",
       "n": [
        "Hội thoại không nhắc tới ngựa.",
        "Hội thoại không nhắc tới cừu."
       ],
       "g": "周末 = cuối tuần · 动物园 = vườn thú · 大熊猫 = gấu trúc"
      }
     }
    ]
   },
   {
    "id": "n48-2",
    "d": "hoi",
    "lines": [
     "A|大熊猫 吃 什么？|dàxióngmāo chī shénme?|Gấu trúc ăn gì?",
     "B|主要 吃 竹子， 一 天 要 吃 很 多。|zhǔyào chī zhúzi, yì tiān yào chī hěn duō.|Chủ yếu ăn tre, một ngày phải ăn rất nhiều."
    ],
    "qs": [
     {
      "id": "n48-2-c1",
      "q": "大熊猫 主要 吃 什么？|dàxióngmāo zhǔyào chī shénme?|Gấu trúc chủ yếu ăn gì?",
      "o": [
       "竹子|zhúzi",
       "草|cǎo",
       "水果|shuǐguǒ"
      ],
      "e": 1,
      "x": {
       "y": "Người thứ hai nói 主要吃竹子.",
       "n": [
        "Hội thoại không nhắc tới cỏ.",
        "Hội thoại không nhắc tới hoa quả."
       ],
       "g": "竹子 = tre, trúc · 主要 = chủ yếu"
      }
     }
    ]
   },
   {
    "id": "n48-3",
    "d": "hoi",
    "lines": [
     "A|大明， 你 的 脸 很 脏， 怎么 了？|Dàmíng, nǐ de liǎn hěn zāng, zěnme le?|Đại Minh, mặt cậu bẩn quá, sao thế?",
     "B|我 刚才 在 草地 上 跟 孩子 玩儿 了。|wǒ gāngcái zài cǎodì shang gēn háizi wánr le.|Vừa nãy mình chơi với lũ trẻ trên bãi cỏ."
    ],
    "qs": [
     {
      "id": "n48-3-c1",
      "q": "大明 的 脸 为什么 脏？|Dàmíng de liǎn wèishénme zāng?|Vì sao mặt Đại Minh bẩn?",
      "o": [
       "在 草地 上 玩儿 了|zài cǎodì shang wánr le",
       "吃饭 了|chīfàn le",
       "下雨 了|xiàyǔ le"
      ],
      "e": 1,
      "x": {
       "y": "Đại Minh nói 我刚才在草地上跟孩子玩儿了.",
       "n": [
        "Hội thoại không nhắc tới ăn cơm.",
        "Hội thoại không nhắc tới mưa."
       ],
       "g": "脸 = mặt · 脏 = bẩn · 草地 = bãi cỏ"
      }
     }
    ]
   },
   {
    "id": "n48-4",
    "d": "hoi",
    "lines": [
     "A|这 只 大熊猫 真 可爱！|zhè zhī dàxióngmāo zhēn kě'ài!|Con gấu trúc này đáng yêu thật!",
     "B|是 啊， 它 是 中国 的 国宝， 大家 都 很 喜爱 它。|shì a, tā shì Zhōngguó de guóbǎo, dàjiā dōu hěn xǐ'ài tā.|Đúng vậy, nó là quốc bảo của Trung Quốc, ai cũng rất yêu thích nó."
    ],
    "qs": [
     {
      "id": "n48-4-c1",
      "q": "大熊猫 是 什么？|dàxióngmāo shì shénme?|Gấu trúc là gì?",
      "o": [
       "中国 的 国宝|Zhōngguó de guóbǎo",
       "英国 的 动物|Yīngguó de dòngwù",
       "很 脏 的 动物|hěn zāng de dòngwù"
      ],
      "e": 1,
      "x": {
       "y": "Người thứ hai nói 它是中国的国宝.",
       "n": [
        "Hội thoại không nhắc tới nước Anh.",
        "Hội thoại nói gấu trúc đáng yêu, không nói bẩn."
       ],
       "g": "可爱 = đáng yêu · 国宝 = quốc bảo · 喜爱 = yêu thích"
      }
     }
    ]
   },
   {
    "id": "n48-5",
    "d": "hoi",
    "lines": [
     "A|小文， 你 认得 这 个 动物 吗？|Xiǎo Wén, nǐ rènde zhè ge dòngwù ma?|Tiểu Văn, cậu có nhận ra con vật này không?",
     "B|不 认得， 它 的 嘴 很 奇怪。|bú rènde, tā de zuǐ hěn qíguài.|Không nhận ra, miệng nó rất lạ.",
     "A|我 也 不 认得， 我们 问 一下儿 动物园 的 人 吧。|wǒ yě bú rènde, wǒmen wèn yíxiàr dòngwùyuán de rén ba.|Mình cũng không nhận ra, mình hỏi người của vườn thú đi.",
     "B|好， 我 去 问。|hǎo, wǒ qù wèn.|Được, mình đi hỏi."
    ],
    "qs": [
     {
      "id": "n48-5-c1",
      "q": "他们 认得 这 个 动物 吗？|tāmen rènde zhè ge dòngwù ma?|Họ có nhận ra con vật này không?",
      "o": [
       "都 不 认得|dōu bú rènde",
       "都 认得|dōu rènde",
       "一 个 人 认得|yí ge rén rènde"
      ],
      "e": 2,
      "x": {
       "y": "Tiểu Văn nói 不认得, người kia cũng nói 我也不认得.",
       "n": [
        "Cả hai đều không nhận ra.",
        "Không ai trong hai người nhận ra."
       ],
       "g": "认得 = nhận ra · 嘴 = miệng · 奇怪 = kỳ lạ"
      }
     }
    ]
   },
   {
    "id": "n48-6",
    "d": "hoi",
    "lines": [
     "A|大明， 周末 你 做 什么？|Dàmíng, zhōumò nǐ zuò shénme?|Đại Minh, cuối tuần cậu làm gì?",
     "B|在 家 照顾 奶奶， 奶奶 的 脚 疼。|zài jiā zhàogù nǎinai, nǎinai de jiǎo téng.|Ở nhà chăm sóc bà, chân bà bị đau.",
     "A|奶奶 全 好 了 吗？|nǎinai quán hǎo le ma?|Bà khỏi hẳn chưa?",
     "B|差不多 好 了， 谢谢 你 关心。|chàbuduō hǎo le, xièxie nǐ guānxīn.|Gần khỏi rồi, cảm ơn cậu quan tâm."
    ],
    "qs": [
     {
      "id": "n48-6-c1",
      "q": "大明 周末 做 什么？|Dàmíng zhōumò zuò shénme?|Cuối tuần Đại Minh làm gì?",
      "o": [
       "照顾 奶奶|zhàogù nǎinai",
       "去 动物园|qù dòngwùyuán",
       "去 体育馆|qù tǐyùguǎn"
      ],
      "e": 1,
      "x": {
       "y": "Đại Minh nói 在家照顾奶奶.",
       "n": [
        "Hội thoại không nhắc tới vườn thú.",
        "Hội thoại không nhắc tới nhà thi đấu."
       ],
       "g": "照顾 = chăm sóc · 脚 = bàn chân · 全 = hoàn toàn"
      }
     }
    ]
   },
   {
    "id": "n48-7",
    "d": "hoi",
    "lines": [
     "A|小文， 你 吃 饱 了 吗？|Xiǎo Wén, nǐ chī bǎo le ma?|Tiểu Văn, cậu ăn no chưa?",
     "B|吃 饱 了， 菜 太 多 了。|chī bǎo le, cài tài duō le.|No rồi, nhiều món quá.",
     "A|再 吃 一点儿 吧。|zài chī yìdiǎnr ba.|Ăn thêm chút nữa đi.",
     "B|真 的 不 能 再 吃 了， 我 已经 吃 了 三 碗 米饭。|zhēn de bù néng zài chī le, wǒ yǐjīng chī le sān wǎn mǐfàn.|Thật sự không ăn nổi nữa, mình đã ăn ba bát cơm rồi."
    ],
    "qs": [
     {
      "id": "n48-7-c1",
      "q": "小文 吃 了 几 碗 米饭？|Xiǎo Wén chī le jǐ wǎn mǐfàn?|Tiểu Văn ăn mấy bát cơm?",
      "o": [
       "三 碗|sān wǎn",
       "两 碗|liǎng wǎn",
       "一 碗|yì wǎn"
      ],
      "e": 3,
      "x": {
       "y": "Tiểu Văn nói 我已经吃了三碗米饭.",
       "n": [
        "Hội thoại không nhắc tới hai bát.",
        "Hội thoại không nhắc tới một bát."
       ],
       "g": "饱 = no · 碗 = bát"
      }
     }
    ]
   },
   {
    "id": "n48-8",
    "d": "cau",
    "lines": [
     "|关于 大熊猫 的 书， 我 已经 看 了 很 多。 大熊猫 的 脸 是 白色 的， 眼睛 和 耳朵 是 黑色 的。|guānyú dàxióngmāo de shū, wǒ yǐjīng kàn le hěn duō. dàxióngmāo de liǎn shì báisè de, yǎnjing hé ěrduo shì hēisè de.|Sách về gấu trúc tôi đã đọc rất nhiều. Mặt gấu trúc màu trắng, mắt và tai màu đen."
    ],
    "qs": [
     {
      "id": "n48-8-c1",
      "q": "大熊猫 的 耳朵 是 什么 颜色 的？|dàxióngmāo de ěrduo shì shénme yánsè de?|Tai gấu trúc màu gì?",
      "o": [
       "黑色|hēisè",
       "白色|báisè",
       "黄色|huángsè"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 眼睛和耳朵是黑色的.",
       "n": [
        "白色 là màu mặt gấu trúc.",
        "Đoạn nói không nhắc tới màu vàng."
       ],
       "g": "关于 = về · 脸 = mặt · 耳朵 = tai"
      }
     }
    ]
   },
   {
    "id": "n48-9",
    "d": "cau",
    "lines": [
     "|我 弟弟 很 喜爱 动物， 每 个 周末 都 要 大人 带 他 去 动物园。|wǒ dìdi hěn xǐ'ài dòngwù, měi ge zhōumò dōu yào dàren dài tā qù dòngwùyuán.|Em trai tôi rất yêu thích động vật, cuối tuần nào cũng đòi người lớn đưa đi vườn thú."
    ],
    "qs": [
     {
      "id": "n48-9-c1",
      "q": "弟弟 每 个 周末 去 哪儿？|dìdi měi ge zhōumò qù nǎr?|Cuối tuần nào em trai cũng đi đâu?",
      "o": [
       "动物园|dòngwùyuán",
       "公园|gōngyuán",
       "学校|xuéxiào"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 每个周末都要大人带他去动物园.",
       "n": [
        "Đoạn nói không nhắc tới công viên.",
        "Đoạn nói không nhắc tới trường học."
       ],
       "g": "喜爱 = yêu thích · 大人 = người lớn · 动物园 = vườn thú"
      }
     }
    ]
   },
   {
    "id": "n48-10",
    "d": "cau",
    "lines": [
     "|很 多 人 以为 大熊猫 很 安静， 其实 大熊猫 也 很 喜欢 玩儿。|hěn duō rén yǐwéi dàxióngmāo hěn ānjìng, qíshí dàxióngmāo yě hěn xǐhuan wánr.|Nhiều người tưởng gấu trúc rất trầm lặng, thực ra gấu trúc cũng rất thích chơi."
    ],
    "qs": [
     {
      "id": "n48-10-c1",
      "q": "其实 大熊猫 怎么样？|qíshí dàxióngmāo zěnmeyàng?|Thực ra gấu trúc thế nào?",
      "o": [
       "很 喜欢 玩儿|hěn xǐhuan wánr",
       "很 安静|hěn ānjìng",
       "不 喜欢 人|bù xǐhuan rén"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 其实大熊猫也很喜欢玩儿.",
       "n": [
        "很安静 là điều nhiều người tưởng (以为), không phải sự thật.",
        "Đoạn nói không nhắc tới chuyện không thích người."
       ],
       "g": "以为 = tưởng (mà sai) · 其实 = thực ra"
      }
     }
    ]
   }
  ]
 },
 "49": {
  "texts": [
   {
    "id": "n49-1",
    "d": "hoi",
    "lines": [
     "A|小文， 你 认为 汉语 难 吗？|Xiǎo Wén, nǐ rènwéi Hànyǔ nán ma?|Tiểu Văn, cậu cho rằng tiếng Trung có khó không?",
     "B|我 认为 说 很 容易， 写 字 比较 难。|wǒ rènwéi shuō hěn róngyì, xiě zì bǐjiào nán.|Mình cho rằng nói thì dễ, viết chữ khá khó."
    ],
    "qs": [
     {
      "id": "n49-1-c1",
      "q": "小文 认为 什么 比较 难？|Xiǎo Wén rènwéi shénme bǐjiào nán?|Tiểu Văn cho rằng cái gì khá khó?",
      "o": [
       "写 字|xiě zì",
       "说 汉语|shuō Hànyǔ",
       "听 汉语|tīng Hànyǔ"
      ],
      "e": 1,
      "x": {
       "y": "Tiểu Văn nói 写字比较难.",
       "n": [
        "Tiểu Văn nói 说很容易.",
        "Hội thoại không nhắc tới nghe."
       ],
       "g": "认为 = cho rằng · 容易 = dễ"
      }
     }
    ]
   },
   {
    "id": "n49-2",
    "d": "hoi",
    "lines": [
     "A|大明， 你 的 手机 为什么 关机 了？|Dàmíng, nǐ de shǒujī wèishénme guānjī le?|Đại Minh, sao điện thoại cậu tắt máy thế?",
     "B|我 在 图书馆 学习， 怕 有 人 打 电话。|wǒ zài túshūguǎn xuéxí, pà yǒu rén dǎ diànhuà.|Mình học ở thư viện, sợ có người gọi điện."
    ],
    "qs": [
     {
      "id": "n49-2-c1",
      "q": "大明 为什么 关机？|Dàmíng wèishénme guānjī?|Vì sao Đại Minh tắt máy?",
      "o": [
       "在 图书馆 学习|zài túshūguǎn xuéxí",
       "手机 坏 了|shǒujī huài le",
       "在 开 会|zài kāi huì"
      ],
      "e": 1,
      "x": {
       "y": "Đại Minh nói 我在图书馆学习.",
       "n": [
        "Hội thoại không nói điện thoại hỏng.",
        "Hội thoại không nhắc tới họp."
       ],
       "g": "关机 = tắt máy · 怕 = sợ"
      }
     }
    ]
   },
   {
    "id": "n49-3",
    "d": "hoi",
    "lines": [
     "A|请 问， 电梯 在 哪儿？|qǐng wèn, diàntī zài nǎr?|Xin hỏi, thang máy ở đâu?",
     "B|电梯 坏 了， 只有 走 楼梯 了。|diàntī huài le, zhǐyǒu zǒu lóutī le.|Thang máy hỏng rồi, chỉ có thể đi cầu thang bộ."
    ],
    "qs": [
     {
      "id": "n49-3-c1",
      "q": "电梯 怎么 了？|diàntī zěnme le?|Thang máy làm sao?",
      "o": [
       "坏 了|huài le",
       "人 太 多|rén tài duō",
       "在 前面|zài qiánmiàn"
      ],
      "e": 1,
      "x": {
       "y": "Người thứ hai nói 电梯坏了.",
       "n": [
        "Hội thoại không nói đông người.",
        "Hội thoại không nói thang máy ở phía trước."
       ],
       "g": "只有 + động từ + 了 = chỉ còn cách… · 楼梯 = cầu thang"
      }
     }
    ]
   },
   {
    "id": "n49-4",
    "d": "hoi",
    "lines": [
     "A|大明， 你 同意 我 去 留学 吗？|Dàmíng, nǐ tóngyì wǒ qù liúxué ma?|Đại Minh, cậu có đồng ý cho mình đi du học không?",
     "B|当然 同意， 这 是 很 好 的 机会。|dāngrán tóngyì, zhè shì hěn hǎo de jīhuì.|Đương nhiên đồng ý, đây là cơ hội rất tốt."
    ],
    "qs": [
     {
      "id": "n49-4-c1",
      "q": "大明 同意 吗？|Dàmíng tóngyì ma?|Đại Minh có đồng ý không?",
      "o": [
       "同意|tóngyì",
       "不 同意|bù tóngyì",
       "还 没 想 好|hái méi xiǎng hǎo"
      ],
      "e": 1,
      "x": {
       "y": "Đại Minh nói 当然同意.",
       "n": [
        "Ngược nghĩa với 同意.",
        "Đại Minh trả lời rõ là đồng ý."
       ],
       "g": "同意 = đồng ý · 留学 = du học · 当然 = đương nhiên"
      }
     }
    ]
   },
   {
    "id": "n49-5",
    "d": "hoi",
    "lines": [
     "A|小文， 这 个 难题 你 会 做 吗？|Xiǎo Wén, zhè ge nántí nǐ huì zuò ma?|Tiểu Văn, bài khó này cậu có làm được không?",
     "B|会， 我 查 了 一下儿 书。|huì, wǒ chá le yíxiàr shū.|Được, mình đã tra sách một chút.",
     "A|你 真 聪明！|nǐ zhēn cōngming!|Cậu thông minh thật!",
     "B|不 是 聪明， 只是 很 努力。|bú shì cōngming, zhǐshì hěn nǔlì.|Không phải thông minh, chỉ là rất chăm chỉ."
    ],
    "qs": [
     {
      "id": "n49-5-c1",
      "q": "小文 做 难题 以前 做 了 什么？|Xiǎo Wén zuò nántí yǐqián zuò le shénme?|Trước khi làm bài khó, Tiểu Văn đã làm gì?",
      "o": [
       "查 了 书|chá le shū",
       "问 了 老师|wèn le lǎoshī",
       "看 了 视频|kàn le shìpín"
      ],
      "e": 1,
      "x": {
       "y": "Tiểu Văn nói 我查了一下儿书.",
       "n": [
        "Hội thoại không nhắc tới hỏi thầy cô.",
        "Hội thoại không nhắc tới video."
       ],
       "g": "难题 = vấn đề khó · 查 = tra · 聪明 = thông minh"
      }
     }
    ]
   },
   {
    "id": "n49-6",
    "d": "hoi",
    "lines": [
     "A|我们 向 哪 个 方向 走？|wǒmen xiàng nǎ ge fāngxiàng zǒu?|Chúng ta đi về hướng nào?",
     "B|向 东方。|xiàng dōngfāng.|Về hướng đông.",
     "A|你 怎么 知道？|nǐ zěnme zhīdào?|Sao cậu biết?",
     "B|早上 太阳 在 东方， 我们 向 太阳 走 就 对 了。|zǎoshang tàiyáng zài dōngfāng, wǒmen xiàng tàiyáng zǒu jiù duì le.|Buổi sáng mặt trời ở hướng đông, mình đi về phía mặt trời là đúng."
    ],
    "qs": [
     {
      "id": "n49-6-c1",
      "q": "他们 向 哪 个 方向 走？|tāmen xiàng nǎ ge fāngxiàng zǒu?|Họ đi về hướng nào?",
      "o": [
       "东方|dōngfāng",
       "西方|xīfāng",
       "北方|běifāng"
      ],
      "e": 1,
      "x": {
       "y": "Người thứ hai nói 向东方.",
       "n": [
        "Hội thoại không nhắc tới hướng tây.",
        "Hội thoại không nhắc tới hướng bắc."
       ],
       "g": "向 = về phía · 方向 = phương hướng · 东方 = phía đông"
      }
     }
    ]
   },
   {
    "id": "n49-7",
    "d": "hoi",
    "lines": [
     "A|大明， 你 的 屋子 里 怎么 到处 都 是 书？|Dàmíng, nǐ de wūzi li zěnme dàochù dōu shì shū?|Đại Minh, sao trong phòng cậu chỗ nào cũng là sách thế?",
     "B|我 在 找 一 本 有关 历史 的 书。|wǒ zài zhǎo yì běn yǒuguān lìshǐ de shū.|Mình đang tìm một cuốn sách liên quan đến lịch sử.",
     "A|找到 了 吗？|zhǎodào le ma?|Tìm thấy chưa?",
     "B|还 没有， 我 要 继续 找。|hái méiyǒu, wǒ yào jìxù zhǎo.|Chưa, mình phải tìm tiếp."
    ],
    "qs": [
     {
      "id": "n49-7-c1",
      "q": "大明 在 找 什么？|Dàmíng zài zhǎo shénme?|Đại Minh đang tìm gì?",
      "o": [
       "有关 历史 的 书|yǒuguān lìshǐ de shū",
       "数学 书|shùxué shū",
       "词典|cídiǎn"
      ],
      "e": 1,
      "x": {
       "y": "Đại Minh nói 我在找一本有关历史的书.",
       "n": [
        "Hội thoại không nhắc tới sách toán.",
        "Hội thoại không nhắc tới từ điển."
       ],
       "g": "屋子 = căn phòng · 到处 = khắp nơi · 有关 = liên quan · 继续 = tiếp tục"
      }
     }
    ]
   },
   {
    "id": "n49-8",
    "d": "cau",
    "lines": [
     "|学 汉语 没有 容易 的 方法， 只有 每 天 继续 学习， 才 能 真正 提高 水平。|xué Hànyǔ méiyǒu róngyì de fāngfǎ, zhǐyǒu měi tiān jìxù xuéxí, cái néng zhēnzhèng tígāo shuǐpíng.|Học tiếng Trung không có cách nào dễ, chỉ có ngày nào cũng tiếp tục học mới thật sự nâng cao được trình độ."
    ],
    "qs": [
     {
      "id": "n49-8-c1",
      "q": "怎么 才 能 提高 汉语 水平？|zěnme cái néng tígāo Hànyǔ shuǐpíng?|Làm thế nào mới nâng cao được trình độ tiếng Trung?",
      "o": [
       "每 天 继续 学习|měi tiān jìxù xuéxí",
       "找 容易 的 方法|zhǎo róngyì de fāngfǎ",
       "多 玩儿 游戏|duō wánr yóuxì"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 只有每天继续学习，才能真正提高水平.",
       "n": [
        "Đoạn nói 没有容易的方法.",
        "Đoạn nói không nhắc tới trò chơi."
       ],
       "g": "只有…才… = chỉ có… mới… · 继续 = tiếp tục · 真正 = thật sự"
      }
     }
    ]
   },
   {
    "id": "n49-9",
    "d": "cau",
    "lines": [
     "|我 弟弟 很 聪明， 可 不 太 努力， 所以 成绩 一般。|wǒ dìdi hěn cōngming, kě bú tài nǔlì, suǒyǐ chéngjì yìbān.|Em trai tôi rất thông minh, nhưng không chăm lắm, nên thành tích bình thường."
    ],
    "qs": [
     {
      "id": "n49-9-c1",
      "q": "弟弟 的 成绩 怎么样？|dìdi de chéngjì zěnmeyàng?|Thành tích của em trai thế nào?",
      "o": [
       "一般|yìbān",
       "很 好|hěn hǎo",
       "特别 好|tèbié hǎo"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 所以成绩一般.",
       "n": [
        "Em trai thông minh nhưng không chăm, nên thành tích không tốt.",
        "Đoạn nói không nhắc tới đặc biệt tốt."
       ],
       "g": "聪明 = thông minh · 可 = nhưng (khẩu ngữ) · 一般 = bình thường"
      }
     }
    ]
   },
   {
    "id": "n49-10",
    "d": "cau",
    "lines": [
     "|我 小时候 害怕 一 个 人 在 屋子 里， 现在 长 大 了， 就 不 害怕 了。|wǒ xiǎoshíhou hàipà yí ge rén zài wūzi li, xiànzài zhǎng dà le, jiù bú hàipà le.|Hồi nhỏ tôi sợ ở một mình trong phòng, bây giờ lớn rồi thì không sợ nữa."
    ],
    "qs": [
     {
      "id": "n49-10-c1",
      "q": "说话 人 小时候 害怕 什么？|shuōhuà rén xiǎoshíhou hàipà shénme?|Hồi nhỏ người nói sợ gì?",
      "o": [
       "一 个 人 在 屋子 里|yí ge rén zài wūzi li",
       "走 楼梯|zǒu lóutī",
       "动物|dòngwù"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 小时候害怕一个人在屋子里.",
       "n": [
        "Đoạn nói không nhắc tới cầu thang.",
        "Đoạn nói không nhắc tới động vật."
       ],
       "g": "害怕 = sợ · 屋子 = căn phòng · 长大 = lớn lên"
      }
     }
    ]
   }
  ]
 },
 "50": {
  "texts": [
   {
    "id": "n50-1",
    "d": "hoi",
    "lines": [
     "A|小文， 春节 你 回 家 过节 吗？|Xiǎo Wén, Chūnjié nǐ huí jiā guòjié ma?|Tiểu Văn, Tết cậu có về nhà ăn Tết không?",
     "B|回， 我 后天 就 出发。|huí, wǒ hòutiān jiù chūfā.|Có, ngày kia mình xuất phát."
    ],
    "qs": [
     {
      "id": "n50-1-c1",
      "q": "小文 什么 时候 出发？|Xiǎo Wén shénme shíhou chūfā?|Khi nào Tiểu Văn xuất phát?",
      "o": [
       "后天|hòutiān",
       "明天|míngtiān",
       "春节 那 天|Chūnjié nà tiān"
      ],
      "e": 1,
      "x": {
       "y": "Tiểu Văn nói 我后天就出发.",
       "n": [
        "Hội thoại không nhắc tới ngày mai.",
        "Tiểu Văn về trước Tết, không phải đúng ngày Tết."
       ],
       "g": "过节 = ăn Tết, đón lễ · 出发 = xuất phát · 后天 = ngày kia"
      }
     }
    ]
   },
   {
    "id": "n50-2",
    "d": "hoi",
    "lines": [
     "A|阿姨， 饺子 怎样 包？|āyí, jiǎozi zěnyàng bāo?|Cô ơi, sủi cảo gói thế nào ạ?",
     "B|很 简单， 只要 看 我 做 一 次， 你 就 会 了。|hěn jiǎndān, zhǐyào kàn wǒ zuò yí cì, nǐ jiù huì le.|Đơn giản lắm, chỉ cần xem cô làm một lần là cháu biết."
    ],
    "qs": [
     {
      "id": "n50-2-c1",
      "q": "学 包 饺子 难 吗？|xué bāo jiǎozi nán ma?|Học gói sủi cảo có khó không?",
      "o": [
       "不 难|bù nán",
       "很 难|hěn nán",
       "要 学 很 久|yào xué hěn jiǔ"
      ],
      "e": 1,
      "x": {
       "y": "Người thứ hai nói 很简单，只要看我做一次，你就会了.",
       "n": [
        "Ngược nghĩa với 简单.",
        "Chỉ cần xem một lần, không phải học lâu."
       ],
       "g": "阿姨 = cô, dì · 怎样 = thế nào · 只要…就… = chỉ cần… là…"
      }
     }
    ]
   },
   {
    "id": "n50-3",
    "d": "hoi",
    "lines": [
     "A|大明， 你 什么 时候 毕业？|Dàmíng, nǐ shénme shíhou bìyè?|Đại Minh, khi nào cậu tốt nghiệp?",
     "B|完成 这 个 学期 的 学习 以后， 我 就 毕业 了。|wánchéng zhè ge xuéqī de xuéxí yǐhòu, wǒ jiù bìyè le.|Học xong học kỳ này là mình tốt nghiệp."
    ],
    "qs": [
     {
      "id": "n50-3-c1",
      "q": "大明 什么 时候 毕业？|Dàmíng shénme shíhou bìyè?|Khi nào Đại Minh tốt nghiệp?",
      "o": [
       "这 个 学期 以后|zhè ge xuéqī yǐhòu",
       "明年|míngnián",
       "后年|hòunián"
      ],
      "e": 1,
      "x": {
       "y": "Đại Minh nói 完成这个学期的学习以后，我就毕业了.",
       "n": [
        "Hội thoại không nhắc tới năm sau.",
        "Hội thoại không nhắc tới năm sau nữa."
       ],
       "g": "毕业 = tốt nghiệp · 学期 = học kỳ · 完成 = hoàn thành"
      }
     }
    ]
   },
   {
    "id": "n50-4",
    "d": "hoi",
    "lines": [
     "A|叔叔， 刚才 发生 了 什么 事？|shūshu, gāngcái fāshēng le shénme shì?|Chú ơi, vừa nãy xảy ra chuyện gì vậy?",
     "B|有 人 的 箱子 丢 了， 但是 刚刚 找到 了。|yǒu rén de xiāngzi diū le, dànshì gānggāng zhǎodào le.|Có người bị mất va li, nhưng vừa mới tìm thấy rồi."
    ],
    "qs": [
     {
      "id": "n50-4-c1",
      "q": "箱子 现在 怎么样？|xiāngzi xiànzài zěnmeyàng?|Cái va li bây giờ thế nào?",
      "o": [
       "找到 了|zhǎodào le",
       "还 没 找到|hái méi zhǎodào",
       "被 人 拿 走 了|bèi rén ná zǒu le"
      ],
      "e": 1,
      "x": {
       "y": "Người thứ hai nói 但是刚刚找到了.",
       "n": [
        "Va li đã tìm thấy.",
        "Hội thoại không nói bị người lấy."
       ],
       "g": "叔叔 = chú · 发生 = xảy ra · 刚刚 = vừa mới"
      }
     }
    ]
   },
   {
    "id": "n50-5",
    "d": "hoi",
    "lines": [
     "A|大明， 你 今年 的 目标 是 什么？|Dàmíng, nǐ jīnnián de mùbiāo shì shénme?|Đại Minh, mục tiêu năm nay của cậu là gì?",
     "B|我 想 坚持 每 天 跑步 一 个 小时。|wǒ xiǎng jiānchí měi tiān pǎobù yí ge xiǎoshí.|Mình muốn kiên trì mỗi ngày chạy bộ một tiếng.",
     "A|能 坚持 吗？|néng jiānchí ma?|Kiên trì được không?",
     "B|只要 天气 好， 我 总 会 去 的。|zhǐyào tiānqì hǎo, wǒ zǒng huì qù de.|Chỉ cần trời đẹp, mình lúc nào cũng sẽ đi."
    ],
    "qs": [
     {
      "id": "n50-5-c1",
      "q": "大明 的 目标 是 什么？|Dàmíng de mùbiāo shì shénme?|Mục tiêu của Đại Minh là gì?",
      "o": [
       "每 天 跑步 一 个 小时|měi tiān pǎobù yí ge xiǎoshí",
       "每 天 游泳|měi tiān yóuyǒng",
       "每 天 早 睡|měi tiān zǎo shuì"
      ],
      "e": 1,
      "x": {
       "y": "Đại Minh nói 坚持每天跑步一个小时.",
       "n": [
        "Hội thoại không nhắc tới bơi.",
        "Hội thoại không nhắc tới ngủ sớm."
       ],
       "g": "目标 = mục tiêu · 坚持 = kiên trì · 总 = luôn"
      }
     }
    ]
   },
   {
    "id": "n50-6",
    "d": "hoi",
    "lines": [
     "A|小文， 你 是 哪 天 出生 的？|Xiǎo Wén, nǐ shì nǎ tiān chūshēng de?|Tiểu Văn, cậu sinh ngày nào?",
     "B|我 是 春节 那 天 出生 的。|wǒ shì Chūnjié nà tiān chūshēng de.|Mình sinh vào ngày Tết.",
     "A|真 的？ 那 你 的 生日 是 节日！|zhēn de? nà nǐ de shēngrì shì jiérì!|Thật à? Vậy sinh nhật cậu là ngày lễ!",
     "B|对， 每 年 过 生日 都 很 开心。|duì, měi nián guò shēngrì dōu hěn kāixīn.|Đúng, năm nào sinh nhật cũng rất vui."
    ],
    "qs": [
     {
      "id": "n50-6-c1",
      "q": "小文 是 哪 天 出生 的？|Xiǎo Wén shì nǎ tiān chūshēng de?|Tiểu Văn sinh ngày nào?",
      "o": [
       "春节 那 天|Chūnjié nà tiān",
       "周末|zhōumò",
       "晚会 那 天|wǎnhuì nà tiān"
      ],
      "e": 1,
      "x": {
       "y": "Tiểu Văn nói 我是春节那天出生的.",
       "n": [
        "Hội thoại không nhắc tới cuối tuần.",
        "Hội thoại không nhắc tới dạ hội."
       ],
       "g": "出生 = ra đời · 节日 = ngày lễ · 春节 = Tết"
      }
     }
    ]
   },
   {
    "id": "n50-7",
    "d": "hoi",
    "lines": [
     "A|联欢 会 几 点 开始？|liánhuān huì jǐ diǎn kāishǐ?|Buổi liên hoan mấy giờ bắt đầu?",
     "B|大概 七 点。|dàgài qī diǎn.|Khoảng bảy giờ.",
     "A|要 带 什么 吗？|yào dài shénme ma?|Có cần mang gì không?",
     "B|带 矿泉水 就 可以 了。|dài kuàngquánshuǐ jiù kěyǐ le.|Mang nước khoáng là được."
    ],
    "qs": [
     {
      "id": "n50-7-c1",
      "q": "要 带 什么？|yào dài shénme?|Phải mang gì?",
      "o": [
       "矿泉水|kuàngquánshuǐ",
       "礼物|lǐwù",
       "水果|shuǐguǒ"
      ],
      "e": 3,
      "x": {
       "y": "Người thứ hai nói 带矿泉水就可以了.",
       "n": [
        "Hội thoại không nhắc tới quà.",
        "Hội thoại không nhắc tới hoa quả."
       ],
       "g": "联欢 = liên hoan · 大概 = khoảng · 矿泉水 = nước khoáng"
      }
     }
    ]
   },
   {
    "id": "n50-8",
    "d": "cau",
    "lines": [
     "|来 中国 不久， 我 就 懂得 了 春节 是 中国 最 重要 的 节日。|lái Zhōngguó bùjiǔ, wǒ jiù dǒngde le Chūnjié shì Zhōngguó zuì zhòngyào de jiérì.|Đến Trung Quốc không lâu, tôi đã hiểu Tết là ngày lễ quan trọng nhất của Trung Quốc."
    ],
    "qs": [
     {
      "id": "n50-8-c1",
      "q": "中国 最 重要 的 节日 是 什么？|Zhōngguó zuì zhòngyào de jiérì shì shénme?|Ngày lễ quan trọng nhất của Trung Quốc là gì?",
      "o": [
       "春节|Chūnjié",
       "周末|zhōumò",
       "生日|shēngrì"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 春节是中国最重要的节日.",
       "n": [
        "周末 là cuối tuần, không phải ngày lễ.",
        "Đoạn nói không nhắc tới sinh nhật."
       ],
       "g": "不久 = không lâu · 懂得 = hiểu · 节日 = ngày lễ"
      }
     }
    ]
   },
   {
    "id": "n50-9",
    "d": "cau",
    "lines": [
     "|这 几 年 我们 城市 发展 得 很 快， 刚 毕业 的 年轻 人 都 想 来 这儿 工作。|zhè jǐ nián wǒmen chéngshì fāzhǎn de hěn kuài, gāng bìyè de niánqīng rén dōu xiǎng lái zhèr gōngzuò.|Mấy năm nay thành phố chúng tôi phát triển rất nhanh, thanh niên mới tốt nghiệp đều muốn đến đây làm việc."
    ],
    "qs": [
     {
      "id": "n50-9-c1",
      "q": "什么 人 想 来 这儿 工作？|shénme rén xiǎng lái zhèr gōngzuò?|Những ai muốn đến đây làm việc?",
      "o": [
       "刚 毕业 的 年轻 人|gāng bìyè de niánqīng rén",
       "外地 的 游客|wàidì de yóukè",
       "留学生|liúxuéshēng"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 刚毕业的年轻人都想来这儿工作.",
       "n": [
        "Đoạn nói không nhắc tới du khách.",
        "Đoạn nói không nhắc tới lưu học sinh."
       ],
       "g": "发展 = phát triển · 刚 = vừa mới · 毕业 = tốt nghiệp"
      }
     }
    ]
   },
   {
    "id": "n50-10",
    "d": "cau",
    "lines": [
     "|这 个 学期 我 完成 了 三 个 目标： 每 天 跑步， 每 天 看 书， 还 学 会 了 包 饺子。|zhè ge xuéqī wǒ wánchéng le sān ge mùbiāo: měi tiān pǎobù, měi tiān kàn shū, hái xué huì le bāo jiǎozi.|Học kỳ này tôi hoàn thành ba mục tiêu: ngày nào cũng chạy bộ, ngày nào cũng đọc sách, còn học được cách gói sủi cảo."
    ],
    "qs": [
     {
      "id": "n50-10-c1",
      "q": "说话 人 完成 了 几 个 目标？|shuōhuà rén wánchéng le jǐ ge mùbiāo?|Người nói hoàn thành mấy mục tiêu?",
      "o": [
       "三 个|sān ge",
       "两 个|liǎng ge",
       "四 个|sì ge"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 我完成了三个目标.",
       "n": [
        "Đoạn nói ba, không phải hai.",
        "Đoạn nói ba, không phải bốn."
       ],
       "g": "学期 = học kỳ · 完成 = hoàn thành · 目标 = mục tiêu"
      }
     }
    ]
   }
  ]
 }
};
