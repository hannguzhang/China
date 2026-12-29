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
 },
 "51": {
  "texts": [
   {
    "id": "n51-1",
    "d": "hoi",
    "lines": [
     "A|小文， 你 的 奖学金 申请 了 吗？|Xiǎo Wén, nǐ de jiǎngxuéjīn shēnqǐng le ma?|Tiểu Văn, cậu xin học bổng chưa?",
     "B|还 没有， 要 先 请 院长 写 一 封 信。|hái méiyǒu, yào xiān qǐng yuànzhǎng xiě yì fēng xìn.|Chưa, phải nhờ trưởng khoa viết một lá thư trước đã."
    ],
    "qs": [
     {
      "id": "n51-1-c1",
      "q": "小文 要 先 做 什么？|Xiǎo Wén yào xiān zuò shénme?|Tiểu Văn phải làm gì trước?",
      "o": [
       "请 院长 写 信|qǐng yuànzhǎng xiě xìn",
       "准备 学费|zhǔnbèi xuéfèi",
       "参加 考试|cānjiā kǎoshì",
       "去 食堂 吃饭|qù shítáng chīfàn"
      ],
      "e": 1,
      "x": {
       "y": "Tiểu Văn nói 要先请院长写一封信.",
       "n": [
        "Hội thoại không nhắc đến học phí.",
        "Không ai nói đến thi.",
        "Không nhắc đến nhà ăn."
       ],
       "g": "奖学金 = học bổng · 申请 = xin · 院长 = viện trưởng"
      }
     }
    ]
   },
   {
    "id": "n51-2",
    "d": "hoi",
    "lines": [
     "A|你 是 研究生 吗？ 看 起来 很 年轻。|nǐ shì yánjiūshēng ma? kàn qǐlai hěn niánqīng.|Bạn là học viên cao học à? Trông trẻ quá.",
     "B|不 是， 我 还 在 读 本科， 明年 才 毕业。|bú shì, wǒ hái zài dú běnkē, míngnián cái bìyè.|Không, mình vẫn đang học đại học, sang năm mới tốt nghiệp."
    ],
    "qs": [
     {
      "id": "n51-2-c1",
      "q": "关于 说话 人， 可以 知道 什么？|guānyú shuōhuà rén, kěyǐ zhīdào shénme?|Có thể biết gì về người trả lời?",
      "o": [
       "还 没 毕业|hái méi bìyè",
       "是 研究生|shì yánjiūshēng",
       "是 教师|shì jiàoshī",
       "今年 入学|jīnnián rùxué"
      ],
      "e": 1,
      "x": {
       "y": "Người ấy nói 明年才毕业, tức là bây giờ chưa tốt nghiệp.",
       "n": [
        "Người ấy trả lời 不是.",
        "Hội thoại không nói về nghề giáo viên.",
        "Người ấy nói sang năm tốt nghiệp, không phải năm nay mới vào học."
       ],
       "g": "研究生 = học viên cao học · 本科 = đại học"
      }
     }
    ]
   },
   {
    "id": "n51-3",
    "d": "hoi",
    "lines": [
     "A|大明， 下午 的 课 在 哪个 教室？|Dàmíng, xiàwǔ de kè zài nǎge jiàoshì?|Đại Minh, tiết học buổi chiều ở phòng nào?",
     "B|教授 说 天气 好， 今天 在 操场 上课。|jiàoshòu shuō tiānqì hǎo, jīntiān zài cāochǎng shàngkè.|Giáo sư bảo trời đẹp, hôm nay học ngoài sân trường.",
     "A|真的 吗？ 这样 的 课堂 太 有意思 了！|zhēnde ma? zhèyàng de kètáng tài yǒuyìsi le!|Thật à? Lớp học kiểu này thú vị quá!",
     "B|别 忘 了 带 笔， 还 要 写 作业 呢。|bié wàngle dài bǐ, hái yào xiě zuòyè ne.|Đừng quên mang bút, còn phải làm bài tập đấy."
    ],
    "qs": [
     {
      "id": "n51-3-c1",
      "q": "他们 下午 在 哪儿 上课？|tāmen xiàwǔ zài nǎr shàngkè?|Buổi chiều họ học ở đâu?",
      "o": [
       "操场|cāochǎng",
       "教室|jiàoshì",
       "图书馆|túshūguǎn",
       "食堂|shítáng"
      ],
      "e": 1,
      "x": {
       "y": "Đại Minh nói 今天在操场上课.",
       "n": [
        "Hôm nay học ở sân trường, không học trong phòng.",
        "Không nhắc đến thư viện.",
        "Không nhắc đến nhà ăn."
       ],
       "g": "教授 = giáo sư · 操场 = sân trường · 课堂 = lớp học"
      }
     }
    ]
   },
   {
    "id": "n51-4",
    "d": "hoi",
    "lines": [
     "A|你 为什么 选 教育 专业？|nǐ wèishénme xuǎn jiàoyù zhuānyè?|Sao bạn chọn ngành giáo dục?",
     "B|因为 我 妈妈 是 教师， 我 从小 就 想 成为 老师。|yīnwèi wǒ māma shì jiàoshī, wǒ cóngxiǎo jiù xiǎng chéngwéi lǎoshī.|Vì mẹ mình là giáo viên, từ nhỏ mình đã muốn làm thầy cô giáo.",
     "A|你们 的 课程 多 吗？|nǐmen de kèchéng duō ma?|Chương trình học của các bạn có nhiều không?",
     "B|不 少， 每天 功课 要 做 到 晚上 十 点。|bù shǎo, měitiān gōngkè yào zuò dào wǎnshang shí diǎn.|Khá nhiều, ngày nào làm bài cũng đến mười giờ tối."
    ],
    "qs": [
     {
      "id": "n51-4-c1",
      "q": "说话 人 为什么 选 这个 专业？|shuōhuà rén wèishénme xuǎn zhège zhuānyè?|Vì sao người ấy chọn ngành này?",
      "o": [
       "从小 想 成为 老师|cóngxiǎo xiǎng chéngwéi lǎoshī",
       "学费 便宜|xuéfèi piányi",
       "课程 很 少|kèchéng hěn shǎo",
       "爸爸 是 教授|bàba shì jiàoshòu"
      ],
      "e": 1,
      "x": {
       "y": "Người ấy nói 我从小就想成为老师.",
       "n": [
        "Không nói gì đến học phí.",
        "Người ấy nói 不少, tức là khá nhiều.",
        "Người ấy nhắc mẹ, không nhắc bố."
       ],
       "g": "教育 = giáo dục, dạy dỗ · 专业 = chuyên ngành · 教师 = giáo viên · 成为 = trở thành"
      }
     }
    ]
   },
   {
    "id": "n51-5",
    "d": "cau",
    "lines": [
     "|同学 们， 明天 欢迎 大家 来 我们 学院。 上午 可以 去 看 看 教学楼， 中午 在 食堂 吃饭， 下午 院长 会 在 大 教室 介绍 学校 的 专业。|tóngxuémen, míngtiān huānyíng dàjiā lái wǒmen xuéyuàn. shàngwǔ kěyǐ qù kàn kan jiàoxuélóu, zhōngwǔ zài shítáng chīfàn, xiàwǔ yuànzhǎng huì zài dà jiàoshì jièshào xuéxiào de zhuānyè.|Các em, ngày mai mời mọi người đến trường chúng tôi. Buổi sáng có thể đi xem khu giảng đường, trưa ăn ở nhà ăn, buổi chiều trưởng khoa sẽ giới thiệu các ngành của trường ở phòng học lớn."
    ],
    "qs": [
     {
      "id": "n51-5-c1",
      "q": "院长 下午 要 做 什么？|yuànzhǎng xiàwǔ yào zuò shénme?|Buổi chiều trưởng khoa làm gì?",
      "o": [
       "介绍 专业|jièshào zhuānyè",
       "去 食堂 吃饭|qù shítáng chīfàn",
       "给 学生 上课|gěi xuésheng shàngkè",
       "申请 奖学金|shēnqǐng jiǎngxuéjīn"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 下午院长会在大教室介绍学校的专业.",
       "n": [
        "Nhà ăn là nơi ăn trưa.",
        "Đoạn nói giới thiệu ngành học, không phải dạy học.",
        "Đoạn không nhắc đến học bổng."
       ],
       "g": "食堂 = nhà ăn · 院长 = viện trưởng · 专业 = chuyên ngành"
      }
     }
    ]
   },
   {
    "id": "n51-6",
    "d": "cau",
    "lines": [
     "|我 哥哥 去年 大学 毕业 以后 没有 马上 工作， 他 申请 了 北京 一 所 大学 的 硕士。 要是 学 得 好， 三 年 以后 他 还 想 读 博士。|wǒ gēge qùnián dàxué bìyè yǐhòu méiyǒu mǎshàng gōngzuò, tā shēnqǐngle Běijīng yì suǒ dàxué de shuòshì. yàoshi xué de hǎo, sān nián yǐhòu tā hái xiǎng dú bóshì.|Anh trai tôi năm ngoái tốt nghiệp đại học xong chưa đi làm ngay, anh xin học thạc sĩ ở một trường đại học tại Bắc Kinh. Nếu học tốt, ba năm sau anh còn muốn học tiến sĩ."
    ],
    "qs": [
     {
      "id": "n51-6-c1",
      "q": "哥哥 现在 在 做 什么？|gēge xiànzài zài zuò shénme?|Anh trai bây giờ đang làm gì?",
      "o": [
       "读 硕士|dú shuòshì",
       "读 博士|dú bóshì",
       "找 工作|zhǎo gōngzuò",
       "教 小学|jiāo xiǎoxué"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói anh xin học thạc sĩ sau khi tốt nghiệp đại học.",
       "n": [
        "Đó là dự định ba năm sau.",
        "Anh ấy chưa đi làm mà học tiếp.",
        "Đoạn không nói anh làm giáo viên."
       ],
       "g": "申请 = xin · 硕士 = thạc sĩ · 要是 = nếu như · 博士 = tiến sĩ"
      }
     }
    ]
   }
  ]
 },
 "52": {
  "texts": [
   {
    "id": "n52-1",
    "d": "hoi",
    "lines": [
     "A|这个 词语 是 什么 意思？ 你 能 给 我 举例 吗？|zhège cíyǔ shì shénme yìsi? nǐ néng gěi wǒ jǔlì ma?|Từ này nghĩa là gì? Bạn cho mình ví dụ được không?",
     "B|没 问题， 我 给 你 写 三 个 例子。|méi wèntí, wǒ gěi nǐ xiě sān ge lìzi.|Được chứ, mình viết cho bạn ba ví dụ."
    ],
    "qs": [
     {
      "id": "n52-1-c1",
      "q": "说话 人 要 写 什么？|shuōhuà rén yào xiě shénme?|Người trả lời sẽ viết gì?",
      "o": [
       "例子|lìzi",
       "答案|dá'àn",
       "作业|zuòyè",
       "名字|míngzi"
      ],
      "e": 1,
      "x": {
       "y": "Người ấy nói 我给你写三个例子.",
       "n": [
        "Không ai hỏi đáp án bài tập.",
        "Không nhắc đến bài tập.",
        "Không nhắc đến tên."
       ],
       "g": "词语 = từ ngữ · 举例 = lấy ví dụ · 例子 = ví dụ"
      }
     }
    ]
   },
   {
    "id": "n52-2",
    "d": "hoi",
    "lines": [
     "A|你 的 普通话 真 流利， 是 在 学校 学 的 吗？|nǐ de pǔtōnghuà zhēn liúlì, shì zài xuéxiào xué de ma?|Tiếng phổ thông của bạn trôi chảy thật, học ở trường à?",
     "B|不 是， 是 自学 的， 每天 听 新闻。|bú shì, shì zìxué de, měitiān tīng xīnwén.|Không, mình tự học, ngày nào cũng nghe tin tức."
    ],
    "qs": [
     {
      "id": "n52-2-c1",
      "q": "说话 人 是 怎么 学 普通话 的？|shuōhuà rén shì zěnme xué pǔtōnghuà de?|Người ấy học tiếng phổ thông thế nào?",
      "o": [
       "自学|zìxué",
       "跟 老师 学|gēn lǎoshī xué",
       "在 中国 留学|zài Zhōngguó liúxué",
       "看 电影|kàn diànyǐng"
      ],
      "e": 1,
      "x": {
       "y": "Người ấy nói 是自学的，每天听新闻.",
       "n": [
        "Người ấy nói không phải học ở trường.",
        "Hội thoại không nói đến du học.",
        "Người ấy nghe tin tức, không phải xem phim."
       ],
       "g": "普通话 = tiếng phổ thông · 流利 = trôi chảy · 自学 = tự học"
      }
     }
    ]
   },
   {
    "id": "n52-3",
    "d": "hoi",
    "lines": [
     "A|小文， 你 作业 的 第 三 题 写 错 了。|Xiǎo Wén, nǐ zuòyè de dì sān tí xiě cuò le.|Tiểu Văn, câu ba bài tập của cậu sai rồi.",
     "B|是 语法 错误 吗？|shì yǔfǎ cuòwù ma?|Lỗi ngữ pháp à?",
     "A|不 是， 语法 很 正确， 是 有 一 个 字 写 错 了。|bú shì, yǔfǎ hěn zhèngquè, shì yǒu yí ge zì xiě cuò le.|Không, ngữ pháp đúng, có một chữ viết sai.",
     "B|谢谢 你， 我 马上 再 写 一 遍。|xièxie nǐ, wǒ mǎshàng zài xiě yí biàn.|Cảm ơn cậu, mình viết lại ngay."
    ],
    "qs": [
     {
      "id": "n52-3-c1",
      "q": "第 三 题 有 什么 问题？|dì sān tí yǒu shénme wèntí?|Câu ba có vấn đề gì?",
      "o": [
       "有 字 写 错 了|yǒu zì xiě cuò le",
       "语法 不对|yǔfǎ búduì",
       "没 写 答案|méi xiě dá'àn",
       "太 简单 了|tài jiǎndān le"
      ],
      "e": 2,
      "x": {
       "y": "Người kia nói 有一个字写错了.",
       "n": [
        "Người kia nói 语法很正确.",
        "Không ai nói thiếu đáp án.",
        "Không ai nhận xét câu hỏi dễ."
       ],
       "g": "语法 = ngữ pháp · 错误 = sai lầm · 正确 = đúng"
      }
     }
    ]
   },
   {
    "id": "n52-4",
    "d": "hoi",
    "lines": [
     "A|你们 口语 课 怎么 上？|nǐmen kǒuyǔ kè zěnme shang?|Giờ khẩu ngữ của các bạn học thế nào?",
     "B|老师 让 我们 先 预习， 上课 时 用 学 过 的 词语 对话。|lǎoshī ràng wǒmen xiān yùxí, shàngkè shí yòng xuéguo de cíyǔ duìhuà.|Thầy bảo bọn mình xem bài trước, vào lớp dùng từ đã học để đối thoại.",
     "A|听力 呢？|tīnglì ne?|Còn nghe thì sao?",
     "B|听力 在 晚上 自习 的 时候 练。|tīnglì zài wǎnshang zìxí de shíhou liàn.|Nghe thì luyện vào giờ tự học buổi tối."
    ],
    "qs": [
     {
      "id": "n52-4-c1",
      "q": "他们 什么 时候 练 听力？|tāmen shénme shíhou liàn tīnglì?|Họ luyện nghe khi nào?",
      "o": [
       "晚上 自习 时|wǎnshang zìxí shí",
       "口语 课 上|kǒuyǔ kè shang",
       "早上 起床 后|zǎoshang qǐchuáng hòu",
       "周末|zhōumò"
      ],
      "e": 3,
      "x": {
       "y": "Người ấy nói 听力在晚上自习的时候练.",
       "n": [
        "Giờ khẩu ngữ thì đối thoại.",
        "Không nhắc đến buổi sáng.",
        "Không nhắc đến cuối tuần."
       ],
       "g": "口语 = khẩu ngữ · 预习 = xem trước bài · 词语 = từ ngữ · 听力 = kỹ năng nghe"
      }
     }
    ]
   },
   {
    "id": "n52-5",
    "d": "cau",
    "lines": [
     "|学 外语 的 时候， 很 多 人 怕 说 错。 其实， 说 错 没关系。 随着 练习 越 来 越 多， 错误 会 越 来 越 少， 说 得 也 会 越 来 越 流利。|xué wàiyǔ de shíhou, hěn duō rén pà shuō cuò. qíshí, shuō cuò méiguānxi. suízhe liànxí yuè lái yuè duō, cuòwù huì yuè lái yuè shǎo, shuō de yě huì yuè lái yuè liúlì.|Khi học ngoại ngữ, nhiều người sợ nói sai. Thực ra nói sai không sao. Càng luyện nhiều, lỗi càng ít, nói cũng càng trôi chảy."
    ],
    "qs": [
     {
      "id": "n52-5-c1",
      "q": "说话 人 认为 应该 怎么 做？|shuōhuà rén rènwéi yīnggāi zěnme zuò?|Người nói cho rằng nên làm thế nào?",
      "o": [
       "多 练习|duō liànxí",
       "少 说话|shǎo shuōhuà",
       "先 学 文字|xiān xué wénzì",
       "天 天 翻译|tiān tiān fānyì"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói luyện càng nhiều thì lỗi càng ít.",
       "n": [
        "Người nói khuyên luyện nhiều, không phải nói ít.",
        "Đoạn không nói đến chữ viết.",
        "Đoạn không nhắc đến dịch."
       ],
       "g": "随着 = theo cùng · 错误 = sai lầm · 流利 = trôi chảy"
      }
     }
    ]
   },
   {
    "id": "n52-6",
    "d": "cau",
    "lines": [
     "|大明 在 一 家 公司 做 翻译。 他 的 汉语 基础 很 好， 可是 公司 的 客人 常常 说 得 很 快， 所以 他 每天 都 要 练 一 个 小时 听力。|Dàmíng zài yì jiā gōngsī zuò fānyì. tā de Hànyǔ jīchǔ hěn hǎo, kěshì gōngsī de kèrén chángcháng shuō de hěn kuài, suǒyǐ tā měitiān dōu yào liàn yí ge xiǎoshí tīnglì.|Đại Minh làm phiên dịch ở một công ty. Nền tảng tiếng Trung của anh rất tốt, nhưng khách của công ty hay nói rất nhanh, nên ngày nào anh cũng luyện nghe một tiếng."
    ],
    "qs": [
     {
      "id": "n52-6-c1",
      "q": "大明 每天 练 什么？|Dàmíng měitiān liàn shénme?|Hằng ngày Đại Minh luyện gì?",
      "o": [
       "听力|tīnglì",
       "语法|yǔfǎ",
       "写 字|xiě zì",
       "口语|kǒuyǔ"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 他每天都要练一个小时听力.",
       "n": [
        "Đoạn nói nền tảng của anh tốt, không nói luyện ngữ pháp.",
        "Đoạn không nhắc đến viết chữ.",
        "Đoạn chỉ nói luyện nghe."
       ],
       "g": "翻译 = dịch · 基础 = nền tảng · 听力 = kỹ năng nghe"
      }
     }
    ]
   }
  ]
 },
 "53": {
  "texts": [
   {
    "id": "n53-1",
    "d": "hoi",
    "lines": [
     "A|这个 房子 的 客厅 真 大， 房租 多少？|zhège fángzi de kètīng zhēn dà, fángzū duōshao?|Phòng khách nhà này rộng thật, tiền thuê bao nhiêu?",
     "B|一 个 月 三 千 块， 房东 说 可以 便宜 两 百。|yí ge yuè sān qiān kuài, fángdōng shuō kěyǐ piányi liǎng bǎi.|Một tháng ba nghìn tệ, chủ nhà bảo bớt được hai trăm."
    ],
    "qs": [
     {
      "id": "n53-1-c1",
      "q": "他们 在 说 什么？|tāmen zài shuō shénme?|Họ đang nói về việc gì?",
      "o": [
       "租 房子|zū fángzi",
       "买 家具|mǎi jiājù",
       "洗 衣服|xǐ yīfu",
       "找 工作|zhǎo gōngzuò"
      ],
      "e": 0,
      "x": {
       "y": "Họ hỏi 房租 và nhắc đến 房东, tức là đang bàn thuê nhà.",
       "n": [
        "Không ai nhắc đến đồ nội thất.",
        "Không nhắc đến giặt quần áo.",
        "Không nhắc đến công việc."
       ],
       "g": "客厅 = phòng khách · 房租 = tiền thuê nhà · 房东 = chủ nhà"
      }
     }
    ]
   },
   {
    "id": "n53-2",
    "d": "hoi",
    "lines": [
     "A|你 看见 我 的 钥匙 了 吗？ 我 找 了 半天。|nǐ kànjiàn wǒ de yàoshi le ma? wǒ zhǎole bàntiān.|Bạn thấy chìa khóa của mình không? Mình tìm mãi.",
     "B|在 厨房 的 桌子 上， 镜子 的 旁边。|zài chúfáng de zhuōzi shang, jìngzi de pángbiān.|Trên bàn trong bếp, cạnh cái gương."
    ],
    "qs": [
     {
      "id": "n53-2-c1",
      "q": "钥匙 在 哪儿？|yàoshi zài nǎr?|Chìa khóa ở đâu?",
      "o": [
       "厨房|chúfáng",
       "客厅|kètīng",
       "院子 里|yuànzi li",
       "厕所|cèsuǒ"
      ],
      "e": 1,
      "x": {
       "y": "Người kia nói 在厨房的桌子上.",
       "n": [
        "Không nhắc đến phòng khách.",
        "Không nhắc đến sân.",
        "Không nhắc đến nhà vệ sinh."
       ],
       "g": "钥匙 = chìa khóa · 厨房 = nhà bếp · 镜子 = gương"
      }
     }
    ]
   },
   {
    "id": "n53-3",
    "d": "hoi",
    "lines": [
     "A|您 好， 听说 您 的 房子 出租？|nín hǎo, tīngshuō nín de fángzi chūzū?|Chào bác, nghe nói nhà bác cho thuê ạ?",
     "B|对， 两 个 房间， 还有 一 个 小 院子。|duì, liǎng ge fángjiān, háiyǒu yí ge xiǎo yuànzi.|Đúng, hai phòng, còn có một cái sân nhỏ.",
     "A|周围 安静 吗？|zhōuwéi ānjìng ma?|Xung quanh có yên tĩnh không ạ?",
     "B|很 安静， 不过 离 地铁 站 有点儿 远， 要 走 二 十 分钟。|hěn ānjìng, búguò lí dìtiě zhàn yǒudiǎnr yuǎn, yào zǒu èrshí fēnzhōng.|Rất yên tĩnh, nhưng hơi xa ga tàu điện ngầm, phải đi bộ hai mươi phút."
    ],
    "qs": [
     {
      "id": "n53-3-c1",
      "q": "这个 房子 怎么样？|zhège fángzi zěnmeyàng?|Căn nhà này thế nào?",
      "o": [
       "离 地铁 站 远|lí dìtiě zhàn yuǎn",
       "没有 院子|méiyǒu yuànzi",
       "周围 不 安静|zhōuwéi bù ānjìng",
       "只有 一 个 房间|zhǐyǒu yí ge fángjiān"
      ],
      "e": 3,
      "x": {
       "y": "Chủ nhà nói 不过离地铁站有点儿远.",
       "n": [
        "Chủ nhà nói có một sân nhỏ.",
        "Chủ nhà nói rất yên tĩnh.",
        "Chủ nhà nói có hai phòng."
       ],
       "g": "出租 = cho thuê · 院子 = sân, sân trong · 周围 = xung quanh · 不过 = nhưng"
      }
     }
    ]
   },
   {
    "id": "n53-4",
    "d": "hoi",
    "lines": [
     "A|你 为什么 搬 到 郊区 去 了？|nǐ wèishénme bān dào jiāoqū qù le?|Sao bạn chuyển ra ngoại ô?",
     "B|由于 市区 的 房租 太 贵， 我 只能 搬家。|yóuyú shìqū de fángzū tài guì, wǒ zhǐnéng bānjiā.|Vì tiền thuê trong trung tâm đắt quá, mình đành phải chuyển nhà.",
     "A|那边 生活 方便 吗？|nàbian shēnghuó fāngbiàn ma?|Ở đó sinh hoạt có tiện không?",
     "B|挺 方便 的， 对面 就 有 超市 和 银行。|tǐng fāngbiàn de, duìmiàn jiù yǒu chāoshì hé yínháng.|Khá tiện, ngay đối diện có siêu thị và ngân hàng."
    ],
    "qs": [
     {
      "id": "n53-4-c1",
      "q": "说话 人 为什么 搬家？|shuōhuà rén wèishénme bānjiā?|Vì sao người ấy chuyển nhà?",
      "o": [
       "市区 房租 贵|shìqū fángzū guì",
       "想 离 公司 近|xiǎng lí gōngsī jìn",
       "喜欢 郊区 的 院子|xǐhuan jiāoqū de yuànzi",
       "对面 有 超市|duìmiàn yǒu chāoshì"
      ],
      "e": 1,
      "x": {
       "y": "Người ấy nói 由于市区的房租太贵.",
       "n": [
        "Người ấy không nói đến công ty.",
        "Người ấy không nhắc đến sân.",
        "Đó là điểm tiện của chỗ mới, không phải lý do chuyển."
       ],
       "g": "郊区 = ngoại ô · 由于 = do · 市区 = khu trung tâm · 房租 = tiền thuê nhà"
      }
     }
    ]
   },
   {
    "id": "n53-5",
    "d": "cau",
    "lines": [
     "|我 新 租 的 房子 家具 不 多， 客厅 里 只有 一 张 桌子 和 两 把 椅子。 不过 窗户 很 大， 白天 特别 暖和。 我 打算 在 窗户 旁边 挂 一 张 画。|wǒ xīn zū de fángzi jiājù bù duō, kètīng li zhǐyǒu yì zhāng zhuōzi hé liǎng bǎ yǐzi. búguò chuānghu hěn dà, báitiān tèbié nuǎnhuo. wǒ dǎsuàn zài chuānghu pángbiān guà yì zhāng huà.|Căn nhà tôi mới thuê ít đồ đạc, phòng khách chỉ có một cái bàn và hai cái ghế. Nhưng cửa sổ rất to, ban ngày đặc biệt ấm áp. Tôi định treo một bức tranh cạnh cửa sổ."
    ],
    "qs": [
     {
      "id": "n53-5-c1",
      "q": "说话 人 打算 做 什么？|shuōhuà rén dǎsuàn zuò shénme?|Người nói định làm gì?",
      "o": [
       "挂 画|guà huà",
       "买 椅子|mǎi yǐzi",
       "换 窗户|huàn chuānghu",
       "搬家|bānjiā"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 我打算在窗户旁边挂一张画.",
       "n": [
        "Đoạn nói đã có hai cái ghế, không nói định mua.",
        "Người nói thích cửa sổ to.",
        "Người nói vừa mới thuê nhà này."
       ],
       "g": "租 = thuê · 家具 = đồ nội thất · 客厅 = phòng khách · 不过 = nhưng"
      }
     }
    ]
   },
   {
    "id": "n53-6",
    "d": "cau",
    "lines": [
     "|出租 房子： 地址 在 体育馆 对面， 有 客厅、 厨房 和 卫生间， 洗衣机 和 空调 都 是 新 的。 条件 是 租 一 年 以上， 不 能 养 狗。|chūzū fángzi: dìzhǐ zài tǐyùguǎn duìmiàn, yǒu kètīng, chúfáng hé wèishēngjiān, xǐyījī hé kōngtiáo dōu shì xīn de. tiáojiàn shì zū yì nián yǐshàng, bù néng yǎng gǒu.|Cho thuê nhà: địa chỉ đối diện nhà thi đấu, có phòng khách, bếp và nhà vệ sinh, máy giặt và điều hòa đều mới. Điều kiện là thuê từ một năm trở lên và không được nuôi chó."
    ],
    "qs": [
     {
      "id": "n53-6-c1",
      "q": "租 这个 房子 有 什么 条件？|zū zhège fángzi yǒu shénme tiáojiàn?|Thuê nhà này có điều kiện gì?",
      "o": [
       "不 能 养 狗|bù néng yǎng gǒu",
       "不 能 做饭|bù néng zuòfàn",
       "要 自己 买 空调|yào zìjǐ mǎi kōngtiáo",
       "只 租 半年|zhǐ zū bànnián"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói điều kiện là thuê trên một năm và 不能养狗.",
       "n": [
        "Nhà có bếp, đoạn không cấm nấu ăn.",
        "Điều hòa đã có và còn mới.",
        "Đoạn yêu cầu thuê từ một năm trở lên."
       ],
       "g": "出租 = cho thuê · 地址 = địa chỉ · 对面 = đối diện · 客厅 = phòng khách"
      }
     }
    ]
   }
  ]
 },
 "54": {
  "texts": [
   {
    "id": "n54-1",
    "d": "hoi",
    "lines": [
     "A|这 双 袜子 破 了， 还 要 吗？|zhè shuāng wàzi pò le, hái yào ma?|Đôi tất này rách rồi, còn dùng không?",
     "B|不要 了， 扔 到 垃圾 桶 里 吧。|búyào le, rēng dào lājī tǒng li ba.|Không dùng nữa, vứt vào thùng rác đi."
    ],
    "qs": [
     {
      "id": "n54-1-c1",
      "q": "要 怎么 做？|yào zěnme zuò?|Phải làm gì với đôi tất?",
      "o": [
       "扔 了|rēng le",
       "洗 干净|xǐ gānjìng",
       "修 一下|xiū yíxià",
       "放 在 盒子 里|fàng zài hézi li"
      ],
      "e": 1,
      "x": {
       "y": "Người kia nói 扔到垃圾桶里吧.",
       "n": [
        "Người kia bảo vứt đi, không bảo giặt.",
        "Không ai nói sẽ vá.",
        "Người kia bảo vứt vào thùng rác."
       ],
       "g": "袜子 = tất · 破 = rách · 扔 = ném · 垃圾 = rác"
      }
     }
    ]
   },
   {
    "id": "n54-2",
    "d": "hoi",
    "lines": [
     "A|桌子 上 怎么 都 是 水？ 快 拿 毛巾 来。|zhuōzi shang zěnme dōu shì shuǐ? kuài ná máojīn lái.|Sao trên bàn toàn nước thế? Mau lấy khăn lại đây.",
     "B|毛巾 太 脏 了， 用 纸巾 擦 吧。|máojīn tài zāng le, yòng zhǐjīn cā ba.|Khăn bẩn quá, dùng khăn giấy lau đi."
    ],
    "qs": [
     {
      "id": "n54-2-c1",
      "q": "他们 用 什么 擦 桌子？|tāmen yòng shénme cā zhuōzi?|Họ dùng gì để lau bàn?",
      "o": [
       "纸巾|zhǐjīn",
       "毛巾|máojīn",
       "旧 衣服|jiù yīfu",
       "袜子|wàzi"
      ],
      "e": 1,
      "x": {
       "y": "Người kia nói 用纸巾擦吧.",
       "n": [
        "Khăn bẩn nên không dùng.",
        "Không ai nhắc đến quần áo cũ.",
        "Không ai nhắc đến tất."
       ],
       "g": "毛巾 = khăn lông · 纸巾 = khăn giấy · 擦 = lau, chùi"
      }
     }
    ]
   },
   {
    "id": "n54-3",
    "d": "hoi",
    "lines": [
     "A|洗衣机 坏 了， 你 会 修理 吗？|xǐyījī huài le, nǐ huì xiūlǐ ma?|Máy giặt hỏng rồi, anh biết sửa không?",
     "B|我 看 看。 底下 有 一 个 塑料 袋。|wǒ kàn kan. dǐxia yǒu yí ge sùliào dài.|Để anh xem. Bên dưới có một cái túi nhựa.",
     "A|拿 出来 就 行 了 吗？|ná chūlai jiù xíng le ma?|Lấy ra là được à?",
     "B|对， 你 把 它 推 过来 一点儿， 我 来 拿。|duì, nǐ bǎ tā tuī guòlái yìdiǎnr, wǒ lái ná.|Ừ, em đẩy nó lại đây một chút, anh lấy ra."
    ],
    "qs": [
     {
      "id": "n54-3-c1",
      "q": "洗衣机 底下 有 什么？|xǐyījī dǐxia yǒu shénme?|Dưới máy giặt có gì?",
      "o": [
       "塑料 袋|sùliào dài",
       "袜子|wàzi",
       "毛巾|máojīn",
       "钥匙|yàoshi"
      ],
      "e": 1,
      "x": {
       "y": "Người kia nói 底下有一个塑料袋.",
       "n": [
        "Không ai nhắc đến tất.",
        "Không ai nhắc đến khăn.",
        "Không ai nhắc đến chìa khóa."
       ],
       "g": "修理 = sửa chữa · 底下 = bên dưới · 塑料 = nhựa · 推 = đẩy"
      }
     }
    ]
   },
   {
    "id": "n54-4",
    "d": "hoi",
    "lines": [
     "A|你 的 房间 怎么 这么 乱？|nǐ de fángjiān zěnme zhème luàn?|Phòng con sao bừa thế này?",
     "B|妈， 我 明天 就 搬家， 正在 整理 东西。|mā, wǒ míngtiān jiù bānjiā, zhèngzài zhěnglǐ dōngxi.|Mẹ, mai con chuyển nhà nên đang sắp xếp đồ.",
     "A|这些 书 装 在 哪个 箱子 里？|zhèxiē shū zhuāng zài nǎge xiāngzi li?|Mấy cuốn sách này cho vào thùng nào?",
     "B|装 在 大 箱子 里， 不过 太 重 了， 我 自己 抬 不 动。|zhuāng zài dà xiāngzi li, búguò tài zhòng le, wǒ zìjǐ tái bu dòng.|Cho vào thùng to, nhưng nặng quá, một mình con khiêng không nổi."
    ],
    "qs": [
     {
      "id": "n54-4-c1",
      "q": "房间 为什么 很 乱？|fángjiān wèishénme hěn luàn?|Vì sao căn phòng bừa bộn?",
      "o": [
       "要 搬家|yào bānjiā",
       "箱子 破 了|xiāngzi pò le",
       "没有 时间 收拾|méiyǒu shíjiān shōushi",
       "来 了 很 多 客人|láile hěn duō kèrén"
      ],
      "e": 1,
      "x": {
       "y": "Người con nói 我明天就搬家，正在整理东西.",
       "n": [
        "Không ai nói thùng rách.",
        "Người con đang sắp xếp đồ.",
        "Không ai nhắc đến khách."
       ],
       "g": "乱 = lộn xộn · 整理 = sắp xếp · 装 = đựng, cho vào · 抬 = nâng"
      }
     }
    ]
   },
   {
    "id": "n54-5",
    "d": "cau",
    "lines": [
     "|周末 我们 全 家 一起 收拾 房间。 爸爸 修 椅子， 妈妈 擦 窗户， 我 把 不用 的 东西 装 进 纸 盒子 里， 弟弟 去 扔 垃圾。 两 个 小时 就 弄 完 了。|zhōumò wǒmen quán jiā yìqǐ shōushi fángjiān. bàba xiū yǐzi, māma cā chuānghu, wǒ bǎ búyòng de dōngxi zhuāng jìn zhǐ hézi li, dìdi qù rēng lājī. liǎng ge xiǎoshí jiù nòng wán le.|Cuối tuần cả nhà cùng dọn phòng. Bố sửa ghế, mẹ lau cửa sổ, tôi cho đồ không dùng vào hộp giấy, em trai đi vứt rác. Hai tiếng là xong."
    ],
    "qs": [
     {
      "id": "n54-5-c1",
      "q": "妈妈 做 什么？|māma zuò shénme?|Mẹ làm gì?",
      "o": [
       "擦 窗户|cā chuānghu",
       "扔 垃圾|rēng lājī",
       "修 椅子|xiū yǐzi",
       "装 东西|zhuāng dōngxi"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 妈妈擦窗户.",
       "n": [
        "Đó là việc của em trai.",
        "Đó là việc của bố.",
        "Đó là việc của người nói."
       ],
       "g": "收拾 = dọn dẹp · 修 = sửa · 擦 = lau, chùi · 装 = đựng, cho vào"
      }
     }
    ]
   },
   {
    "id": "n54-6",
    "d": "cau",
    "lines": [
     "|去 旅游 的 时候， 牙膏、 牙刷 和 毛巾 最好 自己 带， 可以 放 在 一 个 小 塑料 袋 里。 刀 不 能 带 上 飞机， 请 放 在 大 箱子 里。|qù lǚyóu de shíhou, yágāo, yáshuā hé máojīn zuìhǎo zìjǐ dài, kěyǐ fàng zài yí ge xiǎo sùliào dài li. dāo bù néng dài shang fēijī, qǐng fàng zài dà xiāngzi li.|Khi đi du lịch, kem đánh răng, bàn chải và khăn tốt nhất tự mang, có thể để trong một túi nhựa nhỏ. Dao không được mang lên máy bay, hãy để trong va li to."
    ],
    "qs": [
     {
      "id": "n54-6-c1",
      "q": "什么 东西 不 能 带 上 飞机？|shénme dōngxi bù néng dài shang fēijī?|Thứ gì không được mang lên máy bay?",
      "o": [
       "刀|dāo",
       "牙膏|yágāo",
       "毛巾|máojīn",
       "塑料 袋|sùliào dài"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 刀不能带上飞机.",
       "n": [
        "Đoạn khuyên tự mang kem đánh răng.",
        "Đoạn khuyên tự mang khăn.",
        "Túi nhựa dùng để đựng đồ, không bị cấm."
       ],
       "g": "牙膏 = kem đánh răng · 毛巾 = khăn lông · 塑料 = nhựa · 刀 = dao"
      }
     }
    ]
   }
  ]
 },
 "55": {
  "texts": [
   {
    "id": "n55-1",
    "d": "hoi",
    "lines": [
     "A|你 家 互联网 的 密码 是 多少？|nǐ jiā hùliánwǎng de mìmǎ shì duōshao?|Mật khẩu Internet nhà cậu là gì?",
     "B|是 我 的 生日， 我 用 短信 发 给 你。|shì wǒ de shēngrì, wǒ yòng duǎnxìn fā gěi nǐ.|Là ngày sinh của mình, mình nhắn tin cho cậu."
    ],
    "qs": [
     {
      "id": "n55-1-c1",
      "q": "密码 是 什么？|mìmǎ shì shénme?|Mật khẩu là gì?",
      "o": [
       "说话 人 的 生日|shuōhuà rén de shēngrì",
       "手机 号码|shǒujī hàomǎ",
       "网址|wǎngzhǐ",
       "房间 号|fángjiān hào"
      ],
      "e": 1,
      "x": {
       "y": "Người kia nói 是我的生日.",
       "n": [
        "Không ai nhắc đến số điện thoại.",
        "Không ai nhắc đến địa chỉ web.",
        "Không ai nhắc đến số phòng."
       ],
       "g": "互联网 = Internet · 密码 = mật khẩu · 短信 = tin nhắn"
      }
     }
    ]
   },
   {
    "id": "n55-2",
    "d": "hoi",
    "lines": [
     "A|可以 用 现金 吗？ 我 的 手机 没 电 了。|kěyǐ yòng xiànjīn ma? wǒ de shǒujī méi diàn le.|Trả tiền mặt được không? Điện thoại của tôi hết pin rồi.",
     "B|当然 可以， 一共 四 十 五 块。|dāngrán kěyǐ, yígòng sìshíwǔ kuài.|Tất nhiên được ạ, tổng cộng bốn mươi lăm tệ."
    ],
    "qs": [
     {
      "id": "n55-2-c1",
      "q": "说话 人 为什么 用 现金？|shuōhuà rén wèishénme yòng xiànjīn?|Vì sao người ấy trả tiền mặt?",
      "o": [
       "手机 没 电 了|shǒujī méi diàn le",
       "忘 了 密码|wàngle mìmǎ",
       "这里 不 能 扫码|zhèlǐ bù néng sǎomǎ",
       "现金 更 便宜|xiànjīn gèng piányi"
      ],
      "e": 0,
      "x": {
       "y": "Người ấy nói 我的手机没电了.",
       "n": [
        "Người ấy không nói quên mật khẩu.",
        "Người bán không nói vậy.",
        "Không ai nói đến giá rẻ hơn."
       ],
       "g": "现金 = tiền mặt"
      }
     }
    ]
   },
   {
    "id": "n55-3",
    "d": "hoi",
    "lines": [
     "A|小文， 你 收到 我 发 的 图片 了 吗？|Xiǎo Wén, nǐ shōudào wǒ fā de túpiàn le ma?|Tiểu Văn, cậu nhận được ảnh mình gửi chưa?",
     "B|没有， 我 在 地铁 上， 信号 不 好。|méiyǒu, wǒ zài dìtiě shang, xìnhào bù hǎo.|Chưa, mình đang trên tàu điện ngầm, sóng yếu.",
     "A|那 我 晚 一点儿 再 发 一 次。|nà wǒ wǎn yìdiǎnr zài fā yí cì.|Vậy lát nữa mình gửi lại.",
     "B|好， 我 回到 家 就 回复 你。|hǎo, wǒ huídào jiā jiù huífù nǐ.|Ừ, về đến nhà mình trả lời cậu ngay."
    ],
    "qs": [
     {
      "id": "n55-3-c1",
      "q": "小文 为什么 没 收到 图片？|Xiǎo Wén wèishénme méi shōudào túpiàn?|Vì sao Tiểu Văn chưa nhận được ảnh?",
      "o": [
       "信号 不 好|xìnhào bù hǎo",
       "手机 丢 了|shǒujī diū le",
       "图片 太 大|túpiàn tài dà",
       "号码 写 错 了|hàomǎ xiě cuò le"
      ],
      "e": 1,
      "x": {
       "y": "Tiểu Văn nói 我在地铁上，信号不好.",
       "n": [
        "Không ai nói mất điện thoại.",
        "Không ai nói ảnh quá nặng.",
        "Không ai nói sai số."
       ],
       "g": "图片 = hình ảnh · 信号 = tín hiệu · 回复 = trả lời, phản hồi"
      }
     }
    ]
   },
   {
    "id": "n55-4",
    "d": "hoi",
    "lines": [
     "A|这 双 鞋 是 网购 的 吗？|zhè shuāng xié shì wǎnggòu de ma?|Đôi giày này mua online à?",
     "B|对， 线上 比 商店 便宜 一 百 多 块。|duì, xiànshàng bǐ shāngdiàn piányi yì bǎi duō kuài.|Ừ, trên mạng rẻ hơn cửa hàng hơn một trăm tệ.",
     "A|要是 不 合适 怎么办？|yàoshi bù héshì zěnmebàn?|Nếu không vừa thì sao?",
     "B|七 天 里 可以 免费 换。|qī tiān li kěyǐ miǎnfèi huàn.|Trong bảy ngày được đổi miễn phí."
    ],
    "qs": [
     {
      "id": "n55-4-c1",
      "q": "如果 鞋 不 合适， 可以 怎么样？|rúguǒ xié bù héshì, kěyǐ zěnmeyàng?|Nếu giày không vừa thì có thể làm gì?",
      "o": [
       "免费 换|miǎnfèi huàn",
       "送 给 朋友|sòng gěi péngyou",
       "去 商店 修|qù shāngdiàn xiū",
       "便宜 一 百 块|piányi yì bǎi kuài"
      ],
      "e": 3,
      "x": {
       "y": "Người kia nói 七天里可以免费换.",
       "n": [
        "Không ai nhắc đến tặng bạn.",
        "Không ai nhắc đến sửa giày.",
        "Đó là chênh lệch giá, không phải cách xử lý."
       ],
       "g": "网购 = mua online · 线上 = trực tuyến · 免费 = miễn phí"
      }
     }
    ]
   },
   {
    "id": "n55-5",
    "d": "cau",
    "lines": [
     "|现在 用 手机 支付 很 方便， 买 菜、 坐 车， 甚至 看病 都 可以 扫码。 不过 有些 老人 还是 喜欢 用 现金， 所以 商店 也 应该 收 现金。|xiànzài yòng shǒujī zhīfù hěn fāngbiàn, mǎi cài, zuò chē, shènzhì kànbìng dōu kěyǐ sǎomǎ. búguò yǒuxiē lǎorén háishi xǐhuan yòng xiànjīn, suǒyǐ shāngdiàn yě yīnggāi shōu xiànjīn.|Bây giờ trả tiền bằng điện thoại rất tiện, mua rau, đi xe, thậm chí khám bệnh đều quét mã được. Nhưng một số người già vẫn thích dùng tiền mặt, nên cửa hàng cũng nên nhận tiền mặt."
    ],
    "qs": [
     {
      "id": "n55-5-c1",
      "q": "说话 人 认为 商店 应该 怎么 做？|shuōhuà rén rènwéi shāngdiàn yīnggāi zěnme zuò?|Người nói cho rằng cửa hàng nên làm gì?",
      "o": [
       "也 收 现金|yě shōu xiànjīn",
       "只能 扫码|zhǐnéng sǎomǎ",
       "免费 送 菜|miǎnfèi sòng cài",
       "教 老人 上网|jiāo lǎorén shàngwǎng"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 商店也应该收现金.",
       "n": [
        "Người nói cửa hàng nên nhận cả tiền mặt.",
        "Đoạn không nhắc đến giao rau miễn phí.",
        "Đoạn không nói đến dạy lên mạng."
       ],
       "g": "支付 = thanh toán · 甚至 = thậm chí · 扫码 = quét mã · 现金 = tiền mặt"
      }
     }
    ]
   },
   {
    "id": "n55-6",
    "d": "cau",
    "lines": [
     "|昨天 我 收到 一 条 短信， 说 我 得 了 一 万 块 钱， 让 我 打开 一 个 网址， 写 银行卡 密码。 我 觉得 很 奇怪， 于是 给 银行 打 了 电话。 银行 说 这 不 是 真的， 不 能 信。|zuótiān wǒ shōudào yì tiáo duǎnxìn, shuō wǒ déle yí wàn kuài qián, ràng wǒ dǎkāi yí ge wǎngzhǐ, xiě yínhángkǎ mìmǎ. wǒ juéde hěn qíguài, yúshì gěi yínháng dǎle diànhuà. yínháng shuō zhè bú shì zhēnde, bù néng xìn.|Hôm qua tôi nhận được một tin nhắn, bảo tôi được mười nghìn tệ, yêu cầu mở một địa chỉ web và nhập mật khẩu thẻ ngân hàng. Tôi thấy lạ nên gọi điện cho ngân hàng. Ngân hàng nói đó không phải thật, không được tin."
    ],
    "qs": [
     {
      "id": "n55-6-c1",
      "q": "说话 人 收到 短信 以后 做 了 什么？|shuōhuà rén shōudào duǎnxìn yǐhòu zuòle shénme?|Sau khi nhận tin nhắn, người nói đã làm gì?",
      "o": [
       "给 银行 打电话|gěi yínháng dǎdiànhuà",
       "打开 网址|dǎkāi wǎngzhǐ",
       "写 了 密码|xiěle mìmǎ",
       "转发 给 朋友|zhuǎnfā gěi péngyou"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 于是给银行打了电话.",
       "n": [
        "Tin nhắn yêu cầu vậy nhưng người nói không làm.",
        "Người nói thấy lạ nên không nhập.",
        "Đoạn không nhắc đến việc chuyển tiếp."
       ],
       "g": "短信 = tin nhắn · 网址 = địa chỉ web · 密码 = mật khẩu · 于是 = vì thế"
      }
     }
    ]
   }
  ]
 },
 "56": {
  "texts": [
   {
    "id": "n56-1",
    "d": "hoi",
    "lines": [
     "A|您 好， 我 来 取 快递， 这 是 我 的 身份证。|nín hǎo, wǒ lái qǔ kuàidì, zhè shì wǒ de shēnfènzhèng.|Chào anh, tôi đến lấy hàng chuyển phát, đây là căn cước của tôi.",
     "B|请 在 这 张 表 上 写 您 的 名字。|qǐng zài zhè zhāng biǎo shang xiě nín de míngzi.|Chị viết tên vào bảng này giúp tôi."
    ],
    "qs": [
     {
      "id": "n56-1-c1",
      "q": "说话 人 来 做 什么？|shuōhuà rén lái zuò shénme?|Người ấy đến làm gì?",
      "o": [
       "取 快递|qǔ kuàidì",
       "办 身份证|bàn shēnfènzhèng",
       "打印 文件|dǎyìn wénjiàn",
       "寄 信|jì xìn"
      ],
      "e": 0,
      "x": {
       "y": "Người ấy nói 我来取快递.",
       "n": [
        "Người ấy đưa căn cước để lấy hàng.",
        "Không ai nhắc đến in ấn.",
        "Người ấy đến lấy, không phải gửi."
       ],
       "g": "取 = lấy · 快递 = chuyển phát nhanh · 身份证 = căn cước công dân, chứng minh thư · 表 = bảng"
      }
     }
    ]
   },
   {
    "id": "n56-2",
    "d": "hoi",
    "lines": [
     "A|这些 材料 要 复印 几 张？|zhèxiē cáiliào yào fùyìn jǐ zhāng?|Mấy tài liệu này cần photo mấy tờ?",
     "B|两 张， 一 张 给 经理， 一 张 存 在 办公室。|liǎng zhāng, yì zhāng gěi jīnglǐ, yì zhāng cún zài bàngōngshì.|Hai tờ, một tờ đưa giám đốc, một tờ lưu ở văn phòng."
    ],
    "qs": [
     {
      "id": "n56-2-c1",
      "q": "要 复印 几 张？|yào fùyìn jǐ zhāng?|Cần photo mấy tờ?",
      "o": [
       "两 张|liǎng zhāng",
       "一 张|yì zhāng",
       "三 张|sān zhāng",
       "四 张|sì zhāng"
      ],
      "e": 1,
      "x": {
       "y": "Người kia nói 两张，一张给经理，一张存在办公室.",
       "n": [
        "Mỗi nơi một tờ, tổng là hai.",
        "Chỉ có giám đốc và văn phòng.",
        "Người kia nói 两张."
       ],
       "g": "材料 = tài liệu, giấy tờ · 复印 = photocopy · 存 = cất, lưu"
      }
     }
    ]
   },
   {
    "id": "n56-3",
    "d": "hoi",
    "lines": [
     "A|你好， 从 北京 寄 到 南京 要 几 天？|nǐhǎo, cóng Běijīng jì dào Nánjīng yào jǐ tiān?|Chào anh, gửi từ Bắc Kinh đến Nam Kinh mất mấy ngày?",
     "B|两 天 就 能 到， 我们 上门 取。|liǎng tiān jiù néng dào, wǒmen shàngmén qǔ.|Hai ngày là đến, chúng tôi đến tận nhà lấy.",
     "A|怎么 收费？|zěnme shōufèi?|Tính phí thế nào?",
     "B|三 公斤 以下 十 五 块。|sān gōngjīn yǐxià shíwǔ kuài.|Dưới ba cân thì mười lăm tệ."
    ],
    "qs": [
     {
      "id": "n56-3-c1",
      "q": "从 北京 到 南京 要 多 长 时间？|cóng Běijīng dào Nánjīng yào duō cháng shíjiān?|Từ Bắc Kinh đến Nam Kinh mất bao lâu?",
      "o": [
       "两 天|liǎng tiān",
       "三 天|sān tiān",
       "五 天|wǔ tiān",
       "十 五 天|shíwǔ tiān"
      ],
      "e": 1,
      "x": {
       "y": "Người kia nói 两天就能到.",
       "n": [
        "Số ba là số ki-lô-gam.",
        "Không ai nhắc đến năm ngày.",
        "Mười lăm là số tiền."
       ],
       "g": "寄 = gửi · 上门 = đến tận nhà · 取 = lấy · 收费 = thu phí"
      }
     }
    ]
   },
   {
    "id": "n56-4",
    "d": "hoi",
    "lines": [
     "A|小文， 打印机 怎么 不 动 了？|Xiǎo Wén, dǎyìnjī zěnme bú dòng le?|Tiểu Văn, sao máy in không chạy nữa?",
     "B|没有 纸 了， 纸 在 你 后面 的 盒子 里。|méiyǒu zhǐ le, zhǐ zài nǐ hòumiàn de hézi li.|Hết giấy rồi, giấy ở trong cái hộp sau lưng anh.",
     "A|找到 了。 这些 文件 都 要 打印 吗？|zhǎodào le. zhèxiē wénjiàn dōu yào dǎyìn ma?|Thấy rồi. Mấy văn bản này đều phải in à?",
     "B|不， 只 打印 那 张 表格， 填写 完 给 我。|bù, zhǐ dǎyìn nà zhāng biǎogé, tiánxiě wán gěi wǒ.|Không, chỉ in biểu mẫu kia thôi, điền xong đưa tôi."
    ],
    "qs": [
     {
      "id": "n56-4-c1",
      "q": "打印机 怎么 了？|dǎyìnjī zěnme le?|Máy in làm sao?",
      "o": [
       "没有 纸 了|méiyǒu zhǐ le",
       "坏 了|huài le",
       "没有 电 了|méiyǒu diàn le",
       "被 拿 去 修 了|bèi ná qù xiū le"
      ],
      "e": 1,
      "x": {
       "y": "Tiểu Văn nói 没有纸了.",
       "n": [
        "Máy chỉ hết giấy.",
        "Không ai nói mất điện.",
        "Máy vẫn ở đó."
       ],
       "g": "打印机 = máy in · 文件 = văn bản, tài liệu · 打印 = in · 表格 = bảng/biểu mẫu"
      }
     }
    ]
   },
   {
    "id": "n56-5",
    "d": "cau",
    "lines": [
     "|办 信用卡 的 时候， 请 带 上 身份证， 先 填写 一 张 表格， 再 把 工作 证件 复印 一下。 材料 都 给 我们 以后， 大概 一 个 星期， 卡 就 会 寄 到 您 家。|bàn xìnyòngkǎ de shíhou, qǐng dài shang shēnfènzhèng, xiān tiánxiě yì zhāng biǎogé, zài bǎ gōngzuò zhèngjiàn fùyìn yíxià. cáiliào dōu gěi wǒmen yǐhòu, dàgài yí ge xīngqī, kǎ jiù huì jì dào nín jiā.|Khi làm thẻ tín dụng, vui lòng mang căn cước, trước tiên điền một biểu mẫu, rồi photo giấy tờ công tác. Sau khi nộp đủ tài liệu, khoảng một tuần thẻ sẽ được gửi đến nhà anh chị."
    ],
    "qs": [
     {
      "id": "n56-5-c1",
      "q": "信用卡 会 怎么 给 客人？|xìnyòngkǎ huì zěnme gěi kèrén?|Thẻ tín dụng được đưa cho khách bằng cách nào?",
      "o": [
       "寄 到 家里|jì dào jiālǐ",
       "自己 来 取|zìjǐ lái qǔ",
       "马上 拿 到|mǎshàng ná dào",
       "送 到 公司|sòng dào gōngsī"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 卡就会寄到您家.",
       "n": [
        "Đoạn nói gửi đến nhà.",
        "Đoạn nói mất khoảng một tuần.",
        "Đoạn nói gửi đến nhà, không phải công ty."
       ],
       "g": "身份证 = căn cước công dân, chứng minh thư · 填写 = điền · 表格 = bảng/biểu mẫu · 证件 = giấy tờ"
      }
     }
    ]
   },
   {
    "id": "n56-6",
    "d": "cau",
    "lines": [
     "|我 奶奶 不 喜欢 用 手机， 有 事 就 给 我 写 信。 每 次 收到 信， 我 都 马上 给 她 回信， 还 寄 几 张 照片 过去。 她 把 这些 信 都 存 在 一 个 红色 盒子 里。|wǒ nǎinai bù xǐhuan yòng shǒujī, yǒu shì jiù gěi wǒ xiě xìn. měi cì shōudào xìn, wǒ dōu mǎshàng gěi tā huíxìn, hái jì jǐ zhāng zhàopiàn guòqù. tā bǎ zhèxiē xìn dōu cún zài yí ge hóngsè hézi li.|Bà tôi không thích dùng điện thoại, có việc thì viết thư cho tôi. Mỗi lần nhận thư tôi đều trả lời ngay, còn gửi mấy tấm ảnh về. Bà cất tất cả thư trong một cái hộp màu đỏ."
    ],
    "qs": [
     {
      "id": "n56-6-c1",
      "q": "奶奶 把 信 放 在 哪儿？|nǎinai bǎ xìn fàng zài nǎr?|Bà để thư ở đâu?",
      "o": [
       "红色 的 盒子 里|hóngsè de hézi li",
       "书包 里|shūbāo li",
       "桌子 上|zhuōzi shang",
       "银行|yínháng"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 她把这些信都存在一个红色盒子里.",
       "n": [
        "Đoạn không nhắc đến cặp sách.",
        "Đoạn không nhắc đến bàn.",
        "Đoạn không nhắc đến ngân hàng."
       ],
       "g": "回信 = hồi âm · 寄 = gửi · 存 = cất, lưu"
      }
     }
    ]
   }
  ]
 },
 "57": {
  "texts": [
   {
    "id": "n57-1",
    "d": "hoi",
    "lines": [
     "A|抱歉， 打扰 一下， 请问 李 经理 在 吗？|bàoqiàn, dǎrǎo yíxià, qǐngwèn Lǐ jīnglǐ zài ma?|Xin lỗi, làm phiền một chút, giám đốc Lý có ở đây không?",
     "B|他 在 开会， 您 坐 一会儿 吧。|tā zài kāihuì, nín zuò yíhuìr ba.|Ông ấy đang họp, anh ngồi chờ một lát nhé."
    ],
    "qs": [
     {
      "id": "n57-1-c1",
      "q": "李 经理 在 做 什么？|Lǐ jīnglǐ zài zuò shénme?|Giám đốc Lý đang làm gì?",
      "o": [
       "开会|kāihuì",
       "吃饭|chīfàn",
       "打电话|dǎdiànhuà",
       "见 客人|jiàn kèrén"
      ],
      "e": 1,
      "x": {
       "y": "Người kia nói 他在开会.",
       "n": [
        "Không ai nhắc đến ăn cơm.",
        "Không ai nhắc đến gọi điện.",
        "Người kia nói ông ấy đang họp."
       ],
       "g": "抱歉 = xin lỗi · 打扰 = làm phiền"
      }
     }
    ]
   },
   {
    "id": "n57-2",
    "d": "hoi",
    "lines": [
     "A|师傅， 去 机场， 八 点 的 飞机， 来得及 吗？|shīfu, qù jīchǎng, bā diǎn de fēijī, láidejí ma?|Bác tài, đến sân bay, chuyến tám giờ, có kịp không ạ?",
     "B|别 着急， 现在 车 少， 二 十 分钟 就 到。|bié zháojí, xiànzài chē shǎo, èrshí fēnzhōng jiù dào.|Đừng vội, giờ này ít xe, hai mươi phút là tới."
    ],
    "qs": [
     {
      "id": "n57-2-c1",
      "q": "说话 人 要 去 哪儿？|shuōhuà rén yào qù nǎr?|Người ấy muốn đi đâu?",
      "o": [
       "机场|jīchǎng",
       "火车 站|huǒchē zhàn",
       "公司|gōngsī",
       "医院|yīyuàn"
      ],
      "e": 0,
      "x": {
       "y": "Người ấy nói 去机场.",
       "n": [
        "Người ấy nói đi máy bay.",
        "Không ai nhắc đến công ty.",
        "Không ai nhắc đến bệnh viện."
       ],
       "g": "师傅 = thợ · 来得及 = kịp"
      }
     }
    ]
   },
   {
    "id": "n57-3",
    "d": "hoi",
    "lines": [
     "A|你 跟 大明 怎么 了？ 好 几 天 没 说话 了。|nǐ gēn Dàmíng zěnme le? hǎo jǐ tiān méi shuōhuà le.|Cậu với Đại Minh sao thế? Mấy ngày rồi không nói chuyện.",
     "B|我 忘 了 还 他 钱， 他 生气 了。|wǒ wàngle huán tā qián, tā shēngqì le.|Mình quên trả tiền cậu ấy, cậu ấy giận.",
     "A|这 是 小 事， 你 跟 他 道歉 就 好 了。|zhè shì xiǎo shì, nǐ gēn tā dàoqiàn jiù hǎo le.|Chuyện nhỏ thôi, cậu xin lỗi cậu ấy là được.",
     "B|你 说 得 对， 我 明天 就 去 找 他。|nǐ shuō de duì, wǒ míngtiān jiù qù zhǎo tā.|Cậu nói đúng, mai mình đi tìm cậu ấy."
    ],
    "qs": [
     {
      "id": "n57-3-c1",
      "q": "大明 为什么 生气？|Dàmíng wèishénme shēngqì?|Vì sao Đại Minh giận?",
      "o": [
       "朋友 忘 了 还 钱|péngyou wàngle huán qián",
       "朋友 迟到 了|péngyou chídào le",
       "朋友 没 道歉|péngyou méi dàoqiàn",
       "朋友 拒绝 帮忙|péngyou jùjué bāngmáng"
      ],
      "e": 1,
      "x": {
       "y": "Người kia nói 我忘了还他钱，他生气了.",
       "n": [
        "Không ai nhắc đến đi muộn.",
        "Lý do giận là quên trả tiền.",
        "Không ai nói đến từ chối giúp."
       ],
       "g": "道歉 = xin lỗi"
      }
     }
    ]
   },
   {
    "id": "n57-4",
    "d": "hoi",
    "lines": [
     "A|周末 你 能 陪 我 去 买 电脑 吗？|zhōumò nǐ néng péi wǒ qù mǎi diànnǎo ma?|Cuối tuần cậu đi mua máy tính với mình được không?",
     "B|对不起， 我 已经 答应 陪 奶奶 去 医院 了。|duìbuqǐ, wǒ yǐjīng dāying péi nǎinai qù yīyuàn le.|Xin lỗi, mình đã nhận lời đưa bà đi bệnh viện rồi.",
     "A|没关系， 奶奶 的 事 更 重要。|méiguānxi, nǎinai de shì gèng zhòngyào.|Không sao, việc của bà quan trọng hơn.",
     "B|下 星期 吧， 下 星期 我 有 时间。|xià xīngqī ba, xià xīngqī wǒ yǒu shíjiān.|Tuần sau nhé, tuần sau mình rảnh."
    ],
    "qs": [
     {
      "id": "n57-4-c1",
      "q": "周末 说话 人 要 做 什么？|zhōumò shuōhuà rén yào zuò shénme?|Cuối tuần người trả lời làm gì?",
      "o": [
       "陪 奶奶 去 医院|péi nǎinai qù yīyuàn",
       "买 电脑|mǎi diànnǎo",
       "在家 休息|zàijiā xiūxi",
       "去 公司 上班|qù gōngsī shàngbān"
      ],
      "e": 1,
      "x": {
       "y": "Người ấy nói 我已经答应陪奶奶去医院了.",
       "n": [
        "Người ấy từ chối vì đã có việc.",
        "Không ai nhắc đến nghỉ ở nhà.",
        "Không ai nhắc đến công ty."
       ],
       "g": "陪 = đi cùng, ở bên · 答应 = đồng ý, nhận lời"
      }
     }
    ]
   },
   {
    "id": "n57-5",
    "d": "cau",
    "lines": [
     "|我 刚 到 这个 城市 的 时候， 谁 也 不 认识。 有 一 次 我 发烧， 邻居 王 阿姨 陪 我 去 医院， 还 给 我 做饭。 我 非常 感谢 她， 现在 我们 常常 互相 帮助。|wǒ gāng dào zhège chéngshì de shíhou, shéi yě bú rènshi. yǒu yí cì wǒ fāshāo, línjū Wáng āyí péi wǒ qù yīyuàn, hái gěi wǒ zuòfàn. wǒ fēicháng gǎnxiè tā, xiànzài wǒmen chángcháng hùxiāng bāngzhù.|Hồi mới đến thành phố này, tôi chẳng quen ai. Có lần tôi bị sốt, cô Vương hàng xóm đưa tôi đi bệnh viện, còn nấu cơm cho tôi. Tôi rất biết ơn cô, giờ chúng tôi thường giúp đỡ lẫn nhau."
    ],
    "qs": [
     {
      "id": "n57-5-c1",
      "q": "王 阿姨 为 说话 人 做 了 什么？|Wáng āyí wèi shuōhuà rén zuòle shénme?|Cô Vương đã làm gì cho người nói?",
      "o": [
       "陪 去 医院|péi qù yīyuàn",
       "介绍 工作|jièshào gōngzuò",
       "找 房子|zhǎo fángzi",
       "教 汉语|jiāo Hànyǔ"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 邻居王阿姨陪我去医院，还给我做饭.",
       "n": [
        "Đoạn không nhắc đến công việc.",
        "Đoạn không nhắc đến tìm nhà.",
        "Đoạn không nhắc đến dạy tiếng Trung."
       ],
       "g": "陪 = đi cùng, ở bên · 感谢 = cảm ơn · 互相 = lẫn nhau"
      }
     }
    ]
   },
   {
    "id": "n57-6",
    "d": "cau",
    "lines": [
     "|去 别人 家 以前， 应该 先 打电话。 进 门 以前 先 敲 门， 见 到 老人 要 先 打招呼。 这些 都 是 小 事， 但是 能 让 对方 觉得 你 很 有 礼貌。|qù biéren jiā yǐqián, yīnggāi xiān dǎdiànhuà. jìn mén yǐqián xiān qiāo mén, jiàn dào lǎorén yào xiān dǎzhāohu. zhèxiē dōu shì xiǎo shì, dànshì néng ràng duìfāng juéde nǐ hěn yǒu lǐmào.|Trước khi đến nhà người khác nên gọi điện trước. Trước khi vào thì gõ cửa, gặp người già phải chào hỏi trước. Đều là việc nhỏ nhưng khiến người ta thấy bạn rất lịch sự."
    ],
    "qs": [
     {
      "id": "n57-6-c1",
      "q": "这 段 话 主要 说 什么？|zhè duàn huà zhǔyào shuō shénme?|Đoạn này chủ yếu nói về gì?",
      "o": [
       "做客 的 礼貌|zuòkè de lǐmào",
       "怎么 打电话|zěnme dǎdiànhuà",
       "老人 的 生活|lǎorén de shēnghuó",
       "怎么 道歉|zěnme dàoqiàn"
      ],
      "e": 0,
      "x": {
       "y": "Cả đoạn nêu những việc lịch sự khi đến nhà người khác.",
       "n": [
        "Gọi điện chỉ là một ví dụ.",
        "Người già chỉ được nhắc trong một ví dụ.",
        "Đoạn không nói đến xin lỗi."
       ],
       "g": "敲 = gõ · 打招呼 = chào hỏi · 对方 = đối phương · 礼貌 = lịch sự"
      }
     }
    ]
   }
  ]
 },
 "58": {
  "texts": [
   {
    "id": "n58-1",
    "d": "hoi",
    "lines": [
     "A|明天 晚上 的 聚会， 你 邀请 小文 了 吗？|míngtiān wǎnshang de jùhuì, nǐ yāoqǐng Xiǎo Wén le ma?|Buổi tụ họp tối mai, cậu mời Tiểu Văn chưa?",
     "B|邀请 了， 不过 她 要 跟 男朋友 约会， 来 不 了。|yāoqǐng le, búguò tā yào gēn nánpéngyou yuēhuì, lái bu liǎo.|Mời rồi, nhưng cô ấy có hẹn với bạn trai, không đến được."
    ],
    "qs": [
     {
      "id": "n58-1-c1",
      "q": "小文 明天 晚上 要 做 什么？|Xiǎo Wén míngtiān wǎnshang yào zuò shénme?|Tối mai Tiểu Văn làm gì?",
      "o": [
       "约会|yuēhuì",
       "参加 聚会|cānjiā jùhuì",
       "上班|shàngbān",
       "看 爸爸 妈妈|kàn bàba māma"
      ],
      "e": 1,
      "x": {
       "y": "Người kia nói 她要跟男朋友约会.",
       "n": [
        "Tiểu Văn không đến được.",
        "Không ai nhắc đến đi làm.",
        "Không ai nhắc đến thăm bố mẹ."
       ],
       "g": "聚会 = tụ họp · 邀请 = mời · 约会 = hẹn hò"
      }
     }
    ]
   },
   {
    "id": "n58-2",
    "d": "hoi",
    "lines": [
     "A|祝贺 你们 俩 结婚！ 这 是 我 的 红包。|zhùhè nǐmen liǎ jiéhūn! zhè shì wǒ de hóngbāo.|Chúc mừng hai bạn kết hôn! Đây là phong bì mừng của mình.",
     "B|太 客气 了！ 快 请坐， 喝 杯 酒。|tài kèqi le! kuài qǐngzuò, hē bēi jiǔ.|Khách sáo quá! Mời ngồi, uống ly rượu nhé."
    ],
    "qs": [
     {
      "id": "n58-2-c1",
      "q": "他们 可能 在 哪儿？|tāmen kěnéng zài nǎr?|Họ có thể đang ở đâu?",
      "o": [
       "饭店 里|fàndiàn li",
       "公司 会议 上|gōngsī huìyì shang",
       "医院 里|yīyuàn li",
       "机场|jīchǎng"
      ],
      "e": 0,
      "x": {
       "y": "Mừng cưới 祝贺你们俩结婚, đưa phong bì và mời uống rượu: đây là tiệc cưới, thường tổ chức ở nhà hàng.",
       "n": [
        "Ở cuộc họp không ai mừng phong bì cưới.",
        "Không có gì cho thấy đang ở bệnh viện.",
        "Không ai nhắc đến máy bay."
       ],
       "g": "祝贺 = chúc mừng · 俩 = hai · 红包 = lì xì"
      }
     }
    ]
   },
   {
    "id": "n58-3",
    "d": "hoi",
    "lines": [
     "A|这个 笑话 太 有意思 了， 你 是 从 哪儿 看来 的？|zhège xiàohua tài yǒuyìsi le, nǐ shì cóng nǎr kànlái de?|Truyện cười này hài quá, cậu đọc ở đâu thế?",
     "B|大明 告诉 我 的， 他 这个 人 特别 幽默。|Dàmíng gàosu wǒ de, tā zhège rén tèbié yōumò.|Đại Minh kể cho mình, cậu ấy hài hước lắm.",
     "A|是 啊， 聚餐 的 时候 有 他， 大家 都 很 高兴。|shì a, jùcān de shíhou yǒu tā, dàjiā dōu hěn gāoxìng.|Ừ, bữa ăn nào có cậu ấy mọi người cũng vui.",
     "B|那 下次 我们 也 约 他 吧。|nà xiàcì wǒmen yě yuē tā ba.|Vậy lần sau mình cũng hẹn cậu ấy nhé."
    ],
    "qs": [
     {
      "id": "n58-3-c1",
      "q": "大明 这个 人 怎么样？|Dàmíng zhège rén zěnmeyàng?|Đại Minh là người thế nào?",
      "o": [
       "很 幽默|hěn yōumò",
       "很 安静|hěn ānjìng",
       "很 浪漫|hěn làngmàn",
       "爱 生气|ài shēngqì"
      ],
      "e": 1,
      "x": {
       "y": "Người kia nói 他这个人特别幽默.",
       "n": [
        "Có Đại Minh thì bữa ăn rất vui.",
        "Không ai nói Đại Minh lãng mạn.",
        "Không ai nói Đại Minh hay giận."
       ],
       "g": "笑话 = truyện cười · 幽默 = hài hước · 聚餐 = ăn uống chung · 约 = hẹn"
      }
     }
    ]
   },
   {
    "id": "n58-4",
    "d": "hoi",
    "lines": [
     "A|毕业 以后 你 跟 同学 还 联系 吗？|bìyè yǐhòu nǐ gēn tóngxué hái liánxì ma?|Tốt nghiệp rồi cậu còn liên lạc với bạn học không?",
     "B|联系， 我们 每 年 春天 聚 一 次。|liánxì, wǒmen měi nián chūntiān jù yí cì.|Còn, mỗi mùa xuân bọn mình tụ tập một lần.",
     "A|今年 去 哪儿？|jīnnián qù nǎr?|Năm nay đi đâu?",
     "B|还 在 讨论， 有 人 想 去 爬 山， 有 人 想 去 海 边。|hái zài tǎolùn, yǒu rén xiǎng qù pá shān, yǒu rén xiǎng qù hǎi biān.|Vẫn đang bàn, người thì muốn leo núi, người thì muốn ra biển."
    ],
    "qs": [
     {
      "id": "n58-4-c1",
      "q": "他们 多 久 聚 一 次？|tāmen duō jiǔ jù yí cì?|Bao lâu họ tụ tập một lần?",
      "o": [
       "一 年 一 次|yì nián yí cì",
       "一 个 月 一 次|yí ge yuè yí cì",
       "半年 一 次|bànnián yí cì",
       "两 年 一 次|liǎng nián yí cì"
      ],
      "e": 1,
      "x": {
       "y": "Người kia nói 我们每年春天聚一次.",
       "n": [
        "Người kia nói mỗi năm một lần.",
        "Người kia chỉ nhắc mùa xuân.",
        "Người kia nói 每年."
       ],
       "g": "联系 = liên hệ · 聚 = tụ họp · 讨论 = thảo luận"
      }
     }
    ]
   },
   {
    "id": "n58-5",
    "d": "cau",
    "lines": [
     "|友谊 需要 时间。 真正 的 朋友 不 一定 天 天 见面， 但是 遇到 问题 的 时候， 你 可以 跟 他 商量。 高兴 的 时候， 他 会 为 你 庆祝。|yǒuyì xūyào shíjiān. zhēnzhèng de péngyou bù yídìng tiān tiān jiànmiàn, dànshì yùdào wèntí de shíhou, nǐ kěyǐ gēn tā shāngliang. gāoxìng de shíhou, tā huì wèi nǐ qìngzhù.|Tình bạn cần thời gian. Bạn thật sự không nhất thiết ngày nào cũng gặp, nhưng khi gặp vấn đề bạn có thể bàn với họ; khi vui, họ sẽ mừng cho bạn."
    ],
    "qs": [
     {
      "id": "n58-5-c1",
      "q": "真正 的 朋友 会 怎么样？|zhēnzhèng de péngyou huì zěnmeyàng?|Bạn thật sự sẽ thế nào?",
      "o": [
       "为 你 庆祝|wèi nǐ qìngzhù",
       "天 天 跟 你 见面|tiān tiān gēn nǐ jiànmiàn",
       "常常 送 礼物|chángcháng sòng lǐwù",
       "总是 同意 你|zǒngshì tóngyì nǐ"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 高兴的时候，他会为你庆祝.",
       "n": [
        "Đoạn nói không nhất thiết ngày nào cũng gặp.",
        "Đoạn không nhắc đến quà.",
        "Đoạn không nói vậy."
       ],
       "g": "友谊 = tình hữu nghị · 商量 = bàn bạc · 庆祝 = chúc mừng"
      }
     }
    ]
   },
   {
    "id": "n58-6",
    "d": "cau",
    "lines": [
     "|下 星期 六 是 爷爷 八 十 岁 生日， 我们 打算 请 大家 一起 聚餐。 我 打电话 邀请 大家， 哥哥 去 找 饭店， 妹妹 准备 蛋糕。|xià xīngqī liù shì yéye bāshí suì shēngrì, wǒmen dǎsuàn qǐng dàjiā yìqǐ jùcān. wǒ dǎdiànhuà yāoqǐng dàjiā, gēge qù zhǎo fàndiàn, mèimei zhǔnbèi dàngāo.|Thứ bảy tuần sau là sinh nhật tám mươi tuổi của ông, chúng tôi định mời mọi người cùng ăn uống. Tôi gọi điện mời, anh trai đi tìm nhà hàng, em gái chuẩn bị bánh kem."
    ],
    "qs": [
     {
      "id": "n58-6-c1",
      "q": "妹妹 做 什么？|mèimei zuò shénme?|Em gái làm gì?",
      "o": [
       "准备 蛋糕|zhǔnbèi dàngāo",
       "找 饭店|zhǎo fàndiàn",
       "打电话|dǎdiànhuà",
       "做饭|zuòfàn"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 妹妹准备蛋糕.",
       "n": [
        "Đó là việc của anh trai.",
        "Đó là việc của người nói.",
        "Họ ăn ở nhà hàng."
       ],
       "g": "聚餐 = ăn uống chung · 邀请 = mời"
      }
     }
    ]
   }
  ]
 },
 "59": {
  "texts": [
   {
    "id": "n59-1",
    "d": "hoi",
    "lines": [
     "A|这个 汤 怎么 这么 咸？|zhège tāng zěnme zhème xián?|Canh này sao mặn thế?",
     "B|我 放 了 两 次 盐， 再 加 一点儿 水 吧。|wǒ fàngle liǎng cì yán, zài jiā yìdiǎnr shuǐ ba.|Mình cho muối hai lần, thêm ít nước vào đi."
    ],
    "qs": [
     {
      "id": "n59-1-c1",
      "q": "汤 为什么 咸？|tāng wèishénme xián?|Vì sao canh mặn?",
      "o": [
       "放 了 两 次 盐|fàngle liǎng cì yán",
       "水 太 多|shuǐ tài duō",
       "没 放 油|méi fàng yóu",
       "西红柿 太 酸|xīhóngshì tài suān"
      ],
      "e": 1,
      "x": {
       "y": "Người kia nói 我放了两次盐.",
       "n": [
        "Thiếu nước, nên mới phải thêm.",
        "Không ai nhắc đến dầu.",
        "Không ai nhắc đến cà chua."
       ],
       "g": "汤 = canh · 咸 = mặn · 盐 = muối"
      }
     }
    ]
   },
   {
    "id": "n59-2",
    "d": "hoi",
    "lines": [
     "A|你 喝 白酒 还是 葡萄酒？|nǐ hē báijiǔ háishi pútaojiǔ?|Anh uống rượu trắng hay rượu vang?",
     "B|我 开车 来 的， 给 我 一 杯 果汁 就 行。|wǒ kāichē lái de, gěi wǒ yì bēi guǒzhī jiù xíng.|Tôi lái xe đến, cho tôi ly nước ép là được."
    ],
    "qs": [
     {
      "id": "n59-2-c1",
      "q": "说话 人 想 喝 什么？|shuōhuà rén xiǎng hē shénme?|Người trả lời muốn uống gì?",
      "o": [
       "果汁|guǒzhī",
       "白酒|báijiǔ",
       "葡萄酒|pútaojiǔ",
       "汽水|qìshuǐ"
      ],
      "e": 1,
      "x": {
       "y": "Người ấy nói 给我一杯果汁就行.",
       "n": [
        "Người ấy lái xe nên không uống rượu.",
        "Người ấy lái xe nên không uống rượu.",
        "Không ai nhắc đến nước ngọt."
       ],
       "g": "白酒 = rượu trắng · 葡萄酒 = rượu vang · 果汁 = nước ép"
      }
     }
    ]
   },
   {
    "id": "n59-3",
    "d": "hoi",
    "lines": [
     "A|早上 你 吃 饼干 了 吗？|zǎoshang nǐ chī bǐnggān le ma?|Sáng nay con ăn bánh quy chưa?",
     "B|吃 了， 还 喝 了 一 杯 酸奶。|chī le, hái hēle yì bēi suānnǎi.|Ăn rồi ạ, còn uống một cốc sữa chua.",
     "A|这 哪儿 够 啊？ 再 吃 个 馒头 吧。|zhè nǎr gòu a? zài chī ge mántou ba.|Thế làm sao đủ? Ăn thêm cái màn thầu đi.",
     "B|不 吃 了， 来不及 了， 我 要 迟到 了。|bù chī le, láibují le, wǒ yào chídào le.|Con không ăn nữa, không kịp rồi, con muộn mất."
    ],
    "qs": [
     {
      "id": "n59-3-c1",
      "q": "说话 人 为什么 不 吃 馒头？|shuōhuà rén wèishénme bù chī mántou?|Vì sao người con không ăn màn thầu?",
      "o": [
       "要 迟到 了|yào chídào le",
       "已经 饱 了|yǐjīng bǎo le",
       "不 喜欢 馒头|bù xǐhuan mántou",
       "馒头 太 冷|mántou tài lěng"
      ],
      "e": 3,
      "x": {
       "y": "Người con nói 来不及了，我要迟到了.",
       "n": [
        "Người con không nói đã no.",
        "Người con không nói không thích.",
        "Không ai nói màn thầu nguội."
       ],
       "g": "饼干 = bánh quy · 酸奶 = sữa chua · 够 = đủ · 馒头 = bánh bao hấp"
      }
     }
    ]
   },
   {
    "id": "n59-4",
    "d": "hoi",
    "lines": [
     "A|你 做 的 烤 鱼 真 香， 是 怎么 做 的？|nǐ zuò de kǎo yú zhēn xiāng, shì zěnme zuò de?|Cá nướng cậu làm thơm thật, làm thế nào vậy?",
     "B|先 放 一点儿 油 和 盐， 烤 二 十 分钟 就 行。|xiān fàng yìdiǎnr yóu hé yán, kǎo èrshí fēnzhōng jiù xíng.|Cho ít dầu và muối trước, nướng hai mươi phút là được.",
     "A|要 不要 放 辣 的？|yào búyào fàng là de?|Có cần cho cay không?",
     "B|我 不 放， 因为 孩子 们 也 吃。|wǒ bú fàng, yīnwèi háizimen yě chī.|Mình không cho, vì bọn trẻ cũng ăn."
    ],
    "qs": [
     {
      "id": "n59-4-c1",
      "q": "说话 人 为什么 不 放 辣 的？|shuōhuà rén wèishénme bú fàng là de?|Vì sao người ấy không cho cay?",
      "o": [
       "孩子 也 吃|háizi yě chī",
       "自己 不 爱 吃 辣|zìjǐ bú ài chī là",
       "家里 没有 了|jiālǐ méiyǒu le",
       "会 变 苦|huì biàn kǔ"
      ],
      "e": 3,
      "x": {
       "y": "Người ấy nói 因为孩子们也吃.",
       "n": [
        "Người ấy không nói về mình.",
        "Người ấy không nói hết.",
        "Không ai nhắc đến vị đắng."
       ],
       "g": "烤 = nướng · 香 = thơm · 油 = dầu · 盐 = muối"
      }
     }
    ]
   },
   {
    "id": "n59-5",
    "d": "cau",
    "lines": [
     "|西红柿 鸡蛋 汤 很 简单。 先 把 西红柿 放 在 油 里， 等 有 香 味 了 再 加 水， 水 开 了 以后 放 鸡蛋， 最后 加 一点儿 盐。 要是 喜欢 酸 一点儿， 可以 多 放 一 个 西红柿。|xīhóngshì jīdàn tāng hěn jiǎndān. xiān bǎ xīhóngshì fàng zài yóu li, děng yǒu xiāng wèile zài jiā shuǐ, shuǐ kāile yǐhòu fàng jīdàn, zuìhòu jiā yìdiǎnr yán. yàoshi xǐhuan suān yìdiǎnr, kěyǐ duō fàng yí ge xīhóngshì.|Canh cà chua trứng rất đơn giản. Cho cà chua vào dầu trước, thơm rồi thêm nước, nước sôi thì cho trứng, cuối cùng thêm chút muối. Nếu thích chua hơn có thể cho thêm một quả cà chua."
    ],
    "qs": [
     {
      "id": "n59-5-c1",
      "q": "最后 放 什么？|zuìhòu fàng shénme?|Cuối cùng cho gì vào?",
      "o": [
       "盐|yán",
       "鸡蛋|jīdàn",
       "水|shuǐ",
       "油|yóu"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 最后加一点儿盐.",
       "n": [
        "Trứng cho vào khi nước sôi, trước muối.",
        "Nước thêm vào sau khi cà chua thơm.",
        "Dầu dùng ngay từ đầu."
       ],
       "g": "西红柿 = cà chua · 汤 = canh · 油 = dầu · 香 = thơm"
      }
     }
    ]
   },
   {
    "id": "n59-6",
    "d": "cau",
    "lines": [
     "|不同 地方 的 人 口 味 不 一样。 有的 地方 喜欢 吃 甜 的， 有的 地方 每天 离 不 开 辣 的。 我 家 在 北方， 菜 的 味道 比较 咸， 做 菜 用 的 盐 也 多。 医生 说 吃 得 太 咸 对 身体 不 好， 每天 至少 要 喝 八 杯 水。|bùtóng dìfang de rén kǒu wèi bù yíyàng. yǒude dìfang xǐhuan chī tián de, yǒude dìfang měitiān lí bù kāi là de. wǒ jiā zài běifāng, cài de wèidào bǐjiào xián, zuò cài yòng de yán yě duō. yīshēng shuō chī de tài xián duì shēntǐ bù hǎo, měitiān zhìshǎo yào hē bā bēi shuǐ.|Người ở mỗi nơi có khẩu vị khác nhau. Có nơi thích ăn ngọt, có nơi ngày nào cũng không thể thiếu cay. Nhà tôi ở miền bắc, món ăn hơi mặn, nấu ăn dùng nhiều muối. Bác sĩ nói ăn mặn quá không tốt cho sức khỏe, mỗi ngày ít nhất phải uống tám cốc nước."
    ],
    "qs": [
     {
      "id": "n59-6-c1",
      "q": "说话 人 家里 的 菜 怎么样？|shuōhuà rén jiālǐ de cài zěnmeyàng?|Món ăn nhà người nói thế nào?",
      "o": [
       "比较 咸|bǐjiào xián",
       "很 甜|hěn tián",
       "很 辣|hěn là",
       "没有 味道|méiyǒu wèidào"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 菜的味道比较咸.",
       "n": [
        "Đó là nơi khác.",
        "Đó là nơi khác.",
        "Đoạn nói món ăn hơi mặn."
       ],
       "g": "味 = vị · 辣 = cay · 味道 = mùi vị · 咸 = mặn"
      }
     }
    ]
   }
  ]
 },
 "60": {
  "texts": [
   {
    "id": "n60-1",
    "d": "hoi",
    "lines": [
     "A|欢迎 欢迎， 请问 几 位？|huānyíng huānyíng, qǐngwèn jǐ wèi?|Kính chào quý khách, xin hỏi mấy người ạ?",
     "B|四 位， 有 没有 离 窗户 近 的 座位？|sì wèi, yǒu méiyǒu lí chuānghu jìn de zuòwèi?|Bốn người, có chỗ gần cửa sổ không?"
    ],
    "qs": [
     {
      "id": "n60-1-c1",
      "q": "他们 可能 在 哪儿？|tāmen kěnéng zài nǎr?|Họ có thể đang ở đâu?",
      "o": [
       "餐厅|cāntīng",
       "图书馆|túshūguǎn",
       "银行|yínháng",
       "教室|jiàoshì"
      ],
      "e": 0,
      "x": {
       "y": "Câu 请问几位 là nhân viên nhà hàng hỏi khách.",
       "n": [
        "Thư viện không hỏi 几位.",
        "Ngân hàng không xếp chỗ theo nhóm.",
        "Lớp học không có phục vụ đón khách."
       ],
       "g": "座位 = chỗ ngồi"
      }
     }
    ]
   },
   {
    "id": "n60-2",
    "d": "hoi",
    "lines": [
     "A|今天 我 请客， 你 随便 点。|jīntiān wǒ qǐngkè, nǐ suíbiàn diǎn.|Hôm nay tôi mời, bạn gọi món tùy thích.",
     "B|那 我 要 一 份 饺子 和 一 碗 汤， 点 多 了 吃 不 完。|nà wǒ yào yí fèn jiǎozi hé yì wǎn tāng, diǎn duōle chī bu wán.|Vậy cho tôi một phần sủi cảo và một bát canh, gọi nhiều ăn không hết."
    ],
    "qs": [
     {
      "id": "n60-2-c1",
      "q": "说话 人 点 了 什么？|shuōhuà rén diǎnle shénme?|Người ấy gọi món gì?",
      "o": [
       "饺子 和 汤|jiǎozi hé tāng",
       "米饭 和 鱼|mǐfàn hé yú",
       "面条儿|miàntiáor",
       "只要 汤|zhǐyào tāng"
      ],
      "e": 1,
      "x": {
       "y": "Người ấy nói 我要一份饺子和一碗汤.",
       "n": [
        "Không ai nhắc đến cơm và cá.",
        "Không ai nhắc đến mì.",
        "Người ấy gọi cả sủi cảo."
       ],
       "g": "随便 = tùy ý · 份 = phần, suất"
      }
     }
    ]
   },
   {
    "id": "n60-3",
    "d": "hoi",
    "lines": [
     "A|服务员， 结账。|fúwùyuán, jiézhàng.|Phục vụ ơi, tính tiền.",
     "B|好 的， 一共 两 百 六， 您 怎么 支付？|hǎo de, yígòng liǎng bǎi liù, nín zěnme zhīfù?|Vâng, tổng cộng hai trăm sáu mươi, anh thanh toán thế nào ạ?",
     "A|扫码。 这儿 的 厨师 做 菜 真 好吃。|sǎomǎ. zhèr de chúshī zuò cài zhēn hǎochī.|Quét mã. Đầu bếp ở đây nấu ngon thật.",
     "B|谢谢！ 这 是 送 您 的 月饼， 欢迎 下次 再 来。|xièxie! zhè shì sòng nín de yuèbing, huānyíng xiàcì zài lái.|Cảm ơn anh! Đây là bánh trung thu tặng anh, mong anh lại đến."
    ],
    "qs": [
     {
      "id": "n60-3-c1",
      "q": "餐厅 送 了 什么？|cāntīng sòngle shénme?|Nhà hàng tặng gì?",
      "o": [
       "月饼|yuèbing",
       "茶叶|cháyè",
       "果汁|guǒzhī",
       "饼干|bǐnggān"
      ],
      "e": 3,
      "x": {
       "y": "Nhân viên nói 这是送您的月饼.",
       "n": [
        "Không ai nhắc đến trà.",
        "Không ai nhắc đến nước ép.",
        "Không ai nhắc đến bánh quy."
       ],
       "g": "结账 = thanh toán · 厨师 = đầu bếp · 月饼 = bánh trung thu · 餐厅 = nhà hàng"
      }
     }
    ]
   },
   {
    "id": "n60-4",
    "d": "hoi",
    "lines": [
     "A|中午 吃 什么？ 又 是 快餐？|zhōngwǔ chī shénme? yòu shì kuàicān?|Trưa ăn gì? Lại đồ ăn nhanh à?",
     "B|我 不 想 吃 快餐 了， 公司 对面 开 了 一 家 中 餐厅。|wǒ bù xiǎng chī kuàicān le, gōngsī duìmiàn kāile yì jiā zhōng cāntīng.|Mình không muốn ăn đồ nhanh nữa, đối diện công ty mới mở một quán món Trung.",
     "A|贵 不 贵？|guì bu guì?|Có đắt không?",
     "B|午餐 便宜， 三 十 块 钱 一 份， 还 送 小吃。|wǔcān piányi, sānshí kuài qián yí fèn, hái sòng xiǎochī.|Bữa trưa rẻ, ba mươi tệ một suất, còn tặng đồ ăn vặt."
    ],
    "qs": [
     {
      "id": "n60-4-c1",
      "q": "他们 可能 去 哪儿 吃 午餐？|tāmen kěnéng qù nǎr chī wǔcān?|Họ có thể đi ăn trưa ở đâu?",
      "o": [
       "公司 对面 的 餐厅|gōngsī duìmiàn de cāntīng",
       "快餐 店|kuàicān diàn",
       "家里|jiālǐ",
       "公司 食堂|gōngsī shítáng"
      ],
      "e": 1,
      "x": {
       "y": "Người kia nói 公司对面开了一家中餐厅.",
       "n": [
        "Người kia không muốn ăn đồ nhanh nữa.",
        "Không ai nói về nhà ăn.",
        "Không ai nhắc đến nhà ăn công ty."
       ],
       "g": "快餐 = đồ ăn nhanh · 餐厅 = nhà hàng · 午餐 = bữa trưa · 份 = phần, suất"
      }
     }
    ]
   },
   {
    "id": "n60-5",
    "d": "cau",
    "lines": [
     "|早餐 很 重要， 但是 很 多 年轻 人 为了 多 睡 一会儿， 常常 不 吃 早餐， 等到 中午 才 吃 第 一 顿 饭。 这样 对 身体 不 好。 早上 吃 一 片 面包， 喝 一 杯 牛奶， 只要 十 分钟。|zǎocān hěn zhòngyào, dànshì hěn duō niánqīng rén wèile duō shuì yíhuìr, chángcháng bù chī zǎocān, děngdào zhōngwǔ cái chī dì yī dùn fàn. zhèyàng duì shēntǐ bù hǎo. zǎoshang chī yí piàn miànbāo, hē yì bēi niúnǎi, zhǐyào shí fēnzhōng.|Bữa sáng rất quan trọng, nhưng nhiều người trẻ vì muốn ngủ thêm nên thường không ăn sáng, đợi đến trưa mới ăn bữa đầu tiên. Như vậy không tốt cho sức khỏe. Sáng ăn một lát bánh mì, uống một cốc sữa, chỉ mất mười phút."
    ],
    "qs": [
     {
      "id": "n60-5-c1",
      "q": "很 多 年轻 人 为什么 不 吃 早餐？|hěn duō niánqīng rén wèishénme bù chī zǎocān?|Vì sao nhiều người trẻ không ăn sáng?",
      "o": [
       "想 多 睡 一会儿|xiǎng duō shuì yíhuìr",
       "觉得 太 贵|juéde tài guì",
       "不 会 做饭|bú huì zuòfàn",
       "想 变 瘦|xiǎng biàn shòu"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 为了多睡一会儿，常常不吃早餐.",
       "n": [
        "Đoạn không nói đến giá.",
        "Đoạn không nói vậy.",
        "Đoạn không nhắc đến giảm cân."
       ],
       "g": "早餐 = bữa sáng · 等到 = đợi đến khi · 顿 = bữa, trận · 片 = miếng, lát"
      }
     }
    ]
   },
   {
    "id": "n60-6",
    "d": "cau",
    "lines": [
     "|这 家 茶叶 店 开 了 三 十 年， 店 里 的 茶叶 很 丰富， 有 红茶、 绿茶， 还有 花 茶。 顾客 可以 先 坐 下来 喝 一 杯， 觉得 好 喝 再 买。 所以， 每天 都 有 不 少 顾客 来。|zhè jiā cháyè diàn kāile sānshí nián, diàn li de cháyè hěn fēngfù, yǒu hóngchá, lǜchá, háiyǒu huā chá. gùkè kěyǐ xiān zuò xiàlái hē yì bēi, juéde hǎo hē zài mǎi. suǒyǐ, měitiān dōu yǒu bù shǎo gùkè lái.|Tiệm trà này mở đã ba mươi năm, trà rất phong phú, có hồng trà, trà xanh, còn có trà hoa. Khách có thể ngồi xuống uống thử một cốc, thấy ngon mới mua. Vì vậy ngày nào cũng có khá nhiều khách đến."
    ],
    "qs": [
     {
      "id": "n60-6-c1",
      "q": "顾客 在 这 家 店 可以 先 做 什么？|gùkè zài zhè jiā diàn kěyǐ xiān zuò shénme?|Ở tiệm này khách có thể làm gì trước?",
      "o": [
       "喝 一 杯 茶|hē yì bēi chá",
       "吃 月饼|chī yuèbing",
       "学 做 茶|xué zuò chá",
       "见 厨师|jiàn chúshī"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 顾客可以先坐下来喝一杯，觉得好喝再买.",
       "n": [
        "Đoạn không nhắc đến bánh trung thu.",
        "Đoạn không nói vậy.",
        "Đoạn không nhắc đến đầu bếp."
       ],
       "g": "茶叶 = lá trà · 丰富 = phong phú · 顾客 = khách hàng"
      }
     }
    ]
   }
  ]
 },
 "61": {
  "texts": [
   {
    "id": "n61-1",
    "d": "hoi",
    "lines": [
     "A|大夫， 我 咳嗽 三 天 了， 头 也 很 痛。|dàifu, wǒ késou sān tiān le, tóu yě hěn tòng.|Bác sĩ, tôi ho ba ngày rồi, đầu cũng đau lắm.",
     "B|先 去 查 一下 体温， 护士 在 那边。|xiān qù chá yíxià tǐwēn, hùshi zài nàbian.|Đi đo nhiệt độ trước đã, y tá ở bên kia."
    ],
    "qs": [
     {
      "id": "n61-1-c1",
      "q": "说话 人 要 先 做 什么？|shuōhuà rén yào xiān zuò shénme?|Người bệnh phải làm gì trước?",
      "o": [
       "查 体温|chá tǐwēn",
       "打针|dǎzhēn",
       "住院|zhùyuàn",
       "买 药|mǎi yào"
      ],
      "e": 1,
      "x": {
       "y": "Bác sĩ nói 先去查一下体温.",
       "n": [
        "Bác sĩ chưa bảo tiêm.",
        "Bác sĩ không nói phải nằm viện.",
        "Bác sĩ chưa kê thuốc."
       ],
       "g": "大夫 = bác sĩ · 咳嗽 = ho · 痛 = đau · 体温 = nhiệt độ cơ thể"
      }
     }
    ]
   },
   {
    "id": "n61-2",
    "d": "hoi",
    "lines": [
     "A|你 的 胳膊 怎么 受伤 了？|nǐ de gēbo zěnme shòushāng le?|Cánh tay cậu sao bị thương thế?",
     "B|昨天 踢 球 的 时候 受伤 了， 不 严重。|zuótiān tī qiú de shíhou shòushāng le, bù yánzhòng.|Bị hôm qua lúc đá bóng, không nặng đâu."
    ],
    "qs": [
     {
      "id": "n61-2-c1",
      "q": "说话 人 哪儿 受伤 了？|shuōhuà rén nǎr shòushāng le?|Người ấy bị thương ở đâu?",
      "o": [
       "胳膊|gēbo",
       "鼻子|bízi",
       "腿|tuǐ",
       "肚子|dùzi"
      ],
      "e": 0,
      "x": {
       "y": "Người kia hỏi 你的胳膊怎么受伤了？",
       "n": [
        "Không ai nhắc đến mũi.",
        "Đá bóng nhưng bị thương ở tay.",
        "Không ai nhắc đến bụng."
       ],
       "g": "胳膊 = cánh tay · 受伤 = bị thương · 严重 = nghiêm trọng"
      }
     }
    ]
   },
   {
    "id": "n61-3",
    "d": "hoi",
    "lines": [
     "A|你 怎么 没 吃 晚饭？|nǐ zěnme méi chī wǎnfàn?|Sao con không ăn cơm tối?",
     "B|我 肚子 很 难受， 不 想 吃。|wǒ dùzi hěn nánshòu, bù xiǎng chī.|Con khó chịu trong bụng, không muốn ăn.",
     "A|是不是 中午 吃 得 太 多 了？|shìbushì zhōngwǔ chī de tài duō le?|Có phải trưa ăn nhiều quá không?",
     "B|不 是， 我 喝 了 一 大 杯 冰 咖啡。|bú shì, wǒ hēle yí dà bēi bīng kāfēi.|Không ạ, con uống một cốc cà phê đá to."
    ],
    "qs": [
     {
      "id": "n61-3-c1",
      "q": "说话 人 为什么 肚子 难受？|shuōhuà rén wèishénme dùzi nánshòu?|Vì sao người con khó chịu trong bụng?",
      "o": [
       "喝 了 冰 咖啡|hēle bīng kāfēi",
       "中午 吃 多 了|zhōngwǔ chī duō le",
       "晚饭 不 好吃|wǎnfàn bù hǎochī",
       "着急 了|zháojí le"
      ],
      "e": 3,
      "x": {
       "y": "Người con nói 我喝了一大杯冰咖啡.",
       "n": [
        "Người con trả lời 不是.",
        "Người con chưa ăn cơm tối.",
        "Không ai nhắc đến sốt ruột."
       ],
       "g": "肚子 = bụng · 难受 = khó chịu"
      }
     }
    ]
   },
   {
    "id": "n61-4",
    "d": "hoi",
    "lines": [
     "A|你 去 体检 了 吗？|nǐ qù tǐjiǎn le ma?|Cậu đi khám sức khỏe chưa?",
     "B|去 了， 医生 说 我 太 胖 了。|qù le, yīshēng shuō wǒ tài pàng le.|Đi rồi, bác sĩ bảo mình béo quá.",
     "A|那 你 要 多 运动， 少 吃 甜 的。|nà nǐ yào duō yùndòng, shǎo chī tián de.|Vậy cậu phải vận động nhiều, ăn ít đồ ngọt.",
     "B|还 不 能 吸 烟， 这个 对 我 来 说 最 难。|hái bù néng xī yān, zhège duì wǒ lái shuō zuì nán.|Còn không được hút thuốc, cái này với mình là khó nhất."
    ],
    "qs": [
     {
      "id": "n61-4-c1",
      "q": "对 说话 人 来 说， 什么 最 难？|duì shuōhuà rén lái shuō, shénme zuì nán?|Với người ấy, điều gì khó nhất?",
      "o": [
       "不 吸 烟|bù xī yān",
       "多 运动|duō yùndòng",
       "少 吃 甜 的|shǎo chī tián de",
       "早 睡觉|zǎo shuìjiào"
      ],
      "e": 3,
      "x": {
       "y": "Người ấy nói 还不能吸烟，这个对我来说最难.",
       "n": [
        "Đó là lời khuyên của người kia.",
        "Đó là lời khuyên của người kia.",
        "Không ai nhắc đến ngủ sớm."
       ],
       "g": "体检 = khám sức khỏe · 吸 = hút · 烟 = thuốc lá"
      }
     }
    ]
   },
   {
    "id": "n61-5",
    "d": "cau",
    "lines": [
     "|天气 热 的 时候， 出 汗 很 多， 应该 及时 喝 水。 如果 觉得 头痛、 难受， 就 要 马 上去 安静、 凉快 的 地方 休息。 要是 还 不 舒服， 就 去 医院。|tiānqì rè de shíhou, chū hàn hěn duō, yīnggāi jíshí hē shuǐ. rúguǒ juéde tóutòng, nánshòu, jiù yào mǎ shàngqù ānjìng, liángkuai de dìfang xiūxi. yàoshi hái bù shūfu, jiù qù yīyuàn.|Khi trời nóng ra nhiều mồ hôi, nên uống nước kịp thời. Nếu thấy đau đầu, khó chịu thì phải đến ngay chỗ yên tĩnh, mát mẻ nghỉ ngơi. Nếu vẫn khó chịu thì đi bệnh viện."
    ],
    "qs": [
     {
      "id": "n61-5-c1",
      "q": "天气 热 的 时候 应该 做 什么？|tiānqì rè de shíhou yīnggāi zuò shénme?|Trời nóng nên làm gì?",
      "o": [
       "及时 喝 水|jíshí hē shuǐ",
       "多 吃 水果|duō chī shuǐguǒ",
       "马上 打针|mǎshàng dǎzhēn",
       "一直 运动|yìzhí yùndòng"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 出汗很多，应该及时喝水.",
       "n": [
        "Đoạn không nhắc đến trái cây.",
        "Đoạn chỉ nói đi viện nếu vẫn khó chịu.",
        "Đoạn khuyên nghỉ ngơi."
       ],
       "g": "汗 = mồ hôi · 及时 = kịp thời · 头痛 = đau đầu · 难受 = khó chịu"
      }
     }
    ]
   },
   {
    "id": "n61-6",
    "d": "cau",
    "lines": [
     "|我 女儿 最 怕 打针。 每 次 去 医院， 还 没 看见 护士， 她 就 开始 哭。 这 次 护士 给 她 讲 了 一 个 故事， 故事 还 没 讲 完， 打针 就 结束 了。 女儿 说： 一点儿 也 不 痛。|wǒ nǚ'ér zuì pà dǎzhēn. měi cì qù yīyuàn, hái méi kànjiàn hùshi, tā jiù kāishǐ kū. zhè cì hùshi gěi tā jiǎngle yí ge gùshi, gùshi hái méi jiǎng wán, dǎzhēn jiù jiéshù le. nǚ'ér shuō: yìdiǎnr yě bú tòng.|Con gái tôi sợ nhất là tiêm. Lần nào đi bệnh viện, chưa thấy y tá là con đã khóc. Lần này y tá kể cho con một câu chuyện, chưa kể xong thì đã tiêm xong. Con gái nói: chẳng đau chút nào."
    ],
    "qs": [
     {
      "id": "n61-6-c1",
      "q": "护士 为 孩子 做 了 什么？|hùshi wèi háizi zuòle shénme?|Y tá đã làm gì cho đứa bé?",
      "o": [
       "讲 故事|jiǎng gùshi",
       "送 礼物|sòng lǐwù",
       "唱歌|chànggē",
       "给 糖 吃|gěi táng chī"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 护士给她讲了一个故事.",
       "n": [
        "Đoạn không nhắc đến quà.",
        "Đoạn không nhắc đến hát.",
        "Đoạn không nhắc đến kẹo."
       ],
       "g": "打针 = tiêm · 护士 = y tá · 痛 = đau"
      }
     }
    ]
   }
  ]
 },
 "62": {
  "texts": [
   {
    "id": "n62-1",
    "d": "hoi",
    "lines": [
     "A|都 十 点 了， 你 怎么 还 躺 着？|dōu shí diǎn le, nǐ zěnme hái tǎngzhe?|Mười giờ rồi, sao con còn nằm?",
     "B|昨天 晚上 睡 得 太 晚， 现在 还 困 呢。|zuótiān wǎnshang shuì de tài wǎn, xiànzài hái kùn ne.|Tối qua con ngủ muộn quá, giờ vẫn buồn ngủ."
    ],
    "qs": [
     {
      "id": "n62-1-c1",
      "q": "说话 人 现在 怎么样？|shuōhuà rén xiànzài zěnmeyàng?|Bây giờ người ấy thế nào?",
      "o": [
       "很 困|hěn kùn",
       "很 饿|hěn è",
       "生病 了|shēngbìng le",
       "要 出门|yào chūmén"
      ],
      "e": 1,
      "x": {
       "y": "Người ấy nói 现在还困呢.",
       "n": [
        "Không ai nhắc đến đói.",
        "Người ấy chỉ thiếu ngủ.",
        "Người ấy vẫn đang nằm."
       ],
       "g": "躺 = nằm · 困 = buồn ngủ"
      }
     }
    ]
   },
   {
    "id": "n62-2",
    "d": "hoi",
    "lines": [
     "A|这里 禁止 吸 烟， 请 您 到 外面 去。|zhèlǐ jìnzhǐ xī yān, qǐng nín dào wàimiàn qù.|Ở đây cấm hút thuốc, mời anh ra ngoài.",
     "B|对不起， 我 没 看见。 谢谢 你 提醒 我。|duìbuqǐ, wǒ méi kànjiàn. xièxie nǐ tíxǐng wǒ.|Xin lỗi, tôi không để ý. Cảm ơn cô đã nhắc."
    ],
    "qs": [
     {
      "id": "n62-2-c1",
      "q": "这里 不 能 做 什么？|zhèlǐ bù néng zuò shénme?|Ở đây không được làm gì?",
      "o": [
       "吸 烟|xī yān",
       "打电话|dǎdiànhuà",
       "吃 东西|chī dōngxi",
       "照相|zhàoxiàng"
      ],
      "e": 0,
      "x": {
       "y": "Người kia nói 这里禁止吸烟.",
       "n": [
        "Không ai nhắc đến gọi điện.",
        "Không ai nhắc đến ăn uống.",
        "Không ai nhắc đến chụp ảnh."
       ],
       "g": "禁止 = cấm · 提醒 = nhắc nhở"
      }
     }
    ]
   },
   {
    "id": "n62-3",
    "d": "hoi",
    "lines": [
     "A|你 最近 瘦 了， 是 怎么 减 的？|nǐ zuìjìn shòu le, shì zěnme jiǎn de?|Dạo này cậu gầy đi, giảm thế nào vậy?",
     "B|我 每天 早晨 跑步， 晚上 少 吃 一点儿。|wǒ měitiān zǎochen pǎobù, wǎnshang shǎo chī yìdiǎnr.|Sáng sớm nào mình cũng chạy bộ, tối ăn ít một chút.",
     "A|我 太 懒 了， 早上 起 不 来。|wǒ tài lǎn le, zǎoshang qǐ bù lái.|Mình lười quá, sáng không dậy nổi.",
     "B|明天 我 叫 你， 我们 一起 跑。|míngtiān wǒ jiào nǐ, wǒmen yìqǐ pǎo.|Mai mình gọi cậu, bọn mình cùng chạy."
    ],
    "qs": [
     {
      "id": "n62-3-c1",
      "q": "他们 明天 早晨 要 做 什么？|tāmen míngtiān zǎochen yào zuò shénme?|Sáng mai họ sẽ làm gì?",
      "o": [
       "一起 跑步|yìqǐ pǎobù",
       "一起 吃 早餐|yìqǐ chī zǎocān",
       "一起 上班|yìqǐ shàngbān",
       "多 睡 一会儿|duō shuì yíhuìr"
      ],
      "e": 3,
      "x": {
       "y": "Người kia nói 明天我叫你，我们一起跑.",
       "n": [
        "Không ai nhắc đến ăn sáng.",
        "Không ai nhắc đến đi làm.",
        "Người kia sẽ gọi dậy sớm."
       ],
       "g": "减 = giảm · 早晨 = buổi sáng sớm · 懒 = lười"
      }
     }
    ]
   },
   {
    "id": "n62-4",
    "d": "hoi",
    "lines": [
     "A|这个 药 怎么 吃？|zhège yào zěnme chī?|Thuốc này uống thế nào ạ?",
     "B|一 天 三 次， 要 按时 吃， 饭 后 吃。|yì tiān sān cì, yào ànshí chī, fàn hòu chī.|Ngày ba lần, phải uống đúng giờ, uống sau bữa ăn.",
     "A|睡觉 以前 也 要 吃 吗？|shuìjiào yǐqián yě yào chī ma?|Trước khi ngủ cũng phải uống ạ?",
     "B|不用， 早 中 晚 三 次 就 够 了。|búyòng, zǎo zhōng wǎn sān cì jiù gòu le.|Không cần, sáng trưa tối ba lần là đủ."
    ],
    "qs": [
     {
      "id": "n62-4-c1",
      "q": "这个 药 要 什么 时候 吃？|zhège yào yào shénme shíhou chī?|Thuốc này uống khi nào?",
      "o": [
       "饭 后|fàn hòu",
       "睡觉 以前|shuìjiào yǐqián",
       "起床 以后|qǐchuáng yǐhòu",
       "头痛 的 时候|tóutòng de shíhou"
      ],
      "e": 1,
      "x": {
       "y": "Người kia nói 要按时吃，饭后吃.",
       "n": [
        "Người kia nói 不用.",
        "Người kia nói uống sau bữa ăn.",
        "Người kia nói uống đúng giờ ngày ba lần."
       ],
       "g": "按时 = đúng giờ, đúng hạn"
      }
     }
    ]
   },
   {
    "id": "n62-5",
    "d": "cau",
    "lines": [
     "|很 多 人 喜欢 躺 在 床 上 看 手机， 常常 看 两 三 个 小时。 这样 有 很 多 坏处： 眼睛 会 累， 睡 得 也 不 好。 想 养成 好 习惯， 睡觉 以前 最好 把 手机 放 在 远 一点儿 的 地方。|hěn duō rén xǐhuan tǎng zài chuáng shang kàn shǒujī, chángcháng kàn liǎng sān ge xiǎoshí. zhèyàng yǒu hěn duō huàichù: yǎnjing huì lèi, shuì de yě bù hǎo. xiǎng yǎngchéng hǎo xíguàn, shuìjiào yǐqián zuìhǎo bǎ shǒujī fàng zài yuǎn yìdiǎnr de dìfang.|Nhiều người thích nằm trên giường xem điện thoại, thường xem hai ba tiếng. Như vậy có nhiều tác hại: mắt mỏi, ngủ cũng không ngon. Muốn tạo thói quen tốt, trước khi ngủ tốt nhất nên để điện thoại ở chỗ xa một chút."
    ],
    "qs": [
     {
      "id": "n62-5-c1",
      "q": "睡觉 以前 最好 怎么 做？|shuìjiào yǐqián zuìhǎo zěnme zuò?|Trước khi ngủ tốt nhất nên làm gì?",
      "o": [
       "把 手机 放 远 一点儿|bǎ shǒujī fàng yuǎn yìdiǎnr",
       "看 两 个 小时 手机|kàn liǎng ge xiǎoshí shǒujī",
       "喝 一 杯 牛奶|hē yì bēi niúnǎi",
       "洗 眼睛|xǐ yǎnjing"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 最好把手机放在远一点儿的地方.",
       "n": [
        "Đó là thói quen xấu được nhắc đến.",
        "Đoạn không nhắc đến sữa.",
        "Đoạn không nhắc đến rửa mắt."
       ],
       "g": "躺 = nằm · 坏处 = tác hại · 养成 = hình thành"
      }
     }
    ]
   },
   {
    "id": "n62-6",
    "d": "cau",
    "lines": [
     "|我 以前 早上 总是 醒 不 来， 妈妈 要 叫 三 次。 后来 我 养 了 一 只 狗， 它 每天 早上 六 点 准时 来 叫 我， 带 它 出去 走 走 以后， 全身 都 很 舒服。 现在 我 再 也 不 懒 了。|wǒ yǐqián zǎoshang zǒngshì xǐng bù lái, māma yào jiào sān cì. hòulái wǒ yǎngle yì zhī gǒu, tā měitiān zǎoshang liù diǎn zhǔnshí lái jiào wǒ, dài tā chūqu zǒu zou yǐhòu, quánshēn dōu hěn shūfu. xiànzài wǒ zài yě bù lǎn le.|Trước đây buổi sáng tôi toàn không tỉnh nổi, mẹ phải gọi ba lần. Sau đó tôi nuôi một con chó, sáng nào nó cũng đúng sáu giờ đến gọi tôi, dắt nó ra ngoài đi dạo xong, cả người thấy dễ chịu. Giờ tôi không còn lười nữa."
    ],
    "qs": [
     {
      "id": "n62-6-c1",
      "q": "现在 谁 叫 说话 人 起床？|xiànzài shéi jiào shuōhuà rén qǐchuáng?|Bây giờ ai gọi người nói dậy?",
      "o": [
       "狗|gǒu",
       "妈妈|māma",
       "邻居|línjū",
       "手机|shǒujī"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 它每天早上六点准时来叫我.",
       "n": [
        "Mẹ gọi là chuyện trước đây.",
        "Đoạn không nhắc đến hàng xóm.",
        "Đoạn nói bây giờ con chó gọi."
       ],
       "g": "醒 = tỉnh dậy · 准时 = đúng giờ · 全身 = toàn thân · 懒 = lười"
      }
     }
    ]
   }
  ]
 },
 "63": {
  "texts": [
   {
    "id": "n63-1",
    "d": "hoi",
    "lines": [
     "A|小文， 你 怎么 还 在 办公室？ 又 加班？|Xiǎo Wén, nǐ zěnme hái zài bàngōngshì? yòu jiābān?|Tiểu Văn, sao cậu còn ở văn phòng? Lại tăng ca à?",
     "B|对， 经理 明天 出差， 这 份 文件 今天 要 弄 好。|duì, jīnglǐ míngtiān chūchāi, zhè fèn wénjiàn jīntiān yào nòng hǎo.|Ừ, mai giám đốc đi công tác, văn bản này hôm nay phải làm xong."
    ],
    "qs": [
     {
      "id": "n63-1-c1",
      "q": "小文 为什么 加班？|Xiǎo Wén wèishénme jiābān?|Vì sao Tiểu Văn tăng ca?",
      "o": [
       "要 准备 文件|yào zhǔnbèi wénjiàn",
       "要 去 出差|yào qù chūchāi",
       "要 等 经理|yào děng jīnglǐ",
       "想 多 拿 工资|xiǎng duō ná gōngzī"
      ],
      "e": 1,
      "x": {
       "y": "Tiểu Văn nói 这份文件今天要弄好.",
       "n": [
        "Người đi công tác là giám đốc.",
        "Tiểu Văn không nói đang đợi.",
        "Không ai nhắc đến lương."
       ],
       "g": "加班 = tăng ca · 出差 = đi công tác"
      }
     }
    ]
   },
   {
    "id": "n63-2",
    "d": "hoi",
    "lines": [
     "A|你 哥哥 是 做 什么 职业 的？|nǐ gēge shì zuò shénme zhíyè de?|Anh trai cậu làm nghề gì?",
     "B|他 以前 是 导游， 现在 是 警察 了。|tā yǐqián shì dǎoyóu, xiànzài shì jǐngchá le.|Trước đây anh ấy là hướng dẫn viên, giờ làm cảnh sát rồi."
    ],
    "qs": [
     {
      "id": "n63-2-c1",
      "q": "哥哥 现在 是 做 什么 的？|gēge xiànzài shì zuò shénme de?|Anh trai bây giờ làm nghề gì?",
      "o": [
       "警察|jǐngchá",
       "导游|dǎoyóu",
       "律师|lǜshī",
       "售票员|shòupiàoyuán"
      ],
      "e": 1,
      "x": {
       "y": "Người ấy nói 现在是警察了.",
       "n": [
        "Đó là nghề trước đây.",
        "Không ai nhắc đến luật sư.",
        "Không ai nhắc đến nhân viên bán vé."
       ],
       "g": "职业 = nghề nghiệp · 导游 = hướng dẫn viên · 警察 = cảnh sát"
      }
     }
    ]
   },
   {
    "id": "n63-3",
    "d": "hoi",
    "lines": [
     "A|听说 你 换 工作 了， 新 单位 怎么样？|tīngshuō nǐ huàn gōngzuò le, xīn dānwèi zěnmeyàng?|Nghe nói cậu đổi việc rồi, chỗ mới thế nào?",
     "B|工资 不 高， 但是 每 年 有 两 次 奖金。|gōngzī bù gāo, dànshì měi nián yǒu liǎng cì jiǎngjīn.|Lương không cao nhưng mỗi năm có hai lần thưởng.",
     "A|累 不 累？|lèi bu lèi?|Có mệt không?",
     "B|不 累， 很 少 加班， 周末 都 能 休息。|bú lèi, hěn shǎo jiābān, zhōumò dōu néng xiūxi.|Không mệt, ít tăng ca, cuối tuần đều được nghỉ."
    ],
    "qs": [
     {
      "id": "n63-3-c1",
      "q": "新 工作 怎么样？|xīn gōngzuò zěnmeyàng?|Công việc mới thế nào?",
      "o": [
       "很 少 加班|hěn shǎo jiābān",
       "工资 很 高|gōngzī hěn gāo",
       "没有 奖金|méiyǒu jiǎngjīn",
       "周末 要 上班|zhōumò yào shàngbān"
      ],
      "e": 3,
      "x": {
       "y": "Người ấy nói 很少加班，周末都能休息.",
       "n": [
        "Người ấy nói lương không cao.",
        "Người ấy nói mỗi năm hai lần thưởng.",
        "Người ấy nói cuối tuần được nghỉ."
       ],
       "g": "单位 = đơn vị · 工资 = lương · 奖金 = tiền thưởng · 加班 = tăng ca"
      }
     }
    ]
   },
   {
    "id": "n63-4",
    "d": "hoi",
    "lines": [
     "A|这 次 的 任务 谁 负责？|zhè cì de rènwu shéi fùzé?|Nhiệm vụ lần này ai phụ trách?",
     "B|王 经理， 他 安排 我们 三 个 人 一起 做。|Wáng jīnglǐ, tā ānpái wǒmen sān ge rén yìqǐ zuò.|Giám đốc Vương, anh ấy xếp ba người bọn mình cùng làm.",
     "A|什么 时候 要 做 完？|shénme shíhou yào zuò wán?|Khi nào phải xong?",
     "B|下 个 月 十 号 以前。|xià ge yuè shí hào yǐqián.|Trước ngày mười tháng sau."
    ],
    "qs": [
     {
      "id": "n63-4-c1",
      "q": "谁 是 这 次 任务 的 负责人？|shéi shì zhè cì rènwu de fùzérén?|Ai là người phụ trách nhiệm vụ lần này?",
      "o": [
       "王 经理|Wáng jīnglǐ",
       "说话 人|shuōhuà rén",
       "李 律师|Lǐ lǜshī",
       "大明|Dàmíng"
      ],
      "e": 1,
      "x": {
       "y": "Người kia nói 王经理 khi được hỏi 谁负责.",
       "n": [
        "Người nói chỉ là một trong ba người làm.",
        "Không ai nhắc đến luật sư Lý.",
        "Không ai nhắc đến Đại Minh."
       ],
       "g": "任务 = nhiệm vụ · 负责 = chịu trách nhiệm · 安排 = sắp xếp · 负责人 = người phụ trách"
      }
     }
    ]
   },
   {
    "id": "n63-5",
    "d": "cau",
    "lines": [
     "|我 爸爸 在 工厂 工作 了 三 十 年。 他 每天 第 一 个 到， 最后 一 个 走， 没有 迟到 过。 他 常 说： 既然 做 了 这个 工作， 就 要 负责。 这 句 话 使 我 懂得 了 很 多。|wǒ bàba zài gōngchǎng gōngzuòle sānshí nián. tā měitiān dì yī ge dào, zuìhòu yí ge zǒu, méiyǒu chídàoguo. tā cháng shuō: jìrán zuòle zhège gōngzuò, jiù yào fùzé. zhè jù huà shǐ wǒ dǒngdele hěn duō.|Bố tôi làm ở nhà máy ba mươi năm. Ngày nào ông cũng đến đầu tiên, về cuối cùng, chưa bao giờ đi muộn. Ông thường nói: đã làm công việc này thì phải có trách nhiệm. Câu này khiến tôi hiểu ra nhiều điều."
    ],
    "qs": [
     {
      "id": "n63-5-c1",
      "q": "爸爸 在 哪儿 工作？|bàba zài nǎr gōngzuò?|Bố làm việc ở đâu?",
      "o": [
       "工厂|gōngchǎng",
       "学校|xuéxiào",
       "银行|yínháng",
       "医院|yīyuàn"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 我爸爸在工厂工作了三十年.",
       "n": [
        "Đoạn không nhắc đến trường học.",
        "Đoạn không nhắc đến ngân hàng.",
        "Đoạn không nhắc đến bệnh viện."
       ],
       "g": "工厂 = nhà máy · 既然 = đã vậy thì · 负责 = chịu trách nhiệm · 使 = khiến"
      }
     }
    ]
   },
   {
    "id": "n63-6",
    "d": "cau",
    "lines": [
     "|假期 的 时候， 不 少 大学生 去 打工。 有的 在 餐厅 做 服务员， 有的 去 公司 办公室 帮忙。 大明 选择 做 导游， 因为 他 想 练习 口语， 也 想 多 认识 一些 朋友， 收入 不 是 最 重要 的。|jiàqī de shíhou, bù shǎo dàxuéshēng qù dǎgōng. yǒude zài cāntīng zuò fúwùyuán, yǒude qù gōngsī bàngōngshì bāngmáng. Dàmíng xuǎnzé zuò dǎoyóu, yīnwèi tā xiǎng liànxí kǒuyǔ, yě xiǎng duō rènshi yìxiē péngyou, shōurù bú shì zuì zhòngyào de.|Vào kỳ nghỉ, khá nhiều sinh viên đi làm thêm. Người thì làm phục vụ nhà hàng, người thì đến văn phòng công ty phụ giúp. Đại Minh chọn làm hướng dẫn viên vì muốn luyện nói và muốn quen thêm bạn, thu nhập không phải điều quan trọng nhất."
    ],
    "qs": [
     {
      "id": "n63-6-c1",
      "q": "大明 为什么 做 导游？|Dàmíng wèishénme zuò dǎoyóu?|Vì sao Đại Minh làm hướng dẫn viên?",
      "o": [
       "想 练 口语|xiǎng liàn kǒuyǔ",
       "收入 高|shōurù gāo",
       "想 去 国外|xiǎng qù guówài",
       "不 喜欢 餐厅|bù xǐhuan cāntīng"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 因为他想练习口语，也想多认识一些朋友.",
       "n": [
        "Đoạn nói thu nhập không quan trọng nhất.",
        "Đoạn không nhắc đến ra nước ngoài.",
        "Đoạn không nói vậy."
       ],
       "g": "打工 = làm thuê · 导游 = hướng dẫn viên · 收入 = thu nhập"
      }
     }
    ]
   }
  ]
 },
 "64": {
  "texts": [
   {
    "id": "n64-1",
    "d": "hoi",
    "lines": [
     "A|这 次 考试 我 又 失败 了， 压力 很 大。|zhè cì kǎoshì wǒ yòu shībài le, yālì hěn dà.|Kỳ thi này mình lại trượt, áp lực quá.",
     "B|别 难过， 总结 一下 经验， 下次 一定 能 成功。|bié nánguò, zǒngjié yíxià jīngyàn, xiàcì yídìng néng chénggōng.|Đừng buồn, rút kinh nghiệm đi, lần sau nhất định thành công."
    ],
    "qs": [
     {
      "id": "n64-1-c1",
      "q": "说话 人 为什么 压力 大？|shuōhuà rén wèishénme yālì dà?|Vì sao người ấy áp lực?",
      "o": [
       "考试 失败 了|kǎoshì shībài le",
       "工作 太 多|gōngzuò tài duō",
       "被 老师 批评 了|bèi lǎoshī pīpíng le",
       "没有 钱 付 学费|méiyǒu qián fù xuéfèi"
      ],
      "e": 0,
      "x": {
       "y": "Người ấy nói 这次考试我又失败了.",
       "n": [
        "Không ai nhắc đến công việc.",
        "Không ai nhắc đến bị phê bình.",
        "Không ai nhắc đến học phí."
       ],
       "g": "失败 = thất bại · 压力 = áp lực · 总结 = tổng kết · 经验 = kinh nghiệm"
      }
     }
    ]
   },
   {
    "id": "n64-2",
    "d": "hoi",
    "lines": [
     "A|你们 经理 严格 吗？|nǐmen jīnglǐ yángé ma?|Giám đốc các cậu có nghiêm không?",
     "B|工作 的 时候 很 严格， 不过 他 很 少 批评 人。|gōngzuò de shíhou hěn yángé, búguò tā hěn shǎo pīpíng rén.|Lúc làm việc thì rất nghiêm, nhưng anh ấy ít khi phê bình ai."
    ],
    "qs": [
     {
      "id": "n64-2-c1",
      "q": "经理 怎么样？|jīnglǐ zěnmeyàng?|Giám đốc thế nào?",
      "o": [
       "工作 时 很 严格|gōngzuò shí hěn yángé",
       "常常 批评 人|chángcháng pīpíng rén",
       "没有 经验|méiyǒu jīngyàn",
       "总是 迟到|zǒngshì chídào"
      ],
      "e": 1,
      "x": {
       "y": "Người ấy nói 工作的时候很严格.",
       "n": [
        "Người ấy nói 很少批评人.",
        "Không ai nói vậy.",
        "Không ai nói vậy."
       ],
       "g": "严格 = nghiêm khắc · 批评 = phê bình"
      }
     }
    ]
   },
   {
    "id": "n64-3",
    "d": "hoi",
    "lines": [
     "A|大明， 祝贺 你 取得 第 一 名！|Dàmíng, zhùhè nǐ qǔdé dì yī míng!|Đại Minh, chúc mừng cậu được giải nhất!",
     "B|谢谢， 这 次 竞争 很 大， 我 也 没 想 到。|xièxie, zhè cì jìngzhēng hěn dà, wǒ yě méi xiǎng dào.|Cảm ơn, lần này cạnh tranh gay gắt, mình cũng không ngờ.",
     "A|你 准备 了 多 长 时间？|nǐ zhǔnbèile duō cháng shíjiān?|Cậu chuẩn bị bao lâu?",
     "B|半年 多， 每天 晚上 都 练 两 个 小时。|bànnián duō, měitiān wǎnshang dōu liàn liǎng ge xiǎoshí.|Hơn nửa năm, tối nào cũng luyện hai tiếng."
    ],
    "qs": [
     {
      "id": "n64-3-c1",
      "q": "大明 准备 了 多 长 时间？|Dàmíng zhǔnbèile duō cháng shíjiān?|Đại Minh chuẩn bị bao lâu?",
      "o": [
       "半年 多|bànnián duō",
       "两 个 小时|liǎng ge xiǎoshí",
       "两 个 月|liǎng ge yuè",
       "一 年|yì nián"
      ],
      "e": 3,
      "x": {
       "y": "Đại Minh nói 半年多.",
       "n": [
        "Đó là thời gian luyện mỗi tối.",
        "Không ai nhắc đến hai tháng.",
        "Đại Minh nói hơn nửa năm."
       ],
       "g": "取得 = đạt được · 竞争 = cạnh tranh"
      }
     }
    ]
   },
   {
    "id": "n64-4",
    "d": "hoi",
    "lines": [
     "A|李 老师， 我 想 学 管理， 您 觉得 怎么样？|Lǐ lǎoshī, wǒ xiǎng xué guǎnlǐ, nín juéde zěnmeyàng?|Thầy Lý, em muốn học quản lý, thầy thấy sao ạ?",
     "B|很 好。 不过 学 管理 的 人 最好 有 工作 经验。|hěn hǎo. búguò xué guǎnlǐ de rén zuìhǎo yǒu gōngzuò jīngyàn.|Rất tốt. Nhưng người học quản lý tốt nhất nên có kinh nghiệm làm việc.",
     "A|我 在 一 家 技术 公司 工作 过 两 年。|wǒ zài yì jiā jìshù gōngsī gōngzuòguo liǎng nián.|Em đã làm ở một công ty kỹ thuật hai năm.",
     "B|那 没 问题， 这些 经历 对 你 很 有 帮助。|nà méi wèntí, zhèxiē jīnglì duì nǐ hěn yǒu bāngzhù.|Vậy thì không vấn đề, những trải nghiệm đó rất có ích cho em."
    ],
    "qs": [
     {
      "id": "n64-4-c1",
      "q": "关于 说话 人， 可以 知道 什么？|guānyú shuōhuà rén, kěyǐ zhīdào shénme?|Có thể biết gì về người hỏi?",
      "o": [
       "有 两 年 工作 经验|yǒu liǎng nián gōngzuò jīngyàn",
       "是 经理|shì jīnglǐ",
       "没 工作 过|méi gōngzuòguo",
       "在 学 技术|zài xué jìshù"
      ],
      "e": 2,
      "x": {
       "y": "Người ấy nói 我在一家技术公司工作过两年.",
       "n": [
        "Người ấy không nói mình là giám đốc.",
        "Người ấy đã làm hai năm.",
        "Người ấy muốn học quản lý."
       ],
       "g": "管理 = quản lý · 经验 = kinh nghiệm · 技术 = kỹ thuật · 经历 = trải nghiệm"
      }
     }
    ]
   },
   {
    "id": "n64-5",
    "d": "cau",
    "lines": [
     "|成功 的 人 不 一定 最 聪明， 但是 一定 不 怕 失败。 每 次 失败 以后， 他们 都 会 问 自己： 为什么 没 做 好？ 下次 应该 怎么办？ 这样， 经验 就 会 越 积累 越 多。|chénggōng de rén bù yídìng zuì cōngmíng, dànshì yídìng bú pà shībài. měi cì shībài yǐhòu, tāmen dōu huì wèn zìjǐ: wèishénme méi zuò hǎo? xiàcì yīnggāi zěnmebàn? zhèyàng, jīngyàn jiù huì yuè jīlěi yuè duō.|Người thành công chưa chắc thông minh nhất, nhưng chắc chắn không sợ thất bại. Sau mỗi lần thất bại, họ đều tự hỏi: vì sao chưa làm tốt? Lần sau nên làm thế nào? Như vậy kinh nghiệm sẽ càng tích lũy càng nhiều."
    ],
    "qs": [
     {
      "id": "n64-5-c1",
      "q": "说话 人 认为， 成功 的 人 怎么样？|shuōhuà rén rènwéi, chénggōng de rén zěnmeyàng?|Theo người nói, người thành công thế nào?",
      "o": [
       "不 怕 失败|bú pà shībài",
       "最 聪明|zuì cōngmíng",
       "没有 失败 过|méiyǒu shībàiguo",
       "不 需要 经验|bù xūyào jīngyàn"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 但是一定不怕失败.",
       "n": [
        "Đoạn nói 不一定最聪明.",
        "Đoạn nói họ thất bại rồi rút kinh nghiệm.",
        "Đoạn nói kinh nghiệm càng tích lũy càng nhiều."
       ],
       "g": "成功 = thành công · 失败 = thất bại · 经验 = kinh nghiệm · 积累 = tích lũy"
      }
     }
    ]
   },
   {
    "id": "n64-6",
    "d": "cau",
    "lines": [
     "|小文 在 公司 里 最 优秀。 她 做 事 认真， 不 怕 责任， 今年 经理 表扬 了 她 三 次。 其实 她 刚 来 的 时候 什么 都 不 会， 是 同事 教 她， 她 才 慢 慢 学 会 的。|Xiǎo Wén zài gōngsī li zuì yōuxiù. tā zuò shì rènzhēn, bú pà zérèn, jīnnián jīnglǐ biǎoyángle tā sān cì. qíshí tā gāng lái de shíhou shénme dōu bú huì, shì tóngshì jiāo tā, tā cái mànmàn xué huì de.|Tiểu Văn là nhân viên xuất sắc nhất công ty. Cô làm việc nghiêm túc, không ngại trách nhiệm, năm nay giám đốc khen cô ba lần. Thực ra lúc mới đến cô chẳng biết gì, nhờ đồng nghiệp dạy cô mới dần học được."
    ],
    "qs": [
     {
      "id": "n64-6-c1",
      "q": "小文 刚 来 公司 的 时候 怎么样？|Xiǎo Wén gāng lái gōngsī de shíhou zěnmeyàng?|Lúc mới vào công ty Tiểu Văn thế nào?",
      "o": [
       "什么 都 不 会|shénme dōu bú huì",
       "最 优秀|zuì yōuxiù",
       "常 被 批评|cháng bèi pīpíng",
       "不 喜欢 同事|bù xǐhuan tóngshì"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 她刚来的时候什么都不会.",
       "n": [
        "Đó là bây giờ.",
        "Đoạn không nói vậy.",
        "Đồng nghiệp đã dạy cô."
       ],
       "g": "优秀 = xuất sắc · 责任 = trách nhiệm · 表扬 = khen ngợi"
      }
     }
    ]
   }
  ]
 },
 "65": {
  "texts": [
   {
    "id": "n65-1",
    "d": "hoi",
    "lines": [
     "A|暑假 你 去 哪儿 度假 了？|shǔjià nǐ qù nǎr dùjià le?|Kỳ nghỉ hè cậu đi nghỉ ở đâu?",
     "B|哪儿 也 没 去， 在家 学 弹 钢琴。|nǎr yě méi qù, zàijiā xué tán gāngqín.|Chẳng đi đâu, ở nhà học đàn piano."
    ],
    "qs": [
     {
      "id": "n65-1-c1",
      "q": "说话 人 暑假 做 什么 了？|shuōhuà rén shǔjià zuò shénme le?|Kỳ nghỉ hè người ấy làm gì?",
      "o": [
       "学 钢琴|xué gāngqín",
       "去 海 边|qù hǎi biān",
       "打工|dǎgōng",
       "学 画 画|xué huà huà"
      ],
      "e": 1,
      "x": {
       "y": "Người ấy nói 在家学弹钢琴.",
       "n": [
        "Người ấy nói 哪儿也没去.",
        "Người ấy không nhắc đến làm thêm.",
        "Người ấy học đàn, không phải vẽ."
       ],
       "g": "暑假 = nghỉ hè · 度假 = đi nghỉ · 弹 = chơi · 钢琴 = đàn piano"
      }
     }
    ]
   },
   {
    "id": "n65-2",
    "d": "hoi",
    "lines": [
     "A|今天 晚上 的 京剧 演出 几 点 开始？|jīntiān wǎnshang de jīngjù yǎnchū jǐ diǎn kāishǐ?|Buổi diễn Kinh kịch tối nay mấy giờ bắt đầu?",
     "B|七 点 半， 我们 六 点 半 在 剧院 门口 见。|qī diǎn bàn, wǒmen liù diǎn bàn zài jùyuàn ménkǒu jiàn.|Bảy rưỡi, sáu rưỡi mình gặp nhau ở cửa nhà hát."
    ],
    "qs": [
     {
      "id": "n65-2-c1",
      "q": "他们 几 点 见面？|tāmen jǐ diǎn jiànmiàn?|Mấy giờ họ gặp nhau?",
      "o": [
       "六 点 半|liù diǎn bàn",
       "七 点 半|qī diǎn bàn",
       "六 点|liù diǎn",
       "七 点|qī diǎn"
      ],
      "e": 1,
      "x": {
       "y": "Người kia nói 我们六点半在剧院门口见.",
       "n": [
        "Đó là giờ bắt đầu diễn.",
        "Không ai nói sáu giờ.",
        "Không ai nói bảy giờ."
       ],
       "g": "京剧 = Kinh kịch · 演出 = biểu diễn · 剧院 = nhà hát"
      }
     }
    ]
   },
   {
    "id": "n65-3",
    "d": "hoi",
    "lines": [
     "A|妈， 我 作业 写 完 了， 可以 出去 玩儿 吗？|mā, wǒ zuòyè xiě wán le, kěyǐ chūqu wánr ma?|Mẹ, con làm xong bài tập rồi, ra ngoài chơi được không ạ?",
     "B|先 弹 半 个 小时 琴。|xiān tán bàn ge xiǎoshí qín.|Tập đàn nửa tiếng đã.",
     "A|我 昨天 弹 了 一 个 小时， 今天 想 放松 一下。|wǒ zuótiān tánle yí ge xiǎoshí, jīntiān xiǎng fàngsōng yíxià.|Hôm qua con tập một tiếng rồi, hôm nay con muốn thư giãn một chút.",
     "B|好 吧， 不过 六 点 以前 要 回来， 否则 没有 晚饭 吃。|hǎo ba, búguò liù diǎn yǐqián yào huílai, fǒuzé méiyǒu wǎnfàn chī.|Thôi được, nhưng phải về trước sáu giờ, nếu không thì không có cơm tối."
    ],
    "qs": [
     {
      "id": "n65-3-c1",
      "q": "孩子 要 几 点 以前 回来？|háizi yào jǐ diǎn yǐqián huílai?|Đứa con phải về trước mấy giờ?",
      "o": [
       "六 点|liù diǎn",
       "五 点|wǔ diǎn",
       "七 点|qī diǎn",
       "八 点|bā diǎn"
      ],
      "e": 3,
      "x": {
       "y": "Người mẹ nói 六点以前要回来.",
       "n": [
        "Người mẹ không nói năm giờ.",
        "Người mẹ không nói bảy giờ.",
        "Người mẹ không nói tám giờ."
       ],
       "g": "弹 = chơi · 琴 = đàn · 放松 = thư giãn · 否则 = nếu không thì"
      }
     }
    ]
   },
   {
    "id": "n65-4",
    "d": "hoi",
    "lines": [
     "A|晚饭 后 你 一般 做 什么？|wǎnfàn hòu nǐ yìbān zuò shénme?|Sau bữa tối cậu thường làm gì?",
     "B|去 公园 散步， 有时候 也 逛 逛 超市。|qù gōngyuán sànbù, yǒushíhou yě guàng guang chāoshì.|Ra công viên đi dạo, có khi cũng dạo siêu thị.",
     "A|下雨 的 时候 呢？|xiàyǔ de shíhou ne?|Lúc trời mưa thì sao?",
     "B|那 就 在家 听 听 歌， 看 看 书， 也 很 轻松。|nà jiù zàijiā tīng ting gē, kàn kan shū, yě hěn qīngsōng.|Thì ở nhà nghe nhạc, đọc sách, cũng thoải mái."
    ],
    "qs": [
     {
      "id": "n65-4-c1",
      "q": "下雨 的 时候 说话 人 做 什么？|xiàyǔ de shíhou shuōhuà rén zuò shénme?|Trời mưa thì người ấy làm gì?",
      "o": [
       "听 歌 看 书|tīng gē kàn shū",
       "逛 超市|guàng chāoshì",
       "去 散步|qù sànbù",
       "弹 钢琴|tán gāngqín"
      ],
      "e": 3,
      "x": {
       "y": "Người ấy nói 那就在家听听歌，看看书.",
       "n": [
        "Đó là khi trời không mưa.",
        "Đó là khi trời không mưa.",
        "Người ấy không nhắc đến đàn."
       ],
       "g": "散步 = đi dạo · 逛 = đi dạo/mua sắm · 轻松 = thoải mái"
      }
     }
    ]
   },
   {
    "id": "n65-5",
    "d": "cau",
    "lines": [
     "|工作 再 忙， 也 要 学 会 放松。 有 人 喜欢 听 音乐， 有 人 喜欢 运动， 也 有 人 什么 都 不 做， 只是 坐 在 公园 里 看 看 花。 不管 用 什么 方法， 只要 能 让 自己 轻松 一点儿 就 好。|gōngzuò zài máng, yě yào xué huì fàngsōng. yǒu rén xǐhuan tīng yīnyuè, yǒu rén xǐhuan yùndòng, yě yǒu rén shénme dōu bú zuò, zhǐshì zuò zài gōngyuán li kàn kan huā. bùguǎn yòng shénme fāngfǎ, zhǐyào néng ràng zìjǐ qīngsōng yìdiǎnr jiù hǎo.|Công việc dù bận đến đâu cũng phải biết thư giãn. Có người thích nghe nhạc, có người thích vận động, cũng có người chẳng làm gì, chỉ ngồi trong công viên ngắm hoa. Dùng cách nào cũng được, miễn là khiến mình thoải mái hơn."
    ],
    "qs": [
     {
      "id": "n65-5-c1",
      "q": "这 段 话 主要 说 什么？|zhè duàn huà zhǔyào shuō shénme?|Đoạn này chủ yếu nói gì?",
      "o": [
       "要 学 会 放松|yào xué huì fàngsōng",
       "工作 最 重要|gōngzuò zuì zhòngyào",
       "公园 的 花 很 漂亮|gōngyuán de huā hěn piàoliang",
       "应该 多 听 音乐|yīnggāi duō tīng yīnyuè"
      ],
      "e": 0,
      "x": {
       "y": "Câu đầu nói 工作再忙，也要学会放松.",
       "n": [
        "Đoạn nói bận cũng phải thư giãn.",
        "Ngắm hoa chỉ là một ví dụ.",
        "Nghe nhạc chỉ là một ví dụ."
       ],
       "g": "放松 = thư giãn · 不管 = bất kể · 轻松 = thoải mái"
      }
     }
    ]
   },
   {
    "id": "n65-6",
    "d": "cau",
    "lines": [
     "|她 小时候 家里 没有 钱， 不 能 去 学校 学 唱歌， 就 跟 着 电视 学。 十 八 岁 的 时候， 她 第 一 次 在 剧院 演出， 大家 都 说 她 的 歌声 好听。 现在 她 是 很 有名 的 歌手， 每 年 假日 都 会 回到 自己 的 小学， 教 孩子 们 唱歌。|tā xiǎoshíhou jiālǐ méiyǒu qián, bù néng qù xuéxiào xué chànggē, jiù gēnzhe diànshì xué. shíbā suì de shíhou, tā dì yī cì zài jùyuàn yǎnchū, dàjiā dōu shuō tā de gēshēng hǎotīng. xiànzài tā shì hěn yǒumíng de gēshǒu, měi nián jiàrì dōu huì huídào zìjǐ de xiǎoxué, jiāo háizimen chànggē.|Hồi nhỏ nhà cô không có tiền, không thể đến trường học hát nên cô học theo ti vi. Mười tám tuổi cô lần đầu biểu diễn ở nhà hát, ai cũng nói tiếng hát của cô hay. Bây giờ cô là ca sĩ nổi tiếng, mỗi năm vào ngày nghỉ đều về trường tiểu học của mình dạy bọn trẻ hát."
    ],
    "qs": [
     {
      "id": "n65-6-c1",
      "q": "这 位 歌手 小时候 怎么 学 唱歌？|zhè wèi gēshǒu xiǎoshíhou zěnme xué chànggē?|Hồi nhỏ cô ca sĩ này học hát thế nào?",
      "o": [
       "跟 电视 学|gēn diànshì xué",
       "在 学校 学|zài xuéxiào xué",
       "妈妈 教 她|māma jiāo tā",
       "在 剧院 学|zài jùyuàn xué"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 就跟着电视学.",
       "n": [
        "Nhà cô không có tiền đi học hát.",
        "Đoạn không nhắc đến mẹ.",
        "Nhà hát là nơi cô biểu diễn lần đầu."
       ],
       "g": "剧院 = nhà hát · 演出 = biểu diễn · 歌声 = tiếng hát · 歌手 = ca sĩ"
      }
     }
    ]
   }
  ]
 },
 "66": {
  "texts": [
   {
    "id": "n66-1",
    "d": "hoi",
    "lines": [
     "A|你 怎么 这么 兴奋？|nǐ zěnme zhème xīngfèn?|Sao cậu phấn khích thế?",
     "B|我 收到 大学 的 信 了， 他们 要 我 了！|wǒ shōudào dàxué de xìn le, tāmen yào wǒ le!|Mình nhận được thư của trường đại học, họ nhận mình rồi!"
    ],
    "qs": [
     {
      "id": "n66-1-c1",
      "q": "说话 人 为什么 兴奋？|shuōhuà rén wèishénme xīngfèn?|Vì sao người ấy phấn khích?",
      "o": [
       "可 以上 大学 了|kě yǐshàng dàxué le",
       "找到 工作 了|zhǎodào gōngzuò le",
       "要 去 旅游 了|yào qù lǚyóu le",
       "收到 礼物 了|shōudào lǐwù le"
      ],
      "e": 1,
      "x": {
       "y": "Người ấy nói 我收到大学的信了，他们要我了.",
       "n": [
        "Người ấy nhắc đến trường đại học.",
        "Không ai nhắc đến du lịch.",
        "Người ấy nhận được thư."
       ],
       "g": "兴奋 = phấn khích"
      }
     }
    ]
   },
   {
    "id": "n66-2",
    "d": "hoi",
    "lines": [
     "A|昨天 的 电影 怎么样？|zuótiān de diànyǐng zěnmeyàng?|Phim hôm qua thế nào?",
     "B|太 无聊 了， 我 看 了 一半 就 睡 着 了。|tài wúliáo le, wǒ kànle yíbàn jiù shuì zháo le.|Chán lắm, mình xem nửa phim là ngủ mất."
    ],
    "qs": [
     {
      "id": "n66-2-c1",
      "q": "说话 人 觉得 电影 怎么样？|shuōhuà rén juéde diànyǐng zěnmeyàng?|Người ấy thấy bộ phim thế nào?",
      "o": [
       "很 无聊|hěn wúliáo",
       "很 感人|hěn gǎnrén",
       "太 短 了|tài duǎn le",
       "很 好笑|hěn hǎoxiào"
      ],
      "e": 1,
      "x": {
       "y": "Người ấy nói 太无聊了.",
       "n": [
        "Người ấy xem rồi ngủ mất.",
        "Không ai nói phim ngắn.",
        "Người ấy chê phim chán."
       ],
       "g": "无聊 = chán"
      }
     }
    ]
   },
   {
    "id": "n66-3",
    "d": "hoi",
    "lines": [
     "A|儿子 怎么 不 说话？|érzi zěnme bù shuōhuà?|Con trai sao không nói gì thế?",
     "B|今天 的 比赛 没 踢 好， 他 很 失望。|jīntiān de bǐsài méi tī hǎo, tā hěn shīwàng.|Trận hôm nay đá không tốt, con thất vọng.",
     "A|我 去 跟 他 谈 谈。|wǒ qù gēn tā tán tan.|Để anh ra nói chuyện với con.",
     "B|让 他 自己 冷静 一会儿 吧， 晚饭 后 再说。|ràng tā zìjǐ lěngjìng yíhuìr ba, wǎnfàn hòu zàishuō.|Để con tự bình tĩnh một lúc đi, ăn tối xong hãy nói."
    ],
    "qs": [
     {
      "id": "n66-3-c1",
      "q": "儿子 的 心情 怎么样？|érzi de xīnqíng zěnmeyàng?|Tâm trạng của con trai thế nào?",
      "o": [
       "很 失望|hěn shīwàng",
       "很 愉快|hěn yúkuài",
       "很 害羞|hěn hàixiū",
       "很 得意|hěn déyì"
      ],
      "e": 1,
      "x": {
       "y": "Người mẹ nói 他很失望.",
       "n": [
        "Con đang thất vọng.",
        "Không ai nói con ngại.",
        "Con đá không tốt nên không đắc ý."
       ],
       "g": "失望 = thất vọng · 冷静 = bình tĩnh · 心情 = tâm trạng"
      }
     }
    ]
   },
   {
    "id": "n66-4",
    "d": "hoi",
    "lines": [
     "A|你 后悔 来 大 城市 工作 吗？|nǐ hòuhuǐ lái dà chéngshì gōngzuò ma?|Cậu có hối hận vì đến thành phố lớn làm việc không?",
     "B|刚 来 的 时候 后悔 过， 那 时候 谁 也 不 认识。|gāng lái de shíhou hòuhuǐguo, nà shíhou shéi yě bú rènshi.|Hồi mới đến thì từng hối hận, lúc đó chẳng quen ai.",
     "A|现在 呢？|xiànzài ne?|Còn bây giờ?",
     "B|现在 有 很 多 朋友， 每天 都 很 愉快。|xiànzài yǒu hěn duō péngyou, měitiān dōu hěn yúkuài.|Bây giờ có nhiều bạn, ngày nào cũng vui."
    ],
    "qs": [
     {
      "id": "n66-4-c1",
      "q": "说话 人 现在 怎么样？|shuōhuà rén xiànzài zěnmeyàng?|Bây giờ người ấy thế nào?",
      "o": [
       "很 愉快|hěn yúkuài",
       "很 后悔|hěn hòuhuǐ",
       "很 无聊|hěn wúliáo",
       "想 换 城市|xiǎng huàn chéngshì"
      ],
      "e": 3,
      "x": {
       "y": "Người ấy nói 现在有很多朋友，每天都很愉快.",
       "n": [
        "Đó là lúc mới đến.",
        "Người ấy có nhiều bạn.",
        "Người ấy không nói vậy."
       ],
       "g": "后悔 = hối hận · 愉快 = vui vẻ"
      }
     }
    ]
   },
   {
    "id": "n66-5",
    "d": "cau",
    "lines": [
     "|我 有 一 个 朋友， 脾气 不 太 好， 为了 一点儿 小 事 就 生气， 然后 又 后悔。 后来 他 想 了 一 个 办法： 生气 的 时候 先 不 说话， 喝 一 杯 水， 等 冷静 下来 再说。 现在 大家 都 羡慕 他 有 好 脾气。|wǒ yǒu yí ge péngyou, píqi bú tài hǎo, wèile yìdiǎnr xiǎo shì jiù shēngqì, ránhòu yòu hòuhuǐ. hòulái tā xiǎngle yí ge bànfǎ: shēngqì de shíhou xiān bù shuōhuà, hē yì bēi shuǐ, děng lěngjìng xiàlái zàishuō. xiànzài dàjiā dōu xiànmù tā yǒu hǎo píqi.|Tôi có một người bạn tính khí không tốt lắm, vì chuyện nhỏ cũng giận, giận xong lại hối hận. Sau đó anh nghĩ ra một cách: lúc giận thì chưa nói gì, uống một cốc nước, đợi bình tĩnh lại rồi mới nói. Bây giờ ai cũng ngưỡng mộ anh có tính khí tốt."
    ],
    "qs": [
     {
      "id": "n66-5-c1",
      "q": "朋友 生气 的 时候 先 做 什么？|péngyou shēngqì de shíhou xiān zuò shénme?|Khi giận, người bạn làm gì trước?",
      "o": [
       "喝 水|hē shuǐ",
       "道歉|dàoqiàn",
       "出去 散步|chūqu sànbù",
       "给 朋友 打电话|gěi péngyou dǎdiànhuà"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 先不说话，喝一杯水.",
       "n": [
        "Đoạn không nhắc đến xin lỗi.",
        "Đoạn không nhắc đến đi dạo.",
        "Đoạn không nhắc đến gọi điện."
       ],
       "g": "脾气 = tính khí · 后悔 = hối hận · 冷静 = bình tĩnh · 羡慕 = ngưỡng mộ"
      }
     }
    ]
   },
   {
    "id": "n66-6",
    "d": "cau",
    "lines": [
     "|上 大学 的 第 一 天， 我 很 害羞， 一 个 人 坐 在 教室 后面。 一 个 女孩儿 走 过来， 笑 着 跟 我 打招呼， 还 问 我 要 不要 一起 吃 午饭。 那 是 我 最 难忘 的 一 天， 因为 她 后来 成为 了 我 最好 的 朋友。|shàng dàxué de dì yī tiān, wǒ hěn hàixiū, yí ge rén zuò zài jiàoshì hòumiàn. yí ge nǚháir zǒu guòlái, xiàozhe gēn wǒ dǎzhāohu, hái wèn wǒ yào búyào yìqǐ chī wǔfàn. nà shì wǒ zuì nánwàng de yì tiān, yīnwèi tā hòulái chéngwéile wǒ zuìhǎo de péngyou.|Ngày đầu vào đại học tôi rất ngại, một mình ngồi cuối lớp. Một cô gái bước đến, cười chào tôi, còn hỏi tôi có muốn cùng ăn trưa không. Đó là ngày khó quên nhất của tôi, vì sau này cô ấy trở thành bạn thân nhất của tôi."
    ],
    "qs": [
     {
      "id": "n66-6-c1",
      "q": "那 天 为什么 很 难忘？|nà tiān wèishénme hěn nánwàng?|Vì sao ngày hôm đó khó quên?",
      "o": [
       "认识 了 最好 的 朋友|rènshile zuìhǎo de péngyou",
       "考试 成绩 很 好|kǎoshì chéngjì hěn hǎo",
       "第 一 次 做饭|dì yī cì zuòfàn",
       "被 老师 批评|bèi lǎoshī pīpíng"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 她后来成为了我最好的朋友.",
       "n": [
        "Đoạn không nhắc đến thi.",
        "Đoạn chỉ nhắc rủ ăn trưa.",
        "Đoạn không nhắc đến phê bình."
       ],
       "g": "害羞 = ngại ngùng · 难忘 = khó quên"
      }
     }
    ]
   }
  ]
 },
 "67": {
  "texts": [
   {
    "id": "n67-1",
    "d": "hoi",
    "lines": [
     "A|你 对 那个 小伙子 印象 怎么样？|nǐ duì nàge xiǎohuǒzi yìnxiàng zěnmeyàng?|Cậu có ấn tượng thế nào về chàng trai đó?",
     "B|挺 好 的， 又 帅 又 有 礼貌。|tǐng hǎo de, yòu shuài yòu yǒu lǐmào.|Khá tốt, vừa đẹp trai vừa lịch sự."
    ],
    "qs": [
     {
      "id": "n67-1-c1",
      "q": "那个 小伙子 怎么样？|nàge xiǎohuǒzi zěnmeyàng?|Chàng trai đó thế nào?",
      "o": [
       "很 有 礼貌|hěn yǒu lǐmào",
       "很 粗心|hěn cūxīn",
       "很 害羞|hěn hàixiū",
       "不 自信|bú zìxìn"
      ],
      "e": 1,
      "x": {
       "y": "Người ấy nói 又帅又有礼貌.",
       "n": [
        "Người ấy khen, không chê cẩu thả.",
        "Không ai nói anh ấy ngại.",
        "Không ai nói vậy."
       ],
       "g": "小伙子 = chàng trai · 印象 = ấn tượng · 帅 = đẹp trai"
      }
     }
    ]
   },
   {
    "id": "n67-2",
    "d": "hoi",
    "lines": [
     "A|我 怎么 又 写 错 了， 我 真 笨。|wǒ zěnme yòu xiě cuò le, wǒ zhēn bèn.|Sao mình lại viết sai nữa, mình ngốc thật.",
     "B|你 不 是 笨， 是 太 粗心， 写 完 要 检查 一 遍。|nǐ bú shì bèn, shì tài cūxīn, xiě wán yào jiǎnchá yí biàn.|Cậu không ngốc mà là cẩu thả quá, viết xong phải kiểm tra lại một lượt."
    ],
    "qs": [
     {
      "id": "n67-2-c1",
      "q": "说话 人 应该 怎么 做？|shuōhuà rén yīnggāi zěnme zuò?|Người ấy nên làm thế nào?",
      "o": [
       "写 完 检查|xiě wán jiǎnchá",
       "多 写 几 遍|duō xiě jǐ biàn",
       "写 慢 一点儿|xiě màn yìdiǎnr",
       "请 老师 帮忙|qǐng lǎoshī bāngmáng"
      ],
      "e": 1,
      "x": {
       "y": "Người kia nói 写完要检查一遍.",
       "n": [
        "Người kia khuyên kiểm tra lại.",
        "Người kia không nói viết chậm.",
        "Người kia không nhắc đến thầy cô."
       ],
       "g": "笨 = ngốc, vụng · 粗心 = cẩu thả"
      }
     }
    ]
   },
   {
    "id": "n67-3",
    "d": "hoi",
    "lines": [
     "A|你 妹妹 跟 你 长 得 真 像。|nǐ mèimei gēn nǐ zhǎng de zhēn xiàng.|Em gái cậu giống cậu thật.",
     "B|可是 性格 很 不 一样， 她 很 活泼。|kěshì xìnggé hěn bù yíyàng, tā hěn huópō.|Nhưng tính cách khác hẳn, nó rất hoạt bát.",
     "A|你 呢？|nǐ ne?|Còn cậu?",
     "B|我 比较 安静， 做 事 很 细心。|wǒ bǐjiào ānjìng, zuò shì hěn xìxīn.|Mình trầm hơn, làm việc cẩn thận."
    ],
    "qs": [
     {
      "id": "n67-3-c1",
      "q": "妹妹 的 性格 怎么样？|mèimei de xìnggé zěnmeyàng?|Tính cách em gái thế nào?",
      "o": [
       "很 活泼|hěn huópō",
       "很 安静|hěn ānjìng",
       "很 细心|hěn xìxīn",
       "很 骄傲|hěn jiāo'ào"
      ],
      "e": 1,
      "x": {
       "y": "Người ấy nói 她很活泼.",
       "n": [
        "Đó là tính của người nói.",
        "Đó là tính của người nói.",
        "Không ai nói vậy."
       ],
       "g": "性格 = tính cách · 活泼 = hoạt bát · 细心 = cẩn thận, tỉ mỉ"
      }
     }
    ]
   },
   {
    "id": "n67-4",
    "d": "hoi",
    "lines": [
     "A|为什么 大家 都 喜欢 王 老师？|wèishénme dàjiā dōu xǐhuan Wáng lǎoshī?|Sao mọi người đều quý thầy Vương?",
     "B|他 很 有 耐心， 一 个 问题 可以 讲 五 遍。|tā hěn yǒu nàixīn, yí ge wèntí kěyǐ jiǎng wǔ biàn.|Thầy rất kiên nhẫn, một câu hỏi có thể giảng năm lần.",
     "A|他 从来 不 生气 吗？|tā cónglái bù shēngqì ma?|Thầy chưa bao giờ giận à?",
     "B|也 会， 要是 有 人 不 诚实， 他 就 很 生气。|yě huì, yàoshi yǒu rén bù chéngshí, tā jiù hěn shēngqì.|Cũng có, nếu có ai không thành thật thì thầy rất giận."
    ],
    "qs": [
     {
      "id": "n67-4-c1",
      "q": "王 老师 什么 时候 会 生气？|Wáng lǎoshī shénme shíhou huì shēngqì?|Khi nào thầy Vương giận?",
      "o": [
       "有 人 不 诚实|yǒu rén bù chéngshí",
       "学生 问题 太 多|xuésheng wèntí tài duō",
       "学生 没 听 懂|xuésheng méi tīng dǒng",
       "有 人 迟到|yǒu rén chídào"
      ],
      "e": 3,
      "x": {
       "y": "Người kia nói 要是有人不诚实，他就很生气.",
       "n": [
        "Thầy kiên nhẫn với câu hỏi.",
        "Thầy có thể giảng năm lần.",
        "Không ai nhắc đến đi muộn."
       ],
       "g": "耐心 = kiên nhẫn · 从来 = xưa nay · 诚实 = thành thật"
      }
     }
    ]
   },
   {
    "id": "n67-5",
    "d": "cau",
    "lines": [
     "|自信 不 是 觉得 自己 什么 都 会， 是 知道 自己 能 做 什么， 不 能 做 什么。 一 个 自信 的 人 不 怕 说 我 不 会， 因为 他 相信 自己 可以 学 会。|zìxìn bú shì juéde zìjǐ shénme dōu huì, shì zhīdào zìjǐ néng zuò shénme, bù néng zuò shénme. yí ge zìxìn de rén bú pà shuō wǒ bú huì, yīnwèi tā xiāngxìn zìjǐ kěyǐ xué huì.|Tự tin không phải là thấy mình cái gì cũng biết, mà là biết mình làm được gì và không làm được gì. Người tự tin không sợ nói \"tôi không biết\", vì họ tin mình có thể học được."
    ],
    "qs": [
     {
      "id": "n67-5-c1",
      "q": "自信 的 人 怎么样？|zìxìn de rén zěnmeyàng?|Người tự tin thế nào?",
      "o": [
       "不 怕 说 不 会|bú pà shuō bú huì",
       "什么 都 会|shénme dōu huì",
       "不 听 别人 的 话|bù tīng biéren de huà",
       "总是 笑|zǒngshì xiào"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 一个自信的人不怕说我不会.",
       "n": [
        "Đoạn nói tự tin không phải là cái gì cũng biết.",
        "Đoạn không nói vậy.",
        "Đoạn không nhắc đến cười."
       ],
       "g": "自信 = tự tin"
      }
     }
    ]
   },
   {
    "id": "n67-6",
    "d": "cau",
    "lines": [
     "|照片 上 这 位 漂亮 的 姑娘 是 我 奶奶， 那 时候 她 才 二 十 岁。 爷爷 说， 第 一 次 见面， 奶奶 给 他 的 印象 不 是 美丽， 是 勇敢， 因为 她 一 个 人 骑 马 走 了 两 天 的 路 来 看 他。|zhàopiàn shang zhè wèi piàoliang de gūniang shì wǒ nǎinai, nà shíhou tā cái èrshí suì. yéye shuō, dì yī cì jiànmiàn, nǎinai gěi tā de yìnxiàng bú shì měilì, shì yǒnggǎn, yīnwèi tā yí ge rén qí mǎ zǒule liǎng tiān de lù lái kàn tā.|Cô gái xinh đẹp trong ảnh là bà tôi, lúc đó bà mới hai mươi tuổi. Ông kể lần đầu gặp mặt, ấn tượng bà để lại cho ông không phải là xinh đẹp mà là can đảm, vì bà một mình cưỡi ngựa đi hai ngày đường đến thăm ông."
    ],
    "qs": [
     {
      "id": "n67-6-c1",
      "q": "奶奶 给 爷爷 的 第 一 印象 是 什么？|nǎinai gěi yéye de dì yī yìnxiàng shì shénme?|Ấn tượng đầu tiên của ông về bà là gì?",
      "o": [
       "勇敢|yǒnggǎn",
       "美丽|měilì",
       "幽默|yōumò",
       "粗心|cūxīn"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 不是美丽，是勇敢.",
       "n": [
        "Đoạn nói 不是美丽.",
        "Đoạn không nhắc đến hài hước.",
        "Đoạn không nói vậy."
       ],
       "g": "姑娘 = cô gái · 印象 = ấn tượng · 美丽 = xinh đẹp · 勇敢 = can đảm"
      }
     }
    ]
   }
  ]
 },
 "68": {
  "texts": [
   {
    "id": "n68-1",
    "d": "hoi",
    "lines": [
     "A|外面 挺 冷 的， 穿 件 外套 再 出去。|wàimiàn tǐng lěng de, chuān jiàn wàitào zài chūqu.|Ngoài trời khá lạnh, mặc áo khoác rồi hãy ra.",
     "B|不用， 我 里面 穿 了 两 件 毛衣。|búyòng, wǒ lǐmiàn chuānle liǎng jiàn máoyī.|Không cần đâu, con mặc hai cái áo len bên trong rồi."
    ],
    "qs": [
     {
      "id": "n68-1-c1",
      "q": "说话 人 穿 了 什么？|shuōhuà rén chuānle shénme?|Người con mặc gì?",
      "o": [
       "毛衣|máoyī",
       "外套|wàitào",
       "裙子|qúnzi",
       "雨衣|yǔyī"
      ],
      "e": 1,
      "x": {
       "y": "Người con nói 我里面穿了两件毛衣.",
       "n": [
        "Người con nói không cần áo khoác.",
        "Không ai nhắc đến váy.",
        "Không ai nhắc đến áo mưa."
       ],
       "g": "外套 = áo khoác · 毛衣 = áo len"
      }
     }
    ]
   },
   {
    "id": "n68-2",
    "d": "hoi",
    "lines": [
     "A|奶奶， 您 的 眼镜 在 您 头 上 呢！|nǎinai, nín de yǎnjìng zài nín tóu shang ne!|Bà ơi, kính của bà ở trên đầu bà kìa!",
     "B|是 吗？ 年龄 大 了， 什么 都 记 不 住。|shì ma? niánlíng dà le, shénme dōu jì bu zhù.|Thế à? Có tuổi rồi, chẳng nhớ được gì."
    ],
    "qs": [
     {
      "id": "n68-2-c1",
      "q": "奶奶 在 找 什么？|nǎinai zài zhǎo shénme?|Bà đang tìm gì?",
      "o": [
       "眼镜|yǎnjìng",
       "帽子|màozi",
       "钥匙|yàoshi",
       "背包|bēibāo"
      ],
      "e": 0,
      "x": {
       "y": "Người kia nói 您的眼镜在您头上呢.",
       "n": [
        "Người kia chỉ nhắc đến kính.",
        "Không ai nhắc đến chìa khóa.",
        "Không ai nhắc đến ba lô."
       ],
       "g": "眼镜 = kính mắt · 年龄 = tuổi"
      }
     }
    ]
   },
   {
    "id": "n68-3",
    "d": "hoi",
    "lines": [
     "A|请进， 要 脱 鞋 吗？|qǐngjìn, yào tuō xié ma?|Mời vào. Có cần cởi giày không ạ?",
     "B|不用 脱， 外套 可以 挂 在 这儿。|búyòng tuō, wàitào kěyǐ guà zài zhèr.|Không cần cởi, áo khoác có thể treo ở đây.",
     "A|这 是 送 给 孩子 的 帽子， 天气 冷 了 可以 戴。|zhè shì sòng gěi háizi de màozi, tiānqì lěngle kěyǐ dài.|Đây là mũ tặng cháu, trời lạnh có thể đội.",
     "B|太 漂亮 了， 谢谢 你！|tài piàoliang le, xièxie nǐ!|Đẹp quá, cảm ơn bạn!"
    ],
    "qs": [
     {
      "id": "n68-3-c1",
      "q": "客人 送 了 什么？|kèrén sòngle shénme?|Khách tặng gì?",
      "o": [
       "帽子|màozi",
       "毛衣|máoyī",
       "皮鞋|píxié",
       "外套|wàitào"
      ],
      "e": 2,
      "x": {
       "y": "Khách nói 这是送给孩子的帽子.",
       "n": [
        "Khách tặng mũ.",
        "Giày được nhắc đến vì hỏi có phải cởi không.",
        "Áo khoác là của khách, treo ở cửa."
       ],
       "g": "脱 = cởi · 外套 = áo khoác · 帽子 = mũ · 戴 = đeo"
      }
     }
    ]
   },
   {
    "id": "n68-4",
    "d": "hoi",
    "lines": [
     "A|这个 背包 多少 钱？|zhège bēibāo duōshao qián?|Ba lô này bao nhiêu tiền?",
     "B|两 百 八， 很 厚， 下雨 也 不 怕。|liǎng bǎi bā, hěn hòu, xiàyǔ yě bú pà.|Hai trăm tám, dày lắm, mưa cũng không sợ.",
     "A|太 重 了， 有 没有 小 一点儿 的？|tài zhòng le, yǒu méiyǒu xiǎo yìdiǎnr de?|Nặng quá, có cái nhỏ hơn không?",
     "B|有， 这个 是 儿童 背 的， 才 一 百 二。|yǒu, zhège shì értóng bēi de, cái yì bǎi èr.|Có, cái này cho trẻ em đeo, chỉ một trăm hai."
    ],
    "qs": [
     {
      "id": "n68-4-c1",
      "q": "说话 人 觉得 第 一 个 背包 怎么样？|shuōhuà rén juéde dì yī ge bēibāo zěnmeyàng?|Khách thấy ba lô đầu tiên thế nào?",
      "o": [
       "太 重|tài zhòng",
       "太 小|tài xiǎo",
       "太 贵|tài guì",
       "颜色 不 好看|yánsè bù hǎokàn"
      ],
      "e": 2,
      "x": {
       "y": "Khách nói 太重了.",
       "n": [
        "Khách muốn cái nhỏ hơn.",
        "Khách không chê giá.",
        "Không ai nhắc đến màu."
       ],
       "g": "背包 = ba lô · 厚 = dày · 儿童 = trẻ em · 背 = đeo, vác"
      }
     }
    ]
   },
   {
    "id": "n68-5",
    "d": "cau",
    "lines": [
     "|买 鞋 最好 下午 去， 因为 走 了 半天 路， 脚 会 变 大 一点儿。 早上 买 的 皮鞋， 晚上 穿 的 时候 可能 会 觉得 小。 试 鞋 的 时候 也 要 两 只 都 穿 上， 走 一 走， 看 看 舒服 不 舒服。|mǎi xié zuìhǎo xiàwǔ qù, yīnwèi zǒule bàntiān lù, jiǎo huì biàn dà yìdiǎnr. zǎoshang mǎi de píxié, wǎnshang chuān de shíhou kěnéng huì juéde xiǎo. shì xié de shíhou yě yào liǎng zhī dōu chuān shang, zǒu yi zǒu, kàn kan shūfu bu shūfu.|Mua giày tốt nhất đi vào buổi chiều, vì đi lại nửa ngày chân sẽ to ra một chút. Giày da mua buổi sáng, tối mang có thể thấy chật. Khi thử giày cũng phải mang cả hai chiếc, đi thử xem có thoải mái không."
    ],
    "qs": [
     {
      "id": "n68-5-c1",
      "q": "什么 时候 买 鞋 最好？|shénme shíhou mǎi xié zuìhǎo?|Mua giày lúc nào tốt nhất?",
      "o": [
       "下午|xiàwǔ",
       "早上|zǎoshang",
       "中午|zhōngwǔ",
       "周末|zhōumò"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 买鞋最好下午去.",
       "n": [
        "Giày mua buổi sáng, tối mang có thể chật.",
        "Đoạn không nhắc đến buổi trưa.",
        "Đoạn không nhắc đến cuối tuần."
       ],
       "g": "皮鞋 = giày da"
      }
     }
    ]
   },
   {
    "id": "n68-6",
    "d": "cau",
    "lines": [
     "|很 多 中年 人 工作 很 忙， 上 要 照顾 老年 人， 下 要 照顾 孩子， 常常 忘 了 照顾 自己。 心 累 的 时候， 可以 跟 朋友 喊 几 声、 唱 唱歌， 抬头 看 看 天， 就 没有 那么 累 了。|hěn duō zhōngnián rén gōngzuò hěn máng, shàng yào zhàogù lǎonián rén, xià yào zhàogù háizi, chángcháng wàngle zhàogù zìjǐ. xīn lèi de shíhou, kěyǐ gēn péngyou hǎn jǐ shēng, chàng chànggē, táitóu kàn kan tiān, jiù méiyǒu nàme lèi le.|Nhiều người trung niên công việc bận rộn, trên phải chăm người già, dưới phải chăm con cái, thường quên chăm sóc bản thân. Khi mệt mỏi trong lòng, có thể cùng bạn bè hét vài tiếng, hát hò, ngẩng đầu nhìn trời, sẽ đỡ mệt."
    ],
    "qs": [
     {
      "id": "n68-6-c1",
      "q": "很 多 中年 人 常常 忘 了 什么？|hěn duō zhōngnián rén chángcháng wàngle shénme?|Nhiều người trung niên thường quên điều gì?",
      "o": [
       "照顾 自己|zhàogù zìjǐ",
       "照顾 孩子|zhàogù háizi",
       "照顾 老人|zhàogù lǎorén",
       "去 上班|qù shàngbān"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 常常忘了照顾自己.",
       "n": [
        "Đó là việc họ vẫn làm.",
        "Đó là việc họ vẫn làm.",
        "Đoạn nói họ bận làm việc."
       ],
       "g": "中年 = trung niên · 老年 = tuổi già · 心 = tim · 喊 = hét/gọi to"
      }
     }
    ]
   }
  ]
 },
 "69": {
  "texts": [
   {
    "id": "n69-1",
    "d": "hoi",
    "lines": [
     "A|明天 的 气温 是 多少？|míngtiān de qìwēn shì duōshao?|Mai nhiệt độ bao nhiêu?",
     "B|零下 五 摄氏度， 今天 晚上 开始 降温。|língxià wǔ shèshìdù, jīntiān wǎnshang kāishǐ jiàngwēn.|Âm năm độ, tối nay bắt đầu giảm nhiệt."
    ],
    "qs": [
     {
      "id": "n69-1-c1",
      "q": "明天 天气 怎么样？|míngtiān tiānqì zěnmeyàng?|Ngày mai thời tiết thế nào?",
      "o": [
       "很 冷|hěn lěng",
       "很 凉快|hěn liángkuai",
       "很 暖和|hěn nuǎnhuo",
       "会 下雨|huì xiàyǔ"
      ],
      "e": 1,
      "x": {
       "y": "Người kia nói 零下五摄氏度.",
       "n": [
        "Âm năm độ là lạnh, không phải mát.",
        "Âm năm độ không ấm.",
        "Không ai nhắc đến mưa."
       ],
       "g": "气温 = nhiệt độ · 零下 = dưới 0 độ · 摄氏度 = độ C · 降温 = giảm nhiệt"
      }
     }
    ]
   },
   {
    "id": "n69-2",
    "d": "hoi",
    "lines": [
     "A|你 看， 天 上 的 云 真 好看！|nǐ kàn, tiān shang de yún zhēn hǎokàn!|Nhìn kìa, mây trên trời đẹp thật!",
     "B|是 啊， 这里 空气 好， 晚上 还 能 看到 星星。|shì a, zhèlǐ kōngqì hǎo, wǎnshang hái néng kàndào xīngxing.|Ừ, ở đây không khí trong lành, tối còn thấy được sao."
    ],
    "qs": [
     {
      "id": "n69-2-c1",
      "q": "这里 怎么样？|zhèlǐ zěnmeyàng?|Ở đây thế nào?",
      "o": [
       "空气 很 好|kōngqì hěn hǎo",
       "人 很 多|rén hěn duō",
       "常常 刮 风|chángcháng guā fēng",
       "气温 很 低|qìwēn hěn dī"
      ],
      "e": 1,
      "x": {
       "y": "Người kia nói 这里空气好.",
       "n": [
        "Không ai nhắc đến người.",
        "Không ai nhắc đến gió.",
        "Không ai nhắc đến nhiệt độ."
       ],
       "g": "云 = mây · 空气 = không khí · 星星 = ngôi sao"
      }
     }
    ]
   },
   {
    "id": "n69-3",
    "d": "hoi",
    "lines": [
     "A|你 是 南部 人， 习惯 北部 的 气候 吗？|nǐ shì nánbù rén, xíguàn běibù de qìhòu ma?|Cậu là người miền Nam, có quen khí hậu miền Bắc không?",
     "B|冬天 太 寒冷 了， 而且 常常 刮 风。|dōngtiān tài hánlěng le, érqiě chángcháng guā fēng.|Mùa đông lạnh quá, mà còn hay có gió.",
     "A|房间 里 有 空调 就 不 冷 了。|fángjiān li yǒu kōngtiáo jiù bù lěng le.|Trong phòng có điều hòa thì không lạnh nữa.",
     "B|对， 所以 冬天 我 不 想 出门。|duì, suǒyǐ dōngtiān wǒ bù xiǎng chūmén.|Đúng, nên mùa đông mình không muốn ra ngoài."
    ],
    "qs": [
     {
      "id": "n69-3-c1",
      "q": "说话 人 为什么 冬天 不 想 出门？|shuōhuà rén wèishénme dōngtiān bù xiǎng chūmén?|Vì sao mùa đông người ấy không muốn ra ngoài?",
      "o": [
       "外面 太 冷|wàimiàn tài lěng",
       "工作 太 忙|gōngzuò tài máng",
       "房间 没有 空调|fángjiān méiyǒu kōngtiáo",
       "没有 朋友|méiyǒu péngyou"
      ],
      "e": 1,
      "x": {
       "y": "Người ấy nói 冬天太寒冷了.",
       "n": [
        "Không ai nhắc đến công việc.",
        "Người kia nói phòng có điều hòa.",
        "Không ai nhắc đến bạn bè."
       ],
       "g": "南部 = miền Nam, phần phía nam · 北部 = miền Bắc · 气候 = khí hậu · 寒冷 = lạnh giá"
      }
     }
    ]
   },
   {
    "id": "n69-4",
    "d": "hoi",
    "lines": [
     "A|老师， 这里 的 河 水 深 吗？|lǎoshī, zhèlǐ de hé shuǐ shēn ma?|Thầy ơi, nước sông ở đây có sâu không ạ?",
     "B|很 深， 有 五 六 米， 别 过去。|hěn shēn, yǒu wǔ liù mǐ, bié guòqù.|Rất sâu, năm sáu mét, đừng lại gần.",
     "A|那 我们 在 哪儿 吃 午饭？|nà wǒmen zài nǎr chī wǔfàn?|Vậy bọn em ăn trưa ở đâu ạ?",
     "B|去 大 树 下面， 那儿 比较 凉快。|qù dà shù xiàmiàn, nàr bǐjiào liángkuai.|Ra dưới gốc cây to, chỗ đó mát hơn."
    ],
    "qs": [
     {
      "id": "n69-4-c1",
      "q": "老师 为什么 不 让 学生 过去？|lǎoshī wèishénme bú ràng xuésheng guòqù?|Vì sao thầy không cho học sinh lại gần?",
      "o": [
       "河 水 很 深|hé shuǐ hěn shēn",
       "风 太 大|fēng tài dà",
       "太阳 太 大|tàiyáng tài dà",
       "要 下雨 了|yào xiàyǔ le"
      ],
      "e": 1,
      "x": {
       "y": "Thầy nói 很深，有五六米，别过去.",
       "n": [
        "Không ai nhắc đến gió.",
        "Không ai nói nắng quá.",
        "Không ai nhắc đến mưa."
       ],
       "g": "深 = sâu"
      }
     }
    ]
   },
   {
    "id": "n69-5",
    "d": "cau",
    "lines": [
     "|大家 好， 现在 是 天气 节目。 明天 东部 有 雨， 气温 是 十 八 摄氏度。 西部 阳光 很 好， 最 高 气温 二 十 六 摄氏度。 北部 风 比较 大， 请 大家 出门 穿 厚 一点儿 的 外套。|dàjiā hǎo, xiànzài shì tiānqì jiémù. míngtiān dōngbù yǒu yǔ, qìwēn shì shíbā shèshìdù. xībù yángguāng hěn hǎo, zuì gāo qìwēn èrshíliù shèshìdù. běibù fēng bǐjiào dà, qǐng dàjiā chūmén chuān hòu yìdiǎnr de wàitào.|Chào mọi người, đây là chương trình thời tiết. Ngày mai miền Đông có mưa, nhiệt độ mười tám độ C. Miền Tây nắng đẹp, nhiệt độ cao nhất hai mươi sáu độ C. Miền Bắc gió khá to, mọi người ra ngoài nhớ mặc áo khoác dày hơn."
    ],
    "qs": [
     {
      "id": "n69-5-c1",
      "q": "明天 哪儿 下雨？|míngtiān nǎr xiàyǔ?|Ngày mai nơi nào mưa?",
      "o": [
       "东部|dōngbù",
       "西部|xībù",
       "北部|běibù",
       "南部|nánbù"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 明天东部有雨.",
       "n": [
        "Miền Tây nắng đẹp.",
        "Miền Bắc gió to.",
        "Đoạn không nhắc đến miền Nam."
       ],
       "g": "东部 = miền Đông · 气温 = nhiệt độ · 摄氏度 = độ C · 西部 = miền Tây"
      }
     }
    ]
   },
   {
    "id": "n69-6",
    "d": "cau",
    "lines": [
     "|我 家 在 南部 的 一 个 小 城市， 夏天 没有 高温， 冬天 也 不 寒冷。 春天 的 风 慢 慢 地 吹 着， 秋天 的 阳光 很 舒服。 很 多 老人 来 这里 生活， 说 这里 的 气候 对 身体 好。|wǒ jiā zài nánbù de yí ge xiǎo chéngshì, xiàtiān méiyǒu gāowēn, dōngtiān yě bù hánlěng. chūntiān de fēng mànmàn de chuīzhe, qiūtiān de yángguāng hěn shūfu. hěn duō lǎorén lái zhèlǐ shēnghuó, shuō zhèlǐ de qìhòu duì shēntǐ hǎo.|Nhà tôi ở một thành phố nhỏ miền Nam, mùa hè không nóng gắt, mùa đông cũng không lạnh. Gió xuân thổi nhè nhẹ, nắng thu rất dễ chịu. Nhiều người già đến đây sống, nói khí hậu ở đây tốt cho sức khỏe."
    ],
    "qs": [
     {
      "id": "n69-6-c1",
      "q": "老人 为什么 喜欢 这里？|lǎorén wèishénme xǐhuan zhèlǐ?|Vì sao người già thích nơi này?",
      "o": [
       "气候 好|qìhòu hǎo",
       "房子 便宜|fángzi piányi",
       "医院 多|yīyuàn duō",
       "离 海 近|lí hǎi jìn"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 这里的气候对身体好.",
       "n": [
        "Đoạn không nhắc đến giá nhà.",
        "Đoạn không nhắc đến bệnh viện.",
        "Đoạn không nhắc đến biển."
       ],
       "g": "南部 = miền Nam, phần phía nam · 高温 = nhiệt độ cao · 寒冷 = lạnh giá · 吹 = thổi"
      }
     }
    ]
   }
  ]
 },
 "70": {
  "texts": [
   {
    "id": "n70-1",
    "d": "hoi",
    "lines": [
     "A|这 张 照片 是 在 哪儿 照 的？ 风景 真 美！|zhè zhāng zhàopiàn shì zài nǎr zhào de? fēngjǐng zhēn měi!|Tấm ảnh này chụp ở đâu? Phong cảnh đẹp quá!",
     "B|在 江 边， 后面 是 一 座 老 桥。|zài jiāng biān, hòumiàn shì yí zuò lǎo qiáo.|Ở bờ sông, phía sau là một cây cầu cổ."
    ],
    "qs": [
     {
      "id": "n70-1-c1",
      "q": "照片 是 在 哪儿 照 的？|zhàopiàn shì zài nǎr zhào de?|Tấm ảnh chụp ở đâu?",
      "o": [
       "江 边|jiāng biān",
       "海 边|hǎi biān",
       "森林 里|sēnlín li",
       "山 上|shān shang"
      ],
      "e": 1,
      "x": {
       "y": "Người kia nói 在江边.",
       "n": [
        "Người kia nói bờ sông.",
        "Không ai nhắc đến rừng.",
        "Không ai nhắc đến núi."
       ],
       "g": "风景 = phong cảnh · 江 = sông lớn · 桥 = cầu"
      }
     }
    ]
   },
   {
    "id": "n70-2",
    "d": "hoi",
    "lines": [
     "A|动物园 的 老虎 和 熊， 你 更 喜欢 哪个？|dòngwùyuán de lǎohǔ hé xióng, nǐ gèng xǐhuan nǎge?|Hổ và gấu ở vườn thú, cậu thích con nào hơn?",
     "B|熊， 胖 胖 的， 特别 可爱。|xióng, pàng pàng de, tèbié kě'ài.|Gấu, béo béo, đáng yêu lắm."
    ],
    "qs": [
     {
      "id": "n70-2-c1",
      "q": "说话 人 喜欢 熊 的 什么？|shuōhuà rén xǐhuan xióng de shénme?|Người ấy thích gấu ở điểm nào?",
      "o": [
       "胖 胖 的 很 可爱|pàng pàng de hěn kě'ài",
       "会 游泳|huì yóuyǒng",
       "跑 得 快|pǎo de kuài",
       "很 安静|hěn ānjìng"
      ],
      "e": 1,
      "x": {
       "y": "Người ấy nói 胖胖的，特别可爱.",
       "n": [
        "Không ai nhắc đến bơi.",
        "Không ai nhắc đến chạy.",
        "Không ai nói vậy."
       ],
       "g": "老虎 = con hổ · 熊 = gấu"
      }
     }
    ]
   },
   {
    "id": "n70-3",
    "d": "hoi",
    "lines": [
     "A|这个 景区 的 门票 多少 钱？|zhège jǐngqū de ménpiào duōshao qián?|Vé vào khu thắng cảnh này bao nhiêu?",
     "B|八 十 块， 学生 只要 四 十。|bāshí kuài, xuésheng zhǐyào sìshí.|Tám mươi tệ, học sinh chỉ bốn mươi.",
     "A|可以 在 里面 照相 吗？|kěyǐ zài lǐmiàn zhàoxiàng ma?|Bên trong chụp ảnh được không?",
     "B|可以， 但是 不要 离 动物 太 近， 也 不要 带 火 进去。|kěyǐ, dànshì búyào lí dòngwù tài jìn, yě búyào dài huǒ jìnqu.|Được, nhưng đừng đến quá gần động vật và cũng đừng mang lửa vào."
    ],
    "qs": [
     {
      "id": "n70-3-c1",
      "q": "在 景区 里 不 能 做 什么？|zài jǐngqū li bù néng zuò shénme?|Trong khu thắng cảnh không được làm gì?",
      "o": [
       "离 动物 太 近|lí dòngwù tài jìn",
       "照相|zhàoxiàng",
       "喝 水|hē shuǐ",
       "散步|sànbù"
      ],
      "e": 3,
      "x": {
       "y": "Người kia nói 不要离动物太近.",
       "n": [
        "Người kia nói 可以.",
        "Không ai nhắc đến uống nước.",
        "Không ai nói cấm đi dạo."
       ],
       "g": "景区 = khu thắng cảnh · 火 = lửa"
      }
     }
    ]
   },
   {
    "id": "n70-4",
    "d": "hoi",
    "lines": [
     "A|你们 周末 去 做 什么 了？|nǐmen zhōumò qù zuò shénme le?|Cuối tuần các cậu đi làm gì?",
     "B|去 山 上 种 树， 我 一 个 人 种 了 八 棵。|qù shān shang zhòng shù, wǒ yí ge rén zhòngle bā kē.|Lên núi trồng cây, một mình mình trồng tám cây.",
     "A|真 厉害！ 为什么 去 种 树？|zhēn lìhai! wèishénme qù zhòng shù?|Giỏi thật! Sao lại đi trồng cây?",
     "B|山 上 的 树 太 少 了， 我们 想 保护 大自然。|shān shang de shù tài shǎo le, wǒmen xiǎng bǎohù dàzìrán.|Cây trên núi ít quá, bọn mình muốn bảo vệ thiên nhiên."
    ],
    "qs": [
     {
      "id": "n70-4-c1",
      "q": "说话 人 种 了 几 棵 树？|shuōhuà rén zhòngle jǐ kē shù?|Người ấy trồng mấy cây?",
      "o": [
       "八 棵|bā kē",
       "四 棵|sì kē",
       "十 棵|shí kē",
       "十 八 棵|shíbā kē"
      ],
      "e": 1,
      "x": {
       "y": "Người ấy nói 我一个人种了八棵.",
       "n": [
        "Người ấy nói tám cây.",
        "Người ấy nói tám cây.",
        "Người ấy nói tám cây."
       ],
       "g": "棵 = cây · 保护 = bảo vệ · 大自然 = thiên nhiên"
      }
     }
    ]
   },
   {
    "id": "n70-5",
    "d": "cau",
    "lines": [
     "|这个 城市 以前 有 很 多 工厂， 空气 和 河 水 都 被 污染 了， 树林 里 也 看 不 到 鸟。 最近 十 年， 大家 开始 关注 环保， 工厂 搬 到 了 别的 地方。 现在 河 水 干净 了， 鸟 也 飞 回来 了。|zhège chéngshì yǐqián yǒu hěn duō gōngchǎng, kōngqì hé hé shuǐ dōu bèi wūrǎn le, shùlín li yě kàn bu dào niǎo. zuìjìn shí nián, dàjiā kāishǐ guānzhù huánbǎo, gōngchǎng bān dàole biéde dìfang. xiànzài hé shuǐ gānjìng le, niǎo yě fēi huílai le.|Thành phố này trước đây có nhiều nhà máy, không khí và nước sông đều bị ô nhiễm, trong rừng cây cũng không thấy chim. Mười năm gần đây mọi người bắt đầu quan tâm bảo vệ môi trường, nhà máy chuyển đi nơi khác. Bây giờ nước sông sạch rồi, chim cũng bay về."
    ],
    "qs": [
     {
      "id": "n70-5-c1",
      "q": "这个 城市 现在 怎么样？|zhège chéngshì xiànzài zěnmeyàng?|Thành phố này bây giờ thế nào?",
      "o": [
       "河 水 干净 了|hé shuǐ gānjìng le",
       "工厂 更 多 了|gōngchǎng gèng duō le",
       "没有 鸟|méiyǒu niǎo",
       "空气 不 好|kōngqì bù hǎo"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 现在河水干净了，鸟也飞回来了.",
       "n": [
        "Nhà máy đã chuyển đi.",
        "Chim đã bay về.",
        "Đó là trước đây."
       ],
       "g": "污染 = ô nhiễm · 树林 = rừng cây · 环保 = bảo vệ môi trường"
      }
     }
    ]
   },
   {
    "id": "n70-6",
    "d": "cau",
    "lines": [
     "|地球 上 很 多 地方 是 海洋， 海洋 里 有 很 多 动物 和 植物。 可是 现在， 每 年 都 有 很 多 塑料 垃圾 被 扔 进 海 里， 不 少 鱼 和 鸟 因为 吃 了 塑料 死 了。 保护 海洋， 可以 从 少 用 一 个 塑料 袋 开始。|dìqiú shang hěn duō dìfang shì hǎiyáng, hǎiyáng li yǒu hěn duō dòngwù hé zhíwù. kěshì xiànzài, měi nián dōu yǒu hěn duō sùliào lājī bèi rēng jìn hǎi li, bù shǎo yú hé niǎo yīnwèi chīle sùliào sǐ le. bǎohù hǎiyáng, kěyǐ cóng shǎo yòng yí ge sùliào dài kāishǐ.|Nhiều nơi trên trái đất là đại dương, trong đại dương có rất nhiều động vật và thực vật. Nhưng hiện nay mỗi năm có rất nhiều rác nhựa bị vứt xuống biển, không ít cá và chim chết vì ăn phải nhựa. Bảo vệ đại dương có thể bắt đầu từ việc bớt dùng một cái túi nhựa."
    ],
    "qs": [
     {
      "id": "n70-6-c1",
      "q": "说话 人 希望 大家 怎么 做？|shuōhuà rén xīwàng dàjiā zěnme zuò?|Người nói mong mọi người làm gì?",
      "o": [
       "少 用 塑料 袋|shǎo yòng sùliào dài",
       "多 吃 鱼|duō chī yú",
       "去 海 边 旅游|qù hǎi biān lǚyóu",
       "多 养 鸟|duō yǎng niǎo"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 保护海洋，可以从少用一个塑料袋开始.",
       "n": [
        "Đoạn không khuyên ăn cá.",
        "Đoạn không nhắc đến du lịch.",
        "Đoạn không nhắc đến nuôi chim."
       ],
       "g": "地球 = Trái Đất · 海洋 = đại dương · 植物 = thực vật · 保护 = bảo vệ"
      }
     }
    ]
   }
  ]
 },
 "71": {
  "texts": [
   {
    "id": "n71-1",
    "d": "hoi",
    "lines": [
     "A|这 次 作文 你 得 了 多少 分数？|zhè cì zuòwén nǐ déle duōshao fēnshù?|Bài văn lần này cậu được bao nhiêu điểm?",
     "B|六 十 二 分， 刚刚 合格。|liùshí'èr fēn, gānggāng hégé.|Sáu mươi hai điểm, vừa đủ đạt."
    ],
    "qs": [
     {
      "id": "n71-1-c1",
      "q": "说话 人 的 作文 考 得 怎么样？|shuōhuà rén de zuòwén kǎo de zěnmeyàng?|Bài văn của người ấy thế nào?",
      "o": [
       "刚刚 合格|gānggāng hégé",
       "不 合格|bù hégé",
       "班 里 最好|bān li zuìhǎo",
       "还 没有 分数|hái méiyǒu fēnshù"
      ],
      "e": 1,
      "x": {
       "y": "Người ấy nói 刚刚合格.",
       "n": [
        "Sáu mươi hai điểm là vừa đạt.",
        "Người ấy chỉ vừa đủ đạt.",
        "Người ấy đã biết điểm."
       ],
       "g": "作文 = bài văn · 分数 = điểm số · 合格 = đạt chuẩn, đạt yêu cầu"
      }
     }
    ]
   },
   {
    "id": "n71-2",
    "d": "hoi",
    "lines": [
     "A|汉语 水平 考试 的 报名 什么 时候 结束？|Hànyǔ shuǐpíng kǎoshì de bàomíng shénme shíhou jiéshù?|Đăng ký thi năng lực tiếng Trung khi nào hết hạn?",
     "B|这个 周末， 你 快 去 网上 报名 吧。|zhège zhōumò, nǐ kuài qù wǎngshang bàomíng ba.|Cuối tuần này, cậu mau lên mạng đăng ký đi."
    ],
    "qs": [
     {
      "id": "n71-2-c1",
      "q": "说话 人 应该 马上 做 什么？|shuōhuà rén yīnggāi mǎshàng zuò shénme?|Người hỏi nên làm ngay việc gì?",
      "o": [
       "报名|bàomíng",
       "写 作文|xiě zuòwén",
       "买 词典|mǎi cídiǎn",
       "去 考试|qù kǎoshì"
      ],
      "e": 1,
      "x": {
       "y": "Người kia giục 你快去网上报名吧.",
       "n": [
        "Không ai nhắc đến viết văn.",
        "Không ai nhắc đến từ điển.",
        "Hội thoại nói đăng ký, chưa đến ngày thi."
       ],
       "g": "报名 = đăng ký"
      }
     }
    ]
   },
   {
    "id": "n71-3",
    "d": "hoi",
    "lines": [
     "A|期末 考试 的 重点 是 什么？|qīmò kǎoshì de zhòngdiǎn shì shénme?|Trọng tâm thi cuối kỳ là gì ạ?",
     "B|前 五 课 的 语法， 还有 阅读。|qián wǔ kè de yǔfǎ, háiyǒu yuèdú.|Ngữ pháp năm bài đầu, và phần đọc.",
     "A|作文 要 考 吗？|zuòwén yào kǎo ma?|Có thi viết văn không ạ?",
     "B|这 次 不 考， 下 个 学期 再 考。|zhè cì bù kǎo, xià ge xuéqī zài kǎo.|Lần này không thi, học kỳ sau mới thi."
    ],
    "qs": [
     {
      "id": "n71-3-c1",
      "q": "期末 考试 不 考 什么？|qīmò kǎoshì bù kǎo shénme?|Thi cuối kỳ không thi gì?",
      "o": [
       "作文|zuòwén",
       "语法|yǔfǎ",
       "阅读|yuèdú",
       "前 五 课|qián wǔ kè"
      ],
      "e": 3,
      "x": {
       "y": "Khi được hỏi về viết văn, thầy nói 这次不考.",
       "n": [
        "Thầy nói có ngữ pháp năm bài đầu.",
        "Thầy nói có phần đọc.",
        "Đó là nội dung sẽ thi."
       ],
       "g": "期末 = cuối kỳ · 重点 = trọng điểm · 阅读 = đọc · 作文 = bài văn"
      }
     }
    ]
   },
   {
    "id": "n71-4",
    "d": "hoi",
    "lines": [
     "A|老师 还 没 点名 吧？|lǎoshī hái méi diǎnmíng ba?|Thầy chưa điểm danh phải không?",
     "B|点 完 了， 你 怎么 又 迟到 了？|diǎn wán le, nǐ zěnme yòu chídào le?|Điểm xong rồi, sao cậu lại muộn nữa?",
     "A|我 昨天 晚上 看 试题 看到 一 点。|wǒ zuótiān wǎnshang kàn shìtí kàndào yì diǎn.|Tối qua mình xem đề thi đến một giờ.",
     "B|即使 再 忙， 也 要 早 一点儿 睡觉。|jíshǐ zài máng, yě yào zǎo yìdiǎnr shuìjiào.|Dù bận đến mấy cũng phải ngủ sớm chứ."
    ],
    "qs": [
     {
      "id": "n71-4-c1",
      "q": "说话 人 为什么 迟到？|shuōhuà rén wèishénme chídào?|Vì sao người ấy đến muộn?",
      "o": [
       "睡 得 太 晚|shuì de tài wǎn",
       "路 上车 多|lù shàngchē duō",
       "去 报名 了|qù bàomíng le",
       "忘 了 时间|wàngle shíjiān"
      ],
      "e": 2,
      "x": {
       "y": "Người ấy nói 我昨天晚上看试题看到一点.",
       "n": [
        "Không ai nhắc đến giao thông.",
        "Không ai nhắc đến đăng ký.",
        "Người ấy xem đề đến một giờ đêm."
       ],
       "g": "点名 = điểm danh · 试题 = đề thi · 即使 = cho dù"
      }
     }
    ]
   },
   {
    "id": "n71-5",
    "d": "cau",
    "lines": [
     "|高考 快 到 了， 很 多 考生 非常 紧张。 其实， 考试 以前 最 重要 的 不 是 再 做 多少 试题， 是 睡 好 觉、 吃 好 饭。 到 了 教室， 先 仔细 看 一 遍 题， 不要 着急 写 答案。|gāokǎo kuài dào le, hěn duō kǎoshēng fēicháng jǐnzhāng. qíshí, kǎoshì yǐqián zuì zhòngyào de bú shì zài zuò duōshao shìtí, shì shuì hǎo jiào, chī hǎo fàn. dàole jiàoshì, xiān zǐxì kàn yí biàn tí, búyào zháojí xiě dá'àn.|Sắp đến kỳ thi đại học, nhiều thí sinh rất căng thẳng. Thực ra trước kỳ thi, quan trọng nhất không phải là làm thêm bao nhiêu đề mà là ngủ ngon, ăn uống tốt. Vào phòng thi, trước tiên đọc kỹ đề một lượt, đừng vội viết đáp án."
    ],
    "qs": [
     {
      "id": "n71-5-c1",
      "q": "说话 人 认为 考试 以前 什么 最 重要？|shuōhuà rén rènwéi kǎoshì yǐqián shénme zuì zhòngyào?|Theo người nói, trước kỳ thi điều gì quan trọng nhất?",
      "o": [
       "吃 好 睡 好|chī hǎo shuì hǎo",
       "多 做 试题|duō zuò shìtí",
       "早 一点儿 报名|zǎo yìdiǎnr bàomíng",
       "写 作文|xiě zuòwén"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 最重要的…是睡好觉、吃好饭.",
       "n": [
        "Đoạn nói đó không phải điều quan trọng nhất.",
        "Đoạn không nhắc đến đăng ký.",
        "Đoạn không nhắc đến viết văn."
       ],
       "g": "高考 = kỳ thi đại học · 考生 = thí sinh · 试题 = đề thi · 仔细 = cẩn thận, kỹ càng"
      }
     }
    ]
   },
   {
    "id": "n71-6",
    "d": "cau",
    "lines": [
     "|我们 小组 有 四 个 人， 每 个 星期 三 一起 学习。 大明 负责 语法， 小文 负责 阅读， 我 负责 听力。 即使 是 期中 考试 以前 最 忙 的 时候， 我们 也 一起 学习。 年底 考试 的 时候， 四 个 人 的 分数 都 提高 了。|wǒmen xiǎozǔ yǒu sì ge rén, měi ge xīngqī sān yìqǐ xuéxí. Dàmíng fùzé yǔfǎ, Xiǎo Wén fùzé yuèdú, wǒ fùzé tīnglì. jíshǐ shì qīzhōng kǎoshì yǐqián zuì máng de shíhou, wǒmen yě yìqǐ xuéxí. niándǐ kǎoshì de shíhou, sì ge rén de fēnshù dōu tígāo le.|Nhóm tôi có bốn người, thứ tư hằng tuần cùng học. Đại Minh phụ trách ngữ pháp, Tiểu Văn phụ trách đọc, tôi phụ trách nghe. Ngay cả lúc bận nhất trước kỳ thi giữa kỳ chúng tôi cũng học cùng nhau. Đến kỳ thi cuối năm, điểm của cả bốn người đều tăng."
    ],
    "qs": [
     {
      "id": "n71-6-c1",
      "q": "小文 负责 什么？|Xiǎo Wén fùzé shénme?|Tiểu Văn phụ trách gì?",
      "o": [
       "阅读|yuèdú",
       "语法|yǔfǎ",
       "听力|tīnglì",
       "作文|zuòwén"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 小文负责阅读.",
       "n": [
        "Đó là phần của Đại Minh.",
        "Đó là phần của người nói.",
        "Đoạn không nhắc đến viết văn."
       ],
       "g": "小组 = nhóm · 阅读 = đọc · 即使 = cho dù · 期中 = giữa kỳ"
      }
     }
    ]
   }
  ]
 },
 "72": {
  "texts": [
   {
    "id": "n72-1",
    "d": "hoi",
    "lines": [
     "A|你 猜 猜， 这 件 衬衫 多少 钱？|nǐ cāi cai, zhè jiàn chènshān duōshao qián?|Cậu đoán xem cái áo sơ mi này bao nhiêu tiền?",
     "B|我 估计 不 到 两 百 块。|wǒ gūjì bú dào liǎng bǎi kuài.|Mình đoán chưa đến hai trăm tệ."
    ],
    "qs": [
     {
      "id": "n72-1-c1",
      "q": "说话 人 觉得 衬衫 多少 钱？|shuōhuà rén juéde chènshān duōshao qián?|Người ấy đoán áo giá bao nhiêu?",
      "o": [
       "不 到 两 百 块|bú dào liǎng bǎi kuài",
       "三 百 块|sān bǎi kuài",
       "五 百 块|wǔ bǎi kuài",
       "两 千 块|liǎng qiān kuài"
      ],
      "e": 1,
      "x": {
       "y": "Người ấy nói 我估计不到两百块.",
       "n": [
        "Người ấy nói chưa đến hai trăm.",
        "Người ấy nói chưa đến hai trăm.",
        "Người ấy nói hai trăm, không phải hai nghìn."
       ],
       "g": "猜 = đoán · 估计 = ước chừng"
      }
     }
    ]
   },
   {
    "id": "n72-2",
    "d": "hoi",
    "lines": [
     "A|你 为什么 反对 孩子 学 钢琴？|nǐ wèishénme fǎnduì háizi xué gāngqín?|Sao anh phản đối cho con học piano?",
     "B|我 不 反对， 只是 建议 先 问 问 孩子 的 想法。|wǒ bù fǎnduì, zhǐshì jiànyì xiān wèn wen háizi de xiǎngfǎ.|Anh không phản đối, chỉ gợi ý hỏi ý con trước đã."
    ],
    "qs": [
     {
      "id": "n72-2-c1",
      "q": "说话 人 是 什么 意思？|shuōhuà rén shì shénme yìsi?|Ý người ấy là gì?",
      "o": [
       "先 问 孩子|xiān wèn háizi",
       "不 让 孩子 学|bú ràng háizi xué",
       "钢琴 太 贵|gāngqín tài guì",
       "自己 想 学|zìjǐ xiǎng xué"
      ],
      "e": 1,
      "x": {
       "y": "Người ấy nói 建议先问问孩子的想法.",
       "n": [
        "Người ấy nói 我不反对.",
        "Không ai nhắc đến giá.",
        "Người ấy đang nói về con."
       ],
       "g": "反对 = phản đối · 建议 = đề nghị · 想法 = ý nghĩ"
      }
     }
    ]
   },
   {
    "id": "n72-3",
    "d": "hoi",
    "lines": [
     "A|会议 的 结果 怎么样？|huìyì de jiéguǒ zěnmeyàng?|Kết quả cuộc họp thế nào?",
     "B|大家 的 意见 不同， 还 没 决定。|dàjiā de yìjiàn bùtóng, hái méi juédìng.|Ý kiến mọi người khác nhau, vẫn chưa quyết định.",
     "A|关键 问题 是 什么？|guānjiàn wèntí shì shénme?|Vấn đề mấu chốt là gì?",
     "B|钱 太 少， 经理 还 在 考虑 办法。|qián tài shǎo, jīnglǐ hái zài kǎolǜ bànfǎ.|Ít tiền quá, giám đốc vẫn đang nghĩ cách."
    ],
    "qs": [
     {
      "id": "n72-3-c1",
      "q": "关键 问题 是 什么？|guānjiàn wèntí shì shénme?|Vấn đề mấu chốt là gì?",
      "o": [
       "钱 太 少|qián tài shǎo",
       "时间 太 短|shíjiān tài duǎn",
       "人 太 少|rén tài shǎo",
       "经理 不 同意|jīnglǐ bù tóngyì"
      ],
      "e": 3,
      "x": {
       "y": "Người kia nói 钱太少.",
       "n": [
        "Người kia nói thiếu tiền.",
        "Không ai nhắc đến thiếu người.",
        "Giám đốc đang nghĩ cách."
       ],
       "g": "结果 = kết quả · 意见 = ý kiến · 关键 = then chốt · 考虑 = cân nhắc"
      }
     }
    ]
   },
   {
    "id": "n72-4",
    "d": "hoi",
    "lines": [
     "A|这 两 个 词 的 意思 相同 吗？|zhè liǎng ge cí de yìsi xiāngtóng ma?|Hai từ này nghĩa giống nhau không ạ?",
     "B|不 相同， 有 一点儿 区别。|bù xiāngtóng, yǒu yìdiǎnr qūbié.|Không giống, có khác một chút.",
     "A|您 能 给 我 解释 一下 吗？|nín néng gěi wǒ jiěshì yíxià ma?|Thầy giải thích giúp em được không ạ?",
     "B|好， 我 用 两 个 例子 说明。|hǎo, wǒ yòng liǎng ge lìzi shuōmíng.|Được, thầy dùng hai ví dụ để giải thích."
    ],
    "qs": [
     {
      "id": "n72-4-c1",
      "q": "老师 打算 怎么 解释？|lǎoshī dǎsuàn zěnme jiěshì?|Thầy định giải thích thế nào?",
      "o": [
       "用 例子 说明|yòng lìzi shuōmíng",
       "看 词典|kàn cídiǎn",
       "看 图片|kàn túpiàn",
       "问 同学|wèn tóngxué"
      ],
      "e": 3,
      "x": {
       "y": "Thầy nói 我用两个例子说明.",
       "n": [
        "Thầy không nhắc đến từ điển.",
        "Thầy không nhắc đến hình.",
        "Thầy tự giải thích."
       ],
       "g": "相同 = giống nhau · 区别 = khác biệt · 解释 = giải thích · 说明 = giải thích, nói rõ"
      }
     }
    ]
   },
   {
    "id": "n72-5",
    "d": "cau",
    "lines": [
     "|有 人 做 过 一 个 研究： 让 两 组 学生 学 同样 的 词语， 第 一 组 学 完 就 睡觉， 第二 组 学 完 看 电视。 结果 第 一 组 记住 的 词 更 多。 这 说明， 睡 得 好 对 学习 很 有 帮助。|yǒu rén zuòguo yí ge yánjiū: ràng liǎng zǔ xuésheng xué tóngyàng de cíyǔ, dì yī zǔ xué wán jiù shuìjiào, dì'èr zǔ xué wán kàn diànshì. jiéguǒ dì yī zǔ jìzhù de cí gèng duō. zhè shuōmíng, shuì de hǎo duì xuéxí hěn yǒu bāngzhù.|Có người làm một nghiên cứu: cho hai nhóm học sinh học cùng những từ như nhau, nhóm một học xong thì đi ngủ, nhóm hai học xong thì xem ti vi. Kết quả nhóm một nhớ được nhiều từ hơn. Điều đó cho thấy ngủ ngon rất có ích cho việc học."
    ],
    "qs": [
     {
      "id": "n72-5-c1",
      "q": "第 一 组 学 完 以后 做 什么？|dì yī zǔ xué wán yǐhòu zuò shénme?|Nhóm một học xong làm gì?",
      "o": [
       "睡觉|shuìjiào",
       "看 电视|kàn diànshì",
       "再 学 一 遍|zài xué yí biàn",
       "做 试题|zuò shìtí"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 第一组学完就睡觉.",
       "n": [
        "Đó là nhóm hai.",
        "Đoạn không nói vậy.",
        "Đoạn không nhắc đến làm đề."
       ],
       "g": "研究 = nghiên cứu · 同样 = giống nhau · 结果 = kết quả · 说明 = giải thích, nói rõ"
      }
     }
    ]
   },
   {
    "id": "n72-6",
    "d": "cau",
    "lines": [
     "|别人 的 意见 不 一定 都 对， 但是 应该 先 听 完 再 判断。 如果 你 一 听到 不同 的 看法 就 反对， 以后 就 没有 人 愿意 给 你 建议 了。 因此， 听 别人 说话 也 是 一 种 能力。|biéren de yìjiàn bù yídìng dōu duì, dànshì yīnggāi xiān tīng wán zài pànduàn. rúguǒ nǐ yì tīngdào bùtóng de kànfǎ jiù fǎnduì, yǐhòu jiù méiyǒu rén yuànyì gěi nǐ jiànyì le. yīncǐ, tīng biéren shuōhuà yě shì yì zhǒng nénglì.|Ý kiến của người khác không nhất thiết đều đúng, nhưng nên nghe hết rồi mới phán đoán. Nếu vừa nghe ý kiến khác là phản đối thì sau này sẽ không ai muốn góp ý cho bạn. Vì vậy, lắng nghe người khác cũng là một năng lực."
    ],
    "qs": [
     {
      "id": "n72-6-c1",
      "q": "说话 人 建议 怎么 做？|shuōhuà rén jiànyì zěnme zuò?|Người nói khuyên làm gì?",
      "o": [
       "先 听 完 别人 的 意见|xiān tīng wán biéren de yìjiàn",
       "同意 每 个 人|tóngyì měi ge rén",
       "少 跟 别人 说话|shǎo gēn biéren shuōhuà",
       "多 给 别人 意见|duō gěi biéren yìjiàn"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 应该先听完再判断.",
       "n": [
        "Đoạn nói ý kiến không nhất thiết đều đúng.",
        "Đoạn khuyên lắng nghe.",
        "Đoạn nói về nghe ý kiến, không phải góp ý."
       ],
       "g": "意见 = ý kiến · 判断 = phán đoán · 看法 = quan điểm · 反对 = phản đối"
      }
     }
    ]
   }
  ]
 },
 "73": {
  "texts": [
   {
    "id": "n73-1",
    "d": "hoi",
    "lines": [
     "A|你 老家 在 哪儿？|nǐ lǎojiā zài nǎr?|Quê bạn ở đâu?",
     "B|在 农村， 父母 还 住 在 那儿。|zài nóngcūn, fùmǔ hái zhù zài nàr.|Ở nông thôn, bố mẹ mình vẫn sống ở đó."
    ],
    "qs": [
     {
      "id": "n73-1-c1",
      "q": "说话 人 的 父母 住 在 哪儿？|shuōhuà rén de fùmǔ zhù zài nǎr?|Bố mẹ người ấy sống ở đâu?",
      "o": [
       "农村|nóngcūn",
       "北京|Běijīng",
       "市区|shìqū",
       "国外|guówài"
      ],
      "e": 1,
      "x": {
       "y": "Người ấy nói 在农村，父母还住在那儿.",
       "n": [
        "Không ai nhắc đến Bắc Kinh.",
        "Người ấy nói ở nông thôn.",
        "Không ai nhắc đến nước ngoài."
       ],
       "g": "老家 = quê nhà · 农村 = nông thôn · 父母 = bố mẹ"
      }
     }
    ]
   },
   {
    "id": "n73-2",
    "d": "hoi",
    "lines": [
     "A|照片 上 的 这 位 是 你 父亲 吗？|zhàopiàn shang de zhè wèi shì nǐ fùqīn ma?|Người trong ảnh là bố cậu à?",
     "B|不 是， 是 我 母亲 的 哥哥。|bú shì, shì wǒ mǔqīn de gēge.|Không, là anh trai của mẹ mình."
    ],
    "qs": [
     {
      "id": "n73-2-c1",
      "q": "照片 上 的 人 是 谁？|zhàopiàn shang de rén shì shéi?|Người trong ảnh là ai?",
      "o": [
       "母亲 的 哥哥|mǔqīn de gēge",
       "父亲|fùqīn",
       "父亲 的 弟弟|fùqīn de dìdi",
       "孙子|sūnzi"
      ],
      "e": 1,
      "x": {
       "y": "Người ấy nói 是我母亲的哥哥.",
       "n": [
        "Người ấy nói 不是.",
        "Người ấy nói là anh của mẹ.",
        "Không ai nhắc đến cháu."
       ],
       "g": "父亲 = bố · 母亲 = mẹ"
      }
     }
    ]
   },
   {
    "id": "n73-3",
    "d": "hoi",
    "lines": [
     "A|这个 周末 你们 去 哪儿 玩儿？|zhège zhōumò nǐmen qù nǎr wánr?|Cuối tuần này nhà cậu đi đâu chơi?",
     "B|带 孩子 去 看 爷爷， 他 最 喜欢 这个 孙女。|dài háizi qù kàn yéye, tā zuì xǐhuan zhège sūnnǚ.|Đưa con đi thăm ông nội, ông thích cô cháu gái này nhất.",
     "A|爷爷 身体 好 吗？|yéye shēntǐ hǎo ma?|Ông có khỏe không?",
     "B|很 好， 每天 在 村 里 跟 邻居 聊天儿。|hěn hǎo, měitiān zài cūn li gēn línjū liáotiānr.|Khỏe lắm, ngày nào cũng trò chuyện với hàng xóm trong làng."
    ],
    "qs": [
     {
      "id": "n73-3-c1",
      "q": "周末 他们 要 做 什么？|zhōumò tāmen yào zuò shénme?|Cuối tuần họ làm gì?",
      "o": [
       "去 看 爷爷|qù kàn yéye",
       "请 邻居 吃饭|qǐng línjū chīfàn",
       "去 公园|qù gōngyuán",
       "在家 休息|zàijiā xiūxi"
      ],
      "e": 1,
      "x": {
       "y": "Người ấy nói 带孩子去看爷爷.",
       "n": [
        "Hàng xóm là người ông hay trò chuyện.",
        "Không ai nhắc đến công viên.",
        "Họ về thăm ông."
       ],
       "g": "孙女 = cháu gái · 村 = làng"
      }
     }
    ]
   },
   {
    "id": "n73-4",
    "d": "hoi",
    "lines": [
     "A|你 有 兄弟 姐妹 吗？|nǐ yǒu xiōngdì jiěmèi ma?|Cậu có anh chị em không?",
     "B|有 一 个 弟弟， 我们 俩 只 差 一 岁。|yǒu yí ge dìdi, wǒmen liǎ zhǐ chà yí suì.|Có một em trai, hai anh em chỉ kém nhau một tuổi.",
     "A|童年 一定 很 有意思 吧？|tóngnián yídìng hěn yǒuyìsi ba?|Tuổi thơ chắc vui lắm nhỉ?",
     "B|是 啊， 那 时候 我们 天 天 去 河 里 游泳。|shì a, nà shíhou wǒmen tiān tiān qù hé li yóuyǒng.|Ừ, hồi đó ngày nào bọn mình cũng ra sông bơi."
    ],
    "qs": [
     {
      "id": "n73-4-c1",
      "q": "他们 小时候 常常 做 什么？|tāmen xiǎoshíhou chángcháng zuò shénme?|Hồi nhỏ họ thường làm gì?",
      "o": [
       "游泳|yóuyǒng",
       "爬 山|pá shān",
       "踢 足球|tī zúqiú",
       "看 电视|kàn diànshì"
      ],
      "e": 3,
      "x": {
       "y": "Người ấy nói 我们天天去河里游泳.",
       "n": [
        "Không ai nhắc đến leo núi.",
        "Không ai nhắc đến bóng đá.",
        "Không ai nhắc đến ti vi."
       ],
       "g": "兄弟 = anh em · 童年 = tuổi thơ"
      }
     }
    ]
   },
   {
    "id": "n73-5",
    "d": "cau",
    "lines": [
     "|什么 是 幸福？ 我 母亲 说， 一 家人 健康， 每天 能 坐 在 一起 吃 晚饭， 就是 幸福。 以前 我 不 懂， 离开 家乡 工作 以后， 我 才 明白 她 的 话。 现在 无论 多 忙， 每 个 月 我 都 要 回家 一 次。|shénme shì xìngfú? wǒ mǔqīn shuō, yì jiārén jiànkāng, měitiān néng zuò zài yìqǐ chī wǎnfàn, jiùshì xìngfú. yǐqián wǒ bù dǒng, líkāi jiāxiāng gōngzuò yǐhòu, wǒ cái míngbai tā de huà. xiànzài wúlùn duō máng, měi ge yuè wǒ dōu yào huíjiā yí cì.|Hạnh phúc là gì? Mẹ tôi nói, cả nhà khỏe mạnh, ngày nào cũng ngồi ăn tối cùng nhau là hạnh phúc. Trước đây tôi không hiểu, rời quê đi làm rồi tôi mới hiểu lời bà. Bây giờ dù bận đến đâu, mỗi tháng tôi đều về nhà một lần."
    ],
    "qs": [
     {
      "id": "n73-5-c1",
      "q": "说话 人 多 久 回 一 次 家？|shuōhuà rén duō jiǔ huí yí cì jiā?|Bao lâu người nói về nhà một lần?",
      "o": [
       "一 个 月|yí ge yuè",
       "一 个 星期|yí ge xīngqī",
       "半年|bànnián",
       "一 年|yì nián"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 每个月我都要回家一次.",
       "n": [
        "Đoạn nói mỗi tháng một lần.",
        "Đoạn nói mỗi tháng một lần.",
        "Đoạn nói mỗi tháng một lần."
       ],
       "g": "幸福 = hạnh phúc · 母亲 = mẹ · 家乡 = quê hương · 无论 = bất luận"
      }
     }
    ]
   },
   {
    "id": "n73-6",
    "d": "cau",
    "lines": [
     "|我们 家 有 个 习惯， 家里 的 事 大家 一起 商量。 父亲 虽然 是 家长， 但是 每 次 都 先 听 我们 的 想法。 去年 买 房子， 十 岁 的 弟弟 也 说 了 自己 的 想法： 要 离 学校 近 一点儿。 最后 我们 真的 买 了 学校 旁边 的 房子。|wǒmen jiā yǒu ge xíguàn, jiālǐ de shì dàjiā yìqǐ shāngliang. fùqīn suīrán shì jiāzhǎng, dànshì měi cì dōu xiān tīng wǒmen de xiǎngfǎ. qùnián mǎi fángzi, shí suì de dìdi yě shuōle zìjǐ de xiǎngfǎ: yào lí xuéxiào jìn yìdiǎnr. zuìhòu wǒmen zhēnde mǎile xuéxiào pángbiān de fángzi.|Nhà tôi có một thói quen, việc trong nhà mọi người cùng bàn. Bố tuy là chủ gia đình nhưng lần nào cũng nghe chúng tôi nói trước. Năm ngoái mua nhà, em trai mười tuổi cũng nêu ý kiến: phải gần trường một chút. Cuối cùng nhà tôi mua thật căn nhà cạnh trường."
    ],
    "qs": [
     {
      "id": "n73-6-c1",
      "q": "弟弟 希望 房子 怎么样？|dìdi xīwàng fángzi zěnmeyàng?|Em trai muốn căn nhà thế nào?",
      "o": [
       "离 学校 近|lí xuéxiào jìn",
       "有 院子|yǒu yuànzi",
       "很 便宜|hěn piányi",
       "在 农村|zài nóngcūn"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 要离学校近一点儿.",
       "n": [
        "Đoạn không nhắc đến sân.",
        "Đoạn không nhắc đến giá.",
        "Đoạn không nhắc đến nông thôn."
       ],
       "g": "父亲 = bố · 家长 = phụ huynh"
      }
     }
    ]
   }
  ]
 },
 "74": {
  "texts": [
   {
    "id": "n74-1",
    "d": "hoi",
    "lines": [
     "A|你 小时候 的 理想 是 什么？|nǐ xiǎoshíhou de lǐxiǎng shì shénme?|Hồi nhỏ ước mơ của cậu là gì?",
     "B|成为 警察， 现在 我 真的 是 警察 了。|chéngwéi jǐngchá, xiànzài wǒ zhēnde shì jǐngchá le.|Làm cảnh sát, bây giờ mình là cảnh sát thật rồi."
    ],
    "qs": [
     {
      "id": "n74-1-c1",
      "q": "说话 人 现在 做 什么 工作？|shuōhuà rén xiànzài zuò shénme gōngzuò?|Bây giờ người ấy làm nghề gì?",
      "o": [
       "警察|jǐngchá",
       "医生|yīshēng",
       "老师|lǎoshī",
       "律师|lǜshī"
      ],
      "e": 1,
      "x": {
       "y": "Người ấy nói 现在我真的是警察了.",
       "n": [
        "Không ai nhắc đến bác sĩ.",
        "Không ai nhắc đến giáo viên.",
        "Không ai nhắc đến luật sư."
       ],
       "g": "理想 = lý tưởng"
      }
     }
    ]
   },
   {
    "id": "n74-2",
    "d": "hoi",
    "lines": [
     "A|外面 的 情况 怎么样？ 还 在 下雨 吗？|wàimiàn de qíngkuàng zěnmeyàng? hái zài xiàyǔ ma?|Tình hình bên ngoài thế nào? Vẫn đang mưa à?",
     "B|还 在 下， 飞机 暂时 不 能 起飞。|hái zài xià, fēijī zànshí bù néng qǐfēi.|Vẫn mưa, máy bay tạm thời chưa cất cánh được."
    ],
    "qs": [
     {
      "id": "n74-2-c1",
      "q": "飞机 为什么 不 能 起飞？|fēijī wèishénme bù néng qǐfēi?|Vì sao máy bay chưa cất cánh được?",
      "o": [
       "下雨|xiàyǔ",
       "刮 风|guā fēng",
       "飞机 坏 了|fēijī huài le",
       "人 没 到|rén méi dào"
      ],
      "e": 1,
      "x": {
       "y": "Người ta hỏi có còn mưa không, người kia đáp 还在下.",
       "n": [
        "Người kia hỏi về mưa.",
        "Không ai nói máy bay hỏng.",
        "Không ai nói thiếu người."
       ],
       "g": "情况 = tình hình · 暂时 = tạm thời"
      }
     }
    ]
   },
   {
    "id": "n74-3",
    "d": "hoi",
    "lines": [
     "A|你 真的 要 放弃 这个 机会 吗？|nǐ zhēnde yào fàngqì zhège jīhuì ma?|Cậu định bỏ cơ hội này thật à?",
     "B|没 办法， 孩子 太 小， 我 不得不 在家 照顾。|méi bànfǎ, háizi tài xiǎo, wǒ bùdébù zàijiā zhàogù.|Chẳng còn cách nào, con nhỏ quá, mình buộc phải ở nhà chăm.",
     "A|你 以后 会 后悔 的。|nǐ yǐhòu huì hòuhuǐ de.|Sau này cậu sẽ hối hận đấy.",
     "B|没关系， 将来 还 会 有 机会 的。|méiguānxi, jiānglái hái huì yǒu jīhuì de.|Không sao, sau này sẽ còn cơ hội."
    ],
    "qs": [
     {
      "id": "n74-3-c1",
      "q": "说话 人 为什么 放弃 机会？|shuōhuà rén wèishénme fàngqì jīhuì?|Vì sao người ấy bỏ cơ hội?",
      "o": [
       "要 照顾 孩子|yào zhàogù háizi",
       "没有 信心|méiyǒu xìnxīn",
       "身体 不 好|shēntǐ bù hǎo",
       "工资 太 低|gōngzī tài dī"
      ],
      "e": 1,
      "x": {
       "y": "Người ấy nói 孩子太小，我不得不在家照顾.",
       "n": [
        "Người ấy không nói thiếu tự tin.",
        "Không ai nhắc đến sức khỏe.",
        "Không ai nhắc đến lương."
       ],
       "g": "放弃 = từ bỏ · 不得不 = đành phải · 将来 = tương lai"
      }
     }
    ]
   },
   {
    "id": "n74-4",
    "d": "hoi",
    "lines": [
     "A|我 昨天 晚上 做梦， 梦 见 自己 会 飞。|wǒ zuótiān wǎnshang zuòmèng, mèng jiàn zìjǐ huì fēi.|Tối qua mình mơ thấy mình biết bay.",
     "B|你 想 飞 去 哪儿？|nǐ xiǎng fēi qù nǎr?|Cậu muốn bay đi đâu?",
     "A|飞 到 海 上， 看 看 日出。|fēi dào hǎi shang, kàn kan rìchū.|Bay ra biển ngắm mặt trời mọc.",
     "B|那 我们 周末 去 海 边 吧， 不用 做梦！|nà wǒmen zhōumò qù hǎi biān ba, búyòng zuòmèng!|Vậy cuối tuần mình ra biển nhé, khỏi cần mơ!"
    ],
    "qs": [
     {
      "id": "n74-4-c1",
      "q": "他们 周末 可能 去 哪儿？|tāmen zhōumò kěnéng qù nǎr?|Cuối tuần họ có thể đi đâu?",
      "o": [
       "海 边|hǎi biān",
       "山 上|shān shang",
       "机场|jīchǎng",
       "公园|gōngyuán"
      ],
      "e": 3,
      "x": {
       "y": "Người kia nói 那我们周末去海边吧.",
       "n": [
        "Không ai nhắc đến núi.",
        "Bay chỉ là trong mơ.",
        "Không ai nhắc đến công viên."
       ],
       "g": "做梦 = mơ · 梦 = giấc mơ"
      }
     }
    ]
   },
   {
    "id": "n74-5",
    "d": "cau",
    "lines": [
     "|我 爸爸 以前 希望 我 成为 医生， 可是 我 的 梦想 是 画 画。 开始 的 时候 他 不 接受， 我们 为 这 件 事 说 过 很 多 次。 后来 他 看到 我 每天 画 到 夜 里 两 点， 就 改变 了 想法。 他 说： 既然 喜欢， 就 不要 放弃。|wǒ bàba yǐqián xīwàng wǒ chéngwéi yīshēng, kěshì wǒ de mèngxiǎng shì huà huà. kāishǐ de shíhou tā bù jiēshòu, wǒmen wèi zhè jiàn shì shuōguo hěn duō cì. hòulái tā kàndào wǒ měitiān huà dào yè li liǎng diǎn, jiù gǎibiànle xiǎngfǎ. tā shuō: jìrán xǐhuan, jiù búyào fàngqì.|Bố tôi trước đây muốn tôi làm bác sĩ, nhưng ước mơ của tôi là vẽ. Lúc đầu ông không chấp nhận, chúng tôi nói với nhau nhiều lần về chuyện này. Sau đó thấy ngày nào tôi cũng vẽ đến hai giờ đêm, ông đổi ý. Ông nói: đã thích thì đừng bỏ cuộc."
    ],
    "qs": [
     {
      "id": "n74-5-c1",
      "q": "爸爸 后来 怎么样？|bàba hòulái zěnmeyàng?|Sau đó người bố thế nào?",
      "o": [
       "同意 我 画 画|tóngyì wǒ huà huà",
       "让 我 做 医生|ràng wǒ zuò yīshēng",
       "不 跟 我 说话|bù gēn wǒ shuōhuà",
       "自己 学 画 画|zìjǐ xué huà huà"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói ông 改变了想法 và khuyên đừng bỏ cuộc.",
       "n": [
        "Đó là mong muốn trước đây.",
        "Đoạn không nói vậy.",
        "Người vẽ là người nói."
       ],
       "g": "梦想 = ước mơ · 接受 = tiếp nhận · 改变 = thay đổi · 放弃 = từ bỏ"
      }
     }
    ]
   },
   {
    "id": "n74-6",
    "d": "cau",
    "lines": [
     "|尊重 别人， 就是 接受 别人 跟 自己 不 一样。 你 喜欢 安静， 别人 可能 喜欢 说话。 你 觉得 重要 的 事， 别人 可能 觉得 没意思。 不用 改变 对方， 也 不用 改变 自己， 互相 理解 就 好。|zūnzhòng biéren, jiùshì jiēshòu biéren gēn zìjǐ bù yíyàng. nǐ xǐhuan ānjìng, biéren kěnéng xǐhuan shuōhuà. nǐ juéde zhòngyào de shì, biéren kěnéng juéde méiyìsi. búyòng gǎibiàn duìfāng, yě búyòng gǎibiàn zìjǐ, hùxiāng lǐjiě jiù hǎo.|Tôn trọng người khác là chấp nhận họ khác mình. Bạn thích yên tĩnh, người khác có thể thích nói chuyện. Việc bạn thấy quan trọng, người khác có thể thấy vô vị. Không cần thay đổi người ta, cũng không cần thay đổi mình, hiểu nhau là được."
    ],
    "qs": [
     {
      "id": "n74-6-c1",
      "q": "说话 人 认为 尊重 是 什么？|shuōhuà rén rènwéi zūnzhòng shì shénme?|Theo người nói, tôn trọng là gì?",
      "o": [
       "接受 不同|jiēshòu bùtóng",
       "改变 对方|gǎibiàn duìfāng",
       "帮助 别人|bāngzhù biéren",
       "总是 同意 别人|zǒngshì tóngyì biéren"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 尊重别人，就是接受别人跟自己不一样.",
       "n": [
        "Đoạn nói không cần thay đổi người ta.",
        "Đoạn không nói đến giúp đỡ.",
        "Đoạn nói hiểu nhau, không phải luôn đồng ý."
       ],
       "g": "尊重 = tôn trọng · 接受 = tiếp nhận · 改变 = thay đổi"
      }
     }
    ]
   }
  ]
 },
 "75": {
  "texts": [
   {
    "id": "n75-1",
    "d": "hoi",
    "lines": [
     "A|昨天 的 比赛 有 多少 观众？|zuótiān de bǐsài yǒu duōshao guānzhòng?|Trận đấu hôm qua có bao nhiêu khán giả?",
     "B|大约 两 千 人， 非常 热闹。|dàyuē liǎng qiān rén, fēicháng rènao.|Khoảng hai nghìn người, vô cùng náo nhiệt."
    ],
    "qs": [
     {
      "id": "n75-1-c1",
      "q": "昨天 有 多少 观众？|zuótiān yǒu duōshao guānzhòng?|Hôm qua có bao nhiêu khán giả?",
      "o": [
       "两 千 人 左右|liǎng qiān rén zuǒyòu",
       "两 百 人 左右|liǎng bǎi rén zuǒyòu",
       "一 千 人 左右|yì qiān rén zuǒyòu",
       "两 万 人 左右|liǎng wàn rén zuǒyòu"
      ],
      "e": 1,
      "x": {
       "y": "Người kia nói 大约两千人.",
       "n": [
        "Người kia nói hai nghìn.",
        "Người kia nói hai nghìn.",
        "Người kia nói hai nghìn, không phải hai vạn."
       ],
       "g": "观众 = khán giả · 大约 = khoảng · 热闹 = nhộn nhịp"
      }
     }
    ]
   },
   {
    "id": "n75-2",
    "d": "hoi",
    "lines": [
     "A|你 写 日记 吗？|nǐ xiě rìjì ma?|Cậu có viết nhật ký không?",
     "B|写， 睡觉 之前 写 十 分钟， 已经 写 了 五 年 了。|xiě, shuìjiào zhīqián xiě shí fēnzhōng, yǐjīng xiěle wǔ nián le.|Có, viết mười phút trước khi ngủ, đã viết năm năm rồi."
    ],
    "qs": [
     {
      "id": "n75-2-c1",
      "q": "说话 人 什么 时候 写 日记？|shuōhuà rén shénme shíhou xiě rìjì?|Người ấy viết nhật ký khi nào?",
      "o": [
       "睡觉 以前|shuìjiào yǐqián",
       "起床 以后|qǐchuáng yǐhòu",
       "午饭 以后|wǔfàn yǐhòu",
       "每 个 周末|měi ge zhōumò"
      ],
      "e": 1,
      "x": {
       "y": "Người ấy nói 睡觉之前写十分钟.",
       "n": [
        "Người ấy viết trước khi ngủ.",
        "Người ấy viết trước khi ngủ.",
        "Người ấy không nói chỉ viết cuối tuần."
       ],
       "g": "日记 = nhật ký · 之前 = trước đó"
      }
     }
    ]
   },
   {
    "id": "n75-3",
    "d": "hoi",
    "lines": [
     "A|学校 下 个 月 要 举办 唱歌 大赛， 你 参加 吗？|xuéxiào xià ge yuè yào jǔbàn chànggē dàsài, nǐ cānjiā ma?|Tháng sau trường tổ chức cuộc thi hát, cậu tham gia không?",
     "B|我 唱 得 不 好， 去 当 观众 吧。|wǒ chàng de bù hǎo, qù dāng guānzhòng ba.|Mình hát không hay, đi làm khán giả thôi.",
     "A|获奖 的 人 可以 去 北京 旅游。|huòjiǎng de rén kěyǐ qù Běijīng lǚyóu.|Người đoạt giải được đi du lịch Bắc Kinh.",
     "B|真的 吗？ 那 我 也 报名！|zhēnde ma? nà wǒ yě bàomíng!|Thật à? Vậy mình cũng đăng ký!"
    ],
    "qs": [
     {
      "id": "n75-3-c1",
      "q": "说话 人 为什么 决定 报名？|shuōhuà rén wèishénme juédìng bàomíng?|Vì sao người ấy quyết định đăng ký?",
      "o": [
       "想 去 北京|xiǎng qù Běijīng",
       "唱 得 很 好|chàng de hěn hǎo",
       "老师 要求 参加|lǎoshī yāoqiú cānjiā",
       "想 认识 朋友|xiǎng rènshi péngyou"
      ],
      "e": 2,
      "x": {
       "y": "Nghe giải thưởng là đi Bắc Kinh, người ấy mới đăng ký.",
       "n": [
        "Người ấy nói mình hát không hay.",
        "Không ai nhắc đến thầy cô.",
        "Không ai nhắc đến kết bạn."
       ],
       "g": "举办 = tổ chức · 大赛 = cuộc thi lớn · 当 = làm · 观众 = khán giả"
      }
     }
    ]
   },
   {
    "id": "n75-4",
    "d": "hoi",
    "lines": [
     "A|明天 参观 动物园， 几 点 出发？|míngtiān cānguān dòngwùyuán, jǐ diǎn chūfā?|Mai tham quan vườn thú, mấy giờ xuất phát?",
     "B|早上 八 点 在 学校 门口 见面。|zǎoshang bā diǎn zài xuéxiào ménkǒu jiànmiàn.|Tám giờ sáng gặp nhau ở cổng trường.",
     "A|要 自己 带 午饭 吗？|yào zìjǐ dài wǔfàn ma?|Có phải tự mang cơm trưa không?",
     "B|不用， 学校 准备 了 面包 和 水果。|búyòng, xuéxiào zhǔnbèile miànbāo hé shuǐguǒ.|Không cần, trường đã chuẩn bị bánh mì và trái cây."
    ],
    "qs": [
     {
      "id": "n75-4-c1",
      "q": "午饭 怎么办？|wǔfàn zěnmebàn?|Bữa trưa thì sao?",
      "o": [
       "学校 准备|xuéxiào zhǔnbèi",
       "自己 带|zìjǐ dài",
       "去 餐厅 吃|qù cāntīng chī",
       "回家 吃|huíjiā chī"
      ],
      "e": 3,
      "x": {
       "y": "Người kia nói 学校准备了面包和水果.",
       "n": [
        "Người kia nói 不用.",
        "Trường đã chuẩn bị đồ ăn.",
        "Không ai nói về nhà ăn."
       ],
       "g": "参观 = tham quan"
      }
     }
    ]
   },
   {
    "id": "n75-5",
    "d": "cau",
    "lines": [
     "|会员 朋友 们， 大家 好！ 我们 书店 开 了 三 年 了。 为了 感谢 大家， 这个 月 二 十 号 晚上 要 举行 晚会， 有 演出， 也 有 小 礼物。 加入 新 会员 的 朋友 还 可以 带 一 位 家人 参加。|huìyuán péngyoumen, dàjiā hǎo! wǒmen shūdiàn kāile sān nián le. wèile gǎnxiè dàjiā, zhège yuè èrshí hào wǎnshang yào jǔxíng wǎnhuì, yǒu yǎnchū, yě yǒu xiǎo lǐwù. jiārù xīn huìyuán de péngyou hái kěyǐ dài yí wèi jiārén cānjiā.|Chào các bạn hội viên! Hiệu sách chúng tôi mở được ba năm rồi. Để cảm ơn mọi người, tối ngày hai mươi tháng này sẽ tổ chức dạ hội, có biểu diễn, cũng có quà nhỏ. Bạn nào mới gia nhập còn được dẫn theo một người nhà."
    ],
    "qs": [
     {
      "id": "n75-5-c1",
      "q": "二 十 号 晚上 有 什么 活动？|èrshí hào wǎnshang yǒu shénme huódòng?|Tối ngày hai mươi có hoạt động gì?",
      "o": [
       "晚会|wǎnhuì",
       "比赛|bǐsài",
       "体检|tǐjiǎn",
       "旅游|lǚyóu"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 二十号晚上要举行晚会.",
       "n": [
        "Đoạn không nhắc đến thi đấu.",
        "Đoạn không nhắc đến khám sức khỏe.",
        "Đoạn không nhắc đến du lịch."
       ],
       "g": "会员 = hội viên · 举行 = tổ chức, diễn ra · 加入 = tham gia · 活动 = hoạt động"
      }
     }
    ]
   },
   {
    "id": "n75-6",
    "d": "cau",
    "lines": [
     "|我 第 一 次 参赛 的 时候 只有 十 二 岁。 当时 我 站 在 前面， 看 着 下面 的 观众， 紧张 得 一 句 话 也 说 不 出来。 妈妈 在 下面 对 我 笑 了 笑， 我 才 慢 慢 开始 讲 故事。 那 次 我 没有 获奖， 但是 从 那 以后， 我 再 也 不 怕 在 很 多 人 面前 说话 了。|wǒ dì yī cì cānsài de shíhou zhǐyǒu shí'èr suì. dāngshí wǒ zhàn zài qiánmiàn, kànzhe xiàmiàn de guānzhòng, jǐnzhāng de yí jù huà yě shuō bu chūlai. māma zài xiàmiàn duì wǒ xiàole xiào, wǒ cái mànmàn kāishǐ jiǎng gùshi. nà cì wǒ méiyǒu huòjiǎng, dànshì cóng nà yǐhòu, wǒ zài yě bú pà zài hěn duō rén miànqián shuōhuà le.|Lần đầu dự thi tôi mới mười hai tuổi. Lúc đó đứng ở phía trước, nhìn khán giả bên dưới, tôi căng thẳng đến mức không nói nổi một câu. Mẹ ở dưới mỉm cười với tôi, tôi mới từ từ bắt đầu kể chuyện. Lần đó tôi không đoạt giải, nhưng từ đó tôi không còn sợ nói trước đám đông nữa."
    ],
    "qs": [
     {
      "id": "n75-6-c1",
      "q": "参赛 以后 说话 人 有 什么 变化？|cānsài yǐhòu shuōhuà rén yǒu shénme biànhuà?|Sau cuộc thi người nói thay đổi thế nào?",
      "o": [
       "不 怕 在 大家 面前 说话|bú pà zài dàjiā miànqián shuōhuà",
       "天 天 写 日记|tiān tiān xiě rìjì",
       "不 想 再 参赛|bù xiǎng zài cānsài",
       "得 了 很 多 奖|déle hěn duō jiǎng"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 我再也不怕在很多人面前说话了.",
       "n": [
        "Đoạn không nhắc đến nhật ký.",
        "Đoạn không nói vậy.",
        "Lần đó người nói không đoạt giải."
       ],
       "g": "参赛 = tham gia thi · 当时 = lúc đó · 观众 = khán giả · 获奖 = đoạt giải"
      }
     }
    ]
   }
  ]
 },
 "76": {
  "texts": [
   {
    "id": "n76-1",
    "d": "hoi",
    "lines": [
     "A|你 跑 一 百 米 要 多 长 时间？|nǐ pǎo yì bǎi mǐ yào duō cháng shíjiān?|Cậu chạy một trăm mét mất bao lâu?",
     "B|目前 最 快 是 十 三 秒。|mùqián zuì kuài shì shísān miǎo.|Hiện giờ nhanh nhất là mười ba giây."
    ],
    "qs": [
     {
      "id": "n76-1-c1",
      "q": "说话 人 一 百 米 最 快 跑 多少 秒？|shuōhuà rén yì bǎi mǐ zuì kuài pǎo duōshao miǎo?|Người ấy chạy một trăm mét nhanh nhất bao nhiêu giây?",
      "o": [
       "十 三 秒|shísān miǎo",
       "十 二 秒|shí'èr miǎo",
       "三 十 秒|sānshí miǎo",
       "十 秒|shí miǎo"
      ],
      "e": 1,
      "x": {
       "y": "Người ấy nói 目前最快是十三秒.",
       "n": [
        "Người ấy nói mười ba giây.",
        "Người ấy nói mười ba, không phải ba mươi.",
        "Người ấy nói mười ba giây."
       ],
       "g": "目前 = hiện tại · 秒 = giây"
      }
     }
    ]
   },
   {
    "id": "n76-2",
    "d": "hoi",
    "lines": [
     "A|你 不 是 说 不 来 吗？ 怎么 又 来 了？|nǐ bú shì shuō bù lái ma? zěnme yòu lái le?|Không phải cậu bảo không đến à? Sao lại đến rồi?",
     "B|本来 要 加班， 经理 说 不用 了， 我 就 来 了。|běnlái yào jiābān, jīnglǐ shuō búyòng le, wǒ jiù lái le.|Vốn phải tăng ca, giám đốc bảo không cần nữa nên mình đến."
    ],
    "qs": [
     {
      "id": "n76-2-c1",
      "q": "说话 人 为什么 能 来？|shuōhuà rén wèishénme néng lái?|Vì sao người ấy đến được?",
      "o": [
       "不用 加班 了|búyòng jiābān le",
       "请假 了|qǐngjià le",
       "换 时间 了|huàn shíjiān le",
       "换 工作 了|huàn gōngzuò le"
      ],
      "e": 1,
      "x": {
       "y": "Người ấy nói 经理说不用了.",
       "n": [
        "Người ấy không nói xin nghỉ.",
        "Không ai nhắc đến đổi giờ.",
        "Không ai nhắc đến đổi việc."
       ],
       "g": "本来 = vốn dĩ"
      }
     }
    ]
   },
   {
    "id": "n76-3",
    "d": "hoi",
    "lines": [
     "A|我 老是 忘 带 钥匙， 怎么办？|wǒ lǎoshì wàng dài yàoshi, zěnmebàn?|Mình cứ hay quên mang chìa khóa, làm sao đây?",
     "B|你 可以 把 钥匙 挂 在 门 旁边。|nǐ kěyǐ bǎ yàoshi guà zài mén pángbiān.|Cậu có thể treo chìa khóa cạnh cửa.",
     "A|已经 挂 了， 可是 仍然 会 忘。|yǐjīng guà le, kěshì réngrán huì wàng.|Treo rồi mà vẫn quên.",
     "B|那 就 把 一 把 钥匙 放 在 我 家 吧。|nà jiù bǎ yì bǎ yàoshi fàng zài wǒ jiā ba.|Vậy để một chìa ở nhà mình đi."
    ],
    "qs": [
     {
      "id": "n76-3-c1",
      "q": "最后 的 办法 是 什么？|zuìhòu de bànfǎ shì shénme?|Cách cuối cùng là gì?",
      "o": [
       "放 在 朋友 家|fàng zài péngyou jiā",
       "挂 在 门 旁边|guà zài mén pángbiān",
       "换 一 把 新 的|huàn yì bǎ xīn de",
       "放 在 背包 里|fàng zài bēibāo li"
      ],
      "e": 3,
      "x": {
       "y": "Người kia nói 把一把钥匙放在我家吧.",
       "n": [
        "Cách này đã thử mà vẫn quên.",
        "Không ai nhắc đến thay khóa.",
        "Không ai nhắc đến ba lô."
       ],
       "g": "老是 = luôn luôn · 仍然 = vẫn còn"
      }
     }
    ]
   },
   {
    "id": "n76-4",
    "d": "hoi",
    "lines": [
     "A|做 这个 菜， 首先 要 做 什么？|zuò zhège cài, shǒuxiān yào zuò shénme?|Làm món này đầu tiên phải làm gì?",
     "B|首先 把 肉 洗 干净， 其次 放 盐 和 油。|shǒuxiān bǎ ròu xǐ gānjìng, qícì fàng yán hé yóu.|Trước hết rửa sạch thịt, sau đó cho muối và dầu.",
     "A|接着 就 可以 烤 了 吗？|jiēzhe jiù kěyǐ kǎo le ma?|Tiếp theo là nướng được rồi à?",
     "B|别 急， 要 等 三 十 分钟 以后 再 烤。|bié jí, yào děng sānshí fēnzhōng yǐhòu zài kǎo.|Đừng vội, đợi ba mươi phút rồi mới nướng."
    ],
    "qs": [
     {
      "id": "n76-4-c1",
      "q": "放 盐 和 油 以后 要 做 什么？|fàng yán hé yóu yǐhòu yào zuò shénme?|Cho muối và dầu xong phải làm gì?",
      "o": [
       "等 三 十 分钟|děng sānshí fēnzhōng",
       "马上 烤|mǎshàng kǎo",
       "洗 肉|xǐ ròu",
       "加 水|jiā shuǐ"
      ],
      "e": 3,
      "x": {
       "y": "Người kia nói 要等三十分钟以后再烤.",
       "n": [
        "Người kia nói 别急.",
        "Đó là bước đầu tiên.",
        "Không ai nhắc đến thêm nước."
       ],
       "g": "首先 = trước tiên · 其次 = thứ hai · 接着 = tiếp theo"
      }
     }
    ]
   },
   {
    "id": "n76-5",
    "d": "cau",
    "lines": [
     "|时间 过 得 真 快， 我 来 中国 已经 超过 五 年 了。 刚 来 的 时候， 我 往往 听 不 懂 别人 说 什么， 买 东西 也 只能 用 手 说话。 现在， 我 不但 能 看 中文 电影， 而且 将要 在 一 所 中学 教 书。|shíjiān guò de zhēn kuài, wǒ lái Zhōngguó yǐjīng chāoguò wǔ nián le. gāng lái de shíhou, wǒ wǎngwǎng tīng bu dǒng biéren shuō shénme, mǎi dōngxi yě zhǐnéng yòng shǒu shuōhuà. xiànzài, wǒ búdàn néng kàn Zhōngwén diànyǐng, érqiě jiāngyào zài yì suǒ zhōngxué jiāo shū.|Thời gian trôi nhanh thật, tôi đến Trung Quốc đã hơn năm năm. Hồi mới sang, tôi thường nghe không hiểu người khác nói gì, mua đồ cũng chỉ biết ra hiệu bằng tay. Bây giờ tôi không những xem được phim tiếng Trung mà còn sắp dạy học ở một trường trung học."
    ],
    "qs": [
     {
      "id": "n76-5-c1",
      "q": "说话 人 将要 做 什么？|shuōhuà rén jiāngyào zuò shénme?|Người nói sắp làm gì?",
      "o": [
       "去 中学 教 书|qù zhōngxué jiāo shū",
       "去 看 电影|qù kàn diànyǐng",
       "离开 中国|líkāi Zhōngguó",
       "上 大学|shàng dàxué"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 将要在一所中学教书.",
       "n": [
        "Đoạn nói đã xem được phim tiếng Trung.",
        "Đoạn không nói vậy.",
        "Người nói đi dạy, không phải đi học."
       ],
       "g": "超过 = vượt quá · 往往 = thường thường · 将要 = sắp, chuẩn bị"
      }
     }
    ]
   },
   {
    "id": "n76-6",
    "d": "cau",
    "lines": [
     "|回忆 过去， 我们 往往 觉得 以前 更 好。 其实， 以前 也 有 很 多 烦恼， 只是 时间 长 了， 我们 忘 了 其中 不 愉快 的 事， 只 记住 了 美好 的。 所以， 不要 老是 回忆 过去， 目前 的 生活 同样 需要 我们 认真 去 过。|huíyì guòqù, wǒmen wǎngwǎng juéde yǐqián gèng hǎo. qíshí, yǐqián yě yǒu hěn duō fánnǎo, zhǐshì shíjiān cháng le, wǒmen wàngle qízhōng bù yúkuài de shì, zhǐ jìzhùle měihǎo de. suǒyǐ, búyào lǎoshì huíyì guòqù, mùqián de shēnghuó tóngyàng xūyào wǒmen rènzhēn qùguo.|Khi nhớ về quá khứ, ta thường thấy ngày xưa tốt hơn. Thực ra ngày xưa cũng nhiều phiền muộn, chỉ là lâu rồi, ta quên những việc không vui trong đó, chỉ nhớ những điều đẹp. Vì vậy đừng mãi nhớ quá khứ, cuộc sống hiện tại cũng cần ta sống nghiêm túc."
    ],
    "qs": [
     {
      "id": "n76-6-c1",
      "q": "我们 为什么 觉得 以前 更 好？|wǒmen wèishénme juéde yǐqián gèng hǎo?|Vì sao ta thấy ngày xưa tốt hơn?",
      "o": [
       "忘 了 不 愉快 的 事|wàngle bù yúkuài de shì",
       "以前 没有 烦恼|yǐqián méiyǒu fánnǎo",
       "以前 更 年轻|yǐqián gèng niánqīng",
       "现在 太 忙|xiànzài tài máng"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 我们忘了其中不愉快的事.",
       "n": [
        "Đoạn nói trước đây cũng nhiều phiền muộn.",
        "Đoạn không nhắc đến tuổi trẻ.",
        "Đoạn không nhắc đến bận rộn."
       ],
       "g": "回忆 = hồi tưởng · 往往 = thường thường · 其中 = trong đó · 老是 = luôn luôn"
      }
     }
    ]
   }
  ]
 },
 "77": {
  "texts": [
   {
    "id": "n77-1",
    "d": "hoi",
    "lines": [
     "A|这 双 鞋 打折 吗？|zhè shuāng xié dǎzhé ma?|Đôi giày này có giảm giá không?",
     "B|打折， 本来 三 百， 现在 两 百 四。|dǎzhé, běnlái sān bǎi, xiànzài liǎng bǎi sì.|Có giảm, vốn ba trăm, bây giờ hai trăm bốn mươi."
    ],
    "qs": [
     {
      "id": "n77-1-c1",
      "q": "打折 以后 这 双 鞋 多少 钱？|dǎzhé yǐhòu zhè shuāng xié duōshao qián?|Sau khi giảm, đôi giày bao nhiêu tiền?",
      "o": [
       "两 百 四|liǎng bǎi sì",
       "三 百|sān bǎi",
       "一 百 四|yì bǎi sì",
       "两 百 八|liǎng bǎi bā"
      ],
      "e": 1,
      "x": {
       "y": "Người bán nói 现在两百四.",
       "n": [
        "Đó là giá trước khi giảm.",
        "Người bán nói hai trăm bốn mươi.",
        "Người bán nói hai trăm bốn mươi."
       ],
       "g": "打折 = giảm giá, chiết khấu"
      }
     }
    ]
   },
   {
    "id": "n77-2",
    "d": "hoi",
    "lines": [
     "A|这个 牌子 的 手机 质量 怎么样？|zhège páizi de shǒujī zhìliàng zěnmeyàng?|Điện thoại hãng này chất lượng thế nào?",
     "B|挺 好 的， 我 用 了 四 年 都 没 坏。|tǐng hǎo de, wǒ yòngle sì nián dōu méi huài.|Khá tốt, mình dùng bốn năm vẫn chưa hỏng."
    ],
    "qs": [
     {
      "id": "n77-2-c1",
      "q": "说话 人 觉得 这个 手机 怎么样？|shuōhuà rén juéde zhège shǒujī zěnmeyàng?|Người ấy thấy điện thoại này thế nào?",
      "o": [
       "质量 好|zhìliàng hǎo",
       "太 贵|tài guì",
       "容易 坏|róngyì huài",
       "不 流行|bù liúxíng"
      ],
      "e": 1,
      "x": {
       "y": "Người ấy nói 挺好的，我用了四年都没坏.",
       "n": [
        "Không ai nhắc đến giá.",
        "Người ấy dùng bốn năm chưa hỏng.",
        "Không ai nhắc đến thịnh hành."
       ],
       "g": "牌子 = thương hiệu · 质量 = chất lượng"
      }
     }
    ]
   },
   {
    "id": "n77-3",
    "d": "hoi",
    "lines": [
     "A|买 这么 多 零食， 太 浪费 了。|mǎi zhème duō língshí, tài làngfèi le.|Mua nhiều đồ ăn vặt thế, phí quá.",
     "B|今天 商场 降价， 买 二 送 一。|jīntiān shāngchǎng jiàngjià, mǎi èr sòng yī.|Hôm nay trung tâm thương mại giảm giá, mua hai tặng một.",
     "A|可是 我们 吃 不 完 啊。|kěshì wǒmen chī bu wán a.|Nhưng mình ăn không hết mà.",
     "B|可以 送 给 邻居 的 孩子。|kěyǐ sòng gěi línjū de háizi.|Có thể tặng bọn trẻ hàng xóm."
    ],
    "qs": [
     {
      "id": "n77-3-c1",
      "q": "吃 不 完 的 零食 怎么办？|chī bu wán de língshí zěnmebàn?|Đồ ăn vặt ăn không hết thì sao?",
      "o": [
       "送 给 孩子|sòng gěi háizi",
       "扔 了|rēng le",
       "放 进 冰箱|fàng jìn bīngxiāng",
       "带 到 公司|dài dào gōngsī"
      ],
      "e": 3,
      "x": {
       "y": "Người kia nói 可以送给邻居的孩子.",
       "n": [
        "Không ai nói vứt đi.",
        "Không ai nhắc đến tủ lạnh.",
        "Không ai nhắc đến công ty."
       ],
       "g": "浪费 = lãng phí · 降价 = giảm giá, hạ giá bán"
      }
     }
    ]
   },
   {
    "id": "n77-4",
    "d": "hoi",
    "lines": [
     "A|你 觉得 这 件 外套 适合 我 吗？|nǐ juéde zhè jiàn wàitào shìhé wǒ ma?|Cậu thấy cái áo khoác này hợp với mình không?",
     "B|颜色 很 好， 就是 有点儿 大。|yánsè hěn hǎo, jiùshì yǒudiǎnr dà.|Màu đẹp, chỉ là hơi to.",
     "A|今年 流行 大 一点儿 的。|jīnnián liúxíng dà yìdiǎnr de.|Năm nay thịnh hành kiểu rộng.",
     "B|是 吗？ 那 就 买 吧， 价格 也 不 高。|shì ma? nà jiù mǎi ba, jiàgé yě bù gāo.|Thế à? Vậy mua đi, giá cũng không cao."
    ],
    "qs": [
     {
      "id": "n77-4-c1",
      "q": "这 件 外套 怎么样？|zhè jiàn wàitào zěnmeyàng?|Cái áo khoác này thế nào?",
      "o": [
       "有点儿 大|yǒudiǎnr dà",
       "有点儿 贵|yǒudiǎnr guì",
       "颜色 不 好看|yánsè bù hǎokàn",
       "太 厚|tài hòu"
      ],
      "e": 1,
      "x": {
       "y": "Người kia nói 就是有点儿大.",
       "n": [
        "Người kia nói giá không cao.",
        "Người kia khen màu đẹp.",
        "Không ai nhắc đến độ dày."
       ],
       "g": "适合 = phù hợp, hợp với · 流行 = thịnh hành · 价格 = giá cả"
      }
     }
    ]
   },
   {
    "id": "n77-5",
    "d": "cau",
    "lines": [
     "|网上 购物 的 时候， 不要 只 看 价钱。 同样 的 商品， 低价 的 不 一定 好。 购买 之前， 最 好看 看 别人 的 意见， 再 看 看 说明书 和 图片。 如果 质量 有 问题， 七 天 以内 可以 换。|wǎngshang gòuwù de shíhou, búyào zhǐ kàn jiàqián. tóngyàng de shāngpǐn, dījià de bù yídìng hǎo. gòumǎi zhīqián, zuì hǎokàn kàn biéren de yìjiàn, zài kàn kan shuōmíngshū hé túpiàn. rúguǒ zhìliàng yǒu wèntí, qī tiān yǐnèi kěyǐ huàn.|Khi mua sắm trên mạng đừng chỉ xem giá. Cùng một món hàng, giá thấp chưa chắc tốt. Trước khi mua nên xem ý kiến của người khác, rồi xem hướng dẫn và hình ảnh. Nếu chất lượng có vấn đề thì trong bảy ngày có thể đổi."
    ],
    "qs": [
     {
      "id": "n77-5-c1",
      "q": "网上 购物 不要 怎么样？|wǎngshang gòuwù búyào zěnmeyàng?|Mua sắm trên mạng thì đừng làm gì?",
      "o": [
       "只 看 价钱|zhǐ kàn jiàqián",
       "看 图片|kàn túpiàn",
       "看 说明书|kàn shuōmíngshū",
       "看 别人 的 意见|kàn biéren de yìjiàn"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 不要只看价钱.",
       "n": [
        "Đoạn khuyên nên xem hình.",
        "Đoạn khuyên nên xem hướng dẫn.",
        "Đoạn khuyên nên xem ý kiến người khác."
       ],
       "g": "购物 = mua sắm · 价钱 = giá tiền · 商品 = hàng hóa · 低价 = giá thấp"
      }
     }
    ]
   },
   {
    "id": "n77-6",
    "d": "cau",
    "lines": [
     "|我 从 大学 开始 自己 管 钱。 每 个 月 父母 给 我 的 零花钱， 我 都 会 先 存 一些， 再 去 买 书。 毕业 的 时候， 我 用 存 的 钱 给 母亲 买 了 一 件 大衣。 她 说， 这 是 最 让 她 高兴 的 礼物。|wǒ cóng dàxué kāishǐ zìjǐ guǎn qián. měi ge yuè fùmǔ gěi wǒ de línghuāqián, wǒ dōu huì xiān cún yìxiē, zài qù mǎi shū. bìyè de shíhou, wǒ yòng cún de qián gěi mǔqīn mǎile yí jiàn dàyī. tā shuō, zhè shì zuì ràng tā gāoxìng de lǐwù.|Từ đại học tôi bắt đầu tự quản lý tiền. Tiền tiêu vặt bố mẹ cho mỗi tháng, tôi đều để dành một ít trước rồi mới đi mua sách. Lúc tốt nghiệp, tôi dùng tiền để dành mua cho mẹ một cái áo khoác. Mẹ nói đó là món quà khiến mẹ vui nhất."
    ],
    "qs": [
     {
      "id": "n77-6-c1",
      "q": "说话 人 用 存 的 钱 买 了 什么？|shuōhuà rén yòng cún de qián mǎile shénme?|Người nói dùng tiền để dành mua gì?",
      "o": [
       "一 件 大衣|yí jiàn dàyī",
       "很 多 书|hěn duō shū",
       "一 个 手机|yí ge shǒujī",
       "一 块 手表|yí kuài shǒubiǎo"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 我用存的钱给母亲买了一件大衣.",
       "n": [
        "Mua sách là việc hằng tháng, không dùng tiền để dành.",
        "Đoạn không nhắc đến điện thoại.",
        "Đoạn không nhắc đến đồng hồ."
       ],
       "g": "零花钱 = tiền tiêu vặt"
      }
     }
    ]
   }
  ]
 },
 "78": {
  "texts": [
   {
    "id": "n78-1",
    "d": "hoi",
    "lines": [
     "A|你们 公司 的 人数 是 多少？|nǐmen gōngsī de rénshù shì duōshao?|Công ty cậu có bao nhiêu người?",
     "B|一 百 二 十 人， 男 的 只有 三 十 个。|yì bǎi èrshí rén, nán de zhǐyǒu sānshí ge.|Một trăm hai mươi người, nam chỉ có ba mươi."
    ],
    "qs": [
     {
      "id": "n78-1-c1",
      "q": "公司 里 女 的 有 多少 人？|gōngsī li nǚ de yǒu duōshao rén?|Công ty có bao nhiêu nữ?",
      "o": [
       "九 十 人|jiǔshí rén",
       "三 十 人|sānshí rén",
       "一 百 二 十 人|yì bǎi èrshí rén",
       "一 百 人|yì bǎi rén"
      ],
      "e": 1,
      "x": {
       "y": "Tổng 120 người, nam 30, vậy nữ 90.",
       "n": [
        "Đó là số nam.",
        "Đó là tổng số.",
        "120 trừ 30 là 90."
       ],
       "g": "人数 = số người"
      }
     }
    ]
   },
   {
    "id": "n78-2",
    "d": "hoi",
    "lines": [
     "A|从 这儿 到 机场 有 多少 公里？|cóng zhèr dào jīchǎng yǒu duōshao gōnglǐ?|Từ đây đến sân bay bao nhiêu cây số?",
     "B|整 整 四 十 公里， 坐 地铁 要 一 个 小时。|zhěng zhěng sìshí gōnglǐ, zuò dìtiě yào yí ge xiǎoshí.|Đúng bốn mươi cây số, đi tàu điện ngầm mất một tiếng."
    ],
    "qs": [
     {
      "id": "n78-2-c1",
      "q": "从 这儿 到 机场 有 多 远？|cóng zhèr dào jīchǎng yǒu duō yuǎn?|Từ đây đến sân bay bao xa?",
      "o": [
       "四 十 公里|sìshí gōnglǐ",
       "十 四 公里|shísì gōnglǐ",
       "二 十 公里|èrshí gōnglǐ",
       "一 百 公里|yì bǎi gōnglǐ"
      ],
      "e": 1,
      "x": {
       "y": "Người kia nói 整整四十公里.",
       "n": [
        "Người kia nói bốn mươi.",
        "Người kia nói bốn mươi.",
        "Người kia nói bốn mươi."
       ],
       "g": "公里 = km · 整 = nguyên"
      }
     }
    ]
   },
   {
    "id": "n78-3",
    "d": "hoi",
    "lines": [
     "A|今年 报考 的 人数 是 多少？|jīnnián bàokǎo de rénshù shì duōshao?|Năm nay số người đăng ký thi là bao nhiêu?",
     "B|六 千 人， 是 去年 的 两 倍。|liù qiān rén, shì qùnián de liǎng bèi.|Sáu nghìn người, gấp đôi năm ngoái.",
     "A|这么 多！ 最后 要 多少 人？|zhème duō! zuìhòu yào duōshao rén?|Nhiều thế! Cuối cùng lấy bao nhiêu người?",
     "B|仅仅 三 百 人。|jǐnjǐn sān bǎi rén.|Chỉ ba trăm người."
    ],
    "qs": [
     {
      "id": "n78-3-c1",
      "q": "去年 有 多少 人 报考？|qùnián yǒu duōshao rén bàokǎo?|Năm ngoái có bao nhiêu người đăng ký thi?",
      "o": [
       "三 千 人|sān qiān rén",
       "六 千 人|liù qiān rén",
       "三 百 人|sān bǎi rén",
       "一 万 两 千 人|yí wàn liǎng qiān rén"
      ],
      "e": 1,
      "x": {
       "y": "6000 là gấp đôi năm ngoái, vậy năm ngoái 3000.",
       "n": [
        "Đó là số năm nay.",
        "Đó là số người được lấy.",
        "Năm nay gấp đôi năm ngoái, không phải ngược lại."
       ],
       "g": "人数 = số người · 倍 = lần · 仅仅 = chỉ, vẻn vẹn"
      }
     }
    ]
   },
   {
    "id": "n78-4",
    "d": "hoi",
    "lines": [
     "A|做 蛋糕 要 放 多少 糖？|zuò dàngāo yào fàng duōshao táng?|Làm bánh kem cho bao nhiêu đường?",
     "B|一 百 克， 再 加 四 个 鸡蛋。|yì bǎi kè, zài jiā sì ge jīdàn.|Một trăm gam, thêm bốn quả trứng.",
     "A|家里 只有 两 个 鸡蛋 了。|jiālǐ zhǐyǒu liǎng ge jīdàn le.|Nhà chỉ còn hai quả trứng.",
     "B|那 就 只 做 一半 吧， 糖 也 少 放 一些。|nà jiù zhǐ zuò yíbàn ba, táng yě shǎo fàng yìxiē.|Vậy chỉ làm một nửa thôi, đường cũng cho ít đi."
    ],
    "qs": [
     {
      "id": "n78-4-c1",
      "q": "他们 为什么 只 做 一半？|tāmen wèishénme zhǐ zuò yíbàn?|Vì sao họ chỉ làm một nửa?",
      "o": [
       "鸡蛋 太 少|jīdàn tài shǎo",
       "没有 糖|méiyǒu táng",
       "时间 太 晚|shíjiān tài wǎn",
       "吃 不 完|chī bu wán"
      ],
      "e": 2,
      "x": {
       "y": "Người kia nói 家里只有两个鸡蛋了, trong khi cần bốn.",
       "n": [
        "Họ thiếu trứng, không thiếu đường.",
        "Không ai nhắc đến giờ giấc.",
        "Không ai nói ăn không hết."
       ],
       "g": "克 = gam"
      }
     }
    ]
   },
   {
    "id": "n78-5",
    "d": "cau",
    "lines": [
     "|我们 问 了 三 百 位 大学生。 大 多数 学生 每天 看 手机 超过 四 个 小时， 只有 少数 人 低于 两 个 小时。 问 到 为什么 看 手机， 一半 的 学生 回答 是 聊天儿， 还有 部分 学生 是 为了 学习 外语。|wǒmen wènle sān bǎi wèi dàxuéshēng. dà duōshù xuésheng měitiān kàn shǒujī chāoguò sì ge xiǎoshí, zhǐyǒu shǎoshù rén dīyú liǎng ge xiǎoshí. wèn dào wèishénme kàn shǒujī, yíbàn de xuésheng huídá shì liáotiānr, háiyǒu bùfen xuésheng shì wèile xuéxí wàiyǔ.|Chúng tôi hỏi ba trăm sinh viên. Phần lớn xem điện thoại hơn bốn tiếng mỗi ngày, chỉ số ít dưới hai tiếng. Hỏi vì sao xem điện thoại, một nửa sinh viên trả lời là để trò chuyện, còn một phần là để học ngoại ngữ."
    ],
    "qs": [
     {
      "id": "n78-5-c1",
      "q": "一半 的 学生 用 手机 做 什么？|yíbàn de xuésheng yòng shǒujī zuò shénme?|Một nửa sinh viên dùng điện thoại làm gì?",
      "o": [
       "聊天儿|liáotiānr",
       "学习 外语|xuéxí wàiyǔ",
       "看 电影|kàn diànyǐng",
       "买 东西|mǎi dōngxi"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 一半的学生回答是聊天儿.",
       "n": [
        "Đó chỉ là một phần sinh viên.",
        "Đoạn không nhắc đến phim.",
        "Đoạn không nhắc đến mua sắm."
       ],
       "g": "多数 = đa số · 少数 = thiểu số · 低于 = thấp hơn · 部分 = một phần"
      }
     }
    ]
   },
   {
    "id": "n78-6",
    "d": "cau",
    "lines": [
     "|家里 的 书 太 多 了， 整个 房间 都 是 书。 上 个 周末 我 算 了 算， 共 有 八 百 多 本， 不过 真正 看 完 的 仅 有 一 小 部分。 于是 我 决定， 把 看 过 的 书 全部 送 给 学校 图书馆， 今后 每 买 一 本 新 书， 就 先 看 完 一 本 旧 书。|jiālǐ de shū tài duō le, zhěnggè fángjiān dōu shì shū. shàng ge zhōumò wǒ suànle suàn, gòng yǒu bā bǎi duō běn, búguò zhēnzhèng kàn wán de jǐn yǒu yì xiǎo bùfen. yúshì wǒ juédìng, bǎ kànguo de shū quánbù sòng gěi xuéxiào túshūguǎn, jīnhòu měi mǎi yì běn xīn shū, jiù xiān kàn wán yì běn jiù shū.|Sách ở nhà nhiều quá, cả căn phòng toàn là sách. Cuối tuần trước tôi tính thử, tổng cộng hơn tám trăm cuốn, nhưng thực sự đọc xong chỉ một phần nhỏ. Vì thế tôi quyết định tặng hết sách đã đọc cho thư viện trường, từ nay cứ mua một cuốn mới thì đọc xong một cuốn cũ trước."
    ],
    "qs": [
     {
      "id": "n78-6-c1",
      "q": "说话 人 要 把 看 过 的 书 怎么样？|shuōhuà rén yào bǎ kànguo de shū zěnmeyàng?|Người nói sẽ làm gì với sách đã đọc?",
      "o": [
       "送 给 图书馆|sòng gěi túshūguǎn",
       "卖 给 书店|mài gěi shūdiàn",
       "放 在 家里|fàng zài jiālǐ",
       "送 给 朋友|sòng gěi péngyou"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 把看过的书全部送给学校图书馆.",
       "n": [
        "Đoạn không nhắc đến bán sách.",
        "Người nói sẽ tặng đi.",
        "Đoạn nói tặng thư viện trường."
       ],
       "g": "整个 = toàn bộ, cả · 算 = tính · 共 = tổng cộng · 仅 = chỉ"
      }
     }
    ]
   }
  ]
 },
 "79": {
  "texts": [
   {
    "id": "n79-1",
    "d": "hoi",
    "lines": [
     "A|面试 的 时候 他们 问 了 你 什么？|miànshì de shíhou tāmen wènle nǐ shénme?|Lúc phỏng vấn họ hỏi cậu gì?",
     "B|问 我 的 优点 和 缺点 是 什么。|wèn wǒ de yōudiǎn hé quēdiǎn shì shénme.|Hỏi ưu điểm và khuyết điểm của mình là gì."
    ],
    "qs": [
     {
      "id": "n79-1-c1",
      "q": "他们 问 了 什么？|tāmen wènle shénme?|Họ hỏi gì?",
      "o": [
       "优点 和 缺点|yōudiǎn hé quēdiǎn",
       "工资 要求|gōngzī yāoqiú",
       "专业 成绩|zhuānyè chéngjì",
       "家庭 情况|jiātíng qíngkuàng"
      ],
      "e": 1,
      "x": {
       "y": "Người ấy nói 问我的优点和缺点是什么.",
       "n": [
        "Người ấy không nhắc đến lương.",
        "Người ấy không nhắc đến điểm số.",
        "Người ấy không nhắc đến gia đình."
       ],
       "g": "面试 = phỏng vấn · 优点 = điểm mạnh · 缺点 = nhược điểm"
      }
     }
    ]
   },
   {
    "id": "n79-2",
    "d": "hoi",
    "lines": [
     "A|这个 通知 是 谁 写 的？ 时间 不 准确。|zhège tōngzhī shì shéi xiě de? shíjiān bù zhǔnquè.|Thông báo này ai viết? Giờ không chính xác.",
     "B|对不起， 是 我 写 的， 我 马上 改。|duìbuqǐ, shì wǒ xiě de, wǒ mǎshàng gǎi.|Xin lỗi, tôi viết, tôi sửa ngay."
    ],
    "qs": [
     {
      "id": "n79-2-c1",
      "q": "通知 有 什么 问题？|tōngzhī yǒu shénme wèntí?|Thông báo có vấn đề gì?",
      "o": [
       "时间 错 了|shíjiān cuò le",
       "地点 错 了|dìdiǎn cuò le",
       "名字 错 了|míngzi cuò le",
       "没有 发 出去|méiyǒu fā chūqu"
      ],
      "e": 0,
      "x": {
       "y": "Người kia nói 时间不准确.",
       "n": [
        "Người kia chỉ nói giờ không chính xác.",
        "Không ai nhắc đến tên.",
        "Không ai nói chưa gửi."
       ],
       "g": "通知 = thông báo · 准确 = chính xác"
      }
     }
    ]
   },
   {
    "id": "n79-3",
    "d": "hoi",
    "lines": [
     "A|您 好， 我 想 应聘 贵 公司 的 翻译。|nín hǎo, wǒ xiǎng yìngpìn guì gōngsī de fānyì.|Chào chị, tôi muốn ứng tuyển vị trí phiên dịch của quý công ty.",
     "B|您 会 说 几 种 语言？|nín huì shuō jǐ zhǒng yǔyán?|Anh nói được mấy ngôn ngữ?",
     "A|汉语 和 越南语， 都 很 流利。|Hànyǔ hé Yuènányǔ, dōu hěn liúlì.|Tiếng Trung và tiếng Việt, đều trôi chảy.",
     "B|很 好， 请 提供 一下 您 的 证件。|hěn hǎo, qǐng tígōng yíxià nín de zhèngjiàn.|Rất tốt, mời anh cung cấp giấy tờ."
    ],
    "qs": [
     {
      "id": "n79-3-c1",
      "q": "说话 人 想 做 什么 工作？|shuōhuà rén xiǎng zuò shénme gōngzuò?|Người ấy muốn làm công việc gì?",
      "o": [
       "翻译|fānyì",
       "导游|dǎoyóu",
       "教师|jiàoshī",
       "售票员|shòupiàoyuán"
      ],
      "e": 0,
      "x": {
       "y": "Người ấy nói 我想应聘贵公司的翻译.",
       "n": [
        "Không ai nhắc đến hướng dẫn viên.",
        "Không ai nhắc đến giáo viên.",
        "Không ai nhắc đến bán vé."
       ],
       "g": "应聘 = ứng tuyển · 提供 = cung cấp"
      }
     }
    ]
   },
   {
    "id": "n79-4",
    "d": "hoi",
    "lines": [
     "A|新 来 的 小 林 怎么样？|xīn lái de Xiǎo Lín zěnmeyàng?|Tiểu Lâm mới đến thế nào?",
     "B|态度 很 积极， 表现 不错。|tàidù hěn jījí, biǎoxiàn búcuò.|Thái độ rất tích cực, thể hiện tốt.",
     "A|那 能否 让 他 正式 工作？|nà néngfǒu ràng tā zhèngshì gōngzuò?|Vậy có thể cho cậu ấy làm chính thức không?",
     "B|再 看 一 个 月 吧， 下 个 月 再 决定。|zài kàn yí ge yuè ba, xià ge yuè zài juédìng.|Xem thêm một tháng nữa, tháng sau hãy quyết định."
    ],
    "qs": [
     {
      "id": "n79-4-c1",
      "q": "什么 时候 决定 小 林 的 工作？|shénme shíhou juédìng Xiǎo Lín de gōngzuò?|Khi nào quyết định việc của Tiểu Lâm?",
      "o": [
       "下 个 月|xià ge yuè",
       "今天|jīntiān",
       "下 个 星期|xià ge xīngqī",
       "明年|míngnián"
      ],
      "e": 3,
      "x": {
       "y": "Người kia nói 下个月再决定.",
       "n": [
        "Người kia nói tháng sau.",
        "Người kia nói tháng sau.",
        "Người kia nói tháng sau."
       ],
       "g": "态度 = thái độ · 积极 = tích cực · 表现 = thể hiện · 能否 = có thể hay không"
      }
     }
    ]
   },
   {
    "id": "n79-5",
    "d": "cau",
    "lines": [
     "|各位 同事， 请 注意： 由于 天气 原因， 明天 上午 的 面试 改 到 下午 两 点， 地点 不 变， 仍然 在 三 楼 会议 室。 请 负责 招聘 的 人员 通知 所有 来 应聘 的 人， 并 准备 好 饮料。|gèwèi tóngshì, qǐng zhùyì: yóuyú tiānqì yuányīn, míngtiān shàngwǔ de miànshì gǎi dào xiàwǔ liǎng diǎn, dìdiǎn bú biàn, réngrán zài sān lóu huìyì shì. qǐng fùzé zhāopìn de rényuán tōngzhī suǒyǒu lái yìngpìn de rén, bìng zhǔnbèi hǎo yǐnliào.|Các đồng nghiệp chú ý: do thời tiết, buổi phỏng vấn sáng mai chuyển sang hai giờ chiều, địa điểm không đổi, vẫn ở phòng họp tầng ba. Đề nghị người phụ trách tuyển dụng thông báo cho tất cả ứng viên và chuẩn bị sẵn đồ uống."
    ],
    "qs": [
     {
      "id": "n79-5-c1",
      "q": "面试 有 什么 变化？|miànshì yǒu shénme biànhuà?|Buổi phỏng vấn thay đổi gì?",
      "o": [
       "时间 改 了|shíjiān gǎi le",
       "地点 改 了|dìdiǎn gǎi le",
       "不 举行 了|bù jǔxíng le",
       "人员 换 了|rényuán huàn le"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 上午的面试改到下午两点.",
       "n": [
        "Đoạn nói 地点不变.",
        "Đoạn nói chuyển sang buổi chiều.",
        "Đoạn không nói vậy."
       ],
       "g": "各位 = quý vị · 面试 = phỏng vấn · 招聘 = tuyển dụng · 人员 = nhân sự"
      }
     }
    ]
   },
   {
    "id": "n79-6",
    "d": "cau",
    "lines": [
     "|找 工作 不 是 找 最好 的， 是 找 最 适合 自己 的。 首先 要 知道 自己 的 特点： 喜欢 跟 人 聊天儿， 还是 喜欢 一 个 人 安静 地 做 事。 然后 再 看 这个 工作 是否 符合 你 的 兴趣。 如果 只 看 工资， 往往 做 不 长。|zhǎo gōngzuò bú shì zhǎo zuìhǎo de, shì zhǎo zuì shìhé zìjǐ de. shǒuxiān yào zhīdào zìjǐ de tèdiǎn: xǐhuan gēn rén liáotiānr, háishi xǐhuan yí ge rén ānjìng de zuò shì. ránhòu zài kàn zhège gōngzuò shìfǒu fúhé nǐ de xìngqù. rúguǒ zhǐ kàn gōngzī, wǎngwǎng zuò bù cháng.|Tìm việc không phải tìm việc tốt nhất mà là tìm việc hợp với mình nhất. Trước hết phải biết đặc điểm của mình: thích trò chuyện với người khác hay thích làm việc yên tĩnh một mình. Sau đó mới xem công việc này có hợp sở thích không. Nếu chỉ nhìn lương, thường làm không lâu."
    ],
    "qs": [
     {
      "id": "n79-6-c1",
      "q": "说话 人 认为 应该 找 哪 种 工作？|shuōhuà rén rènwéi yīnggāi zhǎo nǎ zhǒng gōngzuò?|Theo người nói nên tìm việc thế nào?",
      "o": [
       "适合 自己 的|shìhé zìjǐ de",
       "工资 最 高 的|gōngzī zuì gāo de",
       "离 家 近 的|lí jiā jìn de",
       "最 轻松 的|zuì qīngsōng de"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 是找最适合自己的.",
       "n": [
        "Đoạn nói chỉ nhìn lương thì làm không lâu.",
        "Đoạn không nhắc đến khoảng cách.",
        "Đoạn không nhắc đến nhàn hạ."
       ],
       "g": "特点 = đặc điểm · 是否 = có hay không · 符合 = phù hợp, đúng với"
      }
     }
    ]
   }
  ]
 },
 "80": {
  "texts": [
   {
    "id": "n80-1",
    "d": "hoi",
    "lines": [
     "A|最近 生意 怎么样？|zuìjìn shēngyi zěnmeyàng?|Dạo này buôn bán thế nào?",
     "B|比 去年 好， 收入 增加 了 一 倍。|bǐ qùnián hǎo, shōurù zēngjiāle yí bèi.|Tốt hơn năm ngoái, thu nhập tăng gấp đôi."
    ],
    "qs": [
     {
      "id": "n80-1-c1",
      "q": "说话 人 的 生意 怎么样？|shuōhuà rén de shēngyi zěnmeyàng?|Việc buôn bán của người ấy thế nào?",
      "o": [
       "比 去年 好|bǐ qùnián hǎo",
       "跟 去年 一样|gēn qùnián yíyàng",
       "不如 去年|bùrú qùnián",
       "快 做 不 下去 了|kuài zuò bu xiàqù le"
      ],
      "e": 1,
      "x": {
       "y": "Người ấy nói 比去年好.",
       "n": [
        "Người ấy nói thu nhập tăng.",
        "Người ấy nói tốt hơn.",
        "Người ấy nói thu nhập tăng gấp đôi."
       ],
       "g": "生意 = việc làm ăn, buôn bán · 增加 = tăng lên"
      }
     }
    ]
   },
   {
    "id": "n80-2",
    "d": "hoi",
    "lines": [
     "A|会议 推迟 到 什么 时候？|huìyì tuīchí dào shénme shíhou?|Cuộc họp hoãn đến khi nào?",
     "B|经理 还 没 决定， 估计 是 下 星期 三。|jīnglǐ hái méi juédìng, gūjì shì xià xīngqī sān.|Giám đốc chưa quyết định, chắc là thứ tư tuần sau."
    ],
    "qs": [
     {
      "id": "n80-2-c1",
      "q": "会议 怎么 了？|huìyì zěnme le?|Cuộc họp thế nào?",
      "o": [
       "推迟 了|tuīchí le",
       "取消 了|qǔxiāo le",
       "提前 了|tíqián le",
       "结束 了|jiéshù le"
      ],
      "e": 0,
      "x": {
       "y": "Người kia hỏi 会议推迟到什么时候.",
       "n": [
        "Hoãn chứ không hủy.",
        "Cuộc họp hoãn lại, không sớm hơn.",
        "Cuộc họp chưa diễn ra."
       ],
       "g": "推迟 = hoãn"
      }
     }
    ]
   },
   {
    "id": "n80-3",
    "d": "hoi",
    "lines": [
     "A|这个 打印机 你 会 使用 吗？|zhège dǎyìnjī nǐ huì shǐyòng ma?|Cái máy in này cậu biết dùng không?",
     "B|基本上 会， 不过 复印 我 不 太 熟悉。|jīběnshàng huì, búguò fùyìn wǒ bú tài shúxī.|Cơ bản là biết, nhưng photo thì mình không quen lắm.",
     "A|先 放 纸， 再 选 要 复印 的 数量。|xiān fàng zhǐ, zài xuǎn yào fùyìn de shùliàng.|Cho giấy trước, rồi chọn số lượng cần photo.",
     "B|原来 这么 简单！|yuánlái zhème jiǎndān!|Hóa ra đơn giản vậy!"
    ],
    "qs": [
     {
      "id": "n80-3-c1",
      "q": "说话 人 不 熟悉 什么？|shuōhuà rén bù shúxī shénme?|Người ấy không quen việc gì?",
      "o": [
       "复印|fùyìn",
       "打 字|dǎ zì",
       "上网|shàngwǎng",
       "发 邮件|fā yóujiàn"
      ],
      "e": 1,
      "x": {
       "y": "Người ấy nói 复印我不太熟悉.",
       "n": [
        "Không ai nhắc đến đánh máy.",
        "Không ai nhắc đến lên mạng.",
        "Không ai nhắc đến gửi mail."
       ],
       "g": "使用 = sử dụng · 基本上 = về cơ bản"
      }
     }
    ]
   },
   {
    "id": "n80-4",
    "d": "hoi",
    "lines": [
     "A|我们 的 旅游 计划 准备 好 了 吗？|wǒmen de lǚyóu jìhuà zhǔnbèi hǎo le ma?|Kế hoạch du lịch của mình chuẩn bị xong chưa?",
     "B|好 了， 票 也 提前 买 了。|hǎo le, piào yě tíqián mǎi le.|Xong rồi, vé cũng mua trước rồi.",
     "A|实际 要 花 多少 钱？|shíjì yào huā duōshao qián?|Thực tế tốn bao nhiêu?",
     "B|车票 和 酒店 一共 一 千 五， 吃饭 的 钱 还 没 算。|chēpiào hé jiǔdiàn yígòng yì qiān wǔ, chīfàn de qián hái méi suàn.|Vé xe và chỗ ở tổng một nghìn rưỡi, tiền ăn chưa tính."
    ],
    "qs": [
     {
      "id": "n80-4-c1",
      "q": "一 千 五 百 块 里 没有 什么？|yì qiān wǔ bǎi kuài li méiyǒu shénme?|Một nghìn rưỡi chưa gồm khoản nào?",
      "o": [
       "吃饭 的 钱|chīfàn de qián",
       "车票|chēpiào",
       "住 的 钱|zhù de qián",
       "都 有 了|dōu yǒu le"
      ],
      "e": 3,
      "x": {
       "y": "Người kia nói 吃饭的钱还没算.",
       "n": [
        "Vé xe nằm trong một nghìn rưỡi.",
        "Chỗ ở nằm trong một nghìn rưỡi.",
        "Tiền ăn chưa tính."
       ],
       "g": "计划 = kế hoạch · 提前 = sớm, trước thời hạn · 实际 = thực tế"
      }
     }
    ]
   },
   {
    "id": "n80-5",
    "d": "cau",
    "lines": [
     "|随着 经济 的 发展， 人 们 的 生活 方式 也 在 变化。 以前， 大家 去 商店 买 东西。 现在， 大 部分 东西 都 可以 在 网上 买。 这样 既 方便， 又 降低 了 费用， 但是 有些 小 商店 的 生意 越 来 越 难 做。|suízhe jīngjì de fāzhǎn, rénmen de shēnghuó fāngshì yě zài biànhuà. yǐqián, dàjiā qù shāngdiàn mǎi dōngxi. xiànzài, dà bùfen dōngxi dōu kěyǐ zài wǎngshang mǎi. zhèyàng jì fāngbiàn, yòu jiàngdīle fèiyong, dànshì yǒuxiē xiǎo shāngdiàn de shēngyi yuè lái yuè nán zuò.|Cùng với sự phát triển kinh tế, cách sống của mọi người cũng thay đổi. Trước đây ai cũng đến cửa hàng mua đồ. Bây giờ phần lớn đồ có thể mua trên mạng. Như vậy vừa tiện vừa giảm chi phí, nhưng việc buôn bán của một số cửa hàng nhỏ ngày càng khó."
    ],
    "qs": [
     {
      "id": "n80-5-c1",
      "q": "网购 对 谁 不 好？|wǎnggòu duì shéi bù hǎo?|Mua sắm trên mạng không tốt cho ai?",
      "o": [
       "小 商店|xiǎo shāngdiàn",
       "老人|lǎorén",
       "年轻 人|niánqīng rén",
       "快递 公司|kuàidì gōngsī"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 有些小商店的生意越来越难做.",
       "n": [
        "Đoạn không nhắc đến người già.",
        "Đoạn không nhắc đến người trẻ.",
        "Đoạn không nhắc đến công ty chuyển phát."
       ],
       "g": "经济 = kinh tế · 方式 = phương thức · 降低 = giảm, hạ · 生意 = việc làm ăn, buôn bán"
      }
     }
    ]
   },
   {
    "id": "n80-6",
    "d": "cau",
    "lines": [
     "|我们 公司 规定， 每天 工作 八 小时， 周末 不 加班。 如果 必须 加班， 公司 会 多 给 钱。 最近 公司 又 推出 了 新 办法： 大家 可以 选择 每 周 一 天 在家 办公。 大家 都 觉得 这样 能 更 好 地 安排 生活。|wǒmen gōngsī guīdìng, měitiān gōngzuò bā xiǎoshí, zhōumò bù jiābān. rúguǒ bìxū jiābān, gōngsī huì duō gěi qián. zuìjìn gōngsī yòu tuīchūle xīn bànfǎ: dàjiā kěyǐ xuǎnzé měi zhōu yì tiān zàijiā bàngōng. dàjiā dōu juéde zhèyàng néng gèng hǎo de ānpái shēnghuó.|Công ty tôi quy định mỗi ngày làm tám tiếng, cuối tuần không tăng ca. Nếu bắt buộc phải tăng ca, công ty trả thêm tiền. Gần đây công ty lại đưa ra cách mới: mọi người có thể chọn làm việc ở nhà một ngày mỗi tuần. Ai cũng thấy như vậy sắp xếp cuộc sống tốt hơn."
    ],
    "qs": [
     {
      "id": "n80-6-c1",
      "q": "公司 的 新 办法 是 什么？|gōngsī de xīn bànfǎ shì shénme?|Cách mới của công ty là gì?",
      "o": [
       "每 周 一 天 在家 工作|měi zhōu yì tiān zàijiā gōngzuò",
       "周末 加班|zhōumò jiābān",
       "每天 工作 十 小时|měitiān gōngzuò shí xiǎoshí",
       "多 给 奖金|duō gěi jiǎngjīn"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 可以选择每周一天在家办公.",
       "n": [
        "Đoạn nói cuối tuần không tăng ca.",
        "Đoạn nói tám tiếng.",
        "Trả thêm tiền là khi phải tăng ca."
       ],
       "g": "规定 = quy định · 推出 = đưa ra"
      }
     }
    ]
   }
  ]
 },
 "81": {
  "texts": [
   {
    "id": "n81-1",
    "d": "hoi",
    "lines": [
     "A|请问， 去 南京 的 航班 几 点 登机？|qǐngwèn, qù Nánjīng de hángbān jǐ diǎn dēngjī?|Xin hỏi, chuyến bay đi Nam Kinh mấy giờ lên máy bay?",
     "B|两 点 四 十， 在 三 号 登机 口。|liǎng diǎn sìshí, zài sān hào dēngjī kǒu.|Hai giờ bốn mươi, ở cửa số ba."
    ],
    "qs": [
     {
      "id": "n81-1-c1",
      "q": "说话 人 要 去 哪儿？|shuōhuà rén yào qù nǎr?|Người hỏi muốn đi đâu?",
      "o": [
       "南京|Nánjīng",
       "北京|Běijīng",
       "越南|Yuènán",
       "英国|Yīngguó"
      ],
      "e": 0,
      "x": {
       "y": "Người ấy hỏi 去南京的航班.",
       "n": [
        "Người ấy nói Nam Kinh.",
        "Người ấy nói Nam Kinh.",
        "Không ai nhắc đến nước Anh."
       ],
       "g": "航班 = chuyến bay · 登机 = lên máy bay"
      }
     }
    ]
   },
   {
    "id": "n81-2",
    "d": "hoi",
    "lines": [
     "A|您 办理 入住 吗？ 请 给 我 看 一下 护照。|nín bànlǐ rùzhù ma? qǐng gěi wǒ kàn yíxià hùzhào.|Quý khách nhận phòng ạ? Cho tôi xem hộ chiếu.",
     "B|好 的， 我 订 了 两 个 晚上 的 房间。|hǎo de, wǒ dìngle liǎng ge wǎnshang de fángjiān.|Vâng, tôi đặt phòng hai đêm."
    ],
    "qs": [
     {
      "id": "n81-2-c1",
      "q": "他们 最 可能 在 哪儿？|tāmen zuì kěnéng zài nǎr?|Họ có khả năng đang ở đâu nhất?",
      "o": [
       "旅馆|lǚguǎn",
       "机场|jīchǎng",
       "银行|yínháng",
       "使馆|shǐguǎn"
      ],
      "e": 0,
      "x": {
       "y": "办理入住 và 订房间 là việc ở khách sạn.",
       "n": [
        "Nhận phòng là việc ở khách sạn.",
        "Không ai nhắc đến tiền gửi.",
        "Không ai nhắc đến visa."
       ],
       "g": "入住 = nhận phòng"
      }
     }
    ]
   },
   {
    "id": "n81-3",
    "d": "hoi",
    "lines": [
     "A|你 的 签证 办 好 了 吗？|nǐ de qiānzhèng bàn hǎo le ma?|Visa của cậu làm xong chưa?",
     "B|还 没有， 使馆 说 还 要 一 个 星期。|hái méiyǒu, shǐguǎn shuō hái yào yí ge xīngqī.|Chưa, đại sứ quán bảo còn một tuần nữa.",
     "A|那 航班 怎么办？|nà hángbān zěnmebàn?|Thế chuyến bay thì sao?",
     "B|我 已经 改 到 下 个 月 了。|wǒ yǐjīng gǎi dào xià ge yuè le.|Mình đã đổi sang tháng sau rồi."
    ],
    "qs": [
     {
      "id": "n81-3-c1",
      "q": "说话 人 什么 时候 坐 飞机？|shuōhuà rén shénme shíhou zuò fēijī?|Khi nào người ấy đi máy bay?",
      "o": [
       "下 个 月|xià ge yuè",
       "今天|jīntiān",
       "这个 星期|zhège xīngqī",
       "明年|míngnián"
      ],
      "e": 3,
      "x": {
       "y": "Người ấy nói 我已经改到下个月了.",
       "n": [
        "Visa chưa xong.",
        "Còn phải đợi visa một tuần.",
        "Người ấy nói tháng sau."
       ],
       "g": "签证 = visa · 使馆 = đại sứ quán · 航班 = chuyến bay"
      }
     }
    ]
   },
   {
    "id": "n81-4",
    "d": "hoi",
    "lines": [
     "A|请问， 国际 航班 在 哪个 大厅？|qǐngwèn, guójì hángbān zài nǎge dàtīng?|Xin hỏi, chuyến bay quốc tế ở sảnh nào?",
     "B|在 二 楼， 从 这个 入口 上去。|zài èr lóu, cóng zhège rùkǒu shàngqù.|Ở tầng hai, đi lên từ lối vào này.",
     "A|安检 人 多 吗？|ānjiǎn rén duō ma?|Khu an ninh có đông không?",
     "B|现在 很 多， 您 最好 快 一点儿。|xiànzài hěn duō, nín zuìhǎo kuài yìdiǎnr.|Bây giờ đông lắm, anh nên nhanh một chút."
    ],
    "qs": [
     {
      "id": "n81-4-c1",
      "q": "说话 人 在 找 什么？|shuōhuà rén zài zhǎo shénme?|Người hỏi đang tìm gì?",
      "o": [
       "国际 航班 的 大厅|guójì hángbān de dàtīng",
       "洗手间|xǐshǒujiān",
       "出租车|chūzūchē",
       "出口|chūkǒu"
      ],
      "e": 0,
      "x": {
       "y": "Người ấy hỏi 国际航班在哪个大厅.",
       "n": [
        "Không ai nhắc đến nhà vệ sinh.",
        "Không ai nhắc đến taxi.",
        "Người kia chỉ lối vào."
       ],
       "g": "国际 = quốc tế · 航班 = chuyến bay · 大厅 = đại sảnh · 入口 = lối vào"
      }
     }
    ]
   },
   {
    "id": "n81-5",
    "d": "cau",
    "lines": [
     "|各位 旅客， 我们 的 飞机 马上 就 要 降落 了。 外面 的 温度 是 零下 三 摄氏度， 请 大家 穿 好 外套。 请坐 在 座位 上， 关上 手机。 感谢 您 选择 我们 的 航班， 祝 您 旅行 愉快！|gèwèi lǚkè, wǒmen de fēijī mǎshàng jiù yào jiàngluò le. wàimiàn de wēndù shì língxià sān shèshìdù, qǐng dàjiā chuān hǎo wàitào. qǐngzuò zài zuòwèi shang, guānshang shǒujī. gǎnxiè nín xuǎnzé wǒmen de hángbān, zhù nín lǚxíng yúkuài!|Kính thưa quý khách, máy bay của chúng ta sắp hạ cánh. Nhiệt độ bên ngoài là âm ba độ C, xin quý khách mặc áo khoác. Vui lòng ngồi tại chỗ và tắt điện thoại. Cảm ơn quý khách đã chọn chuyến bay của chúng tôi, chúc quý khách một chuyến đi vui vẻ!"
    ],
    "qs": [
     {
      "id": "n81-5-c1",
      "q": "外面 天气 怎么样？|wàimiàn tiānqì zěnmeyàng?|Thời tiết bên ngoài thế nào?",
      "o": [
       "很 冷|hěn lěng",
       "很 热|hěn rè",
       "下雨|xiàyǔ",
       "刮 大 风|guā dà fēng"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 外面的温度是零下三摄氏度.",
       "n": [
        "Âm ba độ là lạnh.",
        "Đoạn không nhắc đến mưa.",
        "Đoạn không nhắc đến gió."
       ],
       "g": "旅客 = hành khách, lữ khách · 降落 = hạ cánh · 航班 = chuyến bay · 旅行 = du lịch, đi xa"
      }
     }
    ]
   },
   {
    "id": "n81-6",
    "d": "cau",
    "lines": [
     "|我 第 一 次 一 个 人 外出 旅行 的 时候， 到 了 机场 才 发现 护照 不见 了， 急 得 出 了 一 身 汗。 后来 一 位 机场 工作 人员 在 安检 入口 找到 了 它， 并且 带 着 我 跑 到 登机 口。 虽然 很 累， 却 是 一 次 难忘 的 经历。|wǒ dì yī cì yí ge rén wàichū lǚxíng de shíhou, dàole jīchǎng cái fāxiàn hùzhào bújiàn le, jí de chūle yì shēn hàn. hòulái yí wèi jīchǎng gōngzuò rényuán zài ānjiǎn rùkǒu zhǎodàole tā, bìngqiě dàizhe wǒ pǎo dào dēngjī kǒu. suīrán hěn lèi, què shì yí cì nánwàng de jīnglì.|Lần đầu đi du lịch một mình, đến sân bay tôi mới phát hiện mất hộ chiếu, cuống đến toát mồ hôi. Sau đó một nhân viên sân bay tìm thấy nó ở lối vào khu an ninh và dẫn tôi chạy đến cửa lên máy bay. Tuy rất mệt nhưng là một trải nghiệm khó quên."
    ],
    "qs": [
     {
      "id": "n81-6-c1",
      "q": "护照 是 在 哪儿 找到 的？|hùzhào shì zài nǎr zhǎodào de?|Hộ chiếu được tìm thấy ở đâu?",
      "o": [
       "安检 入口|ānjiǎn rùkǒu",
       "登机 口|dēngjī kǒu",
       "家里|jiālǐ",
       "出租车 上|chūzūchē shang"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 在安检入口找到了它.",
       "n": [
        "Đó là nơi nhân viên dẫn người nói đến.",
        "Đoạn nói tìm thấy ở sân bay.",
        "Đoạn không nhắc đến taxi."
       ],
       "g": "外出 = ra ngoài, đi vắng · 旅行 = du lịch, đi xa · 安检 = kiểm tra an ninh · 入口 = lối vào"
      }
     }
    ]
   }
  ]
 },
 "82": {
  "texts": [
   {
    "id": "n82-1",
    "d": "hoi",
    "lines": [
     "A|你 怎么 现在 才 到？|nǐ zěnme xiànzài cái dào?|Sao giờ cậu mới đến?",
     "B|路上 堵车， 我 是 走 过来 的。|lùshang dǔchē, wǒ shì zǒu guòlái de.|Trên đường tắc xe, mình đi bộ đến."
    ],
    "qs": [
     {
      "id": "n82-1-c1",
      "q": "说话 人 是 怎么 来 的？|shuōhuà rén shì zěnme lái de?|Người ấy đến bằng cách nào?",
      "o": [
       "走路|zǒulù",
       "坐 地铁|zuò dìtiě",
       "开车|kāichē",
       "坐 大巴|zuò dàbā"
      ],
      "e": 1,
      "x": {
       "y": "Người ấy nói 我是走过来的.",
       "n": [
        "Người ấy nói đi bộ.",
        "Đường tắc nên người ấy đi bộ.",
        "Người ấy nói đi bộ."
       ],
       "g": "堵车 = kẹt xe"
      }
     }
    ]
   },
   {
    "id": "n82-2",
    "d": "hoi",
    "lines": [
     "A|请问， 附近 有 加油站 吗？|qǐngwèn, fùjìn yǒu jiāyóuzhàn ma?|Xin hỏi, gần đây có trạm xăng không?",
     "B|有， 过 了 十字路口， 往 右 走 五 百 米。|yǒu, guòle shízìlùkǒu, wǎng yòu zǒu wǔ bǎi mǐ.|Có, qua ngã tư, đi về bên phải năm trăm mét."
    ],
    "qs": [
     {
      "id": "n82-2-c1",
      "q": "说话 人 想 做 什么？|shuōhuà rén xiǎng zuò shénme?|Người hỏi muốn làm gì?",
      "o": [
       "加油|jiāyóu",
       "停车|tíngchē",
       "换乘|huànchéng",
       "买 票|mǎi piào"
      ],
      "e": 0,
      "x": {
       "y": "Người ấy hỏi 附近有加油站吗.",
       "n": [
        "Người ấy hỏi trạm xăng.",
        "Không ai nhắc đến đổi xe.",
        "Không ai nhắc đến vé."
       ],
       "g": "加油站 = trạm xăng · 十字路口 = ngã tư"
      }
     }
    ]
   },
   {
    "id": "n82-3",
    "d": "hoi",
    "lines": [
     "A|先生， 这里 不 能 停车。|xiānsheng, zhèlǐ bù néng tíngchē.|Anh ơi, ở đây không được đỗ xe.",
     "B|对不起， 停车场 在 哪儿？|duìbuqǐ, tíngchēchǎng zài nǎr?|Xin lỗi, bãi đỗ xe ở đâu ạ?",
     "A|在 商场 的 地 下， 不过 现在 车位 很 少。|zài shāngchǎng de dì xià, búguò xiànzài chēwèi hěn shǎo.|Dưới tầng hầm trung tâm thương mại, nhưng giờ ít chỗ lắm.",
     "B|好， 我 马上 开 走。|hǎo, wǒ mǎshàng kāi zǒu.|Vâng, tôi lái đi ngay."
    ],
    "qs": [
     {
      "id": "n82-3-c1",
      "q": "停车场 在 哪儿？|tíngchēchǎng zài nǎr?|Bãi đỗ xe ở đâu?",
      "o": [
       "商场 的 地 下|shāngchǎng de dì xià",
       "商场 的 对面|shāngchǎng de duìmiàn",
       "十字路口|shízìlùkǒu",
       "公园 旁边|gōngyuán pángbiān"
      ],
      "e": 2,
      "x": {
       "y": "Người kia nói 在商场的地下.",
       "n": [
        "Người kia nói ở tầng hầm.",
        "Không ai nhắc đến ngã tư.",
        "Không ai nhắc đến công viên."
       ],
       "g": "停车 = đỗ xe, dừng xe · 停车场 = bãi đỗ xe · 车位 = chỗ đậu xe"
      }
     }
    ]
   },
   {
    "id": "n82-4",
    "d": "hoi",
    "lines": [
     "A|去 机场 坐 动车 还是 大巴？|qù jīchǎng zuò dòngchē háishi dàbā?|Ra sân bay đi tàu nhanh hay xe buýt lớn?",
     "B|坐 动车 吧， 大巴 容易 堵车。|zuò dòngchē ba, dàbā róngyì dǔchē.|Đi tàu nhanh đi, xe buýt lớn dễ tắc.",
     "A|动车 要 换乘 吗？|dòngchē yào huànchéng ma?|Tàu nhanh có phải đổi chuyến không?",
     "B|不用， 半 个 小时 就 能 赶 到。|búyòng, bàn ge xiǎoshí jiù néng gǎn dào.|Không, nửa tiếng là tới kịp."
    ],
    "qs": [
     {
      "id": "n82-4-c1",
      "q": "他们 为什么 不 坐 大巴？|tāmen wèishénme bú zuò dàbā?|Vì sao họ không đi xe buýt lớn?",
      "o": [
       "怕 堵车|pà dǔchē",
       "票 太 贵|piào tài guì",
       "要 换乘|yào huànchéng",
       "没有 座位|méiyǒu zuòwèi"
      ],
      "e": 1,
      "x": {
       "y": "Người kia nói 大巴容易堵车.",
       "n": [
        "Không ai nhắc đến giá vé.",
        "Người kia nói tàu nhanh không phải đổi chuyến.",
        "Không ai nhắc đến chỗ ngồi."
       ],
       "g": "动车 = tàu động lực · 大巴 = xe buýt lớn · 堵车 = kẹt xe · 换乘 = chuyển tuyến"
      }
     }
    ]
   },
   {
    "id": "n82-5",
    "d": "cau",
    "lines": [
     "|现在 城市 里 骑 电动车 的 人 越 来 越 多。 电动车 又 便宜 又 方便， 可是 有些 人 骑 得 太 快， 不 看 红绿灯， 非常 不 安全。 交警 提醒 大家： 慢 一点儿， 看 清楚 再 过 马路。|xiànzài chéngshì li qí diàndòngchē de rén yuè lái yuè duō. diàndòngchē yòu piányi yòu fāngbiàn, kěshì yǒuxiē rén qí de tài kuài, bú kàn hónglǜdēng, fēicháng bù ānquán. jiāojǐng tíxǐng dàjiā: màn yìdiǎnr, kàn qīngchu zài guò mǎlù.|Bây giờ ở thành phố ngày càng nhiều người đi xe điện. Xe điện vừa rẻ vừa tiện, nhưng có người chạy quá nhanh, không nhìn đèn giao thông, rất không an toàn. Cảnh sát giao thông nhắc mọi người: chậm một chút, nhìn rõ rồi hãy qua đường."
    ],
    "qs": [
     {
      "id": "n82-5-c1",
      "q": "交警 提醒 大家 什么？|jiāojǐng tíxǐng dàjiā shénme?|Cảnh sát giao thông nhắc mọi người điều gì?",
      "o": [
       "骑 慢 一点儿|qí màn yìdiǎnr",
       "不要 骑 电动车|búyào qí diàndòngchē",
       "多 坐 公交车|duō zuò gōngjiāochē",
       "早 一点儿 出门|zǎo yìdiǎnr chūmén"
      ],
      "e": 0,
      "x": {
       "y": "Cảnh sát nói 慢一点儿，看清楚再过马路.",
       "n": [
        "Đoạn không cấm đi xe điện.",
        "Đoạn không nhắc đến xe buýt.",
        "Đoạn không nói vậy."
       ],
       "g": "电动车 = xe điện · 交警 = cảnh sát giao thông"
      }
     }
    ]
   },
   {
    "id": "n82-6",
    "d": "cau",
    "lines": [
     "|高速 公路 上 有 三 辆 车 停 在 路 中间， 后面 堵车 两 公里， 不过 没有 人 受伤。 交警 建议， 这 段 时间 要 去 西边 的 朋友， 可以 走 别的 公路。|gāosù gōnglù shang yǒu sān liàng chē tíng zài lù zhōngjiān, hòumiàn dǔchē liǎng gōnglǐ, búguò méiyǒu rén shòushāng. jiāojǐng jiànyì, zhè duàn shíjiān yào qù xībian de péngyou, kěyǐ zǒu biéde gōnglù.|Trên đường cao tốc có ba chiếc xe dừng giữa đường, phía sau tắc hai cây số, nhưng không ai bị thương. Cảnh sát giao thông khuyên thời gian này ai muốn đi về phía tây có thể đi đường khác."
    ],
    "qs": [
     {
      "id": "n82-6-c1",
      "q": "关于 这 件 事， 可以 知道 什么？|guānyú zhè jiàn shì, kěyǐ zhīdào shénme?|Có thể biết gì về vụ việc này?",
      "o": [
       "没有 人 受伤|méiyǒu rén shòushāng",
       "五 辆 车 停 了|wǔ liàng chē tíng le",
       "堵车 五 公里|dǔchē wǔ gōnglǐ",
       "已经 不 堵车 了|yǐjīng bù dǔchē le"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 没有人受伤.",
       "n": [
        "Đoạn nói ba chiếc.",
        "Đoạn nói hai cây số.",
        "Đoạn khuyên đi đường khác."
       ],
       "g": "高速 = tốc độ cao · 公路 = đường quốc lộ, đường bộ · 停 = dừng, ngừng · 堵车 = kẹt xe"
      }
     }
    ]
   }
  ]
 },
 "83": {
  "texts": [
   {
    "id": "n83-1",
    "d": "hoi",
    "lines": [
     "A|昨天 的 比赛 谁 赢 了？|zuótiān de bǐsài shéi yíng le?|Trận bóng hôm qua ai thắng?",
     "B|北京 队 赢 了， 差点儿 就 输 了， 最后 一 分钟 才 进 球。|Běijīng duì yíng le, chàdiǎnr jiù shū le, zuìhòu yì fēnzhōng cái jìn qiú.|Đội Bắc Kinh thắng, suýt thì thua, phút cuối mới ghi bàn."
    ],
    "qs": [
     {
      "id": "n83-1-c1",
      "q": "北京 队 的 比赛 怎么样？|Běijīng duì de bǐsài zěnmeyàng?|Trận của đội Bắc Kinh thế nào?",
      "o": [
       "赢 了|yíng le",
       "输 了|shū le",
       "没有 比|méiyǒu bǐ",
       "还 没 结束|hái méi jiéshù"
      ],
      "e": 1,
      "x": {
       "y": "Người kia nói 北京队赢了.",
       "n": [
        "Người kia nói suýt thua nhưng thắng.",
        "Trận đấu đã diễn ra.",
        "Trận đấu đã xong."
       ],
       "g": "赢 = thắng · 队 = đội · 差点儿 = suýt nữa · 输 = thua"
      }
     }
    ]
   },
   {
    "id": "n83-2",
    "d": "hoi",
    "lines": [
     "A|你 每 周 去 几 次 健身房？|nǐ měi zhōu qù jǐ cì jiànshēnfáng?|Mỗi tuần cậu đi phòng gym mấy lần?",
     "B|三 次， 教练 说 不 能 天 天 练。|sān cì, jiàoliàn shuō bù néng tiān tiān liàn.|Ba lần, huấn luyện viên bảo không nên tập hằng ngày."
    ],
    "qs": [
     {
      "id": "n83-2-c1",
      "q": "教练 说 什么？|jiàoliàn shuō shénme?|Huấn luyện viên nói gì?",
      "o": [
       "不要 天 天 练|búyào tiān tiān liàn",
       "要 天 天 练|yào tiān tiān liàn",
       "要 多 吃 肉|yào duō chī ròu",
       "要 跑 快 一点儿|yào pǎo kuài yìdiǎnr"
      ],
      "e": 1,
      "x": {
       "y": "Người ấy nói 教练说不能天天练.",
       "n": [
        "Huấn luyện viên nói ngược lại.",
        "Không ai nhắc đến ăn thịt.",
        "Không ai nhắc đến chạy."
       ],
       "g": "健身房 = phòng gym · 教练 = huấn luyện viên"
      }
     }
    ]
   },
   {
    "id": "n83-3",
    "d": "hoi",
    "lines": [
     "A|我们 队 少 一 个 队员， 你 能 来 吗？|wǒmen duì shǎo yí ge duìyuán, nǐ néng lái ma?|Đội mình thiếu một người, cậu đến được không?",
     "B|打 什么 球？|dǎ shénme qiú?|Chơi bóng gì?",
     "A|排球， 星期 六 下午。|páiqiú, xīngqī liù xiàwǔ.|Bóng chuyền, chiều thứ bảy.",
     "B|没 问题， 我 以前 是 学校 队 的 队长。|méi wèntí, wǒ yǐqián shì xuéxiào duì de duìzhǎng.|Không vấn đề, trước đây mình là đội trưởng đội trường."
    ],
    "qs": [
     {
      "id": "n83-3-c1",
      "q": "星期 六 他们 要 打 什么 球？|xīngqī liù tāmen yào dǎ shénme qiú?|Thứ bảy họ chơi bóng gì?",
      "o": [
       "排球|páiqiú",
       "篮球|lánqiú",
       "乒乓球|pīngpāngqiú",
       "足球|zúqiú"
      ],
      "e": 2,
      "x": {
       "y": "Người kia nói 排球，星期六下午.",
       "n": [
        "Người kia nói bóng chuyền.",
        "Người kia nói bóng chuyền.",
        "Người kia nói bóng chuyền."
       ],
       "g": "队 = đội · 队员 = thành viên đội · 排球 = bóng chuyền · 队长 = đội trưởng"
      }
     }
    ]
   },
   {
    "id": "n83-4",
    "d": "hoi",
    "lines": [
     "A|你 的 速度 比 去年 快 多 了。|nǐ de sùdù bǐ qùnián kuài duō le.|Tốc độ của cậu nhanh hơn năm ngoái nhiều.",
     "B|我 每天 跟 教练 练， 腿 变 强 了。|wǒ měitiān gēn jiàoliàn liàn, tuǐ biàn qiáng le.|Ngày nào mình cũng tập với huấn luyện viên, chân khỏe hơn rồi.",
     "A|下 个 月 的 大赛 有 信心 吗？|xià ge yuè de dàsài yǒu xìnxīn ma?|Giải tháng sau có tự tin không?",
     "B|有， 我 想 打败 去年 的 第 一 名。|yǒu, wǒ xiǎng dǎbài qùnián de dì yī míng.|Có, mình muốn đánh bại người về nhất năm ngoái."
    ],
    "qs": [
     {
      "id": "n83-4-c1",
      "q": "说话 人 想 做 什么？|shuōhuà rén xiǎng zuò shénme?|Người ấy muốn làm gì?",
      "o": [
       "打败 第 一 名|dǎbài dì yī míng",
       "换 教练|huàn jiàoliàn",
       "放弃 比赛|fàngqì bǐsài",
       "当 教练|dāng jiàoliàn"
      ],
      "e": 3,
      "x": {
       "y": "Người ấy nói 我想打败去年的第一名.",
       "n": [
        "Người ấy vẫn tập với huấn luyện viên.",
        "Người ấy rất tự tin.",
        "Người ấy là vận động viên."
       ],
       "g": "速度 = tốc độ · 教练 = huấn luyện viên · 强 = mạnh · 打败 = đánh bại"
      }
     }
    ]
   },
   {
    "id": "n83-5",
    "d": "cau",
    "lines": [
     "|很 多 人 刚 去 健身房 的 时候， 都 想 一 天 练 三 个 小时， 结果 第二 天 胳膊 都 举 不 起来。 其实， 刚 开始 每 次 练 半 个 小时 就 够 了， 慢 慢 增加。 最 重要 的 不 是 速度， 是 坚持。|hěn duō rén gāng qù jiànshēnfáng de shíhou, dōu xiǎng yì tiān liàn sān ge xiǎoshí, jiéguǒ dì'èr tiān gēbo dōu jǔ bu qǐlai. qíshí, gāng kāishǐ měi cì liàn bàn ge xiǎoshí jiù gòu le, mànmàn zēngjiā. zuì zhòngyào de bú shì sùdù, shì jiānchí.|Nhiều người mới đến phòng gym đều muốn tập ba tiếng một ngày, kết quả hôm sau tay không nhấc nổi. Thực ra lúc đầu mỗi lần tập nửa tiếng là đủ, rồi tăng dần. Quan trọng nhất không phải tốc độ mà là kiên trì."
    ],
    "qs": [
     {
      "id": "n83-5-c1",
      "q": "刚 开始 应该 练 多 长 时间？|gāng kāishǐ yīnggāi liàn duō cháng shíjiān?|Lúc đầu nên tập bao lâu?",
      "o": [
       "半 个 小时|bàn ge xiǎoshí",
       "一 个 小时|yí ge xiǎoshí",
       "三 个 小时|sān ge xiǎoshí",
       "一 天|yì tiān"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 刚开始每次练半个小时就够了.",
       "n": [
        "Đoạn nói nửa tiếng.",
        "Đó là tập quá nhiều.",
        "Đoạn nói nửa tiếng."
       ],
       "g": "健身房 = phòng gym · 举 = giơ · 速度 = tốc độ"
      }
     }
    ]
   },
   {
    "id": "n83-6",
    "d": "cau",
    "lines": [
     "|昨天 晚上 我 去 看 球， 坐 在 我 旁边 的 是 一 位 七 十 岁 的 老 球迷。 他 说 他 从 二 十 岁 开始 支持 这个 球队， 无论 赢 还是 输， 每 场 都 来。 最后 一 分钟， 我们 的 球队 进 了 一 个 球， 老人 激动 得 跳 了 起来， 把 手 里 的 水 都 弄 掉 了。|zuótiān wǎnshang wǒ qù kàn qiú, zuò zài wǒ pángbiān de shì yí wèi qīshí suì de lǎo qiúmí. tā shuō tā cóng èrshí suì kāishǐ zhīchí zhège qiúduì, wúlùn yíng háishi shū, měi chǎng dōu lái. zuìhòu yì fēnzhōng, wǒmen de qiúduì jìnle yí ge qiú, lǎorén jīdòng de tiàole qǐlai, bǎ shǒu li de shuǐ dōu nòng diào le.|Tối qua tôi đi xem bóng, ngồi cạnh tôi là một cổ động viên bảy mươi tuổi. Ông nói từ hai mươi tuổi đã ủng hộ đội này, dù thắng hay thua trận nào cũng đến. Phút cuối đội chúng tôi ghi bàn, ông xúc động nhảy lên, làm rơi cả cốc nước trên tay."
    ],
    "qs": [
     {
      "id": "n83-6-c1",
      "q": "老人 为什么 跳 了 起来？|lǎorén wèishénme tiàole qǐlai?|Vì sao ông cụ nhảy lên?",
      "o": [
       "球队 进 球 了|qiúduì jìn qiú le",
       "水 掉 了|shuǐ diào le",
       "球队 输 了|qiúduì shū le",
       "看见 了 朋友|kànjiànle péngyou"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 我们的球队进了一个球，老人激动得跳了起来.",
       "n": [
        "Nước rơi vì ông nhảy lên.",
        "Đội vừa ghi bàn.",
        "Đoạn không nói vậy."
       ],
       "g": "球迷 = fan bóng · 球队 = đội bóng · 赢 = thắng · 输 = thua"
      }
     }
    ]
   }
  ]
 },
 "84": {
  "texts": [
   {
    "id": "n84-1",
    "d": "hoi",
    "lines": [
     "A|瓶子 里 还有 水 吗？|píngzi li háiyǒu shuǐ ma?|Trong chai còn nước không?",
     "B|没有 了， 空 了， 我 去 装 满。|méiyǒu le, kōng le, wǒ qù zhuāng mǎn.|Hết rồi, rỗng rồi, để mình đi rót đầy."
    ],
    "qs": [
     {
      "id": "n84-1-c1",
      "q": "说话 人 要 做 什么？|shuōhuà rén yào zuò shénme?|Người trả lời sẽ làm gì?",
      "o": [
       "去 装 水|qù zhuāng shuǐ",
       "扔 瓶子|rēng píngzi",
       "买 饮料|mǎi yǐnliào",
       "洗 杯子|xǐ bēizi"
      ],
      "e": 1,
      "x": {
       "y": "Người ấy nói 我去装满.",
       "n": [
        "Người ấy đi rót nước.",
        "Người ấy đi rót nước.",
        "Không ai nhắc đến rửa cốc."
       ],
       "g": "空 = kōng: trống, rỗng · 满 = đầy"
      }
     }
    ]
   },
   {
    "id": "n84-2",
    "d": "hoi",
    "lines": [
     "A|门 怎么 响 了？ 是 谁？|mén zěnme xiǎng le? shì shéi?|Sao cửa kêu thế? Ai vậy?",
     "B|没 人， 是 风 吹 的， 窗户 没 关 好。|méi rén, shì fēng chuī de, chuānghu méi guān hǎo.|Không có ai, gió thổi đấy, cửa sổ chưa đóng."
    ],
    "qs": [
     {
      "id": "n84-2-c1",
      "q": "门 为什么 响？|mén wèishénme xiǎng?|Vì sao cửa kêu?",
      "o": [
       "风 吹 的|fēng chuī de",
       "有 人 敲 门|yǒu rén qiāo mén",
       "门 坏 了|mén huài le",
       "猫 进来 了|māo jìnlai le"
      ],
      "e": 1,
      "x": {
       "y": "Người kia nói 是风吹的.",
       "n": [
        "Người kia nói 没人.",
        "Không ai nói cửa hỏng.",
        "Không ai nhắc đến mèo."
       ],
       "g": "响 = vang"
      }
     }
    ]
   },
   {
    "id": "n84-3",
    "d": "hoi",
    "lines": [
     "A|这么 多 人 在 排队， 买 什么 呢？|zhème duō rén zài páiduì, mǎi shénme ne?|Đông người xếp hàng thế, mua gì vậy?",
     "B|这 家 的 烤 鸡 很 有名， 每天 只 做 五 十 只。|zhè jiā de kǎo jī hěn yǒumíng, měitiān zhǐ zuò wǔshí zhī.|Gà nướng tiệm này nổi tiếng, mỗi ngày chỉ làm năm mươi con.",
     "A|现在 还 剩 几 只？|xiànzài hái shèng jǐ zhī?|Bây giờ còn mấy con?",
     "B|我 刚才 问 了， 还 剩 八 只， 快 去 排 吧。|wǒ gāngcái wèn le, hái shèng bā zhī, kuài qù pái ba.|Mình vừa hỏi, còn tám con, mau ra xếp hàng đi."
    ],
    "qs": [
     {
      "id": "n84-3-c1",
      "q": "烤 鸡 还 剩 几 只？|kǎo jī hái shèng jǐ zhī?|Gà nướng còn mấy con?",
      "o": [
       "八 只|bā zhī",
       "五 十 只|wǔshí zhī",
       "五 只|wǔ zhī",
       "没有 了|méiyǒu le"
      ],
      "e": 3,
      "x": {
       "y": "Người kia nói 还剩八只.",
       "n": [
        "Đó là số làm mỗi ngày.",
        "Người kia nói tám con.",
        "Người kia nói còn tám con."
       ],
       "g": "排队 = xếp hàng · 剩 = còn lại · 排 = xếp"
      }
     }
    ]
   },
   {
    "id": "n84-4",
    "d": "hoi",
    "lines": [
     "A|你 闻 一下， 这个 花 真 香。|nǐ wén yíxià, zhège huā zhēn xiāng.|Cậu ngửi thử xem, hoa này thơm thật.",
     "B|是 很 香， 你 在 哪儿 买 的？|shì hěn xiāng, nǐ zài nǎr mǎi de?|Thơm thật, cậu mua ở đâu?",
     "A|不 是 买 的， 是 邻居 王 奶奶 给 我 留下 的。|bú shì mǎi de, shì línjū Wáng nǎinai gěi wǒ liúxià de.|Không phải mua, bà Vương hàng xóm để lại cho mình.",
     "B|她 搬 走 了 吗？|tā bān zǒu le ma?|Bà ấy chuyển đi rồi à?"
    ],
    "qs": [
     {
      "id": "n84-4-c1",
      "q": "花 是 从 哪儿 来 的？|huā shì cóng nǎr lái de?|Hoa từ đâu ra?",
      "o": [
       "邻居 给 的|línjū gěi de",
       "商店 买 的|shāngdiàn mǎi de",
       "自己 种 的|zìjǐ zhòng de",
       "公园 里 拿 的|gōngyuán li ná de"
      ],
      "e": 2,
      "x": {
       "y": "Người ấy nói 是邻居王奶奶给我留下的.",
       "n": [
        "Người ấy nói 不是买的.",
        "Bà hàng xóm để lại.",
        "Bà hàng xóm để lại."
       ],
       "g": "闻 = ngửi · 留下 = để lại"
      }
     }
    ]
   },
   {
    "id": "n84-5",
    "d": "cau",
    "lines": [
     "|我 爷爷 每天 早上 去 公园 练 功夫， 已经 练 了 四 十 年。 他 说 练 功夫 可以 让 身体 更 轻、 更 有 力气。 上 周 我 跟 他 去 了 一 趟， 才 练 十 分钟， 腿 就 酸 得 站 不 住 了， 他 却 一点儿 也 不 累。|wǒ yéye měitiān zǎoshang qù gōngyuán liàn gōngfu, yǐjīng liànle sìshí nián. tā shuō liàn gōngfu kěyǐ ràng shēntǐ gèng qīng, gèng yǒu lìqi. shàng zhōu wǒ gēn tā qùle yí tàng, cái liàn shí fēnzhōng, tuǐ jiù suān de zhàn bu zhù le, tā què yìdiǎnr yě bú lèi.|Ông tôi sáng nào cũng ra công viên tập võ, đã tập bốn mươi năm. Ông bảo tập võ khiến người nhẹ hơn, có sức hơn. Tuần trước tôi đi cùng ông một chuyến, mới tập mười phút chân đã mỏi đến không đứng vững, còn ông chẳng mệt chút nào."
    ],
    "qs": [
     {
      "id": "n84-5-c1",
      "q": "说话 人 练 了 多 长 时间 就 累 了？|shuōhuà rén liànle duō cháng shíjiān jiù lèi le?|Người nói tập bao lâu thì mệt?",
      "o": [
       "十 分钟|shí fēnzhōng",
       "四 十 分钟|sìshí fēnzhōng",
       "一 个 小时|yí ge xiǎoshí",
       "一 个 星期|yí ge xīngqī"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 才练十分钟，腿就酸得站不住了.",
       "n": [
        "Bốn mươi là số năm ông tập.",
        "Đoạn nói mười phút.",
        "Đoạn nói mười phút."
       ],
       "g": "功夫 = võ thuật, công phu · 轻 = nhẹ · 趟 = chuyến"
      }
     }
    ]
   },
   {
    "id": "n84-6",
    "d": "cau",
    "lines": [
     "|做 完 饭 以后， 不要 把 油 倒 进 水 里， 油 会 留 在 里面， 时间 长 了 水 就 流 不 下去 了。 最好 先 用 纸巾 把 油 擦 掉， 再 洗 盘子。 要是 水 已经 流 不 动 了， 可以 倒 一点儿 热 水 试 试。|zuò wán fàn yǐhòu, búyào bǎ yóu dào jìn shuǐ li, yóu huì liú zài lǐmiàn, shíjiān chángle shuǐ jiù liú bú xiàqù le. zuìhǎo xiān yòng zhǐjīn bǎ yóu cā diào, zài xǐ pánzi. yàoshi shuǐ yǐjīng liú bú dòng le, kěyǐ dào yìdiǎnr rè shuǐ shì shi.|Nấu ăn xong đừng đổ dầu vào nước, dầu sẽ đọng lại bên trong ống, lâu ngày nước không chảy xuống được. Tốt nhất lấy khăn giấy lau dầu đi trước rồi rửa đĩa. Nếu nước đã không chảy được thì có thể đổ ít nước nóng thử."
    ],
    "qs": [
     {
      "id": "n84-6-c1",
      "q": "洗 盘子 以前 最好 做 什么？|xǐ pánzi yǐqián zuìhǎo zuò shénme?|Trước khi rửa đĩa tốt nhất nên làm gì?",
      "o": [
       "用 纸巾 擦 油|yòng zhǐjīn cā yóu",
       "倒 热 水|dào rè shuǐ",
       "把 油 倒 掉|bǎ yóu dào diào",
       "打开 窗户|dǎkāi chuānghu"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 最好先用纸巾把油擦掉，再洗盘子.",
       "n": [
        "Đó là khi nước đã không chảy.",
        "Đoạn khuyên đừng đổ dầu.",
        "Đoạn không nhắc đến cửa sổ."
       ],
       "g": "倒 = rót, đổ · 留 = ở lại · 流 = chảy"
      }
     }
    ]
   }
  ]
 },
 "85": {
  "texts": [
   {
    "id": "n85-1",
    "d": "hoi",
    "lines": [
     "A|这 台 电脑 多少 钱？|zhè tái diànnǎo duōshao qián?|Cái máy tính này bao nhiêu tiền?",
     "B|六 千 八， 是 现在 科技 公司 最 喜欢 用 的。|liù qiān bā, shì xiànzài kējì gōngsī zuì xǐhuan yòng de.|Sáu nghìn tám, là loại các công ty công nghệ thích dùng nhất hiện nay."
    ],
    "qs": [
     {
      "id": "n85-1-c1",
      "q": "他们 在 说 什么？|tāmen zài shuō shénme?|Họ đang nói về gì?",
      "o": [
       "电脑|diànnǎo",
       "手机|shǒujī",
       "电视机|diànshìjī",
       "相机|xiàngjī"
      ],
      "e": 0,
      "x": {
       "y": "Người kia hỏi 这台电脑多少钱.",
       "n": [
        "Người kia hỏi máy tính.",
        "Người kia hỏi máy tính.",
        "Người kia hỏi máy tính."
       ],
       "g": "台 = chiếc, lượng từ · 科技 = khoa học kỹ thuật"
      }
     }
    ]
   },
   {
    "id": "n85-2",
    "d": "hoi",
    "lines": [
     "A|这 本 书 太 复杂 了， 我 看 不 懂。|zhè běn shū tài fùzá le, wǒ kàn bu dǒng.|Cuốn này phức tạp quá, mình đọc không hiểu.",
     "B|你 先 看 前面 的 介绍， 那里 写 得 很 详细。|nǐ xiān kàn qiánmiàn de jièshào, nàlǐ xiě de hěn xiángxì.|Cậu đọc phần giới thiệu ở trước đã, ở đó viết rất chi tiết."
    ],
    "qs": [
     {
      "id": "n85-2-c1",
      "q": "说话 人 建议 先 看 什么？|shuōhuà rén jiànyì xiān kàn shénme?|Người ấy khuyên đọc gì trước?",
      "o": [
       "前面 的 介绍|qiánmiàn de jièshào",
       "最后 的 结果|zuìhòu de jiéguǒ",
       "词典|cídiǎn",
       "网上 的 视频|wǎngshang de shìpín"
      ],
      "e": 1,
      "x": {
       "y": "Người kia nói 你先看前面的介绍.",
       "n": [
        "Người ấy khuyên đọc phần đầu.",
        "Không ai nhắc đến từ điển.",
        "Không ai nhắc đến video."
       ],
       "g": "复杂 = phức tạp · 详细 = chi tiết"
      }
     }
    ]
   },
   {
    "id": "n85-3",
    "d": "hoi",
    "lines": [
     "A|你 昨天 参观 了 什么？|nǐ zuótiān cānguānle shénme?|Hôm qua cậu tham quan gì?",
     "B|科技 大 楼， 里面 有 一 台 会 说话 的 电脑。|kējì dà lóu, lǐmiàn yǒu yì tái huì shuōhuà de diànnǎo.|Tòa nhà công nghệ, trong đó có một cái máy tính biết nói.",
     "A|孩子 们 一定 很 喜欢 吧？|háizimen yídìng hěn xǐhuan ba?|Bọn trẻ chắc thích lắm?",
     "B|对， 电脑 一 发出 声音， 他们 就 高兴 得 跳 起来。|duì, diànnǎo yì fāchū shēngyīn, tāmen jiù gāoxìng de tiào qǐlai.|Ừ, máy vừa phát ra tiếng là bọn trẻ vui nhảy cẫng lên."
    ],
    "qs": [
     {
      "id": "n85-3-c1",
      "q": "他们 昨天 去 了 哪儿？|tāmen zuótiān qùle nǎr?|Hôm qua họ đi đâu?",
      "o": [
       "科技 大 楼|kējì dà lóu",
       "动物园|dòngwùyuán",
       "电影院|diànyǐngyuàn",
       "体育馆|tǐyùguǎn"
      ],
      "e": 1,
      "x": {
       "y": "Người ấy nói 科技大楼.",
       "n": [
        "Người ấy nói tòa nhà công nghệ.",
        "Người ấy nói tòa nhà công nghệ.",
        "Người ấy nói tòa nhà công nghệ."
       ],
       "g": "科技 = khoa học kỹ thuật · 台 = chiếc, lượng từ · 发出 = phát ra"
      }
     }
    ]
   },
   {
    "id": "n85-4",
    "d": "hoi",
    "lines": [
     "A|你 到底 去 不 去 看 演出？|nǐ dàodǐ qù bu qù kàn yǎnchū?|Rốt cuộc cậu có đi xem biểu diễn không?",
     "B|是 什么 演出？|shì shénme yǎnchū?|Là biểu diễn gì?",
     "A|少数 民族 跳舞， 听说 很 有名。|shǎoshù mínzú tiàowǔ, tīngshuō hěn yǒumíng.|Người dân tộc thiểu số múa, nghe nói nổi tiếng lắm.",
     "B|那 我 去， 我 对 民族 艺术 很 感兴趣。|nà wǒ qù, wǒ duì mínzú yìshù hěn gǎnxìngqù.|Vậy mình đi, mình rất hứng thú với nghệ thuật dân tộc."
    ],
    "qs": [
     {
      "id": "n85-4-c1",
      "q": "说话 人 为什么 要 去？|shuōhuà rén wèishénme yào qù?|Vì sao người ấy đi?",
      "o": [
       "喜欢 民族 艺术|xǐhuan mínzú yìshù",
       "票 很 便宜|piào hěn piányi",
       "朋友 在 演出|péngyou zài yǎnchū",
       "没有 别的 事|méiyǒu biéde shì"
      ],
      "e": 3,
      "x": {
       "y": "Người ấy nói 我对民族艺术很感兴趣.",
       "n": [
        "Không ai nhắc đến giá vé.",
        "Không ai nói vậy.",
        "Người ấy đi vì thích."
       ],
       "g": "到底 = rốt cuộc · 民族 = dân tộc · 艺术 = nghệ thuật"
      }
     }
    ]
   },
   {
    "id": "n85-5",
    "d": "cau",
    "lines": [
     "|二 十 一 世纪， 科技 改变 了 我们 的 生活。 以前 寄 一 封 信 要 几 个 星期， 现在 一 秒 就 能 发出 一 条 短信。 然而， 面对 手机 的 时间 多 了， 面对 家人 的 时间 却 少 了。 科技 到底 给 我们 带 来 了 什么？ 这个 问题 值得 想 一 想。|èrshíyī shìjì, kējì gǎibiànle wǒmen de shēnghuó. yǐqián jì yì fēng xìn yào jǐ ge xīngqī, xiànzài yì miǎo jiù néng fāchū yì tiáo duǎnxìn. rán'ér, miànduì shǒujī de shíjiān duō le, miànduì jiārén de shíjiān què shǎo le. kējì dàodǐ gěi wǒmen dài láile shénme? zhège wèntí zhídé xiǎng yi xiǎng.|Thế kỷ hai mươi mốt, công nghệ đã thay đổi cuộc sống chúng ta. Trước đây gửi một lá thư mất mấy tuần, bây giờ một giây là gửi được tin nhắn. Thế nhưng thời gian đối diện điện thoại nhiều lên, thời gian bên gia đình lại ít đi. Rốt cuộc công nghệ mang lại cho ta điều gì? Câu hỏi này đáng suy nghĩ."
    ],
    "qs": [
     {
      "id": "n85-5-c1",
      "q": "说话 人 担心 什么？|shuōhuà rén dānxīn shénme?|Người nói lo điều gì?",
      "o": [
       "跟 家人 在 一起 的 时间 少|gēn jiārén zài yìqǐ de shíjiān shǎo",
       "手机 太 贵|shǒujī tài guì",
       "写 信 的 人 太 多|xiě xìn de rén tài duō",
       "短信 太 慢|duǎnxìn tài màn"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 面对家人的时间却少了.",
       "n": [
        "Đoạn không nhắc đến giá.",
        "Đoạn nói bây giờ dùng tin nhắn.",
        "Đoạn nói một giây là gửi được."
       ],
       "g": "世纪 = thế kỷ · 科技 = khoa học kỹ thuật · 发出 = phát ra · 然而 = tuy nhiên"
      }
     }
    ]
   },
   {
    "id": "n85-6",
    "d": "cau",
    "lines": [
     "|这 张 画 分为 三 部分： 左边 是 山， 中间 是 一 条 河， 右边 有 几 个 孩子 在 草 地上 跑。 虽然 颜色 不 多， 却 让 人 觉得 很 热闹。 它 最 吸引 我 的 地方 是 孩子 们 的 笑 脸， 好像 能 听见 他们 的 声音。|zhè zhāng huà fēnwéi sān bùfen: zuǒbian shì shān, zhōngjiān shì yì tiáo hé, yòubian yǒu jǐ ge háizi zài cǎo dìshang pǎo. suīrán yánsè bù duō, què ràng rén juéde hěn rènao. tā zuì xīyǐn wǒ de dìfang shì háizimen de xiào liǎn, hǎoxiàng néng tīngjiàn tāmen de shēngyīn.|Bức tranh này chia làm ba phần: bên trái là núi, ở giữa là một con sông, bên phải có mấy đứa trẻ chạy trên bãi cỏ. Tuy ít màu nhưng khiến người ta thấy náo nhiệt. Điều hút tôi nhất là gương mặt cười của bọn trẻ, như thể nghe được tiếng của chúng."
    ],
    "qs": [
     {
      "id": "n85-6-c1",
      "q": "画 的 中间 是 什么？|huà de zhōngjiān shì shénme?|Ở giữa bức tranh là gì?",
      "o": [
       "一 条 河|yì tiáo hé",
       "山|shān",
       "孩子|háizi",
       "草地|cǎodì"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 中间是一条河.",
       "n": [
        "Núi ở bên trái.",
        "Bọn trẻ ở bên phải.",
        "Bãi cỏ ở bên phải, nơi bọn trẻ chạy."
       ],
       "g": "分为 = chia thành · 吸引 = thu hút"
      }
     }
    ]
   }
  ]
 },
 "86": {
  "texts": [
   {
    "id": "n86-1",
    "d": "hoi",
    "lines": [
     "A|这 条 河 可以 游泳 吗？|zhè tiáo hé kěyǐ yóuyǒng ma?|Sông này bơi được không?",
     "B|别 游， 这儿 的 水 很 深， 非常 危险。|bié yóu, zhèr de shuǐ hěn shēn, fēicháng wēixiǎn.|Đừng bơi, nước ở đây sâu, rất nguy hiểm."
    ],
    "qs": [
     {
      "id": "n86-1-c1",
      "q": "为什么 不 能 在 这里 游泳？|wèishénme bù néng zài zhèlǐ yóuyǒng?|Vì sao không được bơi ở đây?",
      "o": [
       "很 危险|hěn wēixiǎn",
       "水 太 冷|shuǐ tài lěng",
       "水 太 脏|shuǐ tài zāng",
       "人 太 多|rén tài duō"
      ],
      "e": 1,
      "x": {
       "y": "Người kia nói 这儿的水很深，非常危险.",
       "n": [
        "Người kia nói nước sâu.",
        "Người kia nói nước sâu.",
        "Không ai nhắc đến người."
       ],
       "g": "危险 = nguy hiểm"
      }
     }
    ]
   },
   {
    "id": "n86-2",
    "d": "hoi",
    "lines": [
     "A|你 汉语 听力 怎么 这么 好？|nǐ Hànyǔ tīnglì zěnme zhème hǎo?|Sao cậu nghe tiếng Trung giỏi thế?",
     "B|我 每天 早上 都 收听 中文 广播。|wǒ měitiān zǎoshang dōu shōutīng Zhōngwén guǎngbō.|Sáng nào mình cũng nghe đài tiếng Trung."
    ],
    "qs": [
     {
      "id": "n86-2-c1",
      "q": "说话 人 怎么 练习 听力？|shuōhuà rén zěnme liànxí tīnglì?|Người ấy luyện nghe thế nào?",
      "o": [
       "听 广播|tīng guǎngbō",
       "看 电影|kàn diànyǐng",
       "听 歌|tīng gē",
       "跟 朋友 聊天儿|gēn péngyou liáotiānr"
      ],
      "e": 1,
      "x": {
       "y": "Người ấy nói 我每天早上都收听中文广播.",
       "n": [
        "Người ấy nói nghe đài.",
        "Người ấy nói nghe đài.",
        "Người ấy nói nghe đài."
       ],
       "g": "收听 = nghe · 广播 = phát thanh"
      }
     }
    ]
   },
   {
    "id": "n86-3",
    "d": "hoi",
    "lines": [
     "A|网上 说 那 家 餐厅 卫生 不 好， 是 真的 吗？|wǎngshang shuō nà jiā cāntīng wèishēng bù hǎo, shì zhēnde ma?|Trên mạng nói nhà hàng đó vệ sinh kém, có thật không?",
     "B|确实 有 问题， 有关 部门 正在 调查。|quèshí yǒu wèntí, yǒuguān bùmén zhèngzài diàochá.|Đúng là có vấn đề, bộ phận liên quan đang điều tra.",
     "A|那 我们 只好 换 一 家 了。|nà wǒmen zhǐhǎo huàn yì jiā le.|Vậy đành đổi quán khác thôi.",
     "B|好， 去 对面 的 吧， 那 家 很 正常。|hǎo, qù duìmiàn de ba, nà jiā hěn zhèngcháng.|Ừ, sang quán đối diện đi, quán đó bình thường."
    ],
    "qs": [
     {
      "id": "n86-3-c1",
      "q": "他们 为什么 换 餐厅？|tāmen wèishénme huàn cāntīng?|Vì sao họ đổi nhà hàng?",
      "o": [
       "卫生 有 问题|wèishēng yǒu wèntí",
       "菜 太 贵|cài tài guì",
       "人 太 多|rén tài duō",
       "离 家 太 远|lí jiā tài yuǎn"
      ],
      "e": 1,
      "x": {
       "y": "Người kia nói vệ sinh 确实有问题.",
       "n": [
        "Không ai nhắc đến giá.",
        "Không ai nhắc đến đông người.",
        "Không ai nhắc đến khoảng cách."
       ],
       "g": "卫生 = vệ sinh · 确实 = quả thật · 调查 = điều tra · 只好 = đành phải, chỉ còn cách"
      }
     }
    ]
   },
   {
    "id": "n86-4",
    "d": "hoi",
    "lines": [
     "A|我 的 电脑 又 出 问题 了， 文件 都 找 不 到。|wǒ de diànnǎo yòu chū wèntí le, wénjiàn dōu zhǎo bu dào.|Máy tính mình lại có vấn đề, không tìm thấy file nào.",
     "B|别 急， 直接 在 这儿 查找 文件 的 名字。|bié jí, zhíjiē zài zhèr cházhǎo wénjiàn de míngzi.|Đừng vội, tìm thẳng tên file ở đây.",
     "A|找到 了！ 我 以为 都 没 了 呢。|zhǎodào le! wǒ yǐwéi dōu méi le ne.|Tìm thấy rồi! Mình tưởng mất hết rồi.",
     "B|以后 要 好好 整理 一下。|yǐhòu yào hǎohǎo zhěnglǐ yíxià.|Sau này nhớ sắp xếp cẩn thận nhé."
    ],
    "qs": [
     {
      "id": "n86-4-c1",
      "q": "文件 最后 怎么样 了？|wénjiàn zuìhòu zěnmeyàng le?|Cuối cùng các file thế nào?",
      "o": [
       "找到 了|zhǎodào le",
       "都 丢 了|dōu diū le",
       "要 再 写 一 遍|yào zài xiě yí biàn",
       "发 给 经理 了|fā gěi jīnglǐ le"
      ],
      "e": 2,
      "x": {
       "y": "Người ấy nói 找到了.",
       "n": [
        "Người ấy chỉ tưởng là mất.",
        "Không ai nói phải viết lại.",
        "Không ai nhắc đến giám đốc."
       ],
       "g": "直接 = trực tiếp · 查找 = tìm kiếm · 好好 = đàng hoàng"
      }
     }
    ]
   },
   {
    "id": "n86-5",
    "d": "cau",
    "lines": [
     "|各位 听众， 早上 好！ 现在 播放 今天 的 交通 情况。 由于 下 雪， 东部 几 条 公路 暂时 关 了， 请 司机 朋友 不要 去 那边。 市区 正好 是 上班 时间， 车 比较 多， 开车 一定 要 慢。|gèwèi tīngzhòng, zǎoshang hǎo! xiànzài bōfàng jīntiān de jiāotōng qíngkuàng. yóuyú xià xuě, dōngbù jǐ tiáo gōnglù zànshí guān le, qǐng sījī péngyou búyào qù nàbian. shìqū zhènghǎo shì shàngbān shíjiān, chē bǐjiào duō, kāichē yídìng yào màn.|Quý thính giả buổi sáng tốt lành! Sau đây là tình hình giao thông hôm nay. Do tuyết rơi, vài đường quốc lộ miền Đông tạm đóng, các bác tài đừng đi về phía đó. Trong nội thành đúng giờ đi làm, xe khá đông, lái xe nhất định phải chậm."
    ],
    "qs": [
     {
      "id": "n86-5-c1",
      "q": "东部 的 公路 为什么 关 了？|dōngbù de gōnglù wèishénme guān le?|Vì sao đường miền Đông đóng?",
      "o": [
       "下 雪|xià xuě",
       "堵车|dǔchē",
       "修 路|xiū lù",
       "有 比赛|yǒu bǐsài"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 由于下雪，东部几条公路暂时关了.",
       "n": [
        "Xe đông là ở nội thành.",
        "Đoạn không nhắc đến sửa đường.",
        "Đoạn không nhắc đến thi đấu."
       ],
       "g": "听众 = thính giả, người nghe · 播放 = phát · 正好 = vừa đúng"
      }
     }
    ]
   },
   {
    "id": "n86-6",
    "d": "cau",
    "lines": [
     "|遇到 困难 的 时候， 有的 人 喜欢 直接 找 人 帮忙， 有的 人 只 会 说 自己 实在 不行。 其实， 困难 不 是 坏 事， 它 能 让 我们 看见 自己 还有 哪些 缺点。 好好 面对， 困难 正好 是 一 次 学习 的 机会。|yùdào kùnnan de shíhou, yǒude rén xǐhuan zhíjiē zhǎo rén bāngmáng, yǒude rén zhǐ huì shuō zìjǐ shízài bùxíng. qíshí, kùnnan bú shì huài shì, tā néng ràng wǒmen kànjiàn zìjǐ háiyǒu nǎxiē quēdiǎn. hǎohǎo miànduì, kùnnan zhènghǎo shì yí cì xuéxí de jīhuì.|Khi gặp khó khăn, có người thích nhờ giúp ngay, có người chỉ biết nói mình thật sự không làm nổi. Thực ra khó khăn không phải chuyện xấu, nó giúp ta thấy mình còn những khuyết điểm gì. Đối mặt nghiêm túc, khó khăn đúng là một cơ hội học hỏi."
    ],
    "qs": [
     {
      "id": "n86-6-c1",
      "q": "说话 人 怎么 看 困难？|shuōhuà rén zěnme kàn kùnnan?|Người nói nhìn khó khăn thế nào?",
      "o": [
       "是 学习 的 机会|shì xuéxí de jīhuì",
       "是 一 件 坏 事|shì yí jiàn huài shì",
       "一定 要 找 人 帮忙|yídìng yào zhǎo rén bāngmáng",
       "应该 早 一点儿 放弃|yīnggāi zǎo yìdiǎnr fàngqì"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 困难正好是一次学习的机会.",
       "n": [
        "Đoạn nói 不是坏事.",
        "Đó chỉ là cách của một số người.",
        "Đoạn khuyên đối mặt."
       ],
       "g": "困难 = khó khăn · 直接 = trực tiếp · 实在 = thật sự, quả thực · 好好 = đàng hoàng"
      }
     }
    ]
   }
  ]
 },
 "87": {
  "texts": [
   {
    "id": "n87-1",
    "d": "hoi",
    "lines": [
     "A|你 做 的 菜 太 棒 了， 跟 餐厅 的 一样！|nǐ zuò de cài tài bàng le, gēn cāntīng de yíyàng!|Món cậu nấu tuyệt quá, giống nhà hàng luôn!",
     "B|哪里 哪里， 稍微 咸 了 一点儿。|nǎlǐ nǎlǐ, shāowēi xiánle yìdiǎnr.|Đâu có, hơi mặn một chút."
    ],
    "qs": [
     {
      "id": "n87-1-c1",
      "q": "说话 人 觉得 自己 做 的 菜 怎么样？|shuōhuà rén juéde zìjǐ zuò de cài zěnmeyàng?|Người nấu thấy món mình nấu thế nào?",
      "o": [
       "有点儿 咸|yǒudiǎnr xián",
       "太 辣 了|tài là le",
       "太 油 了|tài yóu le",
       "没有 味道|méiyǒu wèidào"
      ],
      "e": 1,
      "x": {
       "y": "Người ấy nói 稍微咸了一点儿.",
       "n": [
        "Người ấy nói hơi mặn.",
        "Người ấy nói hơi mặn.",
        "Người ấy nói hơi mặn."
       ],
       "g": "棒 = giỏi · 稍微 = hơi, một chút"
      }
     }
    ]
   },
   {
    "id": "n87-2",
    "d": "hoi",
    "lines": [
     "A|这么 晚 了， 你 一 个 人 敢 回家 吗？|zhème wǎn le, nǐ yí ge rén gǎn huíjiā ma?|Muộn thế này, cậu dám về nhà một mình không?",
     "B|没关系， 这个 小区 十分 安全。|méiguānxi, zhège xiǎoqū shífēn ānquán.|Không sao, khu này rất an toàn."
    ],
    "qs": [
     {
      "id": "n87-2-c1",
      "q": "说话 人 为什么 不 怕？|shuōhuà rén wèishénme bú pà?|Vì sao người ấy không sợ?",
      "o": [
       "小区 安全|xiǎoqū ānquán",
       "有 人 陪|yǒu rén péi",
       "家 很 近|jiā hěn jìn",
       "带 了 手机|dàile shǒujī"
      ],
      "e": 1,
      "x": {
       "y": "Người ấy nói 这个小区十分安全.",
       "n": [
        "Người kia hỏi về một mình.",
        "Không ai nhắc đến khoảng cách.",
        "Không ai nhắc đến điện thoại."
       ],
       "g": "敢 = dám · 十分 = rất, vô cùng"
      }
     }
    ]
   },
   {
    "id": "n87-3",
    "d": "hoi",
    "lines": [
     "A|王 师傅， 您 干 这个 工作 多 久 了？|Wáng shīfu, nín gàn zhège gōngzuò duō jiǔ le?|Bác Vương, bác làm nghề này bao lâu rồi?",
     "B|三 十 年 了， 每天 早上 四 点 就 起床。|sānshí nián le, měitiān zǎoshang sì diǎn jiù qǐchuáng.|Ba mươi năm rồi, ngày nào cũng bốn giờ sáng dậy.",
     "A|您 辛苦 了！ 不 觉得 累 吗？|nín xīnkǔ le! bù juéde lèi ma?|Bác vất vả quá! Không thấy mệt ạ?",
     "B|累， 但是 看到 街道 干净， 心里 特别 高兴。|lèi, dànshì kàndào jiēdào gānjìng, xīnlǐ tèbié gāoxìng.|Mệt chứ, nhưng thấy đường phố sạch sẽ là trong lòng vui lắm."
    ],
    "qs": [
     {
      "id": "n87-3-c1",
      "q": "王 师傅 可能 是 做 什么 的？|Wáng shīfu kěnéng shì zuò shénme de?|Bác Vương có thể làm nghề gì?",
      "o": [
       "打扫 街道 的|dǎsǎo jiēdào de",
       "做饭 的|zuòfàn de",
       "开 出租车 的|kāi chūzūchē de",
       "送 快递 的|sòng kuàidì de"
      ],
      "e": 3,
      "x": {
       "y": "Bác nói 看到街道干净，心里特别高兴.",
       "n": [
        "Bác nhắc đến đường phố sạch.",
        "Bác nhắc đến đường phố sạch.",
        "Bác nhắc đến đường phố sạch."
       ],
       "g": "辛苦 = vất vả"
      }
     }
    ]
   },
   {
    "id": "n87-4",
    "d": "hoi",
    "lines": [
     "A|你 最 喜欢 哪个 歌手？|nǐ zuì xǐhuan nǎge gēshǒu?|Cậu thích ca sĩ nào nhất?",
     "B|老 歌手 王 大明， 他 的 歌 很 有 感情。|lǎo gēshǒu Wáng Dàmíng, tā de gē hěn yǒu gǎnqíng.|Ca sĩ lão làng Vương Đại Minh, bài hát của ông rất tình cảm.",
     "A|他 很 著名 吗？ 我 没 听说 过。|tā hěn zhùmíng ma? wǒ méi tīngshuōguo.|Ông ấy nổi tiếng à? Mình chưa nghe bao giờ.",
     "B|尤其 是 老年 人 喜欢 他， 年轻 人 少 一些。|yóuqí shì lǎonián rén xǐhuan tā, niánqīng rén shǎo yìxiē.|Nhất là người già thích ông ấy, người trẻ thì ít hơn."
    ],
    "qs": [
     {
      "id": "n87-4-c1",
      "q": "谁 最 喜欢 这个 歌手？|shéi zuì xǐhuan zhège gēshǒu?|Ai thích ca sĩ này nhất?",
      "o": [
       "老年 人|lǎonián rén",
       "年轻 人|niánqīng rén",
       "孩子|háizi",
       "学生|xuésheng"
      ],
      "e": 3,
      "x": {
       "y": "Người kia nói 尤其是老年人喜欢他.",
       "n": [
        "Người kia nói người trẻ ít hơn.",
        "Không ai nhắc đến trẻ con.",
        "Không ai nhắc đến học sinh."
       ],
       "g": "著名 = nổi tiếng, trứ danh · 尤其 = đặc biệt, nhất là"
      }
     }
    ]
   },
   {
    "id": "n87-5",
    "d": "cau",
    "lines": [
     "|我们 医院 有 一 位 姓 林 的 护士， 工作 十分 认真。 她 打针 打 得 特别 轻， 再 害怕 的 孩子 也 不 哭。 更 有趣 的 是， 她 的 包 里 总是 有 各种 小 礼物， 哪个 孩子 表现 好， 她 就 送 一 个。 所以 孩子 们 都 喜欢 叫 她 礼物 阿姨。|wǒmen yīyuàn yǒu yí wèi xìng Lín de hùshi, gōngzuò shífēn rènzhēn. tā dǎzhēn dǎ de tèbié qīng, zài hàipà de háizi yě bù kū. gèng yǒuqù de shì, tā de bāo li zǒngshì yǒu gèzhǒng xiǎo lǐwù, nǎge háizi biǎoxiàn hǎo, tā jiù sòng yí ge. suǒyǐ háizimen dōu xǐhuan jiào tā lǐwù āyí.|Bệnh viện chúng tôi có một y tá họ Lâm, làm việc rất nghiêm túc. Cô tiêm rất nhẹ, đứa trẻ sợ đến mấy cũng không khóc. Thú vị hơn là trong túi cô lúc nào cũng có đủ loại quà nhỏ, bé nào ngoan cô tặng một món. Vì thế bọn trẻ thích gọi cô là \"cô quà tặng\"."
    ],
    "qs": [
     {
      "id": "n87-5-c1",
      "q": "孩子 表现 好， 护士 会 怎么 做？|háizi biǎoxiàn hǎo, hùshi huì zěnme zuò?|Đứa trẻ ngoan thì y tá làm gì?",
      "o": [
       "送 小 礼物|sòng xiǎo lǐwù",
       "讲 故事|jiǎng gùshi",
       "给 糖 吃|gěi táng chī",
       "不 打针|bù dǎzhēn"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 哪个孩子表现好，她就送一个.",
       "n": [
        "Đoạn không nhắc đến kể chuyện.",
        "Đoạn không nhắc đến kẹo.",
        "Cô vẫn tiêm, chỉ là rất nhẹ."
       ],
       "g": "十分 = rất, vô cùng · 有趣 = thú vị · 各种 = các loại"
      }
     }
    ]
   },
   {
    "id": "n87-6",
    "d": "cau",
    "lines": [
     "|这 次 旅行， 我们 走 了 五 个 城市， 感 受到 了 各地 不同 的 生活。 有的 地方 早上 六 点 街 上 就 很 热闹， 有的 地方 八 点 还 没有 人。 但是 有 一 点 是 共同 的： 无论 到 哪儿， 人 们 都 很 热情， 保证 让 你 吃 饱 才 放 你 走。|zhè cì lǚxíng, wǒmen zǒule wǔ ge chéngshì, gǎn shòudàole gèdì bùtóng de shēnghuó. yǒude dìfang zǎoshang liù diǎn jiē shang jiù hěn rènao, yǒude dìfang bā diǎn hái méiyǒu rén. dànshì yǒu yì diǎn shì gòngtóng de: wúlùn dào nǎr, rénmen dōu hěn rèqíng, bǎozhèng ràng nǐ chī bǎo cái fàng nǐ zǒu.|Chuyến đi này chúng tôi qua năm thành phố, cảm nhận được cuộc sống khác nhau ở các nơi. Có nơi sáu giờ sáng đường phố đã náo nhiệt, có nơi tám giờ vẫn chưa có ai. Nhưng có một điểm chung: đi đến đâu người ta cũng nhiệt tình, đảm bảo cho bạn ăn no mới để bạn đi."
    ],
    "qs": [
     {
      "id": "n87-6-c1",
      "q": "各个 城市 有 什么 共同 点？|gègè chéngshì yǒu shénme gòngtóng diǎn?|Các thành phố có điểm chung gì?",
      "o": [
       "人 们 很 热情|rénmen hěn rèqíng",
       "早上 很 热闹|zǎoshang hěn rènao",
       "东西 很 便宜|dōngxi hěn piányi",
       "天气 很 好|tiānqì hěn hǎo"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 有一点是共同的 và 人们都很热情.",
       "n": [
        "Có nơi tám giờ vẫn chưa có ai.",
        "Đoạn không nhắc đến giá.",
        "Đoạn không nhắc đến thời tiết."
       ],
       "g": "感 = cảm giác… · 各地 = khắp nơi, các nơi · 共同 = chung, cùng · 保证 = bảo đảm, cam kết"
      }
     }
    ]
   }
  ]
 },
 "88": {
  "texts": [
   {
    "id": "n88-1",
    "d": "hoi",
    "lines": [
     "A|明天 的 会议 你 能 参加 吗？|míngtiān de huìyì nǐ néng cānjiā ma?|Cuộc họp ngày mai cậu tham gia được không?",
     "B|恐怕 不行， 我 要 去 机场 接 客人。|kǒngpà bùxíng, wǒ yào qù jīchǎng jiē kèrén.|Sợ là không được, mình phải ra sân bay đón khách."
    ],
    "qs": [
     {
      "id": "n88-1-c1",
      "q": "说话 人 明天 要 做 什么？|shuōhuà rén míngtiān yào zuò shénme?|Ngày mai người ấy làm gì?",
      "o": [
       "接 客人|jiē kèrén",
       "开会|kāihuì",
       "坐 飞机|zuò fēijī",
       "去 旅行|qù lǚxíng"
      ],
      "e": 1,
      "x": {
       "y": "Người ấy nói 我要去机场接客人.",
       "n": [
        "Người ấy nói không tham gia được.",
        "Người ấy ra sân bay để đón khách.",
        "Người ấy ra sân bay để đón khách."
       ],
       "g": "恐怕 = e rằng"
      }
     }
    ]
   },
   {
    "id": "n88-2",
    "d": "hoi",
    "lines": [
     "A|这 份 材料 的 内容 怎么 写？|zhè fèn cáiliào de nèiróng zěnme xiě?|Nội dung tài liệu này viết thế nào?",
     "B|按 时间 写， 另外， 每 一 项 都 要 写 清楚 数字。|àn shíjiān xiě, lìngwài, měi yí xiàng dōu yào xiě qīngchu shùzì.|Viết theo thời gian, ngoài ra mỗi mục đều phải ghi rõ con số."
    ],
    "qs": [
     {
      "id": "n88-2-c1",
      "q": "每 一 项 要 写 清楚 什么？|měi yí xiàng yào xiě qīngchu shénme?|Mỗi mục phải ghi rõ gì?",
      "o": [
       "数字|shùzì",
       "名字|míngzi",
       "地址|dìzhǐ",
       "价格|jiàgé"
      ],
      "e": 1,
      "x": {
       "y": "Người kia nói 每一项都要写清楚数字.",
       "n": [
        "Người kia nói con số.",
        "Người kia nói con số.",
        "Người kia nói con số."
       ],
       "g": "内容 = nội dung · 按 = ấn · 另外 = ngoài ra · 项 = mục, khoản"
      }
     }
    ]
   },
   {
    "id": "n88-3",
    "d": "hoi",
    "lines": [
     "A|真 可惜， 昨天 的 演出 你 没 去。|zhēn kěxī, zuótiān de yǎnchū nǐ méi qù.|Tiếc thật, buổi diễn hôm qua cậu không đi.",
     "B|我 也 想 去， 可是 孩子 突然 发烧 了。|wǒ yě xiǎng qù, kěshì háizi tūrán fāshāo le.|Mình cũng muốn đi, nhưng con đột nhiên bị sốt.",
     "A|现在 好 一点儿 了 吗？|xiànzài hǎo yìdiǎnr le ma?|Bây giờ đỡ chưa?",
     "B|好 了， 今天 早上 已经 去 上学 了。|hǎo le, jīntiān zǎoshang yǐjīng qù shàngxué le.|Khỏi rồi, sáng nay đã đi học rồi."
    ],
    "qs": [
     {
      "id": "n88-3-c1",
      "q": "说话 人 昨天 为什么 没 去？|shuōhuà rén zuótiān wèishénme méi qù?|Vì sao hôm qua người ấy không đi?",
      "o": [
       "孩子 病 了|háizi bìng le",
       "没有 票|méiyǒu piào",
       "要 加班|yào jiābān",
       "不 感兴趣|bù gǎnxìngqù"
      ],
      "e": 1,
      "x": {
       "y": "Người ấy nói 孩子突然发烧了.",
       "n": [
        "Không ai nhắc đến vé.",
        "Không ai nhắc đến tăng ca.",
        "Người ấy nói 我也想去."
       ],
       "g": "可惜 = đáng tiếc"
      }
     }
    ]
   },
   {
    "id": "n88-4",
    "d": "hoi",
    "lines": [
     "A|这个 蛋糕 是 你 自己 做 的？|zhège dàngāo shì nǐ zìjǐ zuò de?|Cái bánh này cậu tự làm à?",
     "B|对， 按照 网上 的 方法 做 的。|duì, ànzhào wǎngshang de fāngfǎ zuò de.|Đúng, làm theo cách trên mạng.",
     "A|比 商店 买 的 还 好吃！|bǐ shāngdiàn mǎi de hái hǎochī!|Ngon hơn cả mua ngoài tiệm!",
     "B|千万 别 客气， 多 吃 一点儿。|qiānwàn bié kèqi, duō chī yìdiǎnr.|Đừng khách sáo nhé, ăn nhiều vào."
    ],
    "qs": [
     {
      "id": "n88-4-c1",
      "q": "说话 人 怎么 学 会 做 蛋糕 的？|shuōhuà rén zěnme xué huì zuò dàngāo de?|Người ấy học làm bánh thế nào?",
      "o": [
       "看 网上 的 方法|kàn wǎngshang de fāngfǎ",
       "跟 妈妈 学|gēn māma xué",
       "上课 学|shàngkè xué",
       "在 商店 学|zài shāngdiàn xué"
      ],
      "e": 1,
      "x": {
       "y": "Người ấy nói 按照网上的方法做的.",
       "n": [
        "Người ấy nói làm theo cách trên mạng.",
        "Người ấy nói làm theo cách trên mạng.",
        "Tiệm chỉ được nhắc để so sánh."
       ],
       "g": "按照 = theo, căn cứ theo · 千万 = nhất định, tuyệt đối"
      }
     }
    ]
   },
   {
    "id": "n88-5",
    "d": "cau",
    "lines": [
     "|参加 活动 的 朋友 请 注意： 报名 前， 请 先 看 清楚 各 项 要求。 年龄 在 十 八 岁 以上， 身体 健康， 会 说 汉语。 此外， 还 要 准备 一 张 照片。 报名 表 请 在 本 月 十 五 日 之前 发 到 我们 的 邮箱。|cānjiā huódòng de péngyou qǐng zhùyì: bàomíng qián, qǐng xiān kàn qīngchu gè xiàng yāoqiú. niánlíng zài shíbā suì yǐshàng, shēntǐ jiànkāng, huì shuō Hànyǔ. cǐwài, hái yào zhǔnbèi yì zhāng zhàopiàn. bàomíng biǎo qǐng zài běn yuè shíwǔ rì zhīqián fā dào wǒmen de yóuxiāng.|Các bạn tham gia hoạt động chú ý: trước khi đăng ký hãy đọc rõ các yêu cầu. Từ mười tám tuổi trở lên, khỏe mạnh, biết nói tiếng Trung. Ngoài ra còn phải chuẩn bị một tấm ảnh. Phiếu đăng ký vui lòng gửi đến hộp thư của chúng tôi trước ngày mười lăm tháng này."
    ],
    "qs": [
     {
      "id": "n88-5-c1",
      "q": "参加 活动 的 人 必须 怎么样？|cānjiā huódòng de rén bìxū zěnmeyàng?|Người tham gia phải thế nào?",
      "o": [
       "会 说 汉语|huì shuō Hànyǔ",
       "不 到 十 八 岁|bú dào shíbā suì",
       "是 大学生|shì dàxuéshēng",
       "自己 来 报名|zìjǐ lái bàomíng"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói yêu cầu 会说汉语.",
       "n": [
        "Đoạn yêu cầu từ 18 tuổi trở lên.",
        "Đoạn không nói vậy.",
        "Đoạn nói gửi phiếu qua hộp thư."
       ],
       "g": "项 = mục, khoản · 此外 = ngoài ra, hơn nữa"
      }
     }
    ]
   },
   {
    "id": "n88-6",
    "d": "cau",
    "lines": [
     "|说话 也 有 方法。 同样 一 件 事， 换 一 种 说法， 别人 的 感觉 就 不 一样。 比如 朋友 来 晚 了， 不要 问 他 怎么 又 迟到 了， 可以 说 也许 路上 堵车 了， 下次 早 一点儿 出门 就 好。 前 者 让 人 难受， 后 者 让 人 愿意 改变 自己。|shuōhuà yě yǒu fāngfǎ. tóngyàng yí jiàn shì, huàn yì zhǒng shuōfǎ, biéren de gǎnjué jiù bù yíyàng. bǐrú péngyou lái wǎn le, búyào wèn tā zěnme yòu chídào le, kěyǐ shuō yěxǔ lùshang dǔchē le, xiàcì zǎo yìdiǎnr chūmén jiù hǎo. qián zhě ràng rén nánshòu, hòu zhě ràng rén yuànyì gǎibiàn zìjǐ.|Nói chuyện cũng có cách. Cùng một việc, đổi cách nói thì cảm giác của người khác cũng khác. Ví dụ bạn đến muộn, đừng hỏi sao lại muộn nữa, có thể nói chắc trên đường tắc xe, lần sau ra khỏi nhà sớm chút là được. Câu trước khiến người ta khó chịu, câu sau khiến người ta muốn thay đổi."
    ],
    "qs": [
     {
      "id": "n88-6-c1",
      "q": "这 段 话 主要 说 什么？|zhè duàn huà zhǔyào shuō shénme?|Đoạn này chủ yếu nói gì?",
      "o": [
       "怎么 说话 更 好|zěnme shuōhuà gèng hǎo",
       "为什么 会 堵车|wèishénme huì dǔchē",
       "怎么 准时 上班|zěnme zhǔnshí shàngbān",
       "怎么 学 外语|zěnme xué wàiyǔ"
      ],
      "e": 0,
      "x": {
       "y": "Câu đầu nói 说话也有方法.",
       "n": [
        "Tắc xe chỉ là một ví dụ.",
        "Đi muộn chỉ là một ví dụ.",
        "Đoạn không nhắc đến ngoại ngữ."
       ],
       "g": "也许 = có lẽ · 者 = người, kẻ"
      }
     }
    ]
   }
  ]
 },
 "89": {
  "texts": [
   {
    "id": "n89-1",
    "d": "hoi",
    "lines": [
     "A|你 在 看 什么？ 叫 你好 几 声 都 没 听见。|nǐ zài kàn shénme? jiào nǐhǎo jǐ shēng dōu méi tīngjiàn.|Cậu đang đọc gì thế? Gọi mấy tiếng cũng không nghe.",
     "B|一 本 小说， 作者 是 一 位 八 十 岁 的 老人。|yì běn xiǎoshuō, zuòzhě shì yí wèi bāshí suì de lǎorén.|Một cuốn tiểu thuyết, tác giả là một cụ tám mươi tuổi."
    ],
    "qs": [
     {
      "id": "n89-1-c1",
      "q": "说话 人 在 看 什么？|shuōhuà rén zài kàn shénme?|Người ấy đang đọc gì?",
      "o": [
       "小说|xiǎoshuō",
       "杂志|zázhì",
       "广告|guǎnggào",
       "报纸|bàozhǐ"
      ],
      "e": 1,
      "x": {
       "y": "Người ấy nói 一本小说.",
       "n": [
        "Người ấy nói tiểu thuyết.",
        "Người ấy nói tiểu thuyết.",
        "Người ấy nói tiểu thuyết."
       ],
       "g": "小说 = tiểu thuyết · 作者 = tác giả"
      }
     }
    ]
   },
   {
    "id": "n89-2",
    "d": "hoi",
    "lines": [
     "A|你 听到 那个 消息 了 吗？ 李 记者 要 结婚 了。|nǐ tīngdào nàge xiāoxi le ma? Lǐ jìzhě yào jiéhūn le.|Cậu nghe tin đó chưa? Phóng viên Lý sắp kết hôn.",
     "B|难道 是 真的？ 我 以为 是 笑话 呢。|nándào shì zhēnde? wǒ yǐwéi shì xiàohua ne.|Chẳng lẽ là thật? Mình tưởng nói đùa."
    ],
    "qs": [
     {
      "id": "n89-2-c1",
      "q": "是 什么 消息？|shì shénme xiāoxi?|Là tin gì?",
      "o": [
       "有 人 要 结婚|yǒu rén yào jiéhūn",
       "有 人 要 出国|yǒu rén yào chūguó",
       "有 人 换 工作|yǒu rén huàn gōngzuò",
       "有 人 得 奖|yǒu rén dé jiǎng"
      ],
      "e": 0,
      "x": {
       "y": "Người kia nói 李记者要结婚了.",
       "n": [
        "Người kia nói sắp kết hôn.",
        "Người kia nói sắp kết hôn.",
        "Người kia nói sắp kết hôn."
       ],
       "g": "消息 = tin tức, tin nhắn · 记者 = phóng viên · 难道 = chẳng lẽ"
      }
     }
    ]
   },
   {
    "id": "n89-3",
    "d": "hoi",
    "lines": [
     "A|这 部 电视剧 你 看到 哪儿 了？|zhè bù diànshìjù nǐ kàndào nǎr le?|Bộ phim truyền hình này cậu xem đến đâu rồi?",
     "B|快 看 完 了， 没 想 到 那个 警察 竟然 是 坏 人。|kuài kàn wán le, méi xiǎng dào nàge jǐngchá jìngrán shì huài rén.|Sắp xem xong rồi, không ngờ ông cảnh sát đó lại là người xấu.",
     "A|别 说！ 我 还 没 看 完 呢。|bié shuō! wǒ hái méi kàn wán ne.|Đừng nói! Mình chưa xem hết.",
     "B|对不起， 对不起！|duìbuqǐ, duìbuqǐ!|Xin lỗi, xin lỗi cậu!"
    ],
    "qs": [
     {
      "id": "n89-3-c1",
      "q": "说话 人 为什么 道歉？|shuōhuà rén wèishénme dàoqiàn?|Vì sao người ấy xin lỗi?",
      "o": [
       "说 出 了 故事 的 结果|shuō chūle gùshi de jiéguǒ",
       "弄 坏 了 电视|nòng huàile diànshì",
       "来 晚 了|lái wǎn le",
       "忘 了 看 电视剧|wàngle kàn diànshìjù"
      ],
      "e": 1,
      "x": {
       "y": "Người ấy kể trước kết cục, người kia nói 别说！我还没看完呢.",
       "n": [
        "Không ai nói ti vi hỏng.",
        "Không ai nhắc đến đi muộn.",
        "Người ấy đã xem đến cuối."
       ],
       "g": "部 = bộ, phần · 电视剧 = phim truyền hình · 竟然 = không ngờ"
      }
     }
    ]
   },
   {
    "id": "n89-4",
    "d": "hoi",
    "lines": [
     "A|这 幅 画 是 谁 画 的？|zhè fú huà shì shéi huà de?|Bức tranh này ai vẽ?",
     "B|我 女儿， 她 给 这 篇 文章 画 的。|wǒ nǚ'ér, tā gěi zhè piān wénzhāng huà de.|Con gái tôi, vẽ cho bài văn này.",
     "A|画 得 真 好， 像 有 光 一样。|huà de zhēn hǎo, xiàng yǒu guāng yíyàng.|Vẽ đẹp thật, như có ánh sáng vậy.",
     "B|她 从小 就 喜欢 拍照 和 画 画。|tā cóngxiǎo jiù xǐhuan pāizhào hé huà huà.|Từ nhỏ con bé đã thích chụp ảnh và vẽ."
    ],
    "qs": [
     {
      "id": "n89-4-c1",
      "q": "画 是 谁 画 的？|huà shì shéi huà de?|Bức tranh ai vẽ?",
      "o": [
       "女儿|nǚ'ér",
       "作家|zuòjiā",
       "记者|jìzhě",
       "学生|xuésheng"
      ],
      "e": 1,
      "x": {
       "y": "Người kia nói 我女儿，她给这篇文章画的.",
       "n": [
        "Người kia nói con gái mình.",
        "Người kia nói con gái mình.",
        "Người kia nói con gái mình."
       ],
       "g": "幅 = bức · 篇 = bài, thiên · 文章 = bài viết · 光 = ánh sáng"
      }
     }
    ]
   },
   {
    "id": "n89-5",
    "d": "cau",
    "lines": [
     "|读书 的 时候， 不必 每 个 字 都 看 懂。 遇到 不 认识 的 词， 先 别 急 着 查 词典， 往 下 看， 读 完 一 段 也许 就 明白 了。 只 看 广告 和 短 消息， 就 读 不 了 长 文章。 每天 读 一 篇， 三 个 月 以后， 你 会 发现 自己 读 得 又 快 又 准。|dúshū de shíhou, búbì měi ge zì dōu kàn dǒng. yùdào bú rènshi de cí, xiān bié jízhe chá cídiǎn, wǎng xià kàn, dú wán yí duàn yěxǔ jiù míngbai le. zhǐ kàn guǎnggào hé duǎn xiāoxi, jiù dú buliǎo cháng wénzhāng. měitiān dú yì piān, sān ge yuè yǐhòu, nǐ huì fāxiàn zìjǐ dú de yòu kuài yòu zhǔn.|Khi đọc sách, không cần hiểu từng chữ. Gặp từ lạ khoan vội tra từ điển, cứ đọc tiếp, đọc hết một đoạn có khi hiểu ngay. Chỉ đọc quảng cáo và tin ngắn thì không đọc nổi bài dài. Mỗi ngày đọc một bài, ba tháng sau bạn sẽ thấy mình đọc vừa nhanh vừa chuẩn."
    ],
    "qs": [
     {
      "id": "n89-5-c1",
      "q": "遇到 不 认识 的 词， 应该 先 怎么 做？|yùdào bú rènshi de cí, yīnggāi xiān zěnme zuò?|Gặp từ lạ, nên làm gì trước?",
      "o": [
       "继续 往 下 看|jìxù wǎng xià kàn",
       "马上 查 词典|mǎshàng chá cídiǎn",
       "问 老师|wèn lǎoshī",
       "换 一 篇 文章|huàn yì piān wénzhāng"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 先别急着查词典，往下看.",
       "n": [
        "Đoạn nói 先别急着查词典.",
        "Đoạn không nhắc đến thầy cô.",
        "Đoạn khuyên đọc tiếp."
       ],
       "g": "广告 = quảng cáo · 消息 = tin tức, tin nhắn · 文章 = bài viết · 篇 = bài, thiên"
      }
     }
    ]
   },
   {
    "id": "n89-6",
    "d": "cau",
    "lines": [
     "|这 位 作家 年轻 的 时候 给 一 家 杂志 写 过 很 多 作品， 可是 没有 一 篇 被 接受。 朋友 让 他 做 别的 工作， 他 没有 放弃。 四 十 岁 那 年， 他 的 第 一 本 小说 忽然 流行 起来， 后来 还 变成 了 电影。 记者 问 他 为什么 能 成功， 他 说 自己 只是 比 别人 多 写 了 十 年。|zhè wèi zuòjiā niánqīng de shíhou gěi yì jiā zázhì xiěguo hěn duō zuòpǐn, kěshì méiyǒu yì piān bèi jiēshòu. péngyou ràng tā zuò biéde gōngzuò, tā méiyǒu fàngqì. sìshí suì nà nián, tā de dì yī běn xiǎoshuō hūrán liúxíng qǐlai, hòulái hái biànchéngle diànyǐng. jìzhě wèn tā wèishénme néng chénggōng, tā shuō zìjǐ zhǐshì bǐ biéren duō xiěle shí nián.|Nhà văn này hồi trẻ viết nhiều tác phẩm cho một tạp chí nhưng không bài nào được nhận. Bạn bè bảo ông làm nghề khác, ông không bỏ cuộc. Năm bốn mươi tuổi, tiểu thuyết đầu tay của ông bỗng nổi tiếng, sau còn được dựng thành phim. Phóng viên hỏi vì sao thành công, ông nói mình chỉ viết nhiều hơn người khác mười năm."
    ],
    "qs": [
     {
      "id": "n89-6-c1",
      "q": "关于 这 位 作家， 可以 知道 什么？|guānyú zhè wèi zuòjiā, kěyǐ zhīdào shénme?|Có thể biết gì về nhà văn này?",
      "o": [
       "没有 放弃 写 小说|méiyǒu fàngqì xiě xiǎoshuō",
       "年轻 时 就 很 有名|niánqīng shí jiù hěn yǒumíng",
       "是 电影 演员|shì diànyǐng yǎnyuán",
       "当 过 记者|dāngguo jìzhě"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 他没有放弃.",
       "n": [
        "Bốn mươi tuổi tiểu thuyết mới nổi tiếng.",
        "Tiểu thuyết được quay thành phim, ông không phải diễn viên.",
        "Phóng viên là người hỏi ông."
       ],
       "g": "作家 = nhà văn · 杂志 = tạp chí · 作品 = tác phẩm · 篇 = bài, thiên"
      }
     }
    ]
   }
  ]
 },
 "90": {
  "texts": [
   {
    "id": "n90-1",
    "d": "hoi",
    "lines": [
     "A|你 去 超市 的 时候， 顺便 帮 我 买 一 盒 牛奶。|nǐ qù chāoshì de shíhou, shùnbiàn bāng wǒ mǎi yì hé niúnǎi.|Lúc đi siêu thị, tiện thể mua giúp mình hộp sữa.",
     "B|好， 要 大 盒 的 还是 小 盒 的？|hǎo, yào dà hé de háishi xiǎo hé de?|Ừ, hộp to hay hộp nhỏ?"
    ],
    "qs": [
     {
      "id": "n90-1-c1",
      "q": "说话 人 请 对方 做 什么？|shuōhuà rén qǐng duìfāng zuò shénme?|Người ấy nhờ người kia làm gì?",
      "o": [
       "买 牛奶|mǎi niúnǎi",
       "交 电 费|jiāo diàn fèi",
       "拿 快递|ná kuàidì",
       "理发|lǐfà"
      ],
      "e": 0,
      "x": {
       "y": "Người ấy nói 顺便帮我买一盒牛奶.",
       "n": [
        "Không ai nhắc đến tiền điện.",
        "Không ai nhắc đến hàng chuyển phát.",
        "Không ai nhắc đến cắt tóc."
       ],
       "g": "顺便 = tiện thể"
      }
     }
    ]
   },
   {
    "id": "n90-2",
    "d": "hoi",
    "lines": [
     "A|师傅， 我 想 理发， 要 等 多 长 时间？|shīfu, wǒ xiǎng lǐfà, yào děng duō cháng shíjiān?|Bác thợ ơi, tôi muốn cắt tóc, phải đợi bao lâu?",
     "B|前面 还有 两 个 人， 大概 四 十 分钟。|qiánmiàn háiyǒu liǎng ge rén, dàgài sìshí fēnzhōng.|Còn hai người phía trước, khoảng bốn mươi phút."
    ],
    "qs": [
     {
      "id": "n90-2-c1",
      "q": "前面 还有 几 个 人？|qiánmiàn háiyǒu jǐ ge rén?|Phía trước còn mấy người?",
      "o": [
       "两 个|liǎng ge",
       "四 个|sì ge",
       "一 个|yí ge",
       "没有 人|méiyǒu rén"
      ],
      "e": 1,
      "x": {
       "y": "Bác thợ nói 前面还有两个人.",
       "n": [
        "Bốn mươi là số phút.",
        "Bác thợ nói hai người.",
        "Bác thợ nói hai người."
       ],
       "g": "理发 = cắt tóc"
      }
     }
    ]
   },
   {
    "id": "n90-3",
    "d": "hoi",
    "lines": [
     "A|怎么 开 得 这么 慢？ 还 没 到 呢。|zěnme kāi de zhème màn? hái méi dào ne.|Sao đi chậm thế? Vẫn chưa tới mà.",
     "B|快 没 油 了， 得 赶紧 去 加油站。|kuài méi yóu le, děi gǎnjǐn qù jiāyóuzhàn.|Sắp hết xăng rồi, phải mau đến trạm xăng.",
     "A|最近 的 加油站 离 这儿 多 远？|zuìjìn de jiāyóuzhàn lí zhèr duō yuǎn?|Trạm xăng gần nhất cách đây bao xa?",
     "B|两 公里 左右， 慢 慢 开 应该 能 到。|liǎng gōnglǐ zuǒyòu, mànmàn kāi yīnggāi néng dào.|Khoảng hai cây số, đi chậm chắc tới được."
    ],
    "qs": [
     {
      "id": "n90-3-c1",
      "q": "他们 要 去 哪儿？|tāmen yào qù nǎr?|Họ phải đi đâu?",
      "o": [
       "加油站|jiāyóuzhàn",
       "停车场|tíngchēchǎng",
       "机场|jīchǎng",
       "医院|yīyuàn"
      ],
      "e": 1,
      "x": {
       "y": "Người kia nói 得赶紧去加油站.",
       "n": [
        "Họ cần đổ xăng.",
        "Họ cần đổ xăng.",
        "Họ cần đổ xăng."
       ],
       "g": "赶紧 = mau lên, nhanh lên"
      }
     }
    ]
   },
   {
    "id": "n90-4",
    "d": "hoi",
    "lines": [
     "A|小文， 你 怎么 没 交 电 费？ 灯 都 不 亮 了。|Xiǎo Wén, nǐ zěnme méi jiāo diàn fèi? dēng dōu bú liàng le.|Tiểu Văn, sao cậu chưa đóng tiền điện? Đèn không sáng nữa rồi.",
     "B|我 不 是 故意 的， 工作 太 忙， 忘 了。|wǒ bú shì gùyì de, gōngzuò tài máng, wàng le.|Mình không cố ý, công việc bận quá nên quên.",
     "A|赶快 用 手机 交 吧， 晚上 无法 做饭 了。|gǎnkuài yòng shǒujī jiāo ba, wǎnshang wúfǎ zuòfàn le.|Mau đóng bằng điện thoại đi, không thì tối không nấu cơm được.",
     "B|好， 我 现在 就 交。|hǎo, wǒ xiànzài jiù jiāo.|Ừ, mình đóng ngay đây."
    ],
    "qs": [
     {
      "id": "n90-4-c1",
      "q": "灯 为什么 不 亮 了？|dēng wèishénme bú liàng le?|Vì sao đèn không sáng?",
      "o": [
       "没 交 电 费|méi jiāo diàn fèi",
       "灯 坏 了|dēng huài le",
       "小区 停 电|xiǎoqū tíng diàn",
       "忘 了 开|wàngle kāi"
      ],
      "e": 0,
      "x": {
       "y": "Người kia hỏi 你怎么没交电费？灯都不亮了.",
       "n": [
        "Vấn đề là chưa đóng tiền điện.",
        "Vấn đề là nhà chưa đóng tiền điện.",
        "Vấn đề là chưa đóng tiền điện."
       ],
       "g": "交 = giao · 故意 = cố tình · 赶快 = nhanh lên, mau chóng · 无法 = không thể"
      }
     }
    ]
   },
   {
    "id": "n90-5",
    "d": "cau",
    "lines": [
     "|各位 乘客， 由于 前方 道路 正在 修理， 今天 公交车 不 停 北京 公园 站。 需要 在 这 一 站 下车 的 乘客， 请 在 下 一 站 下车， 距离 公园 大约 三 百 米。 给 您 带 来 的 不便， 请 您 原谅。|gèwèi chéngkè, yóuyú qiánfāng dàolù zhèngzài xiūlǐ, jīntiān gōngjiāochē bù tíng Běijīng gōngyuán zhàn. xūyào zài zhè yí zhàn xiàchē de chéngkè, qǐng zài xià yí zhàn xiàchē, jùlí gōngyuán dàyuē sān bǎi mǐ. gěi nín dài lái de búbiàn, qǐng nín yuánliàng.|Kính thưa hành khách, do đường phía trước đang sửa, hôm nay xe buýt không dừng ở trạm công viên Bắc Kinh. Hành khách cần xuống trạm này vui lòng xuống ở trạm sau, cách công viên khoảng ba trăm mét. Mong quý khách thông cảm vì sự bất tiện."
    ],
    "qs": [
     {
      "id": "n90-5-c1",
      "q": "去 公园 的 乘客 应该 怎么办？|qù gōngyuán de chéngkè yīnggāi zěnmebàn?|Hành khách đến công viên nên làm gì?",
      "o": [
       "在 下 一 站 下车|zài xià yí zhàn xiàchē",
       "换乘 地铁|huànchéng dìtiě",
       "在 车上 等|zài chēshang děng",
       "坐 出租车|zuò chūzūchē"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 请在下一站下车.",
       "n": [
        "Đoạn không nhắc đến tàu điện ngầm.",
        "Đoạn nói xuống ở trạm sau.",
        "Đoạn không nhắc đến taxi."
       ],
       "g": "距离 = khoảng cách"
      }
     }
    ]
   },
   {
    "id": "n90-6",
    "d": "cau",
    "lines": [
     "|有 人 觉得 日常 生活 没意思： 起床、 上班、 吃饭、 睡觉， 每天 的 顺序 都 一样。 其实， 只要 稍微 改变 一下， 生活 就 会 不同。 比如 换 一 条 路 回家， 顺便 去 没 去 过 的 小 店 看 看， 或者 关 掉 手机， 重新 拿 起 一 本 旧 书。 快乐 往往 就 在 这些 小 事 里。|yǒu rén juéde rìcháng shēnghuó méiyìsi: qǐchuáng, shàngbān, chīfàn, shuìjiào, měitiān de shùnxù dōu yíyàng. qíshí, zhǐyào shāowēi gǎibiàn yíxià, shēnghuó jiù huì bùtóng. bǐrú huàn yì tiáo lù huíjiā, shùnbiàn qù méi qùguo de xiǎo diàn kàn kan, huòzhě guān diào shǒujī, chóngxīn ná qǐ yì běn jiù shū. kuàilè wǎngwǎng jiù zài zhèxiē xiǎo shì li.|Có người thấy cuộc sống hằng ngày vô vị: ngủ dậy, đi làm, ăn cơm, đi ngủ, ngày nào thứ tự cũng y hệt. Thực ra chỉ cần thay đổi một chút, cuộc sống sẽ khác. Chẳng hạn đổi đường về nhà, tiện thể ghé tiệm nhỏ chưa từng vào; hoặc tắt điện thoại, cầm lại một cuốn sách cũ. Niềm vui thường nằm trong những việc nhỏ này."
    ],
    "qs": [
     {
      "id": "n90-6-c1",
      "q": "说话 人 建议 做 什么？|shuōhuà rén jiànyì zuò shénme?|Người nói khuyên làm gì?",
      "o": [
       "稍微 改变 一下 生活|shāowēi gǎibiàn yíxià shēnghuó",
       "换 一 个 工作|huàn yí ge gōngzuò",
       "每天 早 起|měitiān zǎo qǐ",
       "多 用 手机|duō yòng shǒujī"
      ],
      "e": 0,
      "x": {
       "y": "Đoạn nói 只要稍微改变一下，生活就会不同.",
       "n": [
        "Đoạn khuyên đổi những việc nhỏ.",
        "Đoạn không nhắc đến dậy sớm.",
        "Đoạn khuyên tắt điện thoại."
       ],
       "g": "日常 = hằng ngày · 顺序 = thứ tự · 顺便 = tiện thể · 重新 = lại"
      }
     }
    ]
   }
  ]
 }
};
