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
 }
};
