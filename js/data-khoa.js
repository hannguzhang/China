/* Bài khóa của 22 bài (js/khoa.js). Tự soạn cho web này: mỗi bài ba đến năm bài khóa (hội thoại và đoạn văn) có bối cảnh,
   nhân vật xuyên suốt (小文 Tiểu Văn, 大明 Đại Minh, 王老师 cô Vương), chỉ dùng từ đã học đến bài đó cộng một vài từ bổ sung có kiểm soát
   (tên riêng trong js/data-mo-rong.js, hiện gạch chấm, không vào SRS); mọi từ mới đều có trong bài khóa (kiểm tra: python3 tools/kiem-tra-bai-khoa.py).
   Không lấy từ giáo trình nào. lines: vai|chữ|pinyin|nghĩa (vai trống là đoạn văn).
   Mỗi bài khóa có id riêng (b01-k1) và bộ câu hỏi riêng qs, chỉ hỏi về chính bài khóa đó:
   id (b01-k1-c1), q câu hỏi, o lựa chọn (đúng đứng đầu, khi hiện thì xáo), e dòng chứa bằng chứng trong bài khóa này,
   x giải thích {y: vì sao đúng, n: vì sao hai lựa chọn kia sai, g: từ vựng, ngữ pháp}. */
window.KHOA = {
 "1": {
  "texts": [
   {
    "id": "b01-k1",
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
    ],
    "qs": [
     {
      "id": "b01-k1-c1",
      "q": "||Khi gặp Đại Minh, Tiểu Văn hỏi câu nào đầu tiên?",
      "o": [
       "请问， 你 是 大明 吗？|qǐngwèn, nǐ shì Dàmíng ma?",
       "请问， 你 是 小文 吗？|qǐngwèn, nǐ shì Xiǎo Wén ma?",
       "你 好 吗？|nǐ hǎo ma?"
      ],
      "e": 0,
      "x": {
       "y": "Dòng 1 Tiểu Văn nói 你好！请问，你是大明吗？ để hỏi xem người trước mặt có phải Đại Minh không.",
       "n": [
        "你是小文吗？ là câu Đại Minh hỏi lại (dòng 2).",
        "你好吗？ là câu Đại Minh hỏi sau đó (dòng 4)."
       ],
       "g": "请问 = xin hỏi, dùng trước câu hỏi cho lịch sự. Câu hỏi có / không: … 吗？"
      }
     },
     {
      "id": "b01-k1-c2",
      "q": "大明 好 吗？|Dàmíng hǎo ma?|Đại Minh có khỏe không?",
      "o": [
       "他 也 很 好|tā yě hěn hǎo",
       "他 不 好|tā bù hǎo",
       "他 很 好， 小文 不 好|tā hěn hǎo, Xiǎo Wén bù hǎo"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6 Đại Minh nói 我也很好: cậu ấy cũng khỏe.",
       "n": [
        "Đại Minh không nói mình không khỏe.",
        "Tiểu Văn cũng khỏe (dòng 5 我很好)."
       ],
       "g": "也 = cũng, đứng trước 很 / động từ: 我也很好. 你呢？ = còn bạn thì sao?"
      }
     },
     {
      "id": "b01-k1-c3",
      "q": "||Cuối bài, Đại Minh mời Tiểu Văn làm gì?",
      "o": [
       "请坐|qǐngzuò",
       "请进|qǐngjìn",
       "再见|zàijiàn"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6 Đại Minh nói 请坐！ (mời ngồi), dòng 7 Tiểu Văn đáp 谢谢！",
       "n": [
        "请进 là mời vào nhà, bài này không có câu đó.",
        "再见 là lời tạm biệt, hai bạn mới gặp nhau."
       ],
       "g": "请 + động từ: lời mời lịch sự. 请坐 mời ngồi, 请进 mời vào."
      }
     }
    ]
   },
   {
    "id": "b01-k2",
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
    ],
    "qs": [
     {
      "id": "b01-k2-c1",
      "q": "||Tiểu Văn chào bác bằng câu nào?",
      "o": [
       "您 好|nín hǎo",
       "你们 好|nǐmen hǎo",
       "再见|zàijiàn"
      ],
      "e": 0,
      "x": {
       "y": "Dòng 1 Tiểu Văn nói 您好！ vì đang chào người lớn tuổi.",
       "n": [
        "你们好 dùng để chào nhiều người.",
        "再见 là lời tạm biệt."
       ],
       "g": "您 là cách nói lịch sự của 你, dùng với người lớn tuổi, người cần kính trọng."
      }
     },
     {
      "id": "b01-k2-c2",
      "q": "||Bác mời Tiểu Văn làm gì trước tiên?",
      "o": [
       "请进|qǐngjìn",
       "请坐|qǐngzuò",
       "再见|zàijiàn"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2 bác nói 请进！ (mời vào) trước, đến dòng 4 mới nói 请坐！",
       "n": [
        "请坐 là lời mời đến sau (dòng 4).",
        "Bác không nói 再见."
       ],
       "g": "Thứ tự khi đón khách: 请进 (mời vào) → 请坐 (mời ngồi)."
      }
     },
     {
      "id": "b01-k2-c3",
      "q": "||Bác hỏi 你们好吗？, Tiểu Văn trả lời thế nào?",
      "o": [
       "我们 也 很 好|wǒmen yě hěn hǎo",
       "我 不 好|wǒ bù hǎo",
       "不客气|búkèqi"
      ],
      "e": 6,
      "x": {
       "y": "Dòng 7 Tiểu Văn trả lời 我们也很好 (chúng cháu cũng khỏe).",
       "n": [
        "Tiểu Văn không nói mình không khỏe.",
        "不客气 dùng để đáp lời cảm ơn, không trả lời câu hỏi thăm sức khỏe."
       ],
       "g": "你们 / 我们: thêm 们 để chỉ số nhiều. Hỏi 你们好吗？ thì đáp 我们很好."
      }
     }
    ]
   },
   {
    "id": "b01-k3",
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
    ],
    "qs": [
     {
      "id": "b01-k3-c1",
      "q": "||Cuối cùng, cái đó là của ai?",
      "o": [
       "小文 的|Xiǎo Wén de",
       "他们 的|tāmen de",
       "她们 的|tāmen de"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6 Tiểu Văn nói 对不起，是我的！: hóa ra là của Tiểu Văn.",
       "n": [
        "Dòng 4 nói 不是他们的.",
        "Dòng 4 cũng nói 也不是她们的."
       ],
       "g": "的 chỉ sở hữu: 我的 của tôi, 他们的 của họ. 是谁的？ = của ai?"
      }
     },
     {
      "id": "b01-k3-c2",
      "q": "||Lúc đầu, Tiểu Văn trả lời thế nào?",
      "o": [
       "不 是 我 的|bú shì wǒ de",
       "是 我 的|shì wǒ de",
       "是 他们 的|shì tāmen de"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2 Tiểu Văn nói 不是我的, đến dòng 6 mới nhận ra là của mình.",
       "n": [
        "是我的 là câu Tiểu Văn nói sau (dòng 6).",
        "Dòng 4 nói không phải của họ."
       ],
       "g": "Phủ định câu chữ 是: 不是 + …: 不是我的."
      }
     },
     {
      "id": "b01-k3-c3",
      "q": "||Tiểu Văn nói 对不起, Đại Minh đáp thế nào?",
      "o": [
       "没关系|méiguānxi",
       "不客气|búkèqi",
       "再见|zàijiàn"
      ],
      "e": 6,
      "x": {
       "y": "Dòng 7 Đại Minh nói 没关系 (không sao) để đáp lời xin lỗi.",
       "n": [
        "不客气 là câu đáp lời cảm ơn (dòng 9).",
        "Đại Minh không nói 再见."
       ],
       "g": "对不起 → 没关系 (xin lỗi → không sao). 谢谢 → 不客气 (cảm ơn → không có gì)."
      }
     }
    ]
   },
   {
    "id": "b01-k4",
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
    ],
    "qs": [
     {
      "id": "b01-k4-c1",
      "q": "||Người được hỏi 你没事儿吗？ trả lời thế nào?",
      "o": [
       "我 没事儿|wǒ méishìr",
       "我 很 不 好|wǒ hěn bù hǎo",
       "对不起|duìbuqǐ"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4 trả lời 我没事儿 (mình không sao).",
       "n": [
        "Bài không nói ai bị đau hay không khỏe.",
        "对不起 là câu xin lỗi ở dòng 1."
       ],
       "g": "没事儿 = không sao, không có chuyện gì. 你没事儿吗？ = bạn không sao chứ?"
      }
     },
     {
      "id": "b01-k4-c2",
      "q": "||没什么 ở dòng 6 dùng để đáp lại câu nào?",
      "o": [
       "谢谢 你|xièxie nǐ",
       "对不起|duìbuqǐ",
       "你 呢？|nǐ ne?"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 5 nói 谢谢你！, dòng 6 đáp 没什么 (có gì đâu).",
       "n": [
        "对不起 ở dòng 1 đã được đáp bằng 没关系.",
        "你呢？ ở dòng 4 được trả lời bằng 我也没事儿."
       ],
       "g": "没什么 giống 不客气: đáp lời cảm ơn."
      }
     },
     {
      "id": "b01-k4-c3",
      "q": "||Ở dòng 6, người kia hỏi gì?",
      "o": [
       "你 是 小文 吗？|nǐ shì Xiǎo Wén ma?",
       "你 是 大明 吗？|nǐ shì Dàmíng ma?",
       "你 好 吗？|nǐ hǎo ma?"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6 hỏi 请问，你是小文吗？, dòng 7 đáp 是，我是小文.",
       "n": [
        "Bài không có câu hỏi về Đại Minh.",
        "Bài không có câu hỏi thăm sức khỏe 你好吗？"
       ],
       "g": "Trả lời câu 你是…吗？: 是，我是… hoặc 不是."
      }
     },
     {
      "id": "b01-k4-c4",
      "q": "||Cuộc nói chuyện kết thúc bằng câu nào?",
      "o": [
       "再见|zàijiàn",
       "没关系|méiguānxi",
       "谢谢 你|xièxie nǐ"
      ],
      "e": 7,
      "x": {
       "y": "Dòng 7 và 8 hai người chào nhau 再见！",
       "n": [
        "没关系 ở dòng 2, khi mới bắt đầu.",
        "谢谢你 ở dòng 5."
       ],
       "g": "再见 = tạm biệt, câu chào khi chia tay."
      }
     }
    ]
   }
  ]
 },
 "2": {
  "texts": [
   {
    "id": "b02-k1",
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
    ],
    "qs": [
     {
      "id": "b02-k1-c1",
      "q": "那 个 多少 块？|nà ge duōshao kuài?|Cái kia giá bao nhiêu?",
      "o": [
       "四十 块|sìshí kuài",
       "一百零八 块|yìbǎilíngbā kuài",
       "三十 块|sānshí kuài"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4 người bán nói 那个四十块.",
       "n": [
        "一百零八块 là giá của cái này (dòng 2).",
        "三十块 là giá người mua hỏi, nhưng không có (dòng 5, 6)."
       ],
       "g": "这个 cái này, 那个 cái kia. Hỏi giá: … 多少块？"
      }
     },
     {
      "id": "b02-k1-c2",
      "q": "||Vì sao người mua nói 很多！?",
      "o": [
       "这 个 一百零八 块|zhè ge yìbǎilíngbā kuài",
       "那 个 四十 块|nà ge sìshí kuài",
       "没有 三十 块 的|méiyǒu sānshí kuài de"
      ],
      "e": 2,
      "x": {
       "y": "Dòng 2 nói cái này 一百零八块, dòng 3 người mua thấy đắt nên nói 很多！",
       "n": [
        "Người mua nói 很多 trước khi biết giá cái kia.",
        "Chuyện không có cái 30 tệ đến sau (dòng 6)."
       ],
       "g": "Số có 零: 一百零八 = 108. 很多 = nhiều."
      }
     },
     {
      "id": "b02-k1-c3",
      "q": "有 没有 三十 块 的？|yǒu méiyǒu sānshí kuài de?|Có cái nào ba mươi tệ không?",
      "o": [
       "没有 了|méiyǒu le",
       "有|yǒu",
       "有 两 个|yǒu liǎng ge"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6 người bán đáp 没有了 (hết rồi).",
       "n": [
        "Người bán nói là hết rồi.",
        "Bài không nói còn hai cái 30 tệ."
       ],
       "g": "有没有…？ = có … không? 没有了 = hết rồi (trước có, bây giờ không còn)."
      }
     },
     {
      "id": "b02-k1-c4",
      "q": "||Cuối cùng hai bên đồng ý thế nào?",
      "o": [
       "两 个 七十 块|liǎng ge qīshí kuài",
       "一 个 四十 块|yí ge sìshí kuài",
       "两 个 一百零八 块|liǎng ge yìbǎilíngbā kuài"
      ],
      "e": 7,
      "x": {
       "y": "Dòng 7 người mua hỏi, dòng 8 người bán đồng ý 好，两个七十块.",
       "n": [
        "Người mua không mua một cái 40 tệ.",
        "Hai cái 108 tệ là sai giá."
       ],
       "g": "两 + lượng từ: 两个 (không nói 二个)."
      }
     }
    ]
   },
   {
    "id": "b02-k2",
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
    ],
    "qs": [
     {
      "id": "b02-k2-c1",
      "q": "||Em bé mấy tuổi?",
      "o": [
       "八 岁|bā suì",
       "十九 岁|shíjiǔ suì",
       "二十一 岁|èrshíyī suì"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2 em bé nói 我八岁了.",
       "n": [
        "十九岁 là tuổi của Tiểu Văn (dòng 3).",
        "二十一岁 là tuổi của Đại Minh (dòng 5)."
       ],
       "g": "Hỏi tuổi trẻ em: 你几岁了？ Trả lời: số + 岁 (+ 了)."
      }
     },
     {
      "id": "b02-k2-c2",
      "q": "你们 有 几 口？|nǐmen yǒu jǐ kǒu?|Nhà em bé có mấy người?",
      "o": [
       "五 口|wǔ kǒu",
       "八 口|bā kǒu",
       "三 口|sān kǒu"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4 em bé nói 我们有五口.",
       "n": [
        "八 là tuổi của em bé.",
        "Bài không nhắc đến số ba."
       ],
       "g": "几 dùng hỏi số nhỏ. 口 là lượng từ đếm người trong nhà."
      }
     },
     {
      "id": "b02-k2-c3",
      "q": "||Câu nào cho thấy em bé cũng tên là Đại Minh?",
      "o": [
       "我 也 是 大明！|wǒ yě shì Dàmíng!",
       "他 是 大明， 二十一 岁。|tā shì Dàmíng, èrshíyī suì.",
       "他 是 谁？|tā shì shéi?"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6 em bé nói 他是大明？我也是大明！",
       "n": [
        "Câu này giới thiệu Đại Minh lớn (dòng 5).",
        "他是谁？ là câu em bé hỏi về Đại Minh lớn (dòng 4)."
       ],
       "g": "也 = cũng: 我也是大明. 是吗？ = thật à?"
      }
     }
    ]
   },
   {
    "id": "b02-k3",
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
    ],
    "qs": [
     {
      "id": "b02-k3-c1",
      "q": "||Tiểu Văn là người thứ mấy trong hàng?",
      "o": [
       "第 九 个|dì jiǔ ge",
       "第 六 个|dì liù ge",
       "第 一 个|dì yī ge"
      ],
      "e": 2,
      "x": {
       "y": "Dòng 3 Tiểu Văn nói 我是第九个.",
       "n": [
        "第六个 là bạn đang nói chuyện với Tiểu Văn (dòng 2).",
        "第一个 là một anh khác (dòng 3, 4)."
       ],
       "g": "Số thứ tự: 第 + số: 第一, 第六, 第九. Hỏi thứ tự: 第几个？"
      }
     },
     {
      "id": "b02-k3-c2",
      "q": "||Ai đến đây lần đầu tiên (第一次)?",
      "o": [
       "第 六 个|dì liù ge",
       "第 一 个|dì yī ge",
       "小文|Xiǎo Wén"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6 người đứng thứ sáu nói 我是第一次.",
       "n": [
        "Người đứng thứ nhất đến lần thứ hai (dòng 4).",
        "Tiểu Văn đến lần thứ ba (dòng 7)."
       ],
       "g": "第一个 người thứ nhất (thứ tự trong hàng), 第一次 lần đầu tiên (số lần)."
      }
     },
     {
      "id": "b02-k3-c3",
      "q": "小文 是 第 几 次？|Xiǎo Wén shì dì jǐ cì?|Tiểu Văn đến lần thứ mấy?",
      "o": [
       "第 三 次|dì sān cì",
       "第 一 次|dì yī cì",
       "第二 次|dì'èr cì"
      ],
      "e": 6,
      "x": {
       "y": "Dòng 7 Tiểu Văn nói 不是，我是第三次了！",
       "n": [
        "第一次 là của bạn đứng thứ sáu (dòng 6).",
        "第二次 là của người đứng đầu hàng (dòng 4)."
       ],
       "g": "次 = lần. 了 cuối câu: đã đến mức đó rồi: 第三次了."
      }
     }
    ]
   },
   {
    "id": "b02-k4",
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
    ],
    "qs": [
     {
      "id": "b02-k4-c1",
      "q": "||Đại Minh có mấy quả táo?",
      "o": [
       "三 个|sān ge",
       "一 个 半|yí ge bàn",
       "两 个|liǎng ge"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2 Đại Minh nói 我有三个.",
       "n": [
        "一个半 là phần Tiểu Văn được chia (dòng 6).",
        "Bài không nói hai quả."
       ],
       "g": "有 = có. Số + 个 + danh từ: 三个苹果."
      }
     },
     {
      "id": "b02-k4-c2",
      "q": "||Tiểu Văn được mấy quả táo?",
      "o": [
       "一 个 半|yí ge bàn",
       "三 个|sān ge",
       "半 个|bàn ge"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6 Đại Minh nói 一个半: một nửa của ba quả là một quả rưỡi.",
       "n": [
        "三个 là số táo Đại Minh có lúc đầu.",
        "半个 chỉ là nửa quả, Tiểu Văn được thêm một quả nữa."
       ],
       "g": "一半 = một nửa; số + 个 + 半 = … rưỡi: 一个半. 半个 = nửa cái."
      }
     },
     {
      "id": "b02-k4-c3",
      "q": "||Vì sao Tiểu Văn nói 你的少了?",
      "o": [
       "一半 是 小文 的|yíbàn shì Xiǎo Wén de",
       "大明 没有 苹果|Dàmíng méiyǒu píngguǒ",
       "苹果 很 多|píngguǒ hěn duō"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4 Đại Minh nói 一半是你的: chia cho Tiểu Văn một nửa nên phần của Đại Minh ít đi.",
       "n": [
        "Đại Minh vẫn còn một nửa số táo.",
        "Chỉ có ba quả, không phải nhiều."
       ],
       "g": "少 = ít; 少了 = ít đi rồi (có thay đổi)."
      }
     },
     {
      "id": "b02-k4-c4",
      "q": "||Đại Minh trả lời câu 你的少了 thế nào?",
      "o": [
       "没事儿|méishìr",
       "谢谢|xièxie",
       "对不起|duìbuqǐ"
      ],
      "e": 7,
      "x": {
       "y": "Dòng 8 Đại Minh nói 没事儿！ (không sao đâu).",
       "n": [
        "谢谢 là câu Tiểu Văn nói (dòng 7).",
        "Đại Minh không có lỗi gì để xin lỗi."
       ],
       "g": "没事儿 = không sao, dùng để trấn an người khác."
      }
     }
    ]
   }
  ]
 },
 "3": {
  "texts": [
   {
    "id": "b03-k1",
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
    ],
    "qs": [
     {
      "id": "b03-k1-c1",
      "q": "||Hai bạn đang nói về những ai?",
      "o": [
       "大明 的 家人|Dàmíng de jiārén",
       "小文 的 家人|Xiǎo Wén de jiārén",
       "小朋友 的 妈妈|xiǎopéngyou de māma"
      ],
      "e": 0,
      "x": {
       "y": "Dòng 1 Tiểu Văn hỏi 这些是你的家人吗？, dòng 2 Đại Minh đáp 是 và giới thiệu ông bà.",
       "n": [
        "Gia đình Tiểu Văn chỉ được nhắc ở cuối (dòng 10, 11).",
        "Bài không nói đến mẹ của em bé nào."
       ],
       "g": "这些 / 那些 = những … này / kia (số nhiều). 家人 = người nhà."
      }
     },
     {
      "id": "b03-k1-c2",
      "q": "你 哥哥 有 几 个 孩子？|nǐ gēge yǒu jǐ ge háizi?|Anh trai Đại Minh có mấy con?",
      "o": [
       "三 个|sān ge",
       "两 个|liǎng ge",
       "一 个|yí ge"
      ],
      "e": 7,
      "x": {
       "y": "Dòng 8 nói 三个，两个儿子，一个女儿.",
       "n": [
        "两个 chỉ là số con trai.",
        "一个 chỉ là số con gái."
       ],
       "g": "Câu chữ 有: 你哥哥有几个孩子？ 两个儿子 (dùng 两, không dùng 二)."
      }
     },
     {
      "id": "b03-k1-c3",
      "q": "||Trong những đứa trẻ, ai không phải con của anh trai Đại Minh?",
      "o": [
       "大明 的 妹妹|Dàmíng de mèimei",
       "哥哥 的 女儿|gēge de nǚ'ér",
       "哥哥 的 儿子|gēge de érzi"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6 Đại Minh nói 这是我妹妹，那些都是我哥哥的孩子: em gái là em của Đại Minh.",
       "n": [
        "Con gái anh trai là con của anh ấy (dòng 8).",
        "Con trai anh trai cũng là con của anh ấy."
       ],
       "g": "都 = đều, đứng trước động từ: 那些都是…."
      }
     },
     {
      "id": "b03-k1-c4",
      "q": "小文 的 家人 在 哪儿？|Xiǎo Wén de jiārén zài nǎr?|Người nhà Tiểu Văn ở đâu?",
      "o": [
       "都 在 越南|dōu zài Yuènán",
       "爸爸 在 越南， 妈妈 不 在|bàba zài Yuènán, māma bú zài",
       "都 不 在 越南|dōu bú zài Yuènán"
      ],
      "e": 10,
      "x": {
       "y": "Dòng 11 Tiểu Văn nói 他们都在越南.",
       "n": [
        "Dòng 11 nói tất cả đều ở Việt Nam.",
        "Ngược với 都在越南."
       ],
       "g": "在 + nơi chốn = ở đâu đó. 都在 = đều ở."
      }
     },
     {
      "id": "b03-k1-c5",
      "q": "||Vì sao Tiểu Văn nói 你的家人太多了?",
      "o": [
       "大明 有 爷爷、 奶奶、 爸爸、 妈妈、 妹妹 和 三 个 小孩儿|Dàmíng yǒu yéye, nǎinai, bàba, māma, mèimei hé sān ge xiǎoháir",
       "大明 有 三 个 孩子|Dàmíng yǒu sān ge háizi",
       "大明 有 两 个 妹妹|Dàmíng yǒu liǎng ge mèimei"
      ],
      "e": 8,
      "x": {
       "y": "Các dòng 2–8 kể ông, bà, bố, mẹ, em gái và ba đứa con của anh trai, nên dòng 9 Tiểu Văn nói nhà đông quá.",
       "n": [
        "Ba đứa trẻ là con của anh trai, không phải của Đại Minh.",
        "Đại Minh chỉ có một em gái."
       ],
       "g": "太 + tính từ + 了 = … quá: 太多了."
      }
     }
    ]
   },
   {
    "id": "b03-k2",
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
    ],
    "qs": [
     {
      "id": "b03-k2-c1",
      "q": "||Em bé gặp chuyện gì?",
      "o": [
       "妈妈 不 在|māma bú zài",
       "姐姐 在， 妈妈 也 在|jiějie zài, māma yě zài",
       "没有 妈妈|méiyǒu māma"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2 em bé nói 我妈妈呢？我妈妈不在！: em không thấy mẹ đâu.",
       "n": [
        "Dòng 6 nói chị gái cũng không ở đó.",
        "Em có mẹ, mẹ đến ở cuối bài."
       ],
       "g": "不在 = không có ở đây. …呢？ = … đâu rồi?"
      }
     },
     {
      "id": "b03-k2-c2",
      "q": "小朋友 几 岁？|xiǎopéngyou jǐ suì?|Em bé mấy tuổi?",
      "o": [
       "五 岁|wǔ suì",
       "两 岁|liǎng suì",
       "八 岁|bā suì"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4 em bé nói 我五岁.",
       "n": [
        "Bài này không nhắc đến hai tuổi.",
        "Bài này không nhắc đến tám tuổi."
       ],
       "g": "Hỏi tuổi trẻ em: 你几岁了？"
      }
     },
     {
      "id": "b03-k2-c3",
      "q": "小朋友 有 姐姐 吗？|xiǎopéngyou yǒu jiějie ma?|Em bé có chị gái không?",
      "o": [
       "有 一 个 姐姐|yǒu yí ge jiějie",
       "没有 姐姐|méiyǒu jiějie",
       "有 一 个 哥哥|yǒu yí ge gēge"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6 nói 有一个姐姐，她也不在.",
       "n": [
        "Em có một chị gái.",
        "Em không nói mình có anh trai."
       ],
       "g": "你有…吗？ hỏi có / không. 也不在 = cũng không có ở đây."
      }
     },
     {
      "id": "b03-k2-c4",
      "q": "||Cuối cùng chuyện gì xảy ra?",
      "o": [
       "那 是 小朋友 的 妈妈|nà shì xiǎopéngyou de māma",
       "那 是 小朋友 的 姐姐|nà shì xiǎopéngyou de jiějie",
       "那 不 是 小朋友 的 妈妈|nà bú shì xiǎopéngyou de māma"
      ],
      "e": 7,
      "x": {
       "y": "Dòng 7 hỏi 那是你妈妈吗？, dòng 8 em bé reo 是！妈妈！: em đã tìm thấy mẹ.",
       "n": [
        "Người đến là mẹ chứ không phải chị gái.",
        "Em bé trả lời 是！"
       ],
       "g": "那 = kia, đó. 那是…吗？ hỏi người ở xa."
      }
     }
    ]
   },
   {
    "id": "b03-k3",
    "t": "Gia đình Tiểu Văn",
    "hz": "我的家人",
    "lines": [
     "|我 是 小文， 我 的 家人 都 在 越南。|wǒ shì Xiǎo Wén, wǒ de jiārén dōu zài Yuènán.|Mình là Tiểu Văn, người nhà mình đều ở Việt Nam.",
     "|我 有 爸爸、 妈妈 和 一 个 哥哥， 没有 姐姐， 也 没有 弟弟 妹妹。|wǒ yǒu bàba, māma hé yí ge gēge, méiyǒu jiějie, yě méiyǒu dìdi mèimei.|Mình có bố, mẹ và một anh trai, không có chị gái, cũng không có em.",
     "|爸爸 五十二 岁， 妈妈 四十九 岁。|bàba wǔshí'èr suì, māma sìshíjiǔ suì.|Bố năm mươi hai tuổi, mẹ bốn mươi chín tuổi.",
     "|哥哥 二十五 岁， 他 有 一 个 女儿， 两 岁 了。|gēge èrshíwǔ suì, tā yǒu yí ge nǚ'ér, liǎng suì le.|Anh trai hai mươi lăm tuổi, anh có một con gái, bé hai tuổi rồi.",
     "|爷爷 和 奶奶 都 八十 多 岁 了。|yéye hé nǎinai dōu bāshí duō suì le.|Ông bà đều hơn tám mươi tuổi rồi.",
     "|他们 都 很 好， 我 也 很 好。|tāmen dōu hěn hǎo, wǒ yě hěn hǎo.|Mọi người đều khỏe, mình cũng khỏe."
    ],
    "qs": [
     {
      "id": "b03-k3-c1",
      "q": "小文 有 姐姐 吗？|Xiǎo Wén yǒu jiějie ma?|Tiểu Văn có chị gái không?",
      "o": [
       "没有|méiyǒu",
       "有 一 个|yǒu yí ge",
       "有 两 个|yǒu liǎng ge"
      ],
      "e": 1,
      "x": {
       "y": "Câu 2 viết 没有姐姐，也没有弟弟妹妹.",
       "n": [
        "Tiểu Văn chỉ có một anh trai, không có chị gái.",
        "Không có chị gái nào."
       ],
       "g": "没有 phủ định 有: 没有姐姐 (không nói 不有)."
      }
     },
     {
      "id": "b03-k3-c2",
      "q": "||Anh trai Tiểu Văn đã có con chưa?",
      "o": [
       "有 一 个 女儿|yǒu yí ge nǚ'ér",
       "没有 孩子|méiyǒu háizi",
       "有 两 个 女儿|yǒu liǎng ge nǚ'ér"
      ],
      "e": 3,
      "x": {
       "y": "Câu 4 viết 他有一个女儿，两岁了.",
       "n": [
        "Anh ấy có một con gái.",
        "两 là tuổi của bé, không phải số con."
       ],
       "g": "一个女儿，两岁了: chú ý con số nào là số người, con số nào là tuổi."
      }
     },
     {
      "id": "b03-k3-c3",
      "q": "||Ai đã hơn tám mươi tuổi?",
      "o": [
       "爷爷 和 奶奶|yéye hé nǎinai",
       "爸爸 和 妈妈|bàba hé māma",
       "哥哥|gēge"
      ],
      "e": 4,
      "x": {
       "y": "Câu 5 viết 爷爷和奶奶都八十多岁了.",
       "n": [
        "Bố 52 tuổi, mẹ 49 tuổi (câu 3).",
        "Anh trai 25 tuổi (câu 4)."
       ],
       "g": "Số + 多 + 岁 = hơn … tuổi: 八十多岁."
      }
     }
    ]
   },
   {
    "id": "b03-k4",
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
    ],
    "qs": [
     {
      "id": "b03-k4-c1",
      "q": "奶奶 有 几 个 孩子？|nǎinai yǒu jǐ ge háizi?|Bà nội Đại Minh có mấy người con?",
      "o": [
       "两 个|liǎng ge",
       "一 个|yí ge",
       "三 个|sān ge"
      ],
      "e": 6,
      "x": {
       "y": "Dòng 7 bà nói 两个，都是儿子，没有女儿.",
       "n": [
        "Bà có hai người con.",
        "Bài không nói ba người con."
       ],
       "g": "两个，都是儿子: cả hai đều là con trai."
      }
     },
     {
      "id": "b03-k4-c2",
      "q": "大明 的 爸爸 是 哥哥 吗？|Dàmíng de bàba shì gēge ma?|Bố Đại Minh là con cả phải không?",
      "o": [
       "是|shì",
       "不 是， 是 弟弟|bú shì, shì dìdi",
       "奶奶 没有 儿子|nǎinai méiyǒu érzi"
      ],
      "e": 8,
      "x": {
       "y": "Dòng 8 Tiểu Văn hỏi, dòng 9 bà xác nhận 是.",
       "n": [
        "Bà trả lời 是.",
        "Bà có hai con trai (dòng 7)."
       ],
       "g": "…吧？ hỏi để xác nhận điều mình đoán: 大明的爸爸是哥哥吧？"
      }
     },
     {
      "id": "b03-k4-c3",
      "q": "||Ai có một con gái hai tuổi?",
      "o": [
       "小文 的 哥哥|Xiǎo Wén de gēge",
       "奶奶|nǎinai",
       "小文 的 爸爸|Xiǎo Wén de bàba"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4 Tiểu Văn nói 我哥哥有一个女儿, dòng 6 nói bé 两岁了.",
       "n": [
        "Bà nội có hai con trai, không có con gái.",
        "Bài không nói bố Tiểu Văn có con gái hai tuổi."
       ],
       "g": "女儿 con gái, 儿子 con trai, 孩子 con, đứa trẻ."
      }
     },
     {
      "id": "b03-k4-c4",
      "q": "||Câu cuối của bà cho thấy bà nghĩ gì về Tiểu Văn?",
      "o": [
       "小文 也 是 家人|Xiǎo Wén yě shì jiārén",
       "小文 是 奶奶 的 女儿|Xiǎo Wén shì nǎinai de nǚ'ér",
       "小文 不 是 家人|Xiǎo Wén bú shì jiārén"
      ],
      "e": 8,
      "x": {
       "y": "Dòng 9 bà nói 你也是我们的家人！: bà coi Tiểu Văn như người nhà.",
       "n": [
        "Bà không có con gái (dòng 7).",
        "Ngược với lời bà nói."
       ],
       "g": "也 = cũng: 你也是我们的家人."
      }
     }
    ]
   }
  ]
 },
 "4": {
  "texts": [
   {
    "id": "b04-k1",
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
    ],
    "qs": [
     {
      "id": "b04-k1-c1",
      "q": "那 个 女人 是 谁？|nà ge nǚrén shì shéi?|Người phụ nữ kia là ai?",
      "o": [
       "王 老师|Wáng lǎoshī",
       "大明 的 妈妈|Dàmíng de māma",
       "一 个 同学|yí ge tóngxué"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 3 Tiểu Văn hỏi 是老师吗？, dòng 4 Đại Minh đáp 是，她是王老师.",
       "n": [
        "Bài không nhắc đến mẹ Đại Minh.",
        "Các bạn học là 那些人 ở dòng 5, 6."
       ],
       "g": "Hỏi người: …是谁？ Trả lời: 她是…. 那个 + danh từ: người / cái kia."
      }
     },
     {
      "id": "b04-k1-c2",
      "q": "||Trong lớp có mấy bạn nam, mấy bạn nữ?",
      "o": [
       "四 个 男生， 六 个 女生|sì ge nánshēng, liù ge nǚshēng",
       "六 个 男生， 四 个 女生|liù ge nánshēng, sì ge nǚshēng",
       "十 个 女生|shí ge nǚshēng"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6 nói 四个男生，六个女生.",
       "n": [
        "Đảo ngược số bạn nam và bạn nữ.",
        "Có cả bạn nam, không phải mười bạn nữ."
       ],
       "g": "男生 bạn nam, 女生 bạn nữ. 他们都是… = họ đều là…."
      }
     },
     {
      "id": "b04-k1-c3",
      "q": "那 个 男生 是 谁？|nà ge nánshēng shì shéi?|Bạn nam mà Tiểu Văn hỏi là ai?",
      "o": [
       "大明 的 好 朋友|Dàmíng de hǎo péngyou",
       "大明 的 哥哥|Dàmíng de gēge",
       "老师|lǎoshī"
      ],
      "e": 7,
      "x": {
       "y": "Dòng 7 hỏi 是不是你的朋友？, dòng 8 đáp 是，他是我的好朋友.",
       "n": [
        "Bài không nói đó là anh trai Đại Minh.",
        "Cô giáo là cô Vương, một người nữ."
       ],
       "g": "是不是…？ = có phải … không? 好朋友 = bạn thân."
      }
     },
     {
      "id": "b04-k1-c4",
      "q": "||Vì sao hai bạn ngừng nói chuyện?",
      "o": [
       "老师 来 了|lǎoshī lái le",
       "同学 来 了|tóngxué lái le",
       "大明 的 朋友 来 了|Dàmíng de péngyou lái le"
      ],
      "e": 7,
      "x": {
       "y": "Cuối dòng 8 Đại Minh nói 老师来了！: cô giáo đến, giờ học bắt đầu.",
       "n": [
        "Các bạn học đã ở trong lớp từ trước (dòng 5, 6).",
        "Bạn của Đại Minh cũng đã ở đó (dòng 7)."
       ],
       "g": "来了 = đến rồi. 了 cuối câu báo tình hình mới."
      }
     }
    ]
   },
   {
    "id": "b04-k2",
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
    ],
    "qs": [
     {
      "id": "b04-k2-c1",
      "q": "大明 的 爸爸 是 做 什么 的？|Dàmíng de bàba shì zuò shénme de?|Bố Đại Minh làm nghề gì?",
      "o": [
       "医生|yīshēng",
       "工人|gōngrén",
       "老师|lǎoshī"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2 Đại Minh nói 他是医生，他的病人很多.",
       "n": [
        "Mẹ và anh trai Đại Minh mới là công nhân.",
        "Giáo viên là bố của Tiểu Văn (dòng 7)."
       ],
       "g": "Hỏi nghề nghiệp: …是做什么的？"
      }
     },
     {
      "id": "b04-k2-c2",
      "q": "||Trong nhà Đại Minh, những ai là công nhân?",
      "o": [
       "妈妈 和 哥哥|māma hé gēge",
       "爸爸 和 哥哥|bàba hé gēge",
       "爸爸 和 妈妈|bàba hé māma"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 4 nói mẹ 是工人, dòng 6 nói anh trai 也是工人.",
       "n": [
        "Bố Đại Minh là bác sĩ.",
        "Bố là bác sĩ, chỉ mẹ là công nhân."
       ],
       "g": "也 = cũng: 他也是工人 (giống mẹ)."
      }
     },
     {
      "id": "b04-k2-c3",
      "q": "大明 爸爸 的 病人 多 吗？|Dàmíng bàba de bìngrén duō ma?|Bố Đại Minh có nhiều bệnh nhân không?",
      "o": [
       "很 多|hěn duō",
       "不 多|bù duō",
       "没有 病人|méiyǒu bìngrén"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2 nói 他的病人很多.",
       "n": [
        "Bài nói là rất nhiều.",
        "Bố là bác sĩ và có nhiều bệnh nhân."
       ],
       "g": "病人 = bệnh nhân. 很 + tính từ: 很多."
      }
     },
     {
      "id": "b04-k2-c4",
      "q": "||Câu cuối của Đại Minh cho thấy hai gia đình giống nhau ở điểm nào?",
      "o": [
       "小文 的 妈妈 和 大明 的 爸爸 都 是 医生|Xiǎo Wén de māma hé Dàmíng de bàba dōu shì yīshēng",
       "两 个 人 的 爸爸 都 是 老师|liǎng ge rén de bàba dōu shì lǎoshī",
       "两 个 人 的 妈妈 都 是 工人|liǎng ge rén de māma dōu shì gōngrén"
      ],
      "e": 7,
      "x": {
       "y": "Dòng 7 Tiểu Văn nói mẹ mình là bác sĩ, dòng 8 Đại Minh nói 我爸爸也是医生.",
       "n": [
        "Bố Đại Minh là bác sĩ, không phải giáo viên.",
        "Mẹ Tiểu Văn là bác sĩ, không phải công nhân."
       ],
       "g": "都 = đều: A 和 B 都是…."
      }
     }
    ]
   },
   {
    "id": "b04-k3",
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
    ],
    "qs": [
     {
      "id": "b04-k3-c1",
      "q": "||Người đầu tiên bạn nhỏ hỏi là ai?",
      "o": [
       "一 个 病人|yí ge bìngrén",
       "医生|yīshēng",
       "朋友 的 奶奶|péngyou de nǎinai"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 1 hỏi 您是医生吗？, dòng 2 người đó đáp 不是，我是病人.",
       "n": [
        "Người đó nói mình không phải bác sĩ.",
        "Bà của bạn là người bạn nhỏ đi cùng (dòng 9)."
       ],
       "g": "先生 = ông, chú (gọi lịch sự người đàn ông). 您是…吗？ hỏi lịch sự."
      }
     },
     {
      "id": "b04-k3-c2",
      "q": "医生 是 哪 个 人？|yīshēng shì nǎ ge rén?|Bác sĩ là người nào?",
      "o": [
       "那 个 女人|nà ge nǚrén",
       "那 个 男人|nà ge nánrén",
       "那些 老人|nàxiē lǎorén"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6 nói 那个男人也是病人，那个女人是医生.",
       "n": [
        "Người đàn ông kia cũng là bệnh nhân.",
        "Các cụ già đều là bệnh nhân (dòng 8)."
       ],
       "g": "哪个 = cái / người nào. 那个 = cái / người kia."
      }
     },
     {
      "id": "b04-k3-c3",
      "q": "||Bạn nhỏ đến bệnh viện làm gì?",
      "o": [
       "朋友 的 奶奶 是 病人， 孩子 和 她 来|péngyou de nǎinai shì bìngrén, háizi hé tā lái",
       "孩子 是 病人|háizi shì bìngrén",
       "孩子 的 妈妈 是 医生|háizi de māma shì yīshēng"
      ],
      "e": 8,
      "x": {
       "y": "Dòng 9 nói 我朋友的奶奶是病人，我和她来.",
       "n": [
        "Bạn nhỏ không bị bệnh.",
        "Bài không nói mẹ bạn nhỏ là bác sĩ."
       ],
       "g": "和 = và, cùng với: 我和她来."
      }
     },
     {
      "id": "b04-k3-c4",
      "q": "||Ở bệnh viện có đông bệnh nhân không?",
      "o": [
       "很 多|hěn duō",
       "不 多|bù duō",
       "没有 病人|méiyǒu bìngrén"
      ],
      "e": 6,
      "x": {
       "y": "Dòng 7 nói 这儿的病人很多！, dòng 8 nói thêm các cụ già kia đều là bệnh nhân.",
       "n": [
        "Bài nói là rất đông.",
        "Có nhiều bệnh nhân."
       ],
       "g": "这儿 = ở đây. 那些 + danh từ = những … kia."
      }
     }
    ]
   },
   {
    "id": "b04-k4",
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
    ],
    "qs": [
     {
      "id": "b04-k4-c1",
      "q": "||Bạn trên mạng mà người hỏi đang tìm là ai?",
      "o": [
       "女生， 十九 岁|nǚshēng, shíjiǔ suì",
       "男生， 十九 岁|nánshēng, shíjiǔ suì",
       "女生， 二十 岁|nǚshēng, èrshí suì"
      ],
      "e": 4,
      "x": {
       "y": "Dòng 5 nói 是女生，十九岁.",
       "n": [
        "Dòng 5 nói 不是 (không phải bạn nam).",
        "Bạn ấy mười chín tuổi."
       ],
       "g": "网友 = bạn trên mạng. 男生 / 女生 = bạn nam / bạn nữ."
      }
     },
     {
      "id": "b04-k4-c2",
      "q": "那 个 小姐 有 网友 吗？|nà ge xiǎojie yǒu wǎngyǒu ma?|Người chị được hỏi có bạn trên mạng không?",
      "o": [
       "没有|méiyǒu",
       "有 一 个|yǒu yí ge",
       "有 很 多|yǒu hěn duō"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2 chị ấy nói 不是，我没有网友.",
       "n": [
        "Chị ấy nói mình không có.",
        "Chị ấy không có bạn trên mạng nào."
       ],
       "g": "小姐 = cô, chị (gọi người phụ nữ trẻ). 没有 = không có."
      }
     },
     {
      "id": "b04-k4-c3",
      "q": "||Cô bé (女孩儿) ở dòng 6 có phải bạn trên mạng không?",
      "o": [
       "不 是， 是 别人|bú shì, shì biéren",
       "是|shì",
       "是 小姐 的 网友|shì xiǎojie de wǎngyǒu"
      ],
      "e": 6,
      "x": {
       "y": "Dòng 7 nói 不是她，是别人.",
       "n": [
        "Dòng 7 nói không phải.",
        "Chị kia không có bạn trên mạng (dòng 2)."
       ],
       "g": "别人 = người khác."
      }
     },
     {
      "id": "b04-k4-c4",
      "q": "||Cuối cùng ai là bạn trên mạng?",
      "o": [
       "那儿 的 一 个 女生|nàr de yí ge nǚshēng",
       "那 个 女孩儿|nà ge nǚháir",
       "那 个 小姐|nà ge xiǎojie"
      ],
      "e": 8,
      "x": {
       "y": "Dòng 8 nói 那儿有一个女生，她来了！, dòng 9 nói 是她！",
       "n": [
        "Cô bé kia là người khác (dòng 7).",
        "Chị được hỏi không phải bạn trên mạng (dòng 2)."
       ],
       "g": "那儿 = đằng kia. 有 + người: 那儿有一个女生."
      }
     }
    ]
   },
   {
    "id": "b04-k5",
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
    ],
    "qs": [
     {
      "id": "b04-k5-c1",
      "q": "大明 是 小文 的 什么 人？|Dàmíng shì Xiǎo Wén de shénme rén?|Đại Minh là gì của Tiểu Văn?",
      "o": [
       "同学， 也 是 好 朋友|tóngxué, yě shì hǎo péngyou",
       "男朋友|nánpéngyou",
       "网友|wǎngyǒu"
      ],
      "e": 1,
      "x": {
       "y": "Câu 2 viết 大明是我的同学，也是我的好朋友.",
       "n": [
        "Câu 3 nói Tiểu Văn không có bạn trai.",
        "Bạn trên mạng của Tiểu Văn là một bạn nữ (câu 4)."
       ],
       "g": "是…，也是… = là …, cũng là …."
      }
     },
     {
      "id": "b04-k5-c2",
      "q": "小文 的 网友 是 什么 人？|Xiǎo Wén de wǎngyǒu shì shénme rén?|Bạn trên mạng của Tiểu Văn là người thế nào?",
      "o": [
       "女生， 也 是 学生|nǚshēng, yě shì xuésheng",
       "男生|nánshēng",
       "老师|lǎoshī"
      ],
      "e": 3,
      "x": {
       "y": "Câu 4 viết 她是女生，也是学生.",
       "n": [
        "Bạn ấy là nữ.",
        "Bạn ấy là học sinh, sinh viên."
       ],
       "g": "她 dùng cho nữ, 他 dùng cho nam."
      }
     },
     {
      "id": "b04-k5-c3",
      "q": "大明 妹妹 的 好 朋友 是 谁？|Dàmíng mèimei de hǎo péngyou shì shéi?|Bạn thân của em gái Đại Minh là ai?",
      "o": [
       "一 个 八 岁 的 男孩儿|yí ge bā suì de nánháir",
       "一 个 女孩儿|yí ge nǚháir",
       "王 老师|Wáng lǎoshī"
      ],
      "e": 4,
      "x": {
       "y": "Câu 5 viết 是一个男孩儿，八岁.",
       "n": [
        "Bạn ấy là bé trai.",
        "Cô Vương là cô giáo (câu 6)."
       ],
       "g": "男孩儿 bé trai, 女孩儿 bé gái."
      }
     },
     {
      "id": "b04-k5-c4",
      "q": "||Câu nào đúng với bài?",
      "o": [
       "大明 没有 女朋友|Dàmíng méiyǒu nǚpéngyou",
       "小文 有 男朋友|Xiǎo Wén yǒu nánpéngyou",
       "大明 有 女朋友|Dàmíng yǒu nǚpéngyou"
      ],
      "e": 2,
      "x": {
       "y": "Câu 3 viết 他没有女朋友，我也没有男朋友.",
       "n": [
        "Tiểu Văn cũng không có bạn trai.",
        "Đại Minh không có bạn gái."
       ],
       "g": "女朋友 bạn gái, 男朋友 bạn trai. 也没有 = cũng không có."
      }
     }
    ]
   }
  ]
 },
 "5": {
  "texts": [
   {
    "id": "b05-k1",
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
    ],
    "qs": [
     {
      "id": "b05-k1-c1",
      "q": "现在 几 点？|xiànzài jǐ diǎn?|Lúc hai bạn gặp nhau là mấy giờ?",
      "o": [
       "七 点 五十 分|qī diǎn wǔshí fēn",
       "八 点|bā diǎn",
       "两 点|liǎng diǎn"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2 nói 现在七点五十分.",
       "n": [
        "八点 là giờ Tiểu Văn tưởng cô Vương đến.",
        "两点 là giờ cô Vương đến."
       ],
       "g": "Nói giờ: số + 点 + số + 分: 七点五十分."
      }
     },
     {
      "id": "b05-k1-c2",
      "q": "王 老师 几 点 来？|Wáng lǎoshī jǐ diǎn lái?|Cô Vương mấy giờ đến?",
      "o": [
       "下午 两 点|xiàwǔ liǎng diǎn",
       "上午 八 点|shàngwǔ bā diǎn",
       "十二 点 半|shí'èr diǎn bàn"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4 nói 今天上午王老师不来，下午两点来.",
       "n": [
        "Sáng nay cô không đến.",
        "十二点半 là giờ hai bạn hẹn quay lại (dòng 8)."
       ],
       "g": "Thời gian đứng trước động từ: 下午两点来. 是不是…？ hỏi để xác nhận."
      }
     },
     {
      "id": "b05-k1-c3",
      "q": "||Còn thời gian, hai bạn đi đâu?",
      "o": [
       "去 奶奶 那儿|qù nǎinai nàr",
       "去 王 老师 那儿|qù Wáng lǎoshī nàr",
       "不 去|bú qù"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6 nói 我们有时间，去我奶奶那儿吧.",
       "n": [
        "Cô Vương chiều mới đến.",
        "Hai bạn có đi."
       ],
       "g": "去 + người + 那儿 = đến chỗ ai. 吧 cuối câu: rủ rê, đề nghị."
      }
     },
     {
      "id": "b05-k1-c4",
      "q": "||Mấy giờ hai bạn quay lại đây?",
      "o": [
       "十二 点 半|shí'èr diǎn bàn",
       "两 点|liǎng diǎn",
       "七 点 五十|qī diǎn wǔshí"
      ],
      "e": 7,
      "x": {
       "y": "Dòng 7 nói 中午我们来这儿, dòng 8 chốt 十二点半吧.",
       "n": [
        "Hai giờ là lúc cô Vương đến.",
        "七点五十 là giờ lúc đầu bài."
       ],
       "g": "半 = rưỡi: 十二点半. 中午 = buổi trưa."
      }
     }
    ]
   },
   {
    "id": "b05-k2",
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
    ],
    "qs": [
     {
      "id": "b05-k2-c1",
      "q": "||Lúc đầu, bạn của Đại Minh đến chưa?",
      "o": [
       "没有 来|méiyǒu lái",
       "来 了|lái le",
       "不 来 了|bù lái le"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2 nói 半天了，他没有来.",
       "n": [
        "Lúc đó bạn ấy chưa đến.",
        "Bạn ấy không hủy hẹn, cuối bài có đến."
       ],
       "g": "没有 + động từ = chưa / không (việc đã qua): 没有来. 半天 = lâu lắm."
      }
     },
     {
      "id": "b05-k2-c2",
      "q": "现在 几 点 了？|xiànzài jǐ diǎn le?|Lúc đó là mấy giờ?",
      "o": [
       "十 点 二十|shí diǎn èrshí",
       "十 点|shí diǎn",
       "两 点 二十|liǎng diǎn èrshí"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4 nói 十点二十了.",
       "n": [
        "十点 là giờ hẹn (dòng 5, 6).",
        "Bài không nhắc đến hai giờ."
       ],
       "g": "几点了？ = mấy giờ rồi? 了 cho biết thời gian đã trôi đến lúc đó."
      }
     },
     {
      "id": "b05-k2-c3",
      "q": "||Câu 6 cho biết gì về người bạn đó?",
      "o": [
       "他 昨天、 前天 都 很 晚|tā zuótiān, qiántiān dōu hěn wǎn",
       "他 今天 很 早|tā jīntiān hěn zǎo",
       "他 不 来 了|tā bù lái le"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6 nói 昨天他也很晚，前天也很晚.",
       "n": [
        "Hôm nay bạn ấy cũng muộn.",
        "Bạn ấy vẫn đến (dòng 8)."
       ],
       "g": "昨天 hôm qua, 前天 hôm kia. 也 = cũng."
      }
     },
     {
      "id": "b05-k2-c4",
      "q": "||Cuối cùng chuyện gì xảy ra?",
      "o": [
       "他 来 了， 太 晚 了|tā lái le, tài wǎn le",
       "他 没有 来|tā méiyǒu lái",
       "他 十 点 来 了|tā shí diǎn lái le"
      ],
      "e": 7,
      "x": {
       "y": "Dòng 8 nói 他来了！太晚了！",
       "n": [
        "Bạn ấy đã đến.",
        "Mười giờ hai mươi bạn ấy vẫn chưa đến (dòng 4), nên không phải đến đúng mười giờ."
       ],
       "g": "太…了 = … quá: 太晚了. 一会儿 = lát nữa."
      }
     }
    ]
   },
   {
    "id": "b05-k3",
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
    ],
    "qs": [
     {
      "id": "b05-k3-c1",
      "q": "||Ngày mai lúc nào Tiểu Văn rảnh?",
      "o": [
       "晚上|wǎnshang",
       "白天|báitiān",
       "上午|shàngwǔ"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2 nói 明天白天没有时间，晚上有.",
       "n": [
        "Ban ngày Tiểu Văn không rảnh.",
        "Buổi sáng là ban ngày, cũng không rảnh."
       ],
       "g": "有时间 = có thời gian, rảnh. 白天 = ban ngày."
      }
     },
     {
      "id": "b05-k3-c2",
      "q": "||Vì sao không hẹn bảy rưỡi tối mai?",
      "o": [
       "太 晚 了|tài wǎn le",
       "太 早 了|tài zǎo le",
       "小文 没有 时间|Xiǎo Wén méiyǒu shíjiān"
      ],
      "e": 4,
      "x": {
       "y": "Dòng 5 nói 七点半太晚了.",
       "n": [
        "Đại Minh thấy muộn, không phải sớm.",
        "Tiểu Văn rảnh lúc đó (dòng 2–4)."
       ],
       "g": "太 + tính từ + 了: 太晚了, 太早了."
      }
     },
     {
      "id": "b05-k3-c3",
      "q": "||Sáng ngày kia Tiểu Văn rảnh bao lâu?",
      "o": [
       "三 个 小时|sān ge xiǎoshí",
       "一 个 小时|yí ge xiǎoshí",
       "九 个 小时|jiǔ ge xiǎoshí"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6 nói 后天上午我有三个小时.",
       "n": [
        "Bài không nói một tiếng.",
        "九 là giờ hẹn, không phải số tiếng."
       ],
       "g": "小时 = tiếng đồng hồ. 三个小时 (thời lượng) khác 三点 (thời điểm)."
      }
     },
     {
      "id": "b05-k3-c4",
      "q": "||Cuối cùng hai bạn hẹn lúc nào?",
      "o": [
       "后天 早上 九 点|hòutiān zǎoshang jiǔ diǎn",
       "明天 晚上 七 点 半|míngtiān wǎnshang qī diǎn bàn",
       "后天 下午|hòutiān xiàwǔ"
      ],
      "e": 7,
      "x": {
       "y": "Dòng 7 đề nghị 后天早上九点, dòng 8 đồng ý 九点吧！",
       "n": [
        "Giờ này bị chê muộn (dòng 5).",
        "Bài không nhắc đến buổi chiều ngày kia."
       ],
       "g": "后天 ngày kia. 是不是太早了？ = có phải sớm quá không?"
      }
     }
    ]
   },
   {
    "id": "b05-k4",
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
    ],
    "qs": [
     {
      "id": "b05-k4-c1",
      "q": "王 老师 什么 时候 来？|Wáng lǎoshī shénme shíhou lái?|Khi nào cô Vương đến?",
      "o": [
       "下午 两 点|xiàwǔ liǎng diǎn",
       "上午|shàngwǔ",
       "中午|zhōngwǔ"
      ],
      "e": 1,
      "x": {
       "y": "Câu 2 viết 她下午两点来.",
       "n": [
        "Sáng nay cô không đến.",
        "Buổi trưa Đại Minh rảnh, không phải cô Vương đến."
       ],
       "g": "什么时候 = khi nào."
      }
     },
     {
      "id": "b05-k4-c2",
      "q": "||Đại Minh hẹn Tiểu Văn mấy giờ đến?",
      "o": [
       "一 点|yī diǎn",
       "两 点|liǎng diǎn",
       "十二 点|shí'èr diǎn"
      ],
      "e": 4,
      "x": {
       "y": "Câu 5 viết 你一点来，好吗？",
       "n": [
        "两点 là giờ hai bạn đến chỗ cô Vương.",
        "Bài không nhắc đến mười hai giờ."
       ],
       "g": "…，好吗？ = …, được không? (hỏi ý kiến)."
      }
     },
     {
      "id": "b05-k4-c3",
      "q": "||Ai cũng đang ở chỗ Đại Minh?",
      "o": [
       "大明 的 奶奶|Dàmíng de nǎinai",
       "王 老师|Wáng lǎoshī",
       "小文|Xiǎo Wén"
      ],
      "e": 3,
      "x": {
       "y": "Câu 4 viết 我奶奶也在，她很好.",
       "n": [
        "Hai giờ hai bạn mới đến chỗ cô Vương.",
        "Tiểu Văn chưa đến, Đại Minh đang hẹn."
       ],
       "g": "在 = có mặt, ở đây. 也在 = cũng có ở đây."
      }
     },
     {
      "id": "b05-k4-c4",
      "q": "||Hai giờ hai bạn sẽ đi đâu?",
      "o": [
       "去 王 老师 那儿|qù Wáng lǎoshī nàr",
       "去 奶奶 那儿|qù nǎinai nàr",
       "来 大明 这儿|lái Dàmíng zhèr"
      ],
      "e": 5,
      "x": {
       "y": "Câu 6 viết 两点我们去王老师那儿.",
       "n": [
        "Bà nội ở chỗ Đại Minh, không cần đi.",
        "Một giờ Tiểu Văn mới đến chỗ Đại Minh."
       ],
       "g": "去 + người + 那儿 / 来 + người + 这儿: đi đến chỗ ai / đến chỗ ai (về phía người nói)."
      }
     }
    ]
   }
  ]
 },
 "6": {
  "texts": [
   {
    "id": "b06-k1",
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
    ],
    "qs": [
     {
      "id": "b06-k1-c1",
      "q": "小文 的 生日 是 几 月 几 号？|Xiǎo Wén de shēngrì shì jǐ yuè jǐ hào?|Sinh nhật Tiểu Văn là ngày mấy tháng mấy?",
      "o": [
       "十 月 十二 号|shí yuè shí'èr hào",
       "十 月 九 号|shí yuè jiǔ hào",
       "十二 月 十 号|shí'èr yuè shí hào"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2 Tiểu Văn đáp 十月十二号.",
       "n": [
        "十月九号 là hôm nay (dòng 4).",
        "Đảo ngược ngày và tháng."
       ],
       "g": "Ngày tháng: 几月几号？ Tháng đứng trước, ngày đứng sau."
      }
     },
     {
      "id": "b06-k1-c2",
      "q": "今天 星期 几？|jīntiān xīngqī jǐ?|Hôm nay là thứ mấy?",
      "o": [
       "星期 三|xīngqī sān",
       "星期 六|xīngqī liù",
       "星期 一|xīngqī yī"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4 nói 今天十月九号，星期三.",
       "n": [
        "星期六 là ngày sinh nhật (dòng 5).",
        "Bài không nhắc đến thứ Hai."
       ],
       "g": "星期 + số: 星期三 thứ Tư. Hỏi: 星期几？"
      }
     },
     {
      "id": "b06-k1-c3",
      "q": "||Sinh nhật Tiểu Văn rơi vào thứ mấy?",
      "o": [
       "星期 六|xīngqī liù",
       "星期 三|xīngqī sān",
       "星期 天|xīngqī tiān"
      ],
      "e": 4,
      "x": {
       "y": "Dòng 5 nói 十二号是这个星期六！",
       "n": [
        "Thứ Tư là hôm nay, ngày 9.",
        "Bài không nói Chủ nhật."
       ],
       "g": "这个星期六 = thứ Bảy tuần này."
      }
     },
     {
      "id": "b06-k1-c4",
      "q": "||Đại Minh mời Tiểu Văn đến đâu, lúc nào?",
      "o": [
       "星期 六 下午 三 点， 去 大明 奶奶 那儿|xīngqī liù xiàwǔ sān diǎn, qù Dàmíng nǎinai nàr",
       "星期 三 下午， 去 大明 那儿|xīngqī sān xiàwǔ, qù Dàmíng nàr",
       "星期 六 上午， 去 大明 奶奶 那儿|xīngqī liù shàngwǔ, qù Dàmíng nǎinai nàr"
      ],
      "e": 6,
      "x": {
       "y": "Dòng 7 nói 星期六下午三点，你来我奶奶那儿吧.",
       "n": [
        "Thứ Tư là hôm nay, không phải ngày hẹn.",
        "Hẹn buổi chiều, không phải buổi sáng."
       ],
       "g": "Thứ tự thời gian: ngày → buổi → giờ: 星期六下午三点."
      }
     }
    ]
   },
   {
    "id": "b06-k2",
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
    ],
    "qs": [
     {
      "id": "b06-k2-c1",
      "q": "小文 是 什么 时候 来 的？|Xiǎo Wén shì shénme shíhou lái de?|Tiểu Văn sang đây khi nào?",
      "o": [
       "今年 七 月|jīnnián qī yuè",
       "去年 七 月|qùnián qī yuè",
       "今年 十 月|jīnnián shí yuè"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2 nói 今年七月来的.",
       "n": [
        "Tiểu Văn sang năm nay.",
        "Tháng Mười là lúc mẹ sang thăm (dòng 4)."
       ],
       "g": "是…的 nhấn mạnh thời gian của việc đã xảy ra: 你是什么时候来的？"
      }
     },
     {
      "id": "b06-k2-c2",
      "q": "||Ai đã sang thăm Tiểu Văn?",
      "o": [
       "她 妈妈|tā māma",
       "她 爸爸|tā bàba",
       "爸爸 妈妈 都 来 了|bàba māma dōu lái le"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4 nói 我妈妈来了一次.",
       "n": [
        "Dòng 6 nói 爸爸没有来.",
        "Chỉ có mẹ sang."
       ],
       "g": "来了一次 = đã đến một lần. 没有来 = chưa đến."
      }
     },
     {
      "id": "b06-k2-c3",
      "q": "||Lần sau bố mẹ Tiểu Văn sang khi nào?",
      "o": [
       "明年 一 月|míngnián yī yuè",
       "今年 十 月|jīnnián shí yuè",
       "明年 七 月|míngnián qī yuè"
      ],
      "e": 7,
      "x": {
       "y": "Dòng 8 nói 明年一月，新年的时候.",
       "n": [
        "Tháng Mười năm nay mẹ đã sang rồi.",
        "Tháng Bảy là lúc Tiểu Văn sang."
       ],
       "g": "明年 năm sau, 今年 năm nay, 去年 năm ngoái. 新年 = năm mới."
      }
     },
     {
      "id": "b06-k2-c4",
      "q": "||Đại Minh định làm gì vào lần sau?",
      "o": [
       "他 也 来|tā yě lái",
       "他 没有 时间|tā méiyǒu shíjiān",
       "他 去 越南|tā qù Yuènán"
      ],
      "e": 8,
      "x": {
       "y": "Dòng 9 Đại Minh nói 上次我没有时间，下次我也来！",
       "n": [
        "Lần trước cậu ấy mới không có thời gian.",
        "Đại Minh không nói sẽ đi Việt Nam."
       ],
       "g": "上次 lần trước, 下次 lần sau."
      }
     }
    ]
   },
   {
    "id": "b06-k3",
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
    ],
    "qs": [
     {
      "id": "b06-k3-c1",
      "q": "现在 几 点？|xiànzài jǐ diǎn?|Lúc Tiểu Văn gọi Đại Minh là mấy giờ?",
      "o": [
       "九 点|jiǔ diǎn",
       "十 点|shí diǎn",
       "八 点|bā diǎn"
      ],
      "e": 0,
      "x": {
       "y": "Dòng 1 nói 现在九点了.",
       "n": [
        "Bài không nhắc đến mười giờ.",
        "Bài không nhắc đến tám giờ."
       ],
       "g": "了 cuối câu: đã đến lúc đó rồi: 九点了."
      }
     },
     {
      "id": "b06-k3-c2",
      "q": "||Đại Minh bảo mọi người làm gì?",
      "o": [
       "你们 先 去|nǐmen xiān qù",
       "你们 不 去 了|nǐmen bú qù le",
       "你们 明天 去|nǐmen míngtiān qù"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4 nói 你们先去吧，我一会儿来.",
       "n": [
        "Mọi người vẫn đi.",
        "Đại Minh không nói chuyện ngày mai."
       ],
       "g": "先 = trước; 一会儿 = lát nữa; 马上 = ngay."
      }
     },
     {
      "id": "b06-k3-c3",
      "q": "||Lần trước Đại Minh đến thế nào?",
      "o": [
       "最后 来 的|zuìhòu lái de",
       "第 一 个 来 的|dì yī ge lái de",
       "没有 来|méiyǒu lái"
      ],
      "e": 4,
      "x": {
       "y": "Dòng 5 Tiểu Văn nói 上次你也是最后来的！",
       "n": [
        "Đại Minh nói có lúc mình đến đầu tiên, nhưng lần trước thì không.",
        "Lần trước Đại Minh có đến, nhưng đến cuối cùng."
       ],
       "g": "最后 = cuối cùng. 有时候 = có lúc."
      }
     },
     {
      "id": "b06-k3-c4",
      "q": "||Cuối cùng Đại Minh hứa gì?",
      "o": [
       "下次 第 一 个 来|xiàcì dì yī ge lái",
       "下次 不 来|xiàcì bù lái",
       "下次 最后 来|xiàcì zuìhòu lái"
      ],
      "e": 7,
      "x": {
       "y": "Dòng 8 nói 好，下次我第一个来！",
       "n": [
        "Đại Minh hứa sẽ đến.",
        "Ngược với lời hứa."
       ],
       "g": "第一个来 = đến đầu tiên."
      }
     }
    ]
   },
   {
    "id": "b06-k4",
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
    ],
    "qs": [
     {
      "id": "b06-k4-c1",
      "q": "今天 是 几 月 几 日？|jīntiān shì jǐ yuè jǐ rì?|Hôm nay là ngày mấy tháng mấy?",
      "o": [
       "十二 月 三十一 日|shí'èr yuè sānshíyī rì",
       "一 月 一 日|yī yuè yī rì",
       "一 月 五 日|yī yuè wǔ rì"
      ],
      "e": 0,
      "x": {
       "y": "Câu 1 viết 今天的日期是十二月三十一日.",
       "n": [
        "一月一日 là ngày mai (câu 2).",
        "一月五日 là sinh nhật Đại Minh (câu 7)."
       ],
       "g": "日 dùng trong văn viết, 号 dùng trong văn nói: 三十一日 = 三十一号."
      }
     },
     {
      "id": "b06-k4-c2",
      "q": "||Năm mới năm ngoái, Tiểu Văn ở đâu?",
      "o": [
       "越南|Yuènán",
       "这儿|zhèr",
       "王 老师 那儿|Wáng lǎoshī nàr"
      ],
      "e": 2,
      "x": {
       "y": "Câu 3 viết 去年新年的时候，我在越南.",
       "n": [
        "Năm nay Tiểu Văn mới ở đây (câu 4).",
        "Cô Vương là nơi Tiểu Văn hay đến vào Chủ nhật năm nay."
       ],
       "g": "…的时候 = lúc …: 新年的时候."
      }
     },
     {
      "id": "b06-k4-c3",
      "q": "||Ngày mai ai đến?",
      "o": [
       "小文 的 爸爸 妈妈|Xiǎo Wén de bàba māma",
       "王 老师|Wáng lǎoshī",
       "大明|Dàmíng"
      ],
      "e": 5,
      "x": {
       "y": "Câu 6 viết 明天上午十点，我爸爸妈妈都来这儿！",
       "n": [
        "Bài không nói cô Vương đến.",
        "Bài không nói Đại Minh đến."
       ],
       "g": "都 = đều, cả hai: 爸爸妈妈都来."
      }
     },
     {
      "id": "b06-k4-c4",
      "q": "||Ngày 5 tháng 1 là ngày gì?",
      "o": [
       "大明 的 生日|Dàmíng de shēngrì",
       "新年|xīnnián",
       "小文 的 生日|Xiǎo Wén de shēngrì"
      ],
      "e": 6,
      "x": {
       "y": "Câu 7 viết 一月五日是星期日，也是大明的生日.",
       "n": [
        "Năm mới là ngày 1/1 (câu 2).",
        "Câu này không nói đến sinh nhật Tiểu Văn."
       ],
       "g": "是…，也是… = là …, cũng là …."
      }
     }
    ]
   }
  ]
 },
 "7": {
  "texts": [
   {
    "id": "b07-k1",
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
    ],
    "qs": [
     {
      "id": "b07-k1-c1",
      "q": "今天 有 面条儿 吗？|jīntiān yǒu miàntiáor ma?|Hôm nay quán có mì không?",
      "o": [
       "没有|méiyǒu",
       "有|yǒu",
       "有， 也 有 包子|yǒu, yě yǒu bāozi"
      ],
      "e": 2,
      "x": {
       "y": "Dòng 3 người phục vụ nói 今天没有面条儿，有包子和米饭.",
       "n": [
        "Quán nói hôm nay không có mì.",
        "Có bánh bao nhưng không có mì."
       ],
       "g": "有…吗？ hỏi có không. 今天没有… = hôm nay không có …."
      }
     },
     {
      "id": "b07-k1-c2",
      "q": "||Vì sao hai người gọi bánh bao?",
      "o": [
       "包子 很 好吃， 很 多 人 都 喜欢 吃|bāozi hěn hǎochī, hěn duō rén dōu xǐhuan chī",
       "包子 很 少|bāozi hěn shǎo",
       "他们 不 喜欢 米饭|tāmen bù xǐhuan mǐfàn"
      ],
      "e": 4,
      "x": {
       "y": "Không có mì (dòng 3); dòng 5 người phục vụ nói bánh bao 很好吃，很多人都喜欢吃, nên họ gọi bánh bao.",
       "n": [
        "Bài không nói bánh bao ít.",
        "Bài không nói họ không thích cơm."
       ],
       "g": "好吃 = ngon. 喜欢 + động từ: 喜欢吃 thích ăn."
      }
     },
     {
      "id": "b07-k1-c3",
      "q": "||Hai người gọi những món ăn gì?",
      "o": [
       "六 个 包子、 一 个 菜|liù ge bāozi, yí ge cài",
       "一 个 包子、 六 个 菜|yí ge bāozi, liù ge cài",
       "六 个 包子 和 米饭|liù ge bāozi hé mǐfàn"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6 nói 我们要六个包子、一个菜.",
       "n": [
        "Đảo ngược số lượng.",
        "Họ không gọi cơm."
       ],
       "g": "要 = muốn, gọi (món): 我们要六个包子."
      }
     },
     {
      "id": "b07-k1-c4",
      "q": "他 要 喝 什么？|tā yào hē shénme?|Người đi cùng uống gì?",
      "o": [
       "一 杯 水|yì bēi shuǐ",
       "一 杯 茶|yì bēi chá",
       "一 杯 牛奶|yì bēi niúnǎi"
      ],
      "e": 7,
      "x": {
       "y": "Dòng 8 nói 我要一杯茶，他要一杯水.",
       "n": [
        "Trà là của người đang gọi món.",
        "Bài không nhắc đến sữa."
       ],
       "g": "杯 là lượng từ của cốc, ly: 一杯茶, 一杯水."
      }
     }
    ]
   },
   {
    "id": "b07-k2",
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
    ],
    "qs": [
     {
      "id": "b07-k2-c1",
      "q": "||Lúc Đại Minh hỏi, Tiểu Văn đang làm gì?",
      "o": [
       "在 想 晚饭 吃 什么|zài xiǎng wǎnfàn chī shénme",
       "在 吃 晚饭|zài chī wǎnfàn",
       "在 喝 牛奶|zài hē niúnǎi"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2 nói 我在想晚饭吃什么呢.",
       "n": [
        "Hai bạn chưa ăn tối.",
        "Sữa là thứ Tiểu Văn uống buổi sáng (dòng 8)."
       ],
       "g": "在 + động từ + 呢 = đang làm gì."
      }
     },
     {
      "id": "b07-k2-c2",
      "q": "||Vì sao Đại Minh rủ đi ăn?",
      "o": [
       "他 饿 了， 也 很 渴|tā è le, yě hěn kě",
       "小文 饿 了|Xiǎo Wén è le",
       "他 想 喝 牛奶|tā xiǎng hē niúnǎi"
      ],
      "e": 2,
      "x": {
       "y": "Dòng 3 Đại Minh nói 我饿了，也很渴。我们去吃饭吧！",
       "n": [
        "Người nói đói là Đại Minh.",
        "Đại Minh hỏi Tiểu Văn có thích sữa không, không nói mình muốn uống."
       ],
       "g": "饿 đói, 渴 khát. 去 + động từ + 吧: rủ đi làm gì."
      }
     },
     {
      "id": "b07-k2-c3",
      "q": "小文 想 吃 什么？|Xiǎo Wén xiǎng chī shénme?|Tiểu Văn muốn ăn gì?",
      "o": [
       "菜 和 鸡蛋|cài hé jīdàn",
       "肉|ròu",
       "牛奶 和 鸡蛋|niúnǎi hé jīdàn"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6 nói 我不太喜欢吃肉，我想吃菜和鸡蛋.",
       "n": [
        "Tiểu Văn không thích thịt lắm, Đại Minh mới muốn ăn thịt.",
        "Sữa là đồ uống buổi sáng."
       ],
       "g": "不太 + động từ / tính từ = không … lắm."
      }
     },
     {
      "id": "b07-k2-c4",
      "q": "小文 早上 喝 了 什么？|Xiǎo Wén zǎoshang hē le shénme?|Buổi sáng Tiểu Văn uống gì?",
      "o": [
       "一 杯 牛奶|yì bēi niúnǎi",
       "一 杯 茶|yì bēi chá",
       "一 杯 水|yì bēi shuǐ"
      ],
      "e": 7,
      "x": {
       "y": "Dòng 8 nói 早上我喝了一杯牛奶.",
       "n": [
        "Bài này không nhắc đến trà.",
        "Bài này không nhắc đến nước."
       ],
       "g": "Động từ + 了: việc đã xảy ra: 喝了一杯牛奶."
      }
     }
    ]
   },
   {
    "id": "b07-k3",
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
    ],
    "qs": [
     {
      "id": "b07-k3-c1",
      "q": "这 个 杯子 多少 块？|zhè ge bēizi duōshao kuài?|Cái cốc đầu tiên giá bao nhiêu?",
      "o": [
       "三十八 块|sānshíbā kuài",
       "二十 块|èrshí kuài",
       "十八 块|shíbā kuài"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4 nói 三十八块.",
       "n": [
        "二十块 là giá cái kia (dòng 6).",
        "Bài không nhắc đến mười tám tệ."
       ],
       "g": "多少块？ hỏi giá. 这个 / 那个: cái này / cái kia."
      }
     },
     {
      "id": "b07-k3-c2",
      "q": "||Người mua mua cốc để làm gì?",
      "o": [
       "朋友 的 生日|péngyou de shēngrì",
       "买 的 人 喜欢 喝 茶|mǎi de rén xǐhuan hē chá",
       "买 的 人 没有 杯子|mǎi de rén méiyǒu bēizi"
      ],
      "e": 6,
      "x": {
       "y": "Dòng 7 nói 我朋友喜欢喝茶，一月五号是他的生日: mua tặng sinh nhật bạn.",
       "n": [
        "Người thích uống trà là bạn của người mua.",
        "Bài không nói người mua không có cốc."
       ],
       "g": "你买杯子做什么？ = cậu mua cốc làm gì? 生日 = sinh nhật."
      }
     },
     {
      "id": "b07-k3-c3",
      "q": "||Vì sao người bán khuyên mua cái 38 tệ?",
      "o": [
       "很 多 人 都 买 这 个|hěn duō rén dōu mǎi zhè ge",
       "这 个 二十 块|zhè ge èrshí kuài",
       "那 个 没有 了|nà ge méiyǒu le"
      ],
      "e": 7,
      "x": {
       "y": "Dòng 8 nói 那你买三十八块的吧，很多人都买这个.",
       "n": [
        "Hai mươi tệ là giá cái kia.",
        "Cái kia vẫn còn."
       ],
       "g": "那 đầu câu = vậy thì. 三十八块的 = cái 38 tệ (的 thay cho danh từ)."
      }
     },
     {
      "id": "b07-k3-c4",
      "q": "||Cuối cùng người mua chọn cái nào?",
      "o": [
       "三十八 块 的|sānshíbā kuài de",
       "二十 块 的|èrshí kuài de",
       "两 个 都 买|liǎng ge dōu mǎi"
      ],
      "e": 8,
      "x": {
       "y": "Dòng 9 nói 好，我要三十八块的.",
       "n": [
        "Người mua không chọn cái rẻ hơn.",
        "Người mua chỉ lấy một cái."
       ],
       "g": "我要… = tôi lấy …."
      }
     }
    ]
   },
   {
    "id": "b07-k4",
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
    ],
    "qs": [
     {
      "id": "b07-k4-c1",
      "q": "||Bữa sáng Tiểu Văn ăn gì?",
      "o": [
       "一 个 面包、 一 个 鸡蛋 和 一 杯 牛奶|yí ge miànbāo, yí ge jīdàn hé yì bēi niúnǎi",
       "米饭 和 菜|mǐfàn hé cài",
       "面条儿|miàntiáor"
      ],
      "e": 1,
      "x": {
       "y": "Câu 2 viết 我的早饭是一个面包、一个鸡蛋和一杯牛奶.",
       "n": [
        "Cơm là món Tiểu Văn thích ăn buổi trưa.",
        "Mì là món Đại Minh thích ăn buổi trưa."
       ],
       "g": "早饭 bữa sáng, 午饭 bữa trưa, 晚饭 bữa tối."
      }
     },
     {
      "id": "b07-k4-c2",
      "q": "大明 中午 喜欢 吃 什么？|Dàmíng zhōngwǔ xǐhuan chī shénme?|Buổi trưa Đại Minh thích ăn gì?",
      "o": [
       "面条儿|miàntiáor",
       "米饭|mǐfàn",
       "面包|miànbāo"
      ],
      "e": 2,
      "x": {
       "y": "Câu 3 viết 我喜欢吃米饭，他喜欢吃面条儿.",
       "n": [
        "Cơm là món Tiểu Văn thích.",
        "Bánh mì là bữa sáng của Tiểu Văn."
       ],
       "g": "我…，他… : so sánh hai người. 喜欢吃 = thích ăn."
      }
     },
     {
      "id": "b07-k4-c3",
      "q": "||Bữa tối Tiểu Văn ăn ở đâu?",
      "o": [
       "大明 奶奶 那儿|Dàmíng nǎinai nàr",
       "王 老师 那儿|Wáng lǎoshī nàr",
       "大明 那儿|Dàmíng nàr"
      ],
      "e": 4,
      "x": {
       "y": "Câu 5 viết 晚饭我在大明奶奶那儿吃.",
       "n": [
        "Bài không nhắc đến cô Vương.",
        "Tiểu Văn ăn ở chỗ bà nội của Đại Minh."
       ],
       "g": "在 + nơi chốn + động từ: 在大明奶奶那儿吃."
      }
     },
     {
      "id": "b07-k4-c4",
      "q": "||Thứ tự các việc trong ngày là gì?",
      "o": [
       "早饭、 午饭、 买 水果、 晚饭|zǎofàn, wǔfàn, mǎi shuǐguǒ, wǎnfàn",
       "早饭、 买 水果、 午饭、 晚饭|zǎofàn, mǎi shuǐguǒ, wǔfàn, wǎnfàn",
       "午饭、 早饭、 晚饭、 买 水果|wǔfàn, zǎofàn, wǎnfàn, mǎi shuǐguǒ"
      ],
      "e": 3,
      "x": {
       "y": "Câu 1 bữa sáng, câu 3 bữa trưa, câu 4 buổi chiều mua hoa quả, câu 5 bữa tối.",
       "n": [
        "Hoa quả mua vào buổi chiều, sau bữa trưa.",
        "Bữa sáng phải đến trước bữa trưa."
       ],
       "g": "Từ chỉ thời gian: 早上 → 中午 → 下午 → 晚上. 最后 = cuối cùng."
      }
     }
    ]
   }
  ]
 },
 "8": {
  "texts": [
   {
    "id": "b08-k1",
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
    ],
    "qs": [
     {
      "id": "b08-k1-c1",
      "q": "明天 有 考试 吗？|míngtiān yǒu kǎoshì ma?|Mai có thi không?",
      "o": [
       "没有 考试， 有 听写|méiyǒu kǎoshì, yǒu tīngxiě",
       "有 考试|yǒu kǎoshì",
       "没有 考试， 也 没有 听写|méiyǒu kǎoshì, yě méiyǒu tīngxiě"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2 Đại Minh nói 没有考试，有听写.",
       "n": [
        "Mai không có thi.",
        "Mai có nghe viết."
       ],
       "g": "考试 thi, kiểm tra; 听写 nghe viết."
      }
     },
     {
      "id": "b08-k1-c2",
      "q": "||Nghe viết bài nào?",
      "o": [
       "第 五 课 的 课文|dì wǔ kè de kèwén",
       "第 三十六 课|dì sānshíliù kè",
       "课本 第 五 页|kèběn dì wǔ yè"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4 nói 第五课的课文，在课本第三十六页.",
       "n": [
        "三十六 là số trang, không phải số bài.",
        "Bài 5 ở trang 36, không phải trang 5."
       ],
       "g": "第 + số: thứ tự. 课 bài học, 页 trang, 课本 sách giáo khoa."
      }
     },
     {
      "id": "b08-k1-c3",
      "q": "||Tiểu Văn không có sách giáo khoa thì làm thế nào?",
      "o": [
       "先 看 大明 的|xiān kàn Dàmíng de",
       "明天 不 去 上课|míngtiān bú qù shàngkè",
       "去 买 两 本|qù mǎi liǎng běn"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 5 Tiểu Văn định mua một quyển, dòng 6 Đại Minh nói 你先看我的吧.",
       "n": [
        "Bài không nói Tiểu Văn nghỉ học.",
        "Tiểu Văn định mua một quyển, không phải hai."
       ],
       "g": "先 = trước (tạm thời). 本 là lượng từ của sách: 一本."
      }
     },
     {
      "id": "b08-k1-c4",
      "q": "明天 几 点 下课？|míngtiān jǐ diǎn xiàkè?|Mai mấy giờ tan lớp?",
      "o": [
       "九 点 半|jiǔ diǎn bàn",
       "八 点|bā diǎn",
       "九 点|jiǔ diǎn"
      ],
      "e": 7,
      "x": {
       "y": "Dòng 8 nói 八点上课，九点半下课.",
       "n": [
        "八点 là giờ vào học.",
        "Tan lớp lúc chín rưỡi, không phải chín giờ đúng."
       ],
       "g": "上课 vào học, 下课 tan lớp."
      }
     }
    ]
   },
   {
    "id": "b08-k2",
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
    ],
    "qs": [
     {
      "id": "b08-k2-c1",
      "q": "妹妹 几 点 放学？|mèimei jǐ diǎn fàngxué?|Em gái tan học lúc mấy giờ?",
      "o": [
       "下午 四 点|xiàwǔ sì diǎn",
       "七 点 半|qī diǎn bàn",
       "下午 五 点|xiàwǔ wǔ diǎn"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2 nói 七点半上学，下午四点放学.",
       "n": [
        "七点半 là giờ đi học.",
        "Bài không nhắc đến năm giờ."
       ],
       "g": "上学 đi học, 放学 tan học."
      }
     },
     {
      "id": "b08-k2-c2",
      "q": "妹妹 的 班 有 多少 学生？|mèimei de bān yǒu duōshao xuésheng?|Lớp của em gái có bao nhiêu học sinh?",
      "o": [
       "四十 个|sìshí ge",
       "十 个|shí ge",
       "四 个|sì ge"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4 em gái nói 有四十个.",
       "n": [
        "Bài này không nhắc đến mười.",
        "Bốn mươi, không phải bốn."
       ],
       "g": "多少 dùng hỏi số lớn (từ 10 trở lên)."
      }
     },
     {
      "id": "b08-k2-c3",
      "q": "||Vì sao em gái không vui về ngày mai?",
      "o": [
       "明天 有 听写， 她 不 喜欢 听写|míngtiān yǒu tīngxiě, tā bù xǐhuan tīngxiě",
       "她 星期 五 考试|tā xīngqī wǔ kǎoshì",
       "她 不 想 上学|tā bù xiǎng shàngxué"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6 nói 我明天有听写，我不喜欢听写！",
       "n": [
        "Thứ Sáu là ngày thi của chị (dòng 5).",
        "Em không nói không muốn đi học."
       ],
       "g": "不喜欢 + danh từ / động từ: không thích."
      }
     },
     {
      "id": "b08-k2-c4",
      "q": "||Chị định giúp em thế nào?",
      "o": [
       "教 她|jiāo tā",
       "和 她 上学|hé tā shàngxué",
       "买 课本|mǎi kèběn"
      ],
      "e": 6,
      "x": {
       "y": "Dòng 7 nói 我教你吧！, dòng 8 em gái đáp 太好了！",
       "n": [
        "Bài không nói chị đi học cùng em.",
        "Bài không nói mua sách."
       ],
       "g": "教 + người = dạy ai. 太好了 = tuyệt quá."
      }
     }
    ]
   },
   {
    "id": "b08-k3",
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
    ],
    "qs": [
     {
      "id": "b08-k3-c1",
      "q": "学院 有 多少 学生？|xuéyuàn yǒu duōshao xuésheng?|Học viện có bao nhiêu sinh viên?",
      "o": [
       "八百 个|bābǎi ge",
       "十 个|shí ge",
       "一百 个|yìbǎi ge"
      ],
      "e": 1,
      "x": {
       "y": "Câu 2 viết 我们学院有八百个学生.",
       "n": [
        "十个 là số sinh viên của lớp.",
        "Bài không nhắc đến một trăm."
       ],
       "g": "百 = trăm: 八百."
      }
     },
     {
      "id": "b08-k3-c2",
      "q": "||Trong trường còn có những trường nào?",
      "o": [
       "一 个 中学 和 一 个 小学|yí ge zhōngxué hé yí ge xiǎoxué",
       "两 个 大学|liǎng ge dàxué",
       "一 个 中学|yí ge zhōngxué"
      ],
      "e": 3,
      "x": {
       "y": "Câu 4 viết 我们学校有一个中学和一个小学.",
       "n": [
        "Bài không nói có hai trường đại học.",
        "Còn có cả một trường tiểu học."
       ],
       "g": "中学 trung học, 小学 tiểu học, 大学 đại học."
      }
     },
     {
      "id": "b08-k3-c3",
      "q": "||Buổi chiều có học không?",
      "o": [
       "有时 有 课|yǒushí yǒu kè",
       "都 有 课|dōu yǒu kè",
       "没有 课|méiyǒu kè"
      ],
      "e": 4,
      "x": {
       "y": "Câu 5 viết 下午有时有课.",
       "n": [
        "Không phải chiều nào cũng có tiết.",
        "Có những buổi chiều có tiết."
       ],
       "g": "有时 = có khi, có lúc."
      }
     },
     {
      "id": "b08-k3-c4",
      "q": "||Tan học Tiểu Văn thích làm gì?",
      "o": [
       "去 买 书|qù mǎi shū",
       "去 中学|qù zhōngxué",
       "去 上课|qù shàngkè"
      ],
      "e": 5,
      "x": {
       "y": "Câu 6 viết 下课了，我喜欢去买书.",
       "n": [
        "Trường trung học là nơi học sinh trung học học (câu 4).",
        "Tan học thì không đi học nữa."
       ],
       "g": "去 + động từ: đi làm gì: 去买书."
      }
     }
    ]
   },
   {
    "id": "b08-k4",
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
    ],
    "qs": [
     {
      "id": "b08-k4-c1",
      "q": "大明 买 了 几 本 书？|Dàmíng mǎi le jǐ běn shū?|Đại Minh mua mấy quyển sách?",
      "o": [
       "两 本|liǎng běn",
       "三 本|sān běn",
       "一 本|yì běn"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2 nói 我买了两本书、一个书包和三个本子.",
       "n": [
        "Ba là số quyển vở.",
        "Một quyển trong số đó là của Đại Minh (dòng 6)."
       ],
       "g": "Lượng từ: 本 (sách, vở), 个 (cặp)."
      }
     },
     {
      "id": "b08-k4-c2",
      "q": "书包 是 谁 的？|shūbāo shì shéi de?|Cặp sách là của ai?",
      "o": [
       "大明 妹妹 的|Dàmíng mèimei de",
       "大明 的|Dàmíng de",
       "小文 的|Xiǎo Wén de"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4 nói 不是，是我妹妹的.",
       "n": [
        "Đại Minh nói không phải của mình.",
        "Tiểu Văn được tặng một quyển sách, không phải cặp."
       ],
       "g": "是…的 chỉ người sở hữu: 是我妹妹的."
      }
     },
     {
      "id": "b08-k4-c3",
      "q": "||Vì sao Đại Minh mua cặp sách?",
      "o": [
       "后天 是 妹妹 的 生日|hòutiān shì mèimei de shēngrì",
       "他 没有 书包|tā méiyǒu shūbāo",
       "妹妹 明天 上学|mèimei míngtiān shàngxué"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4 nói 后天是她的生日: cặp là quà sinh nhật em gái.",
       "n": [
        "Cặp không phải của Đại Minh.",
        "Bài không nói chuyện đi học ngày mai."
       ],
       "g": "后天 = ngày kia."
      }
     },
     {
      "id": "b08-k4-c4",
      "q": "这 本 书 有 多少 页？|zhè běn shū yǒu duōshao yè?|Quyển sách tặng Tiểu Văn có bao nhiêu trang?",
      "o": [
       "三百 页|sānbǎi yè",
       "三十六 页|sānshíliù yè",
       "一百 页|yìbǎi yè"
      ],
      "e": 7,
      "x": {
       "y": "Dòng 8 nói 三百页.",
       "n": [
        "Bài này không nhắc đến 36.",
        "Bài không nhắc đến một trăm."
       ],
       "g": "页 = trang. 有多少页？ = có bao nhiêu trang?"
      }
     }
    ]
   }
  ]
 },
 "9": {
  "texts": [
   {
    "id": "b09-k1",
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
    ],
    "qs": [
     {
      "id": "b09-k1-c1",
      "q": "小文 会 写 多少 汉字？|Xiǎo Wén huì xiě duōshao hànzì?|Tiểu Văn biết viết bao nhiêu chữ Hán?",
      "o": [
       "三百 个|sānbǎi ge",
       "一百 个|yìbǎi ge",
       "三十 个|sānshí ge"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2 nói 会。我会写三百个汉字.",
       "n": [
        "Bài không nhắc đến một trăm.",
        "Ba trăm, không phải ba mươi."
       ],
       "g": "会 + động từ = biết (làm được nhờ học)."
      }
     },
     {
      "id": "b09-k1-c2",
      "q": "小文 学 汉语 几 年 了？|Xiǎo Wén xué Hànyǔ jǐ nián le?|Tiểu Văn học tiếng Hán được mấy năm rồi?",
      "o": [
       "两 年|liǎng nián",
       "一 年 半|yì nián bàn",
       "半 年|bàn nián"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4 nói 两年了: một năm rưỡi ở Việt Nam và nửa năm ở đây.",
       "n": [
        "一年半 chỉ là thời gian học ở Việt Nam.",
        "半年 chỉ là thời gian học ở đây."
       ],
       "g": "Động từ + thời gian + 了: đã … được bao lâu: 学了一年半."
      }
     },
     {
      "id": "b09-k1-c3",
      "q": "||Vì sao bà dạy Tiểu Văn?",
      "o": [
       "小文 不 会 读 这 个 字|Xiǎo Wén bú huì dú zhè ge zì",
       "小文 不 会 写 汉字|Xiǎo Wén bú huì xiě hànzì",
       "小文 忘 了 这 个 字|Xiǎo Wén wàng le zhè ge zì"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6 Tiểu Văn nói 这个字我不会读, dòng 7 bà nói 我教你.",
       "n": [
        "Tiểu Văn biết viết 300 chữ.",
        "Tiểu Văn chưa học chữ này, không phải quên."
       ],
       "g": "能 = có thể; 会 = biết. 你能读这个字吗？"
      }
     },
     {
      "id": "b09-k1-c4",
      "q": "||Cuối cùng Tiểu Văn thế nào?",
      "o": [
       "记住 了|jìzhù le",
       "忘 了|wàng le",
       "不 想 学|bù xiǎng xué"
      ],
      "e": 7,
      "x": {
       "y": "Dòng 8 nói 谢谢奶奶！我记住了.",
       "n": [
        "Ngược với 记住.",
        "Tiểu Văn cảm ơn bà và nhớ được chữ."
       ],
       "g": "记住 = nhớ được, 忘 = quên."
      }
     }
    ]
   },
   {
    "id": "b09-k2",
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
    ],
    "qs": [
     {
      "id": "b09-k2-c1",
      "q": "||Học sinh hỏi cô điều gì?",
      "o": [
       "这 个 字 怎么 读|zhè ge zì zěnme dú",
       "这 个 字 怎么 写|zhè ge zì zěnme xiě",
       "这 个 字 我们 学 了 吗|zhè ge zì wǒmen xué le ma"
      ],
      "e": 0,
      "x": {
       "y": "Dòng 1 hỏi 王老师，这个字怎么读？",
       "n": [
        "Học sinh vẫn nhớ cách viết (dòng 5).",
        "Câu 我们学了 là cô nói (dòng 2)."
       ],
       "g": "怎么 + động từ = làm thế nào: 怎么读, 怎么写."
      }
     },
     {
      "id": "b09-k2-c2",
      "q": "||Học sinh còn nhớ gì về chữ này?",
      "o": [
       "记得 怎么 写|jìde zěnme xiě",
       "记得 怎么 读|jìde zěnme dú",
       "都 不 记得|dōu bú jìde"
      ],
      "e": 4,
      "x": {
       "y": "Dòng 4 cô hỏi, dòng 5 học sinh nói 记得，我会写.",
       "n": [
        "Học sinh quên cách đọc.",
        "Học sinh vẫn nhớ cách viết."
       ],
       "g": "记得 = còn nhớ; 忘记 = quên."
      }
     },
     {
      "id": "b09-k2-c3",
      "q": "||Cô bảo học sinh làm gì?",
      "o": [
       "写 三 次， 读 三 次|xiě sān cì, dú sān cì",
       "写 一 次|xiě yí cì",
       "读 三 次|dú sān cì"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6 cô nói 你试试：写三次，读三次.",
       "n": [
        "Cô bảo viết ba lần.",
        "Còn phải viết ba lần nữa."
       ],
       "g": "Động từ + số + 次 = làm mấy lần."
      }
     },
     {
      "id": "b09-k2-c4",
      "q": "||Cô nhận xét học sinh thế nào?",
      "o": [
       "学习 很 认真|xuéxí hěn rènzhēn",
       "不 认真|bú rènzhēn",
       "忘 了 很 多 字|wàng le hěn duō zì"
      ],
      "e": 7,
      "x": {
       "y": "Dòng 8 cô nói 很好！你学习很认真.",
       "n": [
        "Ngược với lời cô.",
        "Học sinh chỉ quên cách đọc một chữ."
       ],
       "g": "认真 = chăm chỉ, cẩn thận."
      }
     }
    ]
   },
   {
    "id": "b09-k3",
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
    ],
    "qs": [
     {
      "id": "b09-k3-c1",
      "q": "小文 学 什么 外语？|Xiǎo Wén xué shénme wàiyǔ?|Tiểu Văn học ngoại ngữ gì?",
      "o": [
       "中文|Zhōngwén",
       "越南 话|Yuènán huà",
       "不 学 外语|bù xué wàiyǔ"
      ],
      "e": 0,
      "x": {
       "y": "Câu 1 viết 我们学院的学生都学外语，我学中文.",
       "n": [
        "Tiếng Việt là tiếng mẹ đẻ của Tiểu Văn.",
        "Sinh viên học viện đều học ngoại ngữ."
       ],
       "g": "外语 = ngoại ngữ. 中文 / 汉语 = tiếng Trung."
      }
     },
     {
      "id": "b09-k3-c2",
      "q": "||Trong giờ học cô Vương nói tiếng gì?",
      "o": [
       "汉语|Hànyǔ",
       "越南 话|Yuènán huà",
       "不 说话|bù shuōhuà"
      ],
      "e": 1,
      "x": {
       "y": "Câu 2 viết 王老师上课的时候说汉语.",
       "n": [
        "Bài không nói cô nói tiếng Việt.",
        "Cô có nói, và Tiểu Văn hiểu hết."
       ],
       "g": "…的时候 = lúc …. 明白 = hiểu."
      }
     },
     {
      "id": "b09-k3-c3",
      "q": "||Trong giờ học không được làm gì?",
      "o": [
       "和 同学 说话|hé tóngxué shuōhuà",
       "回答 老师|huídá lǎoshī",
       "写 汉字|xiě hànzì"
      ],
      "e": 3,
      "x": {
       "y": "Câu 4 viết 上课的时候不能和同学说话.",
       "n": [
        "Cô hỏi thì học sinh trả lời (câu 3).",
        "Cô dạy chữ Hán, học sinh viết chữ."
       ],
       "g": "不能 = không được, không thể."
      }
     },
     {
      "id": "b09-k3-c4",
      "q": "||Vì sao Tiểu Văn viết mỗi chữ ba lần?",
      "o": [
       "不 想 忘记 学 的 字|bù xiǎng wàngjì xué de zì",
       "老师 不 认真|lǎoshī bú rènzhēn",
       "她 不 会 写|tā bú huì xiě"
      ],
      "e": 6,
      "x": {
       "y": "Câu 6 nói viết ba lần, đọc ba lần; câu 7 nói lý do: 不想忘记学的字.",
       "n": [
        "Bài không nói cô giáo không chăm chỉ.",
        "Tiểu Văn biết viết."
       ],
       "g": "学的字 = chữ đã học (động từ + 的 + danh từ)."
      }
     }
    ]
   },
   {
    "id": "b09-k4",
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
    ],
    "qs": [
     {
      "id": "b09-k4-c1",
      "q": "小文 会 说 什么 外语？|Xiǎo Wén huì shuō shénme wàiyǔ?|Tiểu Văn biết nói ngoại ngữ nào?",
      "o": [
       "中文|Zhōngwén",
       "越南 话|Yuènán huà",
       "不 会 说 外语|bú huì shuō wàiyǔ"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2 Tiểu Văn nói 我会说中文.",
       "n": [
        "Tiếng Việt là tiếng của Tiểu Văn, không phải ngoại ngữ.",
        "Tiểu Văn biết tiếng Trung."
       ],
       "g": "会说 + ngôn ngữ = biết nói tiếng …."
      }
     },
     {
      "id": "b09-k4-c2",
      "q": "||Đại Minh muốn học gì?",
      "o": [
       "越南 话|Yuènán huà",
       "中文|Zhōngwén",
       "汉字|hànzì"
      ],
      "e": 2,
      "x": {
       "y": "Dòng 3 Đại Minh nói 我想学越南话，你能教我吗？",
       "n": [
        "Đại Minh là người Trung Quốc, đã biết tiếng Trung.",
        "Đại Minh đã biết chữ Hán."
       ],
       "g": "想 + động từ = muốn. 能 + động từ = có thể."
      }
     },
     {
      "id": "b09-k4-c3",
      "q": "||Chiều thứ Bảy Tiểu Văn có rảnh không?",
      "o": [
       "不 能， 她 有 课|bù néng, tā yǒu kè",
       "能|néng",
       "她 有 时间|tā yǒu shíjiān"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6 nói 星期六下午我不能，我有课.",
       "n": [
        "Tiểu Văn nói không được.",
        "Tiểu Văn có giờ học, không rảnh."
       ],
       "g": "不能 + lý do: 不能，我有课."
      }
     },
     {
      "id": "b09-k4-c4",
      "q": "||Cuối cùng hai bạn hẹn học lúc nào?",
      "o": [
       "星期天 上午 九 点|xīngqītiān shàngwǔ jiǔ diǎn",
       "星期 六 下午|xīngqī liù xiàwǔ",
       "星期天 下午|xīngqītiān xiàwǔ"
      ],
      "e": 7,
      "x": {
       "y": "Dòng 8 nói 星期天上午九点.",
       "n": [
        "Chiều thứ Bảy Tiểu Văn có giờ học.",
        "Hẹn buổi sáng, không phải buổi chiều."
       ],
       "g": "星期天 = Chủ nhật."
      }
     }
    ]
   }
  ]
 },
 "10": {
  "texts": [
   {
    "id": "b10-k1",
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
    ],
    "qs": [
     {
      "id": "b10-k1-c1",
      "q": "小文 住 在 哪里？|Xiǎo Wén zhù zài nǎlǐ?|Tiểu Văn ở đâu?",
      "o": [
       "学校|xuéxiào",
       "大明 家|Dàmíng jiā",
       "越南|Yuènán"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2 nói 我住在学校，那是我住的楼.",
       "n": [
        "Bài không nói Tiểu Văn ở nhà Đại Minh.",
        "Tiểu Văn đang ở bên này, mẹ sang thăm."
       ],
       "g": "住在 + nơi chốn = sống ở đâu. 哪里 = 哪儿."
      }
     },
     {
      "id": "b10-k1-c2",
      "q": "小文 的 房间 在 几 楼？|Xiǎo Wén de fángjiān zài jǐ lóu?|Phòng Tiểu Văn ở tầng mấy?",
      "o": [
       "五 楼|wǔ lóu",
       "一 楼|yī lóu",
       "三 楼|sān lóu"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4 nói 在五楼.",
       "n": [
        "Bài này không nhắc đến tầng một.",
        "Bài này không nhắc đến tầng ba."
       ],
       "g": "几楼？ = tầng mấy? Số + 楼: 五楼."
      }
     },
     {
      "id": "b10-k1-c3",
      "q": "||Trong phòng có gì?",
      "o": [
       "一 个 电脑|yí ge diànnǎo",
       "一 个 电视|yí ge diànshì",
       "电视 和 电脑|diànshì hé diànnǎo"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6 nói 没有电视，有一个电脑.",
       "n": [
        "Phòng không có ti vi.",
        "Chỉ có máy tính."
       ],
       "g": "没有…，有… = không có …, có …."
      }
     },
     {
      "id": "b10-k1-c4",
      "q": "洗手间 在 哪里？|xǐshǒujiān zài nǎlǐ?|Nhà vệ sinh ở đâu?",
      "o": [
       "门口 那 间|ménkǒu nà jiān",
       "一 楼|yī lóu",
       "没有 洗手间|méiyǒu xǐshǒujiān"
      ],
      "e": 7,
      "x": {
       "y": "Dòng 8 nói 在这里，门口那间.",
       "n": [
        "Phòng ở tầng năm, nhà vệ sinh ở ngay trong phòng.",
        "Có nhà vệ sinh ngay cạnh cửa."
       ],
       "g": "间 là lượng từ của phòng. 门口 = cửa ra vào."
      }
     }
    ]
   },
   {
    "id": "b10-k2",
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
    ],
    "qs": [
     {
      "id": "b10-k2-c1",
      "q": "||Đại Minh định làm gì?",
      "o": [
       "和 小文 去 买 东西|hé Xiǎo Wén qù mǎi dōngxi",
       "一 个 人 去 学校|yí ge rén qù xuéxiào",
       "和 妈妈 去 买 东西|hé māma qù mǎi dōngxi"
      ],
      "e": 4,
      "x": {
       "y": "Dòng 5 nói 我和小文去买东西，我要打电话.",
       "n": [
        "Đại Minh đi cùng Tiểu Văn, không đi trường.",
        "Đại Minh đi với Tiểu Văn, không phải với mẹ."
       ],
       "g": "买东西 = mua đồ, đi mua sắm."
      }
     },
     {
      "id": "b10-k2-c2",
      "q": "钱包 在 哪儿？|qiánbāo zài nǎr?|Ví ở đâu?",
      "o": [
       "在 门口|zài ménkǒu",
       "在 楼上|zài lóushàng",
       "不 在 家里|bú zài jiālǐ"
      ],
      "e": 2,
      "x": {
       "y": "Dòng 2 mẹ bảo xem áo ở cửa, dòng 3 Đại Minh thấy 钱包在，钱也在.",
       "n": [
        "Trên lầu là điện thoại.",
        "Ví vẫn ở nhà."
       ],
       "g": "在 = có ở đó: 钱包在 (ví còn đây)."
      }
     },
     {
      "id": "b10-k2-c3",
      "q": "||Vì sao không dùng được điện thoại trên lầu?",
      "o": [
       "手机 没有 电 了|shǒujī méiyǒu diàn le",
       "手机 不 在 家|shǒujī bú zài jiā",
       "没有 钱|méiyǒu qián"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6 mẹ nói 楼上的手机没有电了.",
       "n": [
        "Điện thoại vẫn ở nhà, trên lầu.",
        "Đại Minh có tiền (dòng 3)."
       ],
       "g": "电 = điện. 没有电了 = hết pin rồi."
      }
     },
     {
      "id": "b10-k2-c4",
      "q": "||Cuối cùng Đại Minh gọi điện bằng gì?",
      "o": [
       "家里 的 电话|jiālǐ de diànhuà",
       "楼上 的 手机|lóushàng de shǒujī",
       "妈妈 的 手机|māma de shǒujī"
      ],
      "e": 7,
      "x": {
       "y": "Dòng 8 mẹ nói 家里有电话，这里！",
       "n": [
        "Điện thoại di động đã hết pin.",
        "Bài không nhắc đến điện thoại của mẹ."
       ],
       "g": "电话 điện thoại (bàn), 手机 điện thoại di động."
      }
     }
    ]
   },
   {
    "id": "b10-k3",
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
    ],
    "qs": [
     {
      "id": "b10-k3-c1",
      "q": "大明 家 在 几 楼？|Dàmíng jiā zài jǐ lóu?|Nhà Đại Minh ở tầng mấy?",
      "o": [
       "三 楼|sān lóu",
       "五 楼|wǔ lóu",
       "一 楼|yī lóu"
      ],
      "e": 0,
      "x": {
       "y": "Câu 1 viết 我家在三楼.",
       "n": [
        "Bài này không nhắc đến tầng năm.",
        "Bài này không nhắc đến tầng một."
       ],
       "g": "家 = nhà. 在 + số + 楼."
      }
     },
     {
      "id": "b10-k3-c2",
      "q": "||Ông bà Đại Minh ở đâu?",
      "o": [
       "楼下|lóuxià",
       "三 楼|sān lóu",
       "越南|Yuènán"
      ],
      "e": 2,
      "x": {
       "y": "Câu 3 viết 爷爷奶奶不住在这里，他们住在楼下.",
       "n": [
        "Tầng ba là nhà Đại Minh, ông bà không ở đó.",
        "Bài không nhắc đến Việt Nam."
       ],
       "g": "楼上 tầng trên, 楼下 tầng dưới."
      }
     },
     {
      "id": "b10-k3-c3",
      "q": "||Phòng Đại Minh không có gì?",
      "o": [
       "电视|diànshì",
       "电脑|diànnǎo",
       "床|chuáng"
      ],
      "e": 3,
      "x": {
       "y": "Câu 4 viết 我的房间有床、桌子和电脑，没有电视.",
       "n": [
        "Phòng có máy tính.",
        "Phòng có giường."
       ],
       "g": "Liệt kê: A、B 和 C."
      }
     },
     {
      "id": "b10-k3-c4",
      "q": "||Đại Minh giặt quần áo khi nào?",
      "o": [
       "星期天|xīngqītiān",
       "星期 一|xīngqī yī",
       "星期 六|xīngqī liù"
      ],
      "e": 5,
      "x": {
       "y": "Câu 6 viết 星期天我在家洗衣服，星期一穿.",
       "n": [
        "Thứ Hai là ngày mặc.",
        "Bài không nhắc đến thứ Bảy."
       ],
       "g": "洗衣服 = giặt quần áo, 穿 = mặc."
      }
     }
    ]
   },
   {
    "id": "b10-k4",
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
    ],
    "qs": [
     {
      "id": "b10-k4-c1",
      "q": "小文 在 哪里？|Xiǎo Wén zài nǎlǐ?|Lúc gọi điện Tiểu Văn ở đâu?",
      "o": [
       "在 大明 家里|zài Dàmíng jiālǐ",
       "在 学校|zài xuéxiào",
       "在 越南|zài Yuènán"
      ],
      "e": 2,
      "x": {
       "y": "Dòng 3 nói 我在大明家里.",
       "n": [
        "Lúc đó Tiểu Văn không ở trường.",
        "Mẹ Tiểu Văn mới ở Việt Nam."
       ],
       "g": "你在哪里？ = con đang ở đâu?"
      }
     },
     {
      "id": "b10-k4-c2",
      "q": "||Hôm nay là ngày gì?",
      "o": [
       "大明 的 生日|Dàmíng de shēngrì",
       "小文 的 生日|Xiǎo Wén de shēngrì",
       "新年|xīnnián"
      ],
      "e": 4,
      "x": {
       "y": "Dòng 5 nói 今天是大明的生日，我们在吃饭.",
       "n": [
        "Bài này không nói đến sinh nhật Tiểu Văn.",
        "Bài không nói đến năm mới."
       ],
       "g": "在 + động từ = đang: 我们在吃饭."
      }
     },
     {
      "id": "b10-k4-c3",
      "q": "||Mẹ lo chuyện gì?",
      "o": [
       "钱 和 衣服|qián hé yīfu",
       "电脑|diànnǎo",
       "学习|xuéxí"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6 mẹ hỏi 你有钱吗？衣服多不多？",
       "n": [
        "Bài không nhắc đến máy tính.",
        "Mẹ không hỏi chuyện học."
       ],
       "g": "Câu hỏi chính phản với tính từ: 多不多？ = có nhiều không?"
      }
     },
     {
      "id": "b10-k4-c4",
      "q": "||Vì sao Tiểu Văn hẹn tối gọi lại?",
      "o": [
       "手机 没有 电 了|shǒujī méiyǒu diàn le",
       "她 没有 钱|tā méiyǒu qián",
       "她 在 学校|tā zài xuéxiào"
      ],
      "e": 6,
      "x": {
       "y": "Dòng 7 nói 我的手机没有电了，晚上打电话，好吗？",
       "n": [
        "Tiểu Văn nói mình có tiền.",
        "Tiểu Văn đang ở nhà Đại Minh."
       ],
       "g": "打电话 = gọi điện."
      }
     }
    ]
   }
  ]
 },
 "11": {
  "texts": [
   {
    "id": "b11-k1",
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
    ],
    "qs": [
     {
      "id": "b11-k1-c1",
      "q": "王 老师 的 房间 在 哪儿？|Wáng lǎoshī de fángjiān zài nǎr?|Phòng cô Vương ở đâu?",
      "o": [
       "二 楼 左边 第 一 个|èr lóu zuǒbian dì yī ge",
       "二 楼 右边|èr lóu yòubian",
       "一 楼 门 的 旁边|yī lóu mén de pángbiān"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4 nói 你上二楼，左边第一个房间是王老师的.",
       "n": [
        "Bên phải không phải phòng cô.",
        "Cạnh cửa tầng một là nhà vệ sinh."
       ],
       "g": "Phương vị: 左边 bên trái, 右边 bên phải, 旁边 bên cạnh."
      }
     },
     {
      "id": "b11-k1-c2",
      "q": "||这边 ở dòng 3 là bên nào?",
      "o": [
       "右边|yòubian",
       "左边|zuǒbian",
       "外边|wàibian"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4 nói 不是，这边是右边.",
       "n": [
        "Phòng cô Vương mới ở bên trái.",
        "Bài không nói đến bên ngoài ở đây."
       ],
       "g": "这边 bên này, 那边 bên kia."
      }
     },
     {
      "id": "b11-k1-c3",
      "q": "洗手间 在 哪儿？|xǐshǒujiān zài nǎr?|Nhà vệ sinh ở đâu?",
      "o": [
       "一 楼， 门 的 旁边|yī lóu, mén de pángbiān",
       "二 楼 左边|èr lóu zuǒbian",
       "二 楼 右边|èr lóu yòubian"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6 nói 在一楼，门的旁边.",
       "n": [
        "Tầng hai bên trái là phòng cô Vương.",
        "Bài không nói nhà vệ sinh ở tầng hai."
       ],
       "g": "Danh từ + 的 + phương vị: 门的旁边."
      }
     },
     {
      "id": "b11-k1-c4",
      "q": "||Nhà vệ sinh ở cạnh cửa nào?",
      "o": [
       "里边 这 个 门|lǐbian zhè ge mén",
       "外边 那 个 门|wàibian nà ge mén",
       "二 楼 的 门|èr lóu de mén"
      ],
      "e": 7,
      "x": {
       "y": "Dòng 8 nói 不是，是里边这个门.",
       "n": [
        "Dòng 8 nói không phải cửa ngoài.",
        "Nhà vệ sinh ở tầng một."
       ],
       "g": "里边 bên trong, 外边 bên ngoài."
      }
     }
    ]
   },
   {
    "id": "b11-k2",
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
    ],
    "qs": [
     {
      "id": "b11-k2-c1",
      "q": "桌子 下边 的 手机 是 谁 的？|zhuōzi xiàbian de shǒujī shì shéi de?|Điện thoại dưới gầm bàn là của ai?",
      "o": [
       "大明 的|Dàmíng de",
       "小文 的|Xiǎo Wén de",
       "王 老师 的|Wáng lǎoshī de"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 3 nói không phải của mình, dòng 4 Đại Minh nói 那是我的！",
       "n": [
        "Tiểu Văn nói 不是我的 (dòng 3).",
        "Bài không nhắc đến cô Vương."
       ],
       "g": "下边 phía dưới, 上边 phía trên."
      }
     },
     {
      "id": "b11-k2-c2",
      "q": "||Điện thoại của Tiểu Văn có ở trong cặp không?",
      "o": [
       "没有|méiyǒu",
       "有|yǒu",
       "有 两 个|yǒu liǎng ge"
      ],
      "e": 4,
      "x": {
       "y": "Dòng 5 nói 书包里也没有.",
       "n": [
        "Dòng 5 nói không có.",
        "Trong cặp không có cái nào."
       ],
       "g": "Danh từ + 里 = trong …: 书包里."
      }
     },
     {
      "id": "b11-k2-c3",
      "q": "||Cuối cùng điện thoại của Tiểu Văn ở đâu?",
      "o": [
       "衣服 下边|yīfu xiàbian",
       "桌子 下边|zhuōzi xiàbian",
       "书包 里|shūbāo li"
      ],
      "e": 6,
      "x": {
       "y": "Dòng 7 nói 在这里！在衣服下边.",
       "n": [
        "Dưới bàn là điện thoại của Đại Minh.",
        "Trong cặp không có."
       ],
       "g": "中间 = ở giữa. 在 + nơi chốn: 在衣服下边."
      }
     },
     {
      "id": "b11-k2-c4",
      "q": "||Câu cuối của Đại Minh có ý gì?",
      "o": [
       "两 个 人 的 手机 都 在 下边|liǎng ge rén de shǒujī dōu zài xiàbian",
       "两 个 手机 都 在 桌子 上边|liǎng ge shǒujī dōu zài zhuōzi shàngbian",
       "大明 没有 手机|Dàmíng méiyǒu shǒujī"
      ],
      "e": 7,
      "x": {
       "y": "Dòng 8 nói 我们的手机都在下边: một cái dưới bàn, một cái dưới quần áo.",
       "n": [
        "Không có cái nào ở trên bàn (dòng 1).",
        "Đại Minh có điện thoại, ở dưới bàn."
       ],
       "g": "都 = đều: 我们的手机都在下边."
      }
     }
    ]
   },
   {
    "id": "b11-k3",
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
    ],
    "qs": [
     {
      "id": "b11-k3-c1",
      "q": "||Phía sau trường là gì?",
      "o": [
       "小文 住 的 楼|Xiǎo Wén zhù de lóu",
       "教学楼|jiàoxuélóu",
       "小学|xiǎoxué"
      ],
      "e": 1,
      "x": {
       "y": "Câu 2 viết 前边是教学楼，后边是我住的楼.",
       "n": [
        "Giảng đường ở phía trước.",
        "Trường tiểu học ở phía tây giảng đường (câu 3)."
       ],
       "g": "前边 phía trước, 后边 phía sau. 我住的楼 = tòa nhà tôi ở."
      }
     },
     {
      "id": "b11-k3-c2",
      "q": "教学楼 的 西边 是 什么？|jiàoxuélóu de xībian shì shénme?|Phía tây giảng đường là gì?",
      "o": [
       "小学|xiǎoxué",
       "中学|zhōngxué",
       "洗手间|xǐshǒujiān"
      ],
      "e": 2,
      "x": {
       "y": "Câu 3 viết 东边是一个中学，西边是一个小学.",
       "n": [
        "Trường trung học ở phía đông.",
        "Nhà vệ sinh ở trong giảng đường (câu 5)."
       ],
       "g": "东边 đông, 西边 tây, 南边 nam, 北边 bắc."
      }
     },
     {
      "id": "b11-k3-c3",
      "q": "||Cổng nào đông người?",
      "o": [
       "南边 的 门|nánbian de mén",
       "北边 的 门|běibian de mén",
       "东边 的 门|dōngbian de mén"
      ],
      "e": 3,
      "x": {
       "y": "Câu 4 viết 南边的门人很多.",
       "n": [
        "Phía bắc cũng có cổng nhưng bài không nói đông người.",
        "Bài không nói có cổng phía đông."
       ],
       "g": "Danh từ + 的 + danh từ: 南边的门."
      }
     },
     {
      "id": "b11-k3-c4",
      "q": "||Phòng cô Vương ở bên nào của lớp Tiểu Văn?",
      "o": [
       "左边|zuǒbian",
       "右边|yòubian",
       "后边|hòubian"
      ],
      "e": 4,
      "x": {
       "y": "Câu 5 viết 左边是王老师的房间，右边是洗手间.",
       "n": [
        "Bên phải là nhà vệ sinh.",
        "Bài không nói đến phía sau lớp."
       ],
       "g": "左边是…，右边是… : mô tả vị trí."
      }
     }
    ]
   },
   {
    "id": "b11-k4",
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
    ],
    "qs": [
     {
      "id": "b11-k4-c1",
      "q": "||Vì sao hai người ăn ở ngoài?",
      "o": [
       "里边 人 很 多|lǐbian rén hěn duō",
       "外边 人 很 多|wàibian rén hěn duō",
       "里边 没有 桌子|lǐbian méiyǒu zhuōzi"
      ],
      "e": 0,
      "x": {
       "y": "Dòng 1 nói 里边人很多，我们在外边吃吧.",
       "n": [
        "Bên ngoài mới vắng.",
        "Bài không nói bên trong không có bàn."
       ],
       "g": "在 + nơi chốn + động từ: 在外边吃."
      }
     },
     {
      "id": "b11-k4-c2",
      "q": "||Hai người ngồi bàn nào?",
      "o": [
       "左边 的|zuǒbian de",
       "中间 的|zhōngjiān de",
       "右边 的|yòubian de"
      ],
      "e": 4,
      "x": {
       "y": "Dòng 4 nói bàn bên trái 没有人, dòng 5 nói 我们去左边.",
       "n": [
        "Bàn giữa đã có người (dòng 4).",
        "Bài không nhắc đến bàn bên phải."
       ],
       "g": "的 thay danh từ: 左边的 = cái (bàn) bên trái."
      }
     },
     {
      "id": "b11-k4-c3",
      "q": "王 老师 后边 的 人 是 谁？|Wáng lǎoshī hòubian de rén shì shéi?|Người phía sau cô Vương là ai?",
      "o": [
       "她 的 先生|tā de xiānsheng",
       "她 的 学生|tā de xuésheng",
       "大明|Dàmíng"
      ],
      "e": 7,
      "x": {
       "y": "Dòng 8 nói 是她的先生.",
       "n": [
        "Bài không nói đó là học sinh của cô.",
        "Đại Minh đang ngồi ăn."
       ],
       "g": "先生 = chồng (cũng dùng để gọi ông, anh)."
      }
     },
     {
      "id": "b11-k4-c4",
      "q": "||Cuối cùng người nói mời cô Vương làm gì?",
      "o": [
       "来 这边|lái zhèbian",
       "去 里边|qù lǐbian",
       "先 吃饭|xiān chīfàn"
      ],
      "e": 8,
      "x": {
       "y": "Dòng 9 nói 王老师好！你们来这边吧！",
       "n": [
        "Bên trong đông người.",
        "Người nói mời cô ngồi cùng, không nói chuyện ăn trước."
       ],
       "g": "来 + nơi chốn + 吧: mời đến đâu."
      }
     }
    ]
   }
  ]
 },
 "12": {
  "texts": [
   {
    "id": "b12-k1",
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
    ],
    "qs": [
     {
      "id": "b12-k1-c1",
      "q": "大明 从 哪儿 来？|Dàmíng cóng nǎr lái?|Đại Minh từ đâu đến?",
      "o": [
       "从 他 哥哥 那儿|cóng tā gēge nàr",
       "从 王 老师 家|cóng Wáng lǎoshī jiā",
       "从 学校|cóng xuéxiào"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2 nói 我从我哥哥那儿来.",
       "n": [
        "Nhà cô Vương là nơi Tiểu Văn định đi.",
        "Bài không nói Đại Minh từ trường đến."
       ],
       "g": "从 + nơi chốn + 来 = từ đâu đến."
      }
     },
     {
      "id": "b12-k1-c2",
      "q": "||Tiểu Văn định đi đâu?",
      "o": [
       "王 老师 家|Wáng lǎoshī jiā",
       "大明 哥哥 那儿|Dàmíng gēge nàr",
       "学校|xuéxiào"
      ],
      "e": 2,
      "x": {
       "y": "Dòng 3 nói 我去王老师家.",
       "n": [
        "Đó là nơi Đại Minh vừa ở.",
        "Bài không nói Tiểu Văn đi đến trường."
       ],
       "g": "去过 = đã từng đi. 你去过…吗？ — 没有去过."
      }
     },
     {
      "id": "b12-k1-c3",
      "q": "他们 怎么 去？|tāmen zěnme qù?|Hai bạn đi bằng cách nào?",
      "o": [
       "走路 去|zǒulù qù",
       "跑 去|pǎo qù",
       "明天 去|míngtiān qù"
      ],
      "e": 4,
      "x": {
       "y": "Dòng 5 nói 我走路去。你跟我去吧！",
       "n": [
        "Bài không nói chạy.",
        "Hai bạn đi ngay hôm nay."
       ],
       "g": "怎么去？ hỏi cách đi. 跟 + người + 去 = đi cùng ai."
      }
     },
     {
      "id": "b12-k1-c4",
      "q": "||Hai bạn ở nhà cô Vương từ mấy giờ đến mấy giờ?",
      "o": [
       "从 三 点 到 五 点|cóng sān diǎn dào wǔ diǎn",
       "从 两 点 到 五 点|cóng liǎng diǎn dào wǔ diǎn",
       "从 三 点 到 六 点|cóng sān diǎn dào liù diǎn"
      ],
      "e": 6,
      "x": {
       "y": "Dòng 7 nói 从三点到五点，我们在王老师家.",
       "n": [
        "Bài không nhắc đến hai giờ.",
        "Năm giờ hai bạn về, không phải sáu giờ."
       ],
       "g": "从…到… = từ … đến …: 从三点到五点."
      }
     }
    ]
   },
   {
    "id": "b12-k2",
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
    ],
    "qs": [
     {
      "id": "b12-k2-c1",
      "q": "||Ai được giới thiệu với cô Vương?",
      "o": [
       "大明|Dàmíng",
       "小文|Xiǎo Wén",
       "王 老师 的 先生|Wáng lǎoshī de xiānsheng"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2 nói 王老师好！这是大明.",
       "n": [
        "Người giới thiệu là Tiểu Văn.",
        "Chồng cô Vương đã ra ngoài (dòng 5)."
       ],
       "g": "这是 + người: giới thiệu ai đó."
      }
     },
     {
      "id": "b12-k2-c2",
      "q": "王 老师 的 先生 在 哪儿？|Wáng lǎoshī de xiānsheng zài nǎr?|Chồng cô Vương ở đâu?",
      "o": [
       "出去 了|chūqu le",
       "在 里边 看 电视|zài lǐbian kàn diànshì",
       "在 家里|zài jiālǐ"
      ],
      "e": 4,
      "x": {
       "y": "Dòng 5 nói 他出去了，一会儿回来.",
       "n": [
        "Đó là con cô Vương (dòng 7).",
        "Chú ấy đi ra ngoài rồi."
       ],
       "g": "Động từ + 出去 / 进来 / 回来: chỉ hướng đi ra, vào, về."
      }
     },
     {
      "id": "b12-k2-c3",
      "q": "||Con cô Vương đang làm gì?",
      "o": [
       "在 里边 看 电视|zài lǐbian kàn diànshì",
       "出去 了|chūqu le",
       "在 学习|zài xuéxí"
      ],
      "e": 6,
      "x": {
       "y": "Dòng 7 nói 他在里边看电视.",
       "n": [
        "Người đi ra ngoài là chồng cô.",
        "Bài không nói em đang học."
       ],
       "g": "在 + động từ = đang: 在看电视. 里边 = bên trong."
      }
     },
     {
      "id": "b12-k2-c4",
      "q": "||Cuối bài chuyện gì xảy ra?",
      "o": [
       "孩子 出来 了|háizi chūlai le",
       "先生 回来 了|xiānsheng huílai le",
       "他们 回去 了|tāmen huíqu le"
      ],
      "e": 7,
      "x": {
       "y": "Dòng 8 nói 他出来了！你好！: con cô Vương đi ra chào.",
       "n": [
        "Chồng cô chưa về trong bài này.",
        "Hai bạn vừa mới đến."
       ],
       "g": "出来 = đi ra (về phía người nói)."
      }
     }
    ]
   },
   {
    "id": "b12-k3",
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
    ],
    "qs": [
     {
      "id": "b12-k3-c1",
      "q": "大明 怎么 去 学校？|Dàmíng zěnme qù xuéxiào?|Đại Minh đến trường bằng cách nào?",
      "o": [
       "走路 去|zǒulù qù",
       "跑 去|pǎo qù",
       "和 妹妹 去|hé mèimei qù"
      ],
      "e": 0,
      "x": {
       "y": "Câu 1 viết 我从家里出来，走路去学校.",
       "n": [
        "Đại Minh chỉ chạy vào giảng đường (câu 2).",
        "Bài không nói đi cùng em gái."
       ],
       "g": "从 + nơi chốn + 出来: đi ra từ đâu."
      }
     },
     {
      "id": "b12-k3-c2",
      "q": "||Đại Minh đến cổng trường lúc mấy giờ?",
      "o": [
       "七 点 五十|qī diǎn wǔshí",
       "七 点|qī diǎn",
       "五 点|wǔ diǎn"
      ],
      "e": 1,
      "x": {
       "y": "Câu 2 viết 七点五十，我来到学校门口.",
       "n": [
        "七点 là giờ ra khỏi nhà (câu 1).",
        "五点 là giờ về nhà (câu 5)."
       ],
       "g": "来到 = đến nơi."
      }
     },
     {
      "id": "b12-k3-c3",
      "q": "||Khi cô Vương vào lớp, học sinh làm gì?",
      "o": [
       "站 起来|zhàn qǐlai",
       "坐下|zuòxia",
       "跑 出去|pǎo chūqu"
      ],
      "e": 2,
      "x": {
       "y": "Câu 3 viết 王老师进来了，我们都站起来.",
       "n": [
        "Cô bảo ngồi xuống sau đó (câu 4).",
        "Bài không nói ai chạy ra ngoài."
       ],
       "g": "站起来 đứng dậy, 坐下 ngồi xuống."
      }
     },
     {
      "id": "b12-k3-c4",
      "q": "||Đại Minh ăn tối ở đâu?",
      "o": [
       "楼下 奶奶 那儿|lóuxià nǎinai nàr",
       "学校|xuéxiào",
       "王 老师 家|Wáng lǎoshī jiā"
      ],
      "e": 6,
      "x": {
       "y": "Câu 7 viết 我跟妹妹去楼下奶奶那儿吃晚饭.",
       "n": [
        "Đại Minh đã về nhà rồi.",
        "Bài không nhắc đến nhà cô Vương."
       ],
       "g": "跟 + người = cùng ai: 跟妹妹去."
      }
     }
    ]
   },
   {
    "id": "b12-k4",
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
    ],
    "qs": [
     {
      "id": "b12-k4-c1",
      "q": "||Vì sao hai bạn xin về?",
      "o": [
       "五 点 了|wǔ diǎn le",
       "老师 的 先生 回来 了|lǎoshī de xiānsheng huílai le",
       "他们 不 想 坐|tāmen bù xiǎng zuò"
      ],
      "e": 0,
      "x": {
       "y": "Dòng 1 nói 五点了，我们回去了.",
       "n": [
        "Chồng cô về sau khi hai bạn xin về (dòng 5).",
        "Bài không nói vậy."
       ],
       "g": "回去 = về (rời khỏi chỗ người nghe)."
      }
     },
     {
      "id": "b12-k4-c2",
      "q": "||Tiểu Văn về đâu?",
      "o": [
       "回 学校|huí xuéxiào",
       "回家|huíjiā",
       "去 大明 家|qù Dàmíng jiā"
      ],
      "e": 2,
      "x": {
       "y": "Dòng 3 nói 大明回家，我回学校.",
       "n": [
        "Người về nhà là Đại Minh.",
        "Hai bạn về hai nơi khác nhau."
       ],
       "g": "回 + nơi chốn: 回学校, 回家."
      }
     },
     {
      "id": "b12-k4-c3",
      "q": "||Cô Vương mời lần sau thế nào?",
      "o": [
       "跟 同学 来|gēn tóngxué lái",
       "一 个 人 来|yí ge rén lái",
       "不 要 来 了|bú yào lái le"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4 nói 下次你们跟同学来吧！",
       "n": [
        "Cô mời đến cùng các bạn.",
        "Cô mời lần sau lại đến."
       ],
       "g": "下次 = lần sau. 跟…来 = đến cùng ai."
      }
     },
     {
      "id": "b12-k4-c4",
      "q": "||Vì sao cô Vương mời hai bạn vào ngồi thêm?",
      "o": [
       "她 先生 回来 了|tā xiānsheng huílai le",
       "孩子 出来 了|háizi chūlai le",
       "五 点 了|wǔ diǎn le"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 5 nói 您先生回来了！, dòng 6 cô mời 你们进去坐一会儿吧.",
       "n": [
        "Bài này không nói đến con cô.",
        "Năm giờ là lý do hai bạn muốn về."
       ],
       "g": "一会儿 = một lát. 不了 = thôi ạ (từ chối lịch sự)."
      }
     }
    ]
   }
  ]
 },
 "13": {
  "texts": [
   {
    "id": "b13-k1",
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
    ],
    "qs": [
     {
      "id": "b13-k1-c1",
      "q": "坐 飞机 去 北京 要 几 个 小时？|zuò fēijī qù Běijīng yào jǐ ge xiǎoshí?|Đi máy bay đến Bắc Kinh mất mấy tiếng?",
      "o": [
       "两 个 小时|liǎng ge xiǎoshí",
       "十 个 小时|shí ge xiǎoshí",
       "三 个 小时|sān ge xiǎoshí"
      ],
      "e": 2,
      "x": {
       "y": "Dòng 3 nói 坐飞机要两个小时.",
       "n": [
        "Mười tiếng là đi tàu hỏa.",
        "Bài không nhắc đến ba tiếng."
       ],
       "g": "坐 + phương tiện: 坐火车, 坐飞机. 要 + thời gian = mất bao lâu."
      }
     },
     {
      "id": "b13-k1-c2",
      "q": "||Ai mua vé máy bay?",
      "o": [
       "大明|Dàmíng",
       "小文|Xiǎo Wén",
       "两 个 人 都 买|liǎng ge rén dōu mǎi"
      ],
      "e": 4,
      "x": {
       "y": "Dòng 5 Đại Minh nói 好，我来买机票.",
       "n": [
        "Tiểu Văn chỉ chọn đi máy bay.",
        "Chỉ Đại Minh nhận mua."
       ],
       "g": "我来 + động từ = để tôi làm."
      }
     },
     {
      "id": "b13-k1-c3",
      "q": "||Bản đồ Trung Quốc ở đâu?",
      "o": [
       "在 小文 的 手机 里|zài Xiǎo Wén de shǒujī li",
       "在 大明 那儿|zài Dàmíng nàr",
       "没有 地图|méiyǒu dìtú"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6 Tiểu Văn nói 有，在我的手机里.",
       "n": [
        "Đại Minh là người hỏi có bản đồ không.",
        "Tiểu Văn có bản đồ."
       ],
       "g": "地图 = bản đồ. Danh từ + 里: 手机里."
      }
     },
     {
      "id": "b13-k1-c4",
      "q": "||Khi nào đi, khi nào về?",
      "o": [
       "星期 五 走， 星期天 回来|xīngqī wǔ zǒu, xīngqītiān huílai",
       "星期天 走， 星期 五 回来|xīngqītiān zǒu, xīngqī wǔ huílai",
       "星期 五 走， 星期 六 回来|xīngqī wǔ zǒu, xīngqī liù huílai"
      ],
      "e": 6,
      "x": {
       "y": "Dòng 7 nói 我们星期五走，星期天回来.",
       "n": [
        "Đảo ngược ngày đi và ngày về.",
        "Về Chủ nhật, không phải thứ Bảy."
       ],
       "g": "走 = đi, rời đi. 回来 = quay về."
      }
     },
     {
      "id": "b13-k1-c5",
      "q": "他们 怎么 去 机场？|tāmen zěnme qù jīchǎng?|Hai bạn ra sân bay bằng gì?",
      "o": [
       "打车 去|dǎchē qù",
       "坐 火车 去|zuò huǒchē qù",
       "走路 去|zǒulù qù"
      ],
      "e": 8,
      "x": {
       "y": "Dòng 9 nói 我们打车去.",
       "n": [
        "Tàu hỏa không phải để ra sân bay.",
        "Bài không nói đi bộ."
       ],
       "g": "打车 = bắt taxi. 机场 = sân bay."
      }
     }
    ]
   },
   {
    "id": "b13-k2",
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
    ],
    "qs": [
     {
      "id": "b13-k2-c1",
      "q": "||Hai bạn lên xe ở đâu?",
      "o": [
       "学校 门口|xuéxiào ménkǒu",
       "机场 门口|jīchǎng ménkǒu",
       "马路 上|mǎlù shang"
      ],
      "e": 0,
      "x": {
       "y": "Câu 1 viết 我们上车的地点是学校门口.",
       "n": [
        "Cổng sân bay là nơi xuống xe (câu 5).",
        "Ngoài đường là nơi đông người, không phải chỗ lên xe."
       ],
       "g": "上车 lên xe, 下车 xuống xe. 地点 = địa điểm."
      }
     },
     {
      "id": "b13-k2-c2",
      "q": "||Bác lái xe là người ở đâu?",
      "o": [
       "北京 人|Běijīng rén",
       "越南 人|Yuènán rén",
       "学校 的 老师|xuéxiào de lǎoshī"
      ],
      "e": 2,
      "x": {
       "y": "Câu 3 viết 开车的先生是北京人.",
       "n": [
        "Bài không nói bác ấy là người Việt Nam.",
        "Bác ấy là người lái xe."
       ],
       "g": "开车 = lái xe. 开车的先生 = người lái xe."
      }
     },
     {
      "id": "b13-k2-c3",
      "q": "他们 的 飞机 是 几 点 的？|tāmen de fēijī shì jǐ diǎn de?|Máy bay của hai bạn bay lúc mấy giờ?",
      "o": [
       "十一 点 的|shíyī diǎn de",
       "九 点 半 的|jiǔ diǎn bàn de",
       "一 点 的|yī diǎn de"
      ],
      "e": 3,
      "x": {
       "y": "Câu 4 viết 我们的飞机是十一点的.",
       "n": [
        "九点半 là giờ đến sân bay (câu 5).",
        "一点 là giờ đến Bắc Kinh (câu 7)."
       ],
       "g": "Số + 点 + 的 = (chuyến) lúc … giờ."
      }
     },
     {
      "id": "b13-k2-c4",
      "q": "||Mấy giờ hai bạn đến Bắc Kinh?",
      "o": [
       "下午 一 点|xiàwǔ yī diǎn",
       "十一 点|shíyī diǎn",
       "九 点 半|jiǔ diǎn bàn"
      ],
      "e": 6,
      "x": {
       "y": "Câu 7 viết 飞机飞了两个小时，下午一点我们到了北京！",
       "n": [
        "十一点 là giờ máy bay cất cánh.",
        "九点半 là giờ đến sân bay."
       ],
       "g": "到 + nơi chốn = đến nơi. 飞了两个小时 = bay hai tiếng."
      }
     }
    ]
   },
   {
    "id": "b13-k3",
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
    ],
    "qs": [
     {
      "id": "b13-k3-c1",
      "q": "||Người ngồi cạnh Tiểu Văn là người nước nào?",
      "o": [
       "中国 人|Zhōngguó rén",
       "越南 人|Yuènán rén",
       "外国 人|wàiguó rén"
      ],
      "e": 2,
      "x": {
       "y": "Dòng 3 người đó nói 我是中国人.",
       "n": [
        "Người Việt Nam là Tiểu Văn (dòng 2).",
        "Người đó nói mình là người Trung Quốc."
       ],
       "g": "哪国人？ = người nước nào? 国 = nước."
      }
     },
     {
      "id": "b13-k3-c2",
      "q": "||Tiểu Văn sang Trung Quốc làm gì?",
      "o": [
       "在 大学 学 中文|zài dàxué xué Zhōngwén",
       "看 朋友|kàn péngyou",
       "教 越南 话|jiāo Yuènán huà"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4 Tiểu Văn nói 是，我在大学学中文.",
       "n": [
        "Bài không nói Tiểu Văn sang thăm bạn.",
        "Bài không nói Tiểu Văn sang dạy tiếng Việt."
       ],
       "g": "来 + nơi chốn + động từ: đến đâu để làm gì: 来中国学习."
      }
     },
     {
      "id": "b13-k3-c3",
      "q": "||Người đó đã đi bao nhiêu nước?",
      "o": [
       "三 个|sān ge",
       "一 个|yí ge",
       "没有 去 过|méiyǒu qù guo"
      ],
      "e": 4,
      "x": {
       "y": "Dòng 5 nói 去过，我去过三个国家.",
       "n": [
        "Ba nước, không phải một.",
        "Người đó đã từng ra nước ngoài."
       ],
       "g": "国外 = nước ngoài. 国家 = quốc gia."
      }
     },
     {
      "id": "b13-k3-c4",
      "q": "||Câu cuối 现在你有了 có nghĩa là gì?",
      "o": [
       "现在 他 有 越南 朋友 了|xiànzài tā yǒu Yuènán péngyou le",
       "现在 他 去 过 越南 了|xiànzài tā qù guo Yuènán le",
       "现在 他 有 中国 朋友 了|xiànzài tā yǒu Zhōngguó péngyou le"
      ],
      "e": 7,
      "x": {
       "y": "Dòng 7 người đó nói 没有越南朋友, dòng 8 Tiểu Văn nói 现在你有了: Tiểu Văn chính là người bạn Việt Nam.",
       "n": [
        "Người đó vẫn chưa đến Việt Nam.",
        "Người đó là người Trung Quốc, câu này nói về bạn Việt Nam."
       ],
       "g": "有了 = đã có rồi (thay đổi so với trước)."
      }
     }
    ]
   },
   {
    "id": "b13-k4",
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
    ],
    "qs": [
     {
      "id": "b13-k4-c1",
      "q": "||Người hỏi đường muốn làm gì?",
      "o": [
       "买 车票|mǎi chēpiào",
       "买 门票|mǎi ménpiào",
       "去 公园|qù gōngyuán"
      ],
      "e": 0,
      "x": {
       "y": "Dòng 1 nói 车站在哪儿？我想买车票.",
       "n": [
        "Vé vào cửa là chuyện công viên, hỏi sau.",
        "Công viên là chỗ người đó tình cờ thấy."
       ],
       "g": "车票 vé xe, 门票 vé vào cửa, 机票 vé máy bay."
      }
     },
     {
      "id": "b13-k4-c2",
      "q": "车站 在 哪儿？|chēzhàn zài nǎr?|Bến xe ở đâu?",
      "o": [
       "路口 的 左边|lùkǒu de zuǒbian",
       "路口 的 右边|lùkǒu de yòubian",
       "公园 里|gōngyuán li"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2 nói 车站在那边，在路口的左边.",
       "n": [
        "Ở bên trái, không phải bên phải.",
        "Công viên là nơi khác."
       ],
       "g": "路口 = ngã tư, đầu đường."
      }
     },
     {
      "id": "b13-k4-c3",
      "q": "||Nơi đông người kia là gì?",
      "o": [
       "一 个 公园|yí ge gōngyuán",
       "车站|chēzhàn",
       "机场|jīchǎng"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 5 hỏi 那是什么地方？, dòng 6 đáp 那是一个公园.",
       "n": [
        "Bến xe ở bên trái ngã tư.",
        "Bài này không nhắc đến sân bay."
       ],
       "g": "地方 = nơi, chỗ. 什么地方 = chỗ nào."
      }
     },
     {
      "id": "b13-k4-c4",
      "q": "||Vé vào công viên giá bao nhiêu?",
      "o": [
       "一 个 人 十 块|yí ge rén shí kuài",
       "不 要 门票|bú yào ménpiào",
       "一 个 人 两 块|yí ge rén liǎng kuài"
      ],
      "e": 7,
      "x": {
       "y": "Dòng 7 hỏi có cần vé không, dòng 8 đáp 要，一个人十块.",
       "n": [
        "Phải mua vé.",
        "Bài không nói hai tệ."
       ],
       "g": "要 = cần, phải. 一个人十块 = mười tệ một người."
      }
     }
    ]
   }
  ]
 },
 "14": {
  "texts": [
   {
    "id": "b14-k1",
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
    ],
    "qs": [
     {
      "id": "b14-k1-c1",
      "q": "||Vì sao người mua không lấy loại quả đầu tiên?",
      "o": [
       "太 贵 了|tài guì le",
       "不 好吃|bù hǎochī",
       "没有 了|méiyǒu le"
      ],
      "e": 2,
      "x": {
       "y": "Dòng 2 nói một quả 五块五毛, dòng 3 người mua nói 太贵了！",
       "n": [
        "Bài không nói quả không ngon.",
        "Quả vẫn còn, chỉ là đắt."
       ],
       "g": "贵 = đắt. 别的 = cái khác."
      }
     },
     {
      "id": "b14-k1-c2",
      "q": "那 个 水果 一 个 多少 钱？|nà ge shuǐguǒ yí ge duōshao qián?|Loại quả kia bao nhiêu tiền một quả?",
      "o": [
       "三 块|sān kuài",
       "五 块 五 毛|wǔ kuài wǔ máo",
       "六 块|liù kuài"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4 nói 那个一个三块.",
       "n": [
        "Đó là giá loại quả đầu tiên.",
        "六 là số quả người mua lấy."
       ],
       "g": "块 = đồng (khẩu ngữ), 毛 = hào: 五块五毛."
      }
     },
     {
      "id": "b14-k1-c3",
      "q": "||Người mua lấy mấy quả, hết bao nhiêu?",
      "o": [
       "六 个， 十八 块|liù ge, shíbā kuài",
       "三 个， 十八 块|sān ge, shíbā kuài",
       "六 个， 二十 块|liù ge, èrshí kuài"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 5 người mua lấy 六个, dòng 6 người bán nói 十八块 (6 × 3).",
       "n": [
        "Người mua lấy sáu quả.",
        "二十块 là số tiền đưa, không phải giá."
       ],
       "g": "多少钱？ hỏi giá. 我要… = tôi lấy …."
      }
     },
     {
      "id": "b14-k1-c4",
      "q": "||Người bán trả lại bao nhiêu?",
      "o": [
       "两 块|liǎng kuài",
       "二十 块|èrshí kuài",
       "五 毛|wǔ máo"
      ],
      "e": 7,
      "x": {
       "y": "Đưa 20 tệ (dòng 7), giá 18 tệ, dòng 8 nói 找你两块.",
       "n": [
        "二十块 là số tiền người mua đưa.",
        "Bài không nói trả lại năm hào."
       ],
       "g": "找 + người + tiền = trả lại tiền thừa. 给您… = gửi cô / chú …."
      }
     }
    ]
   },
   {
    "id": "b14-k2",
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
    ],
    "qs": [
     {
      "id": "b14-k2-c1",
      "q": "大明 在 找 什么？|Dàmíng zài zhǎo shénme?|Đại Minh đang tìm gì?",
      "o": [
       "他 的 包|tā de bāo",
       "他 的 手机|tā de shǒujī",
       "他 的 书|tā de shū"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2 nói 我找我的包.",
       "n": [
        "Điện thoại là thứ người bạn mượn (dòng 7).",
        "Bài không nói Đại Minh tìm sách."
       ],
       "g": "找 = tìm; 找到 = tìm thấy."
      }
     },
     {
      "id": "b14-k2-c2",
      "q": "||Đại Minh đã đi những đâu?",
      "o": [
       "商店 和 书店|shāngdiàn hé shūdiàn",
       "商场 和 医院|shāngchǎng hé yīyuàn",
       "书店 和 图书馆|shūdiàn hé túshūguǎn"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4 nói 我去了商店和书店.",
       "n": [
        "Bài không nhắc đến trung tâm mua sắm hay bệnh viện.",
        "Bài không nhắc đến thư viện."
       ],
       "g": "哪些 = những … nào (số nhiều)."
      }
     },
     {
      "id": "b14-k2-c3",
      "q": "||Cái túi ở đâu?",
      "o": [
       "地上|dìshang",
       "书店 里|shūdiàn li",
       "商店 里|shāngdiàn li"
      ],
      "e": 4,
      "x": {
       "y": "Dòng 5 nói 地上的包是不是你的？, dòng 6 Đại Minh nói 是！我找到了！",
       "n": [
        "Đại Minh đã đến hiệu sách nhưng túi không ở đó.",
        "Túi nằm dưới đất ngay đây."
       ],
       "g": "地上 = dưới đất. 是不是 + câu hỏi xác nhận."
      }
     },
     {
      "id": "b14-k2-c4",
      "q": "||Vì sao người bạn mượn điện thoại của Đại Minh?",
      "o": [
       "手机 没有 电 了|shǒujī méiyǒu diàn le",
       "没有 手机|méiyǒu shǒujī",
       "想 给 大明 打电话|xiǎng gěi Dàmíng dǎdiànhuà"
      ],
      "e": 6,
      "x": {
       "y": "Dòng 7 nói 我能用你的手机吗？我的没有电了.",
       "n": [
        "Người bạn có điện thoại, chỉ là hết pin.",
        "Không cần gọi cho Đại Minh vì Đại Minh ở ngay đó."
       ],
       "g": "能 + động từ + 吗？ xin phép: 我能用…吗？ 给你 = đưa cậu này."
      }
     }
    ]
   },
   {
    "id": "b14-k3",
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
    ],
    "qs": [
     {
      "id": "b14-k3-c1",
      "q": "||Chiếc túi giá bao nhiêu?",
      "o": [
       "一百二十 元|yìbǎi'èrshí yuán",
       "一百 元|yìbǎi yuán",
       "二十 元|èrshí yuán"
      ],
      "e": 1,
      "x": {
       "y": "Câu 2 viết 我买了一个包，花了一百二十元.",
       "n": [
        "Một trăm hai mươi, không phải một trăm.",
        "Bài không nói hai mươi tệ."
       ],
       "g": "花 = tiêu (tiền). 元 = đồng (văn viết), 块 = đồng (văn nói)."
      }
     },
     {
      "id": "b14-k3-c2",
      "q": "||Chiếc túi là quà cho ai?",
      "o": [
       "妈妈|māma",
       "大明 的 妹妹|Dàmíng de mèimei",
       "大明|Dàmíng"
      ],
      "e": 3,
      "x": {
       "y": "Câu 4 viết 包是送给我妈妈的.",
       "n": [
        "Em gái Đại Minh được tặng quyển sách.",
        "Đại Minh chỉ đến giúp xách đồ."
       ],
       "g": "送给 + người = tặng cho ai."
      }
     },
     {
      "id": "b14-k3-c3",
      "q": "||Vì sao không mua thêm đồ khác?",
      "o": [
       "商场 的 东西 很 贵|shāngchǎng de dōngxi hěn guì",
       "商场 的 东西 很 少|shāngchǎng de dōngxi hěn shǎo",
       "没有 钱 了|méiyǒu qián le"
      ],
      "e": 4,
      "x": {
       "y": "Câu 5 viết 商场的东西很贵，别的东西我都没有买.",
       "n": [
        "Bài không nói đồ ít.",
        "Bài không nói hết tiền."
       ],
       "g": "别的东西 = những thứ khác. 都没有 = đều không."
      }
     },
     {
      "id": "b14-k3-c4",
      "q": "||Đại Minh đến giúp việc gì?",
      "o": [
       "拿 东西|ná dōngxi",
       "买 包|mǎi bāo",
       "找 书|zhǎo shū"
      ],
      "e": 5,
      "x": {
       "y": "Câu 6 viết 大明来了，他给我拿东西.",
       "n": [
        "Túi đã mua rồi.",
        "Sách cũng đã mua rồi."
       ],
       "g": "给 + người + động từ = làm giúp ai: 给我拿东西."
      }
     }
    ]
   },
   {
    "id": "b14-k4",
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
    ],
    "qs": [
     {
      "id": "b14-k4-c1",
      "q": "图书馆 在 哪儿？|túshūguǎn zài nǎr?|Thư viện ở đâu?",
      "o": [
       "医院 的 后边|yīyuàn de hòubian",
       "医院 的 旁边|yīyuàn de pángbiān",
       "电影院 的 前边|diànyǐngyuàn de qiánbian"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2 nói 在医院的后边.",
       "n": [
        "Bên cạnh là rạp chiếu phim với bệnh viện (dòng 4).",
        "Rạp chiếu phim ở phía trước người hỏi."
       ],
       "g": "Danh từ + 的 + 后边 / 旁边 / 前边."
      }
     },
     {
      "id": "b14-k4-c2",
      "q": "||Bên cạnh rạp chiếu phim là gì?",
      "o": [
       "医院|yīyuàn",
       "图书馆|túshūguǎn",
       "书店|shūdiàn"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4 nói 电影院的旁边是医院.",
       "n": [
        "Thư viện ở sau bệnh viện.",
        "Bài này không nói hiệu sách ở đó."
       ],
       "g": "电影院 = rạp chiếu phim."
      }
     },
     {
      "id": "b14-k4-c3",
      "q": "||Người kia khuyên đi thế nào?",
      "o": [
       "走路 去|zǒulù qù",
       "打车 去|dǎchē qù",
       "不 要 去|bú yào qù"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6 nói 不远，走路去吧.",
       "n": [
        "Không xa nên không cần bắt taxi.",
        "Người kia chỉ đường giúp."
       ],
       "g": "远 = xa. Động từ + 去吧: hãy đi bằng cách đó."
      }
     },
     {
      "id": "b14-k4-c4",
      "q": "||Vì sao người hỏi phải đến thư viện?",
      "o": [
       "书店 没有 这 本 中文 书|shūdiàn méiyǒu zhè běn Zhōngwén shū",
       "他 想 去 医院|tā xiǎng qù yīyuàn",
       "图书馆 的 书 很 少|túshūguǎn de shū hěn shǎo"
      ],
      "e": 6,
      "x": {
       "y": "Dòng 7 nói 我要找一本中文书，书店没有.",
       "n": [
        "Bệnh viện chỉ dùng để chỉ đường.",
        "Dòng 8 nói thư viện 书很多."
       ],
       "g": "找到 = tìm thấy. 能找到 = có thể tìm thấy."
      }
     }
    ]
   }
  ]
 },
 "15": {
  "texts": [
   {
    "id": "b15-k1",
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
    ],
    "qs": [
     {
      "id": "b15-k1-c1",
      "q": "大明 的 爱好 是 什么？|Dàmíng de àihào shì shénme?|Sở thích của Đại Minh là gì?",
      "o": [
       "打球|dǎqiú",
       "唱歌|chànggē",
       "看 电影|kàn diànyǐng"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2 nói 我爱打球.",
       "n": [
        "Hát là sở thích của Tiểu Văn.",
        "Xem phim cũng là sở thích của Tiểu Văn."
       ],
       "g": "爱好 = sở thích. 爱 + động từ = rất thích."
      }
     },
     {
      "id": "b15-k1-c2",
      "q": "||Tiểu Văn đã xem phim Trung Quốc mấy lần?",
      "o": [
       "一 次|yí cì",
       "没有 看 过|méiyǒu kàn guo",
       "三 次|sān cì"
      ],
      "e": 4,
      "x": {
       "y": "Dòng 5 nói 看过一次，很好看！",
       "n": [
        "Tiểu Văn đã xem rồi.",
        "Một lần, không phải ba."
       ],
       "g": "Động từ + 过 = đã từng: 看过. 次 = lần."
      }
     },
     {
      "id": "b15-k1-c3",
      "q": "电影 是 几 点 的？|diànyǐng shì jǐ diǎn de?|Phim chiếu lúc mấy giờ?",
      "o": [
       "下午 三 点|xiàwǔ sān diǎn",
       "明天 上午|míngtiān shàngwǔ",
       "晚上 三 点|wǎnshang sān diǎn"
      ],
      "e": 7,
      "x": {
       "y": "Dòng 8 nói 下午三点的.",
       "n": [
        "Xem vào buổi chiều.",
        "Ba giờ chiều, không phải buổi tối."
       ],
       "g": "几点的电影？ = phim suất mấy giờ?"
      }
     },
     {
      "id": "b15-k1-c4",
      "q": "||Xem phim xong, Tiểu Văn nhờ Đại Minh việc gì?",
      "o": [
       "教 她 打球|jiāo tā dǎqiú",
       "教 她 唱歌|jiāo tā chànggē",
       "买 电影 票|mǎi diànyǐng piào"
      ],
      "e": 8,
      "x": {
       "y": "Dòng 8 rủ đi chơi bóng, dòng 9 Tiểu Văn nói 我不会打球，你教我吧！",
       "n": [
        "Tiểu Văn đã biết hát.",
        "Bài không nói đến vé."
       ],
       "g": "不会 = không biết (làm). 教 + người = dạy ai."
      }
     }
    ]
   },
   {
    "id": "b15-k2",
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
    ],
    "qs": [
     {
      "id": "b15-k2-c1",
      "q": "||Tiểu Văn học bài hát này ở đâu?",
      "o": [
       "网上|wǎngshang",
       "电视 上|diànshì shang",
       "学校|xuéxiào"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2 nói 这个歌是我在网上学的.",
       "n": [
        "Ti vi là câu đùa của Tiểu Văn.",
        "Bài không nói học ở trường."
       ],
       "g": "是…的 nhấn mạnh nơi chốn: 是在网上学的."
      }
     },
     {
      "id": "b15-k2-c2",
      "q": "||Đại Minh nhờ Tiểu Văn làm gì?",
      "o": [
       "教 他 唱歌|jiāo tā chànggē",
       "唱 一 次|chàng yí cì",
       "去 电视 上 唱|qù diànshì shang chàng"
      ],
      "e": 2,
      "x": {
       "y": "Dòng 3 hỏi 你能教我唱吗？",
       "n": [
        "Hát một lần là việc Tiểu Văn bảo Đại Minh làm.",
        "Lên ti vi là câu đùa."
       ],
       "g": "能 + động từ + 吗？ = có thể … không?"
      }
     },
     {
      "id": "b15-k2-c3",
      "q": "||Vì sao Tiểu Văn nói 我开玩笑呢？",
      "o": [
       "她 说 大明 能 去 电视 上 唱|tā shuō Dàmíng néng qù diànshì shang chàng",
       "大明 唱 的 歌 不 好听|Dàmíng chàng de gē bù hǎotīng",
       "她 不 会 唱歌|tā bú huì chànggē"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6 Tiểu Văn bảo Đại Minh có thể lên ti vi hát, dòng 7 Đại Minh hỏi lại 是吗？, dòng 8 Tiểu Văn nói chỉ là đùa.",
       "n": [
        "Tiểu Văn nói Đại Minh hát hay (dòng 6), chỉ việc lên ti vi là đùa.",
        "Tiểu Văn hát hay (dòng 1)."
       ],
       "g": "开玩笑 = nói đùa. 呢 cuối câu: nhấn mạnh tình trạng."
      }
     },
     {
      "id": "b15-k2-c4",
      "q": "||Biết mình bị đùa, Đại Minh nói gì?",
      "o": [
       "我 打 你！|wǒ dǎ nǐ!",
       "谢谢！|xièxie!",
       "是 吗？|shì ma?"
      ],
      "e": 8,
      "x": {
       "y": "Dòng 9 Đại Minh nói 你！我打你！ (đùa lại).",
       "n": [
        "Đại Minh không cảm ơn.",
        "是吗？ là câu Đại Minh hỏi trước khi biết bị đùa (dòng 7)."
       ],
       "g": "打 = đánh. Ở đây là câu đùa giữa bạn bè."
      }
     }
    ]
   },
   {
    "id": "b15-k3",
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
    ],
    "qs": [
     {
      "id": "b15-k3-c1",
      "q": "||Buổi sáng Đại Minh làm gì?",
      "o": [
       "在 家里 上网|zài jiālǐ shàngwǎng",
       "去 学校|qù xuéxiào",
       "看 电影|kàn diànyǐng"
      ],
      "e": 1,
      "x": {
       "y": "Câu 2 viết 上午我在家里上网.",
       "n": [
        "Hôm nay được nghỉ, không đến trường (câu 1).",
        "Xem phim là buổi chiều."
       ],
       "g": "上网 = lên mạng."
      }
     },
     {
      "id": "b15-k3-c2",
      "q": "||Xem phim xong, hai bạn làm gì?",
      "o": [
       "去 打球|qù dǎqiú",
       "去 唱歌|qù chànggē",
       "回家 睡觉|huíjiā shuìjiào"
      ],
      "e": 3,
      "x": {
       "y": "Câu 4 viết 看了电影，我们去打球.",
       "n": [
        "Người hát là em gái, vào buổi tối.",
        "Đại Minh đi ngủ lúc 11 giờ đêm."
       ],
       "g": "Động từ + 了 + …, … : làm xong việc này rồi làm việc kia."
      }
     },
     {
      "id": "b15-k3-c3",
      "q": "||Vì sao mọi người cười?",
      "o": [
       "妹妹 唱 的 歌 很 好玩儿|mèimei chàng de gē hěn hǎowánr",
       "电影 很 好看|diànyǐng hěn hǎokàn",
       "打球 很 好玩儿|dǎqiú hěn hǎowánr"
      ],
      "e": 4,
      "x": {
       "y": "Câu 5 viết 她唱的歌很好玩儿，我们都笑了.",
       "n": [
        "Phim hay nhưng không phải lý do mọi người cười.",
        "Chơi bóng vui là chuyện buổi chiều."
       ],
       "g": "好玩儿 = vui, thú vị. 笑 = cười."
      }
     },
     {
      "id": "b15-k3-c4",
      "q": "妹妹 几 点 睡？|mèimei jǐ diǎn shuì?|Em gái đi ngủ lúc mấy giờ?",
      "o": [
       "十 点|shí diǎn",
       "十一 点|shíyī diǎn",
       "九 点|jiǔ diǎn"
      ],
      "e": 5,
      "x": {
       "y": "Câu 6 viết 十点妹妹睡了.",
       "n": [
        "十一点 là giờ Đại Minh ngủ.",
        "Bài không nhắc đến chín giờ."
       ],
       "g": "睡 / 睡觉 = ngủ."
      }
     }
    ]
   }
  ]
 },
 "16": {
  "texts": [
   {
    "id": "b16-k1",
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
    ],
    "qs": [
     {
      "id": "b16-k1-c1",
      "q": "爸爸 明天 几 点 起床？|bàba míngtiān jǐ diǎn qǐchuáng?|Mai bố Đại Minh mấy giờ dậy?",
      "o": [
       "六 点|liù diǎn",
       "七 点|qī diǎn",
       "六 点 半|liù diǎn bàn"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2 bố nói 六点起床，七点上班.",
       "n": [
        "七点 là giờ bố đi làm.",
        "六点半 là giờ hai bố con xuất phát (dòng 6)."
       ],
       "g": "起床 thức dậy, 上班 đi làm."
      }
     },
     {
      "id": "b16-k1-c2",
      "q": "||Đại Minh ra ga làm gì?",
      "o": [
       "和 小文 等 小文 的 朋友|hé Xiǎo Wén děng Xiǎo Wén de péngyou",
       "去 北京|qù Běijīng",
       "送 爸爸 上班|sòng bàba shàngbān"
      ],
      "e": 4,
      "x": {
       "y": "Dòng 5 nói 小文的朋友从北京来，我和小文等她.",
       "n": [
        "Người bạn từ Bắc Kinh đến, Đại Minh không đi Bắc Kinh.",
        "Bố đưa Đại Minh, không phải ngược lại."
       ],
       "g": "等 + người = đợi ai. 从…来 = từ … đến."
      }
     },
     {
      "id": "b16-k1-c3",
      "q": "||Vì sao bố phải đi sớm?",
      "o": [
       "上午 要 开会， 不 能 请假|shàngwǔ yào kāihuì, bù néng qǐngjià",
       "他 要 去 北京|tā yào qù Běijīng",
       "他 六 点 上班|tā liù diǎn shàngbān"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6 bố nói 明天上午我要开会，不能请假.",
       "n": [
        "Bố không đi Bắc Kinh.",
        "Bố đi làm lúc bảy giờ."
       ],
       "g": "开会 họp, 请假 xin nghỉ."
      }
     },
     {
      "id": "b16-k1-c4",
      "q": "||Cuối cùng Đại Minh quyết định thế nào?",
      "o": [
       "六 点 起床|liù diǎn qǐchuáng",
       "打车 去|dǎchē qù",
       "不 去 车站|bú qù chēzhàn"
      ],
      "e": 8,
      "x": {
       "y": "Dòng 8 bố bảo đi taxi, dòng 9 Đại Minh nói 不，不！我六点起床！",
       "n": [
        "Đại Minh không muốn bắt taxi.",
        "Đại Minh vẫn ra ga."
       ],
       "g": "那 đầu câu = vậy thì: 那你打车去吧."
      }
     }
    ]
   },
   {
    "id": "b16-k2",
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
    ],
    "qs": [
     {
      "id": "b16-k2-c1",
      "q": "||Mấy giờ họp?",
      "o": [
       "下午 两 点|xiàwǔ liǎng diǎn",
       "上午 两 点|shàngwǔ liǎng diǎn",
       "下午 三 点|xiàwǔ sān diǎn"
      ],
      "e": 0,
      "x": {
       "y": "Dòng 1 cô nói 下午两点开会.",
       "n": [
        "Họp buổi chiều.",
        "Bài không nhắc đến ba giờ."
       ],
       "g": "帮忙 = giúp đỡ. 能来帮忙吗？ = đến giúp được không?"
      }
     },
     {
      "id": "b16-k2-c2",
      "q": "||Cô nhờ Đại Minh làm gì?",
      "o": [
       "关上 门|guānshang mén",
       "打开 电脑|dǎkāi diànnǎo",
       "开 电视|kāi diànshì"
      ],
      "e": 2,
      "x": {
       "y": "Dòng 3 cô nói 大明，请你关上门.",
       "n": [
        "Mở máy tính là việc của Tiểu Văn.",
        "Ti vi đang bật, cô bảo tắt đi."
       ],
       "g": "打开 mở, 关上 đóng. 请你 + động từ: nhờ lịch sự."
      }
     },
     {
      "id": "b16-k2-c3",
      "q": "这些 书 放 在 哪儿？|zhèxiē shū fàng zài nǎr?|Những quyển sách để ở đâu?",
      "o": [
       "桌子 上|zhuōzi shang",
       "地上|dìshang",
       "包 里|bāo li"
      ],
      "e": 4,
      "x": {
       "y": "Dòng 5 cô nói 放在桌子上吧.",
       "n": [
        "Bài không nói để dưới đất.",
        "Bài không nói để trong túi."
       ],
       "g": "放在 + nơi chốn = đặt ở đâu."
      }
     },
     {
      "id": "b16-k2-c4",
      "q": "||Vì sao hai bạn ở lại lớp?",
      "o": [
       "在 这儿 等 同学|zài zhèr děng tóngxué",
       "他们 有 事|tāmen yǒu shì",
       "他们 要 看 电视|tāmen yào kàn diànshì"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6 nói 没有事，我们在这儿等同学.",
       "n": [
        "Hai bạn nói không có việc gì.",
        "Cô bảo tắt ti vi."
       ],
       "g": "Động từ + 着: trạng thái kéo dài: 电视开着 (ti vi đang bật)."
      }
     }
    ]
   },
   {
    "id": "b16-k3",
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
    ],
    "qs": [
     {
      "id": "b16-k3-c1",
      "q": "妈妈 几 点 下班？|māma jǐ diǎn xiàbān?|Mẹ tan làm lúc mấy giờ?",
      "o": [
       "晚上 七 点|wǎnshang qī diǎn",
       "七 点 半|qī diǎn bàn",
       "下午 五 点|xiàwǔ wǔ diǎn"
      ],
      "e": 0,
      "x": {
       "y": "Câu 1 viết 晚上七点下班.",
       "n": [
        "七点半 là giờ mẹ về đến nhà (câu 5).",
        "Bài không nhắc đến năm giờ."
       ],
       "g": "下班 = tan làm. 要 + động từ = phải."
      }
     },
     {
      "id": "b16-k3-c2",
      "q": "妹妹 帮 妈妈 做 什么？|mèimei bāng māma zuò shénme?|Em gái giúp mẹ việc gì?",
      "o": [
       "洗 水果|xǐ shuǐguǒ",
       "做 饭|zuò fàn",
       "开 门|kāi mén"
      ],
      "e": 2,
      "x": {
       "y": "Câu 3 viết 她洗水果.",
       "n": [
        "Nấu cơm là việc của Đại Minh.",
        "Mẹ là người mở cửa (câu 5)."
       ],
       "g": "帮 + người + động từ = giúp ai làm gì."
      }
     },
     {
      "id": "b16-k3-c3",
      "q": "||Mẹ về thấy gì và nói gì?",
      "o": [
       "饭 做 好 了， 妈妈 说 谢谢|fàn zuò hǎo le, māma shuō xièxie",
       "饭 没有 做 好|fàn méiyǒu zuò hǎo",
       "妈妈 说： 你们 去 做 饭|māma shuō: nǐmen qù zuò fàn"
      ],
      "e": 5,
      "x": {
       "y": "Câu 4 viết 饭做好了, câu 6 mẹ nói 太好了，谢谢你们！",
       "n": [
        "Cơm đã nấu xong trước khi mẹ về.",
        "Mẹ cảm ơn, không sai các con nấu cơm."
       ],
       "g": "Động từ + 好 = làm xong xuôi: 做好了."
      }
     },
     {
      "id": "b16-k3-c4",
      "q": "||Ông dặn gì?",
      "o": [
       "吃 了 饭 要 动 动|chī le fàn yào dòng dong",
       "吃 了 饭 要 睡觉|chī le fàn yào shuìjiào",
       "吃 了 饭 要 学习|chī le fàn yào xuéxí"
      ],
      "e": 6,
      "x": {
       "y": "Câu 7 viết 他说：吃了饭要动动.",
       "n": [
        "Ông không bảo đi ngủ.",
        "Ông không bảo học bài."
       ],
       "g": "Động từ lặp lại: 动动 = vận động một chút."
      }
     }
    ]
   },
   {
    "id": "b16-k4",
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
    ],
    "qs": [
     {
      "id": "b16-k4-c1",
      "q": "||Vì sao mẹ gọi Đại Minh dậy?",
      "o": [
       "小文 十 点 来|Xiǎo Wén shí diǎn lái",
       "他 要 上学|tā yào shàngxué",
       "他 要 上班|tā yào shàngbān"
      ],
      "e": 2,
      "x": {
       "y": "Dòng 3 mẹ nói 小文十点来，你忘了吗？",
       "n": [
        "Hôm nay là Chủ nhật, không đi học.",
        "Đại Minh là sinh viên, không đi làm."
       ],
       "g": "怎么不…？ = sao không …?"
      }
     },
     {
      "id": "b16-k4-c2",
      "q": "||Đại Minh có quên Tiểu Văn sẽ đến không?",
      "o": [
       "没有 忘|méiyǒu wàng",
       "忘 了|wàng le",
       "不 记得|bú jìde"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4 nói 我没有忘！我马上起来！",
       "n": [
        "Đại Minh nói mình không quên.",
        "Đại Minh vẫn nhớ."
       ],
       "g": "没有 + động từ: phủ định việc đã qua: 没有忘."
      }
     },
     {
      "id": "b16-k4-c3",
      "q": "||Đại Minh sẽ làm gì với quần áo?",
      "o": [
       "一会儿 洗|yíhuìr xǐ",
       "马上 穿|mǎshàng chuān",
       "放 在 床 上|fàng zài chuáng shang"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6 nói 衣服我一会儿洗.",
       "n": [
        "Bài không nói mặc ngay.",
        "Quần áo đang để trên giường rồi (dòng 5)."
       ],
       "g": "一会儿 = lát nữa; 马上 = ngay."
      }
     },
     {
      "id": "b16-k4-c4",
      "q": "小文 来 大明 家 干什么？|Xiǎo Wén lái Dàmíng jiā gànshénme?|Tiểu Văn đến nhà Đại Minh làm gì?",
      "o": [
       "教 大明 越南 话|jiāo Dàmíng Yuènán huà",
       "吃 早饭|chī zǎofàn",
       "帮 大明 洗 衣服|bāng Dàmíng xǐ yīfu"
      ],
      "e": 7,
      "x": {
       "y": "Dòng 8 nói 她教我越南话.",
       "n": [
        "Bài không nói Tiểu Văn đến ăn sáng.",
        "Quần áo Đại Minh tự giặt."
       ],
       "g": "干什么 = làm gì (khẩu ngữ)."
      }
     }
    ]
   }
  ]
 },
 "17": {
  "texts": [
   {
    "id": "b17-k1",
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
    ],
    "qs": [
     {
      "id": "b17-k1-c1",
      "q": "||Vì sao Đại Minh không biết tên người bạn đó?",
      "o": [
       "他 没有 听见|tā méiyǒu tīngjiàn",
       "小文 不 告诉 他|Xiǎo Wén bú gàosu tā",
       "她 没有 名字|tā méiyǒu míngzi"
      ],
      "e": 0,
      "x": {
       "y": "Dòng 1 Đại Minh nói 我没有听见: lúc ở bến xe cậu ấy không nghe thấy tên.",
       "n": [
        "Tiểu Văn sau đó còn kể về bạn mình (dòng 6).",
        "Ai cũng có tên, chỉ là Đại Minh không nghe thấy."
       ],
       "g": "叫什么名字？ = tên là gì? 听见 = nghe thấy."
      }
     },
     {
      "id": "b17-k1-c2",
      "q": "||Đại Minh hỏi về người bạn đó để làm gì?",
      "o": [
       "他 想 认识 她|tā xiǎng rènshi tā",
       "他 想 学习 外语|tā xiǎng xuéxí wàiyǔ",
       "他 想 去 北京|tā xiǎng qù Běijīng"
      ],
      "e": 2,
      "x": {
       "y": "Dòng 3 nói 我觉得她很好，我想认识她.",
       "n": [
        "Học ngoại ngữ là việc của cô gái.",
        "Cô gái học ở Bắc Kinh, Đại Minh không nói muốn đi."
       ],
       "g": "觉得 = cảm thấy. 认识 = quen biết."
      }
     },
     {
      "id": "b17-k1-c3",
      "q": "她 是 做 什么 的？|tā shì zuò shénme de?|Cô gái đó làm gì?",
      "o": [
       "大学生， 在 北京 学习 外语|dàxuéshēng, zài Běijīng xuéxí wàiyǔ",
       "医生|yīshēng",
       "老师|lǎoshī"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6 nói 她是大学生，在北京学习外语.",
       "n": [
        "Bài không nói cô ấy là bác sĩ.",
        "Bài không nói cô ấy là giáo viên."
       ],
       "g": "知道 = biết (thông tin). 告诉 + người = nói cho ai biết."
      }
     },
     {
      "id": "b17-k1-c4",
      "q": "||Ba người hẹn gặp ở đâu, khi nào?",
      "o": [
       "明天 下午， 图书馆 门口|míngtiān xiàwǔ, túshūguǎn ménkǒu",
       "今天 下午， 车站|jīntiān xiàwǔ, chēzhàn",
       "明天 早上， 图书馆 门口|míngtiān zǎoshang, túshūguǎn ménkǒu"
      ],
      "e": 7,
      "x": {
       "y": "Dòng 8 nói 明天下午我们三个人在图书馆门口见面吧.",
       "n": [
        "Bến xe là nơi Đại Minh thấy cô gái sáng nay.",
        "Hẹn buổi chiều, không phải buổi sáng."
       ],
       "g": "见面 = gặp mặt. 介绍 = giới thiệu."
      }
     }
    ]
   },
   {
    "id": "b17-k2",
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
    ],
    "qs": [
     {
      "id": "b17-k2-c1",
      "q": "||Vì sao Đại Minh không trả lời khi Tiểu Văn gọi?",
      "o": [
       "他 没有 听到|tā méiyǒu tīngdào",
       "他 不 认识 小文|tā bú rènshi Xiǎo Wén",
       "他 不 想 说话|tā bù xiǎng shuōhuà"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2 nói 对不起，我没有听到.",
       "n": [
        "Hai người là bạn.",
        "Đại Minh xin lỗi vì không nghe thấy."
       ],
       "g": "叫 = gọi. 听到 = nghe thấy."
      }
     },
     {
      "id": "b17-k2-c2",
      "q": "医院 在 哪儿？|yīyuàn zài nǎr?|Bệnh viện ở đâu?",
      "o": [
       "书店 的 旁边|shūdiàn de pángbiān",
       "图书馆 的 旁边|túshūguǎn de pángbiān",
       "车站 的 旁边|chēzhàn de pángbiān"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4 nói 在书店的旁边.",
       "n": [
        "Bài không nhắc đến thư viện.",
        "Bài không nhắc đến bến xe."
       ],
       "g": "你知道…吗？ = cậu có biết … không?"
      }
     },
     {
      "id": "b17-k2-c3",
      "q": "||Ai làm việc ở bệnh viện đó?",
      "o": [
       "大明 的 爸爸|Dàmíng de bàba",
       "小文 的 爸爸|Xiǎo Wén de bàba",
       "大明 的 妈妈|Dàmíng de māma"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4 nói 我爸爸在那儿工作.",
       "n": [
        "Người nói là Đại Minh, nên là bố của Đại Minh.",
        "Bài không nhắc đến mẹ Đại Minh."
       ],
       "g": "在 + nơi chốn + 工作 = làm việc ở đâu."
      }
     },
     {
      "id": "b17-k2-c4",
      "q": "||Tiểu Văn giúp Đại Minh thế nào?",
      "o": [
       "打车 送 他 去 医院|dǎchē sòng tā qù yīyuàn",
       "给 他 买 水|gěi tā mǎi shuǐ",
       "跟 他 去 书店|gēn tā qù shūdiàn"
      ],
      "e": 4,
      "x": {
       "y": "Dòng 5 nói 你先喝水，我打车送你去, dòng 7 Tiểu Văn còn gọi điện cho bố Đại Minh.",
       "n": [
        "Tiểu Văn chỉ bảo uống nước, không nói đi mua.",
        "Hiệu sách chỉ để chỉ chỗ bệnh viện."
       ],
       "g": "送 + người + 去 = đưa ai đi."
      }
     }
    ]
   },
   {
    "id": "b17-k3",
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
    ],
    "qs": [
     {
      "id": "b17-k3-c1",
      "q": "||Đại Minh gặp cô gái ở đâu?",
      "o": [
       "医院|yīyuàn",
       "车站|chēzhàn",
       "小学|xiǎoxué"
      ],
      "e": 0,
      "x": {
       "y": "Câu 1 viết 昨天我在医院看到了一个女生.",
       "n": [
        "Bài này không nhắc đến bến xe.",
        "Tiểu học là nơi hai người từng học."
       ],
       "g": "看到 / 看见 = nhìn thấy."
      }
     },
     {
      "id": "b17-k3-c2",
      "q": "||Lúc đầu Đại Minh có nhớ tên cô ấy không?",
      "o": [
       "不 记得|bú jìde",
       "记得|jìde",
       "不 认识 她|bú rènshi tā"
      ],
      "e": 1,
      "x": {
       "y": "Câu 2 viết 我觉得我认识她，不记得她的名字.",
       "n": [
        "Câu 2 nói không nhớ.",
        "Đại Minh thấy mình quen cô ấy."
       ],
       "g": "记得 = nhớ; 不记得 = không nhớ."
      }
     },
     {
      "id": "b17-k3-c3",
      "q": "||Hai người quen nhau thế nào?",
      "o": [
       "小学 同学|xiǎoxué tóngxué",
       "大学 同学|dàxué tóngxué",
       "网友|wǎngyǒu"
      ],
      "e": 2,
      "x": {
       "y": "Câu 3 cô gái nói 我们是小学同学！",
       "n": [
        "Hai người học cùng tiểu học.",
        "Bài không nói là bạn trên mạng."
       ],
       "g": "同学 = bạn học. 你是大明吧？ = cậu là Đại Minh phải không?"
      }
     },
     {
      "id": "b17-k3-c4",
      "q": "||Bây giờ cô gái làm gì?",
      "o": [
       "在 这 个 医院 上班|zài zhè ge yīyuàn shàngbān",
       "在 小学 上学|zài xiǎoxué shàngxué",
       "在 北京 学习|zài Běijīng xuéxí"
      ],
      "e": 4,
      "x": {
       "y": "Câu 5 viết 她得到了一个好工作，现在在这个医院上班.",
       "n": [
        "Học tiểu học là chuyện ngày trước.",
        "Bài không nhắc đến Bắc Kinh."
       ],
       "g": "得到 = có được. 上班 = đi làm."
      }
     }
    ]
   }
  ]
 },
 "18": {
  "texts": [
   {
    "id": "b18-k1",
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
    ],
    "qs": [
     {
      "id": "b18-k1-c1",
      "q": "新 房子 大 吗？|xīn fángzi dà ma?|Nhà mới có rộng không?",
      "o": [
       "不 太 大， 很 干净|bú tài dà, hěn gānjìng",
       "很 大|hěn dà",
       "很 小， 不 干净|hěn xiǎo, bù gānjìng"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2 nói 不太大，很干净.",
       "n": [
        "Nhà không rộng lắm.",
        "Nhà rất sạch."
       ],
       "g": "多 + tính từ hỏi mức độ: 多大？ = rộng bao nhiêu?"
      }
     },
     {
      "id": "b18-k1-c2",
      "q": "新 房子 贵 吗？|xīn fángzi guì ma?|Nhà mới có đắt không?",
      "o": [
       "比 老 房子 贵 多 了|bǐ lǎo fángzi guì duō le",
       "没有 老 房子 贵|méiyǒu lǎo fángzi guì",
       "和 老 房子 一样 贵|hé lǎo fángzi yíyàng guì"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 3 hỏi nhà mới có đắt hơn không, dòng 4 đáp 贵多了 (đắt hơn nhiều).",
       "n": [
        "没有老房子贵 nghĩa là không đắt bằng nhà cũ, ngược với bài.",
        "一样贵 là đắt như nhau, bài nói đắt hơn nhiều."
       ],
       "g": "A 比 B + tính từ (+ 多了). Không bằng: A 没有 B + tính từ."
      }
     },
     {
      "id": "b18-k1-c3",
      "q": "||Nhà anh trai có xa không?",
      "o": [
       "不 远， 没有 北京 远|bù yuǎn, méiyǒu Běijīng yuǎn",
       "很 远|hěn yuǎn",
       "比 北京 远|bǐ Běijīng yuǎn"
      ],
      "e": 7,
      "x": {
       "y": "Dòng 8 nói 不远，没有北京远！",
       "n": [
        "Đại Minh nói không xa.",
        "没有北京远 nghĩa là không xa bằng Bắc Kinh."
       ],
       "g": "远不远？ câu hỏi chính phản. 没有 + B + tính từ = không … bằng B."
      }
     },
     {
      "id": "b18-k1-c4",
      "q": "||Hai bạn định khi nào đến nhà anh trai?",
      "o": [
       "星期天|xīngqītiān",
       "星期 六|xīngqī liù",
       "明天|míngtiān"
      ],
      "e": 8,
      "x": {
       "y": "Dòng 6 rủ 星期天我们去他家玩儿吧, dòng 9 đồng ý 行，星期天去！",
       "n": [
        "Bài không nói thứ Bảy.",
        "Bài không nói ngày mai."
       ],
       "g": "行 = được. 去 + nơi chốn + 玩儿 = đi đâu chơi."
      }
     }
    ]
   },
   {
    "id": "b18-k2",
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
    ],
    "qs": [
     {
      "id": "b18-k2-c1",
      "q": "||Vì sao người nói cần máy tính mới?",
      "o": [
       "电脑 坏 了， 太 慢 了|diànnǎo huài le, tài màn le",
       "电脑 太 重|diànnǎo tài zhòng",
       "电脑 太 贵|diànnǎo tài guì"
      ],
      "e": 0,
      "x": {
       "y": "Dòng 1 nói 我的电脑坏了，太慢了.",
       "n": [
        "Nặng hay không là câu hỏi về máy mới.",
        "Bài không nói máy cũ đắt."
       ],
       "g": "坏 = hỏng. 慢 chậm, 快 nhanh."
      }
     },
     {
      "id": "b18-k2-c2",
      "q": "||Chiếc máy màu trắng thế nào?",
      "o": [
       "不 重， 很 小|bú zhòng, hěn xiǎo",
       "很 重|hěn zhòng",
       "很 大|hěn dà"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 3 hỏi 重吗？, dòng 4 đáp 不重，很小.",
       "n": [
        "Máy không nặng.",
        "Máy nhỏ."
       ],
       "g": "重 nặng, 小 nhỏ, 白的 = cái màu trắng."
      }
     },
     {
      "id": "b18-k2-c3",
      "q": "两 个 电脑 哪 个 贵？|liǎng ge diànnǎo nǎ ge guì?|Hai máy tính, cái nào đắt hơn?",
      "o": [
       "一样 贵|yíyàng guì",
       "白 的 贵|bái de guì",
       "那 个 贵|nà ge guì"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6 nói 不对，你看错了，这两个一样贵.",
       "n": [
        "Người mua tưởng cái này đắt hơn nhưng nhìn nhầm.",
        "Hai cái giá như nhau."
       ],
       "g": "一样 + tính từ = … như nhau. 看错 = nhìn nhầm."
      }
     },
     {
      "id": "b18-k2-c4",
      "q": "||Cuối cùng người nói mua máy nào?",
      "o": [
       "白 的|bái de",
       "那 个|nà ge",
       "不 买|bù mǎi"
      ],
      "e": 6,
      "x": {
       "y": "Dòng 7 nói 那我买这个白的.",
       "n": [
        "Cái kia không tốt bằng cái trắng (dòng 8).",
        "Người nói có mua."
       ],
       "g": "那 đầu câu = vậy thì."
      }
     }
    ]
   },
   {
    "id": "b18-k3",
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
    ],
    "qs": [
     {
      "id": "b18-k3-c1",
      "q": "||Vì sao Tiểu Văn bận?",
      "o": [
       "明天 有 很 重要 的 考试|míngtiān yǒu hěn zhòngyào de kǎoshì",
       "她 要 去 看 电影|tā yào qù kàn diànyǐng",
       "她 要 工作|tā yào gōngzuò"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2 nói 明天有一个很重要的考试.",
       "n": [
        "Người định xem phim là Đại Minh.",
        "Tiểu Văn là sinh viên, bài nói về bài thi."
       ],
       "g": "忙 bận, 累 mệt. 很 + tính từ + 的 + danh từ: 很重要的考试."
      }
     },
     {
      "id": "b18-k3-c2",
      "q": "||Bài thi lần này thế nào?",
      "o": [
       "比 上次 难|bǐ shàngcì nán",
       "没有 上次 难|méiyǒu shàngcì nán",
       "和 上次 一样|hé shàngcì yíyàng"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4 nói 很难，比上次的考试难.",
       "n": [
        "Ngược với bài: khó hơn lần trước.",
        "Bài nói khó hơn, không phải như nhau."
       ],
       "g": "上次 = lần trước. 难 = khó."
      }
     },
     {
      "id": "b18-k3-c3",
      "q": "大明 忙 吗？|Dàmíng máng ma?|Đại Minh có bận không?",
      "o": [
       "没有 小文 忙|méiyǒu Xiǎo Wén máng",
       "比 小文 忙|bǐ Xiǎo Wén máng",
       "和 小文 一样 忙|hé Xiǎo Wén yíyàng máng"
      ],
      "e": 4,
      "x": {
       "y": "Dòng 5 nói 我没有你忙 (mình không bận bằng cậu).",
       "n": [
        "Ngược lại: Tiểu Văn bận hơn.",
        "Hai người không bận như nhau."
       ],
       "g": "A 没有 B + tính từ = A không … bằng B."
      }
     },
     {
      "id": "b18-k3-c4",
      "q": "||Đại Minh hẹn gì?",
      "o": [
       "考 了 试， 两 个 人 去 看 电影|kǎo le shì, liǎng ge rén qù kàn diànyǐng",
       "今天 两 个 人 去 看 电影|jīntiān liǎng ge rén qù kàn diànyǐng",
       "大明 不 去 看 电影|Dàmíng bú qù kàn diànyǐng"
      ],
      "e": 6,
      "x": {
       "y": "Dòng 7 nói 你考了试，我们去看吧！",
       "n": [
        "Hôm nay Tiểu Văn phải học.",
        "Đại Minh muốn đi xem."
       ],
       "g": "Động từ + 了 + …, …: làm xong việc này thì làm việc kia. 有名 = nổi tiếng."
      }
     }
    ]
   },
   {
    "id": "b18-k4",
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
    ],
    "qs": [
     {
      "id": "b18-k4-c1",
      "q": "大明 比 妹妹 大 几 岁？|Dàmíng bǐ mèimei dà jǐ suì?|Đại Minh hơn em gái mấy tuổi?",
      "o": [
       "十三 岁|shísān suì",
       "八 岁|bā suì",
       "二十一 岁|èrshíyī suì"
      ],
      "e": 0,
      "x": {
       "y": "Câu 1 viết 大明比妹妹大十三岁 (21 − 8 = 13).",
       "n": [
        "八岁 là tuổi của em gái.",
        "二十一岁 là tuổi của Đại Minh."
       ],
       "g": "A 比 B + tính từ + số lượng: 大十三岁."
      }
     },
     {
      "id": "b18-k4-c2",
      "q": "||Trong ba người, ai cao nhất?",
      "o": [
       "大明|Dàmíng",
       "大明 的 爸爸|Dàmíng de bàba",
       "大明 的 哥哥|Dàmíng de gēge"
      ],
      "e": 2,
      "x": {
       "y": "Câu 2 nói Đại Minh cao hơn bố, câu 3 nói anh trai không cao bằng Đại Minh.",
       "n": [
        "Đại Minh cao hơn bố (câu 2).",
        "Anh trai không cao bằng Đại Minh (câu 3)."
       ],
       "g": "比 cao hơn; 没有 … 高 không cao bằng."
      }
     },
     {
      "id": "b18-k4-c3",
      "q": "||Đại Minh và anh trai giống nhau ở điểm nào?",
      "o": [
       "都 喜欢 打球|dōu xǐhuan dǎqiú",
       "一样 高|yíyàng gāo",
       "都 会 说 越南 话|dōu huì shuō Yuènán huà"
      ],
      "e": 3,
      "x": {
       "y": "Câu 4 viết 大明和他哥哥的爱好一样，都喜欢打球.",
       "n": [
        "Anh trai không cao bằng Đại Minh.",
        "Bài không nói anh trai biết tiếng Việt."
       ],
       "g": "A 和 B 一样 = A và B giống nhau."
      }
     },
     {
      "id": "b18-k4-c4",
      "q": "||Tiếng Việt của Đại Minh thế nào?",
      "o": [
       "很 差， 说 越南 话 很 慢|hěn chà, shuō Yuènán huà hěn màn",
       "很 好|hěn hǎo",
       "说 越南 话 很 快|shuō Yuènán huà hěn kuài"
      ],
      "e": 4,
      "x": {
       "y": "Câu 5 viết 大明的越南话很差，他说越南话很慢.",
       "n": [
        "Bài nói còn kém.",
        "Đại Minh nói chậm."
       ],
       "g": "差 = kém. 有时对，有时不对 = có lúc đúng, có lúc sai."
      }
     }
    ]
   }
  ]
 },
 "19": {
  "texts": [
   {
    "id": "b19-k1",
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
    ],
    "qs": [
     {
      "id": "b19-k1-c1",
      "q": "小文 怎么 了？|Xiǎo Wén zěnme le?|Tiểu Văn bị sao?",
      "o": [
       "她 生病 了|tā shēngbìng le",
       "她 很 忙|tā hěn máng",
       "她 不 想 上课|tā bù xiǎng shàngkè"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2 nói 不太好，我生病了.",
       "n": [
        "Bài không nói Tiểu Văn bận.",
        "Đại Minh khuyên nghỉ vì Tiểu Văn ốm."
       ],
       "g": "身体 = sức khỏe, cơ thể. 生病 = bị ốm."
      }
     },
     {
      "id": "b19-k1-c2",
      "q": "医生 说 要 做 什么？|yīshēng shuō yào zuò shénme?|Bác sĩ bảo phải làm gì?",
      "o": [
       "多 喝 水， 多 休息|duō hē shuǐ, duō xiūxi",
       "多 吃饭|duō chīfàn",
       "去 上课|qù shàngkè"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4 nói 医生说要多喝水，多休息.",
       "n": [
        "Bác sĩ không bảo ăn nhiều.",
        "Đại Minh còn khuyên đừng đi học."
       ],
       "g": "多 + động từ = làm nhiều hơn: 多喝水."
      }
     },
     {
      "id": "b19-k1-c3",
      "q": "||Đại Minh giúp Tiểu Văn việc gì?",
      "o": [
       "帮 她 请假|bāng tā qǐngjià",
       "跟 她 去 医院|gēn tā qù yīyuàn",
       "帮 她 上课|bāng tā shàngkè"
      ],
      "e": 4,
      "x": {
       "y": "Dòng 5 nói 别去上课了，我帮你请假.",
       "n": [
        "Tiểu Văn đã đi bệnh viện rồi (dòng 4).",
        "Đại Minh xin nghỉ giúp, không học thay."
       ],
       "g": "别 + động từ + 了 = đừng … nữa. 帮 + người + động từ = giúp ai."
      }
     },
     {
      "id": "b19-k1-c4",
      "q": "小文 想 吃 什么？|Xiǎo Wén xiǎng chī shénme?|Tiểu Văn muốn ăn gì?",
      "o": [
       "面条儿|miàntiáor",
       "包子|bāozi",
       "米饭|mǐfàn"
      ],
      "e": 7,
      "x": {
       "y": "Dòng 8 nói 我想吃面条儿.",
       "n": [
        "Bài không nhắc đến bánh bao.",
        "Bài không nhắc đến cơm."
       ],
       "g": "给 + người + động từ: 我给你买 = mình mua cho cậu."
      }
     }
    ]
   },
   {
    "id": "b19-k2",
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
    ],
    "qs": [
     {
      "id": "b19-k2-c1",
      "q": "||Vì sao Đại Minh giận?",
      "o": [
       "妹妹 用 他 的 手机， 手机 坏 了|mèimei yòng tā de shǒujī, shǒujī huài le",
       "他 没有 钱|tā méiyǒu qián",
       "妹妹 不 高兴|mèimei bù gāoxìng"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2 nói 我妹妹用我的手机，手机坏了.",
       "n": [
        "Không có tiền là lý do không mua được máy mới.",
        "Em gái buồn là chuyện sau đó."
       ],
       "g": "生气 = tức giận. 坏了 = hỏng rồi."
      }
     },
     {
      "id": "b19-k2-c2",
      "q": "||Vì sao Đại Minh không mua điện thoại mới?",
      "o": [
       "身上 没有 钱|shēnshang méiyǒu qián",
       "新 的 不 好|xīn de bù hǎo",
       "他 不 想 买|tā bù xiǎng mǎi"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4 nói 我身上没有钱，不能买新的.",
       "n": [
        "Bài không nói máy mới không tốt.",
        "Không phải không muốn, mà không có tiền."
       ],
       "g": "身上 = trên người (đang mang theo). 不能 = không thể."
      }
     },
     {
      "id": "b19-k2-c3",
      "q": "||Tiểu Văn giúp Đại Minh thế nào?",
      "o": [
       "给 他 一 个 老 手机 用|gěi tā yí ge lǎo shǒujī yòng",
       "给 他 买 新 手机|gěi tā mǎi xīn shǒujī",
       "给 他 钱|gěi tā qián"
      ],
      "e": 4,
      "x": {
       "y": "Dòng 5 nói 我有一个老手机，给你用吧.",
       "n": [
        "Tiểu Văn không mua máy mới.",
        "Tiểu Văn không đưa tiền."
       ],
       "g": "老 = cũ (đồ vật). 给你用 = cho cậu dùng."
      }
     },
     {
      "id": "b19-k2-c4",
      "q": "||Cuối cùng Đại Minh định làm gì?",
      "o": [
       "去 告诉 妹妹 他 不 生气 了|qù gàosu mèimei tā bù shēngqì le",
       "去 买 手机|qù mǎi shǒujī",
       "去 房间 休息|qù fángjiān xiūxi"
      ],
      "e": 7,
      "x": {
       "y": "Dòng 8 nói 我去告诉她，我不生气了.",
       "n": [
        "Đại Minh đã có máy cũ để dùng.",
        "Người ở trong phòng là em gái."
       ],
       "g": "不…了 = không … nữa: 不生气了."
      }
     }
    ]
   },
   {
    "id": "b19-k3",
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
    ],
    "qs": [
     {
      "id": "b19-k3-c1",
      "q": "||Thời tiết hôm nay thế nào?",
      "o": [
       "风 很 大， 下午 下雨|fēng hěn dà, xiàwǔ xiàyǔ",
       "天气 很 好|tiānqì hěn hǎo",
       "很 热|hěn rè"
      ],
      "e": 0,
      "x": {
       "y": "Câu 1 viết 今天天气不好，风很大，下午下雨了.",
       "n": [
        "Trời đẹp là ngày mai (câu 7).",
        "Bài không nói nóng."
       ],
       "g": "天气 thời tiết, 风 gió, 下雨 mưa."
      }
     },
     {
      "id": "b19-k3-c2",
      "q": "||Vì sao em gái không vui?",
      "o": [
       "妈妈 说 别 出去|māma shuō bié chūqu",
       "她 生病 了|tā shēngbìng le",
       "爸爸 生气 了|bàba shēngqì le"
      ],
      "e": 1,
      "x": {
       "y": "Câu 2 viết em muốn ra ngoài chơi, mẹ nói 外边下雨，别出去.",
       "n": [
        "Bài không nói em ốm.",
        "Bố khuyên em đừng giận, bố không giận."
       ],
       "g": "别 + động từ = đừng. Câu không chủ ngữ: 下雨了."
      }
     },
     {
      "id": "b19-k3-c3",
      "q": "||Bố làm gì để em vui?",
      "o": [
       "在 家里 看 电影|zài jiālǐ kàn diànyǐng",
       "出去 玩儿|chūqu wánr",
       "去 山 上 玩儿|qù shān shang wánr"
      ],
      "e": 3,
      "x": {
       "y": "Câu 4 bố nói 我们在家里看电影吧！, câu 5 em vui vẻ cười.",
       "n": [
        "Trời mưa nên không ra ngoài.",
        "Lên núi là kế hoạch ngày mai."
       ],
       "g": "Tính từ + 地 + động từ: 高兴地笑了."
      }
     },
     {
      "id": "b19-k3-c4",
      "q": "||Ngày mai cả nhà định làm gì?",
      "o": [
       "去 山 上 玩儿|qù shān shang wánr",
       "在 家里 看 电影|zài jiālǐ kàn diànyǐng",
       "去 上学|qù shàngxué"
      ],
      "e": 6,
      "x": {
       "y": "Câu 7 viết 明天天气很好，我们去山上玩儿.",
       "n": [
        "Xem phim ở nhà là chuyện hôm nay.",
        "Bài không nói đi học."
       ],
       "g": "山上 = trên núi."
      }
     }
    ]
   },
   {
    "id": "b19-k4",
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
    ],
    "qs": [
     {
      "id": "b19-k4-c1",
      "q": "||Trên núi có nhiều gì?",
      "o": [
       "树|shù",
       "花|huā",
       "人|rén"
      ],
      "e": 0,
      "x": {
       "y": "Dòng 1 nói 山上的树真多！",
       "n": [
        "Hoa thì đẹp (dòng 2), bài không nói nhiều.",
        "Bài không nói đông người."
       ],
       "g": "真 + tính từ = … thật."
      }
     },
     {
      "id": "b19-k4-c2",
      "q": "||Vì sao người kia nói 别拿！?",
      "o": [
       "看 花 行， 拿 花 不 行|kàn huā xíng, ná huā bù xíng",
       "花 不 好看|huā bù hǎokàn",
       "花 是 他 的|huā shì tā de"
      ],
      "e": 2,
      "x": {
       "y": "Dòng 3 nói 别拿！看花行，拿花不行.",
       "n": [
        "Dòng 2 nói hoa rất đẹp.",
        "Bài không nói hoa là của ai."
       ],
       "g": "行 = được, 不行 = không được."
      }
     },
     {
      "id": "b19-k4-c3",
      "q": "||Bệnh của người kia thế nào rồi?",
      "o": [
       "好 了|hǎo le",
       "没有 好|méiyǒu hǎo",
       "很 不 好|hěn bù hǎo"
      ],
      "e": 4,
      "x": {
       "y": "Dòng 4 hỏi 你的病好了吗？, dòng 5 đáp 好了.",
       "n": [
        "Đã khỏi rồi.",
        "Người đó còn nói 我很高兴."
       ],
       "g": "病 = bệnh. 好了 = khỏi rồi."
      }
     },
     {
      "id": "b19-k4-c4",
      "q": "||Cuối cùng hai người định làm gì?",
      "o": [
       "洗 手， 准备 吃饭|xǐ shǒu, zhǔnbèi chīfàn",
       "拿 花 回家|ná huā huíjiā",
       "回家 休息|huíjiā xiūxi"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6 nói 我们去洗手，准备吃饭吧, dòng 7 nói 我饿了！",
       "n": [
        "Không được hái hoa.",
        "Bài không nói về nhà."
       ],
       "g": "准备 = chuẩn bị. 饿 = đói."
      }
     }
    ]
   }
  ]
 },
 "20": {
  "texts": [
   {
    "id": "b20-k1",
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
    ],
    "qs": [
     {
      "id": "b20-k1-c1",
      "q": "||Lúc bạn hỏi, người kia đang làm gì?",
      "o": [
       "正 找 手机|zhèng zhǎo shǒujī",
       "正 打车|zhèng dǎchē",
       "正 吃饭|zhèng chīfàn"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2 nói 我正找手机呢，还没找到.",
       "n": [
        "Đi taxi là câu hỏi sau đó.",
        "Bài không nói đang ăn."
       ],
       "g": "正 / 正在 + động từ (+ 呢) = đang. 还没 + động từ = vẫn chưa."
      }
     },
     {
      "id": "b20-k1-c2",
      "q": "手机 在 哪儿？|shǒujī zài nǎr?|Điện thoại ở đâu?",
      "o": [
       "书包 里|shūbāo li",
       "床 上|chuáng shang",
       "桌子 上|zhuōzi shang"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4 nói 找到了，在书包里！",
       "n": [
        "Bài không nói trên giường.",
        "Bài không nói trên bàn."
       ],
       "g": "找到 = tìm thấy. 再 + động từ = làm lại: 再找一次."
      }
     },
     {
      "id": "b20-k1-c3",
      "q": "他们 怎么 去？|tāmen zěnme qù?|Hai người đi bằng cách nào?",
      "o": [
       "走路 去|zǒulù qù",
       "打车 去|dǎchē qù",
       "坐 火车 去|zuò huǒchē qù"
      ],
      "e": 4,
      "x": {
       "y": "Dòng 5 nói 不远，走路去就行.",
       "n": [
        "Có hỏi bắt taxi nhưng không cần vì không xa.",
        "Bài không nhắc đến tàu hỏa."
       ],
       "g": "就行 = là được."
      }
     },
     {
      "id": "b20-k1-c4",
      "q": "||Người kia có thói quen gì?",
      "o": [
       "常 忘记 手机 在 哪儿|cháng wàngjì shǒujī zài nǎr",
       "常 打车|cháng dǎchē",
       "常 很 晚 回家|cháng hěn wǎn huíjiā"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6 nói 我常忘记手机在哪儿, dòng 7 bạn nói 你常常找手机！",
       "n": [
        "Bài không nói hay đi taxi.",
        "Bài không nói về nhà muộn."
       ],
       "g": "常 / 常常 = thường, hay."
      }
     }
    ]
   },
   {
    "id": "b20-k2",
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
    ],
    "qs": [
     {
      "id": "b20-k2-c1",
      "q": "||Người kia có hay đến quán này không, vì sao?",
      "o": [
       "常常 来， 包子 很 好吃|chángcháng lái, bāozi hěn hǎochī",
       "不 常 来|bù cháng lái",
       "常常 来， 面条儿 很 好吃|chángcháng lái, miàntiáor hěn hǎochī"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2 nói 常常来，这儿的包子很好吃.",
       "n": [
        "Người đó nói hay đến.",
        "Bánh bao mới là món được khen."
       ],
       "g": "你常来…吗？ = cậu có hay đến … không?"
      }
     },
     {
      "id": "b20-k2-c2",
      "q": "||Vì sao hôm qua người đó không đến?",
      "o": [
       "太 忙 了|tài máng le",
       "生病 了|shēngbìng le",
       "下雨 了|xiàyǔ le"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4 nói 昨天没来，我太忙了.",
       "n": [
        "Bài không nói bị ốm.",
        "Bài không nói đến thời tiết."
       ],
       "g": "没 + động từ: đã không (việc đã qua). 不 dùng cho ý muốn: 我不吃了."
      }
     },
     {
      "id": "b20-k2-c3",
      "q": "||Người đó còn muốn ăn gì?",
      "o": [
       "面条儿|miàntiáor",
       "米饭|mǐfàn",
       "鸡蛋|jīdàn"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6 nói 我还想吃面条儿.",
       "n": [
        "Bài không nhắc đến cơm.",
        "Bài không nhắc đến trứng."
       ],
       "g": "还 = còn, thêm nữa. 别的 = cái khác."
      }
     },
     {
      "id": "b20-k2-c4",
      "q": "||Cuối bài hai người hẹn gì?",
      "o": [
       "下次 再 来|xiàcì zài lái",
       "明天 不 来|míngtiān bù lái",
       "不 来 了|bù lái le"
      ],
      "e": 6,
      "x": {
       "y": "Dòng 7 nói 下次我们再来！",
       "n": [
        "Bài không nói chuyện ngày mai.",
        "Hai người hẹn lại đến."
       ],
       "g": "再 = lại, lần nữa (việc chưa xảy ra)."
      }
     }
    ]
   },
   {
    "id": "b20-k3",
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
    ],
    "qs": [
     {
      "id": "b20-k3-c1",
      "q": "大明 的 哥哥 是 做 什么 的？|Dàmíng de gēge shì zuò shénme de?|Anh trai Đại Minh làm nghề gì?",
      "o": [
       "工人|gōngrén",
       "医生|yīshēng",
       "老师|lǎoshī"
      ],
      "e": 0,
      "x": {
       "y": "Câu 1 viết 他是工人.",
       "n": [
        "Bài không nói anh ấy là bác sĩ.",
        "Bài không nói anh ấy là giáo viên."
       ],
       "g": "比 + người + 大 + số tuổi: 比大明大十岁."
      }
     },
     {
      "id": "b20-k3-c2",
      "q": "||Chủ nhật anh trai làm gì?",
      "o": [
       "跟 孩子 去 玩儿|gēn háizi qù wánr",
       "上班|shàngbān",
       "很 晚 回家|hěn wǎn huíjiā"
      ],
      "e": 2,
      "x": {
       "y": "Câu 3 viết 星期天他不上班，就跟孩子去玩儿.",
       "n": [
        "Chủ nhật anh không đi làm.",
        "Về muộn là chuyện từ thứ Hai đến thứ Sáu."
       ],
       "g": "就 = thì (nối hai việc)."
      }
     },
     {
      "id": "b20-k3-c3",
      "q": "||Lúc hai bạn đến, anh trai đang làm gì?",
      "o": [
       "洗 衣服|xǐ yīfu",
       "工作|gōngzuò",
       "吃饭|chīfàn"
      ],
      "e": 4,
      "x": {
       "y": "Câu 5 viết 他正在洗衣服.",
       "n": [
        "Hôm đó anh ở nhà, không đi làm.",
        "Mọi người ăn cơm sau khi hai bạn đến (câu 6)."
       ],
       "g": "…的时候，… 正在 + động từ = lúc …, ai đó đang làm gì."
      }
     },
     {
      "id": "b20-k3-c4",
      "q": "||Anh trai đón hai bạn thế nào?",
      "o": [
       "笑 着 说： 你们 来 了！|xiào zhe shuō: nǐmen lái le!",
       "很 不 高兴|hěn bù gāoxìng",
       "说： 别 来 了！|shuō: bié lái le!"
      ],
      "e": 5,
      "x": {
       "y": "Câu 6 viết 他笑着说：你们来了！",
       "n": [
        "Anh cười, vui vẻ.",
        "Lúc về anh còn nói 下次再来！ (câu 7)."
       ],
       "g": "Động từ + 着: làm gì trong lúc làm việc khác: 笑着说."
      }
     }
    ]
   }
  ]
 },
 "21": {
  "texts": [
   {
    "id": "b21-k1",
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
    ],
    "qs": [
     {
      "id": "b21-k1-c1",
      "q": "||Người kia muốn uống gì?",
      "o": [
       "一点儿 茶|yìdiǎnr chá",
       "一点儿 水|yìdiǎnr shuǐ",
       "牛奶|niúnǎi"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2 nói 我想喝一点儿茶.",
       "n": [
        "Bài không nhắc đến nước.",
        "Bài không nhắc đến sữa."
       ],
       "g": "一点儿 + danh từ = một chút."
      }
     },
     {
      "id": "b21-k1-c2",
      "q": "这 个 饭店 什么 最 好吃？|zhè ge fàndiàn shénme zuì hǎochī?|Quán này món gì ngon nhất?",
      "o": [
       "包子|bāozi",
       "面条儿|miàntiáor",
       "茶|chá"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4 nói 包子最好吃，面条儿也非常好吃.",
       "n": [
        "Mì cũng rất ngon nhưng không phải ngon nhất.",
        "Trà là đồ uống."
       ],
       "g": "最 + tính từ = … nhất. 非常 = vô cùng."
      }
     },
     {
      "id": "b21-k1-c3",
      "q": "||Vì sao nên đến sớm?",
      "o": [
       "人 真 多， 有的 人 等 了 一 个 小时|rén zhēn duō, yǒude rén děng le yí ge xiǎoshí",
       "饭店 很 早 关 门|fàndiàn hěn zǎo guān mén",
       "包子 很 少|bāozi hěn shǎo"
      ],
      "e": 6,
      "x": {
       "y": "Dòng 5 nói 人真多, dòng 7 nói 有的人等了一个小时！",
       "n": [
        "Bài không nói quán đóng cửa sớm.",
        "Bài không nói bánh bao ít."
       ],
       "g": "最好 + động từ = tốt nhất là. 有的人 = có người."
      }
     },
     {
      "id": "b21-k1-c4",
      "q": "他们 几 点 来 的？|tāmen jǐ diǎn lái de?|Hôm nay hai người đến quán lúc mấy giờ?",
      "o": [
       "十一 点|shíyī diǎn",
       "十二 点|shí'èr diǎn",
       "一 点|yī diǎn"
      ],
      "e": 7,
      "x": {
       "y": "Dòng 8 nói 十一点就来了.",
       "n": [
        "Bài không nhắc đến mười hai giờ.",
        "Một tiếng (一个小时) là thời gian có người phải đợi."
       ],
       "g": "就 + động từ + 了: đã … (sớm hơn mong đợi)."
      }
     }
    ]
   },
   {
    "id": "b21-k2",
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
    ],
    "qs": [
     {
      "id": "b21-k2-c1",
      "q": "王 老师 去 过 北京 吗？|Wáng lǎoshī qù guo Běijīng ma?|Cô Vương đã từng đến Bắc Kinh chưa?",
      "o": [
       "去 过 很 多 次|qù guo hěn duō cì",
       "没有 去 过|méiyǒu qù guo",
       "去 过 一 次|qù guo yí cì"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2 nói 去过很多次.",
       "n": [
        "Cô đã đi rồi.",
        "Cô đi nhiều lần."
       ],
       "g": "Động từ + 过 = đã từng."
      }
     },
     {
      "id": "b21-k2-c2",
      "q": "||Các bạn thấy Bắc Kinh thế nào?",
      "o": [
       "非常 好， 有些 地方 人 太 多|fēicháng hǎo, yǒuxiē dìfang rén tài duō",
       "不 好|bù hǎo",
       "人 很 少|rén hěn shǎo"
      ],
      "e": 2,
      "x": {
       "y": "Dòng 3 nói 北京非常好，有些地方人太多了.",
       "n": [
        "Bài nói rất đẹp.",
        "Có chỗ đông người quá."
       ],
       "g": "有些 = có một số."
      }
     },
     {
      "id": "b21-k2-c3",
      "q": "||Cô Vương khuyên đi vào tháng nào?",
      "o": [
       "十 月|shí yuè",
       "上 个 月|shàng ge yuè",
       "明年 一 月|míngnián yī yuè"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4 nói 你们最好十月去，十月的北京最好看.",
       "n": [
        "上个月 là lúc các bạn đã đi (dòng 2).",
        "Bài không nhắc đến tháng Một."
       ],
       "g": "最好 + động từ = nên. 上个月 tháng trước, 下个月 tháng sau."
      }
     },
     {
      "id": "b21-k2-c4",
      "q": "||Cuối cùng các bạn quyết định thế nào?",
      "o": [
       "明年 十 月 再 去|míngnián shí yuè zài qù",
       "今年 不 去 了|jīnnián bú qù le",
       "下 个 月 再 去|xià ge yuè zài qù"
      ],
      "e": 6,
      "x": {
       "y": "Dòng 7 nói 那我们明年十月再去！",
       "n": [
        "Các bạn muốn đi lại.",
        "Hẹn tháng Mười năm sau, không phải tháng sau."
       ],
       "g": "再 = lại (việc sẽ làm)."
      }
     }
    ]
   },
   {
    "id": "b21-k3",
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
    ],
    "qs": [
     {
      "id": "b21-k3-c1",
      "q": "||Tan lớp các bạn làm gì?",
      "o": [
       "有的 回家， 有的 去 图书馆|yǒude huíjiā, yǒude qù túshūguǎn",
       "都 回家|dōu huíjiā",
       "都 去 图书馆|dōu qù túshūguǎn"
      ],
      "e": 0,
      "x": {
       "y": "Câu 1 viết 我们班的同学有的回家，有的去图书馆.",
       "n": [
        "Có bạn đến thư viện.",
        "Có bạn về nhà."
       ],
       "g": "有的…，有的… = người thì …, người thì …."
      }
     },
     {
      "id": "b21-k3-c2",
      "q": "||Vì sao Tiểu Văn thích thư viện nhất?",
      "o": [
       "那儿 没有 人 说话|nàr méiyǒu rén shuōhuà",
       "那儿 有 大明|nàr yǒu Dàmíng",
       "那儿 有 王 老师|nàr yǒu Wáng lǎoshī"
      ],
      "e": 1,
      "x": {
       "y": "Câu 2 viết 我最喜欢去图书馆，那儿没有人说话.",
       "n": [
        "Bài không nói Đại Minh ở thư viện.",
        "Bài không nói cô Vương ở đó."
       ],
       "g": "最 + động từ: 最喜欢 = thích nhất."
      }
     },
     {
      "id": "b21-k3-c3",
      "q": "||Ai dạy Tiểu Văn những chữ chưa biết viết?",
      "o": [
       "大明|Dàmíng",
       "王 老师|Wáng lǎoshī",
       "图书馆 的 人|túshūguǎn de rén"
      ],
      "e": 3,
      "x": {
       "y": "Câu 4 viết 我问大明，他非常认真地教了我一些.",
       "n": [
        "Cô Vương chỉ khuyên viết và đọc thường xuyên.",
        "Bài không nói người ở thư viện dạy."
       ],
       "g": "Tính từ + 地 + động từ: 认真地教."
      }
     },
     {
      "id": "b21-k3-c4",
      "q": "||Bây giờ Tiểu Văn viết được bao nhiêu chữ Hán?",
      "o": [
       "五百 多 个|wǔbǎi duō ge",
       "三百 个|sānbǎi ge",
       "一些|yìxiē"
      ],
      "e": 6,
      "x": {
       "y": "Câu 7 viết 现在我会写五百多个汉字了！",
       "n": [
        "Bài này không nhắc đến ba trăm.",
        "一些 là số chữ Đại Minh dạy hôm qua."
       ],
       "g": "Số + 多 + lượng từ = hơn: 五百多个."
      }
     }
    ]
   }
  ]
 },
 "22": {
  "texts": [
   {
    "id": "b22-k1",
    "t": "Trà hay nước?",
    "hz": "茶还是水",
    "lines": [
     "A|小文， 你 喝 茶 还是 喝 水？|Xiǎo Wén, nǐ hē chá háishi hē shuǐ?|Tiểu Văn, cháu uống trà hay uống nước?",
     "B|喝 茶 吧， 谢谢 奶奶！|hē chá ba, xièxie nǎinai!|Cho cháu trà ạ, cảm ơn bà!",
     "A|家里 还有 包子， 你 要 吗？|jiālǐ háiyǒu bāozi, nǐ yào ma?|Trong nhà còn bánh bao, cháu ăn không?",
     "B|真的 吗？ 我 正 想 吃 呢！|zhēnde ma? wǒ zhèng xiǎng chī ne!|Thật ạ? Cháu đang muốn ăn đây!",
     "A|你 等 一下儿， 我 去 拿。|nǐ děng yíxiàr, wǒ qù ná.|Cháu đợi một chút, bà đi lấy.",
     "B|不用， 奶奶， 我 跟 您 一起 去 拿。|búyòng, nǎinai, wǒ gēn nín yìqǐ qù ná.|Không cần đâu bà, cháu đi lấy cùng bà."
    ],
    "qs": [
     {
      "id": "b22-k1-c1",
      "q": "小文 喝 什么？|Xiǎo Wén hē shénme?|Tiểu Văn uống gì?",
      "o": [
       "茶|chá",
       "水|shuǐ",
       "牛奶|niúnǎi"
      ],
      "e": 1,
      "x": {
       "y": "Bà hỏi 喝茶还是喝水？, dòng 2 Tiểu Văn chọn 喝茶吧.",
       "n": [
        "Tiểu Văn không chọn nước.",
        "Bài không nhắc đến sữa."
       ],
       "g": "Câu hỏi lựa chọn: A 还是 B？ Không thêm 吗."
      }
     },
     {
      "id": "b22-k1-c2",
      "q": "||Bà mời Tiểu Văn ăn gì?",
      "o": [
       "包子|bāozi",
       "面条儿|miàntiáor",
       "水果|shuǐguǒ"
      ],
      "e": 2,
      "x": {
       "y": "Dòng 3 nói 家里还有包子，你要吗？",
       "n": [
        "Bài không nhắc đến mì.",
        "Bài không nhắc đến hoa quả."
       ],
       "g": "还有 = vẫn còn. 真的吗？ = thật ạ?"
      }
     },
     {
      "id": "b22-k1-c3",
      "q": "||Cuối cùng Tiểu Văn làm gì?",
      "o": [
       "跟 奶奶 一起 去 拿|gēn nǎinai yìqǐ qù ná",
       "等 一下儿|děng yíxiàr",
       "不 吃 包子|bù chī bāozi"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6 nói 不用，奶奶，我跟您一起去拿.",
       "n": [
        "Bà bảo đợi, nhưng Tiểu Văn không muốn bà đi một mình.",
        "Tiểu Văn đang muốn ăn (dòng 4)."
       ],
       "g": "跟 + người + 一起 + động từ = cùng ai làm gì. 不用 = không cần."
      }
     }
    ]
   },
   {
    "id": "b22-k2",
    "t": "Cùng đi xem phim",
    "hz": "一块儿去看电影",
    "lines": [
     "A|星期天 你 在家 还是 出去？|xīngqītiān nǐ zàijiā háishi chūqu?|Chủ nhật cậu ở nhà hay ra ngoài?",
     "B|这 个 星期 很 累， 我 不大 想 出去。|zhè ge xīngqī hěn lèi, wǒ búdà xiǎng chūqu.|Tuần này mệt quá, mình không muốn ra ngoài lắm.",
     "A|我们 一块儿 去 看 电影 吧， 下午 两 点 的。|wǒmen yíkuàir qù kàn diànyǐng ba, xiàwǔ liǎng diǎn de.|Chúng mình cùng đi xem phim đi, suất hai giờ chiều.",
     "B|要 买 票 吗？|yào mǎi piào ma?|Có phải mua vé không?",
     "A|不用， 我 有 票。|búyòng, wǒ yǒu piào.|Không cần, mình có vé rồi.",
     "B|太 好 了！ 我 上午 休息 一下儿， 下午 跟 你 去。|tài hǎo le! wǒ shàngwǔ xiūxi yíxiàr, xiàwǔ gēn nǐ qù.|Tuyệt quá! Buổi sáng mình nghỉ một chút, buổi chiều đi với cậu."
    ],
    "qs": [
     {
      "id": "b22-k2-c1",
      "q": "||Vì sao người kia không muốn ra ngoài lắm?",
      "o": [
       "这 个 星期 很 累|zhè ge xīngqī hěn lèi",
       "没有 票|méiyǒu piào",
       "要 学习|yào xuéxí"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2 nói 这个星期很累，我不大想出去.",
       "n": [
        "Bạn đã có vé (dòng 5).",
        "Bài không nói phải học."
       ],
       "g": "不大 = không … lắm: 不大想."
      }
     },
     {
      "id": "b22-k2-c2",
      "q": "||Có cần mua vé không?",
      "o": [
       "不用 买|búyòng mǎi",
       "要 买 票|yào mǎi piào",
       "票 很 贵|piào hěn guì"
      ],
      "e": 4,
      "x": {
       "y": "Dòng 4 hỏi 要买票吗？, dòng 5 đáp 不用，我有票.",
       "n": [
        "Bạn đã có vé.",
        "Bài không nói giá vé."
       ],
       "g": "要…吗？ = có cần … không? 不用 = không cần."
      }
     },
     {
      "id": "b22-k2-c3",
      "q": "||Ngày Chủ nhật người kia sắp xếp thế nào?",
      "o": [
       "上午 休息， 下午 去 看 电影|shàngwǔ xiūxi, xiàwǔ qù kàn diànyǐng",
       "上午 看 电影， 下午 休息|shàngwǔ kàn diànyǐng, xiàwǔ xiūxi",
       "在家 休息 一 天|zàijiā xiūxi yì tiān"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6 nói 我上午休息一下儿，下午跟你去.",
       "n": [
        "Phim chiếu hai giờ chiều.",
        "Buổi chiều người đó đi xem phim."
       ],
       "g": "一块儿 = cùng nhau. Động từ + 一下儿 = … một chút."
      }
     }
    ]
   },
   {
    "id": "b22-k3",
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
    ],
    "qs": [
     {
      "id": "b22-k3-c1",
      "q": "||Vì sao Tiểu Văn về Việt Nam?",
      "o": [
       "她 想 她 的 家人 了|tā xiǎng tā de jiārén le",
       "她 不 喜欢 这儿|tā bù xǐhuan zhèr",
       "她 要 工作|tā yào gōngzuò"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2 nói 我回越南，我想我的家人了.",
       "n": [
        "Bài không nói Tiểu Văn không thích ở đây.",
        "Bài không nói về công việc."
       ],
       "g": "想 + người = nhớ ai. 还是 dùng trong câu hỏi lựa chọn."
      }
     },
     {
      "id": "b22-k3-c2",
      "q": "小文 什么 时候 回来？|Xiǎo Wén shénme shíhou huílai?|Khi nào Tiểu Văn quay lại?",
      "o": [
       "下 个 月|xià ge yuè",
       "明年|míngnián",
       "下 个 星期|xià ge xīngqī"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4 nói 下个月回来.",
       "n": [
        "Bài không nói năm sau.",
        "Tháng sau, không phải tuần sau."
       ],
       "g": "回来 = quay lại. 下个月 = tháng sau."
      }
     },
     {
      "id": "b22-k3-c3",
      "q": "||Đại Minh xin điều gì?",
      "o": [
       "跟 小文 一起 去 越南|gēn Xiǎo Wén yìqǐ qù Yuènán",
       "小文 在 这儿|Xiǎo Wén zài zhèr",
       "小文 教 他 中文|Xiǎo Wén jiāo tā Zhōngwén"
      ],
      "e": 4,
      "x": {
       "y": "Dòng 5 nói 我能跟你一起去越南吗？, dòng 6 Tiểu Văn đồng ý.",
       "n": [
        "Tiểu Văn đã quyết định về Việt Nam.",
        "Đại Minh muốn học tiếng Việt, không phải tiếng Trung."
       ],
       "g": "能…吗？ xin phép, hỏi có thể không."
      }
     },
     {
      "id": "b22-k3-c4",
      "q": "||Đại Minh nhờ Tiểu Văn việc gì cho chuyến đi?",
      "o": [
       "多 教 他 越南 话|duō jiāo tā Yuènán huà",
       "给 他 买 票|gěi tā mǎi piào",
       "跟 他 去 北京|gēn tā qù Běijīng"
      ],
      "e": 6,
      "x": {
       "y": "Dòng 7 nói 我的越南话不大好，你要多教我！",
       "n": [
        "Bài không nhắc đến vé.",
        "Hai bạn đi Việt Nam, không phải Bắc Kinh."
       ],
       "g": "要 + động từ = phải. 多 + động từ = làm nhiều."
      }
     }
    ]
   },
   {
    "id": "b22-k4",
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
    ],
    "qs": [
     {
      "id": "b22-k4-c1",
      "q": "||Tiểu Văn sang Trung Quốc được bao lâu?",
      "o": [
       "半年 多|bànnián duō",
       "一 年|yì nián",
       "两 年|liǎng nián"
      ],
      "e": 0,
      "x": {
       "y": "Câu 1 viết 我来中国半年多了.",
       "n": [
        "Hơn nửa năm, chưa đến một năm.",
        "Bài không nói hai năm."
       ],
       "g": "Thời gian + 多 = hơn: 半年多."
      }
     },
     {
      "id": "b22-k4-c2",
      "q": "||Những ai là bạn của Tiểu Văn ở đây?",
      "o": [
       "大明、 王 老师 和 大明 的 家人|Dàmíng, Wáng lǎoshī hé Dàmíng de jiārén",
       "大明 和 她 的 网友|Dàmíng hé tā de wǎngyǒu",
       "王 老师 的 孩子|Wáng lǎoshī de háizi"
      ],
      "e": 1,
      "x": {
       "y": "Câu 2 viết 大明、王老师，还有大明的家人.",
       "n": [
        "Bài này không nhắc đến bạn trên mạng.",
        "Bài không nhắc đến con cô Vương."
       ],
       "g": "还有 = còn có."
      }
     },
     {
      "id": "b22-k4-c3",
      "q": "||Lúc nhớ nhà Tiểu Văn làm gì?",
      "o": [
       "给 妈妈 打电话|gěi māma dǎdiànhuà",
       "跟 大明 吃饭|gēn Dàmíng chīfàn",
       "去 图书馆|qù túshūguǎn"
      ],
      "e": 4,
      "x": {
       "y": "Câu 5 viết 有的时候我想家，我就给妈妈打电话.",
       "n": [
        "Ăn cơm với Đại Minh là việc Tiểu Văn thường làm, không phải lúc nhớ nhà.",
        "Bài này không nhắc đến thư viện."
       ],
       "g": "想家 = nhớ nhà. 就 = liền, thì."
      }
     },
     {
      "id": "b22-k4-c4",
      "q": "||Tháng sau chuyện gì xảy ra?",
      "o": [
       "小文 回 越南， 大明 也 去|Xiǎo Wén huí Yuènán, Dàmíng yě qù",
       "大明 回 越南|Dàmíng huí Yuènán",
       "小文 的 妈妈 来 中国|Xiǎo Wén de māma lái Zhōngguó"
      ],
      "e": 5,
      "x": {
       "y": "Câu 6 viết 下个月我回越南，大明也跟我一块儿去.",
       "n": [
        "Đại Minh là người Trung Quốc, cậu ấy đi cùng chứ không phải về.",
        "Bài không nói mẹ sang."
       ],
       "g": "跟 + người + 一块儿 + động từ = cùng ai làm gì."
      }
     }
    ]
   }
  ]
 }
};
