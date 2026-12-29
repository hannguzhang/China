/* Bài khóa của 22 bài HSK 1 và 10 bài HSK 2 (bài 23–32, ba bài khóa mỗi bài; phần HSK 2 tạo bằng tools/tao-bai-khoa-hsk2.py từ docs/HSK2-NGUON-BAI-KHOA.txt, câu hỏi soạn ở bước 3) (js/khoa.js). Tự soạn cho web này: mỗi bài ba đến năm bài khóa (hội thoại và đoạn văn) có bối cảnh,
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
     "A|是， 我 是 小文。 谢谢 你！|shì, wǒ shì Xiǎo Wén. xièxie nǐ!|Đúng, mình là Tiểu Văn. Cảm ơn bạn!",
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
   },
   {
    "id": "b01-k5",
    "t": "Gọi điện thoại",
    "hz": "喂，你好",
    "lines": [
     "A|喂， 你好！ 请问 你 是 谁？|wèi, nǐ hǎo! qǐngwèn nǐ shì shéi?|A lô, xin chào! Xin hỏi ai đấy ạ?",
     "B|我 是 大明。 你 是 小文 吗？|wǒ shì Dàmíng. nǐ shì Xiǎowén ma?|Mình là Đại Minh. Cậu là Tiểu Văn à?",
     "A|是 我。 你 好 吗？|shì wǒ. nǐ hǎo ma?|Mình đây. Cậu khỏe không?",
     "B|我 很 好， 谢谢！ 你 呢？|wǒ hěn hǎo, xièxie! nǐ ne?|Mình khỏe, cảm ơn! Còn cậu?",
     "A|我 也 很 好。|wǒ yě hěn hǎo.|Mình cũng khỏe.",
     "B|好， 再见！|hǎo, zàijiàn!|Ừ, tạm biệt nhé!",
     "A|再见！|zàijiàn!|Tạm biệt!"
    ],
    "qs": [
     {
      "id": "b01-k5-c1",
      "q": "||Người gọi điện là ai?",
      "o": [
       "大明|Dàmíng",
       "小文|Xiǎowén",
       "他们|tāmen"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2: 我是大明.",
       "n": [
        "Tiểu Văn là người nghe máy (dòng 3: 是我).",
        "Chỉ có một người gọi điện."
       ],
       "g": "喂 (wèi): a lô, câu mở đầu khi nghe điện thoại. 你好: xin chào."
      }
     },
     {
      "id": "b01-k5-c2",
      "q": "小文 好 吗？|Xiǎowén hǎo ma?|Tiểu Văn có khỏe không?",
      "o": [
       "很 好|hěn hǎo",
       "不 好|bù hǎo",
       "不 是|bú shì"
      ],
      "e": 4,
      "x": {
       "y": "Dòng 5: 我也很好.",
       "n": [
        "Tiểu Văn nói 很好, không nói 不好.",
        "不是 phủ định 是, không dùng để trả lời câu hỏi sức khỏe."
       ],
       "g": "你好吗？ hỏi thăm sức khỏe; trả lời: 我很好."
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
     "A|我 十九 岁。 你 家 有 几 口 人？|wǒ shíjiǔ suì. nǐ jiā yǒu jǐ kǒu rén?|Chị mười chín tuổi. Nhà em có mấy người?",
     "B|我 家 有 五 口 人。 他 是 谁？|wǒ jiā yǒu wǔ kǒu rén. tā shì shéi?|Nhà em có năm người. Anh kia là ai thế?",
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
      "q": "你 家 有 几 口 人？|nǐ jiā yǒu jǐ kǒu rén?|Nhà em bé có mấy người?",
      "o": [
       "五 口 人|wǔ kǒu rén",
       "八 口 人|bā kǒu rén",
       "三 口 人|sān kǒu rén"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4 em bé nói 我家有五口人.",
       "n": [
        "八 là tuổi của em bé.",
        "Bài không nhắc đến số ba."
       ],
       "g": "Hỏi số người trong nhà: 你家有几口人？ Trả lời: 我家有五口人。 口 là lượng từ đếm người trong gia đình, đi cùng 人 phía sau. 家 (nhà) học ở bài 10, 人 (người) học ở bài 4."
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
   },
   {
    "id": "b02-k5",
    "t": "Táo nào của em?",
    "hz": "哪个是你的",
    "lines": [
     "A|这个 苹果 是 你 的 吗？|zhège píngguǒ shì nǐ de ma?|Quả táo này là của cháu à?",
     "B|不 是， 那个 是 我 的。|bú shì, nàge shì wǒ de.|Không ạ, quả kia mới là của cháu.",
     "A|哪个？ 那个 吗？|nǎge? nàge ma?|Quả nào? Quả kia à?",
     "B|是。 谢谢 您！|shì. xièxie nín!|Vâng. Cảm ơn bác!",
     "A|不客气。 你 有 几 个 苹果？|búkèqi. nǐ yǒu jǐ ge píngguǒ?|Không có gì. Cháu có mấy quả táo?",
     "B|我 有 两 个。 您 有 多少 个？|wǒ yǒu liǎng ge. nín yǒu duōshao ge?|Cháu có hai quả. Bác có bao nhiêu quả?",
     "A|我 有 一 千 个！|wǒ yǒu yì qiān ge!|Bác có một nghìn quả!"
    ],
    "qs": [
     {
      "id": "b02-k5-c1",
      "q": "||Bác có bao nhiêu quả táo?",
      "o": [
       "一 千 个|yì qiān ge",
       "两 个|liǎng ge",
       "一 百 个|yì bǎi ge"
      ],
      "e": 6,
      "x": {
       "y": "Dòng 7: 我有一千个！",
       "n": [
        "Hai quả là của cháu bé (dòng 6).",
        "Bài nói 一千, không phải 一百."
       ],
       "g": "千 = nghìn: 一千 (1 000), 两千 (2 000). 百 = trăm."
      }
     },
     {
      "id": "b02-k5-c2",
      "q": "||Cháu bé có mấy quả táo?",
      "o": [
       "两 个|liǎng ge",
       "一 个|yí ge",
       "一 千 个|yì qiān ge"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6: 我有两个.",
       "n": [
        "Bài không nói một quả.",
        "Một nghìn quả là của bác (dòng 7)."
       ],
       "g": "几 hỏi số nhỏ (thường dưới 10), 多少 hỏi số bất kỳ."
      }
     },
     {
      "id": "b02-k5-c3",
      "q": "||Quả táo nào là của cháu bé?",
      "o": [
       "那个|nàge",
       "这个|zhège",
       "没有|méiyǒu"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2: 那个是我的.",
       "n": [
        "Cháu bé nói quả này 不是 của mình.",
        "Cháu bé có táo (dòng 2, dòng 6)."
       ],
       "g": "这个 = cái này (gần), 那个 = cái kia (xa), 哪个 = cái nào?"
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
   },
   {
    "id": "b03-k5",
    "t": "Chó mèo nhà tôi",
    "hz": "我的狗和猫",
    "lines": [
     "|我 有 一 只 狗 和 两 只 猫。|wǒ yǒu yì zhī gǒu hé liǎng zhī māo.|Tôi có một con chó và hai con mèo.",
     "|狗 是 爸爸 的， 它 很 好。|gǒu shì bàba de, tā hěn hǎo.|Con chó là của bố, nó rất ngoan.",
     "|猫 是 我 和 妹妹 的。|māo shì wǒ hé mèimei de.|Mèo là của tôi và em gái.",
     "|它们 都 是 我们 的 家人。|tāmen dōu shì wǒmen de jiārén.|Chúng nó đều là người nhà của chúng tôi.",
     "|哥哥 没有 狗， 也 没有 猫。|gēge méiyǒu gǒu, yě méiyǒu māo.|Anh trai không có chó, cũng không có mèo.",
     "|你 呢？ 你 有 猫 吗？|nǐ ne? nǐ yǒu māo ma?|Còn bạn? Bạn có mèo không?"
    ],
    "qs": [
     {
      "id": "b03-k5-c1",
      "q": "||Tôi có mấy con mèo?",
      "o": [
       "两 只|liǎng zhī",
       "一 只|yì zhī",
       "三 只|sān zhī"
      ],
      "e": 0,
      "x": {
       "y": "Dòng 1: 两只猫.",
       "n": [
        "一只 là con chó.",
        "Bài không nói ba con."
       ],
       "g": "只 (zhī): lượng từ cho con vật: 一只狗, 两只猫."
      }
     },
     {
      "id": "b03-k5-c2",
      "q": "||Con chó là của ai?",
      "o": [
       "爸爸|bàba",
       "妹妹|mèimei",
       "哥哥|gēge"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2: 狗是爸爸的.",
       "n": [
        "Em gái cùng tôi nuôi mèo (dòng 3).",
        "Anh trai không có chó (dòng 5)."
       ],
       "g": "它 = nó (con vật, đồ vật); 它们 = chúng nó."
      }
     },
     {
      "id": "b03-k5-c3",
      "q": "||Anh trai có con vật nào?",
      "o": [
       "没有|méiyǒu",
       "一 只 狗|yì zhī gǒu",
       "一 只 猫|yì zhī māo"
      ],
      "e": 4,
      "x": {
       "y": "Dòng 5: 哥哥没有狗，也没有猫.",
       "n": [
        "Con chó là của bố.",
        "Mèo là của tôi và em gái."
       ],
       "g": "没有 = không có. 也 = cũng."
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
   },
   {
    "id": "b04-k6",
    "t": "Người phụ nữ kia là ai?",
    "hz": "那个女士是谁",
    "lines": [
     "A|大明， 你 哥哥 在 哪儿？|Dàmíng, nǐ gēge zài nǎr?|Đại Minh, anh trai cậu đâu?",
     "B|他 去 公司 了。|tā qù gōngsī le.|Anh mình đến công ty rồi.",
     "A|他 在 公司 做 什么？|tā zài gōngsī zuò shénme?|Anh cậu làm gì ở công ty?",
     "B|他 是 工人。|tā shì gōngrén.|Anh mình là công nhân.",
     "A|那个 女士 是 谁？ 是 你 妈妈 吗？|nàge nǚshì shì shéi? shì nǐ māma ma?|Người phụ nữ kia là ai? Là mẹ cậu à?",
     "B|不 是， 她 是 王 老师。 我们 大家 都 是 她 的 学生。|bú shì, tā shì Wáng lǎoshī. wǒmen dàjiā dōu shì tā de xuésheng.|Không phải, đó là cô Vương. Tất cả chúng mình đều là học trò của cô.",
     "A|王 老师 好！|Wáng lǎoshī hǎo!|Chào cô Vương ạ!"
    ],
    "qs": [
     {
      "id": "b04-k6-c1",
      "q": "大明 的 哥哥 去 哪儿 了？|Dàmíng de gēge qù nǎr le?|Anh trai Đại Minh đi đâu rồi?",
      "o": [
       "公司|gōngsī",
       "朋友 那儿|péngyou nàr",
       "王 老师 那儿|Wáng lǎoshī nàr"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2: 他去公司了.",
       "n": [
        "Bài không nói anh trai đến chỗ bạn.",
        "Cô Vương đang ở đây, không phải nơi anh trai đến."
       ],
       "g": "公司 = công ty. 去 + nơi chốn + 了: đã đi đến đó."
      }
     },
     {
      "id": "b04-k6-c2",
      "q": "||Người phụ nữ kia là ai?",
      "o": [
       "王 老师|Wáng lǎoshī",
       "大明 的 妈妈|Dàmíng de māma",
       "医生|yīshēng"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6: 她是王老师.",
       "n": [
        "Đại Minh trả lời 不是 khi được hỏi có phải mẹ không.",
        "Bài không nói cô là bác sĩ."
       ],
       "g": "女士 = quý bà, cô (cách gọi lịch sự với phụ nữ). 大家 = mọi người; 我们大家 = tất cả chúng ta."
      }
     },
     {
      "id": "b04-k6-c3",
      "q": "大明 的 哥哥 是 做 什么 的？|Dàmíng de gēge shì zuò shénme de?|Anh trai Đại Minh làm nghề gì?",
      "o": [
       "工人|gōngrén",
       "医生|yīshēng",
       "学生|xuésheng"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4: 他是工人.",
       "n": [
        "Bài không nói anh trai là bác sĩ (bố Đại Minh mới là bác sĩ, bài 4 khóa 2).",
        "Bài không nói anh trai là học sinh."
       ],
       "g": "是做什么的？ hỏi nghề nghiệp."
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
   },
   {
    "id": "b05-k5",
    "t": "Mười phút nữa",
    "hz": "十分钟",
    "lines": [
     "A|喂， 大明， 你 在 哪儿？|wèi, Dàmíng, nǐ zài nǎr?|A lô, Đại Minh, cậu đang ở đâu?",
     "B|对不起， 我 晚 了。 现在 几 点？|duìbuqǐ, wǒ wǎn le. xiànzài jǐ diǎn?|Xin lỗi, mình muộn rồi. Bây giờ mấy giờ?",
     "A|现在 是 八 点 二十 分。 我 来 了 二十 分钟 了。|xiànzài shì bā diǎn èrshí fēn. wǒ lái le èrshí fēnzhōng le.|Bây giờ là 8 giờ 20. Mình đến được 20 phút rồi.",
     "B|你 在 那儿 吗？ 我 现在 去。|nǐ zài nàr ma? wǒ xiànzài qù.|Cậu vẫn ở đó chứ? Mình đi ngay bây giờ.",
     "A|几 分钟？|jǐ fēnzhōng?|Mấy phút?",
     "B|十 分钟。|shí fēnzhōng.|Mười phút.",
     "A|好， 我 在 这儿。|hǎo, wǒ zài zhèr.|Được, mình ở đây."
    ],
    "qs": [
     {
      "id": "b05-k5-c1",
      "q": "||Tiểu Văn đã đến được bao lâu?",
      "o": [
       "二十 分钟|èrshí fēnzhōng",
       "十 分钟|shí fēnzhōng",
       "八 点 二十 分|bā diǎn èrshí fēn"
      ],
      "e": 2,
      "x": {
       "y": "Dòng 3: 我来了二十分钟了.",
       "n": [
        "Mười phút là thời gian Đại Minh cần để đến (dòng 6).",
        "8 giờ 20 là giờ hiện tại, không phải khoảng thời gian."
       ],
       "g": "分钟 = phút (khoảng thời gian): 二十分钟. 分 = phút (giờ đồng hồ): 八点二十分."
      }
     },
     {
      "id": "b05-k5-c2",
      "q": "||Đại Minh cần mấy phút để đến?",
      "o": [
       "十 分钟|shí fēnzhōng",
       "二十 分钟|èrshí fēnzhōng",
       "半天|bàntiān"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6: 十分钟.",
       "n": [
        "Hai mươi phút là thời gian Tiểu Văn đã chờ.",
        "半天 = nửa ngày, bài không nói."
       ],
       "g": "几分钟？ hỏi mấy phút."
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
    "t": "Cậu sang đây khi nào?",
    "hz": "你是什么时候来的",
    "lines": [
     "A|小文， 你 是 什么 时候 来 的？|Xiǎo Wén, nǐ shì shénme shíhou lái de?|Tiểu Văn, cậu sang đây khi nào?",
     "B|今年 七 月 来 的。|jīnnián qī yuè lái de.|Mình sang hồi tháng Bảy năm nay.",
     "A|你 来 半年 了。 你 的 家人 来 了 吗？|nǐ lái bànnián le. nǐ de jiārén lái le ma?|Cậu sang được nửa năm rồi. Người nhà cậu đã sang thăm chưa?",
     "B|我 妈妈 来 了 一 次， 十 月 来 的。|wǒ māma lái le yí cì, shí yuè lái de.|Mẹ mình sang một lần rồi, hồi tháng Mười.",
     "A|你 爸爸 呢？|nǐ bàba ne?|Còn bố cậu?",
     "B|爸爸 没有 来。 下次 爸爸 妈妈 都 来。|bàba méiyǒu lái. xiàcì bàba māma dōu lái.|Bố mình chưa sang. Lần sau cả bố và mẹ đều sang.",
     "A|下次 是 什么 时候？|xiàcì shì shénme shíhou?|Lần sau là khi nào?",
     "B|明年 一 月， 新年 的 时候。|míngnián yī yuè, xīnnián de shíhou.|Tháng Một năm sau, dịp năm mới.",
     "A|太 好 了！ 上次 我 没有 时间， 下次 我 也 来！|tài hǎo le! shàngcì wǒ méiyǒu shíjiān, xiàcì wǒ yě lái!|Hay quá! Lần trước mình không có thời gian, lần sau mình cũng đến!"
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
   },
   {
    "id": "b07-k5",
    "t": "Tối nay ăn sủi cảo",
    "hz": "吃饺子",
    "lines": [
     "A|妈妈， 今天 晚饭 吃 什么？|māma, jīntiān wǎnfàn chī shénme?|Mẹ ơi, tối nay ăn gì ạ?",
     "B|吃 饺子。 你 喜欢 吃 饺子 吗？|chī jiǎozi. nǐ xǐhuan chī jiǎozi ma?|Ăn sủi cảo. Con có thích ăn sủi cảo không?",
     "A|很 喜欢！ 妈妈， 你 现在 做饭 吗？|hěn xǐhuan! māma, nǐ xiànzài zuòfàn ma?|Thích lắm ạ! Mẹ ơi, bây giờ mẹ nấu cơm ạ?",
     "B|是。 你 饿 了 吗？|shì. nǐ è le ma?|Ừ. Con đói rồi à?",
     "A|饿 了！ 我 想 吃 三十 个 饺子！|è le! wǒ xiǎng chī sānshí ge jiǎozi!|Đói rồi ạ! Con muốn ăn ba mươi cái sủi cảo!",
     "B|太 多 了！ 吃 十 个 吧。|tài duō le! chī shí ge ba.|Nhiều quá! Ăn mười cái thôi."
    ],
    "qs": [
     {
      "id": "b07-k5-c1",
      "q": "||Tối nay nhà ăn gì?",
      "o": [
       "饺子|jiǎozi",
       "米饭|mǐfàn",
       "面条儿|miàntiáor"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2: 吃饺子.",
       "n": [
        "Bài không nói ăn cơm.",
        "Bài không nói ăn mì."
       ],
       "g": "饺子 = sủi cảo. 晚饭 = bữa tối."
      }
     },
     {
      "id": "b07-k5-c2",
      "q": "||Mẹ đang làm gì?",
      "o": [
       "做饭|zuòfàn",
       "吃饭|chīfàn",
       "喝 茶|hē chá"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4: mẹ trả lời 是 khi con hỏi 你现在做饭吗？",
       "n": [
        "Cả nhà chưa ăn, mẹ đang nấu.",
        "Bài không nói uống trà."
       ],
       "g": "做饭 = nấu cơm, nấu ăn (做 = làm, 饭 = cơm)."
      }
     },
     {
      "id": "b07-k5-c3",
      "q": "||Mẹ bảo con ăn mấy cái?",
      "o": [
       "十 个|shí ge",
       "三十 个|sānshí ge",
       "三 个|sān ge"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6: 吃十个吧.",
       "n": [
        "Ba mươi cái là con muốn ăn, mẹ nói 太多了.",
        "Bài không nói ba cái."
       ],
       "g": "太…了: quá… . Động từ + 吧: hãy, thôi (đề nghị)."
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
   },
   {
    "id": "b09-k5",
    "t": "Em có một câu hỏi",
    "hz": "我有一个问题",
    "lines": [
     "B|你们 有 问题 吗？|nǐmen yǒu wèntí ma?|Các em có câu hỏi nào không?",
     "A|老师， 我 有 一 个 问题。 这个 字 怎么 写？|lǎoshī, wǒ yǒu yí ge wèntí. zhège zì zěnme xiě?|Thưa cô, em có một câu hỏi. Chữ này viết thế nào ạ?",
     "B|你 看 我 写。|nǐ kàn wǒ xiě.|Em nhìn cô viết nhé.",
     "A|我 明白 了， 谢谢 老师！|wǒ míngbai le, xièxie lǎoshī!|Em hiểu rồi, cảm ơn cô ạ!",
     "B|好。 我 也 问 你们 一 个 问题： 这个 字 怎么 读？|hǎo. wǒ yě wèn nǐmen yí ge wèntí: zhège zì zěnme dú?|Được. Cô cũng hỏi các em một câu: chữ này đọc thế nào?",
     "A|我 会！ 我 来 回答。|wǒ huì! wǒ lái huídá.|Em biết ạ! Để em trả lời."
    ],
    "qs": [
     {
      "id": "b09-k5-c1",
      "q": "||Học trò hỏi cô điều gì?",
      "o": [
       "这个 字 怎么 写|zhège zì zěnme xiě",
       "这个 字 怎么 读|zhège zì zěnme dú",
       "这个 字 是 什么|zhège zì shì shénme"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2: 这个字怎么写？",
       "n": [
        "Đây là câu cô hỏi lại cả lớp (dòng 5).",
        "Bài không hỏi chữ đó là chữ gì."
       ],
       "g": "问题 = câu hỏi; 问一个问题 = hỏi một câu. 怎么 + động từ: làm thế nào."
      }
     },
     {
      "id": "b09-k5-c2",
      "q": "||Ở dòng 5, cô hỏi các em điều gì?",
      "o": [
       "这个 字 怎么 读|zhège zì zěnme dú",
       "这个 字 怎么 写|zhège zì zěnme xiě",
       "你们 有 问题 吗|nǐmen yǒu wèntí ma"
      ],
      "e": 4,
      "x": {
       "y": "Dòng 5: 这个字怎么读？",
       "n": [
        "Cách viết là câu học trò hỏi ở dòng 2.",
        "Câu này cô hỏi ở dòng 1, không phải dòng 5."
       ],
       "g": "回答 = trả lời; 回答问题 = trả lời câu hỏi."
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
     "A|有 钱， 衣服 也 很 多。 妈妈， 我 的 手机 没有 电 了， 这 是 大明 的 手机。 晚上 打电话， 好 吗？|yǒu qián, yīfu yě hěn duō. māma, wǒ de shǒujī méiyǒu diàn le, zhè shì Dàmíng de shǒujī. wǎnshang dǎdiànhuà, hǎo ma?|Con có tiền, quần áo cũng nhiều. Mẹ ơi, điện thoại con hết pin rồi, đây là máy của Đại Minh. Tối con gọi lại nhé?",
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
       "y": "Dòng 7 nói 我的手机没有电了，这是大明的手机。晚上打电话，好吗？ Điện thoại của Tiểu Văn hết pin nên đang gọi bằng máy của Đại Minh.",
       "n": [
        "Tiểu Văn nói mình có tiền.",
        "Tiểu Văn đang ở nhà Đại Minh."
       ],
       "g": "打电话 = gọi điện."
      }
     }
    ]
   },
   {
    "id": "b10-k5",
    "t": "Áo của con đâu?",
    "hz": "哪件衣服",
    "lines": [
     "A|妈妈， 我 的 衣服 在 哪里？|māma, wǒ de yīfu zài nǎli?|Mẹ ơi, áo của con đâu ạ?",
     "B|哪 件？|nǎ jiàn?|Cái nào?",
     "A|我 昨天 买 的 那 件。|wǒ zuótiān mǎi de nà jiàn.|Cái con mua hôm qua ạ.",
     "B|我 洗 了， 在 门口 的 椅子 那儿。|wǒ xǐ le, zài ménkǒu de yǐzi nàr.|Mẹ giặt rồi, ở chỗ cái ghế cạnh cửa ấy.",
     "A|谢谢 妈妈！ 这 件 是 我 的， 那 件 是 谁 的？|xièxie māma! zhè jiàn shì wǒ de, nà jiàn shì shéi de?|Cảm ơn mẹ! Cái này là của con, còn cái kia của ai ạ?",
     "B|那 件 是 你 哥哥 的。|nà jiàn shì nǐ gēge de.|Cái kia là của anh con."
    ],
    "qs": [
     {
      "id": "b10-k5-c1",
      "q": "||Áo ở đâu?",
      "o": [
       "门口 的 椅子 那儿|ménkǒu de yǐzi nàr",
       "洗手间|xǐshǒujiān",
       "床 那儿|chuáng nàr"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4: 在门口的椅子那儿.",
       "n": [
        "Bài không nói ở nhà vệ sinh.",
        "Bài không nói ở chỗ giường."
       ],
       "g": "椅子 = cái ghế. Danh từ + 那儿: chỗ có vật đó."
      }
     },
     {
      "id": "b10-k5-c2",
      "q": "||Cái áo kia là của ai?",
      "o": [
       "哥哥|gēge",
       "妈妈|māma",
       "爸爸|bàba"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6: 那件是你哥哥的.",
       "n": [
        "Mẹ không nói đó là áo của mẹ.",
        "Bài không nhắc đến bố."
       ],
       "g": "件 (jiàn): lượng từ cho áo, quần áo: 这件衣服, 那件."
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
     "A|她 在 里边 看 电视。|tā zài lǐbian kàn diànshì.|Bé đang xem ti vi ở trong phòng.",
     "B|她 出来 了！ 你 好！|tā chūlai le! nǐ hǎo!|Bé ra rồi kìa! Chào em!"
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
       "y": "Dòng 7 nói 她在里边看电视.",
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
       "y": "Dòng 8 nói 她出来了！你好！: con gái cô Vương đi ra chào.",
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
   },
   {
    "id": "b13-k5",
    "t": "Đi taxi ra sân bay",
    "hz": "坐出租车去机场",
    "lines": [
     "A|我们 怎么 去 机场？ 开车 去 吗？|wǒmen zěnme qù jīchǎng? kāichē qù ma?|Chúng ta ra sân bay bằng gì? Lái xe đi à?",
     "B|不， 我 不 开车。 我们 坐 出租车 去 吧。|bù, wǒ bù kāichē. wǒmen zuò chūzūchē qù ba.|Không, anh không lái xe. Chúng ta đi taxi nhé.",
     "A|出租车 在 哪儿？|chūzūchē zài nǎr?|Taxi ở đâu?",
     "B|你 看， 路口 有 一 辆。|nǐ kàn, lùkǒu yǒu yí liàng.|Em nhìn kìa, ở ngã tư có một chiếc.",
     "A|机场 远 吗？|jīchǎng yuǎn ma?|Sân bay có xa không?",
     "B|不 远， 坐 出租车 四十 分钟。|bù yuǎn, zuò chūzūchē sìshí fēnzhōng.|Không xa, đi taxi bốn mươi phút."
    ],
    "qs": [
     {
      "id": "b13-k5-c1",
      "q": "||Họ ra sân bay bằng gì?",
      "o": [
       "出租车|chūzūchē",
       "火车|huǒchē",
       "飞机|fēijī"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2: 我们坐出租车去吧.",
       "n": [
        "Bài không nói đi tàu hỏa.",
        "Họ ra sân bay để đi máy bay, nhưng đến sân bay bằng taxi."
       ],
       "g": "出租车 = xe taxi. 坐 + phương tiện + 去: đi bằng…"
      }
     },
     {
      "id": "b13-k5-c2",
      "q": "||Đi taxi đến sân bay mất bao lâu?",
      "o": [
       "四十 分钟|sìshí fēnzhōng",
       "十四 分钟|shísì fēnzhōng",
       "四 个 小时|sì ge xiǎoshí"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6: 四十分钟.",
       "n": [
        "四十 (40) khác 十四 (14).",
        "Bài nói phút, không nói giờ."
       ],
       "g": "分钟 = phút; 小时 = tiếng (giờ đồng hồ)."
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
   },
   {
    "id": "b14-k5",
    "t": "Đi siêu thị",
    "hz": "去超市",
    "lines": [
     "A|你 去 哪儿？|nǐ qù nǎr?|Cậu đi đâu đấy?",
     "B|我 去 超市 买 水果。|wǒ qù chāoshì mǎi shuǐguǒ.|Mình đi siêu thị mua hoa quả.",
     "A|超市 的 水果 贵 吗？|chāoshì de shuǐguǒ guì ma?|Hoa quả ở siêu thị có đắt không?",
     "B|不 贵， 很 便宜。 苹果 五 块 一 斤。|bú guì, hěn piányi. píngguǒ wǔ kuài yì jīn.|Không đắt, rẻ lắm. Táo năm đồng một cân.",
     "A|那个 店 也 卖 水果， 你 去 过 吗？|nàge diàn yě mài shuǐguǒ, nǐ qù guo ma?|Cửa hàng kia cũng bán hoa quả, cậu đến đó chưa?",
     "B|去 过。 那个 店 的 水果 贵， 超市 便宜。|qù guo. nàge diàn de shuǐguǒ guì, chāoshì piányi.|Đến rồi. Hoa quả ở cửa hàng đó đắt, siêu thị rẻ."
    ],
    "qs": [
     {
      "id": "b14-k5-c1",
      "q": "||Táo ở siêu thị giá bao nhiêu?",
      "o": [
       "五 块 一 斤|wǔ kuài yì jīn",
       "五 毛 一 斤|wǔ máo yì jīn",
       "十 块 一 斤|shí kuài yì jīn"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4: 苹果五块一斤.",
       "n": [
        "毛 nhỏ hơn 块 (10 毛 = 1 块); bài nói 块.",
        "Bài không nói mười đồng."
       ],
       "g": "便宜 = rẻ; 贵 = đắt. 斤 = cân Trung Quốc (500 g)."
      }
     },
     {
      "id": "b14-k5-c2",
      "q": "||Vì sao bạn ấy mua hoa quả ở siêu thị?",
      "o": [
       "超市 便宜|chāoshì piányi",
       "那个 店 不 卖 水果|nàge diàn bú mài shuǐguǒ",
       "超市 的 水果 贵|chāoshì de shuǐguǒ guì"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6: 那个店的水果贵，超市便宜.",
       "n": [
        "Dòng 5 nói cửa hàng đó cũng bán hoa quả (也卖水果).",
        "Ngược lại: hoa quả ở siêu thị rẻ (dòng 4)."
       ],
       "g": "超市 = siêu thị; 店 = cửa hàng; 卖 = bán (ngược với 买 = mua)."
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
   },
   {
    "id": "b18-k5",
    "t": "Áo mới đẹp không?",
    "hz": "怎么样",
    "lines": [
     "A|小文， 你 看， 这 是 我 的 新 衣服。 怎么样？|Xiǎowén, nǐ kàn, zhè shì wǒ de xīn yīfu. zěnmeyàng?|Tiểu Văn, cậu xem, đây là áo mới của mình. Thế nào?",
     "B|很 漂亮！ 贵 不 贵？|hěn piàoliang! guì bu guì?|Đẹp lắm! Có đắt không?",
     "A|不 贵， 很 便宜， 一百 块。|bú guì, hěn piányi, yìbǎi kuài.|Không đắt, rẻ lắm, một trăm đồng.",
     "B|真 便宜！ 你 在 哪儿 买 的？|zhēn piányi! nǐ zài nǎr mǎi de?|Rẻ thật! Cậu mua ở đâu thế?",
     "A|学校 旁边 的 小 店。|xuéxiào pángbiān de xiǎo diàn.|Ở cửa hàng nhỏ cạnh trường.",
     "B|我 明天 也 去 看 看。|wǒ míngtiān yě qù kànkan.|Mai mình cũng đi xem thử."
    ],
    "qs": [
     {
      "id": "b18-k5-c1",
      "q": "||Tiểu Văn thấy cái áo thế nào?",
      "o": [
       "很 漂亮|hěn piàoliang",
       "很 贵|hěn guì",
       "不 好看|bù hǎokàn"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2: 很漂亮！",
       "n": [
        "Áo giá 100 đồng, cả hai đều nói rẻ.",
        "Tiểu Văn khen đẹp."
       ],
       "g": "怎么样？ = thế nào? dùng để hỏi ý kiến. 漂亮 = đẹp."
      }
     },
     {
      "id": "b18-k5-c2",
      "q": "||Cái áo mua ở đâu?",
      "o": [
       "学校 旁边 的 小 店|xuéxiào pángbiān de xiǎo diàn",
       "超市|chāoshì",
       "商场|shāngchǎng"
      ],
      "e": 4,
      "x": {
       "y": "Dòng 5: 学校旁边的小店.",
       "n": [
        "Bài không nói siêu thị.",
        "Bài không nói trung tâm thương mại."
       ],
       "g": "旁边 = bên cạnh. 店 = cửa hàng."
      }
     },
     {
      "id": "b18-k5-c3",
      "q": "||Cái áo giá bao nhiêu?",
      "o": [
       "一百 块|yìbǎi kuài",
       "一 千 块|yì qiān kuài",
       "十 块|shí kuài"
      ],
      "e": 2,
      "x": {
       "y": "Dòng 3: 一百块.",
       "n": [
        "一千 là một nghìn, bài nói 一百.",
        "Bài không nói mười đồng."
       ],
       "g": "贵不贵？ = có đắt không? (câu hỏi chính phản)."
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
   },
   {
    "id": "b19-k5",
    "t": "Tuyết rơi",
    "hz": "下雪了",
    "lines": [
     "|今天 天气 很 冷， 下 雪 了。|jīntiān tiānqì hěn lěng, xià xuě le.|Hôm nay trời rất lạnh, tuyết rơi rồi.",
     "|山 上 都 是 雪， 很 好看。|shān shang dōu shì xuě, hěn hǎokàn.|Trên núi toàn là tuyết, rất đẹp.",
     "|我 和 大明 想 去 山 上 玩儿。|wǒ hé Dàmíng xiǎng qù shān shang wánr.|Tôi và Đại Minh muốn lên núi chơi.",
     "|妈妈 说 太 冷 了， 别 去。|māma shuō tài lěng le, bié qù.|Mẹ nói trời lạnh quá, đừng đi.",
     "|大明 身体 不 好， 有点儿 累。|Dàmíng shēntǐ bù hǎo, yǒudiǎnr lèi.|Đại Minh không được khỏe, hơi mệt.",
     "|我们 在 家里 看 雪。|wǒmen zài jiāli kàn xuě.|Chúng tôi ở nhà ngắm tuyết."
    ],
    "qs": [
     {
      "id": "b19-k5-c1",
      "q": "||Vì sao mẹ bảo đừng đi?",
      "o": [
       "太 冷 了|tài lěng le",
       "太 远 了|tài yuǎn le",
       "下雨 了|xiàyǔ le"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4: 妈妈说太冷了，别去.",
       "n": [
        "Bài không nói xa.",
        "Hôm nay có tuyết, không phải mưa."
       ],
       "g": "别 + động từ: đừng. 下雪 = tuyết rơi (như 下雨 = mưa)."
      }
     },
     {
      "id": "b19-k5-c2",
      "q": "||Đại Minh thế nào?",
      "o": [
       "有点儿 累|yǒudiǎnr lèi",
       "很 高兴|hěn gāoxìng",
       "生气 了|shēngqì le"
      ],
      "e": 4,
      "x": {
       "y": "Dòng 5: 有点儿累.",
       "n": [
        "Bài không nói Đại Minh vui.",
        "Bài không nói Đại Minh giận."
       ],
       "g": "有点儿 + tính từ: hơi (thường cho điều không như ý): 有点儿累, 有点儿冷."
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
   },
   {
    "id": "b22-k5",
    "t": "Em xin nghỉ được không ạ?",
    "hz": "我可以请假吗",
    "lines": [
     "A|王 老师， 我 可以 进来 吗？|Wáng lǎoshī, wǒ kěyǐ jìnlai ma?|Cô Vương ơi, em vào được không ạ?",
     "B|可以， 请进。|kěyǐ, qǐngjìn.|Được, mời em vào.",
     "A|老师， 我 明天 可以 请假 吗？ 我 有点儿 不 舒服。|lǎoshī, wǒ míngtiān kěyǐ qǐngjià ma? wǒ yǒudiǎnr bù shūfu.|Thưa cô, mai em xin nghỉ được không ạ? Em thấy hơi mệt.",
     "B|可以。 你 去 医院 看病 吧， 明天 不要 来 学校 了。|kěyǐ. nǐ qù yīyuàn kànbìng ba, míngtiān búyào lái xuéxiào le.|Được. Em đi bệnh viện khám đi, mai đừng đến trường nữa.",
     "A|谢谢 老师！ 明天 的 课 我 怎么 学？|xièxie lǎoshī! míngtiān de kè wǒ zěnme xué?|Cảm ơn cô! Bài ngày mai em học thế nào ạ?",
     "B|你 可以 问 大明。|nǐ kěyǐ wèn Dàmíng.|Em có thể hỏi Đại Minh."
    ],
    "qs": [
     {
      "id": "b22-k5-c1",
      "q": "||Học trò xin cô điều gì?",
      "o": [
       "明天 请假|míngtiān qǐngjià",
       "去 看 电影|qù kàn diànyǐng",
       "今天 回家|jīntiān huíjiā"
      ],
      "e": 2,
      "x": {
       "y": "Dòng 3: 我明天可以请假吗？",
       "n": [
        "Bài không nói đi xem phim.",
        "Bài không nói về nhà hôm nay."
       ],
       "g": "可以 + động từ + 吗？ = …được không? (xin phép). 请假 = xin nghỉ."
      }
     },
     {
      "id": "b22-k5-c2",
      "q": "||Cô bảo học trò hỏi bài ai?",
      "o": [
       "大明|Dàmíng",
       "王 老师|Wáng lǎoshī",
       "医生|yīshēng"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6: 你可以问大明.",
       "n": [
        "Cô Vương là người đang nói.",
        "Bác sĩ chỉ khám bệnh."
       ],
       "g": "不要 + động từ: đừng (giống 别): 不要来学校了 = đừng đến trường nữa."
      }
     }
    ]
   }
  ]
 },
 "23": {
  "texts": [
   {
    "id": "b23-k1",
    "t": "Ngày mai khai giảng",
    "hz": "明天开学",
    "lines": [
     "A|小文， 你 回来 了！ 明天 就 开学 了。|Xiǎo Wén, nǐ huílai le! míngtiān jiù kāixué le.|Tiểu Văn, cậu về rồi! Mai khai giảng rồi đấy.",
     "B|是， 我 昨天 回来 的。 我们 的 教室 还 在 三 楼 吗？|shì, wǒ zuótiān huílai de. wǒmen de jiàoshì hái zài sān lóu ma?|Ừ, mình về hôm qua. Phòng học của chúng mình vẫn ở tầng ba à?",
     "A|不 在 三 楼 了， 在 五 楼。|bú zài sān lóu le, zài wǔ lóu.|Không ở tầng ba nữa, ở tầng năm.",
     "B|几 点 开始 上课？|jǐ diǎn kāishǐ shàngkè?|Mấy giờ bắt đầu vào học?",
     "A|八 点。 你 准备 好 了 吗？|bā diǎn. nǐ zhǔnbèi hǎo le ma?|Tám giờ. Cậu chuẩn bị xong chưa?",
     "B|准备 好 了。 我 买 了 新 书包， 还 买 了 很 多 笔。|zhǔnbèi hǎo le. wǒ mǎi le xīn shūbāo, hái mǎi le hěn duō bǐ.|Xong rồi. Mình mua cặp mới, còn mua nhiều bút nữa."
    ],
    "qs": [
     {
      "id": "b23-k1-c1",
      "q": "他们 什么 时候 开学？|tāmen shénme shíhou kāixué?|Khi nào họ khai giảng?",
      "o": [
       "明天 开学|míngtiān kāixué",
       "今天 开学|jīntiān kāixué",
       "昨天 开学|zuótiān kāixué"
      ],
      "e": 0,
      "x": {
       "y": "Dòng 1 Đại Minh nói 明天就开学了: ngày mai khai giảng.",
       "n": [
        "Không ai nói hôm nay khai giảng.",
        "昨天 là ngày Tiểu Văn về (dòng 2), không phải ngày khai giảng."
       ],
       "g": "开学 = khai giảng. 就…了 nhấn mạnh việc sắp đến, đến sớm: 明天就开学了."
      }
     },
     {
      "id": "b23-k1-c2",
      "q": "他们 的 教室 现在 在 几 楼？|tāmen de jiàoshì xiànzài zài jǐ lóu?|Phòng học của họ bây giờ ở tầng mấy?",
      "o": [
       "在 五 楼|zài wǔ lóu",
       "在 三 楼|zài sān lóu",
       "在 八 楼|zài bā lóu"
      ],
      "e": 2,
      "x": {
       "y": "Dòng 3: 不在三楼了，在五楼: không ở tầng ba nữa, ở tầng năm.",
       "n": [
        "Tầng ba là chỗ cũ; 不在三楼了 nghĩa là nay không còn ở đó.",
        "八 là giờ vào học (dòng 5 八点), không phải số tầng."
       ],
       "g": "教室 = phòng học. 不…了 = không … nữa (đã thay đổi): 不在三楼了."
      }
     },
     {
      "id": "b23-k1-c3",
      "q": "小文 买 了 什么？|Xiǎo Wén mǎi le shénme?|Tiểu Văn đã mua gì?",
      "o": [
       "新 书包 和 很 多 笔|xīn shūbāo hé hěn duō bǐ",
       "很 多 书|hěn duō shū",
       "新 手机|xīn shǒujī"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6: 我买了新书包，还买了很多笔.",
       "n": [
        "Tiểu Văn không nói mua sách.",
        "Tiểu Văn không nói mua điện thoại."
       ],
       "g": "笔 = bút. 还 = còn, thêm nữa: 买了…，还买了…"
      }
     }
    ]
   },
   {
    "id": "b23-k2",
    "t": "Từ này nghĩa là gì?",
    "hz": "这个词是什么意思",
    "lines": [
     "A|王 老师， 这 个 词 是 什么 意思？|Wáng lǎoshī, zhè ge cí shì shénme yìsi?|Cô Vương ơi, từ này nghĩa là gì ạ?",
     "B|你 看 课文 第 三 页， 那儿 有。|nǐ kàn kèwén dì sān yè, nàr yǒu.|Em xem bài khóa trang ba, ở đó có.",
     "A|我 看 了， 还是 不 懂。|wǒ kàn le, háishi bù dǒng.|Em xem rồi mà vẫn không hiểu.",
     "B|好， 老师 用 汉语 说 一下儿， 你 听 一 听。|hǎo, lǎoshī yòng Hànyǔ shuō yíxiàr, nǐ tīng yi tīng.|Được, cô nói bằng tiếng Hán một chút, em nghe nhé.",
     "A|我 懂 了！ 谢谢 老师。|wǒ dǒng le! xièxie lǎoshī.|Em hiểu rồi! Cảm ơn cô.",
     "B|这 个 题 你 会 做 吗？|zhè ge tí nǐ huì zuò ma?|Câu bài tập này em làm được không?",
     "A|会， 这 个 题 不 难。|huì, zhè ge tí bù nán.|Làm được ạ, câu này không khó."
    ],
    "qs": [
     {
      "id": "b23-k2-c1",
      "q": "小文 问 老师 什么？|Xiǎo Wén wèn lǎoshī shénme?|Tiểu Văn hỏi cô điều gì?",
      "o": [
       "一 个 词 的 意思|yí ge cí de yìsi",
       "一 个 题 怎么 做|yí ge tí zěnme zuò",
       "课文 在 第 几 页|kèwén zài dì jǐ yè"
      ],
      "e": 0,
      "x": {
       "y": "Dòng 1: 这个词是什么意思？ Tiểu Văn hỏi nghĩa của một từ.",
       "n": [
        "Câu bài tập là cô hỏi lại Tiểu Văn ở cuối (dòng 6).",
        "Trang ba là cô chỉ cho Tiểu Văn xem (dòng 2), Tiểu Văn không hỏi."
       ],
       "g": "词 = từ. …是什么意思？ = … nghĩa là gì?"
      }
     },
     {
      "id": "b23-k2-c2",
      "q": "||Sau khi xem trang ba, Tiểu Văn thế nào?",
      "o": [
       "还是 不 懂|háishi bù dǒng",
       "懂 了|dǒng le",
       "没有 看|méiyǒu kàn"
      ],
      "e": 2,
      "x": {
       "y": "Dòng 3: 我看了，还是不懂: em xem rồi mà vẫn không hiểu.",
       "n": [
        "懂了 là sau khi nghe cô nói bằng tiếng Hán (dòng 5), không phải sau khi xem trang ba.",
        "Tiểu Văn nói 我看了, nghĩa là đã xem."
       ],
       "g": "懂 = hiểu. 还是 ở đây = vẫn (như trước): 还是不懂."
      }
     },
     {
      "id": "b23-k2-c3",
      "q": "这 个 题 难 吗？|zhè ge tí nán ma?|Câu bài tập này có khó không?",
      "o": [
       "不 难|bù nán",
       "很 难|hěn nán",
       "太 难 了|tài nán le"
      ],
      "e": 6,
      "x": {
       "y": "Dòng 7: 会，这个题不难.",
       "n": [
        "Không ai nói câu này rất khó.",
        "Không ai nói câu này khó quá."
       ],
       "g": "题 = câu hỏi, bài tập. 会 + động từ: biết làm, làm được (会做)."
      }
     }
    ]
   },
   {
    "id": "b23-k3",
    "t": "Lớp học mới",
    "hz": "开学了",
    "lines": [
     "|开学 了， 我们 班 来 了 一 个 新 同学。|kāixué le, wǒmen bān lái le yí ge xīn tóngxué.|Khai giảng rồi, lớp mình có một bạn mới.",
     "|他 是 北京 人， 去年 在 高中 学习。|tā shì Běijīng rén, qùnián zài gāozhōng xuéxí.|Bạn ấy là người Bắc Kinh, năm ngoái còn học cấp 3.",
     "|他 很 喜欢 说话， 也 很 有意思。|tā hěn xǐhuan shuōhuà, yě hěn yǒu yìsi.|Bạn ấy rất thích nói chuyện, cũng rất thú vị.",
     "|王 老师 的 课 很 有意思， 我们 都 喜欢 上 她 的 课。|Wáng lǎoshī de kè hěn yǒu yìsi, wǒmen dōu xǐhuan shàng tā de kè.|Giờ học của cô Vương rất thú vị, chúng mình đều thích học cô.",
     "|有的 同学 说 汉字 没意思， 我 觉得 汉字 很 有意思。|yǒude tóngxué shuō Hànzì méi yìsi, wǒ juéde Hànzì hěn yǒu yìsi.|Có bạn nói chữ Hán chán, mình thấy chữ Hán rất thú vị.",
     "|从 明天 开始， 我 要 认真 学习！|cóng míngtiān kāishǐ, wǒ yào rènzhēn xuéxí!|Từ mai trở đi, mình phải học hành chăm chỉ!"
    ],
    "qs": [
     {
      "id": "b23-k3-c1",
      "q": "新 同学 去年 在 哪儿 学习？|xīn tóngxué qùnián zài nǎr xuéxí?|Năm ngoái bạn mới học ở đâu?",
      "o": [
       "在 高中|zài gāozhōng",
       "在 大学|zài dàxué",
       "在 小学|zài xiǎoxué"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2: 去年在高中学习: năm ngoái học cấp 3.",
       "n": [
        "Đoạn văn không nói bạn ấy học đại học.",
        "Đoạn văn không nói bạn ấy học tiểu học."
       ],
       "g": "高中 = trung học phổ thông (cấp 3). 小学 → 中学 → 高中 → 大学."
      }
     },
     {
      "id": "b23-k3-c2",
      "q": "小文 觉得 汉字 怎么样？|Xiǎo Wén juéde Hànzì zěnmeyàng?|Tiểu Văn thấy chữ Hán thế nào?",
      "o": [
       "很 有意思|hěn yǒu yìsi",
       "没意思|méi yìsi",
       "太 难 了|tài nán le"
      ],
      "e": 4,
      "x": {
       "y": "Dòng 5: 我觉得汉字很有意思.",
       "n": [
        "没意思 là ý của một số bạn khác (有的同学说汉字没意思).",
        "Đoạn văn không nói chữ Hán khó quá."
       ],
       "g": "有意思 = thú vị ≠ 没意思 = chán. 有的…，我觉得…: so sánh ý của người khác với ý mình."
      }
     },
     {
      "id": "b23-k3-c3",
      "q": "小文 从 什么 时候 开始 认真 学习？|Xiǎo Wén cóng shénme shíhou kāishǐ rènzhēn xuéxí?|Tiểu Văn bắt đầu học chăm chỉ từ khi nào?",
      "o": [
       "从 明天 开始|cóng míngtiān kāishǐ",
       "从 今天 开始|cóng jīntiān kāishǐ",
       "从 去年 开始|cóng qùnián kāishǐ"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6: 从明天开始，我要认真学习！",
       "n": [
        "Tiểu Văn nói từ ngày mai, không phải hôm nay.",
        "去年 là lúc bạn mới học cấp 3 (dòng 2)."
       ],
       "g": "从…开始 = bắt đầu từ… 开始 = bắt đầu."
      }
     }
    ]
   }
  ]
 },
 "24": {
  "texts": [
   {
    "id": "b24-k1",
    "t": "Đi tìm cô Vương",
    "hz": "您贵姓",
    "lines": [
     "A|您 好！ 我 想 找 王 老师。|nín hǎo! wǒ xiǎng zhǎo Wáng lǎoshī.|Cháu chào chú! Cháu muốn tìm cô Vương.",
     "B|她 现在 不 在。 你 姓 什么？|tā xiànzài bú zài. nǐ xìng shénme?|Cô ấy bây giờ không có ở đây. Cháu họ gì?",
     "A|我 叫 小文， 是 王 老师 的 学生。 您 贵 姓？|wǒ jiào Xiǎo Wén, shì Wáng lǎoshī de xuésheng. nín guì xìng?|Cháu tên Tiểu Văn, là học trò của cô Vương. Chú họ gì ạ?",
     "B|我 也 姓 王， 我 是 她 的 丈夫。|wǒ yě xìng Wáng, wǒ shì tā de zhàngfu.|Chú cũng họ Vương, chú là chồng cô ấy.",
     "A|您 好！ 王 老师 什么 时候 回来？|nín hǎo! Wáng lǎoshī shénme shíhou huílai?|Cháu chào chú ạ! Khi nào cô Vương về ạ?",
     "B|下午 两 点。 你 在 这儿 写 一下儿 你 的 姓名， 我 告诉 她。|xiàwǔ liǎng diǎn. nǐ zài zhèr xiě yíxiàr nǐ de xìngmíng, wǒ gàosu tā.|Hai giờ chiều. Cháu viết họ tên vào đây, chú sẽ báo cô ấy.",
     "A|好 的， 谢谢 您！|hǎo de, xièxie nín!|Vâng, cảm ơn chú!"
    ],
    "qs": [
     {
      "id": "b24-k1-c1",
      "q": "这 位 先生 是 谁？|zhè wèi xiānsheng shì shéi?|Ông này là ai?",
      "o": [
       "王 老师 的 丈夫|Wáng lǎoshī de zhàngfu",
       "王 老师 的 学生|Wáng lǎoshī de xuésheng",
       "小文 的 爸爸|Xiǎo Wén de bàba"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4: 我也姓王，我是她的丈夫: ông là chồng cô Vương.",
       "n": [
        "Học trò của cô Vương là Tiểu Văn (dòng 3), không phải ông ấy.",
        "Ông ấy không phải bố Tiểu Văn; hai người mới gặp nhau."
       ],
       "g": "丈夫 = chồng. 位 = lượng từ lịch sự chỉ người: 这位先生."
      }
     },
     {
      "id": "b24-k1-c2",
      "q": "王 老师 几 点 回来？|Wáng lǎoshī jǐ diǎn huílai?|Mấy giờ cô Vương về?",
      "o": [
       "下午 两 点|xiàwǔ liǎng diǎn",
       "上午 两 点|shàngwǔ liǎng diǎn",
       "下午 十 点|xiàwǔ shí diǎn"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6: 下午两点: hai giờ chiều.",
       "n": [
        "Ông ấy nói buổi chiều (下午), không phải buổi sáng.",
        "Ông ấy nói hai giờ, không phải mười giờ."
       ],
       "g": "Giờ: 两点 (không nói 二点). 什么时候回来？ = khi nào về?"
      }
     },
     {
      "id": "b24-k1-c3",
      "q": "||Ông ấy bảo Tiểu Văn làm gì?",
      "o": [
       "写 一下儿 姓名|xiě yíxiàr xìngmíng",
       "给 王 老师 打电话|gěi Wáng lǎoshī dǎdiànhuà",
       "明天 再 来|míngtiān zài lái"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6: 你在这儿写一下儿你的姓名，我告诉她.",
       "n": [
        "Ông ấy không bảo Tiểu Văn gọi điện.",
        "Ông ấy không bảo mai quay lại; cô Vương về lúc hai giờ chiều."
       ],
       "g": "姓名 = họ tên. 您贵姓？ = hỏi họ một cách lịch sự; trả lời 我姓…"
      }
     }
    ]
   },
   {
    "id": "b24-k2",
    "t": "Hồi nhỏ cậu sống ở đâu?",
    "hz": "你小时候住在哪儿",
    "lines": [
     "A|小文， 你 小时候 住 在 哪儿？|Xiǎo Wén, nǐ xiǎoshíhou zhù zài nǎr?|Tiểu Văn, hồi nhỏ cậu sống ở đâu?",
     "B|我 小时候 住 在 奶奶 家， 爸爸 妈妈 工作 很 忙。|wǒ xiǎoshíhou zhù zài nǎinai jiā, bàba māma gōngzuò hěn máng.|Hồi nhỏ mình sống ở nhà bà, bố mẹ bận công việc lắm.",
     "A|你 从小 就 喜欢 汉语 吗？|nǐ cóngxiǎo jiù xǐhuan Hànyǔ ma?|Cậu thích tiếng Hán từ nhỏ à?",
     "B|是 啊， 我 奶奶 会 说 汉语， 她 教 我 写 汉字。|shì a, wǒ nǎinai huì shuō Hànyǔ, tā jiāo wǒ xiě Hànzì.|Đúng thế, bà mình biết nói tiếng Hán, bà dạy mình viết chữ Hán.",
     "A|你 奶奶 真 好！ 我 从小 跟 爷爷 学 唱歌。|nǐ nǎinai zhēn hǎo! wǒ cóngxiǎo gēn yéye xué chànggē.|Bà cậu tốt thật! Mình thì học hát với ông từ nhỏ.",
     "B|那 你 唱 一 个 吧！|nà nǐ chàng yí ge ba!|Thế cậu hát một bài đi!",
     "A|好 啊！|hǎo a!|Được thôi!"
    ],
    "qs": [
     {
      "id": "b24-k2-c1",
      "q": "小文 小时候 住 在 哪儿？|Xiǎo Wén xiǎoshíhou zhù zài nǎr?|Hồi nhỏ Tiểu Văn sống ở đâu?",
      "o": [
       "奶奶 家|nǎinai jiā",
       "爸爸 妈妈 家|bàba māma jiā",
       "爷爷 家|yéye jiā"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2: 我小时候住在奶奶家.",
       "n": [
        "Bố mẹ bận công việc (dòng 2), nên Tiểu Văn ở nhà bà.",
        "爷爷 là ông của Đại Minh (dòng 5), người dạy Đại Minh hát."
       ],
       "g": "小时候 = hồi nhỏ. 住在 + nơi chốn: sống ở…"
      }
     },
     {
      "id": "b24-k2-c2",
      "q": "谁 教 小文 写 汉字？|shéi jiāo Xiǎo Wén xiě Hànzì?|Ai dạy Tiểu Văn viết chữ Hán?",
      "o": [
       "小文 的 奶奶|Xiǎo Wén de nǎinai",
       "小文 的 妈妈|Xiǎo Wén de māma",
       "王 老师|Wáng lǎoshī"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4: 我奶奶会说汉语，她教我写汉字.",
       "n": [
        "Bài khóa không nói mẹ dạy chữ Hán.",
        "Cô Vương không xuất hiện trong bài khóa này."
       ],
       "g": "教 + người + việc: dạy ai làm gì (她教我写汉字). 是啊 = đúng thế."
      }
     },
     {
      "id": "b24-k2-c3",
      "q": "大明 从小 跟 谁 学 唱歌？|Dàmíng cóngxiǎo gēn shéi xué chànggē?|Từ nhỏ Đại Minh học hát với ai?",
      "o": [
       "跟 爷爷|gēn yéye",
       "跟 奶奶|gēn nǎinai",
       "跟 小文|gēn Xiǎo Wén"
      ],
      "e": 4,
      "x": {
       "y": "Dòng 5: 我从小跟爷爷学唱歌.",
       "n": [
        "Bà là người dạy Tiểu Văn chữ Hán, không phải dạy Đại Minh hát.",
        "Tiểu Văn chỉ bảo Đại Minh hát một bài (dòng 6)."
       ],
       "g": "从小 = từ nhỏ. 跟 + người + 学 = học với ai."
      }
     }
    ]
   },
   {
    "id": "b24-k3",
    "t": "Hai thầy cô họ Vương",
    "hz": "两位王老师",
    "lines": [
     "|我 认识 两 位 王 老师。|wǒ rènshi liǎng wèi Wáng lǎoshī.|Mình quen hai thầy cô họ Vương.",
     "|一 位 是 我们 的 王 老师， 一 位 是 她 的 丈夫 王 先生。|yí wèi shì wǒmen de Wáng lǎoshī, yí wèi shì tā de zhàngfu Wáng xiānsheng.|Một người là cô Vương của chúng mình, một người là chồng cô, thầy Vương.",
     "|王 先生 也 是 老师， 他 在 大学 教 汉语。|Wáng xiānsheng yě shì lǎoshī, tā zài dàxué jiāo Hànyǔ.|Thầy Vương cũng là giáo viên, thầy dạy tiếng Hán ở trường đại học.",
     "|王 先生 说， 他 的 妻子 是 最 好 的 老师。|Wáng xiānsheng shuō, tā de qīzi shì zuì hǎo de lǎoshī.|Thầy Vương nói vợ thầy là giáo viên giỏi nhất.",
     "|他们 有 一 个 女儿， 今年 八 岁， 从小 就 喜欢 自己 的 事 自己 做。|tāmen yǒu yí ge nǚ'ér, jīnnián bā suì, cóngxiǎo jiù xǐhuan zìjǐ de shì zìjǐ zuò.|Họ có một con gái, năm nay tám tuổi, từ nhỏ đã thích việc của mình thì tự làm.",
     "|王 老师 的 班 有 二 十 名 学生， 我们 都 很 喜欢 她。|Wáng lǎoshī de bān yǒu èrshí míng xuésheng, wǒmen dōu hěn xǐhuan tā.|Lớp cô Vương có hai mươi học sinh, chúng mình đều rất quý cô."
    ],
    "qs": [
     {
      "id": "b24-k3-c1",
      "q": "王 先生 在 哪儿 工作？|Wáng xiānsheng zài nǎr gōngzuò?|Thầy Vương làm việc ở đâu?",
      "o": [
       "在 大学 教 汉语|zài dàxué jiāo Hànyǔ",
       "在 图书馆|zài túshūguǎn",
       "在 医院|zài yīyuàn"
      ],
      "e": 2,
      "x": {
       "y": "Dòng 3: 他在大学教汉语.",
       "n": [
        "Đoạn văn không nói thầy làm ở thư viện.",
        "Đoạn văn không nói thầy làm ở bệnh viện."
       ],
       "g": "王先生 = ông Vương; ở đây dịch \"thầy Vương\" vì ông cũng là giáo viên."
      }
     },
     {
      "id": "b24-k3-c2",
      "q": "王 先生 的 妻子 是 谁？|Wáng xiānsheng de qīzi shì shéi?|Vợ của thầy Vương là ai?",
      "o": [
       "王 老师|Wáng lǎoshī",
       "小文|Xiǎo Wén",
       "他 的 女儿|tā de nǚ'ér"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 2 và 4: cô Vương là vợ thầy Vương; thầy nói vợ mình là giáo viên giỏi nhất.",
       "n": [
        "Tiểu Văn là người kể chuyện, học trò của cô Vương.",
        "Con gái tám tuổi là con của hai thầy cô (dòng 5)."
       ],
       "g": "妻子 = vợ, 丈夫 = chồng. 最好的老师 = giáo viên giỏi nhất."
      }
     },
     {
      "id": "b24-k3-c3",
      "q": "王 老师 的 班 有 多少 学生？|Wáng lǎoshī de bān yǒu duōshao xuésheng?|Lớp cô Vương có bao nhiêu học sinh?",
      "o": [
       "二 十 名|èrshí míng",
       "八 名|bā míng",
       "两 名|liǎng míng"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6: 王老师的班有二十名学生.",
       "n": [
        "八 là tuổi của con gái hai thầy cô (dòng 5).",
        "两位 là hai thầy cô họ Vương (dòng 1), không phải số học sinh."
       ],
       "g": "名 = lượng từ chỉ người, trang trọng hơn 个: 二十名学生."
      }
     }
    ]
   }
  ]
 },
 "25": {
  "texts": [
   {
    "id": "b25-k1",
    "t": "Mua quần",
    "hz": "我想买裤子",
    "lines": [
     "A|你 好， 我 想 买 裤子。|nǐ hǎo, wǒ xiǎng mǎi kùzi.|Chào chị, em muốn mua quần.",
     "B|你 喜欢 什么 颜色 的？|nǐ xǐhuan shénme yánsè de?|Em thích màu gì?",
     "A|我 想 要 黑色 的。|wǒ xiǎng yào hēisè de.|Em muốn màu đen.",
     "B|你 看 这个， 怎么样？|nǐ kàn zhège, zěnmeyàng?|Em xem cái này, thế nào?",
     "A|太 长 了。 有 小 一点儿 的 吗？|tài cháng le. yǒu xiǎo yìdiǎnr de ma?|Dài quá. Có cái nhỏ hơn một chút không ạ?",
     "B|有， 这个 不错， 也 不 贵。|yǒu, zhège búcuò, yě bú guì.|Có, cái này khá đẹp, cũng không đắt.",
     "A|多少 钱？|duōshao qián?|Bao nhiêu tiền ạ?",
     "B|一 百 块。|yì bǎi kuài.|Một trăm tệ.",
     "A|好， 我 买 了！|hǎo, wǒ mǎi le!|Được, em mua!"
    ],
    "qs": [
     {
      "id": "b25-k1-c1",
      "q": "买 裤子 的 人 想 要 什么 颜色 的？|mǎi kùzi de rén xiǎng yào shénme yánsè de?|Người mua quần muốn màu gì?",
      "o": [
       "黑色 的|hēisè de",
       "白色 的|báisè de",
       "红色 的|hóngsè de"
      ],
      "e": 2,
      "x": {
       "y": "Dòng 3: 我想要黑色的.",
       "n": [
        "Không ai nói màu trắng trong bài khóa này.",
        "Không ai nói màu đỏ trong bài khóa này."
       ],
       "g": "颜色 = màu sắc. 什么颜色的？ = màu gì? Trả lời: 黑色的."
      }
     },
     {
      "id": "b25-k1-c2",
      "q": "先 看 的 裤子 怎么样？|xiān kàn de kùzi zěnmeyàng?|Cái quần xem trước thế nào?",
      "o": [
       "太 长 了|tài cháng le",
       "太 贵 了|tài guì le",
       "太 小 了|tài xiǎo le"
      ],
      "e": 4,
      "x": {
       "y": "Dòng 5: 太长了。有小一点儿的吗？",
       "n": [
        "Giá được nói sau, và cái thứ hai 也不贵 (dòng 6).",
        "Người mua muốn cái nhỏ hơn, nên cái đầu không phải nhỏ quá."
       ],
       "g": "长 = dài. 太…了 = quá… 小一点儿 = nhỏ hơn một chút."
      }
     },
     {
      "id": "b25-k1-c3",
      "q": "裤子 多少 钱？|kùzi duōshao qián?|Quần bao nhiêu tiền?",
      "o": [
       "一 百 块|yì bǎi kuài",
       "一 千 块|yì qiān kuài",
       "十 块|shí kuài"
      ],
      "e": 7,
      "x": {
       "y": "Dòng 8: 一百块.",
       "n": [
        "Người bán nói một trăm, không phải một nghìn.",
        "Người bán nói một trăm, không phải mười."
       ],
       "g": "不错 = khá tốt. 多少钱？ = bao nhiêu tiền? 块 = đồng (tệ), văn nói."
      }
     }
    ]
   },
   {
    "id": "b25-k2",
    "t": "Tặng quà sinh nhật",
    "hz": "红色的怎么样",
    "lines": [
     "A|王 老师 的 女儿 明天 生日， 我们 送 她 什么？|Wáng lǎoshī de nǚ'ér míngtiān shēngrì, wǒmen sòng tā shénme?|Mai sinh nhật con gái cô Vương, chúng mình tặng bé gì nhỉ?",
     "B|送 她 一 件 衣服 吧。 这 件 红色 的 怎么样？|sòng tā yí jiàn yīfu ba. zhè jiàn hóngsè de zěnmeyàng?|Tặng bé một bộ quần áo đi. Chiếc màu đỏ này thế nào?",
     "A|红色 不错， 中国 人 很 喜欢 红色。|hóngsè búcuò, Zhōngguó rén hěn xǐhuan hóngsè.|Màu đỏ được đấy, người Trung Quốc rất thích màu đỏ.",
     "B|那 件 白色 的 也 很 好看。|nà jiàn báisè de yě hěn hǎokàn.|Chiếc màu trắng kia cũng rất đẹp.",
     "A|那么， 你 喜欢 哪 件？|nàme, nǐ xǐhuan nǎ jiàn?|Thế cậu thích chiếc nào?",
     "B|我 喜欢 红色 的。 她 还 这么 小， 红色 的 好看。|wǒ xǐhuan hóngsè de. tā hái zhème xiǎo, hóngsè de hǎokàn.|Mình thích chiếc màu đỏ. Bé còn nhỏ thế này, màu đỏ đẹp hơn.",
     "A|好， 就 买 这 件！|hǎo, jiù mǎi zhè jiàn!|Được, mua chiếc này!"
    ],
    "qs": [
     {
      "id": "b25-k2-c1",
      "q": "||Vì sao họ đi chọn quà?",
      "o": [
       "王 老师 的 女儿 明天 生日|Wáng lǎoshī de nǚ'ér míngtiān shēngrì",
       "王 老师 明天 生日|Wáng lǎoshī míngtiān shēngrì",
       "小文 明天 生日|Xiǎo Wén míngtiān shēngrì"
      ],
      "e": 0,
      "x": {
       "y": "Dòng 1: 王老师的女儿明天生日.",
       "n": [
        "Sinh nhật là của con gái cô Vương, không phải của cô.",
        "Không ai nói sinh nhật Tiểu Văn."
       ],
       "g": "送 = tặng. 送她什么？ = tặng bé cái gì?"
      }
     },
     {
      "id": "b25-k2-c2",
      "q": "中国 人 很 喜欢 什么 颜色？|Zhōngguó rén hěn xǐhuan shénme yánsè?|Người Trung Quốc rất thích màu gì?",
      "o": [
       "红色|hóngsè",
       "白色|báisè",
       "绿色|lǜsè"
      ],
      "e": 2,
      "x": {
       "y": "Dòng 3: 中国人很喜欢红色.",
       "n": [
        "白色 là chiếc áo kia (dòng 4), không nói người Trung Quốc thích.",
        "Không ai nói màu xanh lá trong bài khóa này."
       ],
       "g": "红色 = màu đỏ. 不错 = khá được."
      }
     },
     {
      "id": "b25-k2-c3",
      "q": "最后 他们 买 哪 件？|zuìhòu tāmen mǎi nǎ jiàn?|Cuối cùng họ mua chiếc nào?",
      "o": [
       "红色 的|hóngsè de",
       "白色 的|báisè de",
       "没 买|méi mǎi"
      ],
      "e": 6,
      "x": {
       "y": "B thích chiếc màu đỏ (dòng 6), A nói 好，就买这件 (dòng 7).",
       "n": [
        "Chiếc màu trắng cũng đẹp (dòng 4), nhưng họ chọn chiếc màu đỏ.",
        "A nói 就买这件, nghĩa là họ mua."
       ],
       "g": "那么 = vậy thì (mở đầu câu hỏi). 这么 = như thế này: 她还这么小."
      }
     }
    ]
   },
   {
    "id": "b25-k3",
    "t": "Màu yêu thích",
    "hz": "我喜欢的颜色",
    "lines": [
     "|我 最 喜欢 绿色， 我 有 很 多 绿色 的 衣服。|wǒ zuì xǐhuan lǜsè, wǒ yǒu hěn duō lǜsè de yīfu.|Mình thích nhất màu xanh lá, mình có rất nhiều quần áo màu xanh lá.",
     "|大明 喜欢 黑色， 他 的 衣服、 裤子、 书包 都 是 黑色 的。|Dàmíng xǐhuan hēisè, tā de yīfu, kùzi, shūbāo dōu shì hēisè de.|Đại Minh thích màu đen, áo, quần, cặp của cậu ấy đều màu đen.",
     "|我 说： 你 怎么 这么 喜欢 黑色？|wǒ shuō: nǐ zěnme zhème xǐhuan hēisè?|Mình hỏi: Sao cậu thích màu đen thế?",
     "|他 说： 黑色 的 衣服 什么 时候 穿 都 好看。|tā shuō: hēisè de yīfu shénme shíhou chuān dōu hǎokàn.|Cậu ấy nói: Quần áo màu đen lúc nào mặc cũng đẹp.",
     "|王 老师 喜欢 白色， 她 常常 穿 白色 的 衣服。|Wáng lǎoshī xǐhuan báisè, tā chángcháng chuān báisè de yīfu.|Cô Vương thích màu trắng, cô hay mặc đồ màu trắng.",
     "|你 喜欢 什么 颜色？|nǐ xǐhuan shénme yánsè?|Còn bạn thích màu gì?"
    ],
    "qs": [
     {
      "id": "b25-k3-c1",
      "q": "小文 最 喜欢 什么 颜色？|Xiǎo Wén zuì xǐhuan shénme yánsè?|Tiểu Văn thích nhất màu gì?",
      "o": [
       "绿色|lǜsè",
       "黑色|hēisè",
       "白色|báisè"
      ],
      "e": 0,
      "x": {
       "y": "Dòng 1: 我最喜欢绿色.",
       "n": [
        "黑色 là màu Đại Minh thích (dòng 2).",
        "白色 là màu cô Vương thích (dòng 5)."
       ],
       "g": "绿色 = màu xanh lá. 最喜欢 = thích nhất."
      }
     },
     {
      "id": "b25-k3-c2",
      "q": "大明 的 什么 是 黑色 的？|Dàmíng de shénme shì hēisè de?|Những gì của Đại Minh màu đen?",
      "o": [
       "衣服、 裤子、 书包 都 是|yīfu, kùzi, shūbāo dōu shì",
       "衣服 是， 书包 不 是|yīfu shì, shūbāo bú shì",
       "都 不 是|dōu bú shì"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2: 他的衣服、裤子、书包都是黑色的.",
       "n": [
        "Cặp của Đại Minh cũng màu đen.",
        "Đoạn văn nói 都是黑色的: tất cả đều màu đen."
       ],
       "g": "都 = đều, đứng sau danh sách: 衣服、裤子、书包都是…"
      }
     },
     {
      "id": "b25-k3-c3",
      "q": "大明 说 黑色 的 衣服 怎么样？|Dàmíng shuō hēisè de yīfu zěnmeyàng?|Đại Minh nói quần áo màu đen thế nào?",
      "o": [
       "什么 时候 穿 都 好看|shénme shíhou chuān dōu hǎokàn",
       "很 贵|hěn guì",
       "不 好看|bù hǎokàn"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4: 黑色的衣服什么时候穿都好看.",
       "n": [
        "Đại Minh không nói về giá.",
        "Đại Minh nói ngược lại: lúc nào mặc cũng đẹp."
       ],
       "g": "什么时候…都… = lúc nào … cũng … 这么 = (thích) đến thế: 你怎么这么喜欢黑色？"
      }
     }
    ]
   }
  ]
 },
 "26": {
  "texts": [
   {
    "id": "b26-k1",
    "t": "Ở quán ăn",
    "hz": "你们想点什么",
    "lines": [
     "A|你们 好！ 请坐。 你们 想 点 什么？|nǐmen hǎo! qǐngzuò. nǐmen xiǎng diǎn shénme?|Chào hai bạn! Mời ngồi. Các bạn muốn gọi món gì?",
     "B|这儿 的 鱼 好吃 吗？|zhèr de yú hǎochī ma?|Cá ở đây có ngon không?",
     "A|很 好吃， 很 多 人 来 我们 饭馆 吃 鱼。|hěn hǎochī, hěn duō rén lái wǒmen fànguǎn chī yú.|Ngon lắm, nhiều người đến quán chúng tôi ăn cá.",
     "B|那 我们 要 一 条 鱼， 两 碗 米饭。|nà wǒmen yào yì tiáo yú, liǎng wǎn mǐfàn.|Thế cho chúng tôi một con cá, hai bát cơm.",
     "A|喝 什么？ 我们 有 红茶、 绿茶， 还有 咖啡。|hē shénme? wǒmen yǒu hóngchá, lǜchá, háiyǒu kāfēi.|Uống gì ạ? Quán có hồng trà, trà xanh, còn có cà phê.",
     "B|一 杯 红茶， 一 杯 绿茶。|yì bēi hóngchá, yì bēi lǜchá.|Một cốc hồng trà, một cốc trà xanh.",
     "A|好 的， 请 等 一下儿。|hǎo de, qǐng děng yíxiàr.|Vâng, xin đợi một chút."
    ],
    "qs": [
     {
      "id": "b26-k1-c1",
      "q": "他们 在 哪儿？|tāmen zài nǎr?|Họ đang ở đâu?",
      "o": [
       "在 饭馆|zài fànguǎn",
       "在 酒店|zài jiǔdiàn",
       "在 学校|zài xuéxiào"
      ],
      "e": 2,
      "x": {
       "y": "Dòng 3: 很多人来我们饭馆吃鱼. Người nói là nhân viên quán ăn.",
       "n": [
        "Bài khóa không nhắc khách sạn.",
        "Họ gọi món ăn, không ở trường."
       ],
       "g": "饭馆 = quán ăn. 点 = gọi (món): 你们想点什么？"
      }
     },
     {
      "id": "b26-k1-c2",
      "q": "他们 要 了 什么？|tāmen yào le shénme?|Họ gọi những gì?",
      "o": [
       "一 条 鱼 和 两 碗 米饭|yì tiáo yú hé liǎng wǎn mǐfàn",
       "两 条 鱼|liǎng tiáo yú",
       "一 碗 米饭|yì wǎn mǐfàn"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4: 那我们要一条鱼，两碗米饭.",
       "n": [
        "Họ gọi một con cá, không phải hai.",
        "Họ gọi hai bát cơm, không phải một."
       ],
       "g": "条 = lượng từ cho cá (vật dài): 一条鱼. 碗 = bát."
      }
     },
     {
      "id": "b26-k1-c3",
      "q": "他们 喝 什么？|tāmen hē shénme?|Họ uống gì?",
      "o": [
       "红茶 和 绿茶|hóngchá hé lǜchá",
       "咖啡|kāfēi",
       "奶茶|nǎichá"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6: 一杯红茶，一杯绿茶.",
       "n": [
        "Quán có cà phê (dòng 5) nhưng họ không gọi.",
        "Quán không nhắc trà sữa."
       ],
       "g": "红茶 = hồng trà, 绿茶 = trà xanh. 还有 = còn có."
      }
     }
    ]
   },
   {
    "id": "b26-k2",
    "t": "Một cốc trà sữa",
    "hz": "我也要一杯奶茶",
    "lines": [
     "A|大明， 你 喝 咖啡 吗？|Dàmíng, nǐ hē kāfēi ma?|Đại Minh, cậu uống cà phê không?",
     "B|不 喝。 我 喝 了 咖啡 晚上 不 能 睡觉。|bù hē. wǒ hē le kāfēi wǎnshang bù néng shuìjiào.|Không. Mình uống cà phê thì tối không ngủ được.",
     "A|那 你 喝 奶茶 吧， 我 也 要 一 杯 奶茶。|nà nǐ hē nǎichá ba, wǒ yě yào yì bēi nǎichá.|Thế cậu uống trà sữa đi, mình cũng gọi một cốc trà sữa.",
     "B|好。 你 怎么 知道 这 个 地方？|hǎo. nǐ zěnme zhīdào zhè ge dìfang?|Được. Sao cậu biết chỗ này?",
     "A|王 老师 告诉 我 的。 这儿 人 不 多， 可以 看 书， 也 可以 学习。|Wáng lǎoshī gàosu wǒ de. zhèr rén bù duō, kěyǐ kàn shū, yě kěyǐ xuéxí.|Cô Vương bảo mình. Ở đây không đông, có thể đọc sách, cũng có thể học bài.",
     "B|这样 很 好！ 我 不 喜欢 人 很 多 的 地方。|zhèyàng hěn hǎo! wǒ bù xǐhuan rén hěn duō de dìfang.|Thế thì tốt quá! Mình không thích chỗ đông người.",
     "A|我 也 是。 学校 旁边 的 那 家 饭馆 人 太 多 了。|wǒ yě shì. xuéxiào pángbiān de nà jiā fànguǎn rén tài duō le.|Mình cũng vậy. Quán ăn cạnh trường đông người quá.",
     "B|是， 那样 的 地方 不 能 学习。|shì, nàyàng de dìfang bù néng xuéxí.|Đúng, chỗ như thế không học được."
    ],
    "qs": [
     {
      "id": "b26-k2-c1",
      "q": "||Vì sao Đại Minh không uống cà phê?",
      "o": [
       "喝 了 咖啡 晚上 不 能 睡觉|hē le kāfēi wǎnshang bù néng shuìjiào",
       "他 不 喜欢 咖啡|tā bù xǐhuan kāfēi",
       "咖啡 太 贵 了|kāfēi tài guì le"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2: 我喝了咖啡晚上不能睡觉.",
       "n": [
        "Đại Minh không nói không thích cà phê.",
        "Không ai nói về giá cà phê."
       ],
       "g": "咖啡 = cà phê. 喝了…，晚上不能睡觉: hễ uống thì tối không ngủ được."
      }
     },
     {
      "id": "b26-k2-c2",
      "q": "这 个 地方 怎么样？|zhè ge dìfang zěnmeyàng?|Chỗ này thế nào?",
      "o": [
       "人 不 多， 可以 学习|rén bù duō, kěyǐ xuéxí",
       "人 很 多|rén hěn duō",
       "不 能 看 书|bù néng kàn shū"
      ],
      "e": 4,
      "x": {
       "y": "Dòng 5: 这儿人不多，可以看书，也可以学习.",
       "n": [
        "Đông người là quán ăn cạnh trường (dòng 7).",
        "Ở đây có thể đọc sách (dòng 5)."
       ],
       "g": "这样 = như thế này: 这样很好！ 奶茶 = trà sữa."
      }
     },
     {
      "id": "b26-k2-c3",
      "q": "学校 旁边 的 饭馆 怎么样？|xuéxiào pángbiān de fànguǎn zěnmeyàng?|Quán ăn cạnh trường thế nào?",
      "o": [
       "人 太 多 了|rén tài duō le",
       "人 不 多|rén bù duō",
       "很 好吃|hěn hǎochī"
      ],
      "e": 6,
      "x": {
       "y": "Dòng 7: 学校旁边的那家饭馆人太多了.",
       "n": [
        "Ít người là chỗ uống trà sữa này (dòng 5).",
        "Không ai nói món ở quán đó ngon."
       ],
       "g": "那样 = như thế kia: 那样的地方不能学习. 家 = lượng từ cho cửa hàng, quán."
      }
     }
    ]
   },
   {
    "id": "b26-k3",
    "t": "Bố sang thăm",
    "hz": "爸爸来看我",
    "lines": [
     "|上 个 星期 我 爸爸 来 中国 看 我。|shàng ge xīngqī wǒ bàba lái Zhōngguó kàn wǒ.|Tuần trước bố mình sang Trung Quốc thăm mình.",
     "|他 住 在 学校 旁边 的 一 个 酒店。|tā zhù zài xuéxiào pángbiān de yí ge jiǔdiàn.|Bố ở một khách sạn cạnh trường.",
     "|晚上 我们 去 一 家 小 饭馆 吃饭， 爸爸 点 了 一 条 鱼。|wǎnshang wǒmen qù yì jiā xiǎo fànguǎn chīfàn, bàba diǎn le yì tiáo yú.|Buổi tối hai bố con đi ăn ở một quán nhỏ, bố gọi một con cá.",
     "|这儿 的 鱼 和 越南 的 不 一样， 爸爸 说 很 好吃。|zhèr de yú hé Yuènán de bù yíyàng, bàba shuō hěn hǎochī.|Cá ở đây khác cá ở Việt Nam, bố bảo rất ngon.",
     "|吃饭 的 时候， 爸爸 喝 了 一 杯 绿茶。|chīfàn de shíhou, bàba hē le yì bēi lǜchá.|Lúc ăn, bố uống một cốc trà xanh.",
     "|他 说： 在 越南， 我们 也 这样 喝 茶。|tā shuō: zài Yuènán, wǒmen yě zhèyàng hē chá.|Bố nói: Ở Việt Nam, mình cũng uống trà như thế này."
    ],
    "qs": [
     {
      "id": "b26-k3-c1",
      "q": "爸爸 住 在 哪儿？|bàba zhù zài nǎr?|Bố ở đâu?",
      "o": [
       "学校 旁边 的 酒店|xuéxiào pángbiān de jiǔdiàn",
       "小文 的 房间|Xiǎo Wén de fángjiān",
       "饭馆 旁边|fànguǎn pángbiān"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2: 他住在学校旁边的一个酒店.",
       "n": [
        "Bố không ở phòng của Tiểu Văn.",
        "Đoạn văn nói khách sạn cạnh trường, không phải cạnh quán ăn."
       ],
       "g": "酒店 = khách sạn. 住在… = ở tại…"
      }
     },
     {
      "id": "b26-k3-c2",
      "q": "爸爸 点 了 什么？|bàba diǎn le shénme?|Bố gọi món gì?",
      "o": [
       "一 条 鱼|yì tiáo yú",
       "一 杯 咖啡|yì bēi kāfēi",
       "两 碗 米饭|liǎng wǎn mǐfàn"
      ],
      "e": 2,
      "x": {
       "y": "Dòng 3: 爸爸点了一条鱼.",
       "n": [
        "Bố uống trà xanh (dòng 5), không gọi cà phê.",
        "Đoạn văn không nói về cơm."
       ],
       "g": "点 = gọi (món). 一家小饭馆 = một quán ăn nhỏ."
      }
     },
     {
      "id": "b26-k3-c3",
      "q": "爸爸 喝 了 什么？|bàba hē le shénme?|Bố uống gì?",
      "o": [
       "一 杯 绿茶|yì bēi lǜchá",
       "一 杯 红茶|yì bēi hóngchá",
       "一 杯 奶茶|yì bēi nǎichá"
      ],
      "e": 4,
      "x": {
       "y": "Dòng 5: 爸爸喝了一杯绿茶.",
       "n": [
        "Đoạn văn không nói hồng trà.",
        "Đoạn văn không nói trà sữa."
       ],
       "g": "这样 = như thế này: 我们也这样喝茶. 和…不一样 = khác với…"
      }
     }
    ]
   }
  ]
 },
 "27": {
  "texts": [
   {
    "id": "b27-k1",
    "t": "Hiệu sách có xa không?",
    "hz": "书店离这儿远吗",
    "lines": [
     "A|大明， 书店 离 这儿 远 吗？|Dàmíng, shūdiàn lí zhèr yuǎn ma?|Đại Minh, hiệu sách cách đây có xa không?",
     "B|不 远， 很 近。 往 前 走， 前面 有 一 个 路口。|bù yuǎn, hěn jìn. wǎng qián zǒu, qiánmiàn yǒu yí ge lùkǒu.|Không xa, gần lắm. Đi thẳng về phía trước, phía trước có một ngã tư.",
     "A|到 了 路口 往 哪儿 走？|dào le lùkǒu wǎng nǎr zǒu?|Đến ngã tư thì đi hướng nào?",
     "B|往 右 走， 书店 就 在 超市 后面。|wǎng yòu zǒu, shūdiàn jiù zài chāoshì hòumiàn.|Rẽ phải, hiệu sách ở ngay sau siêu thị.",
     "A|走路 要 多少 时间？|zǒulù yào duōshao shíjiān?|Đi bộ mất bao lâu?",
     "B|十 分钟 就 到 了。|shí fēnzhōng jiù dào le.|Mười phút là đến.",
     "A|谢谢！ 我 现在 就 去。|xièxie! wǒ xiànzài jiù qù.|Cảm ơn! Mình đi ngay bây giờ."
    ],
    "qs": [
     {
      "id": "b27-k1-c1",
      "q": "书店 离 这儿 远 吗？|shūdiàn lí zhèr yuǎn ma?|Hiệu sách cách đây có xa không?",
      "o": [
       "不 远， 很 近|bù yuǎn, hěn jìn",
       "很 远|hěn yuǎn",
       "大明 不 知道|Dàmíng bù zhīdào"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2: 不远，很近.",
       "n": [
        "Đại Minh nói không xa.",
        "Đại Minh biết đường và chỉ rất rõ (dòng 2, 4)."
       ],
       "g": "离 = cách: A离B远/近. 近 = gần."
      }
     },
     {
      "id": "b27-k1-c2",
      "q": "到 了 路口 往 哪儿 走？|dào le lùkǒu wǎng nǎr zǒu?|Đến ngã tư thì đi hướng nào?",
      "o": [
       "往 右 走|wǎng yòu zǒu",
       "往 左 走|wǎng zuǒ zǒu",
       "往 前 走|wǎng qián zǒu"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4: 往右走.",
       "n": [
        "Đại Minh không nói rẽ trái.",
        "往前走 là đoạn trước khi đến ngã tư (dòng 2)."
       ],
       "g": "往 = về phía: 往前走, 往右走."
      }
     },
     {
      "id": "b27-k1-c3",
      "q": "书店 在 哪儿？|shūdiàn zài nǎr?|Hiệu sách ở đâu?",
      "o": [
       "超市 后面|chāoshì hòumiàn",
       "超市 前面|chāoshì qiánmiàn",
       "路口 前面|lùkǒu qiánmiàn"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4: 书店就在超市后面.",
       "n": [
        "Hiệu sách ở sau siêu thị, không phải trước.",
        "前面有一个路口 nói ngã tư ở phía trước (dòng 2), không phải vị trí hiệu sách."
       ],
       "g": "A在B后面 = A ở sau B. 前面 = phía trước, 后面 = phía sau."
      }
     }
    ]
   },
   {
    "id": "b27-k2",
    "t": "Điện thoại ở đâu?",
    "hz": "我的手机在哪儿",
    "lines": [
     "A|大明， 你 看见 我 的 手机 了 吗？|Dàmíng, nǐ kànjiàn wǒ de shǒujī le ma?|Đại Minh, cậu có thấy điện thoại của mình không?",
     "B|是不是 在 桌子 上面？|shì bu shì zài zhuōzi shàngmiàn?|Có phải ở trên bàn không?",
     "A|桌子 上面 没有， 下面 也 没有。|zhuōzi shàngmiàn méiyǒu, xiàmiàn yě méiyǒu.|Trên bàn không có, dưới bàn cũng không.",
     "B|书包 里面 呢？|shūbāo lǐmiàn ne?|Trong cặp thì sao?",
     "A|也 没有。 是不是 在 外面？|yě méiyǒu. shì bu shì zài wàimiàn?|Cũng không có. Hay là ở bên ngoài?",
     "B|你 看， 在 门 外面 的 椅子 上！|nǐ kàn, zài mén wàimiàn de yǐzi shang!|Cậu nhìn kìa, ở trên cái ghế ngoài cửa!",
     "A|太 好 了， 找到 了！|tài hǎo le, zhǎodào le!|Tốt quá, tìm thấy rồi!"
    ],
    "qs": [
     {
      "id": "b27-k2-c1",
      "q": "小文 找 什么？|Xiǎo Wén zhǎo shénme?|Tiểu Văn tìm gì?",
      "o": [
       "手机|shǒujī",
       "书包|shūbāo",
       "椅子|yǐzi"
      ],
      "e": 0,
      "x": {
       "y": "Dòng 1: 你看见我的手机了吗？",
       "n": [
        "Cặp là chỗ hai người tìm thử (dòng 4).",
        "Điện thoại nằm trên ghế (dòng 6), không phải tìm ghế."
       ],
       "g": "看见…了吗？ = có thấy … không?"
      }
     },
     {
      "id": "b27-k2-c2",
      "q": "手机 在 书包 里面 吗？|shǒujī zài shūbāo lǐmiàn ma?|Điện thoại có ở trong cặp không?",
      "o": [
       "不 在|bú zài",
       "在|zài",
       "不 知道|bù zhīdào"
      ],
      "e": 4,
      "x": {
       "y": "Dòng 4–5: 书包里面呢？— 也没有.",
       "n": [
        "Tiểu Văn nói trong cặp cũng không có.",
        "Tiểu Văn đã tìm trong cặp và biết là không có."
       ],
       "g": "里面 = bên trong. …呢？ = còn … thì sao?"
      }
     },
     {
      "id": "b27-k2-c3",
      "q": "手机 在 哪儿？|shǒujī zài nǎr?|Điện thoại ở đâu?",
      "o": [
       "门 外面 的 椅子 上|mén wàimiàn de yǐzi shang",
       "桌子 下面|zhuōzi xiàmiàn",
       "书包 里面|shūbāo lǐmiàn"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6: 在门外面的椅子上！",
       "n": [
        "Dưới bàn không có (dòng 3).",
        "Trong cặp không có (dòng 5)."
       ],
       "g": "上面 / 下面 / 里面 / 外面 = trên / dưới / trong / ngoài."
      }
     }
    ]
   },
   {
    "id": "b27-k3",
    "t": "Chỗ tôi ở",
    "hz": "我住的地方",
    "lines": [
     "|我 住 的 地方 离 学校 很 近， 走路 五 分钟。|wǒ zhù de dìfang lí xuéxiào hěn jìn, zǒulù wǔ fēnzhōng.|Chỗ mình ở rất gần trường, đi bộ năm phút.",
     "|楼 前面 有 很 多 树， 后面 有 一 个 公园。|lóu qiánmiàn yǒu hěn duō shù, hòumiàn yǒu yí ge gōngyuán.|Phía trước tòa nhà có nhiều cây, phía sau có một công viên.",
     "|我 的 房间 在 三 楼， 里面 有 一 张 床、 一 张 桌子。|wǒ de fángjiān zài sān lóu, lǐmiàn yǒu yì zhāng chuáng, yì zhāng zhuōzi.|Phòng mình ở tầng ba, bên trong có một cái giường, một cái bàn.",
     "|桌子 上面 有 电脑 和 很 多 书。|zhuōzi shàngmiàn yǒu diànnǎo hé hěn duō shū.|Trên bàn có máy tính và nhiều sách.",
     "|从 房间 往 外面 看， 能 看到 学校。|cóng fángjiān wǎng wàimiàn kàn, néng kàndào xuéxiào.|Từ phòng nhìn ra ngoài, có thể thấy trường học.",
     "|我 很 喜欢 这 个 地方。|wǒ hěn xǐhuan zhè ge dìfang.|Mình rất thích chỗ này."
    ],
    "qs": [
     {
      "id": "b27-k3-c1",
      "q": "小文 住 的 地方 离 学校 远 吗？|Xiǎo Wén zhù de dìfang lí xuéxiào yuǎn ma?|Chỗ Tiểu Văn ở có xa trường không?",
      "o": [
       "很 近， 走路 五 分钟|hěn jìn, zǒulù wǔ fēnzhōng",
       "很 远|hěn yuǎn",
       "走路 五 十 分钟|zǒulù wǔshí fēnzhōng"
      ],
      "e": 0,
      "x": {
       "y": "Dòng 1: 离学校很近，走路五分钟.",
       "n": [
        "Đoạn văn nói rất gần.",
        "Đi bộ năm phút, không phải năm mươi phút."
       ],
       "g": "离 = cách. 走路五分钟 = đi bộ năm phút."
      }
     },
     {
      "id": "b27-k3-c2",
      "q": "楼 后面 有 什么？|lóu hòumiàn yǒu shénme?|Phía sau tòa nhà có gì?",
      "o": [
       "一 个 公园|yí ge gōngyuán",
       "很 多 树|hěn duō shù",
       "学校|xuéxiào"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2: 后面有一个公园.",
       "n": [
        "Nhiều cây là ở phía trước tòa nhà.",
        "Trường là chỗ nhìn thấy từ cửa sổ phòng (dòng 5)."
       ],
       "g": "前面 = phía trước, 后面 = phía sau."
      }
     },
     {
      "id": "b27-k3-c3",
      "q": "桌子 上面 有 什么？|zhuōzi shàngmiàn yǒu shénme?|Trên bàn có gì?",
      "o": [
       "电脑 和 很 多 书|diànnǎo hé hěn duō shū",
       "一 张 床|yì zhāng chuáng",
       "手机|shǒujī"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4: 桌子上面有电脑和很多书.",
       "n": [
        "Cái giường ở trong phòng (dòng 3), không ở trên bàn.",
        "Đoạn văn không nói điện thoại."
       ],
       "g": "张 = lượng từ cho giường, bàn. 往外面看 = nhìn ra ngoài."
      }
     }
    ]
   }
  ]
 },
 "28": {
  "texts": [
   {
    "id": "b28-k1",
    "t": "Đi bằng gì?",
    "hz": "坐地铁还是坐公交车",
    "lines": [
     "A|明天 我们 去 商场， 坐 地铁 还是 坐 公交车？|míngtiān wǒmen qù shāngchǎng, zuò dìtiě háishi zuò gōngjiāochē?|Mai chúng mình đi trung tâm thương mại, đi tàu điện ngầm hay xe buýt?",
     "B|坐 地铁 吧， 地铁 快。|zuò dìtiě ba, dìtiě kuài.|Đi tàu điện ngầm đi, tàu điện ngầm nhanh.",
     "A|地铁 站 离 这儿 远 吗？|dìtiě zhàn lí zhèr yuǎn ma?|Ga tàu điện ngầm cách đây có xa không?",
     "B|不 远， 走路 十 分钟。 我们 几 点 出门？|bù yuǎn, zǒulù shí fēnzhōng. wǒmen jǐ diǎn chūmén?|Không xa, đi bộ mười phút. Mấy giờ chúng mình ra khỏi nhà?",
     "A|九 点 出门， 好 吗？|jiǔ diǎn chūmén, hǎo ma?|Chín giờ đi, được không?",
     "B|好， 我 在 楼下 等 你。|hǎo, wǒ zài lóuxià děng nǐ.|Được, mình đợi cậu dưới lầu."
    ],
    "qs": [
     {
      "id": "b28-k1-c1",
      "q": "他们 怎么 去 商场？|tāmen zěnme qù shāngchǎng?|Họ đi trung tâm thương mại bằng gì?",
      "o": [
       "坐 地铁|zuò dìtiě",
       "坐 公交车|zuò gōngjiāochē",
       "打车|dǎchē"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2: 坐地铁吧，地铁快.",
       "n": [
        "A hỏi về xe buýt, nhưng họ chọn tàu điện ngầm.",
        "Không ai nói đi taxi."
       ],
       "g": "地铁 = tàu điện ngầm, 公交车 = xe buýt. A还是B？ = A hay B?"
      }
     },
     {
      "id": "b28-k1-c2",
      "q": "他们 几 点 出门？|tāmen jǐ diǎn chūmén?|Mấy giờ họ ra khỏi nhà?",
      "o": [
       "九 点|jiǔ diǎn",
       "十 点|shí diǎn",
       "八 点|bā diǎn"
      ],
      "e": 4,
      "x": {
       "y": "Dòng 5: 九点出门，好吗？",
       "n": [
        "十 là số phút đi bộ đến ga (dòng 4).",
        "Không ai nói tám giờ."
       ],
       "g": "出门 = ra khỏi nhà."
      }
     },
     {
      "id": "b28-k1-c3",
      "q": "||Vì sao họ chọn tàu điện ngầm?",
      "o": [
       "地铁 快|dìtiě kuài",
       "地铁 便宜|dìtiě piányi",
       "地铁 站 很 远|dìtiě zhàn hěn yuǎn"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2: 地铁快.",
       "n": [
        "Không ai nói về giá.",
        "Ga không xa, đi bộ mười phút (dòng 4)."
       ],
       "g": "快 = nhanh. 离这儿远吗？ = cách đây có xa không?"
      }
     }
    ]
   },
   {
    "id": "b28-k2",
    "t": "Cậu xuống đi!",
    "hz": "你下来吧",
    "lines": [
     "A|喂， 小文， 我 到 了， 在 楼下。 你 下来 吧！|wèi, Xiǎo Wén, wǒ dào le, zài lóuxià. nǐ xiàlái ba!|Alô, Tiểu Văn, mình đến rồi, đang ở dưới lầu. Cậu xuống đi!",
     "B|我 还 没 准备 好， 你 上来 吧。|wǒ hái méi zhǔnbèi hǎo, nǐ shànglái ba.|Mình chưa chuẩn bị xong, cậu lên đây đi.",
     "A|好， 我 上去。 你 住 几 楼？|hǎo, wǒ shàngqù. nǐ zhù jǐ lóu?|Được, mình lên. Cậu ở tầng mấy?",
     "B|五 楼。|wǔ lóu.|Tầng năm.",
     "A|你 好 了 吗？ 我们 下去 吧， 九 点 了。|nǐ hǎo le ma? wǒmen xiàqù ba, jiǔ diǎn le.|Cậu xong chưa? Mình xuống thôi, chín giờ rồi.",
     "B|好 了！ 你 过来 一下儿， 帮 我 拿 书包。|hǎo le! nǐ guòlái yíxiàr, bāng wǒ ná shūbāo.|Xong rồi! Cậu lại đây một chút, cầm giúp mình cái cặp."
    ],
    "qs": [
     {
      "id": "b28-k2-c1",
      "q": "大明 到 了， 他 在 哪儿？|Dàmíng dào le, tā zài nǎr?|Đại Minh đến rồi, cậu ấy ở đâu?",
      "o": [
       "在 楼下|zài lóuxià",
       "在 楼上|zài lóushàng",
       "在 地铁 站|zài dìtiě zhàn"
      ],
      "e": 0,
      "x": {
       "y": "Dòng 1: 我到了，在楼下.",
       "n": [
        "Đại Minh ở dưới lầu, Tiểu Văn ở trên lầu.",
        "Đại Minh đã đến nhà Tiểu Văn, không ở ga."
       ],
       "g": "下来 = xuống (về phía người nói): 你下来吧！"
      }
     },
     {
      "id": "b28-k2-c2",
      "q": "||Vì sao Đại Minh phải đi lên?",
      "o": [
       "小文 还 没 准备 好|Xiǎo Wén hái méi zhǔnbèi hǎo",
       "小文 不 在家|Xiǎo Wén bú zàijiā",
       "他 要 拿 书包|tā yào ná shūbāo"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2: 我还没准备好，你上来吧.",
       "n": [
        "Tiểu Văn đang ở nhà, trên lầu.",
        "Cầm cặp là việc Tiểu Văn nhờ sau đó (dòng 6), không phải lý do đi lên."
       ],
       "g": "上来 / 上去: lên về phía người nói / ra xa người nói. Tiểu Văn ở trên nói 上来, Đại Minh ở dưới nói 上去."
      }
     },
     {
      "id": "b28-k2-c3",
      "q": "小文 住 几 楼？|Xiǎo Wén zhù jǐ lóu?|Tiểu Văn ở tầng mấy?",
      "o": [
       "五 楼|wǔ lóu",
       "九 楼|jiǔ lóu",
       "三 楼|sān lóu"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4: 五楼.",
       "n": [
        "九 là giờ (dòng 5 九点了).",
        "Bài khóa này không nói tầng ba."
       ],
       "g": "下去 = đi xuống (ra xa người nói). 过来 = lại đây."
      }
     }
    ]
   },
   {
    "id": "b28-k3",
    "t": "Mình thích đi du lịch",
    "hz": "我喜欢旅游",
    "lines": [
     "|我 很 喜欢 旅游。|wǒ hěn xǐhuan lǚyóu.|Mình rất thích đi du lịch.",
     "|我 来 中国 半年 多 了， 去 了 很 多 地方 旅游。|wǒ lái Zhōngguó bànnián duō le, qù le hěn duō dìfang lǚyóu.|Mình sang Trung Quốc hơn nửa năm rồi, đã đi du lịch nhiều nơi.",
     "|在 这儿， 我 常常 坐 地铁 和 公交车 出门。|zài zhèr, wǒ chángcháng zuò dìtiě hé gōngjiāochē chūmén.|Ở đây, mình hay đi tàu điện ngầm và xe buýt.",
     "|有 一 次， 我 在 车站 看见 王 老师， 就 过去 跟 她 说话。|yǒu yí cì, wǒ zài chēzhàn kànjiàn Wáng lǎoshī, jiù guòqù gēn tā shuōhuà.|Có một lần, mình thấy cô Vương ở bến xe, liền đi qua nói chuyện với cô.",
     "|放假 的 时候， 大明 跟 我 去 了 越南。|fàngjià de shíhou, Dàmíng gēn wǒ qù le Yuènán.|Kỳ nghỉ vừa rồi, Đại Minh đi Việt Nam cùng mình.",
     "|大明 说， 这 是 他 第 一 次 出国， 他 还 想 再 去。|Dàmíng shuō, zhè shì tā dì yī cì chūguó, tā hái xiǎng zài qù.|Đại Minh nói đây là lần đầu cậu ấy ra nước ngoài, cậu ấy còn muốn đi nữa."
    ],
    "qs": [
     {
      "id": "b28-k3-c1",
      "q": "小文 来 中国 多 长 时间 了？|Xiǎo Wén lái Zhōngguó duō cháng shíjiān le?|Tiểu Văn sang Trung Quốc được bao lâu rồi?",
      "o": [
       "半年 多|bànnián duō",
       "一 年 多|yì nián duō",
       "两 个 月|liǎng ge yuè"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2: 我来中国半年多了.",
       "n": [
        "Đoạn văn nói hơn nửa năm, không phải hơn một năm.",
        "Đoạn văn nói hơn nửa năm, không phải hai tháng."
       ],
       "g": "多长时间 = bao lâu. 半年多 = hơn nửa năm."
      }
     },
     {
      "id": "b28-k3-c2",
      "q": "小文 在 车站 看见 了 谁？|Xiǎo Wén zài chēzhàn kànjiàn le shéi?|Tiểu Văn gặp ai ở bến xe?",
      "o": [
       "王 老师|Wáng lǎoshī",
       "大明|Dàmíng",
       "小文 的 爸爸|Xiǎo Wén de bàba"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4: 我在车站看见王老师，就过去跟她说话.",
       "n": [
        "Đại Minh là người đi Việt Nam cùng (dòng 5).",
        "Đoạn văn không nhắc bố."
       ],
       "g": "过去 = đi qua, sang phía kia: 就过去跟她说话."
      }
     },
     {
      "id": "b28-k3-c3",
      "q": "大明 去 越南 是 第 几 次 出国？|Dàmíng qù Yuènán shì dì jǐ cì chūguó?|Đi Việt Nam là lần thứ mấy Đại Minh ra nước ngoài?",
      "o": [
       "第 一 次|dì yī cì",
       "第 二 次|dì èr cì",
       "第 三 次|dì sān cì"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6: 这是他第一次出国.",
       "n": [
        "Đại Minh nói đây là lần đầu, không phải lần thứ hai.",
        "Đại Minh nói đây là lần đầu, không phải lần thứ ba."
       ],
       "g": "出国 = ra nước ngoài. 旅游 = du lịch. 第一次 = lần đầu tiên."
      }
     }
    ]
   }
  ]
 },
 "29": {
  "texts": [
   {
    "id": "b29-k1",
    "t": "Cậu thích môn thể thao nào?",
    "hz": "你喜欢什么运动",
    "lines": [
     "A|大明， 你 喜欢 什么 运动？|Dàmíng, nǐ xǐhuan shénme yùndòng?|Đại Minh, cậu thích môn thể thao nào?",
     "B|我 喜欢 打 篮球， 也 喜欢 踢 足球。 你 呢？|wǒ xǐhuan dǎ lánqiú, yě xǐhuan tī zúqiú. nǐ ne?|Mình thích chơi bóng rổ, cũng thích đá bóng. Còn cậu?",
     "A|我 喜欢 游泳， 我 游 得 很 快！|wǒ xǐhuan yóuyǒng, wǒ yóu de hěn kuài!|Mình thích bơi, mình bơi nhanh lắm!",
     "B|真的 吗？ 我 不 会 游泳。|zhēnde ma? wǒ bú huì yóuyǒng.|Thật à? Mình không biết bơi.",
     "A|我 教 你 吧！ 星期 六 我们 一起 去。|wǒ jiāo nǐ ba! xīngqī liù wǒmen yìqǐ qù.|Mình dạy cậu! Thứ Bảy chúng mình cùng đi.",
     "B|好！ 你 也 要 跟 我 去 打 篮球。|hǎo! nǐ yě yào gēn wǒ qù dǎ lánqiú.|Được! Cậu cũng phải đi chơi bóng rổ với mình đấy.",
     "A|好 啊！|hǎo a!|Được thôi!"
    ],
    "qs": [
     {
      "id": "b29-k1-c1",
      "q": "大明 喜欢 什么 运动？|Dàmíng xǐhuan shénme yùndòng?|Đại Minh thích môn thể thao nào?",
      "o": [
       "打 篮球 和 踢 足球|dǎ lánqiú hé tī zúqiú",
       "游泳|yóuyǒng",
       "跑步|pǎobù"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2: 我喜欢打篮球，也喜欢踢足球.",
       "n": [
        "Bơi là môn Tiểu Văn thích; Đại Minh không biết bơi (dòng 3–4).",
        "Bài khóa này không nói chạy bộ."
       ],
       "g": "打篮球 = chơi bóng rổ, 踢足球 = đá bóng. 运动 = thể thao."
      }
     },
     {
      "id": "b29-k1-c2",
      "q": "大明 会 游泳 吗？|Dàmíng huì yóuyǒng ma?|Đại Minh có biết bơi không?",
      "o": [
       "不 会|bú huì",
       "会， 游 得 很 快|huì, yóu de hěn kuài",
       "会 一点儿|huì yìdiǎnr"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4: 我不会游泳.",
       "n": [
        "Bơi nhanh là Tiểu Văn (dòng 3).",
        "Đại Minh nói không biết, không phải biết một chút."
       ],
       "g": "游得很快: động từ + 得 + tính từ, nói làm việc gì đó thế nào."
      }
     },
     {
      "id": "b29-k1-c3",
      "q": "他们 星期 几 一起 去 游泳？|tāmen xīngqī jǐ yìqǐ qù yóuyǒng?|Thứ mấy họ cùng đi bơi?",
      "o": [
       "星期 六|xīngqī liù",
       "星期天|xīngqītiān",
       "星期 一|xīngqī yī"
      ],
      "e": 4,
      "x": {
       "y": "Dòng 5: 星期六我们一起去.",
       "n": [
        "Tiểu Văn nói thứ Bảy, không phải Chủ nhật.",
        "Tiểu Văn nói thứ Bảy, không phải thứ Hai."
       ],
       "g": "星期几？ = thứ mấy? 星期六 = thứ Bảy."
      }
     }
    ]
   },
   {
    "id": "b29-k2",
    "t": "Chạy bộ buổi sáng",
    "hz": "你去跑步了",
    "lines": [
     "A|小文， 你 早上 去 哪儿 了？|Xiǎo Wén, nǐ zǎoshang qù nǎr le?|Tiểu Văn, sáng nay em đi đâu thế?",
     "B|我 去 跑步 了， 跑 了 半 个 小时。|wǒ qù pǎobù le, pǎo le bàn ge xiǎoshí.|Em đi chạy bộ, chạy nửa tiếng ạ.",
     "A|你 跑 得 真 快！ 我 看见 你 了。|nǐ pǎo de zhēn kuài! wǒ kànjiàn nǐ le.|Em chạy nhanh thật! Cô nhìn thấy em rồi.",
     "B|老师， 您 也 运动 吗？|lǎoshī, nín yě yùndòng ma?|Cô ơi, cô cũng tập thể thao ạ?",
     "A|我 不 跑步， 我 晚上 跳舞。|wǒ bù pǎobù, wǒ wǎnshang tiàowǔ.|Cô không chạy bộ, buổi tối cô đi nhảy.",
     "B|跳舞 好 啊， 我 也 想 学！|tiàowǔ hǎo a, wǒ yě xiǎng xué!|Nhảy hay quá, em cũng muốn học!",
     "A|吃 完 晚饭， 你 来 找 我 吧。|chī wán wǎnfàn, nǐ lái zhǎo wǒ ba.|Ăn tối xong em đến tìm cô nhé."
    ],
    "qs": [
     {
      "id": "b29-k2-c1",
      "q": "小文 早上 跑 了 多 长 时间？|Xiǎo Wén zǎoshang pǎo le duō cháng shíjiān?|Sáng nay Tiểu Văn chạy bao lâu?",
      "o": [
       "半 个 小时|bàn ge xiǎoshí",
       "一 个 小时|yí ge xiǎoshí",
       "十 分钟|shí fēnzhōng"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2: 跑了半个小时.",
       "n": [
        "Tiểu Văn nói nửa tiếng, không phải một tiếng.",
        "Tiểu Văn nói nửa tiếng, không phải mười phút."
       ],
       "g": "跑步 = chạy bộ. 跑了半个小时: động từ + 了 + khoảng thời gian."
      }
     },
     {
      "id": "b29-k2-c2",
      "q": "老师 晚上 做 什么？|lǎoshī wǎnshang zuò shénme?|Buổi tối cô làm gì?",
      "o": [
       "跳舞|tiàowǔ",
       "跑步|pǎobù",
       "游泳|yóuyǒng"
      ],
      "e": 4,
      "x": {
       "y": "Dòng 5: 我不跑步，我晚上跳舞.",
       "n": [
        "Cô nói không chạy bộ.",
        "Bài khóa này không nói bơi."
       ],
       "g": "跳舞 = nhảy, khiêu vũ. 跑得真快 = chạy nhanh thật."
      }
     },
     {
      "id": "b29-k2-c3",
      "q": "小文 什么 时候 去 找 老师？|Xiǎo Wén shénme shíhou qù zhǎo lǎoshī?|Khi nào Tiểu Văn đến tìm cô?",
      "o": [
       "吃 完 晚饭|chī wán wǎnfàn",
       "明天 早上|míngtiān zǎoshang",
       "下午|xiàwǔ"
      ],
      "e": 6,
      "x": {
       "y": "Dòng 7: 吃完晚饭，你来找我吧.",
       "n": [
        "Cô không hẹn sáng mai.",
        "Cô không hẹn buổi chiều."
       ],
       "g": "完 = xong: 吃完 = ăn xong."
      }
     }
    ]
   },
   {
    "id": "b29-k3",
    "t": "Sở thích của lớp tôi",
    "hz": "我们的爱好",
    "lines": [
     "|我们 班 的 同学 有 很 多 爱好。|wǒmen bān de tóngxué yǒu hěn duō àihào.|Các bạn lớp mình có nhiều sở thích.",
     "|大明 喜欢 运动， 他 篮球 打 得 很 好。|Dàmíng xǐhuan yùndòng, tā lánqiú dǎ de hěn hǎo.|Đại Minh thích thể thao, cậu ấy chơi bóng rổ rất giỏi.",
     "|有的 同学 喜欢 唱歌， 有的 同学 喜欢 画 画。|yǒude tóngxué xǐhuan chànggē, yǒude tóngxué xǐhuan huà huà.|Có bạn thích hát, có bạn thích vẽ tranh.",
     "|我 喜欢 游泳， 也 喜欢 看 书。|wǒ xǐhuan yóuyǒng, yě xǐhuan kàn shū.|Mình thích bơi, cũng thích đọc sách.",
     "|上 个 星期， 我 看 完 了 一 本 书， 很 有意思。|shàng ge xīngqī, wǒ kàn wán le yì běn shū, hěn yǒu yìsi.|Tuần trước mình đọc xong một quyển sách, rất hay.",
     "|你 的 爱好 是 什么？|nǐ de àihào shì shénme?|Sở thích của bạn là gì?"
    ],
    "qs": [
     {
      "id": "b29-k3-c1",
      "q": "大明 篮球 打 得 怎么样？|Dàmíng lánqiú dǎ de zěnmeyàng?|Đại Minh chơi bóng rổ thế nào?",
      "o": [
       "很 好|hěn hǎo",
       "不 好|bù hǎo",
       "不 会 打|bú huì dǎ"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2: 他篮球打得很好.",
       "n": [
        "Đoạn văn nói rất giỏi.",
        "Đại Minh chơi giỏi, nên biết chơi."
       ],
       "g": "篮球打得很好: tân ngữ (篮球) đặt trước động từ, rồi 打得 + nhận xét."
      }
     },
     {
      "id": "b29-k3-c2",
      "q": "小文 的 爱好 是 什么？|Xiǎo Wén de àihào shì shénme?|Sở thích của Tiểu Văn là gì?",
      "o": [
       "游泳 和 看 书|yóuyǒng hé kàn shū",
       "唱歌 和 画 画|chànggē hé huà huà",
       "打 篮球|dǎ lánqiú"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4: 我喜欢游泳，也喜欢看书.",
       "n": [
        "Hát và vẽ là sở thích của một số bạn khác (dòng 3).",
        "Bóng rổ là của Đại Minh (dòng 2)."
       ],
       "g": "画画 = vẽ tranh (画 vừa là động từ \"vẽ\", vừa là danh từ \"bức tranh\")."
      }
     },
     {
      "id": "b29-k3-c3",
      "q": "上 个 星期 小文 做 了 什么？|shàng ge xīngqī Xiǎo Wén zuò le shénme?|Tuần trước Tiểu Văn làm gì?",
      "o": [
       "看 完 了 一 本 书|kàn wán le yì běn shū",
       "画 了 一 张 画|huà le yì zhāng huà",
       "去 跑步 了|qù pǎobù le"
      ],
      "e": 4,
      "x": {
       "y": "Dòng 5: 我看完了一本书，很有意思.",
       "n": [
        "Đoạn văn không nói Tiểu Văn vẽ tranh.",
        "Đoạn văn không nói chạy bộ."
       ],
       "g": "看完了 = đọc xong rồi. 有的…，有的… = có người…, có người…"
      }
     }
    ]
   }
  ]
 },
 "30": {
  "texts": [
   {
    "id": "b30-k1",
    "t": "Cậu sao thế?",
    "hz": "你怎么了",
    "lines": [
     "A|小文， 你 怎么 了？ 不 舒服 吗？|Xiǎo Wén, nǐ zěnme le? bù shūfu ma?|Tiểu Văn, cậu sao thế? Không khỏe à?",
     "B|我 头 疼， 眼睛 也 有点儿 疼。|wǒ tóu téng, yǎnjing yě yǒudiǎnr téng.|Mình đau đầu, mắt cũng hơi đau.",
     "A|是不是 昨天 晚上 看 电脑 看 得 太 晚 了？|shì bu shì zuótiān wǎnshang kàn diànnǎo kàn de tài wǎn le?|Có phải tối qua cậu xem máy tính muộn quá không?",
     "B|是， 我 看 到 十 二 点。|shì, wǒ kàn dào shí'èr diǎn.|Đúng, mình xem đến mười hai giờ.",
     "A|你 去 药店 买 药 吧。|nǐ qù yàodiàn mǎi yào ba.|Cậu ra hiệu thuốc mua thuốc đi.",
     "B|药店 在 哪儿？|yàodiàn zài nǎr?|Hiệu thuốc ở đâu?",
     "A|就 在 医院 旁边， 我 跟 你 一起 去。|jiù zài yīyuàn pángbiān, wǒ gēn nǐ yìqǐ qù.|Ngay cạnh bệnh viện, mình đi cùng cậu."
    ],
    "qs": [
     {
      "id": "b30-k1-c1",
      "q": "小文 哪儿 不 舒服？|Xiǎo Wén nǎr bù shūfu?|Tiểu Văn khó chịu ở đâu?",
      "o": [
       "头 疼， 眼睛 也 疼|tóu téng, yǎnjing yě téng",
       "手 疼|shǒu téng",
       "眼睛 不 疼|yǎnjing bù téng"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2: 我头疼，眼睛也有点儿疼.",
       "n": [
        "Tiểu Văn không nói đau tay.",
        "Dòng 2 nói mắt cũng hơi đau (眼睛也有点儿疼)."
       ],
       "g": "头疼 = đau đầu. 有点儿 + tính từ = hơi…"
      }
     },
     {
      "id": "b30-k1-c2",
      "q": "小文 昨天 晚上 看 电脑 看 到 几 点？|Xiǎo Wén zuótiān wǎnshang kàn diànnǎo kàn dào jǐ diǎn?|Tối qua Tiểu Văn xem máy tính đến mấy giờ?",
      "o": [
       "十 二 点|shí'èr diǎn",
       "十 点|shí diǎn",
       "两 点|liǎng diǎn"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4: 我看到十二点.",
       "n": [
        "Tiểu Văn nói mười hai giờ, không phải mười giờ.",
        "Tiểu Văn nói mười hai giờ, không phải hai giờ."
       ],
       "g": "看到十二点 = xem đến mười hai giờ (到 = đến). 看得太晚了 = xem muộn quá."
      }
     },
     {
      "id": "b30-k1-c3",
      "q": "药店 在 哪儿？|yàodiàn zài nǎr?|Hiệu thuốc ở đâu?",
      "o": [
       "医院 旁边|yīyuàn pángbiān",
       "学校 旁边|xuéxiào pángbiān",
       "超市 后面|chāoshì hòumiàn"
      ],
      "e": 6,
      "x": {
       "y": "Dòng 7: 就在医院旁边.",
       "n": [
        "Đại Minh nói cạnh bệnh viện, không phải cạnh trường.",
        "超市后面 là chỗ hiệu sách ở bài 5, không phải hiệu thuốc."
       ],
       "g": "药店 = hiệu thuốc. 药 = thuốc: 买药, 吃药."
      }
     }
    ]
   },
   {
    "id": "b30-k2",
    "t": "Ở bệnh viện",
    "hz": "你哪儿不舒服",
    "lines": [
     "A|你 哪儿 不 舒服？|nǐ nǎr bù shūfu?|Cậu thấy khó chịu ở đâu?",
     "B|医生， 我 头 疼， 身体 很 累。|yīshēng, wǒ tóu téng, shēntǐ hěn lèi.|Thưa bác sĩ, tôi đau đầu, người rất mệt.",
     "A|你 生病 了。 为什么 不 早 一点儿 来 医院？|nǐ shēngbìng le. wèi shénme bù zǎo yìdiǎnr lái yīyuàn?|Cậu bị ốm rồi. Sao không đến bệnh viện sớm hơn?",
     "B|因为 这 几 天 太 忙 了， 所以 没 来。|yīnwèi zhè jǐ tiān tài máng le, suǒyǐ méi lái.|Vì mấy hôm nay bận quá nên tôi không đến.",
     "A|你 要 吃 药， 也 要 多 休息。|nǐ yào chī yào, yě yào duō xiūxi.|Cậu phải uống thuốc, cũng phải nghỉ ngơi nhiều.",
     "B|好 的， 谢谢 医生。|hǎo de, xièxie yīshēng.|Vâng, cảm ơn bác sĩ."
    ],
    "qs": [
     {
      "id": "b30-k2-c1",
      "q": "他 哪儿 不 舒服？|tā nǎr bù shūfu?|Người đó khó chịu ở đâu?",
      "o": [
       "头 疼， 身体 很 累|tóu téng, shēntǐ hěn lèi",
       "眼睛 疼|yǎnjing téng",
       "手 疼|shǒu téng"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2: 我头疼，身体很累.",
       "n": [
        "Đau mắt là Tiểu Văn ở bài khóa trước, không phải người này.",
        "Người này không nói đau tay."
       ],
       "g": "舒服 = dễ chịu; 不舒服 = khó chịu, không khỏe."
      }
     },
     {
      "id": "b30-k2-c2",
      "q": "他 为什么 没 早 一点儿 来 医院？|tā wèi shénme méi zǎo yìdiǎnr lái yīyuàn?|Vì sao người đó không đến bệnh viện sớm hơn?",
      "o": [
       "因为 这 几 天 太 忙 了|yīnwèi zhè jǐ tiān tài máng le",
       "因为 医院 太 远 了|yīnwèi yīyuàn tài yuǎn le",
       "因为 他 不 想 吃 药|yīnwèi tā bù xiǎng chī yào"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4: 因为这几天太忙了，所以没来.",
       "n": [
        "Người bệnh không nói bệnh viện xa.",
        "Người bệnh không nói không muốn uống thuốc."
       ],
       "g": "为什么 = tại sao. 因为…所以… = vì… nên…"
      }
     },
     {
      "id": "b30-k2-c3",
      "q": "医生 说 他 要 做 什么？|yīshēng shuō tā yào zuò shénme?|Bác sĩ nói người đó phải làm gì?",
      "o": [
       "吃 药， 多 休息|chī yào, duō xiūxi",
       "多 运动|duō yùndòng",
       "去 上班|qù shàngbān"
      ],
      "e": 4,
      "x": {
       "y": "Dòng 5: 你要吃药，也要多休息.",
       "n": [
        "Bác sĩ không bảo tập thể thao.",
        "Bác sĩ bảo nghỉ ngơi, không bảo đi làm."
       ],
       "g": "要 = phải: 你要吃药. 多 + động từ = (làm) nhiều hơn: 多休息."
      }
     }
    ]
   },
   {
    "id": "b30-k3",
    "t": "Đại Minh cao lớn",
    "hz": "大明的个子",
    "lines": [
     "|大明 个子 很 高， 比 我 高 多 了。|Dàmíng gèzi hěn gāo, bǐ wǒ gāo duō le.|Đại Minh rất cao, cao hơn mình nhiều.",
     "|他 说， 因为 他 从小 就 喜欢 运动， 所以 个子 高。|tā shuō, yīnwèi tā cóngxiǎo jiù xǐhuan yùndòng, suǒyǐ gèzi gāo.|Cậu ấy nói vì từ nhỏ đã thích thể thao nên mới cao.",
     "|上 个 星期 他 打 篮球 的 时候， 手 很 疼。|shàng ge xīngqī tā dǎ lánqiú de shíhou, shǒu hěn téng.|Tuần trước lúc chơi bóng rổ, tay cậu ấy bị đau.",
     "|他 去 医院 看病， 医生 说： 没事儿， 吃 药 就 好 了。|tā qù yīyuàn kànbìng, yīshēng shuō: méishìr, chī yào jiù hǎo le.|Cậu ấy đi bệnh viện khám, bác sĩ nói: Không sao, uống thuốc là khỏi.",
     "|现在 他 的 手 不 疼 了， 他 又 去 打 篮球 了！|xiànzài tā de shǒu bù téng le, tā yòu qù dǎ lánqiú le!|Bây giờ tay cậu ấy hết đau rồi, cậu ấy lại đi chơi bóng rổ!"
    ],
    "qs": [
     {
      "id": "b30-k3-c1",
      "q": "大明 个子 怎么样？|Dàmíng gèzi zěnmeyàng?|Vóc dáng Đại Minh thế nào?",
      "o": [
       "很 高|hěn gāo",
       "不 高|bù gāo",
       "和 小文 一样|hé Xiǎo Wén yíyàng"
      ],
      "e": 0,
      "x": {
       "y": "Dòng 1: 大明个子很高.",
       "n": [
        "Đoạn văn nói Đại Minh rất cao.",
        "Đại Minh cao hơn Tiểu Văn nhiều (比我高多了)."
       ],
       "g": "个子 = vóc dáng, chiều cao. A比B高多了 = A cao hơn B nhiều."
      }
     },
     {
      "id": "b30-k3-c2",
      "q": "大明 说 他 个子 高 是 因为 什么？|Dàmíng shuō tā gèzi gāo shì yīnwèi shénme?|Đại Minh nói mình cao là vì sao?",
      "o": [
       "从小 就 喜欢 运动|cóngxiǎo jiù xǐhuan yùndòng",
       "他 爸爸 个子 高|tā bàba gèzi gāo",
       "他 常常 吃 药|tā chángcháng chī yào"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2: 因为他从小就喜欢运动，所以个子高.",
       "n": [
        "Đoạn văn không nói về bố Đại Minh.",
        "Đại Minh uống thuốc khi đau tay (dòng 4), không phải lý do cao."
       ],
       "g": "因为…所以… = vì… nên… 是因为… = là vì…"
      }
     },
     {
      "id": "b30-k3-c3",
      "q": "现在 大明 的 手 怎么样？|xiànzài Dàmíng de shǒu zěnmeyàng?|Bây giờ tay Đại Minh thế nào?",
      "o": [
       "不 疼 了|bù téng le",
       "还 很 疼|hái hěn téng",
       "有点儿 疼|yǒudiǎnr téng"
      ],
      "e": 4,
      "x": {
       "y": "Dòng 5: 现在他的手不疼了.",
       "n": [
        "Tay đã hết đau, nên Đại Minh lại đi chơi bóng rổ.",
        "Đoạn văn nói không đau nữa."
       ],
       "g": "疼 = đau. 不…了 = không … nữa. 又 = lại (việc đã lặp lại)."
      }
     }
    ]
   }
  ]
 },
 "31": {
  "texts": [
   {
    "id": "b31-k1",
    "t": "Sắp Tết rồi",
    "hz": "快要过年了",
    "lines": [
     "A|小文， 快要 过年 了， 你 回 越南 吗？|Xiǎo Wén, kuàiyào guònián le, nǐ huí Yuènán ma?|Tiểu Văn, sắp Tết rồi, cậu có về Việt Nam không?",
     "B|回。 越南 人 也 过年， 我 已经 买 了 机票。|huí. Yuènán rén yě guònián, wǒ yǐjīng mǎi le jīpiào.|Có. Người Việt Nam cũng ăn Tết, mình đã mua vé máy bay rồi.",
     "A|你 什么 时候 走？|nǐ shénme shíhou zǒu?|Khi nào cậu đi?",
     "B|下 周 三。|xià zhōu sān.|Thứ Tư tuần sau.",
     "A|过年 时 你们 家 做 什么？|guònián shí nǐmen jiā zuò shénme?|Ăn Tết nhà cậu làm gì?",
     "B|我们 一 家 人 一起 吃饭， 说话， 很 快乐。|wǒmen yì jiā rén yìqǐ chīfàn, shuōhuà, hěn kuàilè.|Cả nhà mình cùng ăn cơm, trò chuyện, vui lắm.",
     "A|新年 快乐！|xīnnián kuàilè!|Chúc mừng năm mới!",
     "B|新年 快乐！|xīnnián kuàilè!|Chúc mừng năm mới!"
    ],
    "qs": [
     {
      "id": "b31-k1-c1",
      "q": "小文 过年 回 越南 吗？|Xiǎo Wén guònián huí Yuènán ma?|Tết Tiểu Văn có về Việt Nam không?",
      "o": [
       "回， 已经 买 了 机票|huí, yǐjīng mǎi le jīpiào",
       "不 回|bù huí",
       "还 没 想 好|hái méi xiǎng hǎo"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2: 回。…我已经买了机票.",
       "n": [
        "Tiểu Văn nói có về.",
        "Tiểu Văn đã mua vé, nên đã quyết định rồi."
       ],
       "g": "过年 = ăn Tết. 已经…了 = đã… rồi."
      }
     },
     {
      "id": "b31-k1-c2",
      "q": "小文 什么 时候 走？|Xiǎo Wén shénme shíhou zǒu?|Khi nào Tiểu Văn đi?",
      "o": [
       "下 周 三|xià zhōu sān",
       "这 周 三|zhè zhōu sān",
       "下 个 月|xià ge yuè"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4: 下周三.",
       "n": [
        "Tiểu Văn nói tuần sau, không phải tuần này.",
        "Tiểu Văn nói thứ Tư tuần sau, không phải tháng sau."
       ],
       "g": "周 = tuần: 下周三 = thứ Tư tuần sau (giống 下星期三)."
      }
     },
     {
      "id": "b31-k1-c3",
      "q": "过年 时 小文 家 做 什么？|guònián shí Xiǎo Wén jiā zuò shénme?|Ăn Tết nhà Tiểu Văn làm gì?",
      "o": [
       "一 家 人 一起 吃饭、 说话|yì jiā rén yìqǐ chīfàn, shuōhuà",
       "去 旅游|qù lǚyóu",
       "去 北京|qù Běijīng"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6: 我们一家人一起吃饭，说话，很快乐.",
       "n": [
        "Tiểu Văn không nói đi du lịch dịp Tết.",
        "Tiểu Văn về Việt Nam ăn Tết, không đi Bắc Kinh."
       ],
       "g": "时 = khi, lúc (= 的时候): 过年时. 快乐 = vui vẻ; 新年快乐！ = Chúc mừng năm mới!"
      }
     }
    ]
   },
   {
    "id": "b31-k2",
    "t": "Đồng hồ mới",
    "hz": "你的手表真好看",
    "lines": [
     "A|大明， 你 的 手表 真 好看！ 是 新 的 吗？|Dàmíng, nǐ de shǒubiǎo zhēn hǎokàn! shì xīn de ma?|Đại Minh, đồng hồ của cậu đẹp thật! Mới à?",
     "B|是， 是 我 妈妈 送 我 的。|shì, shì wǒ māma sòng wǒ de.|Ừ, mẹ mình tặng đấy.",
     "A|很 贵 吧？|hěn guì ba?|Chắc đắt lắm nhỉ?",
     "B|不 贵， 不 到 一 千 块。 我 哥哥 的 手表 一 万 多 块！|bú guì, bú dào yì qiān kuài. wǒ gēge de shǒubiǎo yí wàn duō kuài!|Không đắt, chưa đến một nghìn tệ. Đồng hồ của anh mình hơn một vạn tệ cơ!",
     "A|一 万 多？ 太 贵 了！|yí wàn duō? tài guì le!|Hơn một vạn? Đắt quá!",
     "B|他 经常 说， 好 手表 很 重要。|tā jīngcháng shuō, hǎo shǒubiǎo hěn zhòngyào.|Anh ấy hay nói, đồng hồ tốt rất quan trọng."
    ],
    "qs": [
     {
      "id": "b31-k2-c1",
      "q": "谁 送 大明 手表？|shéi sòng Dàmíng shǒubiǎo?|Ai tặng Đại Minh đồng hồ?",
      "o": [
       "他 妈妈|tā māma",
       "他 哥哥|tā gēge",
       "小文|Xiǎo Wén"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2: 是我妈妈送我的.",
       "n": [
        "Anh trai có một chiếc đồng hồ khác, rất đắt (dòng 4).",
        "Tiểu Văn chỉ khen đồng hồ đẹp."
       ],
       "g": "手表 = đồng hồ đeo tay. 是…送我的 = là … tặng mình."
      }
     },
     {
      "id": "b31-k2-c2",
      "q": "大明 的 手表 多少 钱？|Dàmíng de shǒubiǎo duōshao qián?|Đồng hồ của Đại Minh giá bao nhiêu?",
      "o": [
       "不 到 一 千 块|bú dào yì qiān kuài",
       "一 万 多 块|yí wàn duō kuài",
       "两 千 块|liǎng qiān kuài"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4: 不贵，不到一千块.",
       "n": [
        "Hơn một vạn là đồng hồ của anh trai.",
        "Đại Minh nói chưa đến một nghìn."
       ],
       "g": "万 = vạn (10.000). 不到 = chưa đến. 一万多 = hơn một vạn."
      }
     },
     {
      "id": "b31-k2-c3",
      "q": "大明 的 哥哥 经常 说 什么？|Dàmíng de gēge jīngcháng shuō shénme?|Anh trai Đại Minh hay nói gì?",
      "o": [
       "好 手表 很 重要|hǎo shǒubiǎo hěn zhòngyào",
       "手表 太 贵 了|shǒubiǎo tài guì le",
       "手表 不 重要|shǒubiǎo bú zhòngyào"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6: 他经常说，好手表很重要.",
       "n": [
        "太贵了 là Tiểu Văn nói (dòng 5).",
        "Anh ấy nói ngược lại: đồng hồ tốt rất quan trọng."
       ],
       "g": "经常 = thường xuyên."
      }
     }
    ]
   },
   {
    "id": "b31-k3",
    "t": "Một tuần của tôi",
    "hz": "我的一周",
    "lines": [
     "|我 每 天 早上 七 点 起床， 八 点 上课。|wǒ měi tiān zǎoshang qī diǎn qǐchuáng, bā diǎn shàngkè.|Mỗi ngày mình dậy lúc bảy giờ sáng, tám giờ vào học.",
     "|一 周 有 五 天 课， 星期 六 和 星期天 不 上课。|yì zhōu yǒu wǔ tiān kè, xīngqī liù hé xīngqītiān bú shàngkè.|Một tuần có năm ngày học, thứ Bảy và Chủ nhật không học.",
     "|下午 下课 时， 我 经常 跟 大明 去 打 篮球。|xiàwǔ xiàkè shí, wǒ jīngcháng gēn Dàmíng qù dǎ lánqiú.|Chiều tan học, mình thường cùng Đại Minh đi chơi bóng rổ.",
     "|晚上 我 学习 两 个 小时 汉语。|wǎnshang wǒ xuéxí liǎng ge xiǎoshí Hànyǔ.|Buổi tối mình học tiếng Hán hai tiếng.",
     "|现在 已经 一 月 了， 快要 过年 了。|xiànzài yǐjīng yī yuè le, kuàiyào guònián le.|Bây giờ đã là tháng Một, sắp Tết rồi.",
     "|我 很 想 家， 也 很 快乐， 因为 我 有 很 多 好 朋友。|wǒ hěn xiǎng jiā, yě hěn kuàilè, yīnwèi wǒ yǒu hěn duō hǎo péngyou.|Mình rất nhớ nhà, cũng rất vui, vì mình có nhiều bạn tốt."
    ],
    "qs": [
     {
      "id": "b31-k3-c1",
      "q": "小文 每 天 几 点 起床？|Xiǎo Wén měi tiān jǐ diǎn qǐchuáng?|Mỗi ngày Tiểu Văn dậy lúc mấy giờ?",
      "o": [
       "七 点|qī diǎn",
       "八 点|bā diǎn",
       "六 点|liù diǎn"
      ],
      "e": 0,
      "x": {
       "y": "Dòng 1: 我每天早上七点起床.",
       "n": [
        "八点 là giờ vào học.",
        "Đoạn văn không nói sáu giờ."
       ],
       "g": "每 = mỗi: 每天 = mỗi ngày."
      }
     },
     {
      "id": "b31-k3-c2",
      "q": "一 周 有 几 天 课？|yì zhōu yǒu jǐ tiān kè?|Một tuần có mấy ngày học?",
      "o": [
       "五 天|wǔ tiān",
       "七 天|qī tiān",
       "六 天|liù tiān"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2: 一周有五天课.",
       "n": [
        "Thứ Bảy và Chủ nhật không học, nên không phải bảy ngày.",
        "Thứ Bảy không học, nên không phải sáu ngày."
       ],
       "g": "周 = tuần. 时 = khi: 下课时 = lúc tan học."
      }
     },
     {
      "id": "b31-k3-c3",
      "q": "小文 为什么 很 快乐？|Xiǎo Wén wèi shénme hěn kuàilè?|Vì sao Tiểu Văn rất vui?",
      "o": [
       "因为 有 很 多 好 朋友|yīnwèi yǒu hěn duō hǎo péngyou",
       "因为 不 想 家|yīnwèi bù xiǎng jiā",
       "因为 不用 上课|yīnwèi búyòng shàngkè"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6: 也很快乐，因为我有很多好朋友.",
       "n": [
        "Tiểu Văn nói rất nhớ nhà (我很想家).",
        "Tiểu Văn vẫn đi học năm ngày một tuần."
       ],
       "g": "已经…了 = đã… rồi. 快要…了 = sắp… rồi."
      }
     }
    ]
   }
  ]
 },
 "32": {
  "texts": [
   {
    "id": "b32-k1",
    "t": "Thời tiết ngày mai",
    "hz": "明天天气怎么样",
    "lines": [
     "A|明天 天气 怎么样？|míngtiān tiānqì zěnmeyàng?|Thời tiết ngày mai thế nào?",
     "B|上午 晴， 下午 阴， 可能 会 下雨。|shàngwǔ qíng, xiàwǔ yīn, kěnéng huì xiàyǔ.|Buổi sáng nắng, buổi chiều âm u, có thể sẽ mưa.",
     "A|我们 还 去 公园 吗？|wǒmen hái qù gōngyuán ma?|Chúng mình vẫn đi công viên chứ?",
     "B|去 吧。 虽然 下午 可能 下雨， 但是 上午 天气 很 好。|qù ba. suīrán xiàwǔ kěnéng xiàyǔ, dànshì shàngwǔ tiānqì hěn hǎo.|Đi chứ. Tuy buổi chiều có thể mưa nhưng buổi sáng trời rất đẹp.",
     "A|好， 我们 早 一点儿 出门。|hǎo, wǒmen zǎo yìdiǎnr chūmén.|Được, chúng mình ra khỏi nhà sớm một chút.",
     "B|我 希望 明天 不 下雨！|wǒ xīwàng míngtiān bú xiàyǔ!|Mình mong mai trời không mưa!"
    ],
    "qs": [
     {
      "id": "b32-k1-c1",
      "q": "明天 上午 天气 怎么样？|míngtiān shàngwǔ tiānqì zěnmeyàng?|Sáng mai thời tiết thế nào?",
      "o": [
       "晴|qíng",
       "阴|yīn",
       "下雨|xiàyǔ"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2: 上午晴.",
       "n": [
        "Âm u là buổi chiều.",
        "Mưa là có thể xảy ra vào buổi chiều."
       ],
       "g": "晴 = nắng, trời quang. 阴 = âm u."
      }
     },
     {
      "id": "b32-k1-c2",
      "q": "他们 还 去 公园 吗？|tāmen hái qù gōngyuán ma?|Họ vẫn đi công viên chứ?",
      "o": [
       "去|qù",
       "不 去|bú qù",
       "下午 去|xiàwǔ qù"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4: 去吧。虽然下午可能下雨，但是上午天气很好.",
       "n": [
        "B nói đi.",
        "Họ định ra khỏi nhà sớm (dòng 5) vì buổi chiều có thể mưa."
       ],
       "g": "虽然…但是… = tuy… nhưng… 可能 = có thể."
      }
     },
     {
      "id": "b32-k1-c3",
      "q": "他 希望 什么？|tā xīwàng shénme?|Người đó mong điều gì?",
      "o": [
       "明天 不 下雨|míngtiān bú xiàyǔ",
       "明天 下雨|míngtiān xiàyǔ",
       "明天 不 去 公园|míngtiān bú qù gōngyuán"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6: 我希望明天不下雨！",
       "n": [
        "Người đó mong điều ngược lại.",
        "Họ vẫn đi công viên."
       ],
       "g": "希望 = hy vọng, mong. 早一点儿 = sớm hơn một chút."
      }
     }
    ]
   },
   {
    "id": "b32-k2",
    "t": "Xin lỗi, mình đến muộn",
    "hz": "不好意思，我来晚了",
    "lines": [
     "A|不好意思， 我 来 晚 了！|bù hǎoyìsi, wǒ lái wǎn le!|Xin lỗi, mình đến muộn!",
     "B|没关系。 你 怎么 了？|méiguānxi. nǐ zěnme le?|Không sao. Cậu làm sao thế?",
     "A|我 妈妈 给 我 打电话， 说 了 很 多 事情。|wǒ māma gěi wǒ dǎdiànhuà, shuō le hěn duō shìqing.|Mẹ gọi điện cho mình, nói nhiều chuyện lắm.",
     "B|有 什么 事情 吗？|yǒu shénme shìqing ma?|Có chuyện gì à?",
     "A|她 让 我 过年 早 一点儿 回家。|tā ràng wǒ guònián zǎo yìdiǎnr huíjiā.|Mẹ bảo mình Tết về nhà sớm một chút.",
     "B|那 你 就 早 一点儿 回去 吧， 你 妈妈 很 想 你。|nà nǐ jiù zǎo yìdiǎnr huíqu ba, nǐ māma hěn xiǎng nǐ.|Thế thì cậu về sớm đi, mẹ cậu nhớ cậu lắm."
    ],
    "qs": [
     {
      "id": "b32-k2-c1",
      "q": "他 为什么 来 晚 了？|tā wèi shénme lái wǎn le?|Vì sao người đó đến muộn?",
      "o": [
       "妈妈 给 他 打电话|māma gěi tā dǎdiànhuà",
       "他 生病 了|tā shēngbìng le",
       "他 坐 错 车 了|tā zuò cuò chē le"
      ],
      "e": 2,
      "x": {
       "y": "Dòng 3: 我妈妈给我打电话，说了很多事情.",
       "n": [
        "Người đó không nói bị ốm.",
        "Người đó không nói đi nhầm xe."
       ],
       "g": "不好意思 = xin lỗi (ngại quá). 来晚了 = đến muộn."
      }
     },
     {
      "id": "b32-k2-c2",
      "q": "妈妈 让 他 做 什么？|māma ràng tā zuò shénme?|Mẹ bảo người đó làm gì?",
      "o": [
       "过年 早 一点儿 回家|guònián zǎo yìdiǎnr huíjiā",
       "过年 不要 回家|guònián búyào huíjiā",
       "给 妈妈 买 东西|gěi māma mǎi dōngxi"
      ],
      "e": 4,
      "x": {
       "y": "Dòng 5: 她让我过年早一点儿回家.",
       "n": [
        "Mẹ muốn người đó về sớm, không phải đừng về.",
        "Mẹ không nhờ mua đồ."
       ],
       "g": "让 + người + việc = bảo ai làm gì: 她让我…回家. 事情 = việc."
      }
     },
     {
      "id": "b32-k2-c3",
      "q": "朋友 说 什么？|péngyou shuō shénme?|Người bạn nói gì?",
      "o": [
       "早 一点儿 回去 吧|zǎo yìdiǎnr huíqu ba",
       "不要 回去|búyào huíqu",
       "晚 一点儿 回去|wǎn yìdiǎnr huíqu"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6: 那你就早一点儿回去吧，你妈妈很想你.",
       "n": [
        "Người bạn khuyên về, không bảo đừng về.",
        "Người bạn khuyên về sớm, không phải muộn."
       ],
       "g": "想 + người = nhớ ai: 你妈妈很想你. 那…就… = vậy thì…"
      }
     }
    ]
   },
   {
    "id": "b32-k3",
    "t": "Mong ước năm mới",
    "hz": "我的新年希望",
    "lines": [
     "|今天 晴， 天气 很 好。|jīntiān qíng, tiānqì hěn hǎo.|Hôm nay trời nắng, thời tiết rất đẹp.",
     "|公园 里 有 很 多 人， 树 上 有 很 多 鸟。|gōngyuán li yǒu hěn duō rén, shù shang yǒu hěn duō niǎo.|Trong công viên có nhiều người, trên cây có nhiều chim.",
     "|新年 快要 到 了， 我 想 了 想 明年 的 事情。|xīnnián kuàiyào dào le, wǒ xiǎng le xiǎng míngnián de shìqing.|Năm mới sắp đến, mình nghĩ về những việc của năm sau.",
     "|我 希望 明年 能 去 很 多 地方 旅游。|wǒ xīwàng míngnián néng qù hěn duō dìfang lǚyóu.|Mình mong năm sau được đi du lịch nhiều nơi.",
     "|我 的 汉语 虽然 还 不 太 好， 但 我 会 认真 学习。|wǒ de Hànyǔ suīrán hái bú tài hǎo, dàn wǒ huì rènzhēn xuéxí.|Tiếng Hán của mình tuy còn chưa tốt lắm, nhưng mình sẽ học hành chăm chỉ.",
     "|王 老师 说， 明年 可能 让 我 教 新 同学 越南 话。|Wáng lǎoshī shuō, míngnián kěnéng ràng wǒ jiāo xīn tóngxué Yuènán huà.|Cô Vương nói năm sau có thể sẽ để mình dạy tiếng Việt cho các bạn mới.",
     "|我 真 希望 明年 也 这么 快乐！|wǒ zhēn xīwàng míngnián yě zhème kuàilè!|Mình thật mong năm sau cũng vui như thế này!"
    ],
    "qs": [
     {
      "id": "b32-k3-c1",
      "q": "树 上 有 什么？|shù shang yǒu shénme?|Trên cây có gì?",
      "o": [
       "很 多 鸟|hěn duō niǎo",
       "很 多 人|hěn duō rén",
       "一 只 猫|yì zhī māo"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2: 树上有很多鸟.",
       "n": [
        "Nhiều người là ở trong công viên.",
        "Đoạn văn không nói con mèo."
       ],
       "g": "鸟 = chim. 只 = lượng từ cho chim, mèo: 一只鸟."
      }
     },
     {
      "id": "b32-k3-c2",
      "q": "小文 希望 明年 做 什么？|Xiǎo Wén xīwàng míngnián zuò shénme?|Tiểu Văn mong năm sau làm gì?",
      "o": [
       "去 很 多 地方 旅游|qù hěn duō dìfang lǚyóu",
       "回 越南 工作|huí Yuènán gōngzuò",
       "教 王 老师 汉语|jiāo Wáng lǎoshī Hànyǔ"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4: 我希望明年能去很多地方旅游.",
       "n": [
        "Tiểu Văn không nói về Việt Nam làm việc.",
        "Cô Vương dạy tiếng Hán; Tiểu Văn có thể dạy tiếng Việt cho các bạn mới (dòng 6)."
       ],
       "g": "希望 = mong. 虽然…但… = tuy… nhưng…"
      }
     },
     {
      "id": "b32-k3-c3",
      "q": "王 老师 说 明年 可能 让 小文 做 什么？|Wáng lǎoshī shuō míngnián kěnéng ràng Xiǎo Wén zuò shénme?|Cô Vương nói năm sau có thể để Tiểu Văn làm gì?",
      "o": [
       "教 新 同学 越南 话|jiāo xīn tóngxué Yuènán huà",
       "学 越南 话|xué Yuènán huà",
       "去 北京 旅游|qù Běijīng lǚyóu"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6: 明年可能让我教新同学越南话.",
       "n": [
        "Tiểu Văn là người Việt, sẽ dạy chứ không học tiếng Việt.",
        "Đi du lịch là mong ước của Tiểu Văn, không phải lời cô Vương."
       ],
       "g": "可能 = có thể. 让 = để, cho (ai làm gì)."
      }
     }
    ]
   }
  ]
 },
 "33": {
  "texts": [
   {
    "id": "b33-k1",
    "t": "Mình đến rồi",
    "hz": "我到了",
    "lines": [
     "A|喂， 大明， 我 的 飞机 到 了。 你 来 机场 接 我 了 吗？|wèi, Dàmíng, wǒ de fēijī dào le. nǐ lái jīchǎng jiē wǒ le ma?|Alô, Đại Minh, máy bay của mình đến rồi. Cậu ra sân bay đón mình chưa?",
     "B|小文， 我 已经 到 了， 在 外面 等 你。 你 的 行李 多 吗？|Xiǎo Wén, wǒ yǐjīng dào le, zài wàimiàn děng nǐ. nǐ de xíngli duō ma?|Tiểu Văn, mình đến rồi, đang đợi cậu ở bên ngoài. Hành lý của cậu có nhiều không?",
     "A|不 多， 就 一 个 箱子。 但是 我 还 没 看到 它。|bù duō, jiù yí ge xiāngzi. dànshì wǒ hái méi kàndào tā.|Không nhiều, chỉ một cái va li. Nhưng mình vẫn chưa thấy nó.",
     "B|别 着急， 你 再 等 一会儿。|bié zháojí, nǐ zài děng yíhuìr.|Đừng sốt ruột, cậu đợi thêm một lát nữa.",
     "A|我 发现 了！ 那 个 红色 的 箱子 就 是 我 的。|wǒ fāxiàn le! nà ge hóngsè de xiāngzi jiù shì wǒ de.|Mình thấy rồi! Cái va li màu đỏ kia chính là của mình.",
     "B|好。 我 穿 着 白 衬衫， 站 在 门口。|hǎo. wǒ chuānzhe bái chènshān, zhàn zài ménkǒu.|Được. Mình mặc áo sơ mi trắng, đứng ở cửa ra.",
     "A|我 看到 你 了！ 你 好像 瘦 了。|wǒ kàndào nǐ le! nǐ hǎoxiàng shòu le.|Mình thấy cậu rồi! Hình như cậu gầy đi."
    ],
    "qs": [
     {
      "id": "b33-k1-c1",
      "q": "大明 现在 在 哪儿？|Dàmíng xiànzài zài nǎr?|Đại Minh bây giờ đang ở đâu?",
      "o": [
       "在 机场 外面|zài jīchǎng wàimiàn",
       "在 家 里|zài jiā li",
       "在 飞机 上|zài fēijī shang"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2 Đại Minh nói 我已经到了，在外面等你: đã đến rồi, đang đợi ở bên ngoài.",
       "n": [
        "Đại Minh đã đến sân bay (dòng 2), không còn ở nhà.",
        "Người đi máy bay là Tiểu Văn (dòng 1 và 2), không phải Đại Minh."
       ],
       "g": "接 = đón. 已经…了 = đã … rồi: 我已经到了."
      }
     },
     {
      "id": "b33-k1-c2",
      "q": "小文 的 行李 是 什么？|Xiǎo Wén de xíngli shì shénme?|Hành lý của Tiểu Văn là gì?",
      "o": [
       "一 个 红色 的 箱子|yí ge hóngsè de xiāngzi",
       "一 个 白色 的 箱子|yí ge báisè de xiāngzi",
       "很 多 箱子|hěn duō xiāngzi"
      ],
      "e": 4,
      "x": {
       "y": "Dòng 3 nói 就一个箱子, dòng 5 nói 那个红色的箱子就是我的.",
       "n": [
        "Màu trắng là áo sơ mi của Đại Minh (dòng 6), không phải va li.",
        "Dòng 3 nói hành lý không nhiều, chỉ một cái va li."
       ],
       "g": "行李 = hành lý, 箱子 = va li. 就是 = chính là (nhấn mạnh)."
      }
     },
     {
      "id": "b33-k1-c3",
      "q": "小文 觉得 大明 怎么样 了？|Xiǎo Wén juéde Dàmíng zěnmeyàng le?|Tiểu Văn thấy Đại Minh thế nào?",
      "o": [
       "好像 瘦 了|hǎoxiàng shòu le",
       "好像 高 了|hǎoxiàng gāo le",
       "头发 短 了|tóufa duǎn le"
      ],
      "e": 6,
      "x": {
       "y": "Dòng 7: 你好像瘦了: hình như cậu gầy đi.",
       "n": [
        "Bài không nói Đại Minh cao lên.",
        "Bài này không nói về tóc của Đại Minh."
       ],
       "g": "好像 = hình như. 瘦 = gầy. Tính từ + 了: đã thay đổi (瘦了 = gầy đi)."
      }
     }
    ]
   },
   {
    "id": "b33-k2",
    "t": "Hộ chiếu không thấy đâu",
    "hz": "我的护照不见了",
    "lines": [
     "A|您 好， 这 是 服务台 吗？ 我 的 护照 不见 了。|nín hǎo, zhè shì fúwùtái ma? wǒ de hùzhào bú jiàn le.|Chào anh, đây là quầy phục vụ phải không? Hộ chiếu của tôi không thấy đâu nữa.",
     "B|别 着急。 您 是 在 哪儿 丢 的？|bié zháojí. nín shì zài nǎr diū de?|Chị đừng sốt ruột. Chị đánh rơi ở đâu?",
     "A|我 也 不 知道。 我 以为 在 包 里， 但是 包 里 没有。|wǒ yě bù zhīdào. wǒ yǐwéi zài bāo li, dànshì bāo li méiyǒu.|Tôi cũng không biết. Tôi tưởng nó ở trong túi, nhưng trong túi không có.",
     "B|请 您 写 一下儿 姓名 和 手机 号码， 我们 会 帮助 您 的。|qǐng nín xiě yíxiàr xìngmíng hé shǒujī hàomǎ, wǒmen huì bāngzhù nín de.|Chị viết họ tên và số điện thoại di động vào đây, chúng tôi sẽ giúp chị.",
     "A|好 的。 护照 里 的 照片 跟 我 现在 不 太 像， 那 时候 我 的 头发 很 短。|hǎo de. hùzhào li de zhàopiàn gēn wǒ xiànzài bú tài xiàng, nà shíhou wǒ de tóufa hěn duǎn.|Vâng. Ảnh trong hộ chiếu không giống tôi bây giờ lắm, hồi đó tóc tôi rất ngắn.",
     "B|您 看， 这 是 不 是 您 的 护照？ 是 一 个 年轻 人 送 来 的。|nín kàn, zhè shì bu shì nín de hùzhào? shì yí ge niánqīng rén sòng lái de.|Chị xem, đây có phải hộ chiếu của chị không? Là một người trẻ tuổi mang đến.",
     "A|是 我 的！ 太 谢谢 您 了！|shì wǒ de! tài xièxie nín le!|Là của tôi! Cảm ơn anh nhiều lắm!"
    ],
    "qs": [
     {
      "id": "b33-k2-c1",
      "q": "这 个 人 怎么 了？|zhè ge rén zěnme le?|Người này làm sao?",
      "o": [
       "护照 不见 了|hùzhào bú jiàn le",
       "手机 不见 了|shǒujī bú jiàn le",
       "箱子 不见 了|xiāngzi bú jiàn le"
      ],
      "e": 0,
      "x": {
       "y": "Dòng 1: 我的护照不见了: hộ chiếu của tôi không thấy đâu.",
       "n": [
        "Thứ bị mất là hộ chiếu; điện thoại chỉ được nhắc khi viết số (dòng 4).",
        "Bài không nói mất va li."
       ],
       "g": "不见了 = không thấy đâu nữa, bị mất. 护照 = hộ chiếu. 服务台 = quầy phục vụ."
      }
     },
     {
      "id": "b33-k2-c2",
      "q": "这 个 人 以为 护照 在 哪儿？|zhè ge rén yǐwéi hùzhào zài nǎr?|Người này tưởng hộ chiếu ở đâu?",
      "o": [
       "在 包 里|zài bāo li",
       "在 箱子 里|zài xiāngzi li",
       "在 服务台|zài fúwùtái"
      ],
      "e": 2,
      "x": {
       "y": "Dòng 3: 我以为在包里，但是包里没有: tưởng ở trong túi nhưng không có.",
       "n": [
        "Bài không nhắc tới va li.",
        "Người này đến quầy phục vụ để hỏi, không phải tưởng hộ chiếu ở đó."
       ],
       "g": "以为 = tưởng (nhưng thật ra không phải). 但是 nối ý trái ngược."
      }
     },
     {
      "id": "b33-k2-c3",
      "q": "护照 是 谁 送 来 的？|hùzhào shì shéi sòng lái de?|Hộ chiếu do ai mang đến?",
      "o": [
       "一 个 年轻 人|yí ge niánqīng rén",
       "服务台 的 人|fúwùtái de rén",
       "这 个 人 的 朋友|zhè ge rén de péngyou"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6: 是一个年轻人送来的: là một người trẻ tuổi mang đến.",
       "n": [
        "Người ở quầy phục vụ chỉ giúp tìm, không phải người nhặt được.",
        "Bài không nói bạn của người này mang đến."
       ],
       "g": "年轻 = trẻ. 是…的 nhấn mạnh người làm: 是一个年轻人送来的."
      }
     }
    ]
   },
   {
    "id": "b33-k3",
    "t": "Ra sân bay đón bạn",
    "hz": "去机场接朋友",
    "lines": [
     "|今天 我 去 机场 接 小文。|jīntiān wǒ qù jīchǎng jiē Xiǎo Wén.|Hôm nay tôi ra sân bay đón Tiểu Văn.",
     "|机场 里 人 很 多， 我 站 在 门口 等。|jīchǎng li rén hěn duō, wǒ zhàn zài ménkǒu děng.|Trong sân bay rất đông người, tôi đứng ở cửa ra đợi.",
     "|我 看到 一 个 年轻 的 女孩儿， 身高 一 米 六， 头发 很 短， 穿 着 红色 的 上衣。|wǒ kàndào yí ge niánqīng de nǚháir, shēngāo yì mǐ liù, tóufa hěn duǎn, chuānzhe hóngsè de shàngyī.|Tôi thấy một cô gái trẻ, cao một mét sáu, tóc rất ngắn, mặc áo màu đỏ.",
     "|她 看 上去 很 像 小文， 我 以为 是 小文， 但是 不 是 她。|tā kàn shangqu hěn xiàng Xiǎo Wén, wǒ yǐwéi shì Xiǎo Wén, dànshì bú shì tā.|Cô ấy trông rất giống Tiểu Văn, tôi tưởng là Tiểu Văn, nhưng không phải.",
     "|过 了 一会儿， 小文 出来 了， 带 着 一 个 很 大 的 箱子。|guò le yíhuìr, Xiǎo Wén chūlai le, dàizhe yí ge hěn dà de xiāngzi.|Một lát sau, Tiểu Văn đi ra, mang theo một cái va li rất to.",
     "|小文 说， 箱子 里 有 很 多 重要 的 东西。|Xiǎo Wén shuō, xiāngzi li yǒu hěn duō zhòngyào de dōngxi.|Tiểu Văn nói trong va li có nhiều đồ quan trọng.",
     "|朋友 来 北京， 我 应该 去 接。|péngyou lái Běijīng, wǒ yīnggāi qù jiē.|Bạn đến Bắc Kinh thì tôi nên ra đón."
    ],
    "qs": [
     {
      "id": "b33-k3-c1",
      "q": "那 个 女孩儿 穿 着 什么？|nà ge nǚháir chuān zhe shénme?|Cô gái kia mặc gì?",
      "o": [
       "红色 的 上衣|hóngsè de shàngyī",
       "白 衬衫|bái chènshān",
       "黑色 的 上衣|hēisè de shàngyī"
      ],
      "e": 2,
      "x": {
       "y": "Dòng 3: 穿着红色的上衣: mặc áo màu đỏ.",
       "n": [
        "Áo sơ mi trắng là Đại Minh mặc ở bài khóa 1, không phải cô gái.",
        "Bài nói màu đỏ, không phải màu đen."
       ],
       "g": "上衣 = áo (mặc phía trên). 穿着 = đang mặc (着 chỉ trạng thái)."
      }
     },
     {
      "id": "b33-k3-c2",
      "q": "那 个 女孩儿 是 小文 吗？|nà ge nǚháir shì Xiǎo Wén ma?|Cô gái đó có phải Tiểu Văn không?",
      "o": [
       "不 是， 但是 很 像|bú shì, dànshì hěn xiàng",
       "是， 就 是 小文|shì, jiù shì Xiǎo Wén",
       "不 知道|bù zhīdào"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4: 她看上去很像小文，我以为是小文，但是不是她: trông rất giống nhưng không phải.",
       "n": [
        "但是不是她 cho biết người đó không phải Tiểu Văn.",
        "Người kể biết rõ là không phải (dòng 4)."
       ],
       "g": "看上去 = trông có vẻ. 像 = giống. 以为 = tưởng (nhưng sai)."
      }
     },
     {
      "id": "b33-k3-c3",
      "q": "箱子 里 有 什么？|xiāngzi li yǒu shénme?|Trong va li có gì?",
      "o": [
       "很 多 重要 的 东西|hěn duō zhòngyào de dōngxi",
       "很 多 衣服|hěn duō yīfu",
       "什么 都 没有|shénme dōu méiyǒu"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6: 箱子里有很多重要的东西: trong va li có nhiều đồ quan trọng.",
       "n": [
        "Bài không nói trong va li có quần áo.",
        "Va li rất to và có đồ quan trọng, không phải rỗng."
       ],
       "g": "重要 = quan trọng. 带着 = mang theo (着 chỉ trạng thái đi kèm)."
      }
     }
    ]
   }
  ]
 },
 "34": {
  "texts": [
   {
    "id": "b34-k1",
    "t": "Lâu rồi không gặp",
    "hz": "好久不见",
    "lines": [
     "A|好久 不见！ 你 饿 不 饿？|hǎojiǔ bú jiàn! nǐ è bu è?|Lâu rồi không gặp! Cậu có đói không?",
     "B|又 饿 又 渴。 我们 去 吃饭 吧。|yòu è yòu kě. wǒmen qù chīfàn ba.|Vừa đói vừa khát. Mình đi ăn đi.",
     "A|这 家 饭馆 的 菜 又 好吃 又 便宜， 服务员 也 很 热情。|zhè jiā fànguǎn de cài yòu hǎochī yòu piányi, fúwùyuán yě hěn rèqíng.|Món của quán này vừa ngon vừa rẻ, nhân viên phục vụ cũng rất nhiệt tình.",
     "B|菜单 上 的 菜 太 多 了， 我 不 知道 选 什么。|càidān shang de cài tài duō le, wǒ bù zhīdào xuǎn shénme.|Món trong thực đơn nhiều quá, mình không biết chọn gì.",
     "A|你 想 吃 什么 就 点 什么， 今天 我 请 你。|nǐ xiǎng chī shénme jiù diǎn shénme, jīntiān wǒ qǐng nǐ.|Cậu muốn ăn gì thì gọi nấy, hôm nay mình mời cậu.",
     "B|那 我 要 鸡 和 米饭。 你 吃 什么？|nà wǒ yào jī hé mǐfàn. nǐ chī shénme?|Thế mình gọi gà và cơm. Cậu ăn gì?",
     "A|我 什么 都 喜欢 吃， 你 点 的 菜 我 都 尝 一下儿。|wǒ shénme dōu xǐhuan chī, nǐ diǎn de cài wǒ dōu cháng yíxiàr.|Món gì mình cũng thích, món cậu gọi mình đều nếm thử một chút."
    ],
    "qs": [
     {
      "id": "b34-k1-c1",
      "q": "他们 现在 怎么样？|tāmen xiànzài zěnmeyàng?|Bây giờ họ thế nào?",
      "o": [
       "又 饿 又 渴|yòu è yòu kě",
       "又 累 又 饿|yòu lèi yòu è",
       "不 饿 也 不 渴|bú è yě bù kě"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2: 又饿又渴: vừa đói vừa khát.",
       "n": [
        "Bài không nói họ mệt.",
        "Họ đói và khát nên mới đi ăn."
       ],
       "g": "又…又… = vừa… vừa…, nối hai tính từ cùng chiều: 又饿又渴."
      }
     },
     {
      "id": "b34-k1-c2",
      "q": "这 家 饭馆 怎么样？|zhè jiā fànguǎn zěnmeyàng?|Quán này thế nào?",
      "o": [
       "菜 又 好吃 又 便宜|cài yòu hǎochī yòu piányi",
       "菜 很 贵|cài hěn guì",
       "服务员 不 热情|fúwùyuán bú rèqíng"
      ],
      "e": 2,
      "x": {
       "y": "Dòng 3: 菜又好吃又便宜，服务员也很热情.",
       "n": [
        "Bài nói món ăn rẻ (便宜), không đắt.",
        "Dòng 3 nói nhân viên rất nhiệt tình."
       ],
       "g": "热情 = nhiệt tình. 服务员 = nhân viên phục vụ."
      }
     },
     {
      "id": "b34-k1-c3",
      "q": "菜单 上 的 菜 怎么样？|càidān shang de cài zěnmeyàng?|Món trong thực đơn thế nào?",
      "o": [
       "太 多 了|tài duō le",
       "太 少 了|tài shǎo le",
       "太 贵 了|tài guì le"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4: 菜单上的菜太多了，我不知道选什么.",
       "n": [
        "Bài nói nhiều món quá, không phải ít.",
        "Dòng 3 nói quán này rẻ (便宜)."
       ],
       "g": "菜单 = thực đơn. 选 = chọn. 想吃什么就点什么 = muốn ăn gì thì gọi nấy (dòng 5)."
      }
     }
    ]
   },
   {
    "id": "b34-k2",
    "t": "Gọi món",
    "hz": "点菜",
    "lines": [
     "B|您 好， 几 位？|nín hǎo, jǐ wèi?|Xin chào, mấy người ạ?",
     "A|两 位。 我们 坐 那 张 桌子， 可以 吗？|liǎng wèi. wǒmen zuò nà zhāng zhuōzi, kěyǐ ma?|Hai người. Chúng tôi ngồi cái bàn kia được không?",
     "B|可以。 这 是 菜单， 您 先 看 一下儿。|kěyǐ. zhè shì càidān, nín xiān kàn yíxiàr.|Được ạ. Đây là thực đơn, chị xem trước một chút.",
     "A|我们 要 这 份 鸡 肉， 还 要 两 碗 米饭。 有 什么 饮料？|wǒmen yào zhè fèn jīròu, hái yào liǎng wǎn mǐfàn. yǒu shénme yǐnliào?|Chúng tôi lấy phần thịt gà này, thêm hai bát cơm. Có đồ uống gì?",
     "B|饮料 都 在 这儿， 您 选 一下儿。|yǐnliào dōu zài zhèr, nín xuǎn yíxiàr.|Đồ uống đều ở đây, chị chọn một chút.",
     "A|那 个 瓶子 里 是 什么？|nà ge píngzi li shì shénme?|Trong cái chai kia là gì?",
     "B|是 茶， 里面 没有 糖。|shì chá, lǐmiàn méiyǒu táng.|Là trà, bên trong không có đường.",
     "A|好， 我们 要 这 个。 请 给 我们 两 双 筷子 和 两 个 勺子。|hǎo, wǒmen yào zhè ge. qǐng gěi wǒmen liǎng shuāng kuàizi hé liǎng ge sháozi.|Được, chúng tôi lấy cái này. Cho chúng tôi hai đôi đũa và hai cái thìa.",
     "B|好 的， 马上 来。|hǎo de, mǎshàng lái.|Vâng, có ngay ạ.",
     "A|你们 的 服务 真 好。|nǐmen de fúwù zhēn hǎo.|Các anh phục vụ tốt thật.",
     "B|您 太 客气 了。|nín tài kèqi le.|Chị khách sáo quá."
    ],
    "qs": [
     {
      "id": "b34-k2-c1",
      "q": "他们 要 了 什么？|tāmen yào le shénme?|Họ gọi gì?",
      "o": [
       "鸡 肉 和 两 碗 米饭|jīròu hé liǎng wǎn mǐfàn",
       "鱼 和 一 碗 米饭|yú hé yì wǎn mǐfàn",
       "方便面|fāngbiànmiàn"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4: 我们要这份鸡肉，还要两碗米饭.",
       "n": [
        "Họ gọi thịt gà, không phải cá, và hai bát cơm chứ không phải một.",
        "Mì ăn liền xuất hiện ở bài khóa 3, không phải món gọi ở đây."
       ],
       "g": "碗 = bát (lượng từ mượn): 两碗米饭."
      }
     },
     {
      "id": "b34-k2-c2",
      "q": "瓶子 里 是 什么？|píngzi li shì shénme?|Trong chai là gì?",
      "o": [
       "茶|chá",
       "水|shuǐ",
       "糖|táng"
      ],
      "e": 6,
      "x": {
       "y": "Dòng 7: 是茶，里面没有糖: là trà, không có đường.",
       "n": [
        "Nhân viên nói là trà, không phải nước lọc.",
        "糖 được nhắc để nói trong trà không có đường."
       ],
       "g": "瓶子 = cái chai. 里面 = bên trong."
      }
     },
     {
      "id": "b34-k2-c3",
      "q": "他们 还 要 了 什么？|tāmen hái yào le shénme?|Họ còn xin thêm gì?",
      "o": [
       "两 双 筷子 和 两 个 勺子|liǎng shuāng kuàizi hé liǎng ge sháozi",
       "一 双 筷子 和 一 个 勺子|yì shuāng kuàizi hé yí ge sháozi",
       "两 个 碗|liǎng ge wǎn"
      ],
      "e": 7,
      "x": {
       "y": "Dòng 8: 请给我们两双筷子和两个勺子: hai người, mỗi người một đôi đũa và một cái thìa.",
       "n": [
        "Khách xin hai đôi đũa và hai cái thìa, không phải một.",
        "Bài không nói khách xin bát; cơm đã gọi theo bát ở dòng 4."
       ],
       "g": "双 = đôi (lượng từ): 两双筷子. 勺子 = cái thìa."
      }
     }
    ]
   },
   {
    "id": "b34-k3",
    "t": "Bữa ăn một mình",
    "hz": "一个人吃饭",
    "lines": [
     "|我 一 个 人 在 家 的 时候， 吃饭 很 简单。|wǒ yí ge rén zài jiā de shíhou, chīfàn hěn jiǎndān.|Khi ở nhà một mình, tôi ăn uống rất đơn giản.",
     "|有时候 吃 方便面， 有时候 叫 外卖。|yǒushíhou chī fāngbiànmiàn, yǒushíhou jiào wàimài.|Có lúc ăn mì ăn liền, có lúc gọi đồ ăn giao tận nơi.",
     "|外卖 又 快 又 方便， 用 手机 选 一下儿， 半 个 小时 就 到 了。|wàimài yòu kuài yòu fāngbiàn, yòng shǒujī xuǎn yíxiàr, bàn ge xiǎoshí jiù dào le.|Đồ ăn giao tận nơi vừa nhanh vừa tiện, chọn trên điện thoại một chút, nửa tiếng là đến.",
     "|但是 大明 说， 方便面 和 外卖 吃 多 了 对 身体 不 好。|dànshì Dàmíng shuō, fāngbiànmiàn hé wàimài chī duō le duì shēntǐ bù hǎo.|Nhưng Đại Minh nói ăn nhiều mì ăn liền và đồ ăn giao tận nơi không tốt cho sức khỏe.",
     "|他 让 我 记住， 每天 都 要 吃 水果。|tā ràng wǒ jìzhù, měitiān dōu yào chī shuǐguǒ.|Cậu ấy bảo tôi nhớ lấy, ngày nào cũng phải ăn hoa quả.",
     "|昨天 是 我 的 生日， 大明 给 我 买 了 一 个 蛋糕， 还 有 冰激凌。|zuótiān shì wǒ de shēngrì, Dàmíng gěi wǒ mǎi le yí ge dàngāo, hái yǒu bīngjīlíng.|Hôm qua là sinh nhật tôi, Đại Minh mua cho tôi một cái bánh kem, còn có cả kem nữa.",
     "|蛋糕 上 的 糖 太 多 了， 但是 我 很 高兴。|dàngāo shang de táng tài duō le, dànshì wǒ hěn gāoxìng.|Đường trên bánh kem nhiều quá, nhưng tôi rất vui."
    ],
    "qs": [
     {
      "id": "b34-k3-c1",
      "q": "说话 的 人 一 个 人 在 家 的 时候 常常 吃 什么？|shuōhuà de rén yí ge rén zài jiā de shíhou chángcháng chī shénme?|Khi ở nhà một mình, người kể thường ăn gì?",
      "o": [
       "方便面 和 外卖|fāngbiànmiàn hé wàimài",
       "米饭 和 鸡|mǐfàn hé jī",
       "蛋糕|dàngāo"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2: 有时候吃方便面，有时候叫外卖.",
       "n": [
        "Gà và cơm là món ở bài khóa 1–2, không phải bữa ăn ở nhà.",
        "Bánh kem là quà sinh nhật (dòng 6), không phải bữa ăn thường ngày."
       ],
       "g": "有时候…，有时候… = có lúc…, có lúc… 外卖 = đồ ăn giao tận nơi."
      }
     },
     {
      "id": "b34-k3-c2",
      "q": "大明 让 说话 的 人 每天 做 什么？|Dàmíng ràng shuōhuà de rén měitiān zuò shénme?|Đại Minh bảo người kể mỗi ngày làm gì?",
      "o": [
       "吃 水果|chī shuǐguǒ",
       "叫 外卖|jiào wàimài",
       "吃 方便面|chī fāngbiànmiàn"
      ],
      "e": 4,
      "x": {
       "y": "Dòng 5: 他让我记住，每天都要吃水果.",
       "n": [
        "Đại Minh nói ăn nhiều đồ giao tận nơi không tốt (dòng 4).",
        "Đại Minh nói ăn nhiều mì ăn liền không tốt (dòng 4)."
       ],
       "g": "让 = bảo, để (ai làm gì). 记住 = nhớ lấy."
      }
     },
     {
      "id": "b34-k3-c3",
      "q": "昨天 是 谁 的 生日？|zuótiān shì shéi de shēngrì?|Hôm qua là sinh nhật của ai?",
      "o": [
       "说话 的 人|shuōhuà de rén",
       "大明|Dàmíng",
       "妈妈|māma"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6: 昨天是我的生日: hôm qua là sinh nhật của tôi (người kể).",
       "n": [
        "Đại Minh là người mua bánh, không phải người có sinh nhật.",
        "Bài không nhắc mẹ trong bài khóa này."
       ],
       "g": "蛋糕 = bánh kem. 冰激凌 = kem. 还有 = còn có."
      }
     }
    ]
   }
  ]
 },
 "35": {
  "texts": [
   {
    "id": "b35-k1",
    "t": "Nghe nói cậu chuyển nhà",
    "hz": "听说你要搬家",
    "lines": [
     "A|听说 你 要 搬家 了？|tīngshuō nǐ yào bānjiā le?|Nghe nói cậu sắp chuyển nhà à?",
     "B|是 啊， 我 想 换 一 个 大 一点儿 的 房子。|shì a, wǒ xiǎng huàn yí ge dà yìdiǎnr de fángzi.|Ừ, mình muốn đổi một căn nhà rộng hơn một chút.",
     "A|新 房子 在 哪儿？ 环境 怎么样？|xīn fángzi zài nǎr? huánjìng zěnmeyàng?|Nhà mới ở đâu? Môi trường thế nào?",
     "B|在 学校 旁边 的 一 个 小区， 环境 挺 好 的， 小区 里 还 有 一 个 花园。|zài xuéxiào pángbiān de yí ge xiǎoqū, huánjìng tǐng hǎo de, xiǎoqū li hái yǒu yí ge huāyuán.|Ở một khu chung cư cạnh trường, môi trường khá tốt, trong khu còn có một vườn hoa.",
     "A|你 住 几 层？|nǐ zhù jǐ céng?|Cậu ở tầng mấy?",
     "B|十二 层。 房子 里 有 冰箱、 空调 和 洗衣机。|shí'èr céng. fángzi li yǒu bīngxiāng, kōngtiáo hé xǐyījī.|Tầng mười hai. Trong nhà có tủ lạnh, điều hòa và máy giặt.",
     "A|什么 时候 搬？ 需要 帮忙 吗？|shénme shíhou bān? xūyào bāngmáng ma?|Khi nào chuyển? Có cần giúp không?",
     "B|明天 搬。 太 好 了， 咱们 一起 搬！|míngtiān bān. tài hǎo le, zánmen yìqǐ bān!|Mai chuyển. Hay quá, chúng mình cùng chuyển nhé!"
    ],
    "qs": [
     {
      "id": "b35-k1-c1",
      "q": "新 房子 在 哪儿？|xīn fángzi zài nǎr?|Nhà mới ở đâu?",
      "o": [
       "在 学校 旁边 的 小区|zài xuéxiào pángbiān de xiǎoqū",
       "在 银行 旁边|zài yínháng pángbiān",
       "在 花园 里|zài huāyuán li"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4: 在学校旁边的一个小区: ở một khu chung cư cạnh trường.",
       "n": [
        "Ngân hàng xuất hiện ở bài khóa 3, không phải vị trí nhà mới.",
        "Vườn hoa nằm trong khu chung cư, nhà không ở trong vườn hoa."
       ],
       "g": "小区 = khu dân cư. 挺…的 = khá là…: 环境挺好的."
      }
     },
     {
      "id": "b35-k1-c2",
      "q": "新 房子 在 几 层？|xīn fángzi zài jǐ céng?|Nhà mới ở tầng mấy?",
      "o": [
       "十二 层|shí'èr céng",
       "二 层|èr céng",
       "十 层|shí céng"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6: 十二层: tầng mười hai.",
       "n": [
        "Bài nói tầng mười hai, không phải tầng hai.",
        "Bài nói tầng mười hai, không phải tầng mười."
       ],
       "g": "层 = tầng. 冰箱 = tủ lạnh, 空调 = điều hòa, 洗衣机 = máy giặt."
      }
     },
     {
      "id": "b35-k1-c3",
      "q": "他们 什么 时候 搬家？|tāmen shénme shíhou bānjiā?|Khi nào họ chuyển nhà?",
      "o": [
       "明天|míngtiān",
       "今天|jīntiān",
       "下 个 月|xià ge yuè"
      ],
      "e": 7,
      "x": {
       "y": "Dòng 8: 明天搬: ngày mai chuyển.",
       "n": [
        "Hôm nay họ mới nói chuyện, chưa chuyển.",
        "Bài nói ngày mai, không phải tháng sau."
       ],
       "g": "搬家 = chuyển nhà. 咱们 = chúng ta (gồm cả người nghe)."
      }
     }
    ]
   },
   {
    "id": "b35-k2",
    "t": "Mệt rã rời",
    "hz": "累坏了",
    "lines": [
     "A|东西 都 搬 完 了， 我 累 坏 了。|dōngxi dōu bān wán le, wǒ lèi huài le.|Đồ đạc chuyển xong hết rồi, mình mệt rã rời.",
     "B|我 也 是。 咱们 先 打扫 一下儿 吧。|wǒ yě shì. zánmen xiān dǎsǎo yíxiàr ba.|Mình cũng thế. Chúng mình quét dọn một chút trước đã.",
     "A|好， 你 扫 地， 我 打扫 卫生间。|hǎo, nǐ sǎo dì, wǒ dǎsǎo wèishēngjiān.|Được, cậu quét nhà, mình dọn nhà vệ sinh.",
     "B|地上 的 纸 太 多 了！|dìshang de zhǐ tài duō le!|Giấy dưới sàn nhiều quá!",
     "A|卫生间 的 灯 也 坏 了， 晚上 怎么 洗澡？|wèishēngjiān de dēng yě huài le, wǎnshang zěnme xǐzǎo?|Đèn nhà vệ sinh cũng hỏng rồi, tối nay tắm thế nào đây?",
     "B|明天 再 换 一 个 吧。 今天 太 晚 了， 你 早 一点儿 休息 吧。|míngtiān zài huàn yí ge ba. jīntiān tài wǎn le, nǐ zǎo yìdiǎnr xiūxi ba.|Mai thay cái khác đi. Hôm nay muộn quá rồi, cậu đóng cửa nghỉ sớm một chút đi."
    ],
    "qs": [
     {
      "id": "b35-k2-c1",
      "q": "他们 现在 怎么样？|tāmen xiànzài zěnmeyàng?|Bây giờ họ thế nào?",
      "o": [
       "很 累|hěn lèi",
       "很 饿|hěn è",
       "很 高兴|hěn gāoxìng"
      ],
      "e": 0,
      "x": {
       "y": "Dòng 1: 我累坏了: mệt rã rời. Người kia nói 我也是.",
       "n": [
        "Bài không nói họ đói.",
        "Bài nói họ mệt, không nói vui."
       ],
       "g": "Tính từ + 坏了 = … muốn chết, … rã rời: 累坏了."
      }
     },
     {
      "id": "b35-k2-c2",
      "q": "||Người A (người nói 累坏了) nhận làm việc gì?",
      "o": [
       "打扫 卫生间|dǎsǎo wèishēngjiān",
       "扫 地|sǎo dì",
       "换 灯|huàn dēng"
      ],
      "e": 2,
      "x": {
       "y": "Dòng 3 người A nói 你扫地，我打扫卫生间: cậu quét nhà, mình dọn nhà vệ sinh.",
       "n": [
        "Quét nhà là việc A giao cho B.",
        "Thay đèn để đến mai mới làm (dòng 6)."
       ],
       "g": "打扫 = quét dọn. 扫地 = quét nhà."
      }
     },
     {
      "id": "b35-k2-c3",
      "q": "卫生间 怎么 了？|wèishēngjiān zěnme le?|Nhà vệ sinh làm sao?",
      "o": [
       "灯 坏 了|dēng huài le",
       "没有 水|méiyǒu shuǐ",
       "门 坏 了|mén huài le"
      ],
      "e": 4,
      "x": {
       "y": "Dòng 5: 卫生间的灯也坏了: đèn nhà vệ sinh cũng hỏng.",
       "n": [
        "Bài không nói mất nước.",
        "Thứ hỏng là đèn; cửa chỉ được nhắc khi bảo đóng cửa (dòng 6)."
       ],
       "g": "灯 = đèn. 坏 = hỏng. 换 = thay."
      }
     }
    ]
   },
   {
    "id": "b35-k3",
    "t": "Đi ngân hàng",
    "hz": "去银行",
    "lines": [
     "|搬家 的 第二 天， 我 去 银行 办 银行卡。|bānjiā de dì'èr tiān, wǒ qù yínháng bàn yínhángkǎ.|Hôm sau ngày chuyển nhà, tôi đi ngân hàng làm thẻ ngân hàng.",
     "|银行 九 点 开 门， 我 八 点 就 到 了。|yínháng jiǔ diǎn kāi mén, wǒ bā diǎn jiù dào le.|Ngân hàng chín giờ mở cửa, tám giờ tôi đã đến rồi.",
     "|办 银行卡 的 人 很 多， 我 十一 点 才 办 完。|bàn yínhángkǎ de rén hěn duō, wǒ shíyī diǎn cái bàn wán.|Người làm thẻ ngân hàng rất đông, mười một giờ tôi mới làm xong.",
     "|我 还 想 办 一 张 信用卡， 但是 学生 不 能 办。|wǒ hái xiǎng bàn yì zhāng xìnyòngkǎ, dànshì xuésheng bù néng bàn.|Tôi còn muốn làm một thẻ tín dụng, nhưng sinh viên không làm được.",
     "|在 银行 里， 我 看到 了 一 个 初中 同学。|zài yínháng li, wǒ kàndào le yí ge chūzhōng tóngxué.|Ở ngân hàng, tôi gặp một bạn học cấp hai.",
     "|我们 很 多 年 没 见 了， 他 也 住 在 这 个 小区， 我们 都 挺 高兴 的。|wǒmen hěn duō nián méi jiàn le, tā yě zhù zài zhè ge xiǎoqū, wǒmen dōu tǐng gāoxìng de.|Chúng tôi nhiều năm không gặp, cậu ấy cũng sống ở khu này, chúng tôi đều khá vui."
    ],
    "qs": [
     {
      "id": "b35-k3-c1",
      "q": "银行 几 点 开 门？|yínháng jǐ diǎn kāi mén?|Ngân hàng mấy giờ mở cửa?",
      "o": [
       "九 点|jiǔ diǎn",
       "八 点|bā diǎn",
       "十一 点|shíyī diǎn"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2: 银行九点开门.",
       "n": [
        "Tám giờ là lúc người kể đến (dòng 2), sớm hơn giờ mở cửa.",
        "Mười một giờ là lúc làm xong (dòng 3)."
       ],
       "g": "就 chỉ sớm: 八点就到了 (đến sớm). 才 chỉ muộn: 十一点才办完."
      }
     },
     {
      "id": "b35-k3-c2",
      "q": "说话 的 人 为什么 没 办 信用卡？|shuōhuà de rén wèishénme méi bàn xìnyòngkǎ?|Vì sao người kể không làm thẻ tín dụng?",
      "o": [
       "学生 不 能 办|xuésheng bù néng bàn",
       "人 太 多|rén tài duō",
       "银行 不 开 门|yínháng bù kāi mén"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4: 但是学生不能办: sinh viên không làm được.",
       "n": [
        "Đông người làm người kể phải đợi lâu (dòng 3), nhưng không phải lý do không làm thẻ tín dụng.",
        "Ngân hàng có mở cửa lúc chín giờ."
       ],
       "g": "办 = làm (thủ tục). 信用卡 = thẻ tín dụng, 银行卡 = thẻ ngân hàng."
      }
     },
     {
      "id": "b35-k3-c3",
      "q": "说话 的 人 在 银行 看到 了 谁？|shuōhuà de rén zài yínháng kàndào le shéi?|Người kể gặp ai ở ngân hàng?",
      "o": [
       "初中 同学|chūzhōng tóngxué",
       "大学 老师|dàxué lǎoshī",
       "大学 同学|dàxué tóngxué"
      ],
      "e": 4,
      "x": {
       "y": "Dòng 5: 我看到了一个初中同学.",
       "n": [
        "Bài không nói gặp thầy cô.",
        "Đó là bạn học cấp hai (初中), không phải bạn đại học."
       ],
       "g": "初中 = trung học cơ sở (cấp hai). 挺高兴的 = khá vui."
      }
     }
    ]
   }
  ]
 },
 "36": {
  "texts": [
   {
    "id": "b36-k1",
    "t": "Kỳ nghỉ đi đâu?",
    "hz": "假期去哪儿",
    "lines": [
     "A|假期 快 到 了， 你 想 去 哪儿 玩儿？|jiàqī kuài dào le, nǐ xiǎng qù nǎr wánr?|Sắp đến kỳ nghỉ rồi, cậu muốn đi đâu chơi?",
     "B|我 想 去 看 海。 你 呢？|wǒ xiǎng qù kàn hǎi. nǐ ne?|Mình muốn đi ngắm biển. Còn cậu?",
     "A|我 想 去 草原， 我 一直 想 骑 马。|wǒ xiǎng qù cǎoyuán, wǒ yìzhí xiǎng qí mǎ.|Mình muốn đi thảo nguyên, mình luôn muốn cưỡi ngựa.",
     "B|这 个 主意 特别 好！ 草原 上 有 很 多 牛 和 羊 吧？|zhè ge zhǔyi tèbié hǎo! cǎoyuán shang yǒu hěn duō niú hé yáng ba?|Ý này hay đặc biệt! Trên thảo nguyên có nhiều bò và cừu nhỉ?",
     "A|对。 晚上 还 能 看 月亮， 草原 的 月亮 特别 大。|duì. wǎnshang hái néng kàn yuèliang, cǎoyuán de yuèliang tèbié dà.|Đúng. Buổi tối còn ngắm được trăng, trăng trên thảo nguyên to lắm.",
     "B|那 我 跟 你 一起 去 吧。 除了 我 以外， 小文 也 一定 想 去。|nà wǒ gēn nǐ yìqǐ qù ba. chúle wǒ yǐwài, Xiǎo Wén yě yídìng xiǎng qù.|Thế mình đi cùng cậu nhé. Ngoài mình ra, Tiểu Văn chắc chắn cũng muốn đi.",
     "A|好！ 你 带 相机 吧。|hǎo! nǐ dài xiàngjī ba.|Được! Cậu mang máy ảnh nhé."
    ],
    "qs": [
     {
      "id": "b36-k1-c1",
      "q": "||Lúc đầu người B muốn đi đâu?",
      "o": [
       "去 看 海|qù kàn hǎi",
       "去 草原|qù cǎoyuán",
       "去 骑 马|qù qí mǎ"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2 người B nói 我想去看海.",
       "n": [
        "Thảo nguyên là nơi người A muốn đi (dòng 3); sau đó B mới đồng ý đi cùng.",
        "Cưỡi ngựa là mong muốn của người A (dòng 3)."
       ],
       "g": "海 = biển. 假期 = kỳ nghỉ."
      }
     },
     {
      "id": "b36-k1-c2",
      "q": "||Vì sao người A muốn đi thảo nguyên?",
      "o": [
       "一直 想 骑 马|yìzhí xiǎng qí mǎ",
       "想 看 海|xiǎng kàn hǎi",
       "想 看 牛 和 羊|xiǎng kàn niú hé yáng"
      ],
      "e": 2,
      "x": {
       "y": "Dòng 3: 我一直想骑马: mình luôn muốn cưỡi ngựa.",
       "n": [
        "Ngắm biển là ý muốn của B.",
        "Bò và cừu do B nhắc tới (dòng 4), không phải lý do A muốn đi."
       ],
       "g": "一直 = luôn, suốt. 骑马 = cưỡi ngựa."
      }
     },
     {
      "id": "b36-k1-c3",
      "q": "||Ngoài người B ra, còn ai chắc chắn cũng muốn đi?",
      "o": [
       "小文|Xiǎo Wén",
       "大明|Dàmíng",
       "王 老师|Wáng lǎoshī"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6: 除了我以外，小文也一定想去.",
       "n": [
        "Bài không nhắc Đại Minh trong câu này.",
        "Bài không nhắc cô Vương."
       ],
       "g": "除了…以外，…也… = ngoài… ra, … cũng… 一定 = chắc chắn."
      }
     }
    ]
   },
   {
    "id": "b36-k2",
    "t": "Máy bay trễ giờ",
    "hz": "飞机晚点了",
    "lines": [
     "A|我们 的 飞机 几 点 起飞？|wǒmen de fēijī jǐ diǎn qǐfēi?|Máy bay của chúng mình mấy giờ cất cánh?",
     "B|八 点 一 刻， 但是 晚点 了。|bā diǎn yí kè, dànshì wǎndiǎn le.|Tám giờ mười lăm, nhưng trễ giờ rồi.",
     "A|要 等 多 久？|yào děng duō jiǔ?|Phải đợi bao lâu?",
     "B|一 个 小时。 别 着急， 宾馆 的 司机 会 在 机场 等 我们。|yí ge xiǎoshí. bié zháojí, bīnguǎn de sījī huì zài jīchǎng děng wǒmen.|Một tiếng. Đừng sốt ruột, tài xế của khách sạn sẽ đợi chúng mình ở sân bay.",
     "A|我 没 带 牙刷， 宾馆 里 有 吗？|wǒ méi dài yáshuā, bīnguǎn li yǒu ma?|Mình không mang bàn chải đánh răng, trong khách sạn có không?",
     "B|应该 有。|yīnggāi yǒu.|Chắc là có."
    ],
    "qs": [
     {
      "id": "b36-k2-c1",
      "q": "飞机 应该 几 点 起飞？|fēijī yīnggāi jǐ diǎn qǐfēi?|Máy bay đáng lẽ mấy giờ cất cánh?",
      "o": [
       "八 点 一 刻|bā diǎn yí kè",
       "八 点|bā diǎn",
       "九 点 一 刻|jiǔ diǎn yí kè"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2: 八点一刻，但是晚点了.",
       "n": [
        "一刻 = mười lăm phút, nên không phải đúng tám giờ.",
        "Chín giờ mười lăm là giờ sau khi trễ một tiếng, không phải giờ dự kiến."
       ],
       "g": "刻 = khắc (15 phút). 晚点 = trễ giờ. 起飞 = cất cánh."
      }
     },
     {
      "id": "b36-k2-c2",
      "q": "飞机 晚点 了 多 久？|fēijī wǎndiǎn le duō jiǔ?|Máy bay trễ bao lâu?",
      "o": [
       "一 个 小时|yí ge xiǎoshí",
       "一 刻|yí kè",
       "半 个 小时|bàn ge xiǎoshí"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 3–4: 要等多久？ — 一个小时.",
       "n": [
        "一刻 (mười lăm phút) là phần giờ cất cánh 八点一刻, không phải thời gian trễ.",
        "Bài nói một tiếng, không phải nửa tiếng."
       ],
       "g": "多久 = bao lâu. 别着急 = đừng sốt ruột."
      }
     },
     {
      "id": "b36-k2-c3",
      "q": "谁 会 在 机场 等 他们？|shéi huì zài jīchǎng děng tāmen?|Ai sẽ đợi họ ở sân bay?",
      "o": [
       "宾馆 的 司机|bīnguǎn de sījī",
       "宾馆 的 服务员|bīnguǎn de fúwùyuán",
       "他们 的 朋友|tāmen de péngyou"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4: 宾馆的司机会在机场等我们.",
       "n": [
        "Nhân viên phục vụ đón họ ở khách sạn (bài khóa 3), không phải ở sân bay.",
        "Bài không nói bạn bè ra đón."
       ],
       "g": "司机 = tài xế. 宾馆 = khách sạn. 会 = sẽ."
      }
     }
    ]
   },
   {
    "id": "b36-k3",
    "t": "Thảo nguyên",
    "hz": "在草原",
    "lines": [
     "|我们 到 宾馆 的 时候 已经 很 晚 了。|wǒmen dào bīnguǎn de shíhou yǐjīng hěn wǎn le.|Lúc chúng tôi đến khách sạn thì đã rất muộn.",
     "|服务员 很 热情 地 欢迎 我们。|fúwùyuán hěn rèqíng de huānyíng wǒmen.|Nhân viên phục vụ nhiệt tình chào đón chúng tôi.",
     "|房间 又 大 又 干净， 跟 照片 上 的 一样。|fángjiān yòu dà yòu gānjìng, gēn zhàopiàn shang de yíyàng.|Phòng vừa rộng vừa sạch, giống như trong ảnh.",
     "|除了 牙刷 以外， 别的 东西 都 有。|chúle yáshuā yǐwài, biéde dōngxi dōu yǒu.|Trừ bàn chải đánh răng ra, các thứ khác đều có.",
     "|第二 天 上午 我们 骑 马， 下午 去 看 牛 和 羊。|dì'èr tiān shàngwǔ wǒmen qí mǎ, xiàwǔ qù kàn niú hé yáng.|Sáng hôm sau chúng tôi cưỡi ngựa, buổi chiều đi xem bò và cừu.",
     "|这 次 假期 我们 都 很 满意， 一点儿 也 不 累。|zhè cì jiàqī wǒmen dōu hěn mǎnyì, yìdiǎnr yě bú lèi.|Kỳ nghỉ lần này chúng tôi đều rất hài lòng, không mệt chút nào."
    ],
    "qs": [
     {
      "id": "b36-k3-c1",
      "q": "他们 到 宾馆 的 时候 怎么样 了？|tāmen dào bīnguǎn de shíhou zěnmeyàng le?|Lúc họ đến khách sạn thì thế nào?",
      "o": [
       "已经 很 晚 了|yǐjīng hěn wǎn le",
       "还 很 早|hái hěn zǎo",
       "是 中午|shì zhōngwǔ"
      ],
      "e": 0,
      "x": {
       "y": "Dòng 1: 我们到宾馆的时候已经很晚了.",
       "n": [
        "Máy bay trễ một tiếng nên họ đến muộn, không sớm.",
        "Bài không nói họ đến buổi trưa."
       ],
       "g": "已经…了 = đã … rồi. ……的时候 = khi …."
      }
     },
     {
      "id": "b36-k3-c2",
      "q": "房间 怎么样？|fángjiān zěnmeyàng?|Phòng thế nào?",
      "o": [
       "又 大 又 干净|yòu dà yòu gānjìng",
       "又 小 又 干净|yòu xiǎo yòu gānjìng",
       "跟 照片 上 的 不 一样|gēn zhàopiàn shang de bù yíyàng"
      ],
      "e": 2,
      "x": {
       "y": "Dòng 3: 房间又大又干净，跟照片上的一样.",
       "n": [
        "Bài nói phòng rộng, không nhỏ.",
        "Dòng 3 nói phòng giống trong ảnh."
       ],
       "g": "跟…一样 = giống như…. 又…又… = vừa… vừa…."
      }
     },
     {
      "id": "b36-k3-c3",
      "q": "宾馆 里 没有 什么？|bīnguǎn li méiyǒu shénme?|Khách sạn không có gì?",
      "o": [
       "牙刷|yáshuā",
       "杯子|bēizi",
       "电视|diànshì"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4: 除了牙刷以外，别的东西都有: ngoài bàn chải ra, những thứ khác đều có.",
       "n": [
        "Cốc nằm trong 别的东西都有.",
        "Ti vi nằm trong 别的东西都有."
       ],
       "g": "除了…以外，都… = ngoài… ra, đều… (trừ cái đó ra). 牙刷 = bàn chải đánh răng."
      }
     }
    ]
   }
  ]
 },
 "37": {
  "texts": [
   {
    "id": "b37-k1",
    "t": "Cậu thích chụp ảnh à?",
    "hz": "你对拍照感兴趣吗",
    "lines": [
     "A|你 对 什么 感兴趣？|nǐ duì shénme gǎn xìngqù?|Cậu có hứng thú với cái gì?",
     "B|我 对 照相 特别 感兴趣。 你 看， 这些 照片 都 是 我 照 的。|wǒ duì zhàoxiàng tèbié gǎn xìngqù. nǐ kàn, zhèxiē zhàopiàn dōu shì wǒ zhào de.|Mình đặc biệt thích chụp ảnh. Cậu xem, những tấm ảnh này đều do mình chụp.",
     "A|每 张 都 很 好看！ 你 拍照 的 水平 真 高。|měi zhāng dōu hěn hǎokàn! nǐ pāizhào de shuǐpíng zhēn gāo.|Tấm nào cũng đẹp! Trình độ chụp ảnh của cậu cao thật.",
     "B|哈哈， 谢谢。 我 还 喜欢 音乐， 你 呢？|hāhā, xièxie. wǒ hái xǐhuan yīnyuè, nǐ ne?|Ha ha, cảm ơn. Mình còn thích âm nhạc, còn cậu?",
     "A|我 的 兴趣 是 锻炼 身体， 我 总是 早上 去 爬 山。|wǒ de xìngqù shì duànliàn shēntǐ, wǒ zǒngshì zǎoshang qù pá shān.|Sở thích của mình là rèn luyện sức khỏe, sáng nào mình cũng đi leo núi.",
     "B|下 次 爬 山 的 时候， 我 跟 你 一起 去 照相， 可以 吗？|xià cì pá shān de shíhou, wǒ gēn nǐ yìqǐ qù zhàoxiàng, kěyǐ ma?|Lần sau đi leo núi, mình đi cùng cậu để chụp ảnh được không?",
     "A|好 啊！|hǎo a!|Được thôi!"
    ],
    "qs": [
     {
      "id": "b37-k1-c1",
      "q": "||Người B đặc biệt có hứng thú với gì?",
      "o": [
       "照相|zhàoxiàng",
       "爬 山|pá shān",
       "锻炼 身体|duànliàn shēntǐ"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2: 我对照相特别感兴趣.",
       "n": [
        "Leo núi là việc A hay làm (dòng 5).",
        "Rèn luyện thân thể là sở thích của A (dòng 5)."
       ],
       "g": "对…感兴趣 = có hứng thú với…. 照相 = chụp ảnh."
      }
     },
     {
      "id": "b37-k1-c2",
      "q": "||Người A thấy ảnh của người B thế nào?",
      "o": [
       "每 张 都 很 好看|měi zhāng dōu hěn hǎokàn",
       "有的 好看， 有的 难看|yǒude hǎokàn, yǒude nánkàn",
       "不 太 好看|bú tài hǎokàn"
      ],
      "e": 2,
      "x": {
       "y": "Dòng 3: 每张都很好看！你拍照的水平真高.",
       "n": [
        "有的好看，有的难看 là người kể nói về ảnh của mình ở bài khóa 3.",
        "A khen ảnh rất đẹp."
       ],
       "g": "每…都… = mỗi… đều…. 水平 = trình độ."
      }
     },
     {
      "id": "b37-k1-c3",
      "q": "||Buổi sáng người A thường làm gì?",
      "o": [
       "去 爬 山|qù pá shān",
       "去 照相|qù zhàoxiàng",
       "听 音乐|tīng yīnyuè"
      ],
      "e": 4,
      "x": {
       "y": "Dòng 5: 我总是早上去爬山.",
       "n": [
        "Chụp ảnh là sở thích của B.",
        "Âm nhạc là sở thích khác của B (dòng 4)."
       ],
       "g": "总是 = luôn luôn. 兴趣 = sở thích. 爬山 = leo núi."
      }
     }
    ]
   },
   {
    "id": "b37-k2",
    "t": "Nhận được một bức thư",
    "hz": "收到一封信",
    "lines": [
     "A|你 怎么 了？ 为什么 哭？|nǐ zěnme le? wèishénme kū?|Cậu sao thế? Sao lại khóc?",
     "B|我 收到 了 妈妈 的 一 封 信。|wǒ shōudào le māma de yì fēng xìn.|Mình nhận được một bức thư của mẹ.",
     "A|信 里 说 什么？|xìn li shuō shénme?|Trong thư nói gì?",
     "B|妈妈 说 她 很 想 我。 我 也 很 想 家， 很 难过。|māma shuō tā hěn xiǎng wǒ. wǒ yě hěn xiǎng jiā, hěn nánguò.|Mẹ nói mẹ rất nhớ mình. Mình cũng rất nhớ nhà, buồn lắm.",
     "A|别 难过 了。 你 可以 给 妈妈 写 邮件， 也 可以 打 电话。|bié nánguò le. nǐ kěyǐ gěi māma xiě yóujiàn, yě kěyǐ dǎ diànhuà.|Đừng buồn nữa. Cậu có thể viết thư điện tử cho mẹ, cũng có thể gọi điện.",
     "B|妈妈 比较 喜欢 写 信。|māma bǐjiào xǐhuan xiě xìn.|Mẹ thích viết thư hơn.",
     "A|那 你 也 给 她 写 一 封 信 吧！|nà nǐ yě gěi tā xiě yì fēng xìn ba!|Thế cậu cũng viết cho mẹ một bức thư đi!"
    ],
    "qs": [
     {
      "id": "b37-k2-c1",
      "q": "||Vì sao người B khóc?",
      "o": [
       "很 想 家|hěn xiǎng jiā",
       "考试 没 考 好|kǎoshì méi kǎo hǎo",
       "信 丢 了|xìn diū le"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4: 我也很想家，很难过: rất nhớ nhà, rất buồn.",
       "n": [
        "Bài không nói về thi cử.",
        "B nhận được thư (dòng 2), không làm mất thư."
       ],
       "g": "难过 = buồn. 想家 = nhớ nhà. 封 = lá (lượng từ của thư)."
      }
     },
     {
      "id": "b37-k2-c2",
      "q": "||Người B nhận được gì?",
      "o": [
       "妈妈 的 一 封 信|māma de yì fēng xìn",
       "妈妈 的 邮件|māma de yóujiàn",
       "妈妈 的 电话|māma de diànhuà"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2: 我收到了妈妈的一封信.",
       "n": [
        "Thư điện tử chỉ là gợi ý của A (dòng 5).",
        "Gọi điện cũng là gợi ý của A, không phải thứ B nhận được."
       ],
       "g": "收到 = nhận được. 一封信 = một lá thư."
      }
     },
     {
      "id": "b37-k2-c3",
      "q": "妈妈 比较 喜欢 什么？|māma bǐjiào xǐhuan shénme?|Mẹ thích gì hơn?",
      "o": [
       "写 信|xiě xìn",
       "写 邮件|xiě yóujiàn",
       "打 电话|dǎ diànhuà"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6: 妈妈比较喜欢写信.",
       "n": [
        "Thư điện tử là gợi ý của A, mẹ không thích bằng viết thư.",
        "Gọi điện là gợi ý của A, mẹ thích viết thư hơn."
       ],
       "g": "比较 = tương đối, hơn. 邮件 = thư điện tử."
      }
     }
    ]
   },
   {
    "id": "b37-k3",
    "t": "Thi xong rồi",
    "hz": "考试结束了",
    "lines": [
     "|今天 的 考试 终于 结束 了。|jīntiān de kǎoshì zhōngyú jiéshù le.|Kỳ thi hôm nay cuối cùng cũng kết thúc.",
     "|考 完 了 我 就 去 外面 拍照。|kǎo wán le wǒ jiù qù wàimiàn pāizhào.|Thi xong là tôi ra ngoài chụp ảnh ngay.",
     "|今天 冷 得 很， 我 穿 了 大衣 和 新 鞋。|jīntiān lěng de hěn, wǒ chuān le dàyī hé xīn xié.|Hôm nay lạnh lắm, tôi mặc áo khoác dài và đi giày mới.",
     "|太阳 出来 了， 树 下 坐 着 很 多 人。|tàiyáng chūlai le, shù xià zuò zhe hěn duō rén.|Mặt trời lên rồi, dưới gốc cây có nhiều người ngồi.",
     "|我 照 了 很 多 照片， 有的 好看， 有的 难看。|wǒ zhào le hěn duō zhàopiàn, yǒude hǎokàn, yǒude nánkàn.|Tôi chụp rất nhiều ảnh, có tấm đẹp, có tấm xấu.",
     "|回到 家， 手机 没 电 了， 我 什么 都 没 干。|huídào jiā, shǒujī méi diàn le, wǒ shénme dōu méi gàn.|Về nhà, điện thoại hết pin, tôi chẳng làm gì cả."
    ],
    "qs": [
     {
      "id": "b37-k3-c1",
      "q": "今天 天气 怎么样？|jīntiān tiānqì zěnmeyàng?|Hôm nay thời tiết thế nào?",
      "o": [
       "很 冷|hěn lěng",
       "很 热|hěn rè",
       "下 雨 了|xià yǔ le"
      ],
      "e": 2,
      "x": {
       "y": "Dòng 3: 今天冷得很: hôm nay lạnh lắm.",
       "n": [
        "Người kể mặc áo khoác vì trời lạnh, không nóng.",
        "Bài nói mặt trời ló ra (dòng 4), không mưa."
       ],
       "g": "Tính từ + 得很 = … lắm: 冷得很. 大衣 = áo khoác dài."
      }
     },
     {
      "id": "b37-k3-c2",
      "q": "考 完 了 说话 的 人 去 做 什么 了？|kǎo wán le shuōhuà de rén qù zuò shénme le?|Thi xong, người kể đi làm gì?",
      "o": [
       "去 外面 拍照|qù wàimiàn pāizhào",
       "回家 睡觉|huíjiā shuìjiào",
       "去 爬 山|qù pá shān"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2: 考完了我就去外面拍照.",
       "n": [
        "Người kể về nhà sau khi chụp ảnh (dòng 6), không về ngủ ngay.",
        "Bài không nói đi leo núi."
       ],
       "g": "动词 + 完 = làm xong: 考完了. 就 = liền, ngay."
      }
     },
     {
      "id": "b37-k3-c3",
      "q": "回到 家， 说话 的 人 为什么 什么 都 没 干？|huídào jiā, shuōhuà de rén wèishénme shénme dōu méi gàn?|Về đến nhà, vì sao người kể không làm gì cả?",
      "o": [
       "手机 没 电 了|shǒujī méi diàn le",
       "太 累 了|tài lèi le",
       "下 雨 了|xià yǔ le"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6: 回到家，手机没电了，我什么都没干.",
       "n": [
        "Bài không nói người kể mệt.",
        "Bài không nói trời mưa."
       ],
       "g": "什么都没… = không … gì cả. 干 = làm. 没电 = hết pin."
      }
     }
    ]
   }
  ]
 },
 "38": {
  "texts": [
   {
    "id": "b38-k1",
    "t": "Đi bằng tàu cao tốc",
    "hz": "坐高铁去",
    "lines": [
     "A|放假 了， 你 打算 去 哪儿？|fàngjià le, nǐ dǎsuan qù nǎr?|Được nghỉ rồi, cậu định đi đâu?",
     "B|我 打算 跟 大明 去 看 一 个 朋友。|wǒ dǎsuan gēn Dàmíng qù kàn yí ge péngyou.|Mình định cùng Đại Minh đi thăm một người bạn.",
     "A|你 坐 飞机 还是 坐 高铁？|nǐ zuò fēijī háishi zuò gāotiě?|Cậu đi máy bay hay đi tàu cao tốc?",
     "B|坐 高铁。 高铁 越 来 越 快， 又 安静 又 安全。|zuò gāotiě. gāotiě yuè lái yuè kuài, yòu ānjìng yòu ānquán.|Đi tàu cao tốc. Tàu cao tốc ngày càng nhanh, vừa yên tĩnh vừa an toàn.",
     "A|如果 你 坐 高铁， 就 要 去 北京南站 吧？|rúguǒ nǐ zuò gāotiě, jiù yào qù Běijīng Nánzhàn ba?|Nếu cậu đi tàu cao tốc thì phải đến ga Nam Bắc Kinh nhỉ?",
     "B|对。 明天 早上 七 点 的 车， 我 必须 六 点 出门。|duì. míngtiān zǎoshang qī diǎn de chē, wǒ bìxū liù diǎn chūmén.|Ừ. Tàu bảy giờ sáng mai, mình phải ra khỏi nhà lúc sáu giờ.",
     "A|别 迟到！ 但是 你 也 不必 太 早 去， 检票 很 快。|bié chídào! dànshì nǐ yě búbì tài zǎo qù, jiǎnpiào hěn kuài.|Đừng đến muộn! Nhưng cậu cũng không cần đi sớm quá, soát vé nhanh lắm."
    ],
    "qs": [
     {
      "id": "b38-k1-c1",
      "q": "||Người B định đi bằng gì?",
      "o": [
       "坐 高铁|zuò gāotiě",
       "坐 飞机|zuò fēijī",
       "坐 汽车|zuò qìchē"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4: 坐高铁。高铁越来越快.",
       "n": [
        "Máy bay chỉ là một lựa chọn A hỏi (dòng 3), B không chọn.",
        "Bài không nhắc ô tô trong hội thoại này."
       ],
       "g": "还是 = hay là (trong câu hỏi lựa chọn). 越来越 = càng ngày càng."
      }
     },
     {
      "id": "b38-k1-c2",
      "q": "坐 高铁 要 去 哪儿？|zuò gāotiě yào qù nǎr?|Đi tàu cao tốc phải đến đâu?",
      "o": [
       "北京南站|Běijīng Nánzhàn",
       "机场|jīchǎng",
       "学校|xuéxiào"
      ],
      "e": 4,
      "x": {
       "y": "Dòng 5: 如果你坐高铁，就要去北京南站吧？ và dòng 6 B trả lời 对.",
       "n": [
        "Sân bay là nơi đi máy bay.",
        "Bài không nhắc trường học."
       ],
       "g": "如果…就… = nếu… thì…."
      }
     },
     {
      "id": "b38-k1-c3",
      "q": "||Người B phải ra khỏi nhà lúc mấy giờ?",
      "o": [
       "六 点|liù diǎn",
       "七 点|qī diǎn",
       "八 点|bā diǎn"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6: 明天早上七点的车，我必须六点出门.",
       "n": [
        "Bảy giờ là giờ tàu chạy, không phải giờ ra khỏi nhà.",
        "Bài không nhắc tám giờ."
       ],
       "g": "必须 = bắt buộc phải. 不必 = không cần (dòng 7: 不必太早去)."
      }
     }
    ]
   },
   {
    "id": "b38-k2",
    "t": "Ở ga Nam Bắc Kinh",
    "hz": "在北京南站",
    "lines": [
     "A|我们 到 北京南站 了。 该 检票 了， 咱们 走 吧。|wǒmen dào Běijīng Nánzhàn le. gāi jiǎnpiào le, zánmen zǒu ba.|Chúng mình đến ga Nam Bắc Kinh rồi. Đến lúc soát vé rồi, chúng mình đi thôi.",
     "B|等 一下儿， 我 的 充电宝 好像 不见 了。|děng yíxiàr, wǒ de chōngdiànbǎo hǎoxiàng bú jiàn le.|Đợi một chút, sạc dự phòng của mình hình như không thấy đâu.",
     "A|你 检查 一下儿 包 里。|nǐ jiǎnchá yíxiàr bāo li.|Cậu kiểm tra trong túi xem.",
     "B|找到 了！ 我 太 急 了。|zhǎodào le! wǒ tài jí le.|Tìm thấy rồi! Mình vội quá.",
     "A|小心， 这儿 人 多。 咱们 坐 电梯 吧。|xiǎoxīn, zhèr rén duō. zánmen zuò diàntī ba.|Cẩn thận, ở đây đông người. Chúng mình đi thang máy đi.",
     "B|行。 坐 高铁 刷 手机 就 行 吗？|xíng. zuò gāotiě shuā shǒujī jiù xíng ma?|Được. Đi tàu cao tốc quẹt điện thoại là được à?",
     "A|不行， 你 必须 带 护照。|bù xíng, nǐ bìxū dài hùzhào.|Không được, cậu phải mang hộ chiếu."
    ],
    "qs": [
     {
      "id": "b38-k2-c1",
      "q": "||Món đồ nào của người B hình như không thấy đâu?",
      "o": [
       "充电宝|chōngdiànbǎo",
       "护照|hùzhào",
       "手机|shǒujī"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2: 我的充电宝好像不见了.",
       "n": [
        "Hộ chiếu là thứ phải mang theo (dòng 7), không bị mất.",
        "Điện thoại chỉ được nhắc để quét vé (dòng 6)."
       ],
       "g": "充电宝 = sạc dự phòng. 好像 = hình như."
      }
     },
     {
      "id": "b38-k2-c2",
      "q": "充电宝 在 哪儿？|chōngdiànbǎo zài nǎr?|Sạc dự phòng ở đâu?",
      "o": [
       "找到 了， 在 包 里|zhǎodào le, zài bāo li",
       "丢 了|diū le",
       "在 家 里|zài jiā li"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 3–4: A bảo kiểm tra trong túi, B nói 找到了！.",
       "n": [
        "B đã tìm thấy, nên không mất.",
        "B tìm thấy ngay ở ga, không phải để quên ở nhà."
       ],
       "g": "检查 = kiểm tra. 找到 = tìm thấy. 急 = vội, sốt ruột."
      }
     },
     {
      "id": "b38-k2-c3",
      "q": "坐 高铁 必须 带 什么？|zuò gāotiě bìxū dài shénme?|Đi tàu cao tốc bắt buộc phải mang gì?",
      "o": [
       "护照|hùzhào",
       "充电宝|chōngdiànbǎo",
       "手机 就 行|shǒujī jiù xíng"
      ],
      "e": 6,
      "x": {
       "y": "Dòng 7: 不行，你必须带护照.",
       "n": [
        "Sạc dự phòng là đồ B tìm, không bắt buộc.",
        "A trả lời 不行: chỉ quét điện thoại thì không được."
       ],
       "g": "…就行 = … là được. 不行 = không được."
      }
     }
    ]
   },
   {
    "id": "b38-k3",
    "t": "Trên tàu cao tốc",
    "hz": "在高铁上",
    "lines": [
     "|以前 我 去 别的 地方， 总是 坐 汽车。|yǐqián wǒ qù biéde dìfang, zǒngshì zuò qìchē.|Trước đây tôi đi nơi khác, lúc nào cũng đi ô tô.",
     "|坐 汽车 要 过 很 多 路口 和 红绿灯， 很 慢。|zuò qìchē yào guò hěn duō lùkǒu hé hónglǜdēng, hěn màn.|Đi ô tô phải qua nhiều ngã tư và đèn giao thông, rất chậm.",
     "|后来 我 选择 坐 高铁， 又 快 又 安全。|hòulái wǒ xuǎnzé zuò gāotiě, yòu kuài yòu ānquán.|Về sau tôi chọn đi tàu cao tốc, vừa nhanh vừa an toàn.",
     "|高铁 上 很 安静， 大家 都 用 耳机 听 音乐。|gāotiě shang hěn ānjìng, dàjiā dōu yòng ěrjī tīng yīnyuè.|Trên tàu cao tốc rất yên tĩnh, mọi người đều dùng tai nghe nghe nhạc.",
     "|车 上 的 椅子 像 沙发 一样 舒服。|chē shang de yǐzi xiàng shāfā yíyàng shūfu.|Ghế trên tàu êm như ghế sô-pha.",
     "|我 和 大明 没 坐 在 一起， 我们 分开 坐。|wǒ hé Dàmíng méi zuò zài yìqǐ, wǒmen fēnkāi zuò.|Tôi và Đại Minh không ngồi cùng nhau, chúng tôi ngồi riêng.",
     "|常用 的 东西 我 都 放 在 包 里， 下 车 的 时候 很 方便。|chángyòng de dōngxi wǒ dōu fàng zài bāo li, xià chē de shíhou hěn fāngbiàn.|Đồ thường dùng tôi đều để trong túi, lúc xuống tàu rất tiện.",
     "|下 了 车， 路边 有 很 多 出租车。|xià le chē, lùbiān yǒu hěn duō chūzūchē.|Xuống tàu, ven đường có rất nhiều taxi."
    ],
    "qs": [
     {
      "id": "b38-k3-c1",
      "q": "以前 说话 的 人 总是 坐 什么？|yǐqián shuōhuà de rén zǒngshì zuò shénme?|Trước đây người kể luôn đi bằng gì?",
      "o": [
       "汽车|qìchē",
       "高铁|gāotiě",
       "出租车|chūzūchē"
      ],
      "e": 0,
      "x": {
       "y": "Dòng 1: 以前我去别的地方，总是坐汽车.",
       "n": [
        "Tàu cao tốc là lựa chọn về sau (dòng 3).",
        "Taxi chỉ nhắc ở cuối bài, chỗ xuống tàu (dòng 8)."
       ],
       "g": "以前 = trước đây. 后来 = về sau."
      }
     },
     {
      "id": "b38-k3-c2",
      "q": "为什么 坐 汽车 很 慢？|wèishénme zuò qìchē hěn màn?|Vì sao đi ô tô chậm?",
      "o": [
       "要 过 很 多 路口 和 红绿灯|yào guò hěn duō lùkǒu hé hónglǜdēng",
       "人 太 多|rén tài duō",
       "汽车 太 少|qìchē tài shǎo"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2: 坐汽车要过很多路口和红绿灯，很慢.",
       "n": [
        "Bài không nói đông người.",
        "Bài không nói ít xe."
       ],
       "g": "路口 = ngã rẽ, giao lộ. 红绿灯 = đèn giao thông."
      }
     },
     {
      "id": "b38-k3-c3",
      "q": "高铁 上 的 椅子 怎么样？|gāotiě shang de yǐzi zěnmeyàng?|Ghế trên tàu cao tốc thế nào?",
      "o": [
       "像 沙发 一样 舒服|xiàng shāfā yíyàng shūfu",
       "很 小|hěn xiǎo",
       "不 舒服|bù shūfu"
      ],
      "e": 4,
      "x": {
       "y": "Dòng 5: 车上的椅子像沙发一样舒服.",
       "n": [
        "Bài không nói ghế nhỏ.",
        "Bài nói ghế thoải mái như sofa."
       ],
       "g": "像…一样 = giống như…. 沙发 = ghế sofa."
      }
     }
    ]
   }
  ]
 },
 "39": {
  "texts": [
   {
    "id": "b39-k1",
    "t": "Mua váy",
    "hz": "买裙子",
    "lines": [
     "A|这 条 黄色 的 裙子 怎么样？|zhè tiáo huángsè de qúnzi zěnmeyàng?|Cái váy màu vàng này thế nào?",
     "B|颜色 好看 极 了！ 你 试 一下儿。|yánsè hǎokàn jí le! nǐ shì yíxiàr.|Màu đẹp cực kỳ! Cậu thử đi.",
     "A|大小 很 合适， 不 大 不 小。 多少 钱？|dàxiǎo hěn héshì, bú dà bù xiǎo. duōshao qián?|Cỡ rất vừa, không to không nhỏ. Bao nhiêu tiền?",
     "B|一百 二十 块。 这 条 短裤 也 不错， 一共 一百 八十 块。|yìbǎi èrshí kuài. zhè tiáo duǎnkù yě búcuò, yígòng yìbǎi bāshí kuài.|Một trăm hai mươi tệ. Cái quần short này cũng được, tổng cộng một trăm tám mươi tệ.",
     "A|那 家 店 的 裙子 更 便宜。|nà jiā diàn de qúnzi gèng piányi.|Váy ở cửa hàng kia còn rẻ hơn.",
     "B|那 家 店 的 衣服 不 怎么样， 也 不 比 这儿 便宜 多少。|nà jiā diàn de yīfu bù zěnmeyàng, yě bù bǐ zhèr piányi duōshao.|Quần áo cửa hàng kia chẳng ra sao, cũng không rẻ hơn ở đây bao nhiêu.",
     "A|好， 我 决定 买 这 条。 下 个 月 我 姐姐 结婚， 我 要 穿 它。|hǎo, wǒ juédìng mǎi zhè tiáo. xià ge yuè wǒ jiějie jiéhūn, wǒ yào chuān tā.|Được, mình quyết định mua cái này. Tháng sau chị mình cưới, mình sẽ mặc nó."
    ],
    "qs": [
     {
      "id": "b39-k1-c1",
      "q": "那 条 黄色 的 裙子 大小 怎么样？|nà tiáo huángsè de qúnzi dàxiǎo zěnmeyàng?|Cái váy màu vàng đó cỡ thế nào?",
      "o": [
       "不 大 不 小， 很 合适|bú dà bù xiǎo, hěn héshì",
       "有点儿 大|yǒudiǎnr dà",
       "有点儿 小|yǒudiǎnr xiǎo"
      ],
      "e": 2,
      "x": {
       "y": "Dòng 3: 大小很合适，不大不小.",
       "n": [
        "Dòng 3 nói không to.",
        "Dòng 3 nói không nhỏ."
       ],
       "g": "合适 = vừa, phù hợp. 不A不B = không A cũng không B (vừa phải): 不大不小."
      }
     },
     {
      "id": "b39-k1-c2",
      "q": "裙子 和 短裤 一共 多少 钱？|qúnzi hé duǎnkù yígòng duōshao qián?|Váy và quần short tổng cộng bao nhiêu tiền?",
      "o": [
       "一百 八十 块|yìbǎi bāshí kuài",
       "一百 二十 块|yìbǎi èrshí kuài",
       "六十 块|liùshí kuài"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4: 一共一百八十块: tổng cộng 180 tệ.",
       "n": [
        "120 tệ là giá riêng cái váy.",
        "60 tệ là giá cái quần short (180 − 120), không phải tổng."
       ],
       "g": "一共 = tổng cộng. 条 = lượng từ cho váy, quần."
      }
     },
     {
      "id": "b39-k1-c3",
      "q": "为什么 要 买 这 条 裙子？|wèishénme yào mǎi zhè tiáo qúnzi?|Vì sao phải mua cái váy này?",
      "o": [
       "下 个 月 姐姐 结婚 要 穿|xià ge yuè jiějie jiéhūn yào chuān",
       "那 家 店 没有 裙子|nà jiā diàn méiyǒu qúnzi",
       "这 条 裙子 最 便宜|zhè tiáo qúnzi zuì piányi"
      ],
      "e": 6,
      "x": {
       "y": "Dòng 7: 下个月我姐姐结婚，我要穿它.",
       "n": [
        "Cửa hàng kia có váy, còn rẻ hơn (dòng 5).",
        "Dòng 5 nói váy ở cửa hàng kia rẻ hơn, nên cái này không phải rẻ nhất."
       ],
       "g": "决定 = quyết định. 结婚 = kết hôn. 不比…多少 = không hơn… bao nhiêu (dòng 6)."
      }
     }
    ]
   },
   {
    "id": "b39-k2",
    "t": "Mua hoa quả",
    "hz": "买水果",
    "lines": [
     "A|你 好， 西瓜 怎么 卖？|nǐ hǎo, xīguā zěnme mài?|Chào anh, dưa hấu bán thế nào?",
     "B|三 块 五 一 斤。 这 是 今天 早上 来 的， 不但 新鲜， 而且 很 甜。|sān kuài wǔ yì jīn. zhè shì jīntiān zǎoshang lái de, búdàn xīnxiān, érqiě hěn tián.|Ba tệ rưỡi một cân. Dưa này sáng nay mới về, không những tươi mà còn rất ngọt.",
     "A|我 要 一 个 小 的。 香蕉 呢？|wǒ yào yí ge xiǎo de. xiāngjiāo ne?|Tôi lấy một quả nhỏ. Còn chuối?",
     "B|香蕉 两 块 二 一 斤。 这 个 西瓜 四 公斤， 是 八 斤。|xiāngjiāo liǎng kuài èr yì jīn. zhè ge xīguā sì gōngjīn, shì bā jīn.|Chuối hai tệ hai hào một cân. Quả dưa này bốn ki-lô, là tám cân.",
     "A|再 来 两 斤 香蕉。 一共 多少 钱？|zài lái liǎng jīn xiāngjiāo. yígòng duōshao qián?|Thêm hai cân chuối. Tổng cộng bao nhiêu tiền?",
     "B|三十 二 块 四 角。 你 给 三十 二 吧。|sānshí'èr kuài sì jiǎo. nǐ gěi sānshí'èr ba.|Ba mươi hai tệ bốn hào. Chị đưa ba mươi hai thôi.",
     "A|谢谢！ 西瓜 放 在 冰箱 里， 冰 的 更 好吃。|xièxie! xīguā fàng zài bīngxiāng li, bīng de gèng hǎochī.|Cảm ơn! Dưa hấu để trong tủ lạnh, ướp lạnh còn ngon hơn."
    ],
    "qs": [
     {
      "id": "b39-k2-c1",
      "q": "西瓜 多少 钱 一 斤？|xīguā duōshao qián yì jīn?|Dưa hấu bao nhiêu tiền một cân?",
      "o": [
       "三 块 五|sān kuài wǔ",
       "两 块 二|liǎng kuài èr",
       "八 块|bā kuài"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2: 三块五一斤.",
       "n": [
        "Hai tệ hai hào một cân là giá chuối (dòng 4).",
        "八 là số cân của quả dưa (八斤), không phải giá."
       ],
       "g": "斤 = cân (nửa ki-lô). 公斤 = ki-lô-gam: 四公斤是八斤."
      }
     },
     {
      "id": "b39-k2-c2",
      "q": "西瓜 怎么样？|xīguā zěnmeyàng?|Dưa hấu thế nào?",
      "o": [
       "不但 新鲜， 而且 很 甜|búdàn xīnxiān, érqiě hěn tián",
       "很 大， 但是 不 甜|hěn dà, dànshì bù tián",
       "是 昨天 来 的|shì zuótiān lái de"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2: 不但新鲜，而且很甜.",
       "n": [
        "Người bán nói dưa rất ngọt.",
        "Dòng 2 nói dưa về sáng nay (今天早上), không phải hôm qua."
       ],
       "g": "不但…而且… = không những… mà còn…. 新鲜 = tươi."
      }
     },
     {
      "id": "b39-k2-c3",
      "q": "一共 给 了 多少 钱？|yígòng gěi le duōshao qián?|Tổng cộng trả bao nhiêu tiền?",
      "o": [
       "三十 二 块|sānshí'èr kuài",
       "三十 二 块 四 角|sānshí'èr kuài sì jiǎo",
       "三十 块|sānshí kuài"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6: 三十二块四角。你给三十二吧: người bán bớt bốn hào, chỉ lấy 32 tệ.",
       "n": [
        "32 tệ 4 hào là giá tính ra (8 cân dưa × 3,5 + 2 cân chuối × 2,2), người bán đã bớt phần lẻ.",
        "Bài không nói 30 tệ."
       ],
       "g": "角 = hào (1/10 tệ). 吧 ở đây là gợi ý: 你给三十二吧."
      }
     }
    ]
   },
   {
    "id": "b39-k3",
    "t": "Chiếc xe đạp cũ",
    "hz": "我的旧自行车",
    "lines": [
     "|我 有 一 辆 旧 自行车， 是 大明 送 给 我 的。|wǒ yǒu yí liàng jiù zìxíngchē, shì Dàmíng sòng gěi wǒ de.|Tôi có một chiếc xe đạp cũ, là Đại Minh tặng tôi.",
     "|这 辆 车 有点儿 矮， 但是 我 骑 着 去 上课 很 方便。|zhè liàng chē yǒudiǎnr ǎi, dànshì wǒ qí zhe qù shàngkè hěn fāngbiàn.|Chiếc xe này hơi thấp, nhưng tôi đạp xe đi học rất tiện.",
     "|昨天 我 骑 着 车 去 买 水果， 路上 听到 很 大 的 一 声， 车 坏 了。|zuótiān wǒ qí zhe chē qù mǎi shuǐguǒ, lùshang tīngdào hěn dà de yì shēng, chē huài le.|Hôm qua tôi đạp xe đi mua hoa quả, trên đường nghe một tiếng rất to, xe hỏng.",
     "|我 只 好 走 回家。|wǒ zhǐhǎo zǒu huíjiā.|Tôi đành đi bộ về nhà.",
     "|回到 家， 我 打开 手机 想 给 大明 打 电话， 但是 手机 没 电， 开机 也 开 不 了。|huídào jiā, wǒ dǎkāi shǒujī xiǎng gěi Dàmíng dǎ diànhuà, dànshì shǒujī méi diàn, kāijī yě kāi bu liǎo.|Về đến nhà, tôi mở điện thoại muốn gọi cho Đại Minh, nhưng điện thoại hết pin, bật máy cũng không lên.",
     "|今天 大明 来 了， 他 说 车 很 旧 了， 应该 换 一 辆 新 的。|jīntiān Dàmíng lái le, tā shuō chē hěn jiù le, yīnggāi huàn yí liàng xīn de.|Hôm nay Đại Minh đến, cậu ấy nói xe cũ lắm rồi, nên đổi một chiếc mới.",
     "|我 不 想 换， 这 辆 车 我 骑 了 一 年 多， 我 很 喜欢 它。|wǒ bù xiǎng huàn, zhè liàng chē wǒ qí le yì nián duō, wǒ hěn xǐhuan tā.|Tôi không muốn đổi, chiếc xe này tôi đạp hơn một năm rồi, tôi rất thích nó."
    ],
    "qs": [
     {
      "id": "b39-k3-c1",
      "q": "说话 的 人 的 自行车 是 怎么 来 的？|shuōhuà de rén de zìxíngchē shì zěnme lái de?|Xe đạp của người kể từ đâu mà có?",
      "o": [
       "是 大明 送 的|shì Dàmíng sòng de",
       "是 在 店 里 买 的|shì zài diàn li mǎi de",
       "是 姐姐 给 的|shì jiějie gěi de"
      ],
      "e": 0,
      "x": {
       "y": "Dòng 1: 是大明送给我的: là Đại Minh tặng.",
       "n": [
        "Bài không nói mua ở cửa hàng.",
        "Người tặng là Đại Minh, không phải chị gái."
       ],
       "g": "辆 = chiếc (lượng từ xe). 旧 = cũ. 送给 = tặng cho."
      }
     },
     {
      "id": "b39-k3-c2",
      "q": "昨天 路上 车 怎么 了？|zuótiān lù shang chē zěnme le?|Hôm qua trên đường xe làm sao?",
      "o": [
       "车 坏 了|chē huài le",
       "手机 丢 了|shǒujī diū le",
       "水果 丢 了|shuǐguǒ diū le"
      ],
      "e": 2,
      "x": {
       "y": "Dòng 3: 路上听到很大的一声，车坏了.",
       "n": [
        "Điện thoại hết pin (dòng 5), không bị mất.",
        "Bài không nói mất hoa quả."
       ],
       "g": "只好 = đành phải (dòng 4: 只好走回家). V + 不了 = không … được (dòng 5: 开不了)."
      }
     },
     {
      "id": "b39-k3-c3",
      "q": "说话 的 人 想 换 一 辆 新 车 吗？|shuōhuà de rén xiǎng huàn yí liàng xīn chē ma?|Người kể có muốn đổi xe mới không?",
      "o": [
       "不 想， 很 喜欢 这 辆 旧 车|bù xiǎng, hěn xǐhuan zhè liàng jiù chē",
       "想， 大明 说 应该 换|xiǎng, Dàmíng shuō yīnggāi huàn",
       "想， 这 辆 车 太 矮|xiǎng, zhè liàng chē tài ǎi"
      ],
      "e": 6,
      "x": {
       "y": "Dòng 7: 我不想换……我很喜欢它.",
       "n": [
        "Đại Minh khuyên đổi (dòng 6), nhưng người kể không muốn.",
        "Xe hơi thấp (dòng 2), nhưng người kể vẫn thấy tiện và không muốn đổi."
       ],
       "g": "换 = đổi. 一年多 = hơn một năm. 矮 = thấp."
      }
     }
    ]
   }
  ]
 },
 "40": {
  "texts": [
   {
    "id": "b40-k1",
    "t": "Đại Minh nằm viện",
    "hz": "大明住院了",
    "lines": [
     "A|听说 大明 住院 了？ 他 怎么 了？|tīngshuō Dàmíng zhùyuàn le? tā zěnme le?|Nghe nói Đại Minh nằm viện à? Cậu ấy sao thế?",
     "B|他 在 体育馆 打 羽毛球 的 时候， 腿 突然 疼 得 不 能 走 了。|tā zài tǐyùguǎn dǎ yǔmáoqiú de shíhou, tuǐ tūrán téng de bù néng zǒu le.|Cậu ấy đánh cầu lông ở nhà thi đấu thì chân đột nhiên đau đến mức không đi được.",
     "A|问题 大 吗？ 我 很 担心 他。|wèntí dà ma? wǒ hěn dānxīn tā.|Có nặng không? Mình lo cho cậu ấy lắm.",
     "B|问题 不 大。 医生 说 他 再 住 一 个 星期 就 能 出院。|wèntí bú dà. yīshēng shuō tā zài zhù yí ge xīngqī jiù néng chūyuàn.|Không nặng lắm. Bác sĩ nói cậu ấy nằm thêm một tuần là ra viện được.",
     "A|下 课 以后， 咱们 去 医院 看 他 吧。|xià kè yǐhòu, zánmen qù yīyuàn kàn tā ba.|Tan học xong, chúng mình đến bệnh viện thăm cậu ấy đi.",
     "B|好。 我们 买 一点儿 水果 带 去。|hǎo. wǒmen mǎi yìdiǎnr shuǐguǒ dài qù.|Được. Chúng mình mua ít hoa quả mang đến."
    ],
    "qs": [
     {
      "id": "b40-k1-c1",
      "q": "大明 怎么 了？|Dàmíng zěnme le?|Đại Minh làm sao?",
      "o": [
       "腿 疼 得 不 能 走 了|tuǐ téng de bù néng zǒu le",
       "感冒 了|gǎnmào le",
       "耳朵 疼|ěrduo téng"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2: 腿突然疼得不能走了: chân đột nhiên đau đến mức không đi được.",
       "n": [
        "Cảm là chuyện các bạn trong lớp ở bài khóa 3.",
        "Đau tai là Tiểu Văn ở bài khóa 3."
       ],
       "g": "突然 = đột nhiên. 疼得不能走 = đau đến mức không đi được (bổ ngữ trình độ)."
      }
     },
     {
      "id": "b40-k1-c2",
      "q": "大明 是 在 做 什么 的 时候 腿 疼 的？|Dàmíng shì zài zuò shénme de shíhou tuǐ téng de?|Đại Minh đau chân khi đang làm gì?",
      "o": [
       "打 羽毛球|dǎ yǔmáoqiú",
       "跑步|pǎobù",
       "爬 山|pá shān"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2: 在体育馆打羽毛球的时候.",
       "n": [
        "Bài không nói chạy bộ.",
        "Bài không nói leo núi."
       ],
       "g": "体育馆 = nhà thi đấu. 羽毛球 = cầu lông."
      }
     },
     {
      "id": "b40-k1-c3",
      "q": "大明 什么 时候 能 出院？|Dàmíng shénme shíhou néng chūyuàn?|Khi nào Đại Minh ra viện được?",
      "o": [
       "再 住 一 个 星期|zài zhù yí ge xīngqī",
       "明天|míngtiān",
       "再 住 一 个 月|zài zhù yí ge yuè"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4: 他再住一个星期就能出院.",
       "n": [
        "Bác sĩ nói còn một tuần, không phải ngày mai.",
        "Bác sĩ nói một tuần, không phải một tháng."
       ],
       "g": "住院 = nằm viện, 出院 = ra viện. 再…就… = … thêm … là …."
      }
     }
    ]
   },
   {
    "id": "b40-k2",
    "t": "Ở bệnh viện",
    "hz": "在医院",
    "lines": [
     "A|大明， 你 最近 怎么样？ 腿 还 疼 吗？|Dàmíng, nǐ zuìjìn zěnmeyàng? tuǐ hái téng ma?|Đại Minh, dạo này cậu thế nào? Chân còn đau không?",
     "B|差不多 好 了， 不 疼 了。 谢谢 你们 关心 我。|chàbuduō hǎo le, bù téng le. xièxie nǐmen guānxīn wǒ.|Gần khỏi rồi, không đau nữa. Cảm ơn các cậu đã quan tâm mình.",
     "A|你 好像 胖 了 一点儿。|nǐ hǎoxiàng pàng le yìdiǎnr.|Hình như cậu béo lên một chút.",
     "B|是 啊， 每天 坐 着 看 手机， 什么 运动 都 不 能 做。 这 张 床 也 太 低 了， 我 不 习惯。|shì a, měitiān zuò zhe kàn shǒujī, shénme yùndòng dōu bù néng zuò. zhè zhāng chuáng yě tài dī le, wǒ bù xíguàn.|Đúng thế, ngày nào cũng ngồi xem điện thoại, chẳng vận động được gì. Cái giường này cũng thấp quá, mình không quen.",
     "A|别 着急。 健康 最 重要， 以后 打 球 要 注意。|bié zháojí. jiànkāng zuì zhòngyào, yǐhòu dǎ qiú yào zhùyì.|Đừng sốt ruột. Sức khỏe quan trọng nhất, sau này chơi bóng phải chú ý.",
     "B|我 知道 了。 看到 你们， 我 心里 很 开心。|wǒ zhīdào le. kàndào nǐmen, wǒ xīnli hěn kāixīn.|Mình biết rồi. Gặp các cậu, trong lòng mình vui lắm."
    ],
    "qs": [
     {
      "id": "b40-k2-c1",
      "q": "大明 的 腿 现在 怎么样 了？|Dàmíng de tuǐ xiànzài zěnmeyàng le?|Chân của Đại Minh bây giờ thế nào?",
      "o": [
       "差不多 好 了， 不 疼 了|chàbuduō hǎo le, bù téng le",
       "还 很 疼|hái hěn téng",
       "更 疼 了|gèng téng le"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2: 差不多好了，不疼了.",
       "n": [
        "Đại Minh nói không đau nữa.",
        "Đại Minh nói gần khỏi rồi, không phải đau hơn."
       ],
       "g": "差不多 = gần như. 不…了 = không … nữa."
      }
     },
     {
      "id": "b40-k2-c2",
      "q": "大明 为什么 胖 了？|Dàmíng wèishénme pàng le?|Vì sao Đại Minh béo lên?",
      "o": [
       "每天 坐 着， 不 能 运动|měitiān zuò zhe, bù néng yùndòng",
       "吃 了 很 多 水果|chī le hěn duō shuǐguǒ",
       "每天 睡 得 很 多|měitiān shuì de hěn duō"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4: 每天坐着看手机，什么运动都不能做.",
       "n": [
        "Hoa quả là quà các bạn mang đến (bài khóa 1), không phải lý do béo.",
        "Bài không nói ngủ nhiều."
       ],
       "g": "胖 = béo. 什么…都不… = không … gì cả."
      }
     },
     {
      "id": "b40-k2-c3",
      "q": "大明 觉得 医院 的 床 怎么样？|Dàmíng juéde yīyuàn de chuáng zěnmeyàng?|Đại Minh thấy giường bệnh viện thế nào?",
      "o": [
       "太 低 了|tài dī le",
       "太 小 了|tài xiǎo le",
       "很 舒服|hěn shūfu"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4: 这张床也太低了，我不习惯.",
       "n": [
        "Bài nói giường thấp, không nói nhỏ.",
        "Đại Minh không quen, nên không phải thấy thoải mái."
       ],
       "g": "低 = thấp (vị trí). 张 = lượng từ của giường, bàn. 习惯 = quen."
      }
     }
    ]
   },
   {
    "id": "b40-k3",
    "t": "Đừng để bị cảm",
    "hz": "别感冒了",
    "lines": [
     "|最近 天气 突然 冷 了， 班 里 好 几 个 同学 都 感冒 了。|zuìjìn tiānqì tūrán lěng le, bān li hǎo jǐ ge tóngxué dōu gǎnmào le.|Dạo này trời đột nhiên lạnh, trong lớp mấy bạn đều bị cảm.",
     "|小文 昨天 发烧， 耳朵 也 有点儿 疼。|Xiǎo Wén zuótiān fāshāo, ěrduo yě yǒudiǎnr téng.|Hôm qua Tiểu Văn bị sốt, tai cũng hơi đau.",
     "|医生 说， 不 是 什么 大 病， 多 喝 水、 多 休息 就 好 了。|yīshēng shuō, bú shì shénme dà bìng, duō hē shuǐ, duō xiūxi jiù hǎo le.|Bác sĩ nói không phải bệnh gì nặng, uống nhiều nước, nghỉ ngơi nhiều là khỏi.",
     "|不 感冒 的 方法 有 很 多 种。|bù gǎnmào de fāngfǎ yǒu hěn duō zhǒng.|Có nhiều cách để không bị cảm.",
     "|最 好 的 方法 是 每天 锻炼， 其他 的 方法 是 早 睡 早 起、 多 吃 水果。|zuì hǎo de fāngfǎ shì měitiān duànliàn, qítā de fāngfǎ shì zǎo shuì zǎo qǐ, duō chī shuǐguǒ.|Cách tốt nhất là ngày nào cũng tập thể dục, những cách khác là ngủ sớm dậy sớm, ăn nhiều hoa quả.",
     "|天气 冷 的 时候， 出门 要 多 穿 衣服。|tiānqì lěng de shíhou, chūmén yào duō chuān yīfu.|Khi trời lạnh, ra ngoài phải mặc nhiều áo.",
     "|我 来 北京 两 年 了， 已经 习惯 了 这儿 的 天气。|wǒ lái Běijīng liǎng nián le, yǐjīng xíguàn le zhèr de tiānqì.|Tôi đến Bắc Kinh được hai năm rồi, đã quen với thời tiết ở đây."
    ],
    "qs": [
     {
      "id": "b40-k3-c1",
      "q": "小文 昨天 怎么 了？|Xiǎo Wén zuótiān zěnme le?|Hôm qua Tiểu Văn làm sao?",
      "o": [
       "发烧， 耳朵 也 有点儿 疼|fāshāo, ěrduo yě yǒudiǎnr téng",
       "腿 疼|tuǐ téng",
       "住院 了|zhùyuàn le"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2: 小文昨天发烧，耳朵也有点儿疼.",
       "n": [
        "Đau chân là Đại Minh ở bài khóa 1–2.",
        "Người nằm viện là Đại Minh; bác sĩ nói Tiểu Văn không bệnh nặng."
       ],
       "g": "发烧 = sốt. 耳朵 = tai."
      }
     },
     {
      "id": "b40-k3-c2",
      "q": "医生 说 怎么 做 就 好 了？|yīshēng shuō zěnme zuò jiù hǎo le?|Bác sĩ nói làm thế nào là khỏi?",
      "o": [
       "多 喝 水、 多 休息|duō hē shuǐ, duō xiūxi",
       "多 运动|duō yùndòng",
       "去 医院 住 几 天|qù yīyuàn zhù jǐ tiān"
      ],
      "e": 2,
      "x": {
       "y": "Dòng 3: 多喝水、多休息就好了.",
       "n": [
        "Tập thể dục là cách phòng cảm (dòng 5), không phải lời bác sĩ để khỏi bệnh.",
        "Bác sĩ nói không phải bệnh nặng, không cần nằm viện."
       ],
       "g": "不是什么大病 = không phải bệnh gì nặng. 就好了 = là khỏi."
      }
     },
     {
      "id": "b40-k3-c3",
      "q": "不 感冒 最 好 的 方法 是 什么？|bù gǎnmào zuì hǎo de fāngfǎ shì shénme?|Cách tốt nhất để không bị cảm là gì?",
      "o": [
       "每天 锻炼|měitiān duànliàn",
       "早 睡 早 起|zǎo shuì zǎo qǐ",
       "多 吃 水果|duō chī shuǐguǒ"
      ],
      "e": 4,
      "x": {
       "y": "Dòng 5: 最好的方法是每天锻炼.",
       "n": [
        "Ngủ sớm dậy sớm là một trong 其他的方法 (những cách khác).",
        "Ăn nhiều hoa quả cũng là một trong những cách khác."
       ],
       "g": "方法 = cách, phương pháp. 其他 = khác. 种 = loại."
      }
     }
    ]
   }
  ]
 },
 "41": {
  "texts": [
   {
    "id": "b41-k1",
    "t": "Hội thao của trường",
    "hz": "学校运动会",
    "lines": [
     "A|下 个 月 学校 有 运动会， 你 参加 吗？|xià ge yuè xuéxiào yǒu yùndònghuì, nǐ cānjiā ma?|Tháng sau trường có hội thao, cậu tham gia không?",
     "B|参加， 我 参加 网球 比赛。 名单 上 已经 有 我 的 名字 了。|cānjiā, wǒ cānjiā wǎngqiú bǐsài. míngdān shang yǐjīng yǒu wǒ de míngzi le.|Có, mình tham gia thi quần vợt. Trong danh sách đã có tên mình rồi.",
     "A|为了 这 次 比赛， 你 每天 都 练 吗？|wèile zhè cì bǐsài, nǐ měitiān dōu liàn ma?|Vì trận đấu lần này, ngày nào cậu cũng tập à?",
     "B|对， 我 几乎 每天 下午 都 去 球场 练习。|duì, wǒ jīhū měitiān xiàwǔ dōu qù qiúchǎng liànxí.|Đúng, gần như chiều nào mình cũng ra sân tập.",
     "A|你 紧张 吗？|nǐ jǐnzhāng ma?|Cậu có hồi hộp không?",
     "B|有点儿 紧张。 越 练 越 紧张， 我 担心 成绩 不 好。|yǒudiǎnr jǐnzhāng. yuè liàn yuè jǐnzhāng, wǒ dānxīn chéngjì bù hǎo.|Hơi hồi hộp. Càng tập càng hồi hộp, mình lo thành tích không tốt.",
     "A|别 想 太 多。 比赛 主要 是 为了 开心。|bié xiǎng tài duō. bǐsài zhǔyào shì wèile kāixīn.|Đừng nghĩ nhiều quá. Thi đấu chủ yếu là để vui."
    ],
    "qs": [
     {
      "id": "b41-k1-c1",
      "q": "说 要 参加 网球 比赛 的 是 谁？|shuō yào cānjiā wǎngqiú bǐsài de shì shéi?|Ai nói sẽ thi quần vợt?",
      "o": [
       "第 二 个 说话 的 人|dì èr ge shuōhuà de rén",
       "第 一 个 说话 的 人|dì yī ge shuōhuà de rén",
       "两 个 人 都 参加|liǎng ge rén dōu cānjiā"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2 người thứ hai (B) nói 我参加网球比赛.",
       "n": [
        "Người thứ nhất (A) chỉ hỏi, không nói mình tham gia.",
        "Bài chỉ nói B tham gia."
       ],
       "g": "参加 = tham gia. 名单 = danh sách."
      }
     },
     {
      "id": "b41-k1-c2",
      "q": "为了 比赛， 这 个 人 几乎 每天 做 什么？|wèile bǐsài, zhè ge rén jīhū měitiān zuò shénme?|Vì trận đấu, gần như ngày nào người này cũng làm gì?",
      "o": [
       "下午 去 球场 练习|xiàwǔ qù qiúchǎng liànxí",
       "早上 去 跑步|zǎoshang qù pǎobù",
       "去 看 比赛|qù kàn bǐsài"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4: 我几乎每天下午都去球场练习.",
       "n": [
        "Bài nói buổi chiều ra sân tập, không nói sáng chạy bộ.",
        "Người này tập để thi, không phải đi xem thi đấu."
       ],
       "g": "几乎 = gần như. 为了 = vì, để. 球场 = sân bóng."
      }
     },
     {
      "id": "b41-k1-c3",
      "q": "这 个 人 为什么 紧张？|zhè ge rén wèishénme jǐnzhāng?|Vì sao người này hồi hộp?",
      "o": [
       "担心 成绩 不 好|dānxīn chéngjì bù hǎo",
       "没有 练习|méiyǒu liànxí",
       "名单 上 没有 这 个 人 的 名字|míngdān shang méiyǒu zhè ge rén de míngzi"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6: 越练越紧张，我担心成绩不好.",
       "n": [
        "Người này tập gần như mỗi ngày (dòng 4).",
        "Dòng 2 nói danh sách đã có tên người này."
       ],
       "g": "越…越… = càng… càng…. 成绩 = thành tích. 担心 = lo lắng."
      }
     }
    ]
   },
   {
    "id": "b41-k2",
    "t": "Xem trận đấu",
    "hz": "看比赛",
    "lines": [
     "A|今天 球场 上 好多 人 啊！|jīntiān qiúchǎng shang hǎoduō rén a!|Hôm nay sân đông người quá!",
     "B|是 啊， 好多 同学 来 看 比赛。|shì a, hǎoduō tóngxué lái kàn bǐsài.|Đúng vậy, rất nhiều bạn đến xem thi đấu.",
     "A|现在 谁 得分 多？|xiànzài shéi défēn duō?|Bây giờ ai ghi điểm nhiều hơn?",
     "B|大明 他们 班。 你 听 得 见 他们 说 的 话 吗？|Dàmíng tāmen bān. nǐ tīng de jiàn tāmen shuō de huà ma?|Lớp của Đại Minh. Cậu có nghe thấy họ nói gì không?",
     "A|听 不 见， 太 远 了。|tīng bu jiàn, tài yuǎn le.|Không nghe thấy, xa quá.",
     "B|没关系， 你 看 那儿， 得分 都 写 在 那儿。|méi guānxi, nǐ kàn nàr, défēn dōu xiě zài nàr.|Không sao, cậu nhìn đằng kia, điểm số đều ghi ở đó.",
     "A|太 好 了！ 比赛 结束 以后， 咱们 去 喝 啤酒 吧！|tài hǎo le! bǐsài jiéshù yǐhòu, zánmen qù hē píjiǔ ba!|Hay quá! Trận đấu kết thúc xong, chúng mình đi uống bia nhé!"
    ],
    "qs": [
     {
      "id": "b41-k2-c1",
      "q": "现在 谁 得分 多？|xiànzài shéi défēn duō?|Bây giờ ai ghi điểm nhiều hơn?",
      "o": [
       "大明 他们 班|Dàmíng tāmen bān",
       "小文 他们 班|Xiǎo Wén tāmen bān",
       "两 个 班 一样|liǎng ge bān yíyàng"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4: 大明他们班.",
       "n": [
        "Bài không nhắc lớp của Tiểu Văn.",
        "Bài nói lớp Đại Minh nhiều điểm hơn, không phải bằng nhau."
       ],
       "g": "得分 = ghi điểm, điểm số. 大明他们班 = lớp của Đại Minh (và các bạn)."
      }
     },
     {
      "id": "b41-k2-c2",
      "q": "为什么 听 不 见？|wèishénme tīng bu jiàn?|Vì sao không nghe thấy?",
      "o": [
       "太 远 了|tài yuǎn le",
       "人 太 多 了|rén tài duō le",
       "他们 说 得 太 快|tāmen shuō de tài kuài"
      ],
      "e": 4,
      "x": {
       "y": "Dòng 5: 听不见，太远了.",
       "n": [
        "Sân đông người (dòng 1), nhưng lý do không nghe thấy là quá xa.",
        "Bài không nói họ nói nhanh."
       ],
       "g": "Bổ ngữ khả năng: 听得见 / 听不见 = nghe thấy được / không nghe thấy (vì xa, vì ồn). Khác với 听得懂 / 听不懂 = hiểu được / không hiểu (vì khó)."
      }
     },
     {
      "id": "b41-k2-c3",
      "q": "比赛 结束 以后 他们 想 做 什么？|bǐsài jiéshù yǐhòu tāmen xiǎng zuò shénme?|Trận đấu xong họ muốn làm gì?",
      "o": [
       "去 喝 啤酒|qù hē píjiǔ",
       "去 吃饭|qù chīfàn",
       "去 打 球|qù dǎ qiú"
      ],
      "e": 6,
      "x": {
       "y": "Dòng 7: 比赛结束以后，咱们去喝啤酒吧！.",
       "n": [
        "Bài không nói đi ăn.",
        "Bài không nói đi chơi bóng."
       ],
       "g": "啤酒 = bia. 以后 = sau khi."
      }
     }
    ]
   },
   {
    "id": "b41-k3",
    "t": "Lưu Trường Xuân",
    "hz": "刘长春",
    "lines": [
     "|在 校园 里， 体育 课 是 很 多 学生 喜欢 的 课。|zài xiàoyuán li, tǐyù kè shì hěn duō xuésheng xǐhuan de kè.|Trong trường, giờ thể dục là giờ học nhiều học sinh thích.",
     "|今天 体育 老师 给 我们 说 了 刘长春 的 事情。|jīntiān tǐyù lǎoshī gěi wǒmen shuō le Liú Chángchūn de shìqing.|Hôm nay thầy thể dục kể cho chúng tôi chuyện về Lưu Trường Xuân.",
     "|刘长春 是 中国 第 一 个 参加 奥运会 的 运动员， 奥运会 是 世界 上 最 大 的 运动会。|Liú Chángchūn shì Zhōngguó dì yī ge cānjiā Àoyùnhuì de yùndòngyuán, Àoyùnhuì shì shìjiè shang zuì dà de yùndònghuì.|Lưu Trường Xuân là vận động viên đầu tiên của Trung Quốc tham gia Thế vận hội, Thế vận hội là đại hội thể thao lớn nhất thế giới.",
     "|那 次 比赛 他 的 成绩 不 太 好， 只是 因为 他 太 累 了。|nà cì bǐsài tā de chéngjì bú tài hǎo, zhǐshì yīnwèi tā tài lèi le.|Lần thi đấu đó thành tích của ông ấy không tốt lắm, chỉ là vì ông ấy quá mệt.",
     "|但是 他 受到 了 很 多 人 的 关心， 也 影响 了 很 多 中国 人。|dànshì tā shòudào le hěn duō rén de guānxīn, yě yǐngxiǎng le hěn duō Zhōngguó rén.|Nhưng ông ấy nhận được sự quan tâm của nhiều người, và cũng ảnh hưởng tới nhiều người Trung Quốc.",
     "|听 了 这 件 事， 我 也 想 认真 练习， 为了 健康， 也 为了 快乐。|tīng le zhè jiàn shì, wǒ yě xiǎng rènzhēn liànxí, wèile jiànkāng, yě wèile kuàilè.|Nghe chuyện này, tôi cũng muốn luyện tập chăm chỉ, vì sức khỏe, và cũng vì niềm vui.",
     "|我 每天 带 着 学校 的 卡 去 体育馆 跑步。|wǒ měitiān dài zhe xuéxiào de kǎ qù tǐyùguǎn pǎobù.|Ngày nào tôi cũng mang thẻ của trường đến nhà thi đấu chạy bộ."
    ],
    "qs": [
     {
      "id": "b41-k3-c1",
      "q": "刘长春 是 什么 人？|Liú Chángchūn shì shénme rén?|Lưu Trường Xuân là người thế nào?",
      "o": [
       "中国 第 一 个 参加 奥运会 的 运动员|Zhōngguó dì yī ge cānjiā Àoyùnhuì de yùndòngyuán",
       "体育 老师|tǐyù lǎoshī",
       "学校 运动会 的 第 一 名|xuéxiào yùndònghuì de dì yī míng"
      ],
      "e": 2,
      "x": {
       "y": "Dòng 3: 刘长春是中国第一个参加奥运会的运动员.",
       "n": [
        "Thầy thể dục là người kể chuyện (dòng 2), không phải Lưu Trường Xuân.",
        "Bài không nói về hội thao của trường trong đoạn này."
       ],
       "g": "奥运会 = Thế vận hội. 运动员 = vận động viên. 第一个 = người đầu tiên."
      }
     },
     {
      "id": "b41-k3-c2",
      "q": "那 次 比赛 他 的 成绩 怎么样？|nà cì bǐsài tā de chéngjì zěnmeyàng?|Lần thi đó thành tích của ông ấy thế nào?",
      "o": [
       "不 太 好|bú tài hǎo",
       "非常 好|fēicháng hǎo",
       "是 第 一 名|shì dì yī míng"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4: 那次比赛他的成绩不太好，只是因为他太累了.",
       "n": [
        "Dòng 4 nói thành tích không tốt lắm.",
        "Bài không nói ông ấy đứng nhất."
       ],
       "g": "只是因为 = chỉ là vì (nêu lý do). 成绩 = thành tích."
      }
     },
     {
      "id": "b41-k3-c3",
      "q": "说话 的 人 每天 带 着 什么 去 体育馆？|shuōhuà de rén měitiān dài zhe shénme qù tǐyùguǎn?|Ngày nào người kể cũng mang gì đến nhà thi đấu?",
      "o": [
       "学校 的 卡|xuéxiào de kǎ",
       "网球|wǎngqiú",
       "手机|shǒujī"
      ],
      "e": 6,
      "x": {
       "y": "Dòng 7: 我每天带着学校的卡去体育馆跑步.",
       "n": [
        "Người kể đến để chạy bộ, bài không nói mang bóng tennis.",
        "Bài không nói mang điện thoại."
       ],
       "g": "带着 = mang theo (着 chỉ trạng thái đi kèm). 为了健康，也为了快乐 = vì sức khỏe, cũng vì niềm vui."
      }
     }
    ]
   }
  ]
 },
 "42": {
  "texts": [
   {
    "id": "b42-k1",
    "t": "Làm bài tập",
    "hz": "做作业",
    "lines": [
     "A|王 老师， 这 个 句子 我 不 明白。|Wáng lǎoshī, zhè ge jùzi wǒ bù míngbai.|Cô Vương ơi, câu này em không hiểu.",
     "B|你 把 课本 拿 来， 我 给 你 讲 一 遍。|nǐ bǎ kèběn ná lái, wǒ gěi nǐ jiǎng yí biàn.|Em mang sách giáo khoa lại đây, cô giảng cho em một lượt.",
     "A|是 第 三十 页 的 对话。|shì dì sānshí yè de duìhuà.|Là bài hội thoại ở trang ba mươi.",
     "B|这 句 话 的 意思 是 他 当然 会 来。 现在 清楚 了 吗？|zhè jù huà de yìsi shì tā dāngrán huì lái. xiànzài qīngchu le ma?|Câu này có nghĩa là anh ấy đương nhiên sẽ đến. Giờ rõ chưa?",
     "A|清楚 了。 老师， 作业 要 什么 时候 给 您？|qīngchu le. lǎoshī, zuòyè yào shénme shíhou gěi nín?|Rõ rồi ạ. Cô ơi, bài tập khi nào phải nộp cho cô ạ?",
     "B|明天 上午。 写 完 了 把 作业 放 在 我 的 办公室。|míngtiān shàngwǔ. xiě wán le bǎ zuòyè fàng zài wǒ de bàngōngshì.|Sáng mai. Viết xong thì để bài tập ở văn phòng của cô."
    ],
    "qs": [
     {
      "id": "b42-k1-c1",
      "q": "学生 不 明白 什么？|xuésheng bù míngbai shénme?|Học sinh không hiểu gì?",
      "o": [
       "一 个 句子|yí ge jùzi",
       "一 个 汉字|yí ge Hànzì",
       "作业|zuòyè"
      ],
      "e": 0,
      "x": {
       "y": "Dòng 1: 这个句子我不明白.",
       "n": [
        "Bài nói một câu, không phải một chữ.",
        "Bài tập chỉ được hỏi ở dòng 5, học sinh đã hiểu bài rồi."
       ],
       "g": "句子 = câu. 明白 = hiểu. 把课本拿来 = mang sách lại đây (câu chữ 把)."
      }
     },
     {
      "id": "b42-k1-c2",
      "q": "那 个 句子 在 哪儿？|nà ge jùzi zài nǎr?|Câu đó ở đâu?",
      "o": [
       "第 三十 页 的 对话|dì sānshí yè de duìhuà",
       "第 三 页 的 对话|dì sān yè de duìhuà",
       "黑板 上|hēibǎn shang"
      ],
      "e": 2,
      "x": {
       "y": "Dòng 3: 是第三十页的对话.",
       "n": [
        "Trang ba mươi, không phải trang ba.",
        "Bảng đen là ở bài khóa 3, không phải chỗ câu này."
       ],
       "g": "页 = trang. 对话 = hội thoại. 第 + số = thứ …."
      }
     },
     {
      "id": "b42-k1-c3",
      "q": "作业 什么 时候 放 在 哪儿？|zuòyè shénme shíhou fàng zài nǎr?|Bài tập khi nào để ở đâu?",
      "o": [
       "明天 上午， 放 在 老师 的 办公室|míngtiān shàngwǔ, fàng zài lǎoshī de bàngōngshì",
       "明天 下午， 放 在 教室|míngtiān xiàwǔ, fàng zài jiàoshì",
       "今天 晚上， 放 在 老师 家|jīntiān wǎnshang, fàng zài lǎoshī jiā"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6: 明天上午。写完了把作业放在我的办公室.",
       "n": [
        "Cô nói buổi sáng, và để ở văn phòng, không phải lớp học.",
        "Bài nói sáng mai, ở văn phòng, không phải tối nay ở nhà cô."
       ],
       "g": "把 + vật + 放在 + nơi = để cái gì ở đâu: 把作业放在我的办公室."
      }
     }
    ]
   },
   {
    "id": "b42-k2",
    "t": "Ôn tập trước kỳ thi",
    "hz": "考试前复习",
    "lines": [
     "A|下 个 星期 考试， 你 复习 得 怎么样？|xià ge xīngqī kǎoshì, nǐ fùxí de zěnmeyàng?|Tuần sau thi, cậu ôn đến đâu rồi?",
     "B|一般。 我 数学 和 历史 都 不 太 好。|yìbān. wǒ shùxué hé lìshǐ dōu bú tài hǎo.|Bình thường. Toán và lịch sử mình đều không giỏi lắm.",
     "A|我 可以 把 我 的 笔记 给 你 看。|wǒ kěyǐ bǎ wǒ de bǐjì gěi nǐ kàn.|Mình có thể đưa vở ghi cho cậu xem.",
     "B|太 好 了！ 遇到 不 认识 的 字， 我 就 用 字典。|tài hǎo le! yùdào bú rènshi de zì, wǒ jiù yòng zìdiǎn.|Tốt quá! Gặp chữ không biết thì mình dùng từ điển.",
     "A|你 带 铅笔 了 吗？ 考试 要求 用 铅笔。|nǐ dài qiānbǐ le ma? kǎoshì yāoqiú yòng qiānbǐ.|Cậu mang bút chì chưa? Kỳ thi yêu cầu dùng bút chì.",
     "B|带 了。 在 学习 上， 你 一直 帮助 我， 谢谢 你！|dài le. zài xuéxí shang, nǐ yìzhí bāngzhù wǒ, xièxie nǐ!|Mang rồi. Về mặt học tập, cậu luôn giúp mình, cảm ơn cậu!"
    ],
    "qs": [
     {
      "id": "b42-k2-c1",
      "q": "哪 两 门 课 学习 得 不 太 好？|nǎ liǎng mén kè xuéxí de bú tài hǎo?|Hai môn nào học không giỏi lắm?",
      "o": [
       "数学 和 历史|shùxué hé lìshǐ",
       "汉语 和 历史|Hànyǔ hé lìshǐ",
       "数学 和 体育|shùxué hé tǐyù"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2: 我数学和历史都不太好.",
       "n": [
        "Bài không nói tiếng Hán kém.",
        "Bài không nhắc thể dục."
       ],
       "g": "数学 = toán. 历史 = lịch sử. 复习 = ôn tập."
      }
     },
     {
      "id": "b42-k2-c2",
      "q": "怎么 帮助 同学 复习？|zěnme bāngzhù tóngxué fùxí?|Giúp bạn ôn tập bằng cách nào?",
      "o": [
       "把 笔记 给 同学 看|bǎ bǐjì gěi tóngxué kàn",
       "给 同学 买 字典|gěi tóngxué mǎi zìdiǎn",
       "跟 同学 一起 去 图书馆|gēn tóngxué yìqǐ qù túshūguǎn"
      ],
      "e": 2,
      "x": {
       "y": "Dòng 3: 我可以把我的笔记给你看.",
       "n": [
        "Từ điển là của bạn kia tự dùng (dòng 4), không ai mua cho.",
        "Bài không nói đi thư viện."
       ],
       "g": "笔记 = vở ghi. 把…给…看 = đưa … cho … xem."
      }
     },
     {
      "id": "b42-k2-c3",
      "q": "考试 要求 用 什么？|kǎoshì yāoqiú yòng shénme?|Kỳ thi yêu cầu dùng gì?",
      "o": [
       "铅笔|qiānbǐ",
       "字典|zìdiǎn",
       "电脑|diànnǎo"
      ],
      "e": 4,
      "x": {
       "y": "Dòng 5: 考试要求用铅笔.",
       "n": [
        "Từ điển là thứ dùng khi gặp chữ không biết lúc ôn bài (dòng 4).",
        "Bài không nhắc máy tính."
       ],
       "g": "铅笔 = bút chì. 要求 = yêu cầu. 在学习上 = về mặt học tập."
      }
     }
    ]
   },
   {
    "id": "b42-k3",
    "t": "Lớp học tiếng Hán",
    "hz": "我的汉语课",
    "lines": [
     "|我 是 二 年级 的 学生， 前年 来 中国 学习 汉语。|wǒ shì èr niánjí de xuésheng, qiánnián lái Zhōngguó xuéxí Hànyǔ.|Tôi là sinh viên năm hai, năm kia sang Trung Quốc học tiếng Hán.",
     "|上课 的 时候， 王 老师 把 新 词 写 在 黑板 上， 让 我们 读 两 遍。|shàngkè de shíhou, Wáng lǎoshī bǎ xīn cí xiě zài hēibǎn shang, ràng wǒmen dú liǎng biàn.|Trong giờ học, cô Vương viết từ mới lên bảng, bảo chúng tôi đọc hai lượt.",
     "|她 讲 课文 讲 得 很 清楚， 对 我们 的 要求 也 很 高。|tā jiǎng kèwén jiǎng de hěn qīngchu, duì wǒmen de yāoqiú yě hěn gāo.|Cô giảng bài khóa rất rõ ràng, yêu cầu với chúng tôi cũng rất cao.",
     "|她 说， 学习 一 门 语言， 最 重要 的 是 多 听 多 说。|tā shuō, xuéxí yì mén yǔyán, zuì zhòngyào de shì duō tīng duō shuō.|Cô nói học một ngôn ngữ, quan trọng nhất là nghe nhiều nói nhiều.",
     "|我 每天 都 很 努力， 我 的 汉语 水平 提高 了 很 多。|wǒ měitiān dōu hěn nǔlì, wǒ de Hànyǔ shuǐpíng tígāo le hěn duō.|Ngày nào tôi cũng rất chăm chỉ, trình độ tiếng Hán của tôi đã nâng cao nhiều.",
     "|后年 我 想 参加 汉语 水平 考试。|hòunián wǒ xiǎng cānjiā Hànyǔ shuǐpíng kǎoshì.|Năm sau nữa tôi muốn thi năng lực tiếng Hán."
    ],
    "qs": [
     {
      "id": "b42-k3-c1",
      "q": "说话 的 人 什么 时候 来 中国 的？|shuōhuà de rén shénme shíhou lái Zhōngguó de?|Người kể sang Trung Quốc khi nào?",
      "o": [
       "前年|qiánnián",
       "去年|qùnián",
       "后年|hòunián"
      ],
      "e": 0,
      "x": {
       "y": "Dòng 1: 前年来中国学习汉语: năm kia sang Trung Quốc.",
       "n": [
        "Bài nói năm kia, không phải năm ngoái.",
        "后年 là năm sau nữa, lúc người kể muốn đi thi (dòng 6)."
       ],
       "g": "前年 = năm kia, 后年 = năm sau nữa. 年级 = năm học (năm thứ…)."
      }
     },
     {
      "id": "b42-k3-c2",
      "q": "上课 的 时候 王 老师 让 学生 做 什么？|shàngkè de shíhou Wáng lǎoshī ràng xuésheng zuò shénme?|Trong giờ học cô Vương bảo học sinh làm gì?",
      "o": [
       "把 新 词 读 两 遍|bǎ xīn cí dú liǎng biàn",
       "把 新 词 写 两 遍|bǎ xīn cí xiě liǎng biàn",
       "把 课文 读 三 遍|bǎ kèwén dú sān biàn"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2: 把新词写在黑板上，让我们读两遍: cô viết, học sinh đọc hai lượt.",
       "n": [
        "Người viết từ lên bảng là cô giáo; học sinh thì đọc.",
        "Bài nói đọc từ mới hai lượt, không phải bài khóa ba lượt."
       ],
       "g": "遍 = lượt (từ đầu đến cuối). 让 = bảo (ai làm gì)."
      }
     },
     {
      "id": "b42-k3-c3",
      "q": "王 老师 说， 学习 语言 最 重要 的 是 什么？|Wáng lǎoshī shuō, xuéxí yǔyán zuì zhòngyào de shì shénme?|Cô Vương nói học ngôn ngữ quan trọng nhất là gì?",
      "o": [
       "多 听 多 说|duō tīng duō shuō",
       "多 写 汉字|duō xiě Hànzì",
       "多 用 字典|duō yòng zìdiǎn"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4: 最重要的是多听多说.",
       "n": [
        "Bài không nói viết nhiều chữ.",
        "Bài không nói dùng từ điển nhiều."
       ],
       "g": "门 = lượng từ của môn học, ngôn ngữ: 一门语言. 提高 = nâng cao (dòng 5)."
      }
     }
    ]
   }
  ]
 },
 "43": {
  "texts": [
   {
    "id": "b43-k1",
    "t": "Bị lỗi máy tính",
    "hz": "电脑出问题了",
    "lines": [
     "A|老张， 我 的 笔记本 电脑 出 问题 了， 邮件 发 不 出去。|Lǎo Zhāng, wǒ de bǐjìběn diànnǎo chū wèntí le, yóujiàn fā bu chūqù.|Anh Trương ơi, máy tính xách tay của em bị lỗi, thư không gửi đi được.",
     "B|别 着急， 我 来 看 一下儿。 看来 是 邮箱 的 问题。|bié zháojí, wǒ lái kàn yíxiàr. kànlái shì yóuxiāng de wèntí.|Đừng sốt ruột, để anh xem một chút. Xem ra là vấn đề của hộp thư.",
     "A|下午 有 会议， 经理 让 我 把 会议 的 时间 发 给 大家。|xiàwǔ yǒu huìyì, jīnglǐ ràng wǒ bǎ huìyì de shíjiān fā gěi dàjiā.|Chiều nay có cuộc họp, giám đốc bảo em gửi thời gian họp cho mọi người.",
     "B|你 可以 用 我 的 电脑 发， 或者 用 手机 发。|nǐ kěyǐ yòng wǒ de diànnǎo fā, huòzhě yòng shǒujī fā.|Em có thể gửi bằng máy tính của anh, hoặc gửi bằng điện thoại.",
     "A|太 好 了， 这 个 办法 能 解决 问题。 谢谢 您！|tài hǎo le, zhè ge bànfǎ néng jiějué wèntí. xièxie nín!|Tốt quá, cách này giải quyết được vấn đề. Cảm ơn anh!",
     "B|不 客气， 我们 是 同事。|bú kèqi, wǒmen shì tóngshì.|Không có gì, chúng ta là đồng nghiệp mà."
    ],
    "qs": [
     {
      "id": "b43-k1-c1",
      "q": "电脑 出 了 什么 问题？|diànnǎo chū le shénme wèntí?|Máy tính bị lỗi gì?",
      "o": [
       "邮件 发 不 出去|yóujiàn fā bu chūqù",
       "电脑 开 不 了|diànnǎo kāi bu liǎo",
       "没 电 了|méi diàn le"
      ],
      "e": 0,
      "x": {
       "y": "Dòng 1: 邮件发不出去: thư không gửi đi được.",
       "n": [
        "Bài không nói máy không bật được.",
        "Bài không nói máy hết pin."
       ],
       "g": "笔记本电脑 = máy tính xách tay. 发不出去 = không gửi đi được (bổ ngữ khả năng)."
      }
     },
     {
      "id": "b43-k1-c2",
      "q": "老张 觉得 是 什么 问题？|Lǎo Zhāng juéde shì shénme wèntí?|Anh Trương thấy là vấn đề gì?",
      "o": [
       "邮箱 的 问题|yóuxiāng de wèntí",
       "手机 的 问题|shǒujī de wèntí",
       "会议 的 问题|huìyì de wèntí"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2: 看来是邮箱的问题.",
       "n": [
        "Điện thoại là một cách gửi khác (dòng 4), không phải chỗ bị lỗi.",
        "Cuộc họp là việc cần báo, không phải lỗi."
       ],
       "g": "看来 = xem ra. 邮箱 = hộp thư."
      }
     },
     {
      "id": "b43-k1-c3",
      "q": "经理 让 说话 的 人 做 什么？|jīnglǐ ràng shuōhuà de rén zuò shénme?|Giám đốc bảo người này làm gì?",
      "o": [
       "把 会议 的 时间 发 给 大家|bǎ huìyì de shíjiān fā gěi dàjiā",
       "去 开 会|qù kāi huì",
       "买 新 电脑|mǎi xīn diànnǎo"
      ],
      "e": 2,
      "x": {
       "y": "Dòng 3: 经理让我把会议的时间发给大家.",
       "n": [
        "Bài nói gửi thời gian họp, không nói bảo đi họp.",
        "Bài không nói giám đốc bảo mua máy mới."
       ],
       "g": "会议 = cuộc họp. 或者 = hoặc (dòng 4). 解决 = giải quyết (dòng 5)."
      }
     }
    ]
   },
   {
    "id": "b43-k2",
    "t": "Xin nghỉ phép",
    "hz": "休假",
    "lines": [
     "A|经理， 我 想 下 个 月 休假， 可以 吗？|jīnglǐ, wǒ xiǎng xià ge yuè xiūjià, kěyǐ ma?|Thưa giám đốc, tháng sau tôi muốn nghỉ phép, được không ạ?",
     "B|你 想 下 个 月 一 号 还是 二十 号 休假？|nǐ xiǎng xià ge yuè yī hào háishi èrshí hào xiūjià?|Cậu muốn nghỉ phép ngày mùng một hay ngày hai mươi tháng sau?",
     "A|一 号。 我 姐姐 结婚， 我 要 回 越南。|yī hào. wǒ jiějie jiéhūn, wǒ yào huí Yuènán.|Mùng một ạ. Chị tôi cưới, tôi phải về Việt Nam.",
     "B|对 我们 公司 来 说， 每 个 月 的 一 号 工作 都 比较 多。 你 愿意 晚 几 天 走 吗？|duì wǒmen gōngsī lái shuō, měi ge yuè de yī hào gōngzuò dōu bǐjiào duō. nǐ yuànyì wǎn jǐ tiān zǒu ma?|Đối với công ty mình mà nói, ngày mùng một tháng nào việc cũng khá nhiều. Cậu có muốn đi muộn vài hôm không?",
     "A|不行， 姐姐 结婚 是 很 重要 的 事情， 我 一定 要 回去。|bù xíng, jiějie jiéhūn shì hěn zhòngyào de shìqing, wǒ yídìng yào huíqu.|Không được ạ, chị tôi cưới là việc rất quan trọng, tôi nhất định phải về.",
     "B|好 吧， 我 为 你 想 个 办法， 让 老张 帮 你 工作 几 天。|hǎo ba, wǒ wèi nǐ xiǎng ge bànfǎ, ràng Lǎo Zhāng bāng nǐ gōngzuò jǐ tiān.|Thôi được, tôi nghĩ cách cho cậu, để anh Trương làm giúp cậu mấy hôm."
    ],
    "qs": [
     {
      "id": "b43-k2-c1",
      "q": "这 个 人 想 哪 天 开始 休假？|zhè ge rén xiǎng nǎ tiān kāishǐ xiūjià?|Người này muốn nghỉ phép từ ngày nào?",
      "o": [
       "下 个 月 一 号|xià ge yuè yī hào",
       "下 个 月 二十 号|xià ge yuè èrshí hào",
       "这 个 月 一 号|zhè ge yuè yī hào"
      ],
      "e": 2,
      "x": {
       "y": "Dòng 2–3: giám đốc hỏi 一号还是二十号, câu trả lời là 一号.",
       "n": [
        "Ngày hai mươi chỉ là lựa chọn giám đốc hỏi.",
        "Dòng 1 nói tháng sau, không phải tháng này."
       ],
       "g": "还是 = hay là (câu hỏi lựa chọn). 休假 = nghỉ phép."
      }
     },
     {
      "id": "b43-k2-c2",
      "q": "这 个 人 为什么 要 回 越南？|zhè ge rén wèishénme yào huí Yuènán?|Vì sao người này phải về Việt Nam?",
      "o": [
       "姐姐 结婚|jiějie jiéhūn",
       "妈妈 生病 了|māma shēngbìng le",
       "去 旅游|qù lǚyóu"
      ],
      "e": 2,
      "x": {
       "y": "Dòng 3: 我姐姐结婚，我要回越南.",
       "n": [
        "Bài không nói mẹ bị ốm.",
        "Người này về dự đám cưới, không phải đi du lịch."
       ],
       "g": "结婚 = kết hôn. 一定要 = nhất định phải (dòng 5)."
      }
     },
     {
      "id": "b43-k2-c3",
      "q": "经理 想 了 什么 办法？|jīnglǐ xiǎng le shénme bànfǎ?|Giám đốc nghĩ ra cách gì?",
      "o": [
       "让 老张 来 帮忙|ràng Lǎo Zhāng lái bāngmáng",
       "晚 几 天 再 走|wǎn jǐ tiān zài zǒu",
       "不 能 休假|bù néng xiūjià"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6: 我为你想个办法，让老张帮你工作几天.",
       "n": [
        "Đi muộn vài hôm là đề nghị trước đó (dòng 4), người này đã nói không được.",
        "Giám đốc đã đồng ý (好吧) và tìm cách giúp."
       ],
       "g": "为 = vì, cho (ai): 为你想个办法. 对…来说 = đối với … mà nói (dòng 4)."
      }
     }
    ]
   },
   {
    "id": "b43-k3",
    "t": "Làm việc ở công ty",
    "hz": "在公司工作的生活",
    "lines": [
     "|这 半 年， 我 在 市 里 的 一 家 公司 工作， 这 是 一 个 很 好 的 机会。|zhè bàn nián, wǒ zài shì li de yì jiā gōngsī gōngzuò, zhè shì yí ge hěn hǎo de jīhuì.|Nửa năm nay, tôi làm việc ở một công ty trong thành phố, đây là một cơ hội rất tốt.",
     "|这 个 城市 很 大， 我 每天 坐 地铁 去 上班。|zhè ge chéngshì hěn dà, wǒ měitiān zuò dìtiě qù shàngbān.|Thành phố này rất lớn, ngày nào tôi cũng đi tàu điện ngầm đi làm.",
     "|我们 办公室 有 五 个 人， 同事 们 都 对 我 很 好。|wǒmen bàngōngshì yǒu wǔ ge rén, tóngshì men dōu duì wǒ hěn hǎo.|Văn phòng chúng tôi có năm người, các đồng nghiệp đều rất tốt với tôi.",
     "|开始 的 时候 我 很 怕 说 汉语， 怕 自己 的 声音 难听。|kāishǐ de shíhou wǒ hěn pà shuō Hànyǔ, pà zìjǐ de shēngyīn nántīng.|Lúc đầu tôi rất sợ nói tiếng Hán, sợ giọng mình khó nghe.",
     "|老张 说， 我们 大家 都 听 得 懂， 你 说 得 很 好。|Lǎo Zhāng shuō, wǒmen dàjiā dōu tīng de dǒng, nǐ shuō de hěn hǎo.|Anh Trương nói: chúng tôi ai cũng nghe hiểu, em nói rất tốt.",
     "|在 这儿 工作， 我 只能 说 汉语， 我 的 汉语 是 在 这儿 提高 的。|zài zhèr gōngzuò, wǒ zhǐ néng shuō Hànyǔ, wǒ de Hànyǔ shì zài zhèr tígāo de.|Làm việc ở đây, tôi chỉ có thể nói tiếng Hán, tiếng Hán của tôi là tiến bộ ở đây.",
     "|下 个 月 我 就 要 离开 了。 我 很 喜欢 这儿 的 生活， 我 会 想 他们 的。|xià ge yuè wǒ jiù yào líkāi le. wǒ hěn xǐhuan zhèr de shēnghuó, wǒ huì xiǎng tāmen de.|Tháng sau tôi sắp rời đi rồi. Tôi rất thích cuộc sống ở đây, tôi sẽ nhớ họ."
    ],
    "qs": [
     {
      "id": "b43-k3-c1",
      "q": "说话 的 人 每天 怎么 去 上班？|shuōhuà de rén měitiān zěnme qù shàngbān?|Người kể đi làm hằng ngày bằng gì?",
      "o": [
       "坐 地铁|zuò dìtiě",
       "骑 自行车|qí zìxíngchē",
       "坐 出租车|zuò chūzūchē"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2: 我每天坐地铁去上班.",
       "n": [
        "Bài không nói đạp xe đi làm.",
        "Bài không nói đi taxi."
       ],
       "g": "城市 = thành phố. 地铁 = tàu điện ngầm. 上班 = đi làm."
      }
     },
     {
      "id": "b43-k3-c2",
      "q": "开始 的 时候 说话 的 人 怕 什么？|kāishǐ de shíhou shuōhuà de rén pà shénme?|Lúc đầu người kể sợ gì?",
      "o": [
       "怕 说 汉语|pà shuō Hànyǔ",
       "怕 坐 地铁|pà zuò dìtiě",
       "怕 同事|pà tóngshì"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4: 开始的时候我很怕说汉语，怕自己的声音难听.",
       "n": [
        "Bài không nói sợ đi tàu điện ngầm.",
        "Đồng nghiệp đều tốt với người kể (dòng 3)."
       ],
       "g": "怕 = sợ. 声音 = giọng, âm thanh. 自己 = bản thân."
      }
     },
     {
      "id": "b43-k3-c3",
      "q": "说话 的 人 的 汉语 是 在 哪儿 提高 的？|shuōhuà de rén de Hànyǔ shì zài nǎr tígāo de?|Tiếng Hán của người kể tiến bộ ở đâu?",
      "o": [
       "在 公司 里|zài gōngsī li",
       "在 学校 里|zài xuéxiào li",
       "在 越南|zài Yuènán"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6: 我的汉语是在这儿提高的; 这儿 là công ty người kể làm việc.",
       "n": [
        "Bài khóa này nói về nơi làm việc, không phải trường học.",
        "Bài không nói học ở Việt Nam."
       ],
       "g": "是…的 nhấn mạnh nơi chốn: 是在这儿提高的. 只能 = chỉ có thể."
      }
     }
    ]
   }
  ]
 },
 "44": {
  "texts": [
   {
    "id": "b44-k1",
    "t": "Bốn mùa ở Bắc Kinh",
    "hz": "北京的四季",
    "lines": [
     "A|你 最 喜欢 北京 的 哪 个 季节？|nǐ zuì xǐhuan Běijīng de nǎ ge jìjié?|Cậu thích mùa nào ở Bắc Kinh nhất?",
     "B|我 最 喜欢 秋天， 秋天 不 冷 不 热， 很 凉快。|wǒ zuì xǐhuan qiūtiān, qiūtiān bù lěng bú rè, hěn liángkuai.|Mình thích mùa thu nhất, mùa thu không lạnh không nóng, rất mát mẻ.",
     "A|我 喜欢 春天， 春天 公园 里 的 花 都 开 了。|wǒ xǐhuan chūntiān, chūntiān gōngyuán li de huā dōu kāi le.|Mình thích mùa xuân, mùa xuân hoa trong công viên đều nở.",
     "B|但是 北京 的 春天 常常 刮 大 风。|dànshì Běijīng de chūntiān chángcháng guā dà fēng.|Nhưng mùa xuân ở Bắc Kinh hay có gió to.",
     "A|夏天 和 冬天 呢？|xiàtiān hé dōngtiān ne?|Còn mùa hè và mùa đông?",
     "B|夏天 太 热， 冬天 太 冷。 我 是 越南 人， 冬天 的 时候 就 想 回家。|xiàtiān tài rè, dōngtiān tài lěng. wǒ shì Yuènán rén, dōngtiān de shíhou jiù xiǎng huíjiā.|Mùa hè quá nóng, mùa đông quá lạnh. Mình là người Việt Nam, mùa đông là chỉ muốn về nhà."
    ],
    "qs": [
     {
      "id": "b44-k1-c1",
      "q": "第 二 个 说话 的 人 最 喜欢 哪 个 季节？|dì èr ge shuōhuà de rén zuì xǐhuan nǎ ge jìjié?|Người nói thứ hai thích mùa nào nhất?",
      "o": [
       "秋天|qiūtiān",
       "春天|chūntiān",
       "冬天|dōngtiān"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2: 我最喜欢秋天.",
       "n": [
        "Mùa xuân là mùa người thứ nhất thích (dòng 3).",
        "Mùa đông quá lạnh, người này chỉ muốn về nhà (dòng 6)."
       ],
       "g": "季节 = mùa. 凉快 = mát mẻ. 不冷不热 = không lạnh không nóng."
      }
     },
     {
      "id": "b44-k1-c2",
      "q": "北京 的 春天 常常 怎么样？|Běijīng de chūntiān chángcháng zěnmeyàng?|Mùa xuân Bắc Kinh thường thế nào?",
      "o": [
       "刮 大 风|guā dà fēng",
       "下 大 雨|xià dà yǔ",
       "很 冷|hěn lěng"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4: 北京的春天常常刮大风.",
       "n": [
        "Bài không nói mùa xuân mưa to.",
        "Rất lạnh là mùa đông (dòng 6)."
       ],
       "g": "刮风 = nổi gió. 花开了 = hoa nở."
      }
     },
     {
      "id": "b44-k1-c3",
      "q": "冬天 的 时候 第 二 个 说话 的 人 想 做 什么？|dōngtiān de shíhou dì èr ge shuōhuà de rén xiǎng zuò shénme?|Mùa đông người nói thứ hai muốn làm gì?",
      "o": [
       "回家|huíjiā",
       "去 公园|qù gōngyuán",
       "去 旅游|qù lǚyóu"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6: 我是越南人，冬天的时候就想回家.",
       "n": [
        "Công viên là chỗ ngắm hoa mùa xuân (dòng 3).",
        "Bài không nói đi du lịch."
       ],
       "g": "……的时候就想… = cứ khi … là muốn …."
      }
     }
    ]
   },
   {
    "id": "b44-k2",
    "t": "Trời mưa rồi",
    "hz": "下雨了",
    "lines": [
     "A|刚才 天气 还 很 好， 现在 突然 下 起 雨 来 了。|gāngcái tiānqì hái hěn hǎo, xiànzài tūrán xià qǐ yǔ lái le.|Vừa nãy trời còn đẹp, bây giờ đột nhiên đổ mưa rồi.",
     "B|你 带 伞 了 吗？|nǐ dài sǎn le ma?|Cậu mang ô chưa?",
     "A|没 带。 我 早上 没 看 新闻， 不 知道 今天 有 雨。|méi dài. wǒ zǎoshang méi kàn xīnwén, bù zhīdào jīntiān yǒu yǔ.|Không mang. Sáng nay mình không xem tin tức, không biết hôm nay có mưa.",
     "B|我 有 两 把 伞， 借 给 你 一 把。|wǒ yǒu liǎng bǎ sǎn, jiè gěi nǐ yì bǎ.|Mình có hai cái ô, cho cậu mượn một cái.",
     "A|谢谢！ 下 这么 大 的 雨， 街 上 一 个 人 也 没有。|xièxie! xià zhème dà de yǔ, jiē shang yí ge rén yě méiyǒu.|Cảm ơn! Mưa to thế này, trên phố không có một ai.",
     "B|或者 我们 在 这儿 等 一会儿， 或者 穿 上 雨衣 走。|huòzhě wǒmen zài zhèr děng yíhuìr, huòzhě chuān shang yǔyī zǒu.|Hoặc là chúng mình đợi ở đây một lát, hoặc là mặc áo mưa vào rồi đi."
    ],
    "qs": [
     {
      "id": "b44-k2-c1",
      "q": "现在 天气 怎么样？|xiànzài tiānqì zěnmeyàng?|Bây giờ thời tiết thế nào?",
      "o": [
       "突然 下 起 雨 来 了|tūrán xià qǐ yǔ lái le",
       "天气 很 好|tiānqì hěn hǎo",
       "刮 大 风|guā dà fēng"
      ],
      "e": 0,
      "x": {
       "y": "Dòng 1: 刚才天气还很好，现在突然下起雨来了.",
       "n": [
        "Thời tiết đẹp là lúc nãy (刚才), không phải bây giờ.",
        "Bài không nói có gió."
       ],
       "g": "下起雨来 = bắt đầu mưa (起来 chỉ bắt đầu). 刚才 = vừa nãy."
      }
     },
     {
      "id": "b44-k2-c2",
      "q": "为什么 没 带 伞？|wèishénme méi dài sǎn?|Vì sao không mang ô?",
      "o": [
       "不 知道 今天 有 雨|bù zhīdào jīntiān yǒu yǔ",
       "伞 借 给 别人 了|sǎn jiè gěi biérén le",
       "伞 坏 了|sǎn huài le"
      ],
      "e": 2,
      "x": {
       "y": "Dòng 3: 我早上没看新闻，不知道今天有雨.",
       "n": [
        "Người cho mượn ô là người kia (dòng 4).",
        "Bài không nói ô bị hỏng."
       ],
       "g": "伞 = cái ô. 把 = lượng từ của ô: 两把伞. 借给 = cho mượn."
      }
     },
     {
      "id": "b44-k2-c3",
      "q": "他们 有 什么 办法？|tāmen yǒu shénme bànfǎ?|Họ có cách gì?",
      "o": [
       "在 这儿 等 一会儿， 或者 穿 雨衣 走|zài zhèr děng yíhuìr, huòzhě chuān yǔyī zǒu",
       "坐 出租车 回家|zuò chūzūchē huíjiā",
       "去 商店 买 伞|qù shāngdiàn mǎi sǎn"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6: 或者我们在这儿等一会儿，或者穿上雨衣走.",
       "n": [
        "Bài không nói đi taxi.",
        "Không cần mua ô vì một người có hai cái (dòng 4)."
       ],
       "g": "或者…，或者… = hoặc…, hoặc…. 雨衣 = áo mưa."
      }
     }
    ]
   },
   {
    "id": "b44-k3",
    "t": "Thời tiết thay đổi",
    "hz": "天气的变化",
    "lines": [
     "|中国 很 大， 每 个 地方 的 天气 都 不 一样， 变化 也 很 大。|Zhōngguó hěn dà, měi ge dìfang de tiānqì dōu bù yíyàng, biànhuà yě hěn dà.|Trung Quốc rất rộng, thời tiết mỗi nơi đều khác nhau, thay đổi cũng rất lớn.",
     "|东北 的 冬天 非常 冷， 很 多 水 都 变成 了 冰， 船 也 不 能 走 了。|dōngběi de dōngtiān fēicháng lěng, hěn duō shuǐ dōu biànchéng le bīng, chuán yě bù néng zǒu le.|Mùa đông vùng đông bắc rất lạnh, nhiều nơi nước biến thành băng, thuyền cũng không đi được.",
     "|东南 和 西南 的 很 多 地方， 冬天 也 不 太 冷， 草 还是 绿色 的。|dōngnán hé xīnán de hěn duō dìfang, dōngtiān yě bú tài lěng, cǎo háishi lǜsè de.|Nhiều nơi ở đông nam và tây nam, mùa đông cũng không lạnh lắm, cỏ vẫn xanh.",
     "|北京 有 四季， 秋天 的 时候， 树 上 的 叶子 变成 了 黄色。|Běijīng yǒu sìjì, qiūtiān de shíhou, shù shang de yèzi biànchéng le huángsè.|Bắc Kinh có bốn mùa, vào mùa thu, lá trên cây chuyển thành màu vàng.",
     "|我 每天 都 关注 天气， 工作日 早上 出门 以前 一定 在 手机 上 看 一下儿。|wǒ měitiān dōu guānzhù tiānqì, gōngzuòrì zǎoshang chūmén yǐqián yídìng zài shǒujī shang kàn yíxiàr.|Ngày nào tôi cũng theo dõi tin thời tiết, sáng ngày làm việc trước khi ra khỏi nhà nhất định phải xem một chút.",
     "|在 北京 住 了 两 年， 我 也 喜欢 上 了 这儿 的 秋天。|zài Běijīng zhù le liǎng nián, wǒ yě xǐhuan shang le zhèr de qiūtiān.|Sống ở Bắc Kinh hai năm, tôi cũng đã thích mùa thu ở đây.",
     "|春天 来 了， 公园 里 的 树 都 开花 了， 天气 也 热 起来 了。|chūntiān lái le, gōngyuán li de shù dōu kāihuā le, tiānqì yě rè qǐlái le.|Mùa xuân đến rồi, cây trong công viên đều ra hoa, trời cũng nóng dần lên."
    ],
    "qs": [
     {
      "id": "b44-k3-c1",
      "q": "东北 的 冬天 怎么样？|dōngběi de dōngtiān zěnmeyàng?|Mùa đông vùng đông bắc thế nào?",
      "o": [
       "非常 冷， 水 变成 了 冰|fēicháng lěng, shuǐ biànchéng le bīng",
       "不 太 冷， 草 是 绿色 的|bú tài lěng, cǎo shì lǜsè de",
       "常常 下 雨|chángcháng xià yǔ"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2: 东北的冬天非常冷，很多水都变成了冰.",
       "n": [
        "Cỏ xanh, không lạnh lắm là đông nam và tây nam (dòng 3).",
        "Bài không nói đông bắc hay mưa."
       ],
       "g": "变成 = biến thành. 冰 = băng. 船 = thuyền."
      }
     },
     {
      "id": "b44-k3-c2",
      "q": "北京 秋天 树 上 的 叶子 变成 了 什么 颜色？|Běijīng qiūtiān shù shang de yèzi biànchéng le shénme yánsè?|Mùa thu ở Bắc Kinh lá cây chuyển thành màu gì?",
      "o": [
       "黄色|huángsè",
       "绿色|lǜsè",
       "红色|hóngsè"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4: 树上的叶子变成了黄色.",
       "n": [
        "Màu xanh là cỏ ở phương nam mùa đông (dòng 3).",
        "Bài nói màu vàng, không phải đỏ."
       ],
       "g": "叶子 = lá. 四季 = bốn mùa."
      }
     },
     {
      "id": "b44-k3-c3",
      "q": "说话 的 人 什么 时候 一定 看 天气？|shuōhuà de rén shénme shíhou yídìng kàn tiānqì?|Người kể nhất định xem thời tiết khi nào?",
      "o": [
       "工作日 早上 出门 以前|gōngzuòrì zǎoshang chūmén yǐqián",
       "星期 天 晚上|xīngqī tiān wǎnshang",
       "回家 以后|huíjiā yǐhòu"
      ],
      "e": 4,
      "x": {
       "y": "Dòng 5: 工作日早上出门以前一定在手机上看一下儿.",
       "n": [
        "Bài nói ngày làm việc, không phải tối chủ nhật.",
        "Bài nói trước khi ra khỏi nhà, không phải sau khi về."
       ],
       "g": "工作日 = ngày làm việc. 关注 = theo dõi, quan tâm. 以前 = trước khi."
      }
     }
    ]
   }
  ]
 },
 "45": {
  "texts": [
   {
    "id": "b45-k1",
    "t": "Hàng xóm mới",
    "hz": "新邻居",
    "lines": [
     "A|听说 你 家 来 了 新 邻居？|tīngshuō nǐ jiā lái le xīn línjū?|Nghe nói nhà cậu có hàng xóm mới à?",
     "B|对， 是 一 对 夫妻， 来自 英国。|duì, shì yí duì fūqī, láizì Yīngguó.|Đúng, là một cặp vợ chồng, đến từ nước Anh.",
     "A|他们 是 做 什么 的？|tāmen shì zuò shénme de?|Họ làm nghề gì?",
     "B|丈夫 是 画家， 他 爱人 在 大学 工作。|zhàngfu shì huàjiā, tā àirén zài dàxué gōngzuò.|Người chồng là họa sĩ, vợ anh ấy làm việc ở trường đại học.",
     "A|他们 会 说 汉语 吗？|tāmen huì shuō Hànyǔ ma?|Họ có biết nói tiếng Hán không?",
     "B|会 一点儿。 他们 说， 东方 和 西方 的 文化 很 不同， 他们 想 多 学习 中国 文化。|huì yìdiǎnr. tāmen shuō, dōngfāng hé xīfāng de wénhuà hěn bùtóng, tāmen xiǎng duō xuéxí Zhōngguó wénhuà.|Biết một chút. Họ nói văn hóa phương Đông và phương Tây rất khác nhau, họ muốn học văn hóa Trung Quốc nhiều hơn.",
     "A|有 时间 的话， 你 就 请 他们 来 家 里 做客 吧。|yǒu shíjiān dehuà, nǐ jiù qǐng tāmen lái jiā li zuòkè ba.|Nếu có thời gian thì cậu mời họ đến nhà chơi đi."
    ],
    "qs": [
     {
      "id": "b45-k1-c1",
      "q": "新 邻居 是 哪 国 人？|xīn línjū shì nǎ guó rén?|Hàng xóm mới là người nước nào?",
      "o": [
       "英国 人|Yīngguó rén",
       "中国 人|Zhōngguó rén",
       "越南 人|Yuènán rén"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2: 是一对夫妻，来自英国.",
       "n": [
        "Họ muốn học văn hóa Trung Quốc (dòng 6), nên không phải người Trung Quốc.",
        "Bài không nhắc Việt Nam."
       ],
       "g": "来自 = đến từ. 夫妻 = vợ chồng. 对 = đôi, cặp (lượng từ)."
      }
     },
     {
      "id": "b45-k1-c2",
      "q": "丈夫 是 做 什么 的？|zhàngfu shì zuò shénme de?|Người chồng làm nghề gì?",
      "o": [
       "画家|huàjiā",
       "大学 老师|dàxué lǎoshī",
       "医生|yīshēng"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4: 丈夫是画家.",
       "n": [
        "Người làm ở trường đại học là vợ (他爱人), không phải chồng.",
        "Bài không nhắc bác sĩ."
       ],
       "g": "画家 = họa sĩ. 爱人 = vợ hoặc chồng. 做什么的 = làm nghề gì."
      }
     },
     {
      "id": "b45-k1-c3",
      "q": "他们 为什么 想 多 学习 中国 文化？|tāmen wèishénme xiǎng duō xuéxí Zhōngguó wénhuà?|Vì sao họ muốn học nhiều văn hóa Trung Quốc?",
      "o": [
       "东方 和 西方 的 文化 很 不同|dōngfāng hé xīfāng de wénhuà hěn bùtóng",
       "他们 不 会 说 汉语|tāmen bú huì shuō Hànyǔ",
       "他们 要 在 大学 工作|tāmen yào zài dàxué gōngzuò"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6: 东方和西方的文化很不同，他们想多学习中国文化.",
       "n": [
        "Họ biết một chút tiếng Hán (会一点儿).",
        "Bài không nói vì công việc."
       ],
       "g": "东方 = phương Đông, 西方 = phương Tây. ……的话，就… = nếu … thì … (dòng 7)."
      }
     }
    ]
   },
   {
    "id": "b45-k2",
    "t": "Đến nhà chơi",
    "hz": "做客",
    "lines": [
     "A|欢迎 欢迎！ 请 进。|huānyíng huānyíng! qǐng jìn.|Chào mừng, chào mừng! Mời vào.",
     "B|谢谢！ 这 是 我们 带 来 的 礼物， 是 英国 的 酒。|xièxie! zhè shì wǒmen dài lái de lǐwù, shì Yīngguó de jiǔ.|Cảm ơn! Đây là quà chúng tôi mang đến, là rượu của Anh.",
     "A|你们 太 客气 了。 快 坐， 菜 马上 就 好。|nǐmen tài kèqi le. kuài zuò, cài mǎshàng jiù hǎo.|Các bạn khách sáo quá. Mau ngồi đi, đồ ăn sắp xong rồi.",
     "B|这 盘 鱼 真 好吃！ 是 怎么 做 的？|zhè pán yú zhēn hǎochī! shì zěnme zuò de?|Đĩa cá này ngon thật! Làm thế nào vậy?",
     "A|做法 很 简单， 我 可以 教 你。 再 加 一点儿 糖 就 更 好吃 了。|zuòfǎ hěn jiǎndān, wǒ kěyǐ jiāo nǐ. zài jiā yìdiǎnr táng jiù gèng hǎochī le.|Cách làm rất đơn giản, tôi có thể dạy bạn. Thêm chút đường nữa thì còn ngon hơn.",
     "B|你们 中国 人 请客 都 做 这么 多 菜 吗？|nǐmen Zhōngguó rén qǐngkè dōu zuò zhème duō cài ma?|Người Trung Quốc các bạn mời khách đều nấu nhiều món thế này à?",
     "A|是 啊， 客人 来 了， 我们 要 多 做 一些 菜。 你们 放心 吃 吧！|shì a, kèrén lái le, wǒmen yào duō zuò yìxiē cài. nǐmen fàngxīn chī ba!|Đúng vậy, khách đến thì chúng tôi phải nấu nhiều món một chút. Các bạn cứ yên tâm ăn đi!"
    ],
    "qs": [
     {
      "id": "b45-k2-c1",
      "q": "客人 带 来 了 什么 礼物？|kèrén dài lái le shénme lǐwù?|Khách mang quà gì đến?",
      "o": [
       "英国 的 酒|Yīngguó de jiǔ",
       "一 盘 鱼|yì pán yú",
       "一些 糖|yìxiē táng"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2: 这是我们带来的礼物，是英国的酒.",
       "n": [
        "Đĩa cá là món chủ nhà nấu (dòng 4).",
        "Đường là gia vị trong cách nấu (dòng 5)."
       ],
       "g": "礼物 = quà. 客气 = khách sáo: 你们太客气了."
      }
     },
     {
      "id": "b45-k2-c2",
      "q": "怎么 做 鱼 会 更 好吃？|zěnme zuò yú huì gèng hǎochī?|Làm cá thế nào sẽ ngon hơn?",
      "o": [
       "再 加 一点儿 糖|zài jiā yìdiǎnr táng",
       "多 放 一点儿 酒|duō fàng yìdiǎnr jiǔ",
       "多 做 一会儿|duō zuò yíhuìr"
      ],
      "e": 4,
      "x": {
       "y": "Dòng 5: 再加一点儿糖就更好吃了.",
       "n": [
        "Rượu là quà, không phải cách nấu cá.",
        "Bài không nói nấu lâu hơn."
       ],
       "g": "做法 = cách làm. 加 = thêm. 再…就更…了 = thêm … thì càng …."
      }
     },
     {
      "id": "b45-k2-c3",
      "q": "中国 人 请客 的 时候 怎么样？|Zhōngguó rén qǐngkè de shíhou zěnmeyàng?|Người Trung Quốc khi mời khách thì thế nào?",
      "o": [
       "要 多 做 一些 菜|yào duō zuò yìxiē cài",
       "只 做 一 个 菜|zhǐ zuò yí ge cài",
       "去 饭馆 吃|qù fànguǎn chī"
      ],
      "e": 6,
      "x": {
       "y": "Dòng 6–7: khách hỏi có phải luôn nấu nhiều món không, chủ nhà nói 客人来了，我们要多做一些菜.",
       "n": [
        "Bàn có rất nhiều món, không phải một.",
        "Họ ăn ở nhà, không đi nhà hàng."
       ],
       "g": "请客 = mời khách. 客人 = khách. 放心 = yên tâm."
      }
     }
    ]
   },
   {
    "id": "b45-k3",
    "t": "Buổi tối vui vẻ",
    "hz": "一个快乐的晚上",
    "lines": [
     "|上 个 星期， 我们 请 邻居 来 家 里 吃 晚饭。|shàng ge xīngqī, wǒmen qǐng línjū lái jiā li chī wǎnfàn.|Tuần trước, chúng tôi mời hàng xóm đến nhà ăn tối.",
     "|妈妈 和 她 的 姐妹 做 了 很 多 菜， 桌子 上 放 了 很 多 盘子。|māma hé tā de jiěmèi zuò le hěn duō cài, zhuōzi shang fàng le hěn duō pánzi.|Mẹ và các chị em của mẹ nấu rất nhiều món, trên bàn bày rất nhiều đĩa.",
     "|我们 边 吃 边 聊天儿， 像 开 了 一 个 小 晚会。|wǒmen biān chī biān liáotiānr, xiàng kāi le yí ge xiǎo wǎnhuì.|Chúng tôi vừa ăn vừa trò chuyện, giống như mở một buổi liên hoan nhỏ.",
     "|英国 邻居 说， 中国 北方 人 喜欢 吃 面， 南方 人 喜欢 吃 米饭， 他 都 喜欢。|Yīngguó línjū shuō, Zhōngguó běifāng rén xǐhuan chī miàn, nánfāng rén xǐhuan chī mǐfàn, tā dōu xǐhuan.|Người hàng xóm người Anh nói, người miền Bắc Trung Quốc thích ăn mì, người miền Nam thích ăn cơm, anh ấy đều thích cả.",
     "|他们 一直 坐 着 聊天儿， 直到 晚上 十 点 才 回家。|tāmen yìzhí zuòzhe liáotiānr, zhídào wǎnshang shí diǎn cái huíjiā.|Họ ngồi trò chuyện mãi đến mười giờ tối mới về.",
     "|那 天 晚上 我 感到 很 快乐， 有 好 邻居 真 好。|nà tiān wǎnshang wǒ gǎndào hěn kuàilè, yǒu hǎo línjū zhēn hǎo.|Tối hôm đó tôi cảm thấy rất vui, có hàng xóm tốt thật tuyệt."
    ],
    "qs": [
     {
      "id": "b45-k3-c1",
      "q": "谁 做 了 很 多 菜？|shéi zuò le hěn duō cài?|Ai nấu nhiều món?",
      "o": [
       "妈妈 和 她 的 姐妹|māma hé tā de jiěmèi",
       "英国 邻居|Yīngguó línjū",
       "说话 的 人|shuōhuà de rén"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2: 妈妈和她的姐妹做了很多菜.",
       "n": [
        "Hàng xóm người Anh là khách được mời.",
        "Người kể không nói mình nấu."
       ],
       "g": "姐妹 = chị em gái. 盘子 = cái đĩa."
      }
     },
     {
      "id": "b45-k3-c2",
      "q": "英国 邻居 喜欢 吃 什么？|Yīngguó línjū xǐhuan chī shénme?|Người hàng xóm người Anh thích ăn gì?",
      "o": [
       "面 和 米饭 都 喜欢|miàn hé mǐfàn dōu xǐhuan",
       "只 喜欢 吃 面|zhǐ xǐhuan chī miàn",
       "只 喜欢 吃 米饭|zhǐ xǐhuan chī mǐfàn"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4: 北方人喜欢吃面，南方人喜欢吃米饭，他都喜欢.",
       "n": [
        "Mì là món người miền Bắc thích; anh ấy thích cả hai.",
        "Cơm là món người miền Nam thích; anh ấy thích cả hai."
       ],
       "g": "北方 = miền Bắc, 南方 = miền Nam. 都 = đều (cả hai)."
      }
     },
     {
      "id": "b45-k3-c3",
      "q": "邻居 什么 时候 回家 的？|línjū shénme shíhou huíjiā de?|Hàng xóm về nhà lúc nào?",
      "o": [
       "晚上 十 点 才 回家|wǎnshang shí diǎn cái huíjiā",
       "吃 完 饭 就 回家 了|chī wán fàn jiù huíjiā le",
       "八 点|bā diǎn"
      ],
      "e": 4,
      "x": {
       "y": "Dòng 5: 他们一直坐着聊天儿，直到晚上十点才回家.",
       "n": [
        "Họ ngồi đến mười giờ, không về ngay sau khi ăn.",
        "Bài nói mười giờ, không phải tám giờ."
       ],
       "g": "直到 = mãi đến. 才 = mới (muộn). 感到 = cảm thấy (dòng 6)."
      }
     }
    ]
   }
  ]
 },
 "46": {
  "texts": [
   {
    "id": "b46-k1",
    "t": "Từ điển bị mượn mất rồi",
    "hz": "词典被借走了",
    "lines": [
     "A|你 看见 我 的 词典 了 吗？|nǐ kànjiàn wǒ de cídiǎn le ma?|Cậu có thấy từ điển của mình không?",
     "B|你 的 词典 被 大明 借 走 了。|nǐ de cídiǎn bèi Dàmíng jiè zǒu le.|Từ điển của cậu bị Đại Minh mượn đi rồi.",
     "A|怎么办？ 明天 第 一 节 课 就 要 用。|zěnme bàn? míngtiān dì yī jié kè jiù yào yòng.|Làm sao bây giờ? Tiết đầu tiên ngày mai đã phải dùng.",
     "B|没事儿， 你 用 手机 上 的 电子书 吧， 或者 去 图书馆 借 一 本。|méi shìr, nǐ yòng shǒujī shang de diànzǐshū ba, huòzhě qù túshūguǎn jiè yì běn.|Không sao, cậu dùng sách điện tử trên điện thoại đi, hoặc đến thư viện mượn một quyển.",
     "A|我 不 习惯 用 电子书。 我 先 给 大明 打 个 电话， 然后 再 去 图书馆。|wǒ bù xíguàn yòng diànzǐshū. wǒ xiān gěi Dàmíng dǎ ge diànhuà, ránhòu zài qù túshūguǎn.|Mình không quen dùng sách điện tử. Mình gọi cho Đại Minh trước, sau đó mới đến thư viện.",
     "B|这 有 什么！ 别 着急。|zhè yǒu shénme! bié zháojí.|Có gì đâu! Đừng sốt ruột."
    ],
    "qs": [
     {
      "id": "b46-k1-c1",
      "q": "词典 在 哪儿？|cídiǎn zài nǎr?|Từ điển ở đâu?",
      "o": [
       "被 大明 借 走 了|bèi Dàmíng jiè zǒu le",
       "在 图书馆|zài túshūguǎn",
       "丢 了|diū le"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2: 你的词典被大明借走了.",
       "n": [
        "Thư viện là nơi định đến mượn quyển khác.",
        "Từ điển không mất, mà bị Đại Minh mượn."
       ],
       "g": "Câu chữ 被: 词典被大明借走了 = từ điển bị Đại Minh mượn đi."
      }
     },
     {
      "id": "b46-k1-c2",
      "q": "为什么 着急？|wèishénme zháojí?|Vì sao sốt ruột?",
      "o": [
       "明天 第 一 节 课 就 要 用|míngtiān dì yī jié kè jiù yào yòng",
       "今天 有 考试|jīntiān yǒu kǎoshì",
       "图书馆 关 门 了|túshūguǎn guān mén le"
      ],
      "e": 2,
      "x": {
       "y": "Dòng 3: 明天第一节课就要用.",
       "n": [
        "Bài không nói hôm nay thi.",
        "Bài không nói thư viện đóng cửa."
       ],
       "g": "节 = tiết (lượng từ của tiết học). 怎么办 = làm sao bây giờ."
      }
     },
     {
      "id": "b46-k1-c3",
      "q": "没 词典 的 人 打算 先 做 什么？|méi cídiǎn de rén dǎsuan xiān zuò shénme?|Người không có từ điển định làm gì trước?",
      "o": [
       "给 大明 打 电话|gěi Dàmíng dǎ diànhuà",
       "去 图书馆|qù túshūguǎn",
       "用 电子书|yòng diànzǐshū"
      ],
      "e": 4,
      "x": {
       "y": "Dòng 5: 我先给大明打个电话，然后再去图书馆.",
       "n": [
        "Đi thư viện là việc làm sau (然后).",
        "Người này không quen dùng sách điện tử."
       ],
       "g": "先…然后再… = trước tiên…, sau đó mới…. 电子书 = sách điện tử."
      }
     }
    ]
   },
   {
    "id": "b46-k2",
    "t": "Tiết mục văn nghệ",
    "hz": "表演节目",
    "lines": [
     "A|下 个 月 学校 有 新年 晚会， 我们 班级 要 表演 一 个 节目。|xià ge yuè xuéxiào yǒu xīnnián wǎnhuì, wǒmen bānjí yào biǎoyǎn yí ge jiémù.|Tháng sau trường có dạ hội năm mới, lớp chúng mình phải biểu diễn một tiết mục.",
     "B|表演 什么？ 唱歌 还是 跳舞？|biǎoyǎn shénme? chànggē háishi tiàowǔ?|Biểu diễn gì? Hát hay nhảy?",
     "A|我 想 讲 一 个 中国 故事。 留学生 讲 中国 故事， 一定 很 有意思。|wǒ xiǎng jiǎng yí ge Zhōngguó gùshi. liúxuéshēng jiǎng Zhōngguó gùshi, yídìng hěn yǒu yìsi.|Mình muốn kể một câu chuyện Trung Quốc. Lưu học sinh kể chuyện Trung Quốc chắc chắn rất thú vị.",
     "B|在 校长 面前 讲？ 我 会 紧张 的。|zài xiàozhǎng miànqián jiǎng? wǒ huì jǐnzhāng de.|Kể trước mặt hiệu trưởng à? Mình sẽ hồi hộp đấy.",
     "A|紧张 什么！ 我 相信 你 能 讲 好。|jǐnzhāng shénme! wǒ xiāngxìn nǐ néng jiǎng hǎo.|Hồi hộp gì chứ! Mình tin cậu kể hay được.",
     "B|好 吧。 我们 先 在 网站 上 看 一下儿 视频， 然后 再 练习。|hǎo ba. wǒmen xiān zài wǎngzhàn shang kàn yíxiàr shìpín, ránhòu zài liànxí.|Thôi được. Chúng mình xem video trên trang web trước, sau đó mới luyện tập."
    ],
    "qs": [
     {
      "id": "b46-k2-c1",
      "q": "新年 晚会 上 班级 要 做 什么？|xīnnián wǎnhuì shang bānjí yào zuò shénme?|Ở dạ hội năm mới lớp sẽ làm gì?",
      "o": [
       "表演 一 个 节目|biǎoyǎn yí ge jiémù",
       "看 一 个 视频|kàn yí ge shìpín",
       "请 校长 唱歌|qǐng xiàozhǎng chànggē"
      ],
      "e": 0,
      "x": {
       "y": "Dòng 1: 我们班级要表演一个节目.",
       "n": [
        "Video là thứ xem để luyện tập (dòng 6).",
        "Bài không nói mời hiệu trưởng hát."
       ],
       "g": "表演 = biểu diễn. 节目 = tiết mục. 班级 = lớp."
      }
     },
     {
      "id": "b46-k2-c2",
      "q": "第 一 个 说话 的 人 想 表演 什么？|dì yī ge shuōhuà de rén xiǎng biǎoyǎn shénme?|Người nói thứ nhất muốn diễn gì?",
      "o": [
       "讲 一 个 中国 故事|jiǎng yí ge Zhōngguó gùshi",
       "唱歌|chànggē",
       "跳舞|tiàowǔ"
      ],
      "e": 2,
      "x": {
       "y": "Dòng 3: 我想讲一个中国故事.",
       "n": [
        "Hát chỉ là gợi ý trong câu hỏi của người kia (dòng 2).",
        "Nhảy cũng chỉ là gợi ý trong câu hỏi (dòng 2)."
       ],
       "g": "讲故事 = kể chuyện. 留学生 = du học sinh."
      }
     },
     {
      "id": "b46-k2-c3",
      "q": "为什么 第 二 个 说话 的 人 会 紧张？|wèishénme dì èr ge shuōhuà de rén huì jǐnzhāng?|Vì sao người nói thứ hai sẽ hồi hộp?",
      "o": [
       "要 在 校长 面前 讲|yào zài xiàozhǎng miànqián jiǎng",
       "不 会 讲 汉语|bú huì jiǎng Hànyǔ",
       "没有 时间 练习|méiyǒu shíjiān liànxí"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4: 在校长面前讲？我会紧张的.",
       "n": [
        "Bài không nói người này không biết tiếng Hán.",
        "Họ có kế hoạch luyện tập (dòng 6)."
       ],
       "g": "面前 = trước mặt. 紧张什么！ = hồi hộp gì chứ (câu phản vấn, dòng 5). 相信 = tin."
      }
     }
    ]
   },
   {
    "id": "b46-k3",
    "t": "Đọc báo",
    "hz": "看报纸",
    "lines": [
     "|我 爷爷 每天 早上 都 看 报纸。|wǒ yéye měitiān zǎoshang dōu kàn bàozhǐ.|Ông tôi sáng nào cũng đọc báo.",
     "|他 说， 报纸 上 有 很 多 名人 的 故事， 也 有 很 多 新闻。|tā shuō, bàozhǐ shang yǒu hěn duō míngrén de gùshi, yě yǒu hěn duō xīnwén.|Ông nói trên báo có nhiều câu chuyện về người nổi tiếng, cũng có nhiều tin tức.",
     "|我 喜欢 在 手机 上 看 新闻， 网站 上 的 新闻 更 多、 更 快。|wǒ xǐhuan zài shǒujī shang kàn xīnwén, wǎngzhàn shang de xīnwén gèng duō, gèng kuài.|Tôi thích đọc tin trên điện thoại, tin trên trang web nhiều hơn, nhanh hơn.",
     "|但是 爷爷 不 相信 网上 的 新闻。|dànshì yéye bù xiāngxìn wǎngshàng de xīnwén.|Nhưng ông không tin tin tức trên mạng.",
     "|有 一 天， 爷爷 的 报纸 被 风 刮 走 了， 他 很 不 高兴。|yǒu yì tiān, yéye de bàozhǐ bèi fēng guā zǒu le, tā hěn bù gāoxìng.|Có một hôm, tờ báo của ông bị gió thổi bay mất, ông rất không vui.",
     "|我 先 帮 他 找 了 找， 然后 用 手机 给 他 看 了 一样 的 新闻。|wǒ xiān bāng tā zhǎo le zhǎo, ránhòu yòng shǒujī gěi tā kàn le yíyàng de xīnwén.|Tôi giúp ông tìm trước, sau đó dùng điện thoại cho ông xem tin tức giống vậy."
    ],
    "qs": [
     {
      "id": "b46-k3-c1",
      "q": "爷爷 每天 早上 做 什么？|yéye měitiān zǎoshang zuò shénme?|Ông nội mỗi sáng làm gì?",
      "o": [
       "看 报纸|kàn bàozhǐ",
       "用 手机 看 新闻|yòng shǒujī kàn xīnwén",
       "去 网站 上 看 视频|qù wǎngzhàn shang kàn shìpín"
      ],
      "e": 0,
      "x": {
       "y": "Dòng 1: 我爷爷每天早上都看报纸.",
       "n": [
        "Xem tin bằng điện thoại là thói quen của người kể (dòng 3).",
        "Bài không nói ông xem video."
       ],
       "g": "报纸 = báo giấy. 名人 = người nổi tiếng."
      }
     },
     {
      "id": "b46-k3-c2",
      "q": "爷爷 的 报纸 怎么 了？|yéye de bàozhǐ zěnme le?|Tờ báo của ông làm sao?",
      "o": [
       "被 风 刮 走 了|bèi fēng guā zǒu le",
       "被 说话 的 人 拿 走 了|bèi shuōhuà de rén ná zǒu le",
       "被 爷爷 丢 了|bèi yéye diū le"
      ],
      "e": 4,
      "x": {
       "y": "Dòng 5: 爷爷的报纸被风刮走了.",
       "n": [
        "Bài không nói người kể lấy báo.",
        "Báo bị gió thổi bay, không phải ông làm mất."
       ],
       "g": "Câu chữ 被: 报纸被风刮走了 = tờ báo bị gió thổi bay."
      }
     },
     {
      "id": "b46-k3-c3",
      "q": "说话 的 人 最后 怎么 帮 爷爷？|shuōhuà de rén zuìhòu zěnme bāng yéye?|Cuối cùng người kể giúp ông thế nào?",
      "o": [
       "用 手机 给 爷爷 看 一样 的 新闻|yòng shǒujī gěi yéye kàn yíyàng de xīnwén",
       "给 爷爷 买 了 新 报纸|gěi yéye mǎi le xīn bàozhǐ",
       "找到 了 那 张 报纸|zhǎodào le nà zhāng bàozhǐ"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6: 先帮他找了找，然后用手机给他看了一样的新闻.",
       "n": [
        "Bài không nói mua báo mới.",
        "找了找 chỉ là tìm thử; bài không nói tìm thấy."
       ],
       "g": "找了找 = tìm thử một chút (lặp động từ). 一样 = giống nhau."
      }
     }
    ]
   }
  ]
 },
 "47": {
  "texts": [
   {
    "id": "b47-k1",
    "t": "Bạn người Nam Kinh",
    "hz": "我的南京朋友",
    "lines": [
     "A|小文， 放假 的 时候 你 有 什么 打算？|Xiǎo Wén, fàngjià de shíhou nǐ yǒu shénme dǎsuan?|Tiểu Văn, kỳ nghỉ cậu có dự định gì?",
     "B|我 要 去 南京， 我 的 朋友 是 南京 人。|wǒ yào qù Nánjīng, wǒ de péngyou shì Nánjīng rén.|Mình sẽ đi Nam Kinh, bạn mình là người Nam Kinh.",
     "A|南京 有 很 多 有名 的 景点， 游客 也 很 多。|Nánjīng yǒu hěn duō yǒumíng de jǐngdiǎn, yóukè yě hěn duō.|Nam Kinh có nhiều điểm tham quan nổi tiếng, du khách cũng rất đông.",
     "B|在 我 朋友 看来， 平时 去 比较 好， 放假 的 时候 人 太 多。|zài wǒ péngyou kànlái, píngshí qù bǐjiào hǎo, fàngjià de shíhou rén tài duō.|Theo bạn mình thì đi ngày thường tốt hơn, kỳ nghỉ đông người quá.",
     "A|可是 你 平时 要 上课 啊。|kěshì nǐ píngshí yào shàngkè a.|Nhưng ngày thường cậu phải đi học mà.",
     "B|是 啊， 所以 只能 放假 的 时候 去。|shì a, suǒyǐ zhǐ néng fàngjià de shíhou qù.|Đúng thế, nên chỉ có thể đi vào kỳ nghỉ."
    ],
    "qs": [
     {
      "id": "b47-k1-c1",
      "q": "小文 放假 的 时候 打算 去 哪儿？|Xiǎo Wén fàngjià de shíhou dǎsuan qù nǎr?|Kỳ nghỉ Tiểu Văn định đi đâu?",
      "o": [
       "南京|Nánjīng",
       "北京|Běijīng",
       "西北|xīběi"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2: 我要去南京，我的朋友是南京人.",
       "n": [
        "Bài không nói đi Bắc Kinh.",
        "Tây bắc là chuyến đi trong bài khóa 3, của người kể khác."
       ],
       "g": "打算 = dự định. 景点 = điểm tham quan. 游客 = du khách."
      }
     },
     {
      "id": "b47-k1-c2",
      "q": "小文 的 朋友 觉得 什么 时候 去 比较 好？|Xiǎo Wén de péngyou juéde shénme shíhou qù bǐjiào hǎo?|Bạn Tiểu Văn cho rằng đi lúc nào thì tốt hơn?",
      "o": [
       "平时|píngshí",
       "放假 的 时候|fàngjià de shíhou",
       "晚上|wǎnshang"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4: 在我朋友看来，平时去比较好.",
       "n": [
        "Kỳ nghỉ đông người quá (dòng 4).",
        "Bài không nói đi buổi tối."
       ],
       "g": "在…看来 = theo … thì. 平时 = ngày thường."
      }
     },
     {
      "id": "b47-k1-c3",
      "q": "小文 为什么 只能 放假 的 时候 去？|Xiǎo Wén wèishénme zhǐ néng fàngjià de shíhou qù?|Vì sao Tiểu Văn chỉ có thể đi vào kỳ nghỉ?",
      "o": [
       "平时 要 上课|píngshí yào shàngkè",
       "放假 的 时候 人 少|fàngjià de shíhou rén shǎo",
       "朋友 平时 很 忙|péngyou píngshí hěn máng"
      ],
      "e": 4,
      "x": {
       "y": "Dòng 5–6: 可是你平时要上课啊。——是啊，所以只能放假的时候去.",
       "n": [
        "Dòng 4 nói kỳ nghỉ đông người.",
        "Bài không nói người bạn bận."
       ],
       "g": "可是 = nhưng. 所以 = cho nên."
      }
     }
    ]
   },
   {
    "id": "b47-k2",
    "t": "Gặp nhau ở Nam Kinh",
    "hz": "在南京遇见老同学",
    "lines": [
     "A|真 没 想 到 在 这儿 遇见 你！|zhēn méi xiǎng dào zài zhèr yùjiàn nǐ!|Thật không ngờ gặp cậu ở đây!",
     "B|我 来 南京 玩儿。 你 怎么 也 在 这儿？|wǒ lái Nánjīng wánr. nǐ zěnme yě zài zhèr?|Mình đến Nam Kinh chơi. Sao cậu cũng ở đây?",
     "A|我 在 附近 的 一 所 大学 学习， 已经 来 了 一 年 多 了。|wǒ zài fùjìn de yì suǒ dàxué xuéxí, yǐjīng lái le yì nián duō le.|Mình học ở một trường đại học gần đây, đến được hơn một năm rồi.",
     "B|你 现在 是 半 个 南京 人 了！ 你 了解 这儿 的 景点 吗？|nǐ xiànzài shì bàn ge Nánjīng rén le! nǐ liǎojiě zhèr de jǐngdiǎn ma?|Giờ cậu là nửa người Nam Kinh rồi! Cậu có rành các điểm tham quan ở đây không?",
     "A|当然。 根据 游客 的 多少， 我 可以 告诉 你 什么 时候 去 哪儿。|dāngrán. gēnjù yóukè de duōshao, wǒ kěyǐ gàosu nǐ shénme shíhou qù nǎr.|Đương nhiên. Dựa theo du khách nhiều hay ít, mình có thể nói cho cậu khi nào nên đi đâu.",
     "B|太 好 了！ 咱们 边 走 边 聊天儿 吧。|tài hǎo le! zánmen biān zǒu biān liáotiānr ba.|Tốt quá! Chúng mình vừa đi vừa trò chuyện nhé.",
     "A|好。 不 一会儿 就 到 河 边 了， 那儿 很 漂亮。|hǎo. bù yíhuìr jiù dào hé biān le, nàr hěn piàoliang.|Được. Chẳng mấy chốc là đến bờ sông, ở đó đẹp lắm."
    ],
    "qs": [
     {
      "id": "b47-k2-c1",
      "q": "老 同学 在 南京 做 什么？|lǎo tóngxué zài Nánjīng zuò shénme?|Bạn cũ ở Nam Kinh làm gì?",
      "o": [
       "在 大学 学习|zài dàxué xuéxí",
       "在 公司 工作|zài gōngsī gōngzuò",
       "来 旅游|lái lǚyóu"
      ],
      "e": 2,
      "x": {
       "y": "Dòng 3: 我在附近的一所大学学习，已经来了一年多了.",
       "n": [
        "Bài không nói người bạn đi làm.",
        "Người đến chơi là người kia (dòng 2: 我来南京玩儿)."
       ],
       "g": "所 = lượng từ của trường học: 一所大学. 附近 = gần đây."
      }
     },
     {
      "id": "b47-k2-c2",
      "q": "为什么 说 老 同学 是 半 个 南京 人？|wèishénme shuō lǎo tóngxué shì bàn ge Nánjīng rén?|Vì sao nói bạn cũ là \"nửa người Nam Kinh\"?",
      "o": [
       "在 南京 一 年 多 了|zài Nánjīng yì nián duō le",
       "爸爸 妈妈 是 南京 人|bàba māma shì Nánjīng rén",
       "会 说 南京 话|huì shuō Nánjīng huà"
      ],
      "e": 2,
      "x": {
       "y": "Dòng 3–4: đã ở đây hơn một năm, nên bạn kia đùa 你现在是半个南京人了.",
       "n": [
        "Bài không nhắc bố mẹ.",
        "Bài không nói về tiếng địa phương."
       ],
       "g": "半个…人 = nửa người … (cách nói đùa: đã quen thuộc như người địa phương). 了解 = hiểu rõ."
      }
     },
     {
      "id": "b47-k2-c3",
      "q": "老 同学 根据 什么 告诉 朋友 什么 时候 去 哪儿？|lǎo tóngxué gēnjù shénme gàosu péngyou shénme shíhou qù nǎr?|Bạn cũ dựa vào gì để nói khi nào nên đi đâu?",
      "o": [
       "游客 的 多少|yóukè de duōshao",
       "天气|tiānqì",
       "门票 多少 钱|ménpiào duōshao qián"
      ],
      "e": 4,
      "x": {
       "y": "Dòng 5: 根据游客的多少，我可以告诉你什么时候去哪儿.",
       "n": [
        "Bài không nói dựa vào thời tiết.",
        "Bài không nói dựa vào giá vé."
       ],
       "g": "根据 = căn cứ vào. 多少 ở đây = nhiều hay ít. 不一会儿 = chẳng mấy chốc (dòng 7)."
      }
     }
    ]
   },
   {
    "id": "b47-k3",
    "t": "Đi du lịch nơi khác",
    "hz": "去外地旅游",
    "lines": [
     "|我 很 喜欢 去 外地 旅游， 了解 不同 地方 的 生活。|wǒ hěn xǐhuan qù wàidì lǚyóu, liǎojiě bùtóng dìfang de shēnghuó.|Tôi rất thích đi du lịch nơi khác, tìm hiểu cuộc sống ở những nơi khác nhau.",
     "|去年 我 去 了 西北， 经过 黄河 的 时候， 我 看到 河 水 是 黄色 的。|qùnián wǒ qù le xīběi, jīngguò Huánghé de shíhou, wǒ kàndào hé shuǐ shì huángsè de.|Năm ngoái tôi đi vùng tây bắc, khi đi qua sông Hoàng Hà, tôi thấy nước sông màu vàng.",
     "|那儿 的 天 很 蓝， 草地 很 大， 那儿 的 人 养 了 很 多 牛 和 羊。|nàr de tiān hěn lán, cǎodì hěn dà, nàr de rén yǎng le hěn duō niú hé yáng.|Bầu trời ở đó rất xanh, bãi cỏ rất rộng, người ở đó nuôi rất nhiều bò và cừu.",
     "|有 一 段 路 很 难 走， 我们 走 了 两 个 小时。|yǒu yí duàn lù hěn nán zǒu, wǒmen zǒu le liǎng ge xiǎoshí.|Có một đoạn đường rất khó đi, chúng tôi đi mất hai tiếng.",
     "|那儿 的 人 告诉 我， 十八 岁 以上 的 游客 可以 自己 骑 马， 十七 岁 以下 的 孩子 要 有 爸爸 妈妈 带。|nàr de rén gàosu wǒ, shíbā suì yǐshàng de yóukè kěyǐ zìjǐ qí mǎ, shíqī suì yǐxià de háizi yào yǒu bàba māma dài.|Người ở đó nói với tôi, du khách từ mười tám tuổi trở lên được tự cưỡi ngựa, trẻ em từ mười bảy tuổi trở xuống phải có bố mẹ đi cùng.",
     "|我 跟 那儿 的 孩子 玩儿 游戏， 我们 的 关系 很 好。|wǒ gēn nàr de háizi wánr yóuxì, wǒmen de guānxi hěn hǎo.|Tôi chơi trò chơi với trẻ em ở đó, chúng tôi rất thân nhau."
    ],
    "qs": [
     {
      "id": "b47-k3-c1",
      "q": "说话 的 人 去年 去 了 哪儿？|shuōhuà de rén qùnián qù le nǎr?|Năm ngoái người kể đã đi đâu?",
      "o": [
       "西北|xīběi",
       "南京|Nánjīng",
       "东北|dōngběi"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2: 去年我去了西北.",
       "n": [
        "Nam Kinh là chuyến đi của Tiểu Văn ở bài khóa 1–2.",
        "Bài nói tây bắc, không phải đông bắc."
       ],
       "g": "外地 = nơi khác (ngoài nơi mình sống). 经过 = đi qua."
      }
     },
     {
      "id": "b47-k3-c2",
      "q": "黄河 的 水 是 什么 颜色 的？|Huánghé de shuǐ shì shénme yánsè de?|Nước sông Hoàng Hà màu gì?",
      "o": [
       "黄色|huángsè",
       "白色|báisè",
       "绿色|lǜsè"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2: 我看到河水是黄色的.",
       "n": [
        "Bài nói màu vàng; màu xanh lam (蓝) là bầu trời ở dòng 3.",
        "Bài không nói nước màu xanh lục."
       ],
       "g": "河 = sông. 黄河 = sông Hoàng Hà (sông Vàng). 蓝 = xanh lam."
      }
     },
     {
      "id": "b47-k3-c3",
      "q": "多 大 的 游客 可以 自己 骑 马？|duō dà de yóukè kěyǐ zìjǐ qí mǎ?|Du khách bao nhiêu tuổi thì được tự cưỡi ngựa?",
      "o": [
       "十八 岁 以上|shíbā suì yǐshàng",
       "十七 岁 以下|shíqī suì yǐxià",
       "十二 岁 以上|shí'èr suì yǐshàng"
      ],
      "e": 4,
      "x": {
       "y": "Dòng 5: 十八岁以上的游客可以自己骑马.",
       "n": [
        "Từ mười bảy tuổi trở xuống là trẻ em phải có bố mẹ đi cùng, không tự cưỡi.",
        "Bài nói mười tám tuổi, không phải mười hai."
       ],
       "g": "以上 = trở lên, 以下 = trở xuống. 多大 = bao nhiêu tuổi."
      }
     }
    ]
   }
  ]
 },
 "48": {
  "texts": [
   {
    "id": "b48-k1",
    "t": "Đi vườn thú",
    "hz": "去动物园",
    "lines": [
     "A|这 个 周末 咱们 去 动物园 吧！|zhè ge zhōumò zánmen qù dòngwùyuán ba!|Cuối tuần này chúng mình đi vườn thú đi!",
     "B|好 啊！ 我 最 想 看 大熊猫。|hǎo a! wǒ zuì xiǎng kàn dàxióngmāo.|Được thôi! Mình muốn xem gấu trúc nhất.",
     "A|大熊猫 是 中国 的 国宝， 大人 和 孩子 都 很 喜爱 它们。|dàxióngmāo shì Zhōngguó de guóbǎo, dàrén hé háizi dōu hěn xǐ'ài tāmen.|Gấu trúc là quốc bảo của Trung Quốc, người lớn và trẻ em đều rất yêu thích chúng.",
     "B|我 看 过 很 多 关于 大熊猫 的 视频， 它们 太 可爱 了！|wǒ kàn guo hěn duō guānyú dàxióngmāo de shìpín, tāmen tài kě'ài le!|Mình đã xem nhiều video về gấu trúc, chúng đáng yêu quá!",
     "A|一般 来 说， 上午 去 比较 好， 下午 它们 常常 睡觉。|yìbān lái shuō, shàngwǔ qù bǐjiào hǎo, xiàwǔ tāmen chángcháng shuìjiào.|Nói chung, đi buổi sáng thì tốt hơn, buổi chiều chúng hay ngủ.",
     "B|那 我们 早 一点儿 出门。|nà wǒmen zǎo yìdiǎnr chūmén.|Thế chúng mình ra khỏi nhà sớm một chút."
    ],
    "qs": [
     {
      "id": "b48-k1-c1",
      "q": "他们 这 个 周末 打算 去 哪儿？|tāmen zhè ge zhōumò dǎsuan qù nǎr?|Cuối tuần này họ định đi đâu?",
      "o": [
       "动物园|dòngwùyuán",
       "公园|gōngyuán",
       "山 里|shān li"
      ],
      "e": 0,
      "x": {
       "y": "Dòng 1: 这个周末咱们去动物园吧！.",
       "n": [
        "Bài không nói đi công viên.",
        "Núi là nơi gấu trúc hoang dã sống (bài khóa 3)."
       ],
       "g": "动物园 = vườn thú. 周末 = cuối tuần."
      }
     },
     {
      "id": "b48-k1-c2",
      "q": "大熊猫 是 中国 的 什么？|dàxióngmāo shì Zhōngguó de shénme?|Gấu trúc là gì của Trung Quốc?",
      "o": [
       "国宝|guóbǎo",
       "名人|míngrén",
       "动物|dòngwù"
      ],
      "e": 2,
      "x": {
       "y": "Dòng 3: 大熊猫是中国的国宝.",
       "n": [
        "名人 là người nổi tiếng, dùng cho người.",
        "动物 là động vật nói chung; dòng 3 dùng từ riêng là 国宝."
       ],
       "g": "国宝 = quốc bảo. 喜爱 = yêu thích. 可爱 = đáng yêu."
      }
     },
     {
      "id": "b48-k1-c3",
      "q": "为什么 上午 去 比较 好？|wèishénme shàngwǔ qù bǐjiào hǎo?|Vì sao đi buổi sáng tốt hơn?",
      "o": [
       "下午 大熊猫 常常 睡觉|xiàwǔ dàxióngmāo chángcháng shuìjiào",
       "下午 人 太 多|xiàwǔ rén tài duō",
       "下午 动物园 关 门|xiàwǔ dòngwùyuán guān mén"
      ],
      "e": 4,
      "x": {
       "y": "Dòng 5: 一般来说，上午去比较好，下午它们常常睡觉.",
       "n": [
        "Bài không nói buổi chiều đông người.",
        "Bài không nói vườn thú đóng cửa buổi chiều."
       ],
       "g": "一般来说 = nói chung. 关于 = về (dòng 4: 关于大熊猫的视频)."
      }
     }
    ]
   },
   {
    "id": "b48-k2",
    "t": "Trước chuồng gấu trúc",
    "hz": "看大熊猫",
    "lines": [
     "A|你 看， 那 只 大熊猫 一会儿 吃 竹子， 一会儿 睡觉。|nǐ kàn, nà zhī dàxióngmāo yíhuìr chī zhúzi, yíhuìr shuìjiào.|Cậu xem, con gấu trúc kia lúc thì ăn trúc, lúc thì ngủ.",
     "B|它 的 脸 是 白色 的， 脚 是 黑色 的， 真 奇怪！|tā de liǎn shì báisè de, jiǎo shì hēisè de, zhēn qíguài!|Mặt nó màu trắng, chân màu đen, kỳ lạ thật!",
     "A|它 吃 饱 了 就 睡， 嘴 上 还 有 竹子 呢。|tā chī bǎo le jiù shuì, zuǐ shang hái yǒu zhúzi ne.|Nó ăn no là ngủ, trên miệng vẫn còn trúc kìa.",
     "B|它 身上 有点儿 脏。|tā shēnshang yǒudiǎnr zāng.|Người nó hơi bẩn.",
     "A|其实 它们 很 干净， 每天 都 有 人 照顾 它们。|qíshí tāmen hěn gānjìng, měitiān dōu yǒu rén zhàogù tāmen.|Thực ra chúng rất sạch, ngày nào cũng có người chăm sóc chúng.",
     "B|我 今天 比 你 多 照 了 一百 张 照片！|wǒ jīntiān bǐ nǐ duō zhào le yìbǎi zhāng zhàopiàn!|Hôm nay mình chụp nhiều hơn cậu một trăm tấm ảnh!"
    ],
    "qs": [
     {
      "id": "b48-k2-c1",
      "q": "那 只 大熊猫 在 做 什么？|nà zhī dàxióngmāo zài zuò shénme?|Con gấu trúc kia đang làm gì?",
      "o": [
       "一会儿 吃 竹子， 一会儿 睡觉|yíhuìr chī zhúzi, yíhuìr shuìjiào",
       "一直 在 睡觉|yìzhí zài shuìjiào",
       "在 跟 人 玩儿|zài gēn rén wánr"
      ],
      "e": 0,
      "x": {
       "y": "Dòng 1: 一会儿吃竹子，一会儿睡觉.",
       "n": [
        "Nó lúc ăn lúc ngủ, không ngủ suốt.",
        "Bài không nói nó chơi với người."
       ],
       "g": "一会儿…一会儿… = lúc thì…, lúc thì…. 竹子 = cây trúc."
      }
     },
     {
      "id": "b48-k2-c2",
      "q": "大熊猫 的 脸 和 脚 是 什么 颜色 的？|dàxióngmāo de liǎn hé jiǎo shì shénme yánsè de?|Mặt và chân gấu trúc màu gì?",
      "o": [
       "脸 是 白色 的， 脚 是 黑色 的|liǎn shì báisè de, jiǎo shì hēisè de",
       "脸 是 黑色 的， 脚 是 白色 的|liǎn shì hēisè de, jiǎo shì báisè de",
       "都 是 白色 的|dōu shì báisè de"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2: 它的脸是白色的，脚是黑色的.",
       "n": [
        "Màu bị đảo ngược so với bài.",
        "Chân màu đen, không phải trắng."
       ],
       "g": "脸 = mặt. 脚 = chân (bàn chân). 奇怪 = kỳ lạ."
      }
     },
     {
      "id": "b48-k2-c3",
      "q": "大熊猫 真的 脏 吗？|dàxióngmāo zhēnde zāng ma?|Gấu trúc có thật sự bẩn không?",
      "o": [
       "不 脏， 每天 都 有 人 照顾|bù zāng, měitiān dōu yǒu rén zhàogù",
       "很 脏， 没有 人 照顾|hěn zāng, méiyǒu rén zhàogù",
       "吃 饱 了 才 干净|chī bǎo le cái gānjìng"
      ],
      "e": 4,
      "x": {
       "y": "Dòng 5: 其实它们很干净，每天都有人照顾它们.",
       "n": [
        "Dòng 5 nói ngày nào cũng có người chăm sóc.",
        "Bài không nói ăn no mới sạch."
       ],
       "g": "其实 = thực ra (sửa lại ý trước). 脏 = bẩn. 照顾 = chăm sóc."
      }
     }
    ]
   },
   {
    "id": "b48-k3",
    "t": "Gấu trúc ra nước ngoài",
    "hz": "大熊猫出国",
    "lines": [
     "|大熊猫 是 很 有名 的 动物， 全 世界 的 人 都 认得 它。|dàxióngmāo shì hěn yǒumíng de dòngwù, quán shìjiè de rén dōu rènde tā.|Gấu trúc là loài động vật rất nổi tiếng, người cả thế giới đều nhận ra nó.",
     "|野生 的 大熊猫 不 多， 它们 主要 住 在 西南 的 山 里。|yěshēng de dàxióngmāo bù duō, tāmen zhǔyào zhù zài xīnán de shān li.|Gấu trúc hoang dã không nhiều, chúng chủ yếu sống ở vùng núi tây nam.",
     "|一 只 大熊猫 一 天 要 吃 很 多 竹子。|yì zhī dàxióngmāo yì tiān yào chī hěn duō zhúzi.|Một con gấu trúc một ngày phải ăn rất nhiều trúc.",
     "|很 多 国家 的 动物园 里 都 有 中国 的 大熊猫。|hěn duō guójiā de dòngwùyuán li dōu yǒu Zhōngguó de dàxióngmāo.|Vườn thú ở nhiều nước đều có gấu trúc của Trung Quốc.",
     "|大熊猫 出国 的 时候， 身边 也 有 中国 人 照顾 它们。|dàxióngmāo chūguó de shíhou, shēnbiān yě yǒu Zhōngguó rén zhàogù tāmen.|Khi gấu trúc ra nước ngoài, bên cạnh cũng có người Trung Quốc chăm sóc chúng.",
     "|在 外国， 大熊猫 也 是 大家 很 喜爱 的 动物。|zài wàiguó, dàxióngmāo yě shì dàjiā hěn xǐ'ài de dòngwù.|Ở nước ngoài, gấu trúc cũng là con vật được mọi người rất yêu thích."
    ],
    "qs": [
     {
      "id": "b48-k3-c1",
      "q": "野生 的 大熊猫 主要 住 在 哪儿？|yěshēng de dàxióngmāo zhǔyào zhù zài nǎr?|Gấu trúc hoang dã chủ yếu sống ở đâu?",
      "o": [
       "西南 的 山 里|xīnán de shān li",
       "西北 的 草地 上|xīběi de cǎodì shang",
       "动物园 里|dòngwùyuán li"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2: 它们主要住在西南的山里.",
       "n": [
        "Bãi cỏ tây bắc là ở bài 15.",
        "Gấu trúc ở vườn thú không phải hoang dã."
       ],
       "g": "野生 = hoang dã. 主要 = chủ yếu."
      }
     },
     {
      "id": "b48-k3-c2",
      "q": "全 世界 的 人 都 怎么样？|quán shìjiè de rén dōu zěnmeyàng?|Người cả thế giới đều thế nào?",
      "o": [
       "认得 大熊猫|rènde dàxióngmāo",
       "养 大熊猫|yǎng dàxióngmāo",
       "不 喜欢 大熊猫|bù xǐhuan dàxióngmāo"
      ],
      "e": 0,
      "x": {
       "y": "Dòng 1: 全世界的人都认得它.",
       "n": [
        "Bài không nói ai cũng nuôi gấu trúc.",
        "Gấu trúc là con vật được yêu thích nhất (dòng 6)."
       ],
       "g": "认得 = nhận ra, biết mặt. 全 = toàn bộ."
      }
     },
     {
      "id": "b48-k3-c3",
      "q": "大熊猫 出国 的 时候， 谁 照顾 它们？|dàxióngmāo chūguó de shíhou, shéi zhàogù tāmen?|Khi gấu trúc ra nước ngoài, ai chăm sóc chúng?",
      "o": [
       "中国 人|Zhōngguó rén",
       "外国 的 孩子|wàiguó de háizi",
       "没有 人|méiyǒu rén"
      ],
      "e": 4,
      "x": {
       "y": "Dòng 5: 身边也有中国人照顾它们.",
       "n": [
        "Bài không nói trẻ em nước ngoài chăm sóc.",
        "Dòng 5 nói có người chăm sóc."
       ],
       "g": "出国 = ra nước ngoài. 身边 = bên cạnh. 外国 = nước ngoài."
      }
     }
    ]
   }
  ]
 },
 "49": {
  "texts": [
   {
    "id": "b49-k1",
    "t": "Học với ai?",
    "hz": "向谁学习",
    "lines": [
     "A|你 的 汉语 说 得 真 好， 你 是 向 谁 学 的？|nǐ de Hànyǔ shuō de zhēn hǎo, nǐ shì xiàng shéi xué de?|Tiếng Hán của cậu nói hay thật, cậu học từ ai vậy?",
     "B|向 老师 学， 也 向 中国 朋友 学。|xiàng lǎoshī xué, yě xiàng Zhōngguó péngyou xué.|Học từ thầy cô, cũng học từ bạn bè Trung Quốc.",
     "A|我 认为 汉语 不 容易， 特别 是 汉字。|wǒ rènwéi Hànyǔ bù róngyì, tèbié shì Hànzì.|Mình cho rằng tiếng Hán không dễ, đặc biệt là chữ Hán.",
     "B|汉字 不 是 很 有意思 吗？ 很 多 汉字 一 看 就 知道 是 什么 意思。|Hànzì bú shì hěn yǒu yìsi ma? hěn duō Hànzì yí kàn jiù zhīdào shì shénme yìsi.|Chữ Hán chẳng phải rất thú vị sao? Nhiều chữ Hán nhìn một cái là biết nghĩa gì.",
     "A|你 真 聪明！ 遇到 难题 的 时候， 你 怎么 办？|nǐ zhēn cōngming! yùdào nántí de shíhou, nǐ zěnme bàn?|Cậu thông minh thật! Khi gặp bài khó, cậu làm thế nào?",
     "B|我 先 查 词典， 再 问 老师。 只有 多 问， 才 能 学 好。|wǒ xiān chá cídiǎn, zài wèn lǎoshī. zhǐyǒu duō wèn, cái néng xué hǎo.|Mình tra từ điển trước, rồi hỏi thầy cô. Chỉ có hỏi nhiều mới học tốt được."
    ],
    "qs": [
     {
      "id": "b49-k1-c1",
      "q": "第 二 个 说话 的 人 是 向 谁 学 汉语 的？|dì èr ge shuōhuà de rén shì xiàng shéi xué Hànyǔ de?|Người nói thứ hai học tiếng Hán từ ai?",
      "o": [
       "向 老师 和 中国 朋友|xiàng lǎoshī hé Zhōngguó péngyou",
       "只 向 老师|zhǐ xiàng lǎoshī",
       "自己 看 书|zìjǐ kàn shū"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2: 向老师学，也向中国朋友学.",
       "n": [
        "Người này học cả từ bạn Trung Quốc (也).",
        "Bài không nói tự đọc sách."
       ],
       "g": "向 = từ, theo (học từ ai): 向老师学."
      }
     },
     {
      "id": "b49-k1-c2",
      "q": "第 一 个 说话 的 人 觉得 汉语 哪儿 最 难？|dì yī ge shuōhuà de rén juéde Hànyǔ nǎr zuì nán?|Người nói thứ nhất thấy phần nào của tiếng Hán khó nhất?",
      "o": [
       "汉字|Hànzì",
       "说 话|shuō huà",
       "听|tīng"
      ],
      "e": 2,
      "x": {
       "y": "Dòng 3: 我认为汉语不容易，特别是汉字.",
       "n": [
        "Bài không nói nói khó.",
        "Bài không nói nghe khó."
       ],
       "g": "认为 = cho rằng. 特别是 = đặc biệt là. 不是…吗？ = chẳng phải … sao (dòng 4)."
      }
     },
     {
      "id": "b49-k1-c3",
      "q": "遇到 难题 的 时候， 第 二 个 说话 的 人 先 做 什么？|yùdào nántí de shíhou, dì èr ge shuōhuà de rén xiān zuò shénme?|Gặp bài khó, người nói thứ hai làm gì trước?",
      "o": [
       "查 词典|chá cídiǎn",
       "问 老师|wèn lǎoshī",
       "问 朋友|wèn péngyou"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6: 我先查词典，再问老师.",
       "n": [
        "Hỏi thầy cô là bước sau (再).",
        "Bài không nói hỏi bạn khi gặp bài khó."
       ],
       "g": "查 = tra. 难题 = bài khó, vấn đề khó. 只有…才… = chỉ có … mới …."
      }
     }
    ]
   },
   {
    "id": "b49-k2",
    "t": "Lạc đường",
    "hz": "走错方向了",
    "lines": [
     "A|我们 是 不 是 走 错 方向 了？|wǒmen shì bu shì zǒu cuò fāngxiàng le?|Có phải chúng mình đi nhầm hướng rồi không?",
     "B|好像 是。 你 用 手机 查 一下儿 地图。|hǎoxiàng shì. nǐ yòng shǒujī chá yíxiàr dìtú.|Hình như vậy. Cậu dùng điện thoại tra bản đồ một chút đi.",
     "A|我 的 手机 没 电， 关机 了。|wǒ de shǒujī méi diàn, guānjī le.|Điện thoại mình hết pin, tắt máy rồi.",
     "B|别 害怕， 我们 向 前 走， 到处 都 有 人， 可以 问 一 问。|bié hàipà, wǒmen xiàng qián zǒu, dàochù dōu yǒu rén, kěyǐ wèn yi wèn.|Đừng sợ, chúng mình đi về phía trước, khắp nơi đều có người, có thể hỏi thử.",
     "A|你 不 是 来 过 这儿 吗？|nǐ bú shì lái guo zhèr ma?|Chẳng phải cậu đã đến đây rồi sao?",
     "B|来 过， 可 那 是 三 年 前 了， 这儿 变化 太 大 了。|lái guo, kě nà shì sān nián qián le, zhèr biànhuà tài dà le.|Đến rồi, nhưng đó là ba năm trước, chỗ này thay đổi nhiều quá."
    ],
    "qs": [
     {
      "id": "b49-k2-c1",
      "q": "为什么 不 能 用 手机 查 地图？|wèishénme bù néng yòng shǒujī chá dìtú?|Vì sao không thể dùng điện thoại tra bản đồ?",
      "o": [
       "手机 没 电， 关机 了|shǒujī méi diàn, guānjī le",
       "手机 丢 了|shǒujī diū le",
       "手机 坏 了|shǒujī huài le"
      ],
      "e": 2,
      "x": {
       "y": "Dòng 3: 我的手机没电，关机了.",
       "n": [
        "Bài không nói mất điện thoại.",
        "Điện thoại hết pin, không phải hỏng."
       ],
       "g": "关机 = tắt máy. 方向 = phương hướng."
      }
     },
     {
      "id": "b49-k2-c2",
      "q": "他们 打算 怎么 办？|tāmen dǎsuan zěnme bàn?|Họ định làm thế nào?",
      "o": [
       "向 前 走， 问 一 问 别人|xiàng qián zǒu, wèn yi wèn biérén",
       "坐 出租车 回去|zuò chūzūchē huíqu",
       "在 这儿 等 朋友|zài zhèr děng péngyou"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4: 我们向前走，到处都有人，可以问一问.",
       "n": [
        "Bài không nói đi taxi.",
        "Bài không nói đợi bạn."
       ],
       "g": "向前 = về phía trước. 到处 = khắp nơi. 害怕 = sợ."
      }
     },
     {
      "id": "b49-k2-c3",
      "q": "第 二 个 说话 的 人 为什么 也 不 认识 路？|dì èr ge shuōhuà de rén wèishénme yě bú rènshi lù?|Vì sao người nói thứ hai cũng không biết đường?",
      "o": [
       "三 年 前 来 过， 这儿 变化 太 大 了|sān nián qián lái guo, zhèr biànhuà tài dà le",
       "没 来 过|méi lái guo",
       "没有 地图|méiyǒu dìtú"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6: 来过，可那是三年前了，这儿变化太大了.",
       "n": [
        "Người này đã đến rồi (来过).",
        "Vấn đề là chỗ này thay đổi, không phải thiếu bản đồ."
       ],
       "g": "可 = nhưng (khẩu ngữ). 变化 = thay đổi."
      }
     }
    ]
   },
   {
    "id": "b49-k3",
    "t": "Du học",
    "hz": "留学的生活",
    "lines": [
     "|我 来 中国 留学 两 年 多 了。|wǒ lái Zhōngguó liúxué liǎng nián duō le.|Tôi sang Trung Quốc du học được hơn hai năm rồi.",
     "|我 住 的 屋子 在 五 楼， 没有 电梯， 每天 都 要 走 楼梯。|wǒ zhù de wūzi zài wǔ lóu, méiyǒu diàntī, měitiān dōu yào zǒu lóutī.|Căn phòng tôi ở nằm trên tầng năm, không có thang máy, ngày nào cũng phải đi cầu thang.",
     "|开始 的 时候， 很 多 常见 的 问题， 比如 坐 地铁、 去 银行 办 卡， 我 都 不 会 解决。|kāishǐ de shíhou, hěn duō chángjiàn de wèntí, bǐrú zuò dìtiě, qù yínháng bàn kǎ, wǒ dōu bú huì jiějué.|Lúc đầu, nhiều vấn đề thường gặp, ví dụ như đi tàu điện ngầm, ra ngân hàng làm thẻ, tôi đều không biết giải quyết.",
     "|后来 我 向 同学 学习， 也 习惯 了 这儿 的 生活。|hòulái wǒ xiàng tóngxué xuéxí, yě xíguàn le zhèr de shēnghuó.|Về sau tôi học hỏi các bạn, cũng quen với cuộc sống ở đây.",
     "|我 认为， 只有 真正 了解 一 个 国家 的 文化， 才 能 学 好 它 的 语言。|wǒ rènwéi, zhǐyǒu zhēnzhèng liǎojiě yí ge guójiā de wénhuà, cái néng xué hǎo tā de yǔyán.|Tôi cho rằng chỉ có thật sự hiểu văn hóa của một đất nước mới học tốt được ngôn ngữ của nước đó.",
     "|爸爸 妈妈 同意 我 继续 留学， 我 更 努力 了。|bàba māma tóngyì wǒ jìxù liúxué, wǒ gèng nǔlì le.|Bố mẹ đồng ý cho tôi tiếp tục du học, tôi càng chăm chỉ hơn.",
     "|我 想 以后 做 一 个 跟 汉语 有关 的 工作。|wǒ xiǎng yǐhòu zuò yí ge gēn Hànyǔ yǒuguān de gōngzuò.|Tôi muốn sau này làm một công việc có liên quan đến tiếng Hán."
    ],
    "qs": [
     {
      "id": "b49-k3-c1",
      "q": "说话 的 人 每天 为什么 要 走 楼梯？|shuōhuà de rén měitiān wèishénme yào zǒu lóutī?|Vì sao người kể ngày nào cũng phải đi cầu thang?",
      "o": [
       "楼 里 没有 电梯|lóu li méiyǒu diàntī",
       "想 锻炼 身体|xiǎng duànliàn shēntǐ",
       "电梯 坏 了|diàntī huài le"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2: 我住的屋子在五楼，没有电梯.",
       "n": [
        "Bài không nói vì muốn tập thể dục.",
        "Không có thang máy, không phải thang máy hỏng."
       ],
       "g": "屋子 = căn phòng. 楼梯 = cầu thang. 电梯 = thang máy."
      }
     },
     {
      "id": "b49-k3-c2",
      "q": "开始 的 时候 什么 问题 不 会 解决？|kāishǐ de shíhou shénme wèntí bú huì jiějué?|Lúc đầu những vấn đề nào không biết giải quyết?",
      "o": [
       "坐 地铁、 去 银行 办 卡|zuò dìtiě, qù yínháng bàn kǎ",
       "学习 汉字|xuéxí Hànzì",
       "找 工作|zhǎo gōngzuò"
      ],
      "e": 2,
      "x": {
       "y": "Dòng 3: 比如坐地铁、去银行办卡，我都不会解决.",
       "n": [
        "Bài không nhắc chữ Hán trong đoạn này.",
        "Tìm việc là mong muốn sau này (dòng 7)."
       ],
       "g": "比如 = ví dụ như. 常见 = thường gặp."
      }
     },
     {
      "id": "b49-k3-c3",
      "q": "说话 的 人 认为 怎么样 才 能 学 好 一 种 语言？|shuōhuà de rén rènwéi zěnmeyàng cái néng xué hǎo yì zhǒng yǔyán?|Người kể cho rằng thế nào mới học tốt một ngôn ngữ?",
      "o": [
       "真正 了解 那 个 国家 的 文化|zhēnzhèng liǎojiě nà ge guójiā de wénhuà",
       "多 走 楼梯|duō zǒu lóutī",
       "每天 坐 地铁|měitiān zuò dìtiě"
      ],
      "e": 4,
      "x": {
       "y": "Dòng 5: 只有真正了解一个国家的文化，才能学好它的语言.",
       "n": [
        "Đi cầu thang là chuyện chỗ ở (dòng 2).",
        "Đi tàu điện ngầm là một việc khó lúc đầu (dòng 3)."
       ],
       "g": "只有…才… = chỉ có … mới …. 真正 = thật sự."
      }
     }
    ]
   }
  ]
 },
 "50": {
  "texts": [
   {
    "id": "b50-k1",
    "t": "Gói sủi cảo",
    "hz": "包饺子",
    "lines": [
     "A|阿姨， 春节 快 到 了， 您 能 教 我 包 饺子 吗？|āyí, Chūnjié kuài dào le, nín néng jiāo wǒ bāo jiǎozi ma?|Cô ơi, sắp đến Tết rồi, cô dạy cháu gói sủi cảo được không ạ?",
     "B|当然 可以。 你 刚 来 的 时候 就 说 想 学。|dāngrán kěyǐ. nǐ gāng lái de shíhou jiù shuō xiǎng xué.|Tất nhiên rồi. Lúc cháu mới đến đã nói muốn học rồi.",
     "A|包 饺子 难 不 难？|bāo jiǎozi nán bu nán?|Gói sủi cảo có khó không ạ?",
     "B|不 难， 只要 多 练习， 就 能 包 好。 你 看， 先 这样， 再 这样。|bù nán, zhǐyào duō liànxí, jiù néng bāo hǎo. nǐ kàn, xiān zhèyàng, zài zhèyàng.|Không khó, chỉ cần luyện nhiều là gói đẹp được. Cháu xem, trước tiên thế này, rồi thế này.",
     "A|我 包 的 饺子 怎么 总 是 很 难看？|wǒ bāo de jiǎozi zěnme zǒng shì hěn nánkàn?|Sao sủi cảo cháu gói lúc nào cũng xấu thế ạ?",
     "B|没关系， 坚持 一下儿， 不久 你 就 会 包 得 很 好看。|méi guānxi, jiānchí yíxiàr, bùjiǔ nǐ jiù huì bāo de hěn hǎokàn.|Không sao, kiên trì một chút, không lâu nữa cháu sẽ gói rất đẹp."
    ],
    "qs": [
     {
      "id": "b50-k1-c1",
      "q": "阿姨 说 包 饺子 难 不 难？|āyí shuō bāo jiǎozi nán bu nán?|Cô nói gói sủi cảo có khó không?",
      "o": [
       "不 难， 只要 多 练习|bù nán, zhǐyào duō liànxí",
       "很 难， 不 能 学 会|hěn nán, bù néng xué huì",
       "不 知道|bù zhīdào"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4: 不难，只要多练习，就能包好.",
       "n": [
        "Cô nói không khó.",
        "Cô biết rõ và đang dạy."
       ],
       "g": "只要…就… = chỉ cần … là …. 包饺子 = gói sủi cảo."
      }
     },
     {
      "id": "b50-k1-c2",
      "q": "第 一 个 说话 的 人 什么 时候 就 说 想 学 包 饺子？|dì yī ge shuōhuà de rén shénme shíhou jiù shuō xiǎng xué bāo jiǎozi?|Người nói thứ nhất đã nói muốn học gói sủi cảo từ khi nào?",
      "o": [
       "刚 来 的 时候|gāng lái de shíhou",
       "去年 春节|qùnián Chūnjié",
       "昨天|zuótiān"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2: 你刚来的时候就说想学.",
       "n": [
        "Bài không nói Tết năm ngoái.",
        "Bài không nói hôm qua."
       ],
       "g": "刚 = vừa mới. 就 ở đây = đã (sớm)."
      }
     },
     {
      "id": "b50-k1-c3",
      "q": "阿姨 让 学 包 饺子 的 人 怎么 做？|āyí ràng xué bāo jiǎozi de rén zěnme zuò?|Cô bảo người học gói sủi cảo làm thế nào?",
      "o": [
       "坚持 一下儿|jiānchí yíxiàr",
       "别 包 了|bié bāo le",
       "去 买 饺子|qù mǎi jiǎozi"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6: 没关系，坚持一下儿，不久你就会包得很好看.",
       "n": [
        "Cô động viên, không bảo thôi.",
        "Bài không nói đi mua."
       ],
       "g": "坚持 = kiên trì. 不久 = không lâu nữa. 总是 = luôn luôn (dòng 5)."
      }
     }
    ]
   },
   {
    "id": "b50-k2",
    "t": "Đón Tết",
    "hz": "过节",
    "lines": [
     "A|叔叔， 中国 人 一般 怎样 过 春节？|shūshu, Zhōngguó rén yìbān zěnyàng guò Chūnjié?|Chú ơi, người Trung Quốc thường ăn Tết thế nào ạ?",
     "B|春节 是 中国 最 重要 的 节日。 过节 的 时候， 大家 都 回家， 一 家 人 一起 吃 饺子。|Chūnjié shì Zhōngguó zuì zhòngyào de jiérì. guòjié de shíhou, dàjiā dōu huíjiā, yì jiā rén yìqǐ chī jiǎozi.|Tết là ngày lễ quan trọng nhất của Trung Quốc. Khi đón Tết, mọi người đều về nhà, cả nhà cùng ăn sủi cảo.",
     "A|春节 一般 休息 几 天？|Chūnjié yìbān xiūxi jǐ tiān?|Tết thường được nghỉ mấy ngày ạ?",
     "B|大概 七八 天。 从 明天 起， 我们 就 开始 放假 了。|dàgài qī bā tiān. cóng míngtiān qǐ, wǒmen jiù kāishǐ fàngjià le.|Khoảng bảy tám ngày. Từ mai trở đi, chúng ta bắt đầu nghỉ rồi.",
     "A|刚才 大明 给 我 打 电话， 说 他 已经 出发 回家 了。|gāngcái Dàmíng gěi wǒ dǎ diànhuà, shuō tā yǐjīng chūfā huíjiā le.|Vừa nãy Đại Minh gọi điện cho cháu, nói cậu ấy đã lên đường về nhà rồi.",
     "B|你 带 上 矿泉水， 也 跟 我们 去 联欢 会 吧！|nǐ dài shang kuàngquánshuǐ, yě gēn wǒmen qù liánhuān huì ba!|Cháu mang theo nước khoáng, cũng đi liên hoan với chúng tôi nhé!"
    ],
    "qs": [
     {
      "id": "b50-k2-c1",
      "q": "中国 最 重要 的 节日 是 什么？|Zhōngguó zuì zhòngyào de jiérì shì shénme?|Ngày lễ quan trọng nhất của Trung Quốc là gì?",
      "o": [
       "春节|Chūnjié",
       "新年 晚会|xīnnián wǎnhuì",
       "周末|zhōumò"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2: 春节是中国最重要的节日.",
       "n": [
        "Dạ hội năm mới là hoạt động ở trường (bài 14).",
        "Cuối tuần không phải ngày lễ."
       ],
       "g": "节日 = ngày lễ. 过节 = ăn lễ, đón lễ. 怎样 = thế nào."
      }
     },
     {
      "id": "b50-k2-c2",
      "q": "春节 一般 休息 几 天？|Chūnjié yìbān xiūxi jǐ tiān?|Tết thường nghỉ mấy ngày?",
      "o": [
       "大概 七八 天|dàgài qī bā tiān",
       "大概 三四 天|dàgài sān sì tiān",
       "一 个 月|yí ge yuè"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4: 大概七八天.",
       "n": [
        "Bài nói bảy tám ngày.",
        "Bài không nói một tháng."
       ],
       "g": "大概 = khoảng. 七八天 = bảy tám ngày (hai số liền nhau chỉ ước lượng). 从…起 = từ … trở đi."
      }
     },
     {
      "id": "b50-k2-c3",
      "q": "刚才 谁 打 电话 了？|gāngcái shéi dǎ diànhuà le?|Vừa nãy ai gọi điện?",
      "o": [
       "大明|Dàmíng",
       "叔叔|shūshu",
       "小文|Xiǎo Wén"
      ],
      "e": 4,
      "x": {
       "y": "Dòng 5: 刚才大明给我打电话，说他已经出发回家了.",
       "n": [
        "Chú là người đang nói chuyện trực tiếp.",
        "Bài không nhắc Tiểu Văn gọi."
       ],
       "g": "刚才 = vừa nãy. 出发 = xuất phát. 矿泉水 = nước khoáng (dòng 6)."
      }
     }
    ]
   },
   {
    "id": "b50-k3",
    "t": "Mục tiêu năm mới",
    "hz": "新年的目标",
    "lines": [
     "|这 个 学期 刚刚 结束， 考试 我 都 完成 了。|zhè ge xuéqī gānggāng jiéshù, kǎoshì wǒ dōu wánchéng le.|Học kỳ này vừa mới kết thúc, các bài thi tôi đều hoàn thành cả.",
     "|这 一 年 发生 了 很 多 事情， 我 也 懂得 了 很 多。|zhè yì nián fāshēng le hěn duō shìqing, wǒ yě dǒngde le hěn duō.|Một năm nay xảy ra rất nhiều chuyện, tôi cũng hiểu ra rất nhiều điều.",
     "|我 收 到 了 很 多 朋友 的 新年 礼物， 心里 很 开心。|wǒ shōu dào le hěn duō péngyou de xīnnián lǐwù, xīnli hěn kāixīn.|Tôi nhận được nhiều quà năm mới của bạn bè, trong lòng rất vui.",
     "|我 出生 在 越南， 现在 在 中国 学习， 中国 发展 得 很 快。|wǒ chūshēng zài Yuènán, xiànzài zài Zhōngguó xuéxí, Zhōngguó fāzhǎn de hěn kuài.|Tôi sinh ra ở Việt Nam, bây giờ học ở Trung Quốc, Trung Quốc phát triển rất nhanh.",
     "|我 新年 的 目标 是： 毕业 以后 在 中国 工作。|wǒ xīnnián de mùbiāo shì: bìyè yǐhòu zài Zhōngguó gōngzuò.|Mục tiêu năm mới của tôi là: sau khi tốt nghiệp làm việc ở Trung Quốc.",
     "|只要 每天 坚持 学习， 我 就 一定 能 完成 这 个 目标！|zhǐyào měitiān jiānchí xuéxí, wǒ jiù yídìng néng wánchéng zhè ge mùbiāo!|Chỉ cần ngày nào cũng kiên trì học tập, tôi nhất định sẽ hoàn thành mục tiêu này!"
    ],
    "qs": [
     {
      "id": "b50-k3-c1",
      "q": "这 个 学期 怎么样 了？|zhè ge xuéqī zěnmeyàng le?|Học kỳ này thế nào rồi?",
      "o": [
       "刚刚 结束|gānggāng jiéshù",
       "刚刚 开始|gānggāng kāishǐ",
       "还 有 一 个 月|hái yǒu yí ge yuè"
      ],
      "e": 0,
      "x": {
       "y": "Dòng 1: 这个学期刚刚结束.",
       "n": [
        "Học kỳ vừa kết thúc, không phải mới bắt đầu.",
        "Các bài thi đã làm xong."
       ],
       "g": "刚刚 = vừa mới. 完成 = hoàn thành. 学期 = học kỳ."
      }
     },
     {
      "id": "b50-k3-c2",
      "q": "说话 的 人 出生 在 哪儿？|shuōhuà de rén chūshēng zài nǎr?|Người kể sinh ra ở đâu?",
      "o": [
       "越南|Yuènán",
       "中国|Zhōngguó",
       "英国|Yīngguó"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4: 我出生在越南.",
       "n": [
        "Người kể đang học ở Trung Quốc, nhưng sinh ở Việt Nam.",
        "Bài không nhắc nước Anh."
       ],
       "g": "出生 = sinh ra. 发展 = phát triển."
      }
     },
     {
      "id": "b50-k3-c3",
      "q": "说话 的 人 新年 的 目标 是 什么？|shuōhuà de rén xīnnián de mùbiāo shì shénme?|Mục tiêu năm mới của người kể là gì?",
      "o": [
       "毕业 以后 在 中国 工作|bìyè yǐhòu zài Zhōngguó gōngzuò",
       "回 越南 工作|huí Yuènán gōngzuò",
       "去 外地 旅游|qù wàidì lǚyóu"
      ],
      "e": 4,
      "x": {
       "y": "Dòng 5: 毕业以后在中国工作.",
       "n": [
        "Mục tiêu là làm ở Trung Quốc, không phải về Việt Nam.",
        "Bài không nói về du lịch."
       ],
       "g": "目标 = mục tiêu. 毕业 = tốt nghiệp. 只要…就… (dòng 6)."
      }
     }
    ]
   }
  ]
 },
 "51": {
  "texts": [
   {
    "id": "b51-k1",
    "t": "Học tiếp hay đi làm",
    "hz": "毕业以后",
    "lines": [
     "A|王 教授， 您 好！ 我 是 今年 的 毕业生， 想 问 您 一 个 问题。|Wáng jiàoshòu, nín hǎo! wǒ shì jīnnián de bìyèshēng, xiǎng wèn nín yí ge wèntí.|Em chào giáo sư Vương ạ! Em là sinh viên tốt nghiệp năm nay, muốn hỏi thầy một câu.",
     "B|请坐。 任何 问题 都 可以 问 我。|qǐngzuò. rènhé wèntí dōu kěyǐ wèn wǒ.|Mời em ngồi. Câu hỏi nào em cũng có thể hỏi thầy.",
     "A|我 快 读 完 本科 了， 还 想 继续 学习。 读 硕士 难 吗？|wǒ kuài dú wán běnkē le, hái xiǎng jìxù xuéxí. dú shuòshì nán ma?|Em sắp học xong đại học rồi, vẫn muốn học tiếp. Học thạc sĩ có khó không ạ?",
     "B|研究生 的 课程 不 多， 但是 要求 很 高。 你 想 学 什么 专业？|yánjiūshēng de kèchéng bù duō, dànshì yāoqiú hěn gāo. nǐ xiǎng xué shénme zhuānyè?|Chương trình cao học không nhiều môn nhưng yêu cầu rất cao. Em muốn học chuyên ngành gì?",
     "A|教育。 我 想 成为 一 名 教师。 但是 学费 有点儿 贵。|jiàoyù. wǒ xiǎng chéngwéi yì míng jiàoshī. dànshì xuéfèi yǒudiǎnr guì.|Giáo dục ạ. Em muốn trở thành giáo viên. Nhưng học phí hơi đắt.",
     "B|要是 你 的 成绩 好， 就 可以 申请 奖学金。|yàoshi nǐ de chéngjì hǎo, jiù kěyǐ shēnqǐng jiǎngxuéjīn.|Nếu thành tích của em tốt thì có thể xin học bổng.",
     "A|太 好 了！ 入学 要 考试 吗？|tài hǎo le! rùxué yào kǎoshì ma?|Tốt quá! Nhập học có phải thi không ạ?",
     "B|当然 要 考。 你 先 准备 好， 下 星期 我 带 你 去 见 院长。|dāngrán yào kǎo. nǐ xiān zhǔnbèi hǎo, xià xīngqī wǒ dài nǐ qù jiàn yuànzhǎng.|Tất nhiên là phải thi. Em cứ chuẩn bị cho tốt, tuần sau thầy dẫn em đi gặp trưởng khoa."
    ],
    "qs": [
     {
      "id": "b51-k1-c1",
      "q": "这个 学生 想 学 什么 专业？|zhège xuésheng xiǎng xué shénme zhuānyè?|Sinh viên này muốn học chuyên ngành gì?",
      "o": [
       "教育|jiàoyù",
       "汉语|Hànyǔ",
       "历史|lìshǐ"
      ],
      "e": 4,
      "x": {
       "y": "Dòng 5: 教育。我想成为一名教师: ngành giáo dục, muốn thành giáo viên.",
       "n": [
        "Bài không nói đến chuyên ngành tiếng Hán.",
        "Bài không nhắc đến lịch sử."
       ],
       "g": "专业 = chuyên ngành. 成为 + danh từ = trở thành."
      }
     },
     {
      "id": "b51-k1-c2",
      "q": "怎样 才 能 申请 奖学金？|zěnyàng cái néng shēnqǐng jiǎngxuéjīn?|Làm thế nào mới xin được học bổng?",
      "o": [
       "成绩 要 好|chéngjì yào hǎo",
       "要 认识 院长|yào rènshi yuànzhǎng",
       "要 先 工作|yào xiān gōngzuò"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6: 要是你的成绩好，就可以申请奖学金.",
       "n": [
        "Gặp trưởng khoa là việc của tuần sau, không phải điều kiện xin học bổng.",
        "Bài không nói phải đi làm trước."
       ],
       "g": "要是…，就… = nếu… thì…. 奖学金 = học bổng."
      }
     },
     {
      "id": "b51-k1-c3",
      "q": "王 教授 下 星期 要 做 什么？|Wáng jiàoshòu xià xīngqī yào zuò shénme?|Tuần sau giáo sư Vương sẽ làm gì?",
      "o": [
       "带 学生 去 见 院长|dài xuésheng qù jiàn yuànzhǎng",
       "给 学生 考试|gěi xuésheng kǎoshì",
       "帮 学生 准备|bāng xuésheng zhǔnbèi"
      ],
      "e": 7,
      "x": {
       "y": "Dòng 8: 下星期我带你去见院长.",
       "n": [
        "Dòng 8 có nói phải thi, nhưng không nói thầy cho thi vào tuần sau.",
        "Thầy bảo sinh viên tự chuẩn bị trước."
       ],
       "g": "带 + người + 去 + động từ = dẫn ai đi làm gì. 院长 = trưởng khoa."
      }
     }
    ]
   },
   {
    "id": "b51-k2",
    "t": "Ngôi trường của tôi",
    "hz": "我的学院",
    "lines": [
     "|我们 学院 不大， 但是 很 有名。|wǒmen xuéyuàn búdà, dànshì hěn yǒumíng.|Trường tôi không lớn nhưng rất nổi tiếng.",
     "|这里 的 师生 关系 很 好， 下课 以后， 老师 常常 和 学生 一起 在 操场 上 打球。|zhèlǐ de shīshēng guānxì hěn hǎo, xiàkè yǐhòu, lǎoshī chángcháng hé xuésheng yìqǐ zài cāochǎng shang dǎqiú.|Quan hệ thầy trò ở đây rất tốt, sau giờ học thầy cô thường chơi bóng cùng sinh viên ngoài sân trường.",
     "|中午 大家 都 去 食堂 吃饭， 那里 的 菜 又 便宜 又 好吃。|zhōngwǔ dàjiā dōu qù shítáng chīfàn, nàlǐ de cài yòu piányi yòu hǎochī.|Buổi trưa mọi người đều đến nhà ăn, món ở đó vừa rẻ vừa ngon.",
     "|教 我们 语言 课 的 老师 是 一 位 年轻 的 博士。|jiāo wǒmen yǔyán kè de lǎoshī shì yí wèi niánqīng de bóshì.|Người dạy chúng tôi môn ngôn ngữ là một tiến sĩ trẻ.",
     "|他 的 教学 方法 跟 别人 不 一样： 课堂 上， 他 说 得 少， 学生 说 得 多。|tā de jiàoxué fāngfǎ gēn biéren bù yíyàng: kètáng shang, tā shuō de shǎo, xuésheng shuō de duō.|Cách dạy của thầy khác người khác: trên lớp thầy nói ít, sinh viên nói nhiều.",
     "|他 要求 很 高， 每天 都 有 不 少 功课。|tā yāoqiú hěn gāo, měitiān dōu yǒu bù shǎo gōngkè.|Thầy yêu cầu cao, ngày nào cũng có khá nhiều bài tập.",
     "|开始 的 时候 我 觉得 很 累， 现在 任何 人 问 我， 我 都 会 说： 他 的 课 最 有意思。|kāishǐ de shíhou wǒ juéde hěn lèi, xiànzài rènhé rén wèn wǒ, wǒ dōu huì shuō: tā de kè zuì yǒuyìsi.|Lúc đầu tôi thấy rất mệt, còn bây giờ ai hỏi tôi cũng sẽ nói: giờ của thầy thú vị nhất."
    ],
    "qs": [
     {
      "id": "b51-k2-c1",
      "q": "下课 以后， 师生 常常 一起 做 什么？|xiàkè yǐhòu, shīshēng chángcháng yìqǐ zuò shénme?|Sau giờ học, thầy trò thường làm gì cùng nhau?",
      "o": [
       "打球|dǎqiú",
       "做 功课|zuò gōngkè",
       "做饭|zuòfàn"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2: 老师常常和学生一起在操场上打球.",
       "n": [
        "功课 được nhắc ở dòng 6, là bài thầy giao, không phải việc làm cùng nhau.",
        "Mọi người ăn ở nhà ăn (dòng 3), không nấu cơm."
       ],
       "g": "师生 = thầy và trò. 操场 = sân trường."
      }
     },
     {
      "id": "b51-k2-c2",
      "q": "这 位 老师 的 课堂 怎么样？|zhè wèi lǎoshī de kètáng zěnmeyàng?|Lớp học của thầy này thế nào?",
      "o": [
       "学生 说 得 多|xuésheng shuō de duō",
       "老师 说 得 多|lǎoshī shuō de duō",
       "没有 功课|méiyǒu gōngkè"
      ],
      "e": 4,
      "x": {
       "y": "Dòng 5: 他说得少，学生说得多.",
       "n": [
        "Dòng 5 nói ngược lại: 他说得少.",
        "Dòng 6: 每天都有不少功课."
       ],
       "g": "Động từ + 得 + tính từ: 说得多 = nói nhiều. 课堂 = lớp học."
      }
     },
     {
      "id": "b51-k2-c3",
      "q": "现在 他 觉得 他 的 课 怎么样？|xiànzài tā juéde tā de kè zěnmeyàng?|Bây giờ \"tôi\" thấy giờ của thầy thế nào?",
      "o": [
       "最 有意思|zuì yǒuyìsi",
       "太 累 了|tài lèi le",
       "太 简单 了|tài jiǎndān le"
      ],
      "e": 6,
      "x": {
       "y": "Dòng 7: 任何人问我，我都会说：他的课最有意思.",
       "n": [
        "Đó là cảm giác lúc đầu (开始的时候).",
        "Bài nói yêu cầu cao, không nói đơn giản."
       ],
       "g": "任何人…都… = bất kỳ ai cũng…. 开始的时候 … 现在 …: so sánh trước và nay."
      }
     }
    ]
   }
  ]
 },
 "52": {
  "texts": [
   {
    "id": "b52-k1",
    "t": "Nói thế nào cho trôi chảy",
    "hz": "怎么提高口语",
    "lines": [
     "A|你 的 普通话 说 得 真 流利！ 学 了 几 年 了？|nǐ de pǔtōnghuà shuō de zhēn liúlì! xuéle jǐ nián le?|Bạn nói tiếng phổ thông trôi chảy thật! Học mấy năm rồi?",
     "B|三 年 多 了。 但是 语法 方面 我 还有 很 多 错误。|sān nián duō le. dànshì yǔfǎ fāngmiàn wǒ háiyǒu hěn duō cuòwù.|Hơn ba năm rồi. Nhưng về mặt ngữ pháp mình vẫn còn nhiều lỗi.",
     "A|你 是 怎么 提高 口语 的？|nǐ shì zěnme tígāo kǒuyǔ de?|Bạn nâng cao khẩu ngữ bằng cách nào?",
     "B|我 每天 跟 中国 朋友 聊天儿， 听力 和 口语 都 能 练习 到。|wǒ měitiān gēn Zhōngguó péngyou liáotiānr, tīnglì hé kǒuyǔ dōu néng liànxí dào.|Ngày nào mình cũng trò chuyện với bạn Trung Quốc, luyện được cả nghe lẫn nói.",
     "A|我 想 自学 汉语， 可以 吗？|wǒ xiǎng zìxué Hànyǔ, kěyǐ ma?|Mình muốn tự học tiếng Hán, được không?",
     "B|没有 基础 的话， 自学 比较 难。 你 最好 先 跟 老师 学。|méiyǒu jīchǔ dehuà, zìxué bǐjiào nán. nǐ zuìhǎo xiān gēn lǎoshī xué.|Nếu chưa có nền tảng thì tự học khá khó. Tốt nhất bạn nên học với thầy cô trước.",
     "A|老师 常 让 我们 先 预习， 我 总是 忘。|lǎoshī cháng ràng wǒmen xiān yùxí, wǒ zǒngshì wàng.|Thầy cô hay bảo chúng mình xem bài trước, mình toàn quên.",
     "B|预习 很 重要。 例如， 先 看 一 遍 课文， 写 下 不 懂 的 词语， 上课 时 再 提 问题。|yùxí hěn zhòngyào. lìrú, xiān kàn yí biàn kèwén, xiě xià bù dǒng de cíyǔ, shàngkè shí zài tí wèntí.|Xem bài trước rất quan trọng. Ví dụ, đọc trước bài khóa một lượt, ghi lại từ ngữ không hiểu, đến giờ học thì nêu câu hỏi.",
     "A|明白 了！ 那 晚上 我们 一起 去 教室 自习 吧。|míngbai le! nà wǎnshang wǒmen yìqǐ qù jiàoshì zìxí ba.|Mình hiểu rồi! Vậy tối nay chúng mình cùng lên lớp tự học nhé."
    ],
    "qs": [
     {
      "id": "b52-k1-c1",
      "q": "哪个 方面 他 还有 很 多 错误？|nǎge fāngmiàn tā háiyǒu hěn duō cuòwù?|Người này còn nhiều lỗi ở mặt nào?",
      "o": [
       "语法|yǔfǎ",
       "口语|kǒuyǔ",
       "听力|tīnglì"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2: 语法方面我还有很多错误.",
       "n": [
        "Người kia khen nói rất trôi chảy (dòng 1).",
        "Dòng 4 nói đã luyện được kỹ năng nghe."
       ],
       "g": "…方面 = về mặt…. 错误 = lỗi sai."
      }
     },
     {
      "id": "b52-k1-c2",
      "q": "没有 基础 的 人 最好 怎么 学？|méiyǒu jīchǔ de rén zuìhǎo zěnme xué?|Người chưa có nền tảng tốt nhất nên học thế nào?",
      "o": [
       "先 跟 老师 学|xiān gēn lǎoshī xué",
       "先 自学|xiān zìxué",
       "先 学 翻译|xiān xué fānyì"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6: 没有基础的话，自学比较难。你最好先跟老师学.",
       "n": [
        "Dòng 6 nói tự học khá khó khi chưa có nền tảng.",
        "Bài không khuyên học dịch."
       ],
       "g": "…的话 = nếu…. 最好 + động từ = tốt nhất nên…."
      }
     },
     {
      "id": "b52-k1-c3",
      "q": "晚上 他们 要 做 什么？|wǎnshang tāmen yào zuò shénme?|Buổi tối họ sẽ làm gì?",
      "o": [
       "去 教室 自习|qù jiàoshì zìxí",
       "跟 中国 朋友 聊天儿|gēn Zhōngguó péngyou liáotiānr",
       "见 老师|jiàn lǎoshī"
      ],
      "e": 8,
      "x": {
       "y": "Dòng 9: 晚上我们一起去教室自习吧.",
       "n": [
        "Đó là việc một người làm hằng ngày để luyện nói (dòng 4).",
        "Bài không nói buổi tối gặp thầy cô."
       ],
       "g": "自习 = tự học (ôn bài), 自学 = tự học không có thầy."
      }
     }
    ]
   },
   {
    "id": "b52-k2",
    "t": "Một giờ tiếng Hán",
    "hz": "一节汉语课",
    "lines": [
     "|今天 的 汉语 课 很 有意思。|jīntiān de Hànyǔ kè hěn yǒuyìsi.|Giờ tiếng Hán hôm nay rất thú vị.",
     "|老师 问 一 个 词语 的 意思， 大家 的 答案 都 不 一样。|lǎoshī wèn yí ge cíyǔ de yìsi, dàjiā de dá'àn dōu bù yíyàng.|Thầy hỏi nghĩa của một từ, câu trả lời của mọi người đều khác nhau.",
     "|有 个 同学 答 得 不 正确， 但是 老师 没有 生气。|yǒu ge tóngxué dá de bú zhèngquè, dànshì lǎoshī méiyǒu shēngqì.|Có một bạn trả lời không đúng nhưng thầy không giận.",
     "|他 说， 学习 语言 不 怕 错， 每 一 个 错误 都 是 一 次 学习 的 机会。|tā shuō, xuéxí yǔyán bú pà cuò, měi yí ge cuòwù dōu shì yí cì xuéxí de jīhuì.|Thầy nói học ngôn ngữ không sợ sai, mỗi lỗi sai đều là một cơ hội học.",
     "|然后 他 给 我们 举例， 用 三 个 例子 讲 清楚 了 那个 词。|ránhòu tā gěi wǒmen jǔlì, yòng sān ge lìzi jiǎng qīngchule nàge cí.|Sau đó thầy lấy ví dụ cho chúng tôi, dùng ba ví dụ giảng rõ từ đó.",
     "|我 提出 一 个 问题： 为什么 有些 中文 句子 很 难 翻译？|wǒ tíchū yí ge wèntí: wèishénme yǒuxiē Zhōngwén jùzi hěn nán fānyì?|Tôi nêu một câu hỏi: vì sao có những câu tiếng Trung rất khó dịch?",
     "|老师 说， 每 种 语言 的 说法 不同， 不 能 一 个 字 一 个 字 地 翻译。|lǎoshī shuō, měi zhǒng yǔyán de shuōfǎ bùtóng, bù néng yí ge zì yí ge zì de fānyì.|Thầy nói mỗi ngôn ngữ có cách nói khác nhau, không thể dịch từng chữ một.",
     "|汉字 是 很 老 的 文字， 随着 时间 的 变化， 有些 字 的 意思 也 变 了。|hànzì shì hěn lǎo de wénzì, suízhe shíjiān de biànhuà, yǒuxiē zì de yìsi yě biàn le.|Chữ Hán là loại chữ viết rất lâu đời, theo thời gian, nghĩa của một số chữ cũng đã thay đổi.",
     "|随着 水平 的 提高， 我 越 来 越 喜欢 汉语 了。|suízhe shuǐpíng de tígāo, wǒ yuè lái yuè xǐhuan Hànyǔ le.|Trình độ càng nâng lên, tôi càng thích tiếng Hán hơn."
    ],
    "qs": [
     {
      "id": "b52-k2-c1",
      "q": "有 个 同学 答 错 了， 老师 怎么样？|yǒu ge tóngxué dá cuò le, lǎoshī zěnmeyàng?|Có bạn trả lời sai, thầy thế nào?",
      "o": [
       "没有 生气|méiyǒu shēngqì",
       "很 生气|hěn shēngqì",
       "不 让 他 说话|bú ràng tā shuōhuà"
      ],
      "e": 2,
      "x": {
       "y": "Dòng 3: 答得不正确，但是老师没有生气.",
       "n": [
        "Dòng 3 nói thầy không giận.",
        "Bài không có chi tiết này."
       ],
       "g": "答 = trả lời. 正确 = đúng, trái nghĩa với 错误."
      }
     },
     {
      "id": "b52-k2-c2",
      "q": "老师 用 什么 方法 讲 那个 词？|lǎoshī yòng shénme fāngfǎ jiǎng nàge cí?|Thầy dùng cách nào để giảng từ đó?",
      "o": [
       "举例 子|jǔlì zi",
       "翻译 句子|fānyì jùzi",
       "写 汉字|xiě hànzì"
      ],
      "e": 4,
      "x": {
       "y": "Dòng 5: 他给我们举例，用三个例子讲清楚了那个词.",
       "n": [
        "Câu hỏi về dịch là do người kể nêu ra (dòng 6).",
        "Bài không nói thầy viết chữ."
       ],
       "g": "举例 = lấy ví dụ (举例 không mang tân ngữ), 举例子 cùng nghĩa."
      }
     },
     {
      "id": "b52-k2-c3",
      "q": "为什么 不 能 一 个 字 一 个 字 地 翻译？|wèishénme bù néng yí ge zì yí ge zì de fānyì?|Vì sao không thể dịch từng chữ một?",
      "o": [
       "每 种 语言 的 说法 不同|měi zhǒng yǔyán de shuōfǎ bùtóng",
       "汉字 太 多 了|hànzì tài duō le",
       "学生 的 水平 太 低|xuésheng de shuǐpíng tài dī"
      ],
      "e": 6,
      "x": {
       "y": "Dòng 7: 每种语言的说法不同.",
       "n": [
        "Bài không nói về số lượng chữ Hán.",
        "Bài nói trình độ đang nâng lên, và đây không phải lý do thầy nêu."
       ],
       "g": "说法 = cách nói. 随着…的 + danh từ/động từ, … = cùng với…."
      }
     }
    ]
   }
  ]
 },
 "53": {
  "texts": [
   {
    "id": "b53-k1",
    "t": "Xem nhà",
    "hz": "看房子",
    "lines": [
     "A|您 好， 我 在 网上 看到 您 的 房子 要 出租， 现在 还 能 看 吗？|nín hǎo, wǒ zài wǎngshang kàndào nín de fángzi yào chūzū, xiànzài hái néng kàn ma?|Chào chú, cháu thấy trên mạng nhà chú cho thuê, bây giờ còn xem được không ạ?",
     "B|可以， 我 就 是 房东。 这 是 客厅， 对面 是 厨房 和 厕所。|kěyǐ, wǒ jiù shì fángdōng. zhè shì kètīng, duìmiàn shì chúfáng hé cèsuǒ.|Được, tôi là chủ nhà đây. Đây là phòng khách, đối diện là bếp và nhà vệ sinh.",
     "A|客厅 很 大， 家具 也 很 新。|kètīng hěn dà, jiājù yě hěn xīn.|Phòng khách rộng, đồ đạc cũng mới.",
     "B|是 啊， 桌子、 椅子、 床 等 家具 都 有， 门 后 还 挂 着 一 面 镜子。|shì a, zhuōzi, yǐzi, chuáng děng jiājù dōu yǒu, mén hòu hái guàzhe yí miàn jìngzi.|Ừ, bàn, ghế, giường và các đồ khác đều có, sau cửa còn treo một tấm gương.",
     "A|冬天 暖和 吗？|dōngtiān nuǎnhuo ma?|Mùa đông có ấm không ạ?",
     "B|很 暖和。 窗户 向 南， 中午 能 见 到 太阳。|hěn nuǎnhuo. chuānghu xiàng nán, zhōngwǔ néng jiàn dào tàiyáng.|Rất ấm. Cửa sổ hướng nam, buổi trưa có nắng.",
     "A|一 个 月 房租 多少 钱？|yí ge yuè fángzū duōshao qián?|Tiền nhà một tháng bao nhiêu ạ?",
     "B|三 千 五。 这里 是 市区， 去 哪儿 都 方便。|sān qiān wǔ. zhèlǐ shì shìqū, qù nǎr dōu fāngbiàn.|Ba nghìn rưỡi. Đây là khu trung tâm, đi đâu cũng tiện.",
     "A|有点儿 贵， 不过 我 很 喜欢 这里。 三 千 三， 行 吗？|yǒudiǎnr guì, búguò wǒ hěn xǐhuan zhèlǐ. sān qiān sān, xíng ma?|Hơi đắt, nhưng cháu rất thích chỗ này. Ba nghìn ba được không ạ?",
     "B|行。 你 明天 来 拿 钥匙 就 是 了。|xíng. nǐ míngtiān lái ná yàoshi jiù shì le.|Được. Mai cháu cứ đến lấy chìa khóa là được."
    ],
    "qs": [
     {
      "id": "b53-k1-c1",
      "q": "厨房 在 哪儿？|chúfáng zài nǎr?|Nhà bếp ở đâu?",
      "o": [
       "客厅 对面|kètīng duìmiàn",
       "客厅 旁边|kètīng pángbiān",
       "院子 里|yuànzi li"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2: 这是客厅，对面是厨房和厕所.",
       "n": [
        "Dòng 2 nói 对面 (đối diện), không phải bên cạnh.",
        "Hội thoại không nhắc tới sân."
       ],
       "g": "对面 = đối diện. 客厅 = phòng khách, 厨房 = nhà bếp, 厕所 = nhà vệ sinh."
      }
     },
     {
      "id": "b53-k1-c2",
      "q": "为什么 冬天 房子 里 很 暖和？|wèishénme dōngtiān fángzi li hěn nuǎnhuo?|Vì sao mùa đông trong nhà ấm?",
      "o": [
       "窗户 向 南|chuānghu xiàng nán",
       "有 空调|yǒu kōngtiáo",
       "房子 很 小|fángzi hěn xiǎo"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6: 窗户向南，中午能见到太阳.",
       "n": [
        "Bài không nhắc đến điều hòa.",
        "Dòng 3 nói phòng khách rộng."
       ],
       "g": "向 + phương hướng = hướng về…. 暖和 = ấm áp."
      }
     },
     {
      "id": "b53-k1-c3",
      "q": "他们 最后 决定 一 个 月 房租 多少 钱？|tāmen zuìhòu juédìng yí ge yuè fángzū duōshao qián?|Cuối cùng họ chốt tiền nhà một tháng bao nhiêu?",
      "o": [
       "三 千 三|sān qiān sān",
       "三 千 五|sān qiān wǔ",
       "三 千|sān qiān"
      ],
      "e": 8,
      "x": {
       "y": "Dòng 9 hỏi 三千三，行吗？, dòng 10 chủ nhà đáp 行.",
       "n": [
        "Đó là giá ban đầu của chủ nhà (dòng 8).",
        "Không ai nói mức giá này."
       ],
       "g": "…，不过… = …, có điều…. …就是了 = cứ… là được."
      }
     }
    ]
   },
   {
    "id": "b53-k2",
    "t": "Nhà mới của tôi",
    "hz": "我的新家",
    "lines": [
     "|由于 学校 附近 的 房租 很 高， 以前 我 住 在 郊区。|yóuyú xuéxiào fùjìn de fángzū hěn gāo, yǐqián wǒ zhù zài jiāoqū.|Vì tiền nhà gần trường rất cao nên trước đây tôi ở ngoại ô.",
     "|郊区 的 房子 条件 不错， 也 很 便宜， 不过 每天 坐 地铁 要 一 个 半 小时。|jiāoqū de fángzi tiáojiàn búcuò, yě hěn piányi, búguò měitiān zuò dìtiě yào yí ge bàn xiǎoshí.|Nhà ở ngoại ô điều kiện khá tốt, lại rẻ, có điều mỗi ngày đi tàu điện ngầm mất một tiếng rưỡi.",
     "|上 个 月， 我 在 市区 租 到 了 一 间 房子， 并 马上 搬 了 家。|shàng ge yuè, wǒ zài shìqū zū dàole yì jiān fángzi, bìng mǎshàng bānle jiā.|Tháng trước tôi thuê được một phòng ở trung tâm và chuyển nhà ngay.",
     "|新 家 的 周围 有 超市、 银行 和 公园。|xīn jiā de zhōuwéi yǒu chāoshì, yínháng hé gōngyuán.|Xung quanh nhà mới có siêu thị, ngân hàng và công viên.",
     "|我 最 喜欢 的 地方 是 我 的 房间： 打开 窗， 就 能 看见 院子 里 的 花 和 树。|wǒ zuì xǐhuan de dìfang shì wǒ de fángjiān: dǎkāi chuāng, jiù néng kànjiàn yuànzi li de huā hé shù.|Chỗ tôi thích nhất là phòng mình: mở cửa sổ ra là thấy hoa và cây trong sân.",
     "|我 自己 画 了 一 张 画， 挂 在 床 边。|wǒ zìjǐ huàle yì zhāng huà, guà zài chuáng biān.|Tôi tự vẽ một bức tranh, treo cạnh giường.",
     "|我 把 新 家 的 地址 发 给 大明， 请 他 周末 来 做客。|wǒ bǎ xīn jiā de dìzhǐ fā gěi Dàmíng, qǐng tā zhōumò lái zuòkè.|Tôi gửi địa chỉ nhà mới cho Đại Minh, mời cậu ấy cuối tuần đến chơi.",
     "|大明 说： 房子 不大， 不过 很 暖和， 像 自己 的 家 一样。|Dàmíng shuō: fángzi búdà, búguò hěn nuǎnhuo, xiàng zìjǐ de jiā yíyàng.|Đại Minh nói: nhà không to, nhưng rất ấm, giống như nhà mình vậy."
    ],
    "qs": [
     {
      "id": "b53-k2-c1",
      "q": "以前 他 为什么 住 在 郊区？|yǐqián tā wèishénme zhù zài jiāoqū?|Trước đây vì sao người này ở ngoại ô?",
      "o": [
       "学校 附近 的 房租 很 高|xuéxiào fùjìn de fángzū hěn gāo",
       "他 喜欢 安静|tā xǐhuan ānjìng",
       "学校 在 郊区|xuéxiào zài jiāoqū"
      ],
      "e": 0,
      "x": {
       "y": "Dòng 1: 由于学校附近的房租很高，以前我住在郊区.",
       "n": [
        "Bài không nói lý do này.",
        "Từ ngoại ô đến trường mất một tiếng rưỡi (dòng 2)."
       ],
       "g": "由于 + nguyên nhân, đứng ở đầu vế trước. 郊区 = ngoại ô, 市区 = khu trung tâm."
      }
     },
     {
      "id": "b53-k2-c2",
      "q": "从 他 的 房间 能 看见 什么？|cóng tā de fángjiān néng kànjiàn shénme?|Từ phòng của người này nhìn thấy gì?",
      "o": [
       "花 和 树|huā hé shù",
       "超市 和 银行|chāoshì hé yínháng",
       "地铁 站|dìtiě zhàn"
      ],
      "e": 4,
      "x": {
       "y": "Dòng 5: 打开窗，就能看见院子里的花和树.",
       "n": [
        "Đó là những nơi ở xung quanh nhà (dòng 4), không phải thứ nhìn thấy từ cửa sổ.",
        "Tàu điện ngầm chỉ được nhắc khi kể về chỗ ở cũ."
       ],
       "g": "窗 = 窗户 = cửa sổ. 院子 = sân."
      }
     },
     {
      "id": "b53-k2-c3",
      "q": "大明 觉得 新 家 怎么样？|Dàmíng juéde xīn jiā zěnmeyàng?|Đại Minh thấy nhà mới thế nào?",
      "o": [
       "不大， 不过 很 暖和|búdà, búguò hěn nuǎnhuo",
       "很 大， 不过 很 冷|hěn dà, búguò hěn lěng",
       "很 旧|hěn jiù"
      ],
      "e": 7,
      "x": {
       "y": "Dòng 8: 房子不大，不过很暖和.",
       "n": [
        "Dòng 8 nói ngược lại.",
        "Bài không nói nhà cũ."
       ],
       "g": "像…一样 = giống như…. 挂 = treo."
      }
     }
    ]
   }
  ]
 },
 "54": {
  "texts": [
   {
    "id": "b54-k1",
    "t": "Phòng bừa quá",
    "hz": "房间太乱了",
    "lines": [
     "A|你 的 房间 怎么 这么 乱？ 我 来 帮 你 收拾 吧。|nǐ de fángjiān zěnme zhème luàn? wǒ lái bāng nǐ shōushi ba.|Phòng cậu sao bừa thế này? Để mình giúp cậu dọn.",
     "B|太 好 了！ 由于 最近 太 忙， 我 一直 没 时间 整理。|tài hǎo le! yóuyú zuìjìn tài máng, wǒ yìzhí méi shíjiān zhěnglǐ.|Tốt quá! Vì dạo này bận quá, mình mãi không có thời gian sắp xếp.",
     "A|这 双 袜子 破 了， 还 要 吗？|zhè shuāng wàzi pò le, hái yào ma?|Đôi tất này rách rồi, còn dùng không?",
     "B|不要 了， 扔 到 垃圾 桶 里 吧。|búyào le, rēng dào lājī tǒng li ba.|Không dùng nữa, vứt vào thùng rác đi.",
     "A|床 底下 有 毛巾、 牙膏， 还有 一 个 旧 盒子。|chuáng dǐxia yǒu máojīn, yágāo, háiyǒu yí ge jiù hézi.|Dưới gầm giường có khăn mặt, kem đánh răng, còn có một cái hộp cũ.",
     "B|盒子 里 装 的 是 照片， 别 扔！|hézi li zhuāng de shì zhàopiàn, bié rēng!|Trong hộp đựng ảnh đấy, đừng vứt!",
     "A|桌子 也 该 擦 了。 有 纸巾 吗？|zhuōzi yě gāi cā le. yǒu zhǐjīn ma?|Bàn cũng phải lau rồi. Có khăn giấy không?",
     "B|有， 在 那个 塑料 袋子 里。|yǒu, zài nàge sùliào dàizi li.|Có, ở trong cái túi ni lông kia.",
     "A|我们 把 床 抬 起来， 扫 扫 下面 吧。|wǒmen bǎ chuáng tái qǐlai, sǎo sǎo xiàmiàn ba.|Chúng mình nhấc giường lên, quét bên dưới đi.",
     "B|床 太 重 了， 抬 不 动， 推 一下儿 吧。|chuáng tài zhòng le, tái bu dòng, tuī yíxiàr ba.|Giường nặng quá, nhấc không nổi, đẩy một chút thôi."
    ],
    "qs": [
     {
      "id": "b54-k1-c1",
      "q": "为什么 房间 这么 乱？|wèishénme fángjiān zhème luàn?|Vì sao phòng bừa như vậy?",
      "o": [
       "他 最近 太 忙 了|tā zuìjìn tài máng le",
       "他 刚 搬家|tā gāng bānjiā",
       "他 的 朋友 来 过|tā de péngyou láiguo"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2: 由于最近太忙，我一直没时间整理.",
       "n": [
        "Bài không nói vừa chuyển nhà.",
        "Người bạn đến để giúp dọn, không phải làm bừa."
       ],
       "g": "收拾, 整理 = dọn dẹp, sắp xếp. 乱 = lộn xộn."
      }
     },
     {
      "id": "b54-k1-c2",
      "q": "旧 盒子 里 有 什么？|jiù hézi li yǒu shénme?|Trong cái hộp cũ có gì?",
      "o": [
       "照片|zhàopiàn",
       "袜子|wàzi",
       "纸巾|zhǐjīn"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6: 盒子里装的是照片.",
       "n": [
        "Đôi tất rách bị vứt vào thùng rác (dòng 4).",
        "Khăn giấy ở trong túi ni lông (dòng 8)."
       ],
       "g": "装 = đựng. 底下 = bên dưới: 床底下."
      }
     },
     {
      "id": "b54-k1-c3",
      "q": "他们 最后 怎么 做？|tāmen zuìhòu zěnme zuò?|Cuối cùng họ làm thế nào với cái giường?",
      "o": [
       "推 床|tuī chuáng",
       "抬 床|tái chuáng",
       "换 一 张 床|huàn yì zhāng chuáng"
      ],
      "e": 9,
      "x": {
       "y": "Dòng 10: 抬不动，推一下儿吧.",
       "n": [
        "Dòng 10 nói nhấc không nổi (抬不动).",
        "Bài không nói đổi giường."
       ],
       "g": "Động từ + 不动 = không… nổi. 抬 = nhấc, khiêng; 推 = đẩy."
      }
     }
    ]
   },
   {
    "id": "b54-k2",
    "t": "Máy giặt hỏng",
    "hz": "洗衣机坏了",
    "lines": [
     "|昨天 洗衣机 突然 坏 了， 厨房 的 地上 都 是 水。|zuótiān xǐyījī tūrán huài le, chúfáng de dìshang dōu shì shuǐ.|Hôm qua máy giặt đột nhiên hỏng, sàn bếp toàn là nước.",
     "|我 想 自己 修， 就 拿 来 一 把 小 刀， 打开 了 洗衣机。|wǒ xiǎng zìjǐ xiū, jiù ná lái yì bǎ xiǎo dāo, dǎkāile xǐyījī.|Tôi muốn tự sửa, bèn lấy một con dao nhỏ mở máy giặt ra.",
     "|弄 了 一 个 小时， 不但 没 修 好， 还 把 手 弄 破 了。|nòngle yí ge xiǎoshí, búdàn méi xiū hǎo, hái bǎ shǒu nòng pò le.|Loay hoay một tiếng, không những không sửa được mà còn làm xước cả tay.",
     "|我 只能 给 房东 打电话。|wǒ zhǐnéng gěi fángdōng dǎdiànhuà.|Tôi đành phải gọi cho chủ nhà.",
     "|下午 来 了 一 个 工人， 十 分钟 就 修理 好 了。|xiàwǔ láile yí ge gōngrén, shí fēnzhōng jiù xiūlǐ hǎo le.|Buổi chiều một người thợ đến, mười phút là sửa xong.",
     "|他 说， 洗衣机 的 桶 底 有 一 只 小 袜子， 拿 出来 就 没事儿 了。|tā shuō, xǐyījī de tǒng dǐ yǒu yì zhī xiǎo wàzi, ná chūlai jiù méishìr le.|Anh ấy nói dưới đáy lồng máy giặt có một chiếc tất nhỏ, lấy ra là không sao nữa.",
     "|他 并 没有 要 很 多 钱， 还 告诉 我 平时 要 注意 什么。|tā bìng méiyǒu yào hěn duō qián, hái gàosu wǒ píngshí yào zhùyì shénme.|Anh ấy không hề lấy nhiều tiền, còn dặn tôi ngày thường cần chú ý gì.",
     "|工人 走 后， 我 把 地 擦 干净， 把 垃圾 装 进 袋子， 扔 到 楼下 的 垃圾 桶 里。|gōngrén zǒu hòu, wǒ bǎ dì cā gānjìng, bǎ lājī zhuāng jìn dàizi, rēng dào lóuxià de lājī tǒng li.|Người thợ đi rồi, tôi lau sạch sàn, cho rác vào túi rồi vứt vào thùng rác dưới nhà.",
     "|东西 坏 了， 还是 找 人 修 吧， 别 自己 乱 弄。|dōngxi huài le, háishi zhǎo rén xiū ba, bié zìjǐ luàn nòng.|Đồ hỏng thì vẫn nên tìm người sửa, đừng tự mày mò lung tung."
    ],
    "qs": [
     {
      "id": "b54-k2-c1",
      "q": "他 自己 修 洗衣机， 后来 怎么样 了？|tā zìjǐ xiū xǐyījī, hòulái zěnmeyàng le?|Người này tự sửa máy giặt, sau đó thế nào?",
      "o": [
       "没 修 好， 手 也 破 了|méi xiū hǎo, shǒu yě pò le",
       "很 快 就 修 好 了|hěn kuài jiù xiū hǎo le",
       "洗衣机 更 干净 了|xǐyījī gèng gānjìng le"
      ],
      "e": 2,
      "x": {
       "y": "Dòng 3: 不但没修好，还把手弄破了.",
       "n": [
        "Người sửa xong nhanh là người thợ (dòng 5).",
        "Bài không nói vậy."
       ],
       "g": "弄破 = làm rách, làm xước. 不但没…，还… = không những không… mà còn…."
      }
     },
     {
      "id": "b54-k2-c2",
      "q": "洗衣机 为什么 坏 了？|xǐyījī wèishénme huài le?|Vì sao máy giặt hỏng?",
      "o": [
       "里面 有 一 只 小 袜子|lǐmiàn yǒu yì zhī xiǎo wàzi",
       "用 得 太 久 了|yòng de tài jiǔ le",
       "房东 弄 坏 了|fángdōng nòng huài le"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6: 洗衣机的桶底有一只小袜子，拿出来就没事儿了.",
       "n": [
        "Bài không nói máy cũ.",
        "Chủ nhà chỉ được gọi điện nhờ giúp (dòng 4)."
       ],
       "g": "底 = đáy. 只 (zhī) là lượng từ cho một chiếc trong đôi."
      }
     },
     {
      "id": "b54-k2-c3",
      "q": "工人 怎么样？|gōngrén zěnmeyàng?|Người thợ thế nào?",
      "o": [
       "没有 要 很 多 钱|méiyǒu yào hěn duō qián",
       "来 得 太 晚 了|lái de tài wǎn le",
       "没 修 好|méi xiū hǎo"
      ],
      "e": 6,
      "x": {
       "y": "Dòng 7: 他并没有要很多钱.",
       "n": [
        "Bài chỉ nói thợ đến buổi chiều, không chê muộn.",
        "Dòng 5: 十分钟就修理好了."
       ],
       "g": "并 + 没(有)/不 nhấn mạnh phủ định: không hề…."
      }
     }
    ]
   }
  ]
 },
 "55": {
  "texts": [
   {
    "id": "b55-k1",
    "t": "Bà học mua hàng online",
    "hz": "奶奶学网购",
    "lines": [
     "A|奶奶， 您 在 看 什么？|nǎinai, nín zài kàn shénme?|Bà ơi, bà đang xem gì đấy ạ?",
     "B|我 在 学 网购。 这个 网页 上 的 衣服 好看 是 好看， 就 是 太 贵 了。|wǒ zài xué wǎnggòu. zhège wǎngyè shang de yīfu hǎokàn shì hǎokàn, jiù shì tài guì le.|Bà đang học mua hàng online. Quần áo trên trang này đẹp thì đẹp, chỉ là đắt quá.",
     "A|您 看 下面 的 图片， 这 几 件 比较 便宜。|nín kàn xiàmiàn de túpiàn, zhè jǐ jiàn bǐjiào piányi.|Bà xem mấy hình bên dưới, mấy cái này rẻ hơn.",
     "B|那 怎么 付 钱 呢？ 我 只 会 用 现金。|nà zěnme fù qián ne? wǒ zhǐ huì yòng xiànjīn.|Thế trả tiền thế nào? Bà chỉ biết dùng tiền mặt.",
     "A|网上 不 能 用 现金， 要 用 手机 支付。 请 您 输入 密码。|wǎngshang bù néng yòng xiànjīn, yào yòng shǒujī zhīfù. qǐng nín shūrù mìmǎ.|Trên mạng không dùng tiền mặt được, phải thanh toán bằng điện thoại. Bà nhập mật khẩu đi ạ.",
     "B|密码？ 我 忘 了。|mìmǎ? wǒ wàng le.|Mật khẩu à? Bà quên rồi.",
     "A|没关系， 点 这里， 他们 会 给 您 发 一 条 短信， 里面 有 新 密码。|méiguānxi, diǎn zhèlǐ, tāmen huì gěi nín fā yì tiáo duǎnxìn, lǐmiàn yǒu xīn mìmǎ.|Không sao, bà bấm vào đây, họ sẽ gửi cho bà một tin nhắn, trong đó có mật khẩu mới.",
     "B|收到 了， 真 快！|shōudào le, zhēn kuài!|Nhận được rồi, nhanh thật!",
     "A|线下 买 东西 也 可以 扫码， 不光 超市， 甚至 卖 花 的 人 也 能 扫。|xiànxià mǎi dōngxi yě kěyǐ sǎomǎ, bùguāng chāoshì, shènzhì mài huā de rén yě néng sǎo.|Mua hàng ngoài cửa hàng cũng quét mã được, không chỉ siêu thị, thậm chí người bán hoa cũng nhận quét mã.",
     "B|现在 的 生活 真 方便！|xiànzài de shēnghuó zhēn fāngbiàn!|Cuộc sống bây giờ tiện thật!"
    ],
    "qs": [
     {
      "id": "b55-k1-c1",
      "q": "奶奶 觉得 那些 衣服 怎么样？|nǎinai juéde nàxiē yīfu zěnmeyàng?|Bà thấy những bộ quần áo đó thế nào?",
      "o": [
       "好看， 不过 贵|hǎokàn, búguò guì",
       "便宜， 不过 难看|piányi, búguò nánkàn",
       "又 好看 又 便宜|yòu hǎokàn yòu piányi"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2: 好看是好看，就是太贵了.",
       "n": [
        "Dòng 2 nói đẹp và đắt.",
        "Bà chê đắt quá: 就是太贵了."
       ],
       "g": "X 是 X，就是… = X thì X, chỉ là…."
      }
     },
     {
      "id": "b55-k1-c2",
      "q": "奶奶 忘 了 什么？|nǎinai wàngle shénme?|Bà quên gì?",
      "o": [
       "密码|mìmǎ",
       "网址|wǎngzhǐ",
       "手机|shǒujī"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6: 密码？我忘了.",
       "n": [
        "Bà đang mở trang web rồi.",
        "Bà dùng điện thoại để nhận tin nhắn."
       ],
       "g": "密码 = mật khẩu. 短信 = tin nhắn; lượng từ là 条."
      }
     },
     {
      "id": "b55-k1-c3",
      "q": "哪 种 说法 是 对 的？|nǎ zhǒng shuōfǎ shì duì de?|Cách nói nào đúng?",
      "o": [
       "卖 花 的 人 也 能 扫码|mài huā de rén yě néng sǎomǎ",
       "只有 超市 能 扫码|zhǐyǒu chāoshì néng sǎomǎ",
       "网购 能 用 现金|wǎnggòu néng yòng xiànjīn"
      ],
      "e": 8,
      "x": {
       "y": "Dòng 9: 不光超市，甚至卖花的人也能扫.",
       "n": [
        "Dòng 9: 不光超市 = không chỉ siêu thị.",
        "Dòng 5: 网上不能用现金."
       ],
       "g": "不光…，甚至…也… = không chỉ…, thậm chí… cũng…."
      }
     }
    ]
   },
   {
    "id": "b55-k2",
    "t": "Internet và cuộc sống",
    "hz": "互联网和生活",
    "lines": [
     "|互联网 让 我们 的 生活 变 得 很 方便。|hùliánwǎng ràng wǒmen de shēnghuó biàn de hěn fāngbiàn.|Internet khiến cuộc sống của chúng ta trở nên tiện lợi.",
     "|我们 不仅 可以 在 线上 买 东西， 还 可以 免费 看 书、 学习。|wǒmen bùjǐn kěyǐ zài xiànshàng mǎi dōngxi, hái kěyǐ miǎnfèi kàn shū, xuéxí.|Chúng ta không những có thể mua đồ trực tuyến mà còn có thể đọc sách, học tập miễn phí.",
     "|看到 有意思 的 图 或者 新闻， 大家 就 转发 给 朋友。|kàndào yǒuyìsi de tú huòzhě xīnwén, dàjiā jiù zhuǎnfā gěi péngyou.|Thấy hình hay tin tức thú vị là mọi người chuyển tiếp cho bạn bè.",
     "|但是， 网上 的 信息 不 一定 都 是 真的。|dànshì, wǎngshang de xìnxī bù yídìng dōu shì zhēnde.|Nhưng thông tin trên mạng chưa chắc đều là thật.",
     "|上 周， 有 人 给 我 发送 了 一 条 短信， 里面 有 一 个 网址， 说 我 可以 得到 一 个 新 手机。|shàng zhōu, yǒu rén gěi wǒ fāsòngle yì tiáo duǎnxìn, lǐmiàn yǒu yí ge wǎngzhǐ, shuō wǒ kěyǐ dédào yí ge xīn shǒujī.|Tuần trước có người gửi cho tôi một tin nhắn, bên trong có một địa chỉ web, nói tôi có thể nhận một chiếc điện thoại mới.",
     "|我 觉得 很 奇怪， 于是 打电话 问 大明。|wǒ juéde hěn qíguài, yúshì dǎdiànhuà wèn Dàmíng.|Tôi thấy lạ nên gọi điện hỏi Đại Minh.",
     "|他 让 我 不要 点 开， 也 不要 回复。|tā ràng wǒ búyào diǎn kāi, yě búyào huífù.|Cậu ấy bảo tôi đừng bấm vào, cũng đừng trả lời.",
     "|这个 周末 我 去 爬 山， 山 上 没有 信号， 不 能 上网。|zhège zhōumò wǒ qù pá shān, shān shang méiyǒu xìnhào, bù néng shàngwǎng.|Cuối tuần này tôi đi leo núi, trên núi không có sóng, không lên mạng được.",
     "|没有 手机 的 一 天， 我 心里 特别 安静。|méiyǒu shǒujī de yì tiān, wǒ xīnlǐ tèbié ānjìng.|Một ngày không có điện thoại, lòng tôi thấy đặc biệt yên tĩnh."
    ],
    "qs": [
     {
      "id": "b55-k2-c1",
      "q": "短信 里 说 什么？|duǎnxìn li shuō shénme?|Tin nhắn nói gì?",
      "o": [
       "他 可以 得到 一 个 新 手机|tā kěyǐ dédào yí ge xīn shǒujī",
       "他 的 密码 错 了|tā de mìmǎ cuò le",
       "大明 要 去 爬 山|Dàmíng yào qù pá shān"
      ],
      "e": 4,
      "x": {
       "y": "Dòng 5: 说我可以得到一个新手机.",
       "n": [
        "Bài không nhắc đến mật khẩu.",
        "Người đi leo núi là người kể (dòng 8)."
       ],
       "g": "网址 = địa chỉ web. 发送 = gửi (tin)."
      }
     },
     {
      "id": "b55-k2-c2",
      "q": "大明 让 他 怎么 做？|Dàmíng ràng tā zěnme zuò?|Đại Minh bảo người này làm gì?",
      "o": [
       "不要 回复|búyào huífù",
       "马上 点 开|mǎshàng diǎn kāi",
       "转发 给 朋友|zhuǎnfā gěi péngyou"
      ],
      "e": 6,
      "x": {
       "y": "Dòng 7: 不要点开，也不要回复.",
       "n": [
        "Dòng 7 nói đừng bấm vào.",
        "Chuyển tiếp là việc mọi người làm với tin hay (dòng 3)."
       ],
       "g": "回复 = trả lời tin nhắn, thư. …，于是… = …, thế là…."
      }
     },
     {
      "id": "b55-k2-c3",
      "q": "他 在 山 上 为什么 不 能 上网？|tā zài shān shang wèishénme bù néng shàngwǎng?|Vì sao trên núi không lên mạng được?",
      "o": [
       "没有 信号|méiyǒu xìnhào",
       "忘 了 带 手机|wàngle dài shǒujī",
       "手机 坏 了|shǒujī huài le"
      ],
      "e": 7,
      "x": {
       "y": "Dòng 8: 山上没有信号，不能上网.",
       "n": [
        "Bài nói lý do là không có sóng.",
        "Bài không nói điện thoại hỏng."
       ],
       "g": "信号 = sóng, tín hiệu."
      }
     }
    ]
   }
  ]
 },
 "56": {
  "texts": [
   {
    "id": "b56-k1",
    "t": "Gửi đồ về nhà",
    "hz": "寄快递",
    "lines": [
     "A|您 好， 我 要 寄 一 个 快递 到 越南。|nín hǎo, wǒ yào jì yí ge kuàidì dào Yuènán.|Chào anh, tôi muốn gửi chuyển phát nhanh sang Việt Nam.",
     "B|好 的。 请 先 填写 这 张 表格， 再 给 我 看 一下儿 您 的 证件。|hǎo de. qǐng xiān tiánxiě zhè zhāng biǎogé, zài gěi wǒ kàn yíxiàr nín de zhèngjiàn.|Vâng. Mời chị điền tờ đơn này trước, rồi cho tôi xem giấy tờ của chị.",
     "A|我 是 留学生， 没有 身份证， 护照 可以 吗？|wǒ shì liúxuéshēng, méiyǒu shēnfènzhèng, hùzhào kěyǐ ma?|Tôi là du học sinh, không có căn cước, hộ chiếu được không?",
     "B|可以。 里面 装 的 是 什么？|kěyǐ. lǐmiàn zhuāng de shì shénme?|Được ạ. Bên trong đựng gì vậy?",
     "A|一些 学习 资料， 还有 给 我 妈妈 买 的 衣服。|yìxiē xuéxí zīliào, háiyǒu gěi wǒ māma mǎi de yīfu.|Một ít tài liệu học tập, với quần áo mua cho mẹ tôi.",
     "B|费用 是 一 百 八 十 五 块。|fèiyong shì yì bǎi bāshíwǔ kuài.|Chi phí là một trăm tám mươi lăm tệ.",
     "A|我 没有 零钱， 可以 扫码 吗？|wǒ méiyǒu língqián, kěyǐ sǎomǎ ma?|Tôi không có tiền lẻ, quét mã được không?",
     "B|可以。 下次 您 打 个 电话 就 行， 我们 上门 取 货。|kěyǐ. xiàcì nín dǎ ge diànhuà jiù xíng, wǒmen shàngmén qǔ huò.|Được ạ. Lần sau chị chỉ cần gọi điện, chúng tôi đến tận nơi lấy hàng.",
     "A|上门 收费 吗？|shàngmén shōufèi ma?|Đến tận nơi có tính phí không?",
     "B|不 收费。 您 的 东西 大概 十 天 能 到。|bù shōufèi. nín de dōngxi dàgài shí tiān néng dào.|Không ạ. Đồ của chị khoảng mười ngày là đến."
    ],
    "qs": [
     {
      "id": "b56-k1-c1",
      "q": "他 用 什么 证件？|tā yòng shénme zhèngjiàn?|Người gửi dùng giấy tờ gì?",
      "o": [
       "护照|hùzhào",
       "身份证|shēnfènzhèng",
       "学生 证|xuésheng zhèng"
      ],
      "e": 2,
      "x": {
       "y": "Dòng 3: 护照可以吗？, dòng 4 nhân viên đáp 可以.",
       "n": [
        "Dòng 3: 没有身份证.",
        "Hội thoại không nhắc đến thẻ sinh viên."
       ],
       "g": "证件 = giấy tờ tùy thân. 填写表格 = điền đơn."
      }
     },
     {
      "id": "b56-k1-c2",
      "q": "他 寄 的 是 什么？|tā jì de shì shénme?|Người này gửi gì?",
      "o": [
       "资料 和 衣服|zīliào hé yīfu",
       "吃 的 东西|chī de dōngxi",
       "护照 和 表格|hùzhào hé biǎogé"
      ],
      "e": 4,
      "x": {
       "y": "Dòng 5: 一些学习资料，还有给我妈妈买的衣服.",
       "n": [
        "Bài không nhắc đến đồ ăn.",
        "Đó là thứ dùng để làm thủ tục gửi."
       ],
       "g": "寄 = gửi (bưu điện), 取 = lấy."
      }
     },
     {
      "id": "b56-k1-c3",
      "q": "下次 他 可以 怎么 做？|xiàcì tā kěyǐ zěnme zuò?|Lần sau người này có thể làm thế nào?",
      "o": [
       "打电话， 让 人 上门 取|dǎdiànhuà, ràng rén shàngmén qǔ",
       "去 机场 寄|qù jīchǎng jì",
       "多 付 一点儿 钱|duō fù yìdiǎnr qián"
      ],
      "e": 7,
      "x": {
       "y": "Dòng 8: 下次您打个电话就行，我们上门取货.",
       "n": [
        "Bài không nói vậy.",
        "Dòng 10 nói đến tận nơi không thu phí."
       ],
       "g": "上门 = đến tận nhà. 收费 = thu phí."
      }
     }
    ]
   },
   {
    "id": "b56-k2",
    "t": "Hồ sơ của tôi",
    "hz": "申请研究生",
    "lines": [
     "|为了 申请 研究生， 我 准备 了 很 多 材料。|wèile shēnqǐng yánjiūshēng, wǒ zhǔnbèile hěn duō cáiliào.|Để đăng ký học cao học, tôi chuẩn bị rất nhiều giấy tờ.",
     "|学校 要 两 张 表 和 一 封 王 教授 写 的 信， 还 要 复印 护照。|xuéxiào yào liǎng zhāng biǎo hé yì fēng Wáng jiàoshòu xiě de xìn, hái yào fùyìn hùzhào.|Trường cần hai tờ đơn và một bức thư do giáo sư Vương viết, còn phải photocopy hộ chiếu.",
     "|我 家 没有 打印机， 于是 我 去 学校 旁边 的 小 店 打印 文件。|wǒ jiā méiyǒu dǎyìnjī, yúshì wǒ qù xuéxiào pángbiān de xiǎo diàn dǎyìn wénjiàn.|Nhà tôi không có máy in, thế là tôi ra cửa hàng nhỏ cạnh trường in tài liệu.",
     "|这些 文件 我 都 存 在 电脑 里， 不 怕 丢。|zhèxiē wénjiàn wǒ dōu cún zài diànnǎo li, bú pà diū.|Những tài liệu này tôi đều lưu trong máy tính, không sợ mất.",
     "|寄 出 材料 以后， 我 每天 都 查 邮箱， 甚至 晚上 也 睡 不 好。|jì chū cáiliào yǐhòu, wǒ měitiān dōu chá yóuxiāng, shènzhì wǎnshang yě shuì bu hǎo.|Gửi hồ sơ xong, ngày nào tôi cũng kiểm tra hộp thư, thậm chí ban đêm cũng ngủ không ngon.",
     "|一 个 星期 后， 学校 终于 回信 了， 请 我 下 个 月 去 考试。|yí ge xīngqī hòu, xuéxiào zhōngyú huíxìn le, qǐng wǒ xià ge yuè qù kǎoshì.|Một tuần sau, cuối cùng trường cũng hồi âm, mời tôi tháng sau đến thi.",
     "|考试 费 是 一 百 块， 要 在 网上 付。|kǎoshì fèi shì yì bǎi kuài, yào zài wǎngshang fù.|Phí thi là một trăm tệ, phải trả trên mạng.",
     "|我 马上 订 了 去 那个 城市 的 高铁 票。|wǒ mǎshàng dìngle qù nàge chéngshì de gāotiě piào.|Tôi đặt ngay vé tàu cao tốc đến thành phố đó.",
     "|大明 说， 别 忘 了 带 学生 证， 买 票 能 便宜 一点儿。|Dàmíng shuō, bié wàngle dài xuésheng zhèng, mǎi piào néng piányi yìdiǎnr.|Đại Minh nói đừng quên mang thẻ sinh viên, mua vé có thể rẻ hơn một chút."
    ],
    "qs": [
     {
      "id": "b56-k2-c1",
      "q": "他 去 小 店 做 什么？|tā qù xiǎo diàn zuò shénme?|Người này đến cửa hàng nhỏ làm gì?",
      "o": [
       "打印 文件|dǎyìn wénjiàn",
       "买 打印机|mǎi dǎyìnjī",
       "寄 快递|jì kuàidì"
      ],
      "e": 2,
      "x": {
       "y": "Dòng 3: 我去学校旁边的小店打印文件.",
       "n": [
        "Dòng 3 nói nhà không có máy in nên ra ngoài in, không phải đi mua.",
        "Bài không nói gửi đồ ở cửa hàng này."
       ],
       "g": "打印 = in, 复印 = photocopy, 打印机 = máy in."
      }
     },
     {
      "id": "b56-k2-c2",
      "q": "寄 出 材料 以后， 他 怎么样？|jì chū cáiliào yǐhòu, tā zěnmeyàng?|Sau khi gửi hồ sơ, người này thế nào?",
      "o": [
       "晚上 睡 不 好|wǎnshang shuì bu hǎo",
       "心里 很 放心|xīnlǐ hěn fàngxīn",
       "忘 了 这 件 事|wàngle zhè jiàn shì"
      ],
      "e": 4,
      "x": {
       "y": "Dòng 5: 甚至晚上也睡不好.",
       "n": [
        "Ngày nào cũng kiểm tra hộp thư, cho thấy đang sốt ruột.",
        "Dòng 5: 我每天都查邮箱."
       ],
       "g": "甚至…也… = thậm chí… cũng…."
      }
     },
     {
      "id": "b56-k2-c3",
      "q": "学校 回信 说 什么？|xuéxiào huíxìn shuō shénme?|Trường hồi âm nói gì?",
      "o": [
       "请 他 去 考试|qǐng tā qù kǎoshì",
       "请 他 再 寄 一 次 材料|qǐng tā zài jì yí cì cáiliào",
       "不要 他 了|búyào tā le"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6: 学校终于回信了，请我下个月去考试.",
       "n": [
        "Bài không nói phải gửi lại.",
        "Trường mời đến thi, không từ chối."
       ],
       "g": "回信 = hồi âm. 订票 = đặt vé."
      }
     }
    ]
   }
  ]
 },
 "57": {
  "texts": [
   {
    "id": "b57-k1",
    "t": "Xin lỗi cậu",
    "hz": "我想跟你道歉",
    "lines": [
     "A|抱歉， 这么 晚 来 打扰 你。 我 想 跟 你 道歉。|bàoqiàn, zhème wǎn lái dǎrǎo nǐ. wǒ xiǎng gēn nǐ dàoqiàn.|Xin lỗi, muộn thế này còn đến làm phiền cậu. Mình muốn xin lỗi cậu.",
     "B|怎么 了？ 进来 说 吧。|zěnme le? jìnlai shuō ba.|Sao thế? Vào nhà nói đi.",
     "A|昨天 我 答应 陪 你 去 医院， 可是 我 忘 了， 手机 也 关机 了。|zuótiān wǒ dāying péi nǐ qù yīyuàn, kěshì wǒ wàng le, shǒujī yě guānjī le.|Hôm qua mình nhận lời đi bệnh viện cùng cậu, nhưng mình quên mất, điện thoại cũng tắt.",
     "B|我 等 了 你 半 个 小时， 后来 自己 去 了。|wǒ děngle nǐ bàn ge xiǎoshí, hòulái zìjǐ qù le.|Mình đợi cậu nửa tiếng, sau đó tự đi.",
     "A|你 能 原谅 我 吗？|nǐ néng yuánliàng wǒ ma?|Cậu tha lỗi cho mình được không?",
     "B|没事儿。 我 以为 你 不 想 去， 是 我 误会 你 了。|méishìr. wǒ yǐwéi nǐ bù xiǎng qù, shì wǒ wùhuì nǐ le.|Không sao. Mình tưởng cậu không muốn đi, là mình hiểu lầm cậu.",
     "A|下次 我 一定 陪 你 去。|xiàcì wǒ yídìng péi nǐ qù.|Lần sau mình nhất định đi cùng cậu.",
     "B|下 周 三 早上 八 点， 你 来 得 了 吗？ 来不及 的话， 我 就 自己 去。|xià zhōu sān zǎoshang bā diǎn, nǐ lái de liǎo ma? láibují dehuà, wǒ jiù zìjǐ qù.|Tám giờ sáng thứ tư tuần sau, cậu đến được không? Không kịp thì mình tự đi.",
     "A|来得及！ 我 六 点 就 起床。|láidejí! wǒ liù diǎn jiù qǐchuáng.|Kịp mà! Sáu giờ mình đã dậy rồi.",
     "B|好。 先 喝 杯 茶 吧， 别的 事 明天 再说。|hǎo. xiān hē bēi chá ba, biéde shì míngtiān zàishuō.|Được. Uống cốc trà đã, chuyện khác mai hãy nói."
    ],
    "qs": [
     {
      "id": "b57-k1-c1",
      "q": "昨天 他 为什么 没 去 医院？|zuótiān tā wèishénme méi qù yīyuàn?|Hôm qua vì sao người này không đến bệnh viện?",
      "o": [
       "他 忘 了|tā wàng le",
       "他 生病 了|tā shēngbìng le",
       "他 不 想 去|tā bù xiǎng qù"
      ],
      "e": 2,
      "x": {
       "y": "Dòng 3: 可是我忘了，手机也关机了.",
       "n": [
        "Bài không nói người này ốm.",
        "Đó là điều người kia hiểu lầm (dòng 6)."
       ],
       "g": "答应 = nhận lời. 陪 + người + 去 = đi cùng ai."
      }
     },
     {
      "id": "b57-k1-c2",
      "q": "朋友 误会 了 什么？|péngyou wùhuìle shénme?|Người bạn hiểu lầm điều gì?",
      "o": [
       "以为 他 不 想 去|yǐwéi tā bù xiǎng qù",
       "以为 他 生气 了|yǐwéi tā shēngqì le",
       "以为 他 丢 了 手机|yǐwéi tā diūle shǒujī"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6: 我以为你不想去，是我误会你了.",
       "n": [
        "Bài không nói vậy.",
        "Điện thoại tắt máy, không phải mất (dòng 3)."
       ],
       "g": "以为 = tưởng (nhưng không phải). 误会 = hiểu lầm."
      }
     },
     {
      "id": "b57-k1-c3",
      "q": "他们 下次 什么 时候 去 医院？|tāmen xiàcì shénme shíhou qù yīyuàn?|Lần sau họ đi bệnh viện khi nào?",
      "o": [
       "下 周 三 早上|xià zhōu sān zǎoshang",
       "明天 早上|míngtiān zǎoshang",
       "下 周 三 晚上|xià zhōu sān wǎnshang"
      ],
      "e": 7,
      "x": {
       "y": "Dòng 8: 下周三早上八点.",
       "n": [
        "明天 ở dòng 10 là nói về chuyện khác.",
        "Dòng 8: 早上八点."
       ],
       "g": "来得及 = kịp, 来不及 = không kịp. Động từ + 得了 = làm được: 来得了."
      }
     }
    ]
   },
   {
    "id": "b57-k2",
    "t": "Bác hàng xóm",
    "hz": "对面的老师傅",
    "lines": [
     "|刚 搬 到 这里 的 时候， 我 一 个 人 也 不 认识。|gāng bān dào zhèlǐ de shíhou, wǒ yí ge rén yě bú rènshi.|Lúc mới chuyển đến đây, tôi không quen một ai.",
     "|有 一 天 晚上， 有 人 敲 门， 是 住 在 对面 的 一 位 老 师傅。|yǒu yì tiān wǎnshang, yǒu rén qiāo mén, shì zhù zài duìmiàn de yí wèi lǎo shīfu.|Một buổi tối có người gõ cửa, là một bác thợ già ở nhà đối diện.",
     "|他 很 有 礼貌 地 说： 麻烦 你 帮 我 看 一下儿 电脑， 可以 吗？|tā hěn yǒu lǐmào de shuō: máfan nǐ bāng wǒ kàn yíxiàr diànnǎo, kěyǐ ma?|Bác rất lịch sự nói: phiền cháu xem giúp bác cái máy tính, được không?",
     "|我 没有 拒绝， 很 快 就 帮 他 弄 好 了。|wǒ méiyǒu jùjué, hěn kuài jiù bāng tā nòng hǎo le.|Tôi không từ chối, chẳng mấy chốc đã sửa xong giúp bác.",
     "|为了 感谢 我， 他 送 给 我 一 盘 饺子。|wèile gǎnxiè wǒ, tā sòng gěi wǒ yì pán jiǎozi.|Để cảm ơn tôi, bác tặng tôi một đĩa sủi cảo.",
     "|从 那 天 起， 我们 见面 都 打招呼， 也 常常 互相 帮忙。|cóng nà tiān qǐ, wǒmen jiànmiàn dōu dǎzhāohu, yě chángcháng hùxiāng bāngmáng.|Từ hôm đó, gặp nhau chúng tôi đều chào hỏi, cũng hay giúp đỡ lẫn nhau.",
     "|老 师傅 既 热情 又 友好， 我 难过 的 时候， 他 总是 鼓励 我。|lǎo shīfu jì rèqíng yòu yǒuhǎo, wǒ nánguò de shíhou, tā zǒngshì gǔlì wǒ.|Bác vừa nhiệt tình vừa thân thiện, lúc tôi buồn bác luôn động viên tôi.",
     "|他 说， 邻居 应该 相互 支持： 你 关心 对方， 对方 也 会 关心 你。|tā shuō, línjū yīnggāi xiānghù zhīchí: nǐ guānxīn duìfāng, duìfāng yě huì guānxīn nǐ.|Bác nói hàng xóm nên ủng hộ lẫn nhau: mình quan tâm người ta thì người ta cũng sẽ quan tâm mình."
    ],
    "qs": [
     {
      "id": "b57-k2-c1",
      "q": "老 师傅 为什么 来 敲 门？|lǎo shīfu wèishénme lái qiāo mén?|Vì sao bác thợ già đến gõ cửa?",
      "o": [
       "电脑 有 问题|diànnǎo yǒu wèntí",
       "要 送 饺子|yào sòng jiǎozi",
       "想 认识 新 邻居|xiǎng rènshi xīn línjū"
      ],
      "e": 2,
      "x": {
       "y": "Dòng 3: 麻烦你帮我看一下儿电脑.",
       "n": [
        "Tặng sủi cảo là để cảm ơn, sau khi đã được giúp (dòng 5).",
        "Bác nhờ xem máy tính, không phải đến làm quen."
       ],
       "g": "麻烦你… = phiền bạn… (nhờ lịch sự). 敲门 = gõ cửa."
      }
     },
     {
      "id": "b57-k2-c2",
      "q": "老 师傅 是 一 个 怎么样 的 人？|lǎo shīfu shì yí ge zěnmeyàng de rén?|Bác thợ già là người thế nào?",
      "o": [
       "既 热情 又 友好|jì rèqíng yòu yǒuhǎo",
       "不 喜欢 说话|bù xǐhuan shuōhuà",
       "总是 很 难过|zǒngshì hěn nánguò"
      ],
      "e": 6,
      "x": {
       "y": "Dòng 7: 老师傅既热情又友好.",
       "n": [
        "Bác chào hỏi, động viên người kể.",
        "Người buồn là người kể, còn bác động viên."
       ],
       "g": "既…又… = vừa… vừa…. 鼓励 = động viên."
      }
     },
     {
      "id": "b57-k2-c3",
      "q": "他 认为 邻居 应该 怎么样？|tā rènwéi línjū yīnggāi zěnmeyàng?|Bác cho rằng hàng xóm nên thế nào?",
      "o": [
       "相互 支持|xiānghù zhīchí",
       "不要 打扰 对方|búyào dǎrǎo duìfāng",
       "每天 一起 吃饭|měitiān yìqǐ chīfàn"
      ],
      "e": 7,
      "x": {
       "y": "Dòng 8: 邻居应该相互支持.",
       "n": [
        "Bác nói nên quan tâm nhau, không phải tránh nhau.",
        "Bài không nói vậy."
       ],
       "g": "互相 = 相互 = lẫn nhau, đứng trước động từ. 对方 = đối phương."
      }
     }
    ]
   }
  ]
 },
 "58": {
  "texts": [
   {
    "id": "b58-k1",
    "t": "Hẹn nhau tụ họp",
    "hz": "周六聚一聚",
    "lines": [
     "A|喂， 大明， 周 六 晚上 有 时间 吗？ 我 想 邀请 你 参加 一 个 聚会。|wèi, Dàmíng, zhōu liù wǎnshang yǒu shíjiān ma? wǒ xiǎng yāoqǐng nǐ cānjiā yí ge jùhuì.|Alô, Đại Minh, tối thứ bảy có rảnh không? Mình muốn mời cậu tham gia một buổi tụ họp.",
     "B|有 什么 好 事？|yǒu shénme hǎo shì?|Có chuyện gì vui thế?",
     "A|我 考 上 研究生 了， 想 跟 老 同学 聚 一 聚， 庆祝 一下儿。|wǒ kǎo shang yánjiūshēng le, xiǎng gēn lǎo tóngxué jù yi jù, qìngzhù yíxiàr.|Mình đỗ cao học rồi, muốn tụ tập với bạn học cũ, ăn mừng một chút.",
     "B|祝贺 你！ 都 有 谁？|zhùhè nǐ! dōu yǒu shéi?|Chúc mừng cậu! Có những ai?",
     "A|还有 小 李 和 他 女朋友， 他们 俩 下 个 月 结婚。|háiyǒu Xiǎo Lǐ hé tā nǚpéngyou, tāmen liǎ xià ge yuè jiéhūn.|Còn có Tiểu Lý và bạn gái cậu ấy, hai người tháng sau cưới.",
     "B|真的 吗？ 他们 是 怎么 开始 的？|zhēnde ma? tāmen shì zěnme kāishǐ de?|Thật à? Họ bắt đầu thế nào?",
     "A|第 一 次 约会， 小 李 在 雪 里 给 她 唱歌， 唱 了 半 个 小时。|dì yī cì yuēhuì, Xiǎo Lǐ zài xuě li gěi tā chànggē, chàngle bàn ge xiǎoshí.|Lần đầu hẹn hò, Tiểu Lý đứng dưới tuyết hát cho cô ấy nghe, hát nửa tiếng liền.",
     "B|太 浪漫 了！ 那 我们 得 准备 红包 了。|tài làngmàn le! nà wǒmen děi zhǔnbèi hóngbāo le.|Lãng mạn quá! Thế thì chúng mình phải chuẩn bị phong bì mừng rồi.",
     "A|在 哪儿 聚餐， 咱们 商量 一下儿 吧。|zài nǎr jùcān, zánmen shāngliang yíxiàr ba.|Liên hoan ở đâu, chúng mình bàn một chút đi.",
     "B|去 学校 旁边 的 饭馆 吧， 现在 订 还 来得及。|qù xuéxiào pángbiān de fànguǎn ba, xiànzài dìng hái láidejí.|Đến quán ăn cạnh trường đi, bây giờ đặt vẫn kịp."
    ],
    "qs": [
     {
      "id": "b58-k1-c1",
      "q": "他们 为什么 要 聚会？|tāmen wèishénme yào jùhuì?|Vì sao họ muốn tụ họp?",
      "o": [
       "他 考 上 研究生 了|tā kǎo shang yánjiūshēng le",
       "小 李 要 出国|Xiǎo Lǐ yào chūguó",
       "大明 过 生日|Dàmíng guò shēngrì"
      ],
      "e": 2,
      "x": {
       "y": "Dòng 3: 我考上研究生了，想…庆祝一下儿.",
       "n": [
        "Bài nói Tiểu Lý sắp cưới, không phải ra nước ngoài.",
        "Bài không nhắc đến sinh nhật."
       ],
       "g": "考上 = thi đỗ vào. 庆祝 = ăn mừng, 祝贺 + người = chúc mừng ai."
      }
     },
     {
      "id": "b58-k1-c2",
      "q": "小 李 第 一 次 约会 做 了 什么？|Xiǎo Lǐ dì yī cì yuēhuì zuòle shénme?|Lần đầu hẹn hò Tiểu Lý đã làm gì?",
      "o": [
       "唱歌|chànggē",
       "送 红包|sòng hóngbāo",
       "请客 吃饭|qǐngkè chīfàn"
      ],
      "e": 6,
      "x": {
       "y": "Dòng 7: 小李在雪里给她唱歌.",
       "n": [
        "红包 là tiền mừng cưới bạn bè chuẩn bị (dòng 8).",
        "Bài không nói vậy."
       ],
       "g": "约会 = hẹn hò. 浪漫 = lãng mạn."
      }
     },
     {
      "id": "b58-k1-c3",
      "q": "他们 要 在 哪儿 聚餐？|tāmen yào zài nǎr jùcān?|Họ sẽ liên hoan ở đâu?",
      "o": [
       "学校 旁边 的 饭馆|xuéxiào pángbiān de fànguǎn",
       "小 李 家|Xiǎo Lǐ jiā",
       "学校 的 食堂|xuéxiào de shítáng"
      ],
      "e": 9,
      "x": {
       "y": "Dòng 10: 去学校旁边的饭馆吧.",
       "n": [
        "Bài không nói đến nhà Tiểu Lý.",
        "Dòng 10 nói quán ăn cạnh trường, không phải nhà ăn."
       ],
       "g": "聚餐 = ăn uống chung. 俩 = hai người (他们俩, không thêm 个)."
      }
     }
    ]
   },
   {
    "id": "b58-k2",
    "t": "Bạn cũ",
    "hz": "老同学",
    "lines": [
     "|周 六 晚上， 我们 六 个 老 同学 聚 在 一起 吃饭。|zhōu liù wǎnshang, wǒmen liù ge lǎo tóngxué jù zài yìqǐ chīfàn.|Tối thứ bảy, sáu bạn học cũ chúng tôi tụ tập ăn cơm.",
     "|大家 好久 没 联系 了， 但是 感情 还 像 以前 一样 好。|dàjiā hǎojiǔ méi liánxì le, dànshì gǎnqíng hái xiàng yǐqián yíyàng hǎo.|Mọi người lâu rồi không liên lạc, nhưng tình cảm vẫn tốt như xưa.",
     "|我们 互相 交流， 谈 工作， 谈 学习， 也 谈 爱情。|wǒmen hùxiāng jiāoliú, tán gōngzuò, tán xuéxí, yě tán àiqíng.|Chúng tôi trò chuyện với nhau, nói về công việc, học hành, cả tình yêu nữa.",
     "|大明 既 聪明 又 幽默， 他 讲 了 几 个 笑话， 大家 笑 得 饭 都 吃 不 下去 了。|Dàmíng jì cōngmíng yòu yōumò, tā jiǎngle jǐ ge xiàohua, dàjiā xiào de fàn dōu chī bu xiàqù le.|Đại Minh vừa thông minh vừa hài hước, cậu ấy kể mấy chuyện cười, mọi người cười đến không ăn nổi cơm.",
     "|后来 我们 讨论 了 一 个 问题： 爱情 和 友情， 哪个 更 重要？|hòulái wǒmen tǎolùnle yí ge wèntí: àiqíng hé yǒuqíng, nǎge gèng zhòngyào?|Sau đó chúng tôi thảo luận một câu hỏi: tình yêu và tình bạn, cái nào quan trọng hơn?",
     "|小 李 说： 爱情 像 酒， 友情 像 茶， 生活 里 都 需要。|Xiǎo Lǐ shuō: àiqíng xiàng jiǔ, yǒuqíng xiàng chá, shēnghuó li dōu xūyào.|Tiểu Lý nói: tình yêu như rượu, tình bạn như trà, cuộc sống cần cả hai.",
     "|他 还 约 大家 下 个 月 去 他 的 新 家 做客。|tā hái yuē dàjiā xià ge yuè qù tā de xīn jiā zuòkè.|Cậu ấy còn hẹn mọi người tháng sau đến nhà mới của cậu ấy chơi.",
     "|最后， 我们 一起 说： 祝 大家 健康 快乐， 为 我们 的 友谊 干杯！|zuìhòu, wǒmen yìqǐ shuō: zhù dàjiā jiànkāng kuàilè, wèi wǒmen de yǒuyì gānbēi!|Cuối cùng chúng tôi cùng nói: chúc mọi người mạnh khỏe vui vẻ, cạn ly vì tình bạn của chúng ta!"
    ],
    "qs": [
     {
      "id": "b58-k2-c1",
      "q": "他们 现在 的 感情 怎么样？|tāmen xiànzài de gǎnqíng zěnmeyàng?|Tình cảm của họ bây giờ thế nào?",
      "o": [
       "跟 以前 一样 好|gēn yǐqián yíyàng hǎo",
       "没有 以前 好|méiyǒu yǐqián hǎo",
       "不 太 好|bú tài hǎo"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2: 感情还像以前一样好.",
       "n": [
        "Dòng 2 nói vẫn tốt như xưa.",
        "Trái với dòng 2."
       ],
       "g": "像…一样 + tính từ = … như…. 联系 = liên lạc."
      }
     },
     {
      "id": "b58-k2-c2",
      "q": "大家 为什么 笑？|dàjiā wèishénme xiào?|Vì sao mọi người cười?",
      "o": [
       "大明 讲 了 笑话|Dàmíng jiǎngle xiàohua",
       "小 李 唱 了 歌|Xiǎo Lǐ chàngle gē",
       "大明 喝 多 了|Dàmíng hē duō le"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4: 他讲了几个笑话，大家笑得饭都吃不下去了.",
       "n": [
        "Hát là chuyện buổi hẹn đầu tiên ở bài trước.",
        "Bài không nói vậy."
       ],
       "g": "幽默 = hài hước. 笑得… = cười đến mức…."
      }
     },
     {
      "id": "b58-k2-c3",
      "q": "小 李 认为 友情 像 什么？|Xiǎo Lǐ rènwéi yǒuqíng xiàng shénme?|Tiểu Lý cho rằng tình bạn giống gì?",
      "o": [
       "茶|chá",
       "酒|jiǔ",
       "水|shuǐ"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6: 爱情像酒，友情像茶.",
       "n": [
        "Rượu là tình yêu: 爱情像酒.",
        "Bài không nhắc đến nước."
       ],
       "g": "友情, 友谊 = tình bạn. 为…干杯 = cạn ly vì…."
      }
     }
    ]
   }
  ]
 },
 "59": {
  "texts": [
   {
    "id": "b59-k1",
    "t": "Trong bếp",
    "hz": "好香啊",
    "lines": [
     "A|好 香 啊！ 你 在 做 什么？|hǎo xiāng a! nǐ zài zuò shénme?|Thơm quá! Cậu đang nấu gì đấy?",
     "B|鱼 汤。 你 尝 一下儿， 味道 怎么样？|yú tāng. nǐ cháng yíxiàr, wèidào zěnmeyàng?|Canh cá. Cậu nếm thử đi, mùi vị thế nào?",
     "A|很 鲜， 不过 有点儿 咸， 盐 放 多 了。|hěn xiān, búguò yǒudiǎnr xián, yán fàng duō le.|Rất ngọt nước, có điều hơi mặn, cho nhiều muối quá rồi.",
     "B|那 再 加 一点儿 水。 西红柿 鸡蛋 呢？|nà zài jiā yìdiǎnr shuǐ. xīhóngshì jīdàn ne?|Thế cho thêm ít nước. Còn trứng cà chua?",
     "A|有点儿 酸， 放 一点儿 糖 吧。 这个 红色 的 菜 辣 吗？|yǒudiǎnr suān, fàng yìdiǎnr táng ba. zhège hóngsè de cài là ma?|Hơi chua, cho ít đường đi. Món màu đỏ này có cay không?",
     "B|辣 是 辣， 不过 很 好吃。 今天 有 十 来 个 人， 这些 馒头 够 不 够？|là shì là, búguò hěn hǎochī. jīntiān yǒu shí lái ge rén, zhèxiē mántou gòu bu gòu?|Cay thì cay, nhưng rất ngon. Hôm nay có khoảng mười người, chỗ bánh bao này có đủ không?",
     "A|不 够， 至少 要 二 十 个。 我 去 买 吧， 还 要 什么？|bú gòu, zhìshǎo yào èrshí ge. wǒ qù mǎi ba, hái yào shénme?|Không đủ, ít nhất phải hai mươi cái. Để mình đi mua, còn cần gì nữa?",
     "B|再 买 一点儿 葡萄 和 酸奶。|zài mǎi yìdiǎnr pútao hé suānnǎi.|Mua thêm ít nho và sữa chua.",
     "A|酒 呢？|jiǔ ne?|Còn rượu?",
     "B|白酒 和 葡萄酒 都 有 了， 不 喝 酒 的 人 可以 喝 果汁。|báijiǔ hé pútaojiǔ dōu yǒu le, bù hē jiǔ de rén kěyǐ hē guǒzhī.|Rượu trắng và rượu vang đều có rồi, ai không uống rượu thì uống nước hoa quả."
    ],
    "qs": [
     {
      "id": "b59-k1-c1",
      "q": "鱼 汤 的 味道 怎么样？|yú tāng de wèidào zěnmeyàng?|Canh cá có vị thế nào?",
      "o": [
       "很 鲜， 有点儿 咸|hěn xiān, yǒudiǎnr xián",
       "很 鲜， 有点儿 酸|hěn xiān, yǒudiǎnr suān",
       "太 辣 了|tài là le"
      ],
      "e": 2,
      "x": {
       "y": "Dòng 3: 很鲜，不过有点儿咸，盐放多了.",
       "n": [
        "Chua là món trứng cà chua (dòng 5).",
        "Cay là món màu đỏ (dòng 6)."
       ],
       "g": "鲜 = tươi, ngọt nước. 咸 = mặn. 放多了 = cho nhiều quá."
      }
     },
     {
      "id": "b59-k1-c2",
      "q": "馒头 至少 要 多少 个？|mántou zhìshǎo yào duōshao ge?|Ít nhất cần bao nhiêu cái bánh bao?",
      "o": [
       "二 十 个|èrshí ge",
       "十 来 个|shí lái ge",
       "八 个|bā ge"
      ],
      "e": 6,
      "x": {
       "y": "Dòng 7: 不够，至少要二十个.",
       "n": [
        "十来个 là số người (dòng 6).",
        "Không ai nói con số này."
       ],
       "g": "至少 = ít nhất. 十来个 = khoảng mười. 够 = đủ."
      }
     },
     {
      "id": "b59-k1-c3",
      "q": "不 喝 酒 的 人 喝 什么？|bù hē jiǔ de rén hē shénme?|Người không uống rượu thì uống gì?",
      "o": [
       "果汁|guǒzhī",
       "酸奶|suānnǎi",
       "鱼 汤|yú tāng"
      ],
      "e": 9,
      "x": {
       "y": "Dòng 10: 不喝酒的人可以喝果汁.",
       "n": [
        "Sữa chua là thứ mua thêm, không được nói là để uống thay rượu.",
        "Bài không nói vậy."
       ],
       "g": "白酒 = rượu trắng, 葡萄酒 = rượu vang, 果汁 = nước ép."
      }
     }
    ]
   },
   {
    "id": "b59-k2",
    "t": "Em trai thích đồ ngọt",
    "hz": "弟弟爱吃甜的",
    "lines": [
     "|我 弟弟 最 爱 吃 甜 的 东西。|wǒ dìdi zuì ài chī tián de dōngxi.|Em trai tôi thích ăn đồ ngọt nhất.",
     "|巧克力、 饼干、 汽水， 他 每天 至少 要 吃 一样。|qiǎokèlì, bǐnggān, qìshuǐ, tā měitiān zhìshǎo yào chī yíyàng.|Sô-cô-la, bánh quy, nước ngọt có ga, mỗi ngày nó phải ăn ít nhất một thứ.",
     "|妈妈 说 甜 的 吃 多 了 对 牙 不 好， 可是 他 不 听。|māma shuō tián de chī duōle duì yá bù hǎo, kěshì tā bù tīng.|Mẹ nói ăn nhiều đồ ngọt không tốt cho răng, nhưng nó không nghe.",
     "|上 个 月， 他 牙 疼 得 睡 不 着 觉， 只能 去 医院。|shàng ge yuè, tā yá téng de shuì bu zháo jiào, zhǐnéng qù yīyuàn.|Tháng trước, nó đau răng không ngủ được, đành phải đi bệnh viện.",
     "|医生 给 他 的 药 特别 苦， 他 吃 一 口 就 哭 了。|yīshēng gěi tā de yào tèbié kǔ, tā chī yì kǒu jiù kū le.|Thuốc bác sĩ cho đắng vô cùng, nó uống một ngụm là khóc.",
     "|医生 告诉 他， 要 少 喝 汽水， 做 菜 的 时候 油 和 盐 也 要 少 放。|yīshēng gàosu tā, yào shǎo hē qìshuǐ, zuò cài de shíhou yóu hé yán yě yào shǎo fàng.|Bác sĩ bảo nó phải uống ít nước ngọt, khi nấu ăn dầu và muối cũng phải cho ít.",
     "|现在 他 早上 吃 馒头、 喝 牛奶， 晚上 吃 烤 鱼 和 水果。|xiànzài tā zǎoshang chī mántou, hē niúnǎi, wǎnshang chī kǎo yú hé shuǐguǒ.|Bây giờ buổi sáng nó ăn bánh bao, uống sữa, buổi tối ăn cá nướng và hoa quả.",
     "|昨天 我 问 他 巧克力 是 什么 味， 他 笑 着 说： 我 快 忘 了。|zuótiān wǒ wèn tā qiǎokèlì shì shénme wèi, tā xiàozhe shuō: wǒ kuài wàng le.|Hôm qua tôi hỏi nó sô-cô-la có vị gì, nó cười bảo: em sắp quên rồi."
    ],
    "qs": [
     {
      "id": "b59-k2-c1",
      "q": "弟弟 为什么 去 医院？|dìdi wèishénme qù yīyuàn?|Vì sao em trai phải đi bệnh viện?",
      "o": [
       "牙 疼|yá téng",
       "眼睛 疼|yǎnjing téng",
       "感冒 了|gǎnmào le"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4: 他牙疼得睡不着觉，只能去医院.",
       "n": [
        "Dòng 4 nói đau răng.",
        "Bài không nói bị cảm."
       ],
       "g": "Tính từ/động từ + 得 + bổ ngữ: 疼得睡不着觉 = đau đến mức không ngủ được."
      }
     },
     {
      "id": "b59-k2-c2",
      "q": "医生 让 弟弟 怎么 做？|yīshēng ràng dìdi zěnme zuò?|Bác sĩ bảo em trai làm gì?",
      "o": [
       "少 喝 汽水|shǎo hē qìshuǐ",
       "多 喝 牛奶|duō hē niúnǎi",
       "不 吃 早饭|bù chī zǎofàn"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6: 要少喝汽水，做菜的时候油和盐也要少放.",
       "n": [
        "Uống sữa là việc em tự đổi sau này (dòng 7), bác sĩ không dặn.",
        "Bài nói buổi sáng em ăn bánh bao."
       ],
       "g": "少 + động từ = … ít đi. 油 = dầu, 盐 = muối."
      }
     },
     {
      "id": "b59-k2-c3",
      "q": "现在 弟弟 晚上 吃 什么？|xiànzài dìdi wǎnshang chī shénme?|Bây giờ buổi tối em trai ăn gì?",
      "o": [
       "烤 鱼 和 水果|kǎo yú hé shuǐguǒ",
       "馒头 和 牛奶|mántou hé niúnǎi",
       "饼干 和 巧克力|bǐnggān hé qiǎokèlì"
      ],
      "e": 6,
      "x": {
       "y": "Dòng 7: 晚上吃烤鱼和水果.",
       "n": [
        "Đó là bữa sáng.",
        "Đó là đồ trước đây hay ăn (dòng 2)."
       ],
       "g": "烤 = nướng. 味 = 味道 = vị."
      }
     }
    ]
   }
  ]
 },
 "60": {
  "texts": [
   {
    "id": "b60-k1",
    "t": "Ở nhà hàng",
    "hz": "在餐厅",
    "lines": [
     "A|您 好， 请问 还有 座位 吗？|nín hǎo, qǐngwèn háiyǒu zuòwèi ma?|Chào anh, cho hỏi còn chỗ ngồi không?",
     "B|现在 顾客 太 多， 要 等 半 个 小时。|xiànzài gùkè tài duō, yào děng bàn ge xiǎoshí.|Bây giờ đông khách quá, phải đợi nửa tiếng ạ.",
     "A|没关系， 我们 等。 这儿 有 什么 好吃 的 中餐？|méiguānxi, wǒmen děng. zhèr yǒu shénme hǎochī de zhōngcān?|Không sao, chúng tôi đợi. Ở đây có món Trung nào ngon?",
     "B|我们 的 厨师 是 南京 人， 他 做 的 烤 鱼 很 有名。|wǒmen de chúshī shì Nánjīng rén, tā zuò de kǎo yú hěn yǒumíng.|Đầu bếp của chúng tôi là người Nam Kinh, món cá nướng anh ấy làm rất nổi tiếng.",
     "A|那 来 一 份 烤 鱼， 一 份 饺子， 汤 你 随便 介绍 一 个 吧。|nà lái yí fèn kǎo yú, yí fèn jiǎozi, tāng nǐ suíbiàn jièshào yí ge ba.|Thế cho một phần cá nướng, một phần sủi cảo, canh thì anh cứ giới thiệu một món đi.",
     "B|西红柿 鸡蛋 汤 怎么样？ 又 好 喝 又 便宜。|xīhóngshì jīdàn tāng zěnmeyàng? yòu hǎo hē yòu piányi.|Canh cà chua trứng nhé? Vừa ngon vừa rẻ.",
     "A|行。 等 菜 来 了， 再 给 我们 两 碗 米饭。|xíng. děng cài lái le, zài gěi wǒmen liǎng wǎn mǐfàn.|Được. Đợi món lên rồi cho chúng tôi thêm hai bát cơm.",
     "B|好 的， 请 这边 坐。|hǎo de, qǐng zhèbian zuò.|Vâng, mời ngồi bên này.",
     "A|服务员， 结账！ 这 顿 晚餐 真 不错。|fúwùyuán, jiézhàng! zhè dùn wǎncān zhēn búcuò.|Anh ơi, tính tiền! Bữa tối này ngon thật.",
     "B|谢谢！ 快 到 八 月 十 五 了， 这 是 送 您 的 月饼。|xièxie! kuài dào bā yuè shíwǔ le, zhè shì sòng nín de yuèbing.|Cảm ơn chị! Sắp đến rằm tháng Tám rồi, đây là bánh trung thu tặng chị."
    ],
    "qs": [
     {
      "id": "b60-k1-c1",
      "q": "他们 为什么 要 等？|tāmen wèishénme yào děng?|Vì sao họ phải đợi?",
      "o": [
       "顾客 太 多|gùkè tài duō",
       "厨师 还 没 来|chúshī hái méi lái",
       "来 得 太 早|lái de tài zǎo"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2: 现在顾客太多，要等半个小时.",
       "n": [
        "Đầu bếp chỉ được nhắc khi giới thiệu món (dòng 4).",
        "Lý do là đông khách."
       ],
       "g": "顾客 = khách hàng. 座位 = chỗ ngồi."
      }
     },
     {
      "id": "b60-k1-c2",
      "q": "汤 是 谁 选 的？|tāng shì shéi xuǎn de?|Món canh do ai chọn?",
      "o": [
       "服务员|fúwùyuán",
       "厨师|chúshī",
       "顾客 自己|gùkè zìjǐ"
      ],
      "e": 4,
      "x": {
       "y": "Dòng 5 khách nhờ giới thiệu, dòng 6 nhân viên gợi ý canh cà chua trứng.",
       "n": [
        "Đầu bếp nổi tiếng món cá nướng, không chọn canh.",
        "Khách nhờ giới thiệu: 你随便介绍一个吧."
       ],
       "g": "随便 = tùy ý. 来一份… = cho một phần… (gọi món)."
      }
     },
     {
      "id": "b60-k1-c3",
      "q": "餐厅 送 给 他们 什么？|cāntīng sòng gěi tāmen shénme?|Nhà hàng tặng họ gì?",
      "o": [
       "月饼|yuèbing",
       "茶叶|cháyè",
       "米饭|mǐfàn"
      ],
      "e": 9,
      "x": {
       "y": "Dòng 10: 这是送您的月饼.",
       "n": [
        "Hội thoại không nhắc đến trà.",
        "Cơm là món khách gọi (dòng 7)."
       ],
       "g": "结账 = tính tiền. 顿 là lượng từ cho bữa ăn: 一顿晚餐."
      }
     }
    ]
   },
   {
    "id": "b60-k2",
    "t": "Phố ẩm thực",
    "hz": "美食街",
    "lines": [
     "|我 家 附近 有 一 座 老 楼， 楼下 是 一 条 美食 街。|wǒ jiā fùjìn yǒu yí zuò lǎo lóu, lóuxià shì yì tiáo měishí jiē.|Gần nhà tôi có một tòa nhà cũ, dưới tầng là một phố ẩm thực.",
     "|早餐 我 一般 喝 一 杯 牛奶， 吃 两 片 面包。|zǎocān wǒ yìbān hē yì bēi niúnǎi, chī liǎng piàn miànbāo.|Bữa sáng tôi thường uống một cốc sữa, ăn hai lát bánh mì.",
     "|午餐 时间 很 短， 我 就 随便 吃 一点儿 快餐。|wǔcān shíjiān hěn duǎn, wǒ jiù suíbiàn chī yìdiǎnr kuàicān.|Giờ ăn trưa rất ngắn, tôi ăn tạm ít đồ ăn nhanh.",
     "|等到 周末， 我 才 有 时间 去 那 条 街 吃 小吃。|děngdào zhōumò, wǒ cái yǒu shíjiān qù nà tiáo jiē chī xiǎochī.|Đợi đến cuối tuần tôi mới có thời gian ra phố đó ăn quà vặt.",
     "|那里 的 食物 很 丰富， 很 多 地方 的 小吃 都 能 吃 到。|nàlǐ de shíwù hěn fēngfù, hěn duō dìfang de xiǎochī dōu néng chī dào.|Đồ ăn ở đó rất phong phú, ăn được món vặt của nhiều nơi.",
     "|路口 有 一 家 餐厅， 旁边 是 食品 店， 卖 茶叶 和 零食。|lùkǒu yǒu yì jiā cāntīng, pángbiān shì shípǐn diàn, mài cháyè hé língshí.|Ở đầu phố có một nhà hàng, bên cạnh là cửa hàng thực phẩm, bán trà và đồ ăn vặt.",
     "|我 常 给 爸爸 买 茶叶， 给 自己 买 零食。|wǒ cháng gěi bàba mǎi cháyè, gěi zìjǐ mǎi língshí.|Tôi hay mua trà cho bố, mua đồ ăn vặt cho mình.",
     "|大明 说： 零食 虽然 好吃， 但是 吃 多 了 就 吃 不 下 饭 了。|Dàmíng shuō: língshí suīrán hǎochī, dànshì chī duōle jiù chī bu xià fàn le.|Đại Minh nói: đồ ăn vặt tuy ngon nhưng ăn nhiều thì không ăn nổi cơm nữa."
    ],
    "qs": [
     {
      "id": "b60-k2-c1",
      "q": "他 午餐 为什么 吃 快餐？|tā wǔcān wèishénme chī kuàicān?|Vì sao bữa trưa người này ăn đồ ăn nhanh?",
      "o": [
       "时间 很 短|shíjiān hěn duǎn",
       "快餐 最 好吃|kuàicān zuì hǎochī",
       "快餐 最 便宜|kuàicān zuì piányi"
      ],
      "e": 2,
      "x": {
       "y": "Dòng 3: 午餐时间很短，我就随便吃一点儿快餐.",
       "n": [
        "Bài không khen đồ ăn nhanh ngon.",
        "Bài không nói về giá."
       ],
       "g": "早餐, 午餐, 晚餐 = bữa sáng, trưa, tối. 随便 = tùy tiện, qua loa."
      }
     },
     {
      "id": "b60-k2-c2",
      "q": "他 什么 时候 去 美食 街？|tā shénme shíhou qù měishí jiē?|Người này đến phố ẩm thực khi nào?",
      "o": [
       "周末|zhōumò",
       "每天 中午|měitiān zhōngwǔ",
       "每天 早上|měitiān zǎoshang"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4: 等到周末，我才有时间去那条街.",
       "n": [
        "Buổi trưa chỉ ăn đồ ăn nhanh.",
        "Buổi sáng uống sữa, ăn bánh mì."
       ],
       "g": "等到…才… = đợi đến… mới…."
      }
     },
     {
      "id": "b60-k2-c3",
      "q": "他 给 爸爸 买 什么？|tā gěi bàba mǎi shénme?|Người này mua gì cho bố?",
      "o": [
       "茶叶|cháyè",
       "零食|língshí",
       "月饼|yuèbing"
      ],
      "e": 6,
      "x": {
       "y": "Dòng 7: 我常给爸爸买茶叶，给自己买零食.",
       "n": [
        "Đồ ăn vặt là mua cho mình.",
        "Bài khóa này không nhắc đến bánh trung thu."
       ],
       "g": "零食 = đồ ăn vặt, 小吃 = món ăn vặt đặc sản ngoài phố, 食品 = thực phẩm."
      }
     }
    ]
   }
  ]
 },
 "61": {
  "texts": [
   {
    "id": "b61-k1",
    "t": "Đi khám",
    "hz": "看大夫",
    "lines": [
     "B|你 哪儿 不 舒服？|nǐ nǎr bù shūfu?|Cậu khó chịu ở đâu?",
     "A|大夫， 我 头痛， 咳嗽 得 厉害， 鼻子 也 难受。|dàifu, wǒ tóutòng, késou de lìhai, bízi yě nánshòu.|Thưa bác sĩ, em đau đầu, ho dữ lắm, mũi cũng khó chịu.",
     "B|什么 时候 开始 的？|shénme shíhou kāishǐ de?|Bắt đầu từ khi nào?",
     "A|前天 晚上。 昨天 出 了 很 多 汗， 今天 肚子 也 有点儿 痛。|qiántiān wǎnshang. zuótiān chūle hěn duō hàn, jīntiān dùzi yě yǒudiǎnr tòng.|Từ tối hôm kia. Hôm qua ra nhiều mồ hôi, hôm nay bụng cũng hơi đau.",
     "B|你 的 体温 有点儿 高。 你 吸 烟 吗？|nǐ de tǐwēn yǒudiǎnr gāo. nǐ xī yān ma?|Nhiệt độ của cậu hơi cao. Cậu có hút thuốc không?",
     "A|偶尔 吸。 大夫， 我 的 病 严重 吗？|ǒu'ěr xī. dàifu, wǒ de bìng yánzhòng ma?|Thỉnh thoảng ạ. Bác sĩ ơi, bệnh của em có nặng không?",
     "B|不 严重， 是 感冒。 先 去 打针， 再 吃 三 天 药， 这 几 天 别 吸 烟。|bù yánzhòng, shì gǎnmào. xiān qù dǎzhēn, zài chī sān tiān yào, zhè jǐ tiān bié xī yān.|Không nặng, bị cảm thôi. Đi tiêm trước, rồi uống thuốc ba ngày, mấy hôm này đừng hút thuốc.",
     "A|我 最 怕 打针 了！|wǒ zuì pà dǎzhēn le!|Em sợ tiêm nhất!",
     "B|没什么 好 怕 的， 护士 打针 一点儿 也 不 疼。 要是 还 咳， 就 及时 来 医院。|méishénme hǎo pà de, hùshi dǎzhēn yìdiǎnr yě bù téng. yàoshi hái ké, jiù jíshí lái yīyuàn.|Có gì mà sợ, y tá tiêm không đau chút nào đâu. Nếu vẫn còn ho thì đến bệnh viện kịp thời nhé."
    ],
    "qs": [
     {
      "id": "b61-k1-c1",
      "q": "他 是 什么 时候 开始 不 舒服 的？|tā shì shénme shíhou kāishǐ bù shūfu de?|Người này bắt đầu khó chịu từ khi nào?",
      "o": [
       "前天 晚上|qiántiān wǎnshang",
       "昨天 早上|zuótiān zǎoshang",
       "今天 上午|jīntiān shàngwǔ"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4: 前天晚上.",
       "n": [
        "Hôm qua là lúc ra nhiều mồ hôi.",
        "Hôm nay thêm đau bụng, không phải lúc bắt đầu."
       ],
       "g": "是…的 hỏi thời gian của việc đã xảy ra. 出汗 = ra mồ hôi."
      }
     },
     {
      "id": "b61-k1-c2",
      "q": "大夫 让 他 怎么 做？|dàifu ràng tā zěnme zuò?|Bác sĩ bảo người này làm gì?",
      "o": [
       "打针、 吃 药|dǎzhēn, chī yào",
       "马上 住院|mǎshàng zhùyuàn",
       "多 吸 烟|duō xī yān"
      ],
      "e": 6,
      "x": {
       "y": "Dòng 7: 先去打针，再吃三天药.",
       "n": [
        "Bác sĩ nói bệnh không nặng.",
        "Bác sĩ dặn đừng hút thuốc."
       ],
       "g": "先…，再… = trước tiên…, rồi…. 严重 = nghiêm trọng."
      }
     },
     {
      "id": "b61-k1-c3",
      "q": "他 怕 什么？|tā pà shénme?|Người này sợ gì?",
      "o": [
       "打针|dǎzhēn",
       "吃 药|chī yào",
       "护士|hùshi"
      ],
      "e": 7,
      "x": {
       "y": "Dòng 8: 我最怕打针了.",
       "n": [
        "Bài không nói sợ uống thuốc.",
        "Bác sĩ khen y tá tiêm không đau."
       ],
       "g": "没什么好…的 = chẳng có gì đáng…: 没什么好怕的."
      }
     }
    ]
   },
   {
    "id": "b61-k2",
    "t": "Khám sức khỏe",
    "hz": "一次体检",
    "lines": [
     "|今天， 公司 让 我们 去 医院 体检。|jīntiān, gōngsī ràng wǒmen qù yīyuàn tǐjiǎn.|Hôm nay công ty cho chúng tôi đi bệnh viện khám sức khỏe.",
     "|早上 不 能 吃饭， 也 不 能 喝 水， 先 看 体重， 再 抽 血。|zǎoshang bù néng chīfàn, yě bù néng hē shuǐ, xiān kàn tǐzhòng, zài chōu xiě.|Buổi sáng không được ăn, cũng không được uống nước, cân trước rồi lấy máu.",
     "|我 怕 看见 血， 就 一直 看 着 窗 外。|wǒ pà kànjiàn xiě, jiù yìzhí kànzhe chuāng wài.|Tôi sợ nhìn thấy máu nên cứ nhìn ra ngoài cửa sổ.",
     "|护士 笑 着 说： 别 紧张， 把 胳膊 放 在 这儿， 很 快 就 好。|hùshi xiàozhe shuō: bié jǐnzhāng, bǎ gēbo fàng zài zhèr, hěn kuài jiù hǎo.|Y tá cười nói: đừng căng thẳng, để cánh tay ở đây, xong ngay thôi.",
     "|后来， 大夫 看 了 看 我 手 上 的 皮肤， 问 我 是 怎么 受伤 的。|hòulái, dàifu kànle kàn wǒ shǒu shang de pífū, wèn wǒ shì zěnme shòushāng de.|Sau đó bác sĩ xem da trên tay tôi, hỏi tôi bị thương thế nào.",
     "|我 说 是 上 周 打 篮球 的 时候 弄 的， 已经 不 痛 了。|wǒ shuō shì shàng zhōu dǎ lánqiú de shíhou nòng de, yǐjīng bú tòng le.|Tôi nói là bị lúc chơi bóng rổ tuần trước, hết đau rồi.",
     "|大夫 说 我 的 身体 没什么 大 问题， 就 是 有点儿 胖。|dàifu shuō wǒ de shēntǐ méishénme dà wèntí, jiù shì yǒudiǎnr pàng.|Bác sĩ nói sức khỏe tôi không có vấn đề gì lớn, chỉ là hơi béo.",
     "|我 决定 从 明天 起， 每天 早上 都 去 跑步。|wǒ juédìng cóng míngtiān qǐ, měitiān zǎoshang dōu qù pǎobù.|Tôi quyết định từ mai sáng nào cũng đi chạy bộ."
    ],
    "qs": [
     {
      "id": "b61-k2-c1",
      "q": "体检 的 早上 不 能 做 什么？|tǐjiǎn de zǎoshang bù néng zuò shénme?|Buổi sáng khám sức khỏe không được làm gì?",
      "o": [
       "吃饭、 喝 水|chīfàn, hē shuǐ",
       "走路|zǒulù",
       "说话|shuōhuà"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2: 早上不能吃饭，也不能喝水.",
       "n": [
        "Bài không cấm đi bộ.",
        "Bài không nói vậy."
       ],
       "g": "体检 = khám sức khỏe. 抽血 = lấy máu. 体重 = cân nặng."
      }
     },
     {
      "id": "b61-k2-c2",
      "q": "他 的 手 是 怎么 受伤 的？|tā de shǒu shì zěnme shòushāng de?|Tay người này bị thương thế nào?",
      "o": [
       "打 篮球 的 时候 弄 的|dǎ lánqiú de shíhou nòng de",
       "跑步 的 时候 弄 的|pǎobù de shíhou nòng de",
       "抽 血 的 时候 弄 的|chōu xiě de shíhou nòng de"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6: 是上周打篮球的时候弄的.",
       "n": [
        "Chạy bộ là việc định làm từ ngày mai.",
        "Vết thương có từ tuần trước."
       ],
       "g": "受伤 = bị thương. 皮肤 = da."
      }
     },
     {
      "id": "b61-k2-c3",
      "q": "大夫 说 他 的 身体 怎么样？|dàifu shuō tā de shēntǐ zěnmeyàng?|Bác sĩ nói sức khỏe người này thế nào?",
      "o": [
       "没什么 大 问题|méishénme dà wèntí",
       "很 严重|hěn yánzhòng",
       "太 瘦 了|tài shòu le"
      ],
      "e": 6,
      "x": {
       "y": "Dòng 7: 没什么大问题，就是有点儿胖.",
       "n": [
        "Dòng 7 nói ngược lại.",
        "Bác sĩ nói hơi béo."
       ],
       "g": "就是 = chỉ là (nêu một điểm chưa tốt)."
      }
     }
    ]
   }
  ]
 },
 "62": {
  "texts": [
   {
    "id": "b62-k1",
    "t": "Buồn ngủ chết đi được",
    "hz": "困死了",
    "lines": [
     "A|都 十 点 了， 你 还 躺 着！ 快 起床 吧。|dōu shí diǎn le, nǐ hái tǎngzhe! kuài qǐchuáng ba.|Mười giờ rồi mà cậu vẫn còn nằm! Dậy mau đi.",
     "B|让 我 再 睡 一会儿， 困 死 了。|ràng wǒ zài shuì yíhuìr, kùn sǐ le.|Cho mình ngủ thêm lát nữa, buồn ngủ chết đi được.",
     "A|昨天 晚上 又 玩儿 手机 了 吧？|zuótiān wǎnshang yòu wánr shǒujī le ba?|Tối qua lại nghịch điện thoại đúng không?",
     "B|是 啊， 夜 里 两 点 才 睡， 现在 全身 没有 力气。|shì a, yè li liǎng diǎn cái shuì, xiànzài quánshēn méiyǒu lìqi.|Ừ, hai giờ đêm mới ngủ, giờ cả người không có sức.",
     "A|你 这样， 身体 会 受不了 的。|nǐ zhèyàng, shēntǐ huì shòubuliǎo de.|Cậu cứ thế này, cơ thể sẽ không chịu nổi đâu.",
     "B|我 也 知道 坏处 很 多， 可是 手机 太 好玩儿 了。|wǒ yě zhīdào huàichù hěn duō, kěshì shǒujī tài hǎowánr le.|Mình cũng biết nhiều tác hại, nhưng điện thoại vui quá.",
     "A|从 今天 起， 晚上 十 一 点 我 准时 提醒 你 睡觉， 好 让 你 养成 好 习惯。|cóng jīntiān qǐ, wǎnshang shíyī diǎn wǒ zhǔnshí tíxǐng nǐ shuìjiào, hǎo ràng nǐ yǎngchéng hǎo xíguàn.|Từ hôm nay, mười một giờ tối mình sẽ nhắc cậu đi ngủ đúng giờ, để cậu tập được thói quen tốt.",
     "B|好 吧。 那 早晨 呢？|hǎo ba. nà zǎochen ne?|Thôi được. Thế còn buổi sáng?",
     "A|七 点 跟 我 去 跑步， 出 一 身 汗， 特别 舒服。|qī diǎn gēn wǒ qù pǎobù, chū yì shēn hàn, tèbié shūfu.|Bảy giờ đi chạy với mình, ra một trận mồ hôi, cực kỳ dễ chịu.",
     "B|七 点？ 你 想 累 死 我 啊！|qī diǎn? nǐ xiǎng lèi sǐ wǒ a!|Bảy giờ á? Cậu muốn mình mệt chết à!"
    ],
    "qs": [
     {
      "id": "b62-k1-c1",
      "q": "昨天 他 几 点 睡觉？|zuótiān tā jǐ diǎn shuìjiào?|Hôm qua người này ngủ lúc mấy giờ?",
      "o": [
       "夜 里 两 点|yè li liǎng diǎn",
       "晚上 十 点|wǎnshang shí diǎn",
       "晚上 十 一 点|wǎnshang shíyī diǎn"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4: 夜里两点才睡.",
       "n": [
        "Mười giờ là lúc nói chuyện, buổi sáng.",
        "Đó là giờ bạn sẽ nhắc đi ngủ từ hôm nay."
       ],
       "g": "才 = mãi mới (muộn). 夜里 = ban đêm."
      }
     },
     {
      "id": "b62-k1-c2",
      "q": "朋友 要 怎么 帮 他？|péngyou yào zěnme bāng tā?|Người bạn sẽ giúp thế nào?",
      "o": [
       "晚上 提醒 他 睡觉|wǎnshang tíxǐng tā shuìjiào",
       "早上 帮 他 做饭|zǎoshang bāng tā zuòfàn",
       "拿 走 他 的 手机|ná zǒu tā de shǒujī"
      ],
      "e": 6,
      "x": {
       "y": "Dòng 7: 晚上十一点我准时提醒你睡觉.",
       "n": [
        "Bài không nói nấu ăn.",
        "Bạn chỉ nhắc nhở, không lấy điện thoại."
       ],
       "g": "…，好… = để… (mục đích): 好让你养成好习惯."
      }
     },
     {
      "id": "b62-k1-c3",
      "q": "他 觉得 七 点 跑步 怎么样？|tā juéde qī diǎn pǎobù zěnmeyàng?|Người này thấy chạy bộ lúc bảy giờ thế nào?",
      "o": [
       "太 累 了|tài lèi le",
       "很 舒服|hěn shūfu",
       "太 晚 了|tài wǎn le"
      ],
      "e": 9,
      "x": {
       "y": "Dòng 10: 你想累死我啊.",
       "n": [
        "Đó là lời người bạn (dòng 9).",
        "Anh ấy thấy sớm và mệt."
       ],
       "g": "Tính từ + 死了: … chết đi được. 一身汗 = mồ hôi khắp người (身 làm lượng từ)."
      }
     }
    ]
   },
   {
    "id": "b62-k2",
    "t": "Thói quen của ông",
    "hz": "爷爷的习惯",
    "lines": [
     "|爷爷 今年 八 十 岁 了， 身体 还 很 健康。|yéye jīnnián bāshí suì le, shēntǐ hái hěn jiànkāng.|Ông tôi năm nay tám mươi tuổi, sức khỏe vẫn tốt.",
     "|他 早晨 六 点 就 醒， 晚上 九 点 按时 睡觉， 每天 都 这样。|tā zǎochen liù diǎn jiù xǐng, wǎnshang jiǔ diǎn ànshí shuìjiào, měitiān dōu zhèyàng.|Sáng sáu giờ ông đã dậy, tối chín giờ đi ngủ đúng giờ, ngày nào cũng thế.",
     "|他 说 人 不 能 懒， 多 运动 对 身体 有 很 多 好处。|tā shuō rén bù néng lǎn, duō yùndòng duì shēntǐ yǒu hěn duō hǎochù.|Ông nói con người không được lười, vận động nhiều có rất nhiều lợi ích cho sức khỏe.",
     "|年轻 的 时候， 爷爷 每天 吸 烟， 夜晚 常常 咳嗽。|niánqīng de shíhou, yéye měitiān xī yān, yèwǎn chángcháng késou.|Hồi trẻ ngày nào ông cũng hút thuốc, ban đêm hay ho.",
     "|大夫 告诉 他： 吸 烟 会 让 生命 变 短， 还 可能 会 死， 要 远离 烟。|dàifu gàosu tā: xī yān huì ràng shēngmìng biàn duǎn, hái kěnéng huì sǐ, yào yuǎnlí yān.|Bác sĩ bảo ông: hút thuốc làm tuổi thọ ngắn lại, còn có thể chết, phải tránh xa thuốc lá.",
     "|爷爷 先 减少 吸 烟， 再 慢 慢 戒 烟， 用 了 半年 时间。|yéye xiān jiǎnshǎo xī yān, zài mànmàn jiè yān, yòngle bànnián shíjiān.|Ông hút ít đi trước, rồi cai dần, mất nửa năm.",
     "|后来 他 的 咳嗽 减轻 了， 体重 也 减 了 五 公斤。|hòulái tā de késou jiǎnqīng le, tǐzhòng yě jiǎnle wǔ gōngjīn.|Sau đó ông đỡ ho, cân nặng cũng giảm năm cân.",
     "|现在 我们 家里 禁止 吸 烟， 爸爸 想 吸 也 只能 去 外面。|xiànzài wǒmen jiālǐ jìnzhǐ xī yān, bàba xiǎng xī yě zhǐnéng qù wàimiàn.|Bây giờ nhà tôi cấm hút thuốc, bố muốn hút cũng chỉ có thể ra ngoài.",
     "|每天 晚上 我 都 给 爷爷 打电话， 最后 总是 说： 爷爷， 晚安！|měitiān wǎnshang wǒ dōu gěi yéye dǎdiànhuà, zuìhòu zǒngshì shuō: yéye, wǎn'ān!|Tối nào tôi cũng gọi điện cho ông, cuối cùng luôn nói: ông ơi, chúc ông ngủ ngon!"
    ],
    "qs": [
     {
      "id": "b62-k2-c1",
      "q": "爷爷 每天 几 点 起床？|yéye měitiān jǐ diǎn qǐchuáng?|Hằng ngày mấy giờ ông thức dậy?",
      "o": [
       "早晨 六 点|zǎochen liù diǎn",
       "早晨 九 点|zǎochen jiǔ diǎn",
       "早晨 七 点|zǎochen qī diǎn"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2: 他早晨六点就醒.",
       "n": [
        "Chín giờ là giờ đi ngủ buổi tối.",
        "Bài không nói bảy giờ."
       ],
       "g": "就 = đã (sớm). 按时 = đúng giờ."
      }
     },
     {
      "id": "b62-k2-c2",
      "q": "爷爷 以前 为什么 常常 咳嗽？|yéye yǐqián wèishénme chángcháng késou?|Trước đây vì sao ông hay ho?",
      "o": [
       "因为 吸 烟|yīnwèi xī yān",
       "因为 感冒|yīnwèi gǎnmào",
       "因为 天气 冷|yīnwèi tiānqì lěng"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4: 爷爷每天吸烟，夜晚常常咳嗽.",
       "n": [
        "Bài không nói bị cảm.",
        "Bài không nhắc đến thời tiết."
       ],
       "g": "吸烟 = hút thuốc, 戒烟 = cai thuốc. 夜晚 = ban đêm."
      }
     },
     {
      "id": "b62-k2-c3",
      "q": "爷爷 是 怎么 戒 烟 的？|yéye shì zěnme jiè yān de?|Ông cai thuốc thế nào?",
      "o": [
       "先 减少， 再 慢 慢 戒|xiān jiǎnshǎo, zài mànmàn jiè",
       "一 天 就 戒 了|yì tiān jiù jiè le",
       "吃 药 戒 的|chī yào jiè de"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6: 先减少吸烟，再慢慢戒烟，用了半年时间.",
       "n": [
        "Bài nói mất nửa năm.",
        "Bài không nói dùng thuốc."
       ],
       "g": "减少 = giảm (số lượng), 减轻 = đỡ, nhẹ bớt, 减 = giảm."
      }
     }
    ]
   }
  ]
 },
 "63": {
  "texts": [
   {
    "id": "b63-k1",
    "t": "Công việc mới",
    "hz": "新工作怎么样",
    "lines": [
     "A|听说 你 找到 工作 了？ 是 什么 单位？|tīngshuō nǐ zhǎodào gōngzuò le? shì shénme dānwèi?|Nghe nói cậu tìm được việc rồi? Đơn vị nào thế?",
     "B|一 家 工厂， 我 在 厂 里 的 办公室 工作， 负责 安排 会议。|yì jiā gōngchǎng, wǒ zài chǎng li de bàngōngshì gōngzuò, fùzé ānpái huìyì.|Một nhà máy, mình làm ở văn phòng trong xưởng, phụ trách sắp xếp các cuộc họp.",
     "A|工资 高 吗？|gōngzī gāo ma?|Lương có cao không?",
     "B|不 太 高， 不过 过年 的 时候 有 奖金。|bú tài gāo, búguò guònián de shíhou yǒu jiǎngjīn.|Không cao lắm, có điều dịp Tết có tiền thưởng.",
     "A|要 加班 吗？|yào jiābān ma?|Có phải tăng ca không?",
     "B|任务 多 的 时候 要 加班， 部门 负责人 还 常 让 我 出差。|rènwu duō de shíhou yào jiābān, bùmén fùzérén hái cháng ràng wǒ chūchāi.|Lúc nhiều nhiệm vụ thì phải, người phụ trách bộ phận còn hay cử mình đi công tác.",
     "A|既然 这么 累， 你 就 换 一 个 工作 吧。|jìrán zhème lèi, nǐ jiù huàn yí ge gōngzuò ba.|Đã mệt như vậy thì cậu đổi việc khác đi.",
     "B|我 不 想 换。 在 学习 方面， 这里 的 机会 很 多， 同事 也 都 很 友好。|wǒ bù xiǎng huàn. zài xuéxí fāngmiàn, zhèlǐ de jīhuì hěn duō, tóngshì yě dōu hěn yǒuhǎo.|Mình không muốn đổi. Về mặt học hỏi thì ở đây có nhiều cơ hội, đồng nghiệp cũng đều thân thiện.",
     "A|那 就 努力 干 吧！ 下次 来 北京 出差， 别 忘 了 找 我。|nà jiù nǔlì gàn ba! xiàcì lái Běijīng chūchāi, bié wàngle zhǎo wǒ.|Thế thì cố gắng làm nhé! Lần sau đến Bắc Kinh công tác, đừng quên tìm mình."
    ],
    "qs": [
     {
      "id": "b63-k1-c1",
      "q": "他 在 新 单位 负责 什么？|tā zài xīn dānwèi fùzé shénme?|Ở đơn vị mới người này phụ trách việc gì?",
      "o": [
       "安排 会议|ānpái huìyì",
       "办理 证件|bànlǐ zhèngjiàn",
       "开车|kāichē"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2: 负责安排会议.",
       "n": [
        "Bài không nói làm giấy tờ.",
        "Bài không nói lái xe."
       ],
       "g": "负责 + động từ = phụ trách làm gì. 单位 = đơn vị, cơ quan."
      }
     },
     {
      "id": "b63-k1-c2",
      "q": "什么 时候 有 奖金？|shénme shíhou yǒu jiǎngjīn?|Khi nào có tiền thưởng?",
      "o": [
       "过年 的 时候|guònián de shíhou",
       "每 个 月|měi ge yuè",
       "出差 的 时候|chūchāi de shíhou"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4: 过年的时候有奖金.",
       "n": [
        "Dòng 4 chỉ nói dịp Tết.",
        "Đi công tác là một phần công việc, không gắn với tiền thưởng."
       ],
       "g": "工资 = lương, 奖金 = tiền thưởng."
      }
     },
     {
      "id": "b63-k1-c3",
      "q": "他 为什么 不 想 换 工作？|tā wèishénme bù xiǎng huàn gōngzuò?|Vì sao người này không muốn đổi việc?",
      "o": [
       "学习 的 机会 多|xuéxí de jīhuì duō",
       "工资 很 高|gōngzī hěn gāo",
       "不用 加班|búyòng jiābān"
      ],
      "e": 7,
      "x": {
       "y": "Dòng 8: 在学习方面，这里的机会很多.",
       "n": [
        "Dòng 4 nói lương không cao lắm.",
        "Dòng 6 nói nhiều việc thì phải tăng ca."
       ],
       "g": "既然…，就… = đã… thì…. 在…方面 = về mặt…."
      }
     }
    ]
   },
   {
    "id": "b63-k2",
    "t": "Nghề của mọi người trong nhà",
    "hz": "我家人的职业",
    "lines": [
     "|我 家 每 个 人 的 职业 都 不 一样。|wǒ jiā měi ge rén de zhíyè dōu bù yíyàng.|Mỗi người trong nhà tôi làm một nghề khác nhau.",
     "|爸爸 是 律师， 他 常常 在家 办公。|bàba shì lǜshī, tā chángcháng zàijiā bàngōng.|Bố là luật sư, bố hay làm việc ở nhà.",
     "|妈妈 是 警察， 每天 都 有 很 多 人 找 她 办理 证件。|māma shì jǐngchá, měitiān dōu yǒu hěn duō rén zhǎo tā bànlǐ zhèngjiàn.|Mẹ là cảnh sát, ngày nào cũng có nhiều người tìm mẹ làm giấy tờ.",
     "|哥哥 以前 是 公园 的 售票员， 收入 不 高。|gēge yǐqián shì gōngyuán de shòupiàoyuán, shōurù bù gāo.|Anh trai trước đây bán vé ở công viên, thu nhập không cao.",
     "|后来 他 努力 学习 外语， 成为 一 名 导游。|hòulái tā nǔlì xuéxí wàiyǔ, chéngwéi yì míng dǎoyóu.|Sau đó anh chăm chỉ học ngoại ngữ, trở thành hướng dẫn viên.",
     "|这个 工作 很 累， 但是 能 去 很 多 地方， 使 他 非常 快乐。|zhège gōngzuò hěn lèi, dànshì néng qù hěn duō dìfang, shǐ tā fēicháng kuàilè.|Công việc này mệt nhưng được đi nhiều nơi, khiến anh rất vui.",
     "|我 还是 学生， 放假 的 时候 在 一 家 饭馆 打工。|wǒ háishi xuésheng, fàngjià de shíhou zài yì jiā fànguǎn dǎgōng.|Tôi vẫn là sinh viên, kỳ nghỉ thì làm thêm ở một quán ăn.",
     "|在 饭馆 干活儿， 使 我 懂得 了 钱 来 得 不 容易。|zài fànguǎn gànhuór, shǐ wǒ dǒngdele qián lái de bù róngyì.|Làm việc ở quán ăn khiến tôi hiểu ra đồng tiền kiếm được không dễ.",
     "|爷爷 常 说： 既然 选择 了 一 个 职业， 就 要 努力， 帮 别人 办事， 要 让 人 放心。|yéye cháng shuō: jìrán xuǎnzéle yí ge zhíyè, jiù yào nǔlì, bāng biéren bànshì, yào ràng rén fàngxīn.|Ông hay nói: đã chọn một nghề thì phải cố gắng; làm việc giúp người khác thì phải để người ta yên tâm."
    ],
    "qs": [
     {
      "id": "b63-k2-c1",
      "q": "谁 的 工作 是 帮 人 办理 证件？|shéi de gōngzuò shì bāng rén bànlǐ zhèngjiàn?|Ai làm công việc giúp người ta làm giấy tờ?",
      "o": [
       "妈妈|māma",
       "爸爸|bàba",
       "哥哥|gēge"
      ],
      "e": 2,
      "x": {
       "y": "Dòng 3: 妈妈是警察，每天都有很多人找她办理证件.",
       "n": [
        "Bố là luật sư.",
        "Anh trai là hướng dẫn viên."
       ],
       "g": "办理 = làm (thủ tục). 职业 = nghề nghiệp."
      }
     },
     {
      "id": "b63-k2-c2",
      "q": "哥哥 现在 做 什么 工作？|gēge xiànzài zuò shénme gōngzuò?|Bây giờ anh trai làm nghề gì?",
      "o": [
       "导游|dǎoyóu",
       "售票员|shòupiàoyuán",
       "律师|lǜshī"
      ],
      "e": 4,
      "x": {
       "y": "Dòng 5: 后来他努力学习外语，成为一名导游.",
       "n": [
        "Đó là việc trước đây (dòng 4).",
        "Luật sư là bố."
       ],
       "g": "售票员 = nhân viên bán vé, 导游 = hướng dẫn viên. 收入 = thu nhập."
      }
     },
     {
      "id": "b63-k2-c3",
      "q": "打工 使 他 懂得 了 什么？|dǎgōng shǐ tā dǒngdele shénme?|Làm thêm giúp người này hiểu ra điều gì?",
      "o": [
       "钱 来 得 不 容易|qián lái de bù róngyì",
       "学 外语 不 容易|xué wàiyǔ bù róngyì",
       "做 菜 很 简单|zuò cài hěn jiǎndān"
      ],
      "e": 7,
      "x": {
       "y": "Dòng 8: 使我懂得了钱来得不容易.",
       "n": [
        "Học ngoại ngữ là chuyện của anh trai.",
        "Bài không nói vậy."
       ],
       "g": "使 + người + động từ/tính từ = khiến ai…."
      }
     }
    ]
   }
  ]
 },
 "64": {
  "texts": [
   {
    "id": "b64-k1",
    "t": "Lần thất bại này",
    "hz": "这次失败了",
    "lines": [
     "A|经理， 这 次 的 任务 失败 了， 是 我 的 责任。|jīnglǐ, zhè cì de rènwu shībài le, shì wǒ de zérèn.|Thưa giám đốc, nhiệm vụ lần này thất bại rồi, là trách nhiệm của em.",
     "B|我 不 想 批评 你。 你 觉得 问题 在 哪儿？|wǒ bù xiǎng pīpíng nǐ. nǐ juéde wèntí zài nǎr?|Tôi không muốn phê bình cậu. Cậu thấy vấn đề ở đâu?",
     "A|我 的 经验 太 少， 在 管理 方面， 能力 也 比较 差。|wǒ de jīngyàn tài shǎo, zài guǎnlǐ fāngmiàn, nénglì yě bǐjiào chà.|Kinh nghiệm của em quá ít, về mặt quản lý năng lực cũng khá kém.",
     "B|谁 都 有 第 一 次。 拿 我 来 说， 刚 工作 的 时候 也 失败 过 很 多 次。|shéi dōu yǒu dì yī cì. ná wǒ lái shuō, gāng gōngzuò de shíhou yě shībàiguo hěn duō cì.|Ai cũng có lần đầu. Lấy tôi làm ví dụ, hồi mới đi làm cũng thất bại rất nhiều lần.",
     "A|那 您 后来 是 怎么 成功 的？|nà nín hòulái shì zěnme chénggōng de?|Thế về sau anh thành công bằng cách nào ạ?",
     "B|每 次 失败 以后， 我 都 认真 总结。 经验 是 慢 慢 积累 的。|měi cì shībài yǐhòu, wǒ dōu rènzhēn zǒngjié. jīngyàn shì mànmàn jīlěi de.|Sau mỗi lần thất bại tôi đều tổng kết kỹ. Kinh nghiệm là tích lũy dần dần.",
     "A|现在 竞争 这么 大， 我 的 压力 也 很 大。|xiànzài jìngzhēng zhème dà, wǒ de yālì yě hěn dà.|Bây giờ cạnh tranh gay gắt thế này, em áp lực lắm.",
     "B|有 压力 不 是 坏 事， 它 能 起到 好 的 作用， 使 你 更 努力。|yǒu yālì bú shì huài shì, tā néng qǐdào hǎo de zuòyòng, shǐ nǐ gèng nǔlì.|Có áp lực không phải chuyện xấu, nó có thể có tác dụng tốt, khiến cậu cố gắng hơn.",
     "A|谢谢 经理！ 下 一 次 机会， 我 一定 不 会 错过。|xièxie jīnglǐ! xià yí cì jīhuì, wǒ yídìng bú huì cuòguò.|Cảm ơn giám đốc! Cơ hội lần sau em nhất định không bỏ lỡ."
    ],
    "qs": [
     {
      "id": "b64-k1-c1",
      "q": "他 认为 这 次 为什么 失败？|tā rènwéi zhè cì wèishénme shībài?|Người này cho rằng lần này thất bại vì sao?",
      "o": [
       "经验 太 少|jīngyàn tài shǎo",
       "时间 太 短|shíjiān tài duǎn",
       "经理 不 帮忙|jīnglǐ bù bāngmáng"
      ],
      "e": 2,
      "x": {
       "y": "Dòng 3: 我的经验太少…能力也比较差.",
       "n": [
        "Bài không nói về thời gian.",
        "Người này nhận trách nhiệm về mình."
       ],
       "g": "经验 = kinh nghiệm. 能力 = năng lực. 责任 = trách nhiệm."
      }
     },
     {
      "id": "b64-k1-c2",
      "q": "经理 刚 工作 的 时候 怎么样？|jīnglǐ gāng gōngzuò de shíhou zěnmeyàng?|Hồi mới đi làm giám đốc thế nào?",
      "o": [
       "也 失败 过|yě shībàiguo",
       "马上 就 成功 了|mǎshàng jiù chénggōng le",
       "没有 压力|méiyǒu yālì"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4: 拿我来说，刚工作的时候也失败过很多次.",
       "n": [
        "Dòng 4 nói thất bại nhiều lần.",
        "Bài không nói vậy."
       ],
       "g": "拿…来说 = lấy… làm ví dụ."
      }
     },
     {
      "id": "b64-k1-c3",
      "q": "经理 觉得 压力 怎么样？|jīnglǐ juéde yālì zěnmeyàng?|Giám đốc thấy áp lực thế nào?",
      "o": [
       "能 使 人 更 努力|néng shǐ rén gèng nǔlì",
       "对 身体 不 好|duì shēntǐ bù hǎo",
       "是 一 件 坏 事|shì yí jiàn huài shì"
      ],
      "e": 7,
      "x": {
       "y": "Dòng 8: 它能起到好的作用，使你更努力.",
       "n": [
        "Bài không nói về sức khỏe.",
        "Dòng 8: 有压力不是坏事."
       ],
       "g": "起到…作用 = có tác dụng…. 使 = khiến."
      }
     }
    ]
   },
   {
    "id": "b64-k2",
    "t": "Bác thợ Lý",
    "hz": "李师傅",
    "lines": [
     "|李 师傅 在 工厂 工作 三 十 年 了， 技术 特别 好。|Lǐ shīfu zài gōngchǎng gōngzuò sānshí nián le, jìshù tèbié hǎo.|Bác thợ Lý làm ở nhà máy ba mươi năm rồi, tay nghề rất giỏi.",
     "|很 多 年轻 人 跟 他 学习， 从 他 那里 获取 了 很 多 有用 的 知识。|hěn duō niánqīng rén gēn tā xuéxí, cóng tā nàlǐ huòqǔle hěn duō yǒuyòng de zhīshi.|Nhiều người trẻ học bác, thu nhận được từ bác nhiều kiến thức hữu ích.",
     "|他 的 要求 很 严格， 拿 时间 来 说， 晚 来 一 分钟 他 都 会 批评。|tā de yāoqiú hěn yángé, ná shíjiān lái shuō, wǎn lái yì fēnzhōng tā dōu huì pīpíng.|Yêu cầu của bác rất nghiêm, lấy chuyện giờ giấc mà nói, đến muộn một phút bác cũng phê bình.",
     "|但是， 谁 做 得 好， 他 也 会 马上 表扬。|dànshì, shéi zuò de hǎo, tā yě huì mǎshàng biǎoyáng.|Nhưng ai làm tốt bác cũng khen ngay.",
     "|这个 方法 效果 很 好， 他 教 过 的 人 都 达到 了 厂 里 的 要求。|zhège fāngfǎ xiàoguǒ hěn hǎo, tā jiāoguo de rén dōu dádàole chǎng li de yāoqiú.|Cách này rất hiệu quả, những người bác dạy đều đạt yêu cầu của xưởng.",
     "|今年， 他们 在 比赛 中 取得 了 第 一 名， 还 获得 了 一 万 块 奖金。|jīnnián, tāmen zài bǐsài zhōng qǔdéle dì yī míng, hái huòdéle yí wàn kuài jiǎngjīn.|Năm nay họ giành giải nhất trong cuộc thi, còn được một vạn tệ tiền thưởng.",
     "|大家 都 说 李 师傅 是 最 优秀 的 老师。|dàjiā dōu shuō Lǐ shīfu shì zuì yōuxiù de lǎoshī.|Mọi người đều nói bác Lý là người thầy xuất sắc nhất.",
     "|李 师傅 说： 我 的 经历 很 简单， 三 十 年 只 做 了 一 件 事。|Lǐ shīfu shuō: wǒ de jīnglì hěn jiǎndān, sānshí nián zhǐ zuòle yí jiàn shì.|Bác Lý nói: trải nghiệm của tôi rất đơn giản, ba mươi năm chỉ làm một việc."
    ],
    "qs": [
     {
      "id": "b64-k2-c1",
      "q": "年轻 人 来 晚 了， 李 师傅 会 怎么样？|niánqīng rén lái wǎn le, Lǐ shīfu huì zěnmeyàng?|Người trẻ đến muộn thì bác Lý sẽ thế nào?",
      "o": [
       "批评 他们|pīpíng tāmen",
       "表扬 他们|biǎoyáng tāmen",
       "不 让 他们 干活儿|bú ràng tāmen gànhuór"
      ],
      "e": 2,
      "x": {
       "y": "Dòng 3: 晚来一分钟他都会批评.",
       "n": [
        "Khen là khi làm tốt (dòng 4).",
        "Bài không nói vậy."
       ],
       "g": "批评 = phê bình, 表扬 = khen ngợi. 严格 = nghiêm khắc."
      }
     },
     {
      "id": "b64-k2-c2",
      "q": "今年 他们 在 比赛 中 怎么样？|jīnnián tāmen zài bǐsài zhōng zěnmeyàng?|Năm nay họ thi đấu thế nào?",
      "o": [
       "得 了 第 一 名|déle dì yī míng",
       "失败 了|shībài le",
       "没有 参加|méiyǒu cānjiā"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6: 取得了第一名，还获得了一万块奖金.",
       "n": [
        "Dòng 6 nói giành giải nhất.",
        "Họ có tham gia và đoạt giải."
       ],
       "g": "取得 + 成绩/第一名, 获得 + 奖金 = giành được, nhận được."
      }
     },
     {
      "id": "b64-k2-c3",
      "q": "李 师傅 怎么 说 自己 的 经历？|Lǐ shīfu zěnme shuō zìjǐ de jīnglì?|Bác Lý nói về trải nghiệm của mình thế nào?",
      "o": [
       "三 十 年 只 做 一 件 事|sānshí nián zhǐ zuò yí jiàn shì",
       "换 过 很 多 工作|huànguo hěn duō gōngzuò",
       "失败 过 很 多 次|shībàiguo hěn duō cì"
      ],
      "e": 7,
      "x": {
       "y": "Dòng 8: 三十年只做了一件事.",
       "n": [
        "Bác làm một chỗ ba mươi năm.",
        "Đó là lời giám đốc ở bài khóa trước."
       ],
       "g": "经历 = trải nghiệm, 经验 = kinh nghiệm."
      }
     }
    ]
   }
  ]
 },
 "65": {
  "texts": [
   {
    "id": "b65-k1",
    "t": "Cuối tuần thư giãn",
    "hz": "周末去看话剧",
    "lines": [
     "A|这个 周末 有 安排 吗？ 我们 去 放松 一下儿 吧。|zhège zhōumò yǒu ānpái ma? wǒmen qù fàngsōng yíxiàr ba.|Cuối tuần này có kế hoạch gì chưa? Chúng mình đi thư giãn chút đi.",
     "B|好 啊， 去 逛 商场 还是 去 公园 散步？|hǎo a, qù guàng shāngchǎng háishi qù gōngyuán sànbù?|Được đấy, đi dạo trung tâm thương mại hay ra công viên đi bộ?",
     "A|我 想 去 剧院 看 演出。 你 喜欢 京剧 吗？|wǒ xiǎng qù jùyuàn kàn yǎnchū. nǐ xǐhuan jīngjù ma?|Mình muốn đến nhà hát xem biểu diễn. Cậu có thích Kinh kịch không?",
     "B|京剧 我 听 不 懂。 有 话剧 吗？|jīngjù wǒ tīng bu dǒng. yǒu huàjù ma?|Kinh kịch mình nghe không hiểu. Có kịch nói không?",
     "A|有， 周 六 晚上 七 点， 演员 都 很 有名， 演 得 特别 好。|yǒu, zhōu liù wǎnshang qī diǎn, yǎnyuán dōu hěn yǒumíng, yǎn de tèbié hǎo.|Có, bảy giờ tối thứ bảy, diễn viên đều nổi tiếng, diễn cực hay.",
     "B|那 就 看 话剧。 票 贵 不 贵？|nà jiù kàn huàjù. piào guì bu guì?|Vậy xem kịch nói. Vé có đắt không?",
     "A|不 贵， 我 来 买。 不管 多 忙， 你 六 点 半 都 要 到， 否则 就 进 不 去 了。|bú guì, wǒ lái mǎi. bùguǎn duō máng, nǐ liù diǎn bàn dōu yào dào, fǒuzé jiù jìn bú qù le.|Không đắt, để mình mua. Dù bận thế nào, sáu rưỡi cậu cũng phải đến, nếu không sẽ không vào được.",
     "B|放心 吧， 我 一定 准时 到！|fàngxīn ba, wǒ yídìng zhǔnshí dào!|Yên tâm, mình nhất định đến đúng giờ!"
    ],
    "qs": [
     {
      "id": "b65-k1-c1",
      "q": "他们 周末 要 做 什么？|tāmen zhōumò yào zuò shénme?|Cuối tuần họ sẽ làm gì?",
      "o": [
       "看 话剧|kàn huàjù",
       "看 京剧|kàn jīngjù",
       "逛 商场|guàng shāngchǎng"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6: 那就看话剧.",
       "n": [
        "Dòng 4 nói nghe Kinh kịch không hiểu.",
        "Đó chỉ là gợi ý ban đầu (dòng 2)."
       ],
       "g": "逛 = đi dạo (phố, cửa hàng), 散步 = đi bộ thư giãn. 演出 = buổi biểu diễn."
      }
     },
     {
      "id": "b65-k1-c2",
      "q": "话剧 几 点 开始？|huàjù jǐ diǎn kāishǐ?|Vở kịch bắt đầu lúc mấy giờ?",
      "o": [
       "晚上 七 点|wǎnshang qī diǎn",
       "六 点 半|liù diǎn bàn",
       "八 点|bā diǎn"
      ],
      "e": 4,
      "x": {
       "y": "Dòng 5: 周六晚上七点.",
       "n": [
        "Đó là giờ phải có mặt (dòng 7).",
        "Bài không nhắc đến tám giờ."
       ],
       "g": "准时 = đúng giờ. 演 = diễn, 演员 = diễn viên."
      }
     },
     {
      "id": "b65-k1-c3",
      "q": "为什么 六 点 半 一定 要 到？|wèishénme liù diǎn bàn yídìng yào dào?|Vì sao nhất định phải đến lúc sáu rưỡi?",
      "o": [
       "晚 了 就 进 不 去 了|wǎnle jiù jìn bú qù le",
       "要 先 买 票|yào xiān mǎi piào",
       "要 先 吃饭|yào xiān chīfàn"
      ],
      "e": 6,
      "x": {
       "y": "Dòng 7: 否则就进不去了.",
       "n": [
        "Vé người bạn đã nhận mua.",
        "Bài không nói vậy."
       ],
       "g": "不管…，都… = dù… cũng…. …，否则… = …, nếu không thì…."
      }
     }
    ]
   },
   {
    "id": "b65-k2",
    "t": "Kỳ nghỉ hè",
    "hz": "难忘的暑假",
    "lines": [
     "|跟 寒假 相比， 我 更 喜欢 暑假， 因为 时间 长， 可以 去 很 多 地方 游玩。|gēn hánjià xiāngbǐ, wǒ gèng xǐhuan shǔjià, yīnwèi shíjiān cháng, kěyǐ qù hěn duō dìfang yóuwán.|So với nghỉ đông tôi thích nghỉ hè hơn, vì thời gian dài, có thể đi chơi nhiều nơi.",
     "|今年 暑假， 我们 一 家人 去 海 边 度假。|jīnnián shǔjià, wǒmen yì jiārén qù hǎi biān dùjià.|Hè năm nay cả nhà tôi đi nghỉ ở bờ biển.",
     "|节假日 人 太 多， 宾馆 也 贵， 所以 我们 选 了 七 月。|jiéjiàrì rén tài duō, bīnguǎn yě guì, suǒyǐ wǒmen xuǎnle qī yuè.|Ngày lễ đông người quá, khách sạn lại đắt, nên chúng tôi chọn tháng bảy.",
     "|白天 我们 去 游泳， 晚上 在 海 边 散步， 非常 轻松。|báitiān wǒmen qù yóuyǒng, wǎnshang zài hǎi biān sànbù, fēicháng qīngsōng.|Ban ngày chúng tôi đi bơi, buổi tối đi dạo bên bờ biển, vô cùng thoải mái.",
     "|有 一 天 晚上， 一 位 歌手 在 宾馆 门口 演唱， 他 自己 弹 琴， 自己 唱。|yǒu yì tiān wǎnshang, yí wèi gēshǒu zài bīnguǎn ménkǒu yǎnchàng, tā zìjǐ tán qín, zìjǐ chàng.|Một buổi tối, có một ca sĩ hát trước cửa khách sạn, anh tự đàn tự hát.",
     "|他 的 歌声 很 好听， 不管 大人 还是 孩子， 都 不 愿意 离开。|tā de gēshēng hěn hǎotīng, bùguǎn dàren háishi háizi, dōu bú yuànyì líkāi.|Giọng hát của anh rất hay, dù người lớn hay trẻ con đều không muốn rời đi.",
     "|妹妹 听 了 以后， 说 她 也 想 学 弹 钢琴。|mèimei tīngle yǐhòu, shuō tā yě xiǎng xué tán gāngqín.|Em gái nghe xong nói nó cũng muốn học đàn piano.",
     "|妈妈 说： 学 琴 要 每天 练习， 否则 学 不 好。|māma shuō: xué qín yào měitiān liànxí, fǒuzé xué bu hǎo.|Mẹ nói: học đàn phải luyện hằng ngày, nếu không sẽ không giỏi được.",
     "|现在， 每 个 假日 的 早上， 我 家 都 能 听到 妹妹 的 琴 声。|xiànzài, měi ge jiàrì de zǎoshang, wǒ jiā dōu néng tīngdào mèimei de qín shēng.|Bây giờ, sáng ngày nghỉ nào nhà tôi cũng nghe thấy tiếng đàn của em."
    ],
    "qs": [
     {
      "id": "b65-k2-c1",
      "q": "他 为什么 更 喜欢 暑假？|tā wèishénme gèng xǐhuan shǔjià?|Vì sao người này thích nghỉ hè hơn?",
      "o": [
       "时间 长|shíjiān cháng",
       "天气 凉快|tiānqì liángkuai",
       "宾馆 便宜|bīnguǎn piányi"
      ],
      "e": 0,
      "x": {
       "y": "Dòng 1: 因为时间长，可以去很多地方游玩.",
       "n": [
        "Bài không nói về thời tiết.",
        "Giá khách sạn là lý do không đi vào ngày lễ."
       ],
       "g": "跟…相比 = so với…. 寒假 = nghỉ đông, 暑假 = nghỉ hè."
      }
     },
     {
      "id": "b65-k2-c2",
      "q": "他们 为什么 没 在 节假日 去？|tāmen wèishénme méi zài jiéjiàrì qù?|Vì sao họ không đi vào ngày lễ?",
      "o": [
       "人 多， 宾馆 也 贵|rén duō, bīnguǎn yě guì",
       "妹妹 要 练 琴|mèimei yào liàn qín",
       "爸爸 要 加班|bàba yào jiābān"
      ],
      "e": 2,
      "x": {
       "y": "Dòng 3: 节假日人太多，宾馆也贵.",
       "n": [
        "Em gái học đàn sau chuyến đi.",
        "Bài không nói vậy."
       ],
       "g": "度假 = đi nghỉ. 节假日 = ngày lễ, ngày nghỉ."
      }
     },
     {
      "id": "b65-k2-c3",
      "q": "听 了 歌手 的 演唱， 妹妹 想 做 什么？|tīngle gēshǒu de yǎnchàng, mèimei xiǎng zuò shénme?|Nghe ca sĩ hát xong, em gái muốn làm gì?",
      "o": [
       "学 弹 钢琴|xué tán gāngqín",
       "学 唱歌|xué chànggē",
       "做 演员|zuò yǎnyuán"
      ],
      "e": 6,
      "x": {
       "y": "Dòng 7: 说她也想学弹钢琴.",
       "n": [
        "Dòng 7 nói học đàn.",
        "Bài không nói vậy."
       ],
       "g": "弹 + 琴/钢琴 = chơi đàn. 歌手 = ca sĩ, 歌声 = tiếng hát."
      }
     }
    ]
   }
  ]
 },
 "66": {
  "texts": [
   {
    "id": "b66-k1",
    "t": "Tâm trạng không vui",
    "hz": "心情不好",
    "lines": [
     "A|你 怎么 了？ 心情 不 好 吗？|nǐ zěnme le? xīnqíng bù hǎo ma?|Cậu sao thế? Tâm trạng không vui à?",
     "B|烦 死 了， 我 刚才 对 大明 发 脾气 了。|fán sǐ le, wǒ gāngcái duì Dàmíng fā píqi le.|Bực chết đi được, vừa nãy mình nổi nóng với Đại Minh.",
     "A|因为 什么 事？|yīnwèi shénme shì?|Vì chuyện gì?",
     "B|他 把 我 的 词典 弄 丢 了， 还 笑。 我 觉得 一点儿 也 不 好笑。|tā bǎ wǒ de cídiǎn nòng diū le, hái xiào. wǒ juéde yìdiǎnr yě bù hǎoxiào.|Cậu ấy làm mất từ điển của mình mà còn cười. Mình thấy chẳng buồn cười chút nào.",
     "A|你 先 冷静 一下儿， 他 可能 只是 不好意思。|nǐ xiān lěngjìng yíxiàr, tā kěnéng zhǐshì bùhǎoyìsi.|Cậu bình tĩnh đã, có thể cậu ấy chỉ là ngại thôi.",
     "B|其实 我 也 后悔 了， 我 说 的 话 太 让 人 伤心 了。|qíshí wǒ yě hòuhuǐ le, wǒ shuō de huà tài ràng rén shāngxīn le.|Thật ra mình cũng hối hận rồi, lời mình nói làm người ta buồn quá.",
     "A|那 你 就 给 他 打 个 电话 道歉 吧。|nà nǐ jiù gěi tā dǎ ge diànhuà dàoqiàn ba.|Vậy cậu gọi điện xin lỗi cậu ấy đi.",
     "B|我 有点儿 害羞， 不 知道 怎么 说。|wǒ yǒudiǎnr hàixiū, bù zhīdào zěnme shuō.|Mình hơi ngại, không biết nói thế nào.",
     "A|朋友 有 了 烦恼， 说 出来 就 好 了。 快 打 吧！|péngyou yǒule fánnǎo, shuō chūlai jiù hǎo le. kuài dǎ ba!|Bạn bè có chuyện phiền lòng thì nói ra là ổn thôi. Gọi đi!",
     "B|他 说 他 没 生气， 还 要 请 我 吃饭。 跟 他 相比， 我 的 脾气 真 不 好！|tā shuō tā méi shēngqì, hái yào qǐng wǒ chīfàn. gēn tā xiāngbǐ, wǒ de píqi zhēn bù hǎo!|Cậu ấy bảo không giận, còn định mời mình ăn cơm. So với cậu ấy, tính mình xấu thật!",
     "A|好 了， 祝 你们 吃 得 愉快！|hǎo le, zhù nǐmen chī de yúkuài!|Được rồi, chúc hai cậu ăn vui vẻ!"
    ],
    "qs": [
     {
      "id": "b66-k1-c1",
      "q": "他 为什么 对 大明 发 脾气？|tā wèishénme duì Dàmíng fā píqi?|Vì sao người này nổi nóng với Đại Minh?",
      "o": [
       "大明 弄 丢 了 他 的 词典|Dàmíng nòng diūle tā de cídiǎn",
       "大明 忘 了 请 他 吃饭|Dàmíng wàngle qǐng tā chīfàn",
       "大明 没 给 他 打电话|Dàmíng méi gěi tā dǎdiànhuà"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4: 他把我的词典弄丢了，还笑.",
       "n": [
        "Đại Minh mời ăn cơm sau đó (dòng 10).",
        "Người gọi điện là người này."
       ],
       "g": "发脾气 = nổi nóng. 弄丢 = làm mất. 好笑 = buồn cười."
      }
     },
     {
      "id": "b66-k1-c2",
      "q": "发 脾气 以后， 他 觉得 怎么样？|fā píqi yǐhòu, tā juéde zěnmeyàng?|Sau khi nổi nóng, người này thấy thế nào?",
      "o": [
       "很 后悔|hěn hòuhuǐ",
       "很 愉快|hěn yúkuài",
       "很 得意|hěn déyì"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6: 其实我也后悔了.",
       "n": [
        "愉快 là lời chúc ở cuối.",
        "Bài không nói vậy."
       ],
       "g": "后悔 = hối hận. 伤心 = đau lòng."
      }
     },
     {
      "id": "b66-k1-c3",
      "q": "打 完 电话， 大明 怎么样？|dǎ wán diànhuà, Dàmíng zěnmeyàng?|Gọi điện xong, Đại Minh thế nào?",
      "o": [
       "没 生气|méi shēngqì",
       "很 伤心|hěn shāngxīn",
       "不 想 见 他|bù xiǎng jiàn tā"
      ],
      "e": 9,
      "x": {
       "y": "Dòng 10: 他说他没生气，还要请我吃饭.",
       "n": [
        "Đó là điều người này lo, Đại Minh nói không giận.",
        "Đại Minh còn mời ăn cơm."
       ],
       "g": "跟…相比 = so với…. 冷静 = bình tĩnh."
      }
     }
    ]
   },
   {
    "id": "b66-k2",
    "t": "Một bộ phim cảm động",
    "hz": "感人的电影",
    "lines": [
     "|上 周 日 下雨， 我 一 个 人 在家 很 无聊， 就 看 了 一 个 电影。|shàng zhōu rì xiàyǔ, wǒ yí ge rén zàijiā hěn wúliáo, jiù kànle yí ge diànyǐng.|Chủ nhật tuần trước trời mưa, tôi ở nhà một mình rất chán nên xem một bộ phim.",
     "|电影 里 有 个 女孩儿， 特别 讨厌 学习。|diànyǐng li yǒu ge nǚháir, tèbié tǎoyàn xuéxí.|Trong phim có một cô bé cực kỳ ghét học.",
     "|她 弟弟 成绩 很 好， 是 爸爸 妈妈 的 骄傲， 她 又 羡慕 又 不满。|tā dìdi chéngjì hěn hǎo, shì bàba māma de jiāo'ào, tā yòu xiànmù yòu bùmǎn.|Em trai cô học giỏi, là niềm tự hào của bố mẹ, cô vừa ghen tị vừa bất mãn.",
     "|她 怀疑 爸爸 妈妈 不 爱 自己， 对 他们 很 失望。|tā huáiyí bàba māma bú ài zìjǐ, duì tāmen hěn shīwàng.|Cô ngờ rằng bố mẹ không yêu mình, rất thất vọng về họ.",
     "|有 一 天， 她 在 妈妈 的 本子 里 看到 很 多 照片， 有 哭 的， 有 笑 的， 都 是 她 小时候 的。|yǒu yì tiān, tā zài māma de běnzi li kàndào hěn duō zhàopiàn, yǒu kū de, yǒu xiào de, dōu shì tā xiǎoshíhou de.|Một hôm, cô thấy trong quyển sổ của mẹ có rất nhiều ảnh, có ảnh khóc, có ảnh cười, đều là ảnh cô hồi nhỏ.",
     "|她 非常 吃惊， 内心 也 很 感动， 激动 得 哭 了。|tā fēicháng chījīng, nèixīn yě hěn gǎndòng, jīdòng de kū le.|Cô vô cùng ngạc nhiên, trong lòng cũng rất cảm động, xúc động đến bật khóc.",
     "|从 那 天 起， 她 开始 努力 学习。|cóng nà tiān qǐ, tā kāishǐ nǔlì xuéxí.|Từ hôm đó cô bắt đầu chăm chỉ học.",
     "|后来 她 考 了 第 一 名， 兴奋 地 告诉 妈妈， 妈妈 比 她 还 得意。|hòulái tā kǎole dì yī míng, xīngfèn de gàosu māma, māma bǐ tā hái déyì.|Sau đó cô thi được hạng nhất, phấn khởi báo cho mẹ, mẹ còn đắc ý hơn cả cô.",
     "|这个 电影 很 感人， 让 我 很 难忘。|zhège diànyǐng hěn gǎnrén, ràng wǒ hěn nánwàng.|Bộ phim này rất cảm động, khiến tôi khó quên."
    ],
    "qs": [
     {
      "id": "b66-k2-c1",
      "q": "女孩儿 怀疑 什么？|nǚháir huáiyí shénme?|Cô bé nghi ngờ điều gì?",
      "o": [
       "爸爸 妈妈 不 爱 她|bàba māma bú ài tā",
       "弟弟 的 成绩 不 好|dìdi de chéngjì bù hǎo",
       "妈妈 丢 了 她 的 照片|māma diūle tā de zhàopiàn"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4: 她怀疑爸爸妈妈不爱自己.",
       "n": [
        "Dòng 3 nói em trai học giỏi.",
        "Mẹ giữ rất nhiều ảnh của cô (dòng 5)."
       ],
       "g": "怀疑 = nghi ngờ, ngờ rằng. 骄傲 = niềm tự hào; kiêu ngạo. 羡慕 = ngưỡng mộ, ghen tị."
      }
     },
     {
      "id": "b66-k2-c2",
      "q": "她 在 妈妈 的 本子 里 看到 了 什么？|tā zài māma de běnzi li kàndàole shénme?|Cô thấy gì trong quyển sổ của mẹ?",
      "o": [
       "自己 小时候 的 照片|zìjǐ xiǎoshíhou de zhàopiàn",
       "弟弟 的 作业|dìdi de zuòyè",
       "妈妈 写 的 故事|māma xiě de gùshi"
      ],
      "e": 4,
      "x": {
       "y": "Dòng 5: 看到很多照片…都是她小时候的.",
       "n": [
        "Bài không nhắc đến bài tập.",
        "Trong sổ là ảnh."
       ],
       "g": "有…的，有…的 = có cái…, có cái…."
      }
     },
     {
      "id": "b66-k2-c3",
      "q": "看到 照片 以后， 她 怎么样？|kàndào zhàopiàn yǐhòu, tā zěnmeyàng?|Xem ảnh xong, cô thế nào?",
      "o": [
       "感动 得 哭 了|gǎndòng de kū le",
       "更 生气 了|gèng shēngqì le",
       "觉得 很 无聊|juéde hěn wúliáo"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6: 内心也很感动，激动得哭了.",
       "n": [
        "Bài nói cảm động.",
        "Chán là cảm giác của người kể trước khi xem phim."
       ],
       "g": "吃惊 = ngạc nhiên. 感动 = cảm động (người), 感人 = làm người ta cảm động (phim, chuyện)."
      }
     }
    ]
   }
  ]
 },
 "67": {
  "texts": [
   {
    "id": "b67-k1",
    "t": "Bạn trai của cậu",
    "hz": "你的男朋友",
    "lines": [
     "A|听说 你 有 男朋友 了， 他 是 什么 样子 的？|tīngshuō nǐ yǒu nánpéngyou le, tā shì shénme yàngzi de?|Nghe nói cậu có bạn trai rồi, anh ấy trông thế nào?",
     "B|尽管 他 不 太 帅， 但是 性格 很 活泼。|jǐnguǎn tā bú tài shuài, dànshì xìnggé hěn huópō.|Tuy anh ấy không đẹp trai lắm nhưng tính rất hoạt bát.",
     "A|你们 是 怎么 认识 的？|nǐmen shì zěnme rènshi de?|Hai người quen nhau thế nào?",
     "B|旅游 的 时候 我 丢 了 钱包， 是 这个 小伙子 送 回来 的。|lǚyóu de shíhou wǒ diūle qiánbāo, shì zhège xiǎohuǒzi sòng huílai de.|Lúc đi du lịch mình đánh rơi ví, chính chàng trai này mang trả lại.",
     "A|他 真 诚实！ 你 对 他 的 印象 一定 很 好。|tā zhēn chéngshí! nǐ duì tā de yìnxiàng yídìng hěn hǎo.|Anh ấy thật thà ghê! Chắc cậu có ấn tượng rất tốt về anh ấy.",
     "B|他 还 很 有 耐心， 从来 不 发 脾气。|tā hái hěn yǒu nàixīn, cónglái bù fā píqi.|Anh ấy còn rất kiên nhẫn, chưa bao giờ nổi nóng.",
     "A|那 他 没有 不 好 的 地方 吗？|nà tā méiyǒu bù hǎo de dìfang ma?|Thế anh ấy không có điểm nào không tốt à?",
     "B|有 啊， 他 很 粗心， 常常 忘记 带 钥匙。|yǒu a, tā hěn cūxīn, chángcháng wàngjì dài yàoshi.|Có chứ, anh ấy rất cẩu thả, hay quên mang chìa khóa.",
     "A|你 这么 细心， 你们 俩 真 合适！|nǐ zhème xìxīn, nǐmen liǎ zhēn héshì!|Cậu tỉ mỉ thế này, hai người hợp nhau thật!"
    ],
    "qs": [
     {
      "id": "b67-k1-c1",
      "q": "她 的 男朋友 性格 怎么样？|tā de nánpéngyou xìnggé zěnmeyàng?|Bạn trai cô ấy tính tình thế nào?",
      "o": [
       "很 活泼|hěn huópō",
       "很 安静|hěn ānjìng",
       "脾气 不 好|píqi bù hǎo"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2: 性格很活泼.",
       "n": [
        "Dòng 2 nói hoạt bát.",
        "Dòng 6: 从来不发脾气."
       ],
       "g": "尽管…，但是… = mặc dù… nhưng…. 帅 = đẹp trai."
      }
     },
     {
      "id": "b67-k1-c2",
      "q": "他们 是 怎么 认识 的？|tāmen shì zěnme rènshi de?|Họ quen nhau thế nào?",
      "o": [
       "他 送 回 了 她 的 钱包|tā sòng huíle tā de qiánbāo",
       "他们 是 同学|tāmen shì tóngxué",
       "朋友 介绍 的|péngyou jièshào de"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4: 我丢了钱包，是这个小伙子送回来的.",
       "n": [
        "Bài nói quen khi đi du lịch.",
        "Bài không nói có người giới thiệu."
       ],
       "g": "小伙子 = chàng trai. 诚实 = thật thà."
      }
     },
     {
      "id": "b67-k1-c3",
      "q": "他 有 什么 不 好 的 地方？|tā yǒu shénme bù hǎo de dìfang?|Anh ấy có điểm gì không tốt?",
      "o": [
       "很 粗心|hěn cūxīn",
       "没有 耐心|méiyǒu nàixīn",
       "不 诚实|bù chéngshí"
      ],
      "e": 7,
      "x": {
       "y": "Dòng 8: 他很粗心，常常忘记带钥匙.",
       "n": [
        "Dòng 6 nói rất kiên nhẫn.",
        "Dòng 5 khen thật thà."
       ],
       "g": "粗心 = cẩu thả, trái nghĩa 细心 = tỉ mỉ. 从来不 = không bao giờ."
      }
     }
    ]
   },
   {
    "id": "b67-k2",
    "t": "Cô gái dũng cảm",
    "hz": "勇敢的姑娘",
    "lines": [
     "|小 林 是 一 位 美丽 的 姑娘， 笑 起来 特别 美。|Xiǎo Lín shì yí wèi měilì de gūniang, xiào qǐlai tèbié měi.|Tiểu Lâm là một cô gái xinh đẹp, cười lên đặc biệt đẹp.",
     "|刚 开学 的 时候， 她 很 不 自信， 从来 不 在 课堂 上 说话。|gāng kāixué de shíhou, tā hěn bú zìxìn, cónglái bú zài kètáng shang shuōhuà.|Lúc mới khai giảng cô rất thiếu tự tin, không bao giờ nói trong lớp.",
     "|她 总 觉得 自己 很 笨， 学 得 比 别人 慢。|tā zǒng juéde zìjǐ hěn bèn, xué de bǐ biéren màn.|Cô luôn nghĩ mình kém cỏi, học chậm hơn người khác.",
     "|老师 告诉 她： 不 练习 也 不 会 提高， 你 要 勇敢 一点儿。|lǎoshī gàosu tā: bú liànxí yě bú huì tígāo, nǐ yào yǒnggǎn yìdiǎnr.|Thầy bảo cô: không luyện tập thì cũng không tiến bộ được, em phải dũng cảm một chút.",
     "|上 个 月， 学校 有 一 个 汉语 比赛， 不管 什么 性别、 什么 年级， 都 可以 参加。|shàng ge yuè, xuéxiào yǒu yí ge Hànyǔ bǐsài, bùguǎn shénme xìngbié, shénme niánjí, dōu kěyǐ cānjiā.|Tháng trước trường có một cuộc thi tiếng Hán, bất kể giới tính nào, khóa nào đều có thể tham gia.",
     "|参加 此次 比赛 的 有 八 位 女性 和 四 位 男性。|cānjiā cǐcì bǐsài de yǒu bā wèi nǚxìng hé sì wèi nánxìng.|Tham gia cuộc thi lần này có tám nữ và bốn nam.",
     "|尽管 小 林 很 紧张， 但是 她 说 得 很 好， 得 了 第二 名。|jǐnguǎn Xiǎo Lín hěn jǐnzhāng, dànshì tā shuō de hěn hǎo, déle dì'èr míng.|Mặc dù Tiểu Lâm rất căng thẳng nhưng cô nói rất hay, được giải nhì.",
     "|一 位 男士 问 她 是 怎么 做 到 的， 她 笑 着 说： 别 怕 错 就 行。|yí wèi nánshì wèn tā shì zěnme zuò dào de, tā xiàozhe shuō: bié pà cuò jiù xíng.|Một quý ông hỏi cô làm thế nào mà được vậy, cô cười nói: đừng sợ sai là được.",
     "|从此， 她 变 得 越 来 越 自信 了。|cóngcǐ, tā biàn de yuè lái yuè zìxìn le.|Từ đó cô trở nên ngày càng tự tin."
    ],
    "qs": [
     {
      "id": "b67-k2-c1",
      "q": "刚 开学 的 时候， 小 林 怎么样？|gāng kāixué de shíhou, Xiǎo Lín zěnmeyàng?|Lúc mới khai giảng, Tiểu Lâm thế nào?",
      "o": [
       "不 自信|bú zìxìn",
       "很 骄傲|hěn jiāo'ào",
       "很 活泼|hěn huópō"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2: 她很不自信，从来不在课堂上说话.",
       "n": [
        "Bài nói cô thiếu tự tin.",
        "Cô không bao giờ nói trong lớp."
       ],
       "g": "自信 = tự tin. 笨 = ngốc, vụng."
      }
     },
     {
      "id": "b67-k2-c2",
      "q": "谁 可以 参加 这个 比赛？|shéi kěyǐ cānjiā zhège bǐsài?|Ai có thể tham gia cuộc thi này?",
      "o": [
       "什么 年级 的 人 都 可以|shénme niánjí de rén dōu kěyǐ",
       "只有 女性|zhǐyǒu nǚxìng",
       "只有 老师|zhǐyǒu lǎoshī"
      ],
      "e": 4,
      "x": {
       "y": "Dòng 5: 不管什么性别、什么年级，都可以参加.",
       "n": [
        "Có cả bốn nam tham gia (dòng 6).",
        "Bài nói học sinh khóa nào cũng được."
       ],
       "g": "不管…都… = bất kể… đều…. 性别 = giới tính."
      }
     },
     {
      "id": "b67-k2-c3",
      "q": "小 林 为什么 能 得 第二 名？|Xiǎo Lín wèishénme néng dé dì'èr míng?|Vì sao Tiểu Lâm được giải nhì?",
      "o": [
       "她 不 怕 错|tā bú pà cuò",
       "她 一点儿 也 不 紧张|tā yìdiǎnr yě bù jǐnzhāng",
       "参加 的 人 太 少|cānjiā de rén tài shǎo"
      ],
      "e": 7,
      "x": {
       "y": "Dòng 8: 她笑着说：别怕错就行.",
       "n": [
        "Dòng 7 nói cô rất căng thẳng.",
        "Có mười hai người, và cô không nói lý do này."
       ],
       "g": "从此 = từ đó. 此次 = lần này (văn viết)."
      }
     }
    ]
   }
  ]
 },
 "68": {
  "texts": [
   {
    "id": "b68-k1",
    "t": "Tìm con",
    "hz": "孩子不见了",
    "lines": [
     "A|您 好， 我 的 孩子 不见 了， 能 帮 我 找 一下儿 吗？|nín hǎo, wǒ de háizi bújiàn le, néng bāng wǒ zhǎo yíxiàr ma?|Anh ơi, con tôi lạc mất rồi, anh tìm giúp tôi được không?",
     "B|您 别 着急。 他 多 大 年龄？ 穿 什么 衣服？|nín bié zháojí. tā duō dà niánlíng? chuān shénme yīfu?|Chị đừng cuống. Cháu mấy tuổi? Mặc quần áo gì?",
     "A|六 岁， 穿 着 一 件 厚 毛衣， 戴 着 红色 的 帽子 和 眼镜， 背 着 一 个 小 背包。|liù suì, chuānzhe yí jiàn hòu máoyī, dàizhe hóngsè de màozi hé yǎnjìng, bēizhe yí ge xiǎo bēibāo.|Sáu tuổi, mặc áo len dày, đội mũ đỏ, đeo kính, khoác một cái ba lô nhỏ.",
     "B|他 没 穿 外套 吗？|tā méi chuān wàitào ma?|Cháu không mặc áo khoác à?",
     "A|刚才 他 说 热， 就 把 外套 脱 了。|gāngcái tā shuō rè, jiù bǎ wàitào tuō le.|Vừa nãy cháu kêu nóng nên cởi áo khoác ra.",
     "B|好， 我 马上 请 同事 们 帮忙 找。|hǎo, wǒ mǎshàng qǐng tóngshìmen bāngmáng zhǎo.|Vâng, tôi nhờ đồng nghiệp tìm giúp ngay.",
     "A|麻烦 您 了！ 我 的 心 都 快 跳 出来 了。|máfan nín le! wǒ de xīn dōu kuài tiào chūlai le.|Phiền anh quá! Tim tôi sắp nhảy ra ngoài rồi.",
     "B|您 听， 那边 有 个 孩子 在 喊 妈妈， 是 他 吗？|nín tīng, nàbian yǒu ge háizi zài hǎn māma, shì tā ma?|Chị nghe kìa, đằng kia có đứa trẻ đang gọi mẹ, có phải cháu không?",
     "A|是 他！ 太 感谢 您 了！|shì tā! tài gǎnxiè nín le!|Đúng là cháu! Cảm ơn anh nhiều lắm!"
    ],
    "qs": [
     {
      "id": "b68-k1-c1",
      "q": "孩子 穿 着 什么？|háizi chuānzhe shénme?|Đứa bé mặc gì?",
      "o": [
       "厚 毛衣|hòu máoyī",
       "外套|wàitào",
       "白 衬衫|bái chènshān"
      ],
      "e": 2,
      "x": {
       "y": "Dòng 3: 穿着一件厚毛衣.",
       "n": [
        "Áo khoác đã cởi ra (dòng 5).",
        "Bài không nhắc đến áo sơ mi."
       ],
       "g": "穿 dùng cho quần áo, giày; 戴 dùng cho mũ, kính, đồng hồ. 背 (bēi) = đeo sau lưng."
      }
     },
     {
      "id": "b68-k1-c2",
      "q": "孩子 为什么 脱 了 外套？|háizi wèishénme tuōle wàitào?|Vì sao đứa bé cởi áo khoác?",
      "o": [
       "他 觉得 热|tā juéde rè",
       "外套 脏 了|wàitào zāng le",
       "外套 太 小 了|wàitào tài xiǎo le"
      ],
      "e": 4,
      "x": {
       "y": "Dòng 5: 他说热，就把外套脱了.",
       "n": [
        "Bài không nói áo bẩn.",
        "Bài không nói vậy."
       ],
       "g": "脱 = cởi, trái nghĩa với 穿/戴."
      }
     },
     {
      "id": "b68-k1-c3",
      "q": "他们 怎么 知道 孩子 在 哪儿？|tāmen zěnme zhīdào háizi zài nǎr?|Làm sao họ biết đứa bé ở đâu?",
      "o": [
       "听到 他 喊 妈妈|tīngdào tā hǎn māma",
       "看到 他 的 帽子|kàndào tā de màozi",
       "他 打 来 电话|tā dǎ lái diànhuà"
      ],
      "e": 7,
      "x": {
       "y": "Dòng 8: 那边有个孩子在喊妈妈.",
       "n": [
        "Dòng 8 nói nghe thấy tiếng gọi.",
        "Bài không nói vậy."
       ],
       "g": "喊 = gọi to. 年龄 = tuổi (cách hỏi lịch sự, trang trọng)."
      }
     }
    ]
   },
   {
    "id": "b68-k2",
    "t": "Trên tàu điện ngầm",
    "hz": "早上的地铁",
    "lines": [
     "|早上 的 地铁 里， 什么 年龄 的 人 都 有。|zǎoshang de dìtiě li, shénme niánlíng de rén dōu yǒu.|Trên tàu điện ngầm buổi sáng, người ở độ tuổi nào cũng có.",
     "|几 个 少年 戴 着 耳机 听 音乐， 几 个 青年 穿 着 皮鞋， 拿 着 咖啡， 好像 要 去 上班。|jǐ ge shàonián dàizhe ěrjī tīng yīnyuè, jǐ ge qīngnián chuānzhe píxié, názhe kāfēi, hǎoxiàng yào qù shàngbān.|Mấy thiếu niên đeo tai nghe nghe nhạc, mấy thanh niên đi giày da, cầm cà phê, hình như đi làm.",
     "|一 位 中年 女士 抱 着 孩子， 站 在 门口。|yí wèi zhōngnián nǚshì bàozhe háizi, zhàn zài ménkǒu.|Một phụ nữ trung niên bế con đứng ở cửa.",
     "|我 站 起来 请 她 坐， 她 笑 着 点头， 说 谢谢。|wǒ zhàn qǐlai qǐng tā zuò, tā xiàozhe diǎntóu, shuō xièxie.|Tôi đứng dậy mời chị ngồi, chị cười gật đầu nói cảm ơn.",
     "|我 旁边 坐 着 一 位 老年 人， 他 的 手 很 粗， 拿 着 一 本 厚 书。|wǒ pángbiān zuòzhe yí wèi lǎonián rén, tā de shǒu hěn cū, názhe yì běn hòu shū.|Cạnh tôi có một người cao tuổi ngồi, bàn tay thô ráp, cầm một quyển sách dày.",
     "|书 上 的 字 又 小 又 细， 他 看 了 很 久 才 抬头。|shū shang de zì yòu xiǎo yòu xì, tā kànle hěn jiǔ cái táitóu.|Chữ trong sách vừa nhỏ vừa mảnh, ông xem rất lâu mới ngẩng đầu lên.",
     "|他 说 这 是 一 本 儿童 故事 书， 他 要 回家 讲 给 孩子 听。|tā shuō zhè shì yì běn értóng gùshi shū, tā yào huíjiā jiǎng gěi háizi tīng.|Ông nói đây là một quyển truyện thiếu nhi, ông sẽ về nhà kể cho cháu nghe.",
     "|听 了 他 的 话， 我 心里 很 暖和， 工作 的 压力 也 大大 减轻 了。|tīngle tā de huà, wǒ xīnlǐ hěn nuǎnhuo, gōngzuò de yālì yě dàdà jiǎnqīng le.|Nghe ông nói, lòng tôi thấy ấm áp, áp lực công việc cũng nhẹ đi rất nhiều."
    ],
    "qs": [
     {
      "id": "b68-k2-c1",
      "q": "他 为什么 站 起来？|tā wèishénme zhàn qǐlai?|Vì sao người kể đứng dậy?",
      "o": [
       "请 抱 孩子 的 女士 坐|qǐng bào háizi de nǚshì zuò",
       "他 要 下车 了|tā yào xiàchē le",
       "他 想 看 老人 的 书|tā xiǎng kàn lǎorén de shū"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 3–4: 一位中年女士抱着孩子…我站起来请她坐.",
       "n": [
        "Sau đó người kể vẫn ở trên tàu.",
        "Bài không nói đứng dậy vì sách."
       ],
       "g": "抱 = bế, ôm. 点头 = gật đầu, 抬头 = ngẩng đầu."
      }
     },
     {
      "id": "b68-k2-c2",
      "q": "老人 看 的 是 什么 书？|lǎorén kàn de shì shénme shū?|Ông cụ xem sách gì?",
      "o": [
       "儿童 故事|értóng gùshi",
       "历史 书|lìshǐ shū",
       "汉语 词典|Hànyǔ cídiǎn"
      ],
      "e": 6,
      "x": {
       "y": "Dòng 7: 这是一本儿童故事书.",
       "n": [
        "Dòng 7 nói truyện thiếu nhi.",
        "Bài không nhắc đến từ điển."
       ],
       "g": "儿童 = trẻ em. 少年, 青年, 中年, 老年: thiếu niên, thanh niên, trung niên, người già."
      }
     },
     {
      "id": "b68-k2-c3",
      "q": "听 了 老人 的 话， 他 觉得 怎么样？|tīngle lǎorén de huà, tā juéde zěnmeyàng?|Nghe ông cụ nói, người kể thấy thế nào?",
      "o": [
       "心里 很 暖和|xīnlǐ hěn nuǎnhuo",
       "压力 更 大 了|yālì gèng dà le",
       "很 困|hěn kùn"
      ],
      "e": 7,
      "x": {
       "y": "Dòng 8: 我心里很暖和，工作的压力也大大减轻了.",
       "n": [
        "Dòng 8 nói áp lực nhẹ đi nhiều.",
        "Bài không nói vậy."
       ],
       "g": "大大 + động từ = … rất nhiều. 粗 = thô, 细 = mảnh."
      }
     }
    ]
   }
  ]
 },
 "69": {
  "texts": [
   {
    "id": "b69-k1",
    "t": "Trời trở lạnh",
    "hz": "明天要降温",
    "lines": [
     "A|听说 明天 要 降温， 气温 会 下降 十 摄氏度。|tīngshuō míngtiān yào jiàngwēn, qìwēn huì xiàjiàng shí shèshìdù.|Nghe nói mai trời trở lạnh, nhiệt độ sẽ giảm mười độ.",
     "B|这么 多？ 那 最 低 温度 是 多少？|zhème duō? nà zuì dī wēndù shì duōshao?|Nhiều thế à? Vậy nhiệt độ thấp nhất là bao nhiêu?",
     "A|零下 八 摄氏度， 明天 说 什么 也 得 穿 大衣。|língxià bā shèshìdù, míngtiān shuō shénme yě děi chuān dàyī.|Âm tám độ, mai thế nào cũng phải mặc áo khoác dày.",
     "B|我 最 怕 低温 天气， 风 一 吹 就 感冒。|wǒ zuì pà dīwēn tiānqì, fēng yì chuī jiù gǎnmào.|Mình sợ nhất thời tiết nhiệt độ thấp, gió thổi một cái là cảm.",
     "A|那 你 多 喝 热 水， 别 喝 凉 的。|nà nǐ duō hē rè shuǐ, bié hē liáng de.|Thế cậu uống nhiều nước nóng vào, đừng uống đồ lạnh.",
     "B|你 家 那边 冬天 也 这么 冷 吗？|nǐ jiā nàbian dōngtiān yě zhème lěng ma?|Chỗ nhà cậu mùa đông cũng lạnh thế này à?",
     "A|不 冷。 我 家 在 南部， 冬天 平常 也 有 十 五 摄氏度。|bù lěng. wǒ jiā zài nánbù, dōngtiān píngcháng yě yǒu shíwǔ shèshìdù.|Không lạnh. Nhà mình ở miền Nam, mùa đông bình thường cũng mười lăm độ.",
     "B|真 羡慕 你！|zhēn xiànmù nǐ!|Ghen tị với cậu thật!",
     "A|不过 夏天 的 高温 也 让 人 受不了， 我 最 喜欢 秋天。|búguò xiàtiān de gāowēn yě ràng rén shòubuliǎo, wǒ zuì xǐhuan qiūtiān.|Có điều cái nóng mùa hè cũng không chịu nổi, mình thích mùa thu nhất."
    ],
    "qs": [
     {
      "id": "b69-k1-c1",
      "q": "明天 最 低 温度 是 多少？|míngtiān zuì dī wēndù shì duōshao?|Nhiệt độ thấp nhất ngày mai là bao nhiêu?",
      "o": [
       "零下 八 摄氏度|língxià bā shèshìdù",
       "十 摄氏度|shí shèshìdù",
       "十 五 摄氏度|shíwǔ shèshìdù"
      ],
      "e": 2,
      "x": {
       "y": "Dòng 3: 零下八摄氏度.",
       "n": [
        "Mười độ là mức giảm (dòng 1).",
        "Đó là mùa đông ở miền Nam (dòng 7)."
       ],
       "g": "零下 = dưới 0. 降温 = hạ nhiệt độ, trở lạnh."
      }
     },
     {
      "id": "b69-k1-c2",
      "q": "他 为什么 怕 低温 天气？|tā wèishénme pà dīwēn tiānqì?|Vì sao người này sợ thời tiết nhiệt độ thấp?",
      "o": [
       "容易 感冒|róngyì gǎnmào",
       "没有 大衣|méiyǒu dàyī",
       "不 能 出门|bù néng chūmén"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4: 风一吹就感冒.",
       "n": [
        "Bài không nói thiếu áo.",
        "Bài không nói vậy."
       ],
       "g": "一…就… = hễ… là…. 吹 = thổi."
      }
     },
     {
      "id": "b69-k1-c3",
      "q": "南部 的 冬天 怎么样？|nánbù de dōngtiān zěnmeyàng?|Mùa đông ở miền Nam thế nào?",
      "o": [
       "不 冷|bù lěng",
       "比 北京 还 冷|bǐ Běijīng hái lěng",
       "常常 下 雪|chángcháng xià xuě"
      ],
      "e": 6,
      "x": {
       "y": "Dòng 7: 我家在南部，冬天平常也有十五摄氏度.",
       "n": [
        "Bài nói miền Nam mười lăm độ.",
        "Bài không nói vậy."
       ],
       "g": "平常 = bình thường. 说什么也得… = thế nào cũng phải…."
      }
     }
    ]
   },
   {
    "id": "b69-k2",
    "t": "Khí hậu Trung Quốc",
    "hz": "中国的气候",
    "lines": [
     "|中国 很 大， 每 个 地方 的 气候 都 不同。|Zhōngguó hěn dà, měi ge dìfang de qìhòu dōu bùtóng.|Trung Quốc rất rộng, khí hậu mỗi nơi mỗi khác.",
     "|北部 的 冬天 又 长 又 寒冷， 而 南部 的 冬天 很 暖和。|běibù de dōngtiān yòu cháng yòu hánlěng, ér nánbù de dōngtiān hěn nuǎnhuo.|Mùa đông miền Bắc vừa dài vừa giá lạnh, còn mùa đông miền Nam thì ấm.",
     "|东部 离 海 近， 雨 水 多， 而 西部 离 海 远， 雨 水 少。|dōngbù lí hǎi jìn, yǔ shuǐ duō, ér xībù lí hǎi yuǎn, yǔ shuǐ shǎo.|Miền Đông gần biển, mưa nhiều; còn miền Tây xa biển, mưa ít.",
     "|去年 夏天， 我 去 西部 旅游。|qùnián xiàtiān, wǒ qù xībù lǚyóu.|Mùa hè năm ngoái tôi đi du lịch miền Tây.",
     "|那里 白天 阳光 很 好， 天 很 蓝， 一点儿 云 也 没有。|nàlǐ báitiān yángguāng hěn hǎo, tiān hěn lán, yìdiǎnr yún yě méiyǒu.|Ở đó ban ngày nắng đẹp, trời rất xanh, không một gợn mây.",
     "|晚上 气温 降 得 很 快， 要 穿 毛衣。|wǎnshang qìwēn jiàng de hěn kuài, yào chuān máoyī.|Buổi tối nhiệt độ giảm rất nhanh, phải mặc áo len.",
     "|那里 的 空气 特别 干净， 深 夜 抬头 就 能 看见 星星。|nàlǐ de kōngqì tèbié gānjìng, shēn yè táitóu jiù néng kànjiàn xīngxing.|Không khí ở đó đặc biệt trong lành, đêm khuya ngẩng đầu là thấy sao.",
     "|朋友 说： 想 看 星星 吗？ 这里 有的 是！|péngyou shuō: xiǎng kàn xīngxing ma? zhèlǐ yǒude shì!|Bạn tôi nói: muốn ngắm sao à? Ở đây thiếu gì!",
     "|离开 的 时候， 我 对 自己 说， 以后 一定 要 再次 来到 这里。|líkāi de shíhou, wǒ duì zìjǐ shuō, yǐhòu yídìng yào zàicì láidào zhèlǐ.|Lúc ra về, tôi tự nhủ sau này nhất định phải đến đây lần nữa."
    ],
    "qs": [
     {
      "id": "b69-k2-c1",
      "q": "中国 哪里 雨 水 多？|Zhōngguó nǎlǐ yǔ shuǐ duō?|Ở Trung Quốc nơi nào mưa nhiều?",
      "o": [
       "东部|dōngbù",
       "西部|xībù",
       "北部|běibù"
      ],
      "e": 2,
      "x": {
       "y": "Dòng 3: 东部离海近，雨水多.",
       "n": [
        "Miền Tây xa biển, mưa ít.",
        "Bài chỉ nói miền Bắc mùa đông lạnh."
       ],
       "g": "A…，而 B… = A…, còn B… (so sánh hai bên khác nhau)."
      }
     },
     {
      "id": "b69-k2-c2",
      "q": "西部 的 晚上 怎么样？|xībù de wǎnshang zěnmeyàng?|Buổi tối ở miền Tây thế nào?",
      "o": [
       "气温 降 得 很 快|qìwēn jiàng de hěn kuài",
       "跟 白天 一样 热|gēn báitiān yíyàng rè",
       "常常 下雨|chángcháng xiàyǔ"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6: 晚上气温降得很快，要穿毛衣.",
       "n": [
        "Dòng 6 nói phải mặc áo len.",
        "Dòng 3 nói miền Tây ít mưa."
       ],
       "g": "降, 下降 = giảm xuống. 气温 = nhiệt độ không khí."
      }
     },
     {
      "id": "b69-k2-c3",
      "q": "朋友 的 话 是 什么 意思？|péngyou de huà shì shénme yìsi?|Lời người bạn có nghĩa là gì?",
      "o": [
       "这里 星星 很 多|zhèlǐ xīngxing hěn duō",
       "这里 看 不 到 星星|zhèlǐ kàn bu dào xīngxing",
       "星星 不 好看|xīngxing bù hǎokàn"
      ],
      "e": 7,
      "x": {
       "y": "Dòng 8: 这里有的是! có nghĩa là ở đây có rất nhiều.",
       "n": [
        "Dòng 7 nói ngẩng đầu là thấy.",
        "Bài không nói vậy."
       ],
       "g": "有的是 = có rất nhiều, thiếu gì. 再次 = lần nữa."
      }
     }
    ]
   }
  ]
 },
 "70": {
  "texts": [
   {
    "id": "b70-k1",
    "t": "Ở khu thắng cảnh",
    "hz": "景区里的老桥",
    "lines": [
     "A|这里 的 风景 真 美！ 江 上 还有 一 座 老 桥。|zhèlǐ de fēngjǐng zhēn měi! jiāng shang háiyǒu yí zuò lǎo qiáo.|Phong cảnh ở đây đẹp thật! Trên sông còn có một cây cầu cổ.",
     "B|是 啊， 这个 景区 最 有名 的 就 是 它。|shì a, zhège jǐngqū zuì yǒumíng de jiù shì tā.|Ừ, nổi tiếng nhất ở khu này chính là nó.",
     "A|那边 的 森林 里 有 动物 吗？|nàbian de sēnlín li yǒu dòngwù ma?|Trong khu rừng đằng kia có động vật không?",
     "B|听说 有 熊 和 老虎， 不过 我们 看 不 到。|tīngshuō yǒu xióng hé lǎohǔ, búguò wǒmen kàn bu dào.|Nghe nói có gấu và hổ, nhưng chúng mình không thấy được đâu.",
     "A|我 想 在 树林 旁边 烤 鱼 吃， 行 吗？|wǒ xiǎng zài shùlín pángbiān kǎo yú chī, xíng ma?|Mình muốn nướng cá ăn cạnh rừng cây, được không?",
     "B|不行！ 这里 禁止 用 火。 去年 有 人 不 小心， 树林 着火 了。|bùxíng! zhèlǐ jìnzhǐ yòng huǒ. qùnián yǒu rén bù xiǎoxīn, shùlín zháohuǒ le.|Không được! Ở đây cấm dùng lửa. Năm ngoái có người bất cẩn, rừng cây bị cháy.",
     "A|太 可 怕 了！ 那 我们 吃 面包 吧。|tài kě pà le! nà wǒmen chī miànbāo ba.|Đáng sợ quá! Vậy chúng mình ăn bánh mì đi.",
     "B|好。 吃 完 要 把 垃圾 带 走， 大家 都 要 注意 环保。|hǎo. chī wán yào bǎ lājī dài zǒu, dàjiā dōu yào zhùyì huánbǎo.|Được. Ăn xong phải mang rác đi, ai cũng phải chú ý bảo vệ môi trường.",
     "A|对， 景色 这么 美， 不 能 弄 脏 了。|duì, jǐngsè zhème měi, bù néng nòng zāng le.|Đúng, cảnh đẹp thế này, không được làm bẩn."
    ],
    "qs": [
     {
      "id": "b70-k1-c1",
      "q": "这个 景区 什么 最 有名？|zhège jǐngqū shénme zuì yǒumíng?|Ở khu này cái gì nổi tiếng nhất?",
      "o": [
       "江 上 的 老 桥|jiāng shang de lǎo qiáo",
       "森林 里 的 老虎|sēnlín li de lǎohǔ",
       "烤 鱼|kǎo yú"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 1–2: 江上还有一座老桥…最有名的就是它.",
       "n": [
        "Hổ chỉ là nghe nói, không nhìn thấy.",
        "Nướng cá bị cấm."
       ],
       "g": "景区 = khu thắng cảnh. 座 là lượng từ cho cầu, núi, tòa nhà."
      }
     },
     {
      "id": "b70-k1-c2",
      "q": "为什么 不 能 烤 鱼？|wèishénme bù néng kǎo yú?|Vì sao không được nướng cá?",
      "o": [
       "这里 禁止 用 火|zhèlǐ jìnzhǐ yòng huǒ",
       "他们 没有 鱼|tāmen méiyǒu yú",
       "江 里 禁止 打 鱼|jiāng li jìnzhǐ dǎ yú"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6: 这里禁止用火。去年…树林着火了.",
       "n": [
        "Bài không nói vậy.",
        "Bài chỉ nói cấm dùng lửa."
       ],
       "g": "禁止 + động từ = cấm…. 着火 (zháohuǒ) = bị cháy."
      }
     },
     {
      "id": "b70-k1-c3",
      "q": "吃 完 以后 他们 要 做 什么？|chī wán yǐhòu tāmen yào zuò shénme?|Ăn xong họ phải làm gì?",
      "o": [
       "带 走 垃圾|dài zǒu lājī",
       "去 看 老虎|qù kàn lǎohǔ",
       "在 树林 里 睡觉|zài shùlín li shuìjiào"
      ],
      "e": 7,
      "x": {
       "y": "Dòng 8: 吃完要把垃圾带走.",
       "n": [
        "Dòng 4 nói không thấy được hổ.",
        "Bài không nói vậy."
       ],
       "g": "环保 = bảo vệ môi trường. 弄脏 = làm bẩn."
      }
     }
    ]
   },
   {
    "id": "b70-k2",
    "t": "Bảo vệ Trái Đất",
    "hz": "保护地球",
    "lines": [
     "|海洋、 森林、 植物、 动物， 都 是 大自然 送 给 我们 的 礼物。|hǎiyáng, sēnlín, zhíwù, dòngwù, dōu shì dàzìrán sòng gěi wǒmen de lǐwù.|Đại dương, rừng, cây cỏ, muông thú đều là quà thiên nhiên tặng chúng ta.",
     "|可是， 随着 城市 的 发展， 污染 越 来 越 严重。|kěshì, suízhe chéngshì de fāzhǎn, wūrǎn yuè lái yuè yánzhòng.|Thế nhưng, cùng với sự phát triển của thành phố, ô nhiễm ngày càng nghiêm trọng.",
     "|全球 的 气候 也 在 变化， 亚洲 很 多 地方 的 夏天 越 来 越 热。|quánqiú de qìhòu yě zài biànhuà, Yàzhōu hěn duō dìfang de xiàtiān yuè lái yuè rè.|Khí hậu toàn cầu cũng đang thay đổi, mùa hè ở nhiều nơi tại châu Á ngày càng nóng.",
     "|有的 地方 没有 树， 风 一 吹， 到处 都 是 土。|yǒude dìfang méiyǒu shù, fēng yì chuī, dàochù dōu shì tǔ.|Có nơi không có cây, gió thổi một cái là khắp nơi toàn đất bụi.",
     "|保护 自然， 要 从小 事 做 起。|bǎohù zìrán, yào cóngxiǎo shì zuò qǐ.|Bảo vệ thiên nhiên phải bắt đầu từ việc nhỏ.",
     "|每 年 春天， 我们 学校 的 师生 都 去 山 上 种 树， 我 已经 种 了 五 棵。|měi nián chūntiān, wǒmen xuéxiào de shīshēng dōu qù shān shang zhòng shù, wǒ yǐjīng zhòngle wǔ kē.|Mỗi mùa xuân, thầy trò trường tôi đều lên núi trồng cây, tôi đã trồng được năm cây.",
     "|现在， 那 座 山 上 到处 都 是 鲜花， 那样 的 美景 让 人 难忘。|xiànzài, nà zuò shān shang dàochù dōu shì xiānhuā, nàyàng de měijǐng ràng rén nánwàng.|Bây giờ trên ngọn núi đó khắp nơi là hoa tươi, cảnh đẹp như vậy khiến người ta khó quên.",
     "|只要 每 个 人 都 做 一点儿， 地球 就 会 更 美丽。|zhǐyào měi ge rén dōu zuò yìdiǎnr, dìqiú jiù huì gèng měilì.|Chỉ cần mỗi người làm một chút, Trái Đất sẽ đẹp hơn."
    ],
    "qs": [
     {
      "id": "b70-k2-c1",
      "q": "为什么 有的 地方 到处 都 是 土？|wèishénme yǒude dìfang dàochù dōu shì tǔ?|Vì sao có nơi khắp nơi toàn đất bụi?",
      "o": [
       "没有 树|méiyǒu shù",
       "垃圾 太 多|lājī tài duō",
       "雨 下 得 太 大|yǔ xià de tài dà"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4: 有的地方没有树，风一吹，到处都是土.",
       "n": [
        "Bài không nêu lý do này.",
        "Bài nói gió thổi, không nói mưa."
       ],
       "g": "随着…的发展 = cùng với sự phát triển của…. 污染 = ô nhiễm."
      }
     },
     {
      "id": "b70-k2-c2",
      "q": "每 年 春天， 师生 们 做 什么？|měi nián chūntiān, shīshēngmen zuò shénme?|Mỗi mùa xuân, thầy trò làm gì?",
      "o": [
       "去 山 上 种 树|qù shān shang zhòng shù",
       "去 海 边 游泳|qù hǎi biān yóuyǒng",
       "去 森林 里 看 动物|qù sēnlín li kàn dòngwù"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6: 师生都去山上种树.",
       "n": [
        "Bài không nói vậy.",
        "Bài không nói vậy."
       ],
       "g": "种 (zhòng) 树 = trồng cây. 棵 là lượng từ cho cây."
      }
     },
     {
      "id": "b70-k2-c3",
      "q": "这 段 话 主要 想 说 什么？|zhè duàn huà zhǔyào xiǎng shuō shénme?|Đoạn này chủ yếu muốn nói gì?",
      "o": [
       "大家 都 要 保护 自然|dàjiā dōu yào bǎohù zìrán",
       "夏天 要 去 旅游|xiàtiān yào qù lǚyóu",
       "城市 不 能 发展|chéngshì bù néng fāzhǎn"
      ],
      "e": 7,
      "x": {
       "y": "Dòng 5 và 8: 保护自然，要从小事做起…只要每个人都做一点儿，地球就会更美丽.",
       "n": [
        "Mùa hè chỉ nhắc khi nói khí hậu nóng lên.",
        "Bài nói ô nhiễm, không nói phải ngừng phát triển."
       ],
       "g": "只要…就… = chỉ cần… là…. 从…做起 = bắt đầu làm từ…."
      }
     }
    ]
   }
  ]
 },
 "71": {
  "texts": [
   {
    "id": "b71-k1",
    "t": "Sắp thi cuối kỳ",
    "hz": "期末考试",
    "lines": [
     "A|期末 考试 快 到 了， 你 准备 得 怎么样 了？|qīmò kǎoshì kuài dào le, nǐ zhǔnbèi de zěnmeyàng le?|Sắp thi cuối kỳ rồi, cậu chuẩn bị đến đâu rồi?",
     "B|阅读 还 行， 作文 不 好。 即使 每天 写， 分数 也 不 高。|yuèdú hái xíng, zuòwén bù hǎo. jíshǐ měitiān xiě, fēnshù yě bù gāo.|Đọc hiểu cũng tạm, viết văn thì kém. Dù ngày nào cũng viết, điểm vẫn không cao.",
     "A|写 作文 以前， 要 仔细 看 试题， 找到 重点。|xiě zuòwén yǐqián, yào zǐxì kàn shìtí, zhǎodào zhòngdiǎn.|Trước khi viết phải đọc kỹ đề, tìm ra trọng tâm.",
     "B|这个 我 知道， 就是 时间 太 短， 我 老 写 不 完。|zhège wǒ zhīdào, jiùshì shíjiān tài duǎn, wǒ lǎo xiě bu wán.|Cái này mình biết, chỉ là thời gian ngắn quá, mình hay viết không xong.",
     "A|我们 有 一 个 学习 小组， 每 周 日 一起 复习， 你 也 来 吧。|wǒmen yǒu yí ge xuéxí xiǎozǔ, měi zhōu rì yìqǐ fùxí, nǐ yě lái ba.|Bọn mình có một nhóm học tập, chủ nhật hằng tuần cùng ôn bài, cậu cũng đến đi.",
     "B|好 啊！ 你们 组 有 几 个 人？|hǎo a! nǐmen zǔ yǒu jǐ ge rén?|Được đấy! Nhóm cậu có mấy người?",
     "A|四 个。 大家 互相 帮助， 期中 考试 都 合格 了。|sì ge. dàjiā hùxiāng bāngzhù, qīzhōng kǎoshì dōu hégé le.|Bốn người. Mọi người giúp đỡ nhau, thi giữa kỳ đều đạt cả.",
     "B|真 好。 年底 还有 汉语 水平 考试， 你 报名 了 吗？|zhēn hǎo. niándǐ háiyǒu Hànyǔ shuǐpíng kǎoshì, nǐ bàomíng le ma?|Hay thật. Cuối năm còn có kỳ thi năng lực tiếng Hán, cậu đăng ký chưa?",
     "A|报名 了。 咱们 一起 努力 吧！|bàomíng le. zánmen yìqǐ nǔlì ba!|Đăng ký rồi. Chúng mình cùng cố gắng nhé!"
    ],
    "qs": [
     {
      "id": "b71-k1-c1",
      "q": "他 哪个 方面 不 好？|tā nǎge fāngmiàn bù hǎo?|Người này yếu mặt nào?",
      "o": [
       "作文|zuòwén",
       "阅读|yuèdú",
       "听力|tīnglì"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2: 阅读还行，作文不好.",
       "n": [
        "Dòng 2 nói đọc hiểu cũng tạm.",
        "Hội thoại không nhắc đến kỹ năng nghe."
       ],
       "g": "即使…，也… = dù… cũng…. 作文 = bài văn."
      }
     },
     {
      "id": "b71-k1-c2",
      "q": "他们 的 学习 小组 什么 时候 复习？|tāmen de xuéxí xiǎozǔ shénme shíhou fùxí?|Nhóm học tập ôn bài khi nào?",
      "o": [
       "每 周 日|měi zhōu rì",
       "每天 晚上|měitiān wǎnshang",
       "年底|niándǐ"
      ],
      "e": 4,
      "x": {
       "y": "Dòng 5: 每周日一起复习.",
       "n": [
        "Dòng 5 nói chủ nhật.",
        "Cuối năm là kỳ thi năng lực tiếng Hán."
       ],
       "g": "小组 = 组 = nhóm."
      }
     },
     {
      "id": "b71-k1-c3",
      "q": "期中 考试， 小组 的 人 考 得 怎么样？|qīzhōng kǎoshì, xiǎozǔ de rén kǎo de zěnmeyàng?|Thi giữa kỳ, người trong nhóm làm bài thế nào?",
      "o": [
       "都 合格 了|dōu hégé le",
       "都 没 参加|dōu méi cānjiā",
       "分数 都 不 高|fēnshù dōu bù gāo"
      ],
      "e": 6,
      "x": {
       "y": "Dòng 7: 期中考试都合格了.",
       "n": [
        "Dòng 7 nói đều đạt.",
        "Điểm không cao là bài văn của người kia (dòng 2)."
       ],
       "g": "期中 = giữa kỳ, 期末 = cuối kỳ. 合格 = đạt."
      }
     }
    ]
   },
   {
    "id": "b71-k2",
    "t": "Kỳ thi đại học",
    "hz": "高考",
    "lines": [
     "|对 中国 学生 来 说， 高考 是 非常 重要 的 考试， 每 年 六 月 考。|duì Zhōngguó xuésheng lái shuō, gāokǎo shì fēicháng zhòngyào de kǎoshì, měi nián liù yuè kǎo.|Đối với học sinh Trung Quốc, cao khảo là kỳ thi vô cùng quan trọng, thi vào tháng sáu hằng năm.",
     "|每 年 都 有 一 千 多 万 考生 参加。|měi nián dōu yǒu yì qiān duō wàn kǎoshēng cānjiā.|Mỗi năm có hơn mười triệu thí sinh tham gia.",
     "|高考 主要 是 笔试， 学校 和 学生 都 非常 重视。|gāokǎo zhǔyào shì bǐshì, xuéxiào hé xuésheng dōu fēicháng zhòngshì.|Cao khảo chủ yếu là thi viết, nhà trường và học sinh đều vô cùng coi trọng.",
     "|大明 参加 高考 那 年， 老师 每天 早上 七 点 点名。|Dàmíng cānjiā gāokǎo nà nián, lǎoshī měitiān zǎoshang qī diǎn diǎnmíng.|Năm Đại Minh thi cao khảo, bảy giờ sáng hằng ngày thầy điểm danh.",
     "|就是 下 大 雪， 也 没有 人 迟到。|jiùshì xià dà xuě, yě méiyǒu rén chídào.|Dù tuyết rơi dày cũng không ai đến muộn.",
     "|那些 试题， 他 做 了 一 遍 又 一 遍， 已经 非常 熟悉 了。|nàxiē shìtí, tā zuòle yí biàn yòu yí biàn, yǐjīng fēicháng shúxī le.|Những đề thi đó cậu ấy làm đi làm lại, đã vô cùng quen thuộc.",
     "|成绩 出来 以后， 学生 们 要 选择 报考 哪个 大学。|chéngjì chūlai yǐhòu, xuéshengmen yào xuǎnzé bàokǎo nǎge dàxué.|Có điểm rồi, học sinh phải chọn đăng ký vào trường đại học nào.",
     "|大明 说： 那 一 年 很 累， 但是 也 很 难忘。|Dàmíng shuō: nà yì nián hěn lèi, dànshì yě hěn nánwàng.|Đại Minh nói: năm đó rất mệt, nhưng cũng khó quên."
    ],
    "qs": [
     {
      "id": "b71-k2-c1",
      "q": "每 年 什么 时候 高考？|měi nián shénme shíhou gāokǎo?|Cao khảo diễn ra khi nào hằng năm?",
      "o": [
       "六 月|liù yuè",
       "九 月|jiǔ yuè",
       "年底|niándǐ"
      ],
      "e": 0,
      "x": {
       "y": "Dòng 1: 每年六月考.",
       "n": [
        "Bài nói tháng sáu.",
        "Bài không nói cuối năm."
       ],
       "g": "高考 = kỳ thi đại học của Trung Quốc. 考生 = thí sinh."
      }
     },
     {
      "id": "b71-k2-c2",
      "q": "大明 那 年， 学生 们 怎么样？|Dàmíng nà nián, xuéshengmen zěnmeyàng?|Năm đó, học sinh thế nào?",
      "o": [
       "下 大 雪 也 不 迟到|xià dà xuě yě bù chídào",
       "常常 不 来 上课|chángcháng bù lái shàngkè",
       "不 重视 考试|bú zhòngshì kǎoshì"
      ],
      "e": 4,
      "x": {
       "y": "Dòng 5: 就是下大雪，也没有人迟到.",
       "n": [
        "Dòng 5 nói không ai đến muộn.",
        "Dòng 3 nói học sinh vô cùng coi trọng."
       ],
       "g": "就是…，也… = dù… cũng… (khẩu ngữ hơn 即使)."
      }
     },
     {
      "id": "b71-k2-c3",
      "q": "学生 们 什么 时候 选择 大学？|xuéshengmen shénme shíhou xuǎnzé dàxué?|Học sinh chọn trường đại học khi nào?",
      "o": [
       "成绩 出来 以后|chéngjì chūlai yǐhòu",
       "参加 高考 以前|cānjiā gāokǎo yǐqián",
       "开学 以后|kāixué yǐhòu"
      ],
      "e": 6,
      "x": {
       "y": "Dòng 7: 成绩出来以后，学生们要选择报考哪个大学.",
       "n": [
        "Dòng 7 nói sau khi có điểm.",
        "Bài không nói vậy."
       ],
       "g": "报考 = đăng ký thi vào, 报名 = đăng ký (nói chung)."
      }
     }
    ]
   }
  ]
 },
 "72": {
  "texts": [
   {
    "id": "b72-k1",
    "t": "Muốn đổi chuyên ngành",
    "hz": "换专业",
    "lines": [
     "A|王 教授， 我 考虑 了 很 久， 想 换 一 个 专业， 您 有 什么 意见？|Wáng jiàoshòu, wǒ kǎolǜle hěn jiǔ, xiǎng huàn yí ge zhuānyè, nín yǒu shénme yìjiàn?|Thưa giáo sư Vương, em cân nhắc rất lâu rồi, muốn đổi chuyên ngành, thầy có ý kiến gì ạ?",
     "B|你 能 说明 一下儿 原因 吗？|nǐ néng shuōmíng yíxiàr yuányīn ma?|Em nói rõ nguyên nhân được không?",
     "A|现在 的 专业 不 是 不 好， 而 是 我 不 感兴趣。|xiànzài de zhuānyè bú shì bù hǎo, ér shì wǒ bù gǎnxìngqù.|Chuyên ngành hiện tại không phải không tốt, mà là em không hứng thú.",
     "B|我 理解 你 的 想法。 你 爸爸 妈妈 是 什么 看法？|wǒ lǐjiě nǐ de xiǎngfǎ. nǐ bàba māma shì shénme kànfǎ?|Thầy hiểu suy nghĩ của em. Bố mẹ em có quan điểm thế nào?",
     "A|我 估计 他们 会 反对。|wǒ gūjì tāmen huì fǎnduì.|Em đoán bố mẹ sẽ phản đối.",
     "B|那 你 要 先 给 他们 解释 清楚。 我 的 建议 是， 别 马上 决定。|nà nǐ yào xiān gěi tāmen jiěshì qīngchu. wǒ de jiànyì shì, bié mǎshàng juédìng.|Vậy em phải giải thích rõ cho bố mẹ trước. Lời khuyên của thầy là đừng quyết định ngay.",
     "A|您 的 意思 是 说， 我 不 能 换？|nín de yìsi shì shuō, wǒ bù néng huàn?|Ý thầy là em không đổi được ạ?",
     "B|不 是 不 能 换， 而 是 要 先 了解 新 专业。 关键 是， 你 肯定 自己 真的 喜欢 吗？|bú shì bù néng huàn, ér shì yào xiān liǎojiě xīn zhuānyè. guānjiàn shì, nǐ kěndìng zìjǐ zhēnde xǐhuan ma?|Không phải không đổi được, mà là phải tìm hiểu ngành mới trước. Mấu chốt là em có chắc mình thật sự thích không?",
     "A|我 明白 了， 我 再 考虑 一下儿。|wǒ míngbai le, wǒ zài kǎolǜ yíxiàr.|Em hiểu rồi ạ, em sẽ cân nhắc thêm."
    ],
    "qs": [
     {
      "id": "b72-k1-c1",
      "q": "学生 为什么 想 换 专业？|xuésheng wèishénme xiǎng huàn zhuānyè?|Vì sao sinh viên muốn đổi chuyên ngành?",
      "o": [
       "对 现在 的 专业 不 感兴趣|duì xiànzài de zhuānyè bù gǎnxìngqù",
       "现在 的 专业 太 难|xiànzài de zhuānyè tài nán",
       "爸爸 妈妈 让 他 换|bàba māma ràng tā huàn"
      ],
      "e": 2,
      "x": {
       "y": "Dòng 3: 不是不好，而是我不感兴趣.",
       "n": [
        "Bài không nói khó.",
        "Dòng 5 nói bố mẹ sẽ phản đối."
       ],
       "g": "不是…，而是… = không phải… mà là…."
      }
     },
     {
      "id": "b72-k1-c2",
      "q": "他 觉得 爸爸 妈妈 会 怎么样？|tā juéde bàba māma huì zěnmeyàng?|Người này nghĩ bố mẹ sẽ thế nào?",
      "o": [
       "会 反对|huì fǎnduì",
       "会 支持|huì zhīchí",
       "没有 意见|méiyǒu yìjiàn"
      ],
      "e": 4,
      "x": {
       "y": "Dòng 5: 我估计他们会反对.",
       "n": [
        "Dòng 5 nói ngược lại.",
        "Bài không nói vậy."
       ],
       "g": "估计 = đoán, ước chừng. 反对 = phản đối, trái nghĩa 支持."
      }
     },
     {
      "id": "b72-k1-c3",
      "q": "王 教授 的 建议 是 什么？|Wáng jiàoshòu de jiànyì shì shénme?|Lời khuyên của giáo sư Vương là gì?",
      "o": [
       "别 马上 决定|bié mǎshàng juédìng",
       "马上 换 专业|mǎshàng huàn zhuānyè",
       "不 能 换 专业|bù néng huàn zhuānyè"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6: 我的建议是，别马上决定.",
       "n": [
        "Dòng 6: 别马上决定.",
        "Dòng 8: 不是不能换."
       ],
       "g": "建议 = đề nghị, lời khuyên. 意见 = ý kiến. 关键 = mấu chốt."
      }
     }
    ]
   },
   {
    "id": "b72-k2",
    "t": "Hai cốc nước",
    "hz": "两杯水",
    "lines": [
     "|昨天 上课， 老师 给 我们 看 了 两 杯 水。|zuótiān shàngkè, lǎoshī gěi wǒmen kànle liǎng bēi shuǐ.|Hôm qua lên lớp, cô giáo cho chúng tôi xem hai cốc nước.",
     "|她 说： 这 两 杯 水 好像 相同， 其实 有 一点儿 区别， 请 大家 猜 一 猜。|tā shuō: zhè liǎng bēi shuǐ hǎoxiàng xiāngtóng, qíshí yǒu yìdiǎnr qūbié, qǐng dàjiā cāi yi cāi.|Cô nói: hai cốc nước này có vẻ giống nhau, thật ra có chút khác biệt, mời cả lớp đoán thử.",
     "|有 人 猜 第 一 杯 温度 高， 也 有 人 的 看法 相反。|yǒu rén cāi dì yī bēi wēndù gāo, yě yǒu rén de kànfǎ xiāngfǎn.|Có người đoán cốc thứ nhất nhiệt độ cao, cũng có người có ý ngược lại.",
     "|老师 说： 判断 一 件 事， 不 能 只是 猜， 要 用 方法 证明。|lǎoshī shuō: pànduàn yí jiàn shì, bù néng zhǐshì cāi, yào yòng fāngfǎ zhèngmíng.|Cô nói: phán đoán một việc không thể chỉ đoán, phải dùng phương pháp để chứng minh.",
     "|于是， 我们 开始 研究， 并 把 过程 写 了 下来。|yúshì, wǒmen kāishǐ yánjiū, bìng bǎ guòchéng xiěle xiàlái.|Thế là chúng tôi bắt đầu nghiên cứu và ghi lại quá trình.",
     "|我们 用 了 同样 的 方法 检查 两 杯 水， 结果 发现， 一 杯 里 有 一点儿 盐。|wǒmen yòngle tóngyàng de fāngfǎ jiǎnchá liǎng bēi shuǐ, jiéguǒ fāxiàn, yì bēi li yǒu yìdiǎnr yán.|Chúng tôi dùng cùng một cách kiểm tra hai cốc nước, kết quả phát hiện một cốc có chút muối.",
     "|老师 说： 今天 的 目的 不 是 找到 答案， 而 是 学 会 方法。|lǎoshī shuō: jīntiān de mùdì bú shì zhǎodào dá'àn, ér shì xué huì fāngfǎ.|Cô nói: mục đích hôm nay không phải là tìm ra đáp án, mà là học được phương pháp.",
     "|因此， 我 觉得 学习 的 过程 比 结果 更 重要。|yīncǐ, wǒ juéde xuéxí de guòchéng bǐ jiéguǒ gèng zhòngyào.|Vì vậy, tôi thấy quá trình học quan trọng hơn kết quả."
    ],
    "qs": [
     {
      "id": "b72-k2-c1",
      "q": "两 杯 水 有 什么 区别？|liǎng bēi shuǐ yǒu shénme qūbié?|Hai cốc nước khác nhau ở đâu?",
      "o": [
       "一 杯 里 有 盐|yì bēi li yǒu yán",
       "一 杯 温度 高|yì bēi wēndù gāo",
       "一 杯 里 有 糖|yì bēi li yǒu táng"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6: 结果发现，一杯里有一点儿盐.",
       "n": [
        "Đó chỉ là lời đoán (dòng 3).",
        "Dòng 6 nói là muối."
       ],
       "g": "区别 = khác biệt. 相同 = giống nhau, 相反 = ngược lại."
      }
     },
     {
      "id": "b72-k2-c2",
      "q": "老师 认为 应该 怎么 判断？|lǎoshī rènwéi yīnggāi zěnme pànduàn?|Cô giáo cho rằng nên phán đoán thế nào?",
      "o": [
       "用 方法 证明|yòng fāngfǎ zhèngmíng",
       "先 猜 一 猜|xiān cāi yi cāi",
       "听 别人 的 看法|tīng biéren de kànfǎ"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4: 不能只是猜，要用方法证明.",
       "n": [
        "Đoán thôi chưa đủ (dòng 4).",
        "Bài không nói vậy."
       ],
       "g": "判断 = phán đoán. 证明 = chứng minh."
      }
     },
     {
      "id": "b72-k2-c3",
      "q": "今天 的 目的 是 什么？|jīntiān de mùdì shì shénme?|Mục đích hôm nay là gì?",
      "o": [
       "学 会 方法|xué huì fāngfǎ",
       "找到 答案|zhǎodào dá'àn",
       "学 做 菜|xué zuò cài"
      ],
      "e": 6,
      "x": {
       "y": "Dòng 7: 今天的目的不是找到答案，而是学会方法.",
       "n": [
        "Dòng 7: 不是找到答案.",
        "Muối chỉ có trong thí nghiệm."
       ],
       "g": "目的 = mục đích. 因此 = vì vậy. 过程 = quá trình, 结果 = kết quả."
      }
     }
    ]
   }
  ]
 },
 "73": {
  "texts": [
   {
    "id": "b73-k1",
    "t": "Về quê",
    "hz": "回老家",
    "lines": [
     "A|放假 的 时候， 你 回 老家 了 吗？|fàngjià de shíhou, nǐ huí lǎojiā le ma?|Kỳ nghỉ cậu có về quê không?",
     "B|回 了。 我 父母 和 亲戚 都 住 在 那儿。|huí le. wǒ fùmǔ hé qīnqi dōu zhù zài nàr.|Có về. Bố mẹ và họ hàng mình đều ở đó.",
     "A|你 老家 在 农村 吧？|nǐ lǎojiā zài nóngcūn ba?|Quê cậu ở nông thôn nhỉ?",
     "B|对， 一 个 很 小 的 村， 只有 五 十 多 家人。|duì, yí ge hěn xiǎo de cūn, zhǐyǒu wǔshí duō jiārén.|Ừ, một cái làng rất nhỏ, chỉ có hơn năm mươi nhà.",
     "A|你 有 兄弟 姐妹 吗？|nǐ yǒu xiōngdì jiěmèi ma?|Cậu có anh chị em không?",
     "B|有 一 个 哥哥。 他 有 一 个 儿子、 一 个 女儿。|yǒu yí ge gēge. tā yǒu yí ge érzi, yí ge nǚ'ér.|Có một anh trai. Anh ấy có một con trai, một con gái.",
     "A|那 你 父亲 有 孙子， 也 有 孙女 了， 一定 很 高兴。|nà nǐ fùqīn yǒu sūnzi, yě yǒu sūnnǚ le, yídìng hěn gāoxìng.|Vậy bố cậu có cả cháu trai lẫn cháu gái rồi, chắc vui lắm.",
     "B|是 啊， 他 每天 跟 两 个 孩子 玩儿， 日子 过 得 很 幸福。|shì a, tā měitiān gēn liǎng ge háizi wánr, rìzi guò de hěn xìngfú.|Ừ, ngày nào ông cũng chơi với hai đứa nhỏ, cuộc sống rất hạnh phúc.",
     "A|无论 工作 多 忙， 我们 都 要 常 回家 看 看。|wúlùn gōngzuò duō máng, wǒmen dōu yào cháng huíjiā kàn kan.|Dù công việc bận thế nào, chúng mình cũng phải thường về nhà.",
     "B|你 说 得 对。 我 以前 不 怎么 给 家里 打电话， 现在 每 周 都 打。|nǐ shuō de duì. wǒ yǐqián bù zěnme gěi jiālǐ dǎdiànhuà, xiànzài měi zhōu dōu dǎ.|Cậu nói đúng. Trước đây mình không hay gọi điện về nhà, bây giờ tuần nào cũng gọi."
    ],
    "qs": [
     {
      "id": "b73-k1-c1",
      "q": "他 的 老家 怎么样？|tā de lǎojiā zěnmeyàng?|Quê của người này thế nào?",
      "o": [
       "是 一 个 很 小 的 村|shì yí ge hěn xiǎo de cūn",
       "是 一 个 大 城市|shì yí ge dà chéngshì",
       "只有 五 家人|zhǐyǒu wǔ jiārén"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4: 一个很小的村，只有五十多家人.",
       "n": [
        "Dòng 3–4 nói là nông thôn.",
        "Dòng 4 nói hơn năm mươi nhà."
       ],
       "g": "老家 = quê nhà. 农村 = nông thôn, 村 = làng."
      }
     },
     {
      "id": "b73-k1-c2",
      "q": "他 父亲 每天 做 什么？|tā fùqīn měitiān zuò shénme?|Bố của người này hằng ngày làm gì?",
      "o": [
       "跟 孩子 玩儿|gēn háizi wánr",
       "去 城市 工作|qù chéngshì gōngzuò",
       "给 他 打电话|gěi tā dǎdiànhuà"
      ],
      "e": 7,
      "x": {
       "y": "Dòng 8: 他每天跟两个孩子玩儿.",
       "n": [
        "Bài không nói vậy.",
        "Gọi điện là việc của người con (dòng 10)."
       ],
       "g": "孙子 = cháu trai (con của con trai), 孙女 = cháu gái."
      }
     },
     {
      "id": "b73-k1-c3",
      "q": "以前 他 怎么样？|yǐqián tā zěnmeyàng?|Trước đây người này thế nào?",
      "o": [
       "很 少 给 家里 打电话|hěn shǎo gěi jiālǐ dǎdiànhuà",
       "每 周 都 打电话|měi zhōu dōu dǎdiànhuà",
       "从来 不 回家|cónglái bù huíjiā"
      ],
      "e": 9,
      "x": {
       "y": "Dòng 10: 我以前不怎么给家里打电话.",
       "n": [
        "Đó là bây giờ.",
        "Bài không nói vậy."
       ],
       "g": "不怎么 + động từ = không… mấy. 无论…都… = dù… cũng…."
      }
     }
    ]
   },
   {
    "id": "b73-k2",
    "t": "Mẹ tôi",
    "hz": "我的母亲",
    "lines": [
     "|我 的 童年 是 在 农村 过 的， 我 爱 我 的 家乡。|wǒ de tóngnián shì zài nóngcūnguo de, wǒ ài wǒ de jiāxiāng.|Tuổi thơ của tôi trôi qua ở nông thôn, tôi yêu quê mình.",
     "|母亲 没 上 过 大学， 但是 她 很 重视 教育。|mǔqīn méi shàngguo dàxué, dànshì tā hěn zhòngshì jiàoyù.|Mẹ chưa từng học đại học, nhưng rất coi trọng việc học.",
     "|学校 请 家长 开会， 不论 刮 风 还是 下雨， 她 都 会 来。|xuéxiào qǐng jiāzhǎng kāihuì, búlùn guā fēng háishi xiàyǔ, tā dōu huì lái.|Trường mời phụ huynh họp, bất kể gió hay mưa mẹ đều đến.",
     "|父亲 不 怎么 说话， 我们 父子 俩 常常 一起 去 河 边 坐 着， 什么 也 不 说。|fùqīn bù zěnme shuōhuà, wǒmen fùzǐ liǎ chángcháng yìqǐ qù hé biān zuòzhe, shénme yě bù shuō.|Bố ít nói, hai bố con tôi hay ra bờ sông ngồi, chẳng nói gì.",
     "|妹妹 跟 他们 不 一样： 父女 俩 爱 开玩笑， 母女 俩 什么 都 谈。|mèimei gēn tāmen bù yíyàng: fùnǚ liǎ ài kāiwánxiào, mǔnǚ liǎ shénme dōu tán.|Em gái thì khác: hai bố con hay đùa nhau, hai mẹ con chuyện gì cũng nói.",
     "|我 去 上 大学 那 天， 母亲 送 我 到 车站， 母子 俩 都 哭 了。|wǒ qù shàng dàxué nà tiān, mǔqīn sòng wǒ dào chēzhàn, mǔzǐ liǎ dōu kū le.|Hôm tôi đi học đại học, mẹ tiễn tôi ra bến xe, hai mẹ con đều khóc.",
     "|她 说： 人生 很 长， 别 怕 走 错 路。|tā shuō: rénshēng hěn cháng, bié pà zǒu cuò lù.|Mẹ nói: đời người còn dài, đừng sợ đi nhầm đường.",
     "|母亲 的 一生 都 给 了 这个 家庭， 我 非常 感谢 她。|mǔqīn de yìshēng dōu gěile zhège jiātíng, wǒ fēicháng gǎnxiè tā.|Cả đời mẹ dành cho gia đình này, tôi vô cùng biết ơn mẹ."
    ],
    "qs": [
     {
      "id": "b73-k2-c1",
      "q": "学校 请 家长 开会 的 时候， 母亲 怎么样？|xuéxiào qǐng jiāzhǎng kāihuì de shíhou, mǔqīn zěnmeyàng?|Khi trường họp phụ huynh, mẹ thế nào?",
      "o": [
       "什么 天气 都 会 来|shénme tiānqì dōu huì lái",
       "下雨 就 不 来|xiàyǔ jiù bù lái",
       "让 父亲 去|ràng fùqīn qù"
      ],
      "e": 2,
      "x": {
       "y": "Dòng 3: 不论刮风还是下雨，她都会来.",
       "n": [
        "Dòng 3 nói mưa gió mẹ vẫn đến.",
        "Bài không nói vậy."
       ],
       "g": "不论 = 无论 = bất kể. 家长 = phụ huynh."
      }
     },
     {
      "id": "b73-k2-c2",
      "q": "他 和 父亲 在 一起 的 时候 做 什么？|tā hé fùqīn zài yìqǐ de shíhou zuò shénme?|Khi ở cùng bố, người này làm gì?",
      "o": [
       "在 河 边 坐 着|zài hé biān zuòzhe",
       "开玩笑|kāiwánxiào",
       "谈 学习|tán xuéxí"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4: 常常一起去河边坐着，什么也不说.",
       "n": [
        "Bố hay đùa với em gái (dòng 5).",
        "Dòng 4 nói chẳng nói gì."
       ],
       "g": "父子 = bố và con trai, 父女 = bố và con gái, 母子, 母女 tương tự."
      }
     },
     {
      "id": "b73-k2-c3",
      "q": "母亲 的 话 是 什么 意思？|mǔqīn de huà shì shénme yìsi?|Lời của mẹ có nghĩa là gì?",
      "o": [
       "错 了 也 没关系|cuòle yě méiguānxi",
       "不要 去 太 远 的 地方|búyào qù tài yuǎn de dìfang",
       "要 记住 回家 的 路|yào jìzhù huíjiā de lù"
      ],
      "e": 6,
      "x": {
       "y": "Dòng 7: 人生很长，别怕走错路.",
       "n": [
        "Mẹ tiễn con đi học xa, không ngăn.",
        "走错路 ở đây nói về lựa chọn trong đời."
       ],
       "g": "人生 = cuộc đời (nói chung), 一生 = cả đời một người."
      }
     }
    ]
   }
  ]
 },
 "74": {
  "texts": [
   {
    "id": "b74-k1",
    "t": "Đừng từ bỏ",
    "hz": "不要放弃",
    "lines": [
     "A|听说 你 想 放弃 医院 的 工作， 为什么？|tīngshuō nǐ xiǎng fàngqì yīyuàn de gōngzuò, wèishénme?|Nghe nói cậu muốn bỏ việc ở bệnh viện, vì sao?",
     "B|我 父亲 病 了， 家里 需要 钱， 我 不得不 找 一 个 工资 高 的 工作。|wǒ fùqīn bìng le, jiālǐ xūyào qián, wǒ bùdébù zhǎo yí ge gōngzī gāo de gōngzuò.|Bố mình ốm, nhà cần tiền, mình buộc phải tìm việc lương cao.",
     "A|可是 你 从小 的 理想 就是 做 医生 啊。|kěshì nǐ cóngxiǎo de lǐxiǎng jiùshì zuò yīshēng a.|Nhưng ước mơ từ nhỏ của cậu là làm bác sĩ mà.",
     "B|是 啊， 做梦 都 想。 但是 情况 变 了， 我 只能 接受。|shì a, zuòmèng dōu xiǎng. dànshì qíngkuàng biàn le, wǒ zhǐnéng jiēshòu.|Ừ, nằm mơ cũng muốn. Nhưng tình hình thay đổi rồi, mình chỉ có thể chấp nhận.",
     "A|这样 的 情况 是 暂时 的， 别 失去 信心。 你 跟 院长 谈 过 吗？|zhèyàng de qíngkuàng shì zànshí de, bié shīqù xìnxīn. nǐ gēn yuànzhǎng tánguo ma?|Tình hình này chỉ là tạm thời, đừng mất niềm tin. Cậu nói chuyện với viện trưởng chưa?",
     "B|还 没有， 我 怕 他 不 允许 我 请假。|hái méiyǒu, wǒ pà tā bù yǔnxǔ wǒ qǐngjià.|Chưa, mình sợ ông ấy không cho mình nghỉ phép.",
     "A|不 谈 怎么 知道？ 梦想 不 能 随便 改。|bù tán zěnme zhīdào? mèngxiǎng bù néng suíbiàn gǎi.|Không nói thì sao biết được? Ước mơ không thể thay đổi tùy tiện.",
     "B|你 说 得 对， 明天 我 就 去 找 他。|nǐ shuō de duì, míngtiān wǒ jiù qù zhǎo tā.|Cậu nói đúng, mai mình sẽ đi tìm ông ấy.",
     "A|放心 吧， 一切 都 会 好 的！|fàngxīn ba, yíqiè dōu huì hǎo de!|Yên tâm, mọi chuyện rồi sẽ ổn thôi!"
    ],
    "qs": [
     {
      "id": "b74-k1-c1",
      "q": "他 为什么 要 换 工作？|tā wèishénme yào huàn gōngzuò?|Vì sao người này phải đổi việc?",
      "o": [
       "家里 需要 钱|jiālǐ xūyào qián",
       "不 喜欢 做 医生|bù xǐhuan zuò yīshēng",
       "院长 不要 他|yuànzhǎng búyào tā"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2: 家里需要钱，我不得不找一个工资高的工作.",
       "n": [
        "Dòng 4 nói nằm mơ cũng muốn làm bác sĩ.",
        "Hai người chưa nói chuyện với nhau."
       ],
       "g": "不得不 + động từ = buộc phải."
      }
     },
     {
      "id": "b74-k1-c2",
      "q": "朋友 让 他 做 什么？|péngyou ràng tā zuò shénme?|Người bạn khuyên làm gì?",
      "o": [
       "跟 院长 谈 一 谈|gēn yuànzhǎng tán yi tán",
       "马上 找 新 工作|mǎshàng zhǎo xīn gōngzuò",
       "回家 休息|huíjiā xiūxi"
      ],
      "e": 4,
      "x": {
       "y": "Dòng 5 và 7: 你跟院长谈过吗？…不谈怎么知道？",
       "n": [
        "Bạn khuyên đừng bỏ ước mơ.",
        "Bài không nói vậy."
       ],
       "g": "暂时 = tạm thời. 失去信心 = mất niềm tin."
      }
     },
     {
      "id": "b74-k1-c3",
      "q": "他 怕 什么？|tā pà shénme?|Người này sợ điều gì?",
      "o": [
       "院长 不 让 他 请假|yuànzhǎng bú ràng tā qǐngjià",
       "父亲 不 同意|fùqīn bù tóngyì",
       "工资 会 变 低|gōngzī huì biàn dī"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6: 我怕他不允许我请假.",
       "n": [
        "Bài không nói vậy.",
        "Bài không nói vậy."
       ],
       "g": "允许 = cho phép. 接受 = chấp nhận."
      }
     }
    ]
   },
   {
    "id": "b74-k2",
    "t": "Cô giáo Lâm",
    "hz": "山里的林老师",
    "lines": [
     "|大学 毕业 以后， 林 老师 去 了 一 个 很 远 的 山 村。|dàxué bìyè yǐhòu, Lín lǎoshī qùle yí ge hěn yuǎn de shān cūn.|Tốt nghiệp đại học, cô Lâm đến một ngôi làng trên núi rất xa.",
     "|为了 孩子 们 而 放弃 城市 的 生活， 很 多 人 都 不 理解。|wèile háizimen ér fàngqì chéngshì de shēnghuó, hěn duō rén dōu bù lǐjiě.|Vì bọn trẻ mà từ bỏ cuộc sống thành phố, nhiều người không hiểu nổi.",
     "|刚 到 的 时候， 教室 里 无 水 无 电， 她 很 不 适应。|gāng dào de shíhou, jiàoshì li wú shuǐ wú diàn, tā hěn bú shìyìng.|Lúc mới đến, lớp học không điện không nước, cô rất không quen.",
     "|可是， 孩子 们 的 眼睛 里 有 梦， 他们 都 想 去 外面 看 看。|kěshì, háizimen de yǎnjing li yǒu mèng, tāmen dōu xiǎng qù wàimiàn kàn kan.|Thế nhưng trong mắt bọn trẻ có ước mơ, đứa nào cũng muốn ra ngoài xem thế giới.",
     "|她 尊重 每 一 个 孩子， 不断 改变 教学 方法， 放学 以后 还 管 他们 吃饭。|tā zūnzhòng měi yí ge háizi, búduàn gǎibiàn jiàoxué fāngfǎ, fàngxué yǐhòu hái guǎn tāmen chīfàn.|Cô tôn trọng từng đứa trẻ, không ngừng thay đổi cách dạy, tan học còn lo cơm cho chúng.",
     "|十 年 过去 了， 她 教 过 的 学生 没有 一 个 不 感谢 她。|shí nián guòqù le, tā jiāoguo de xuésheng méiyǒu yí ge bù gǎnxiè tā.|Mười năm trôi qua, học trò cô dạy không ai là không biết ơn cô.",
     "|有 人 问 她 今后 的 打算， 她 说： 我 永远 不 会 离开 这里。|yǒu rén wèn tā jīnhòu de dǎsuàn, tā shuō: wǒ yǒngyuǎn bú huì líkāi zhèlǐ.|Có người hỏi dự định sau này, cô nói: tôi sẽ mãi mãi không rời nơi đây.",
     "|林 老师 很 有 爱心， 她 让 孩子 们 有 了 美好 的 将来。|Lín lǎoshī hěn yǒu àixīn, tā ràng háizimen yǒule měihǎo de jiānglái.|Cô Lâm rất giàu lòng nhân ái, cô cho bọn trẻ một tương lai tươi đẹp."
    ],
    "qs": [
     {
      "id": "b74-k2-c1",
      "q": "林 老师 为什么 去 山 村？|Lín lǎoshī wèishénme qù shān cūn?|Vì sao cô Lâm đến ngôi làng trên núi?",
      "o": [
       "为了 那里 的 孩子|wèile nàlǐ de háizi",
       "找 不 到 别的 工作|zhǎo bu dào biéde gōngzuò",
       "那里 的 条件 好|nàlǐ de tiáojiàn hǎo"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2: 为了孩子们而放弃城市的生活.",
       "n": [
        "Bài không nói vậy.",
        "Dòng 3 nói không điện không nước."
       ],
       "g": "为了…而… = vì… mà…."
      }
     },
     {
      "id": "b74-k2-c2",
      "q": "刚 到 的 时候， 那里 怎么样？|gāng dào de shíhou, nàlǐ zěnmeyàng?|Lúc mới đến, nơi đó thế nào?",
      "o": [
       "没有 水， 也 没有 电|méiyǒu shuǐ, yě méiyǒu diàn",
       "没有 学生|méiyǒu xuésheng",
       "跟 城市 一样 方便|gēn chéngshì yíyàng fāngbiàn"
      ],
      "e": 2,
      "x": {
       "y": "Dòng 3: 教室里无水无电.",
       "n": [
        "Bài nói nhiều về bọn trẻ.",
        "Dòng 3 cho thấy điều kiện rất khó khăn."
       ],
       "g": "无 = không có (văn viết). 适应 = thích nghi."
      }
     },
     {
      "id": "b74-k2-c3",
      "q": "学生 们 怎么 看 林 老师？|xuéshengmen zěnme kàn Lín lǎoshī?|Học trò nghĩ về cô Lâm thế nào?",
      "o": [
       "都 很 感谢 她|dōu hěn gǎnxiè tā",
       "有的 不 喜欢 她|yǒude bù xǐhuan tā",
       "觉得 她 太 严格|juéde tā tài yángé"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6: 没有一个不感谢她 = ai cũng biết ơn cô.",
       "n": [
        "Dòng 6 nói không ai là không biết ơn.",
        "Bài không nói vậy."
       ],
       "g": "没有…不… = không… nào không…, phủ định hai lần thành khẳng định."
      }
     }
    ]
   }
  ]
 },
 "75": {
  "texts": [
   {
    "id": "b75-k1",
    "t": "Cuộc thi hát",
    "hz": "唱歌大赛",
    "lines": [
     "A|学校 下 个 月 要 举办 唱歌 大赛， 你 参赛 吗？|xuéxiào xià ge yuè yào jǔbàn chànggē dàsài, nǐ cānsài ma?|Tháng sau trường tổ chức cuộc thi hát, cậu dự thi không?",
     "B|我 唱 得 不 好， 怎么 都 得 不 了 奖。|wǒ chàng de bù hǎo, zěnme dōu dé buliǎo jiǎng.|Mình hát không hay, thế nào cũng không đoạt giải được.",
     "A|你 可以 加入 我们 的 音乐 小组， 会员 每 周 练习 两 次。|nǐ kěyǐ jiārù wǒmen de yīnyuè xiǎozǔ, huìyuán měi zhōu liànxí liǎng cì.|Cậu có thể tham gia nhóm nhạc của bọn mình, thành viên tập hai buổi một tuần.",
     "B|好， 比赛 什么 时候 举行？|hǎo, bǐsài shénme shíhou jǔxíng?|Được, khi nào cuộc thi diễn ra?",
     "A|十 二 月 二 十 号 左右， 还有 一 个 多 月。|shí'èr yuè èrshí hào zuǒyòu, háiyǒu yí ge duō yuè.|Khoảng ngày hai mươi tháng mười hai, còn hơn một tháng.",
     "B|那 我 参加！ 每天 练习， 一定 会 一 天 比 一 天 好。|nà wǒ cānjiā! měitiān liànxí, yídìng huì yì tiān bǐ yì tiān hǎo.|Thế mình tham gia! Ngày nào cũng tập, nhất định sẽ mỗi ngày một tốt hơn.",
     "A|太 好 了！ 下 周 我们 要 选 一 个 人 当 小组 的 负责人， 你 也 来 吧。|tài hǎo le! xià zhōu wǒmen yào xuǎn yí ge rén dāng xiǎozǔ de fùzérén, nǐ yě lái ba.|Tuyệt quá! Tuần sau bọn mình bầu một người làm nhóm trưởng, cậu cũng đến nhé.",
     "B|比赛 的 时候 观众 多 吗？|bǐsài de shíhou guānzhòng duō ma?|Lúc thi khán giả có đông không?",
     "A|去年 大约 有 五 百 人 观看， 特别 热闹！|qùnián dàyuē yǒu wǔ bǎi rén guānkàn, tèbié rènao!|Năm ngoái có khoảng năm trăm người xem, cực kỳ náo nhiệt!"
    ],
    "qs": [
     {
      "id": "b75-k1-c1",
      "q": "他 开始 为什么 不 想 参加？|tā kāishǐ wèishénme bù xiǎng cānjiā?|Lúc đầu vì sao người này không muốn tham gia?",
      "o": [
       "觉得 自己 唱 得 不 好|juéde zìjǐ chàng de bù hǎo",
       "没有 时间|méiyǒu shíjiān",
       "不 喜欢 音乐|bù xǐhuan yīnyuè"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2: 我唱得不好，怎么都得不了奖.",
       "n": [
        "Bài không nói bận.",
        "Người này nhận lời vào nhóm nhạc."
       ],
       "g": "怎么都 + không… = thế nào cũng không…. 参赛 = dự thi."
      }
     },
     {
      "id": "b75-k1-c2",
      "q": "会员 多 久 练习 一 次？|huìyuán duō jiǔ liànxí yí cì?|Thành viên bao lâu tập một lần?",
      "o": [
       "一 周 两 次|yì zhōu liǎng cì",
       "一 个 月 两 次|yí ge yuè liǎng cì",
       "每天 一 次|měitiān yí cì"
      ],
      "e": 2,
      "x": {
       "y": "Dòng 3: 会员每周练习两次.",
       "n": [
        "Dòng 3 nói hằng tuần.",
        "Tập hằng ngày là việc người này tự làm (dòng 6)."
       ],
       "g": "加入 = gia nhập. 会员 = thành viên."
      }
     },
     {
      "id": "b75-k1-c3",
      "q": "去年 有 多少 人 观看 比赛？|qùnián yǒu duōshao rén guānkàn bǐsài?|Năm ngoái có bao nhiêu người xem?",
      "o": [
       "五 百 人 左右|wǔ bǎi rén zuǒyòu",
       "两 百 人 左右|liǎng bǎi rén zuǒyòu",
       "二 十 人 左右|èrshí rén zuǒyòu"
      ],
      "e": 8,
      "x": {
       "y": "Dòng 9: 去年大约有五百人观看.",
       "n": [
        "Dòng 9 nói năm trăm.",
        "Hai mươi là ngày thi (dòng 5)."
       ],
       "g": "大约 + số = số + 左右 = khoảng…."
      }
     }
    ]
   },
   {
    "id": "b75-k2",
    "t": "Trang nhật ký",
    "hz": "我的日记",
    "lines": [
     "|十 二 月 二 十 日， 晴。|shí'èr yuè èrshí rì, qíng.|Ngày 20 tháng 12, trời nắng.",
     "|今天 学校 举行 了 唱歌 大赛， 作为 参赛 的 人， 我 特别 紧张。|jīntiān xuéxiào jǔxíngle chànggē dàsài, zuòwéi cānsài de rén, wǒ tèbié jǐnzhāng.|Hôm nay trường tổ chức cuộc thi hát, là người dự thi, tôi vô cùng căng thẳng.",
     "|比赛 前后 用 了 三 个 小时， 节目 都 很 精彩。|bǐsài qiánhòu yòngle sān ge xiǎoshí, jiémù dōu hěn jīngcǎi.|Cuộc thi kéo dài cả thảy ba tiếng, tiết mục nào cũng đặc sắc.",
     "|当 我 站 在 观众 前面 的 时候， 紧张 得 忘 了 第 一 句。|dāng wǒ zhàn zài guānzhòng qiánmiàn de shíhou, jǐnzhāng de wàngle dì yī jù.|Khi đứng trước khán giả, tôi căng thẳng đến mức quên mất câu đầu.",
     "|当时， 大家 都 笑 着 等 我， 还有 人 喊 我 的 名字。|dāngshí, dàjiā dōu xiàozhe děng wǒ, háiyǒu rén hǎn wǒ de míngzi.|Lúc đó mọi người đều mỉm cười đợi tôi, còn có người gọi tên tôi.",
     "|我 慢 慢 冷静 下来， 把 歌 唱 完 了。|wǒ mànmàn lěngjìng xiàlái, bǎ gē chàng wán le.|Tôi dần bình tĩnh lại, hát hết bài.",
     "|最后， 我们 小组 获奖 了！|zuìhòu, wǒmen xiǎozǔ huòjiǎng le!|Cuối cùng nhóm tôi đoạt giải!",
     "|比赛 之后， 我们 还 参观 了 音乐 学院。|bǐsài zhīhòu, wǒmen hái cānguānle yīnyuè xuéyuàn.|Sau cuộc thi, chúng tôi còn đi tham quan học viện âm nhạc.",
     "|每 年 这个 月份， 学校 的 活动 都 很 多， 比赛 之前 我 不 想 参加， 现在 我 都 想 参加 了。|měi nián zhège yuèfèn, xuéxiào de huódòng dōu hěn duō, bǐsài zhīqián wǒ bù xiǎng cānjiā, xiànzài wǒ dōu xiǎng cānjiā le.|Vào tháng này hằng năm trường có rất nhiều hoạt động, trước cuộc thi tôi không muốn tham gia, giờ thì hoạt động nào cũng muốn.",
     "|晚上， 我 把 这 一 天 写 在 了 日记 里。|wǎnshang, wǒ bǎ zhè yì tiān xiě zàile rìjì li.|Buổi tối, tôi viết lại ngày hôm nay vào nhật ký."
    ],
    "qs": [
     {
      "id": "b75-k2-c1",
      "q": "站 在 观众 前面 的 时候， 他 怎么 了？|zhàn zài guānzhòng qiánmiàn de shíhou, tā zěnme le?|Khi đứng trước khán giả, người này làm sao?",
      "o": [
       "忘 了 第 一 句|wàngle dì yī jù",
       "忘 了 自己 的 名字|wàngle zìjǐ de míngzi",
       "笑 了 起来|xiàole qǐlai"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4: 紧张得忘了第一句.",
       "n": [
        "Có người gọi tên người này (dòng 5).",
        "Người mỉm cười là khán giả."
       ],
       "g": "当…的时候 = khi…. 作为 = với tư cách là."
      }
     },
     {
      "id": "b75-k2-c2",
      "q": "观众 怎么样？|guānzhòng zěnmeyàng?|Khán giả thế nào?",
      "o": [
       "笑 着 等 他|xiàozhe děng tā",
       "都 离开 了|dōu líkāi le",
       "很 生气|hěn shēngqì"
      ],
      "e": 4,
      "x": {
       "y": "Dòng 5: 大家都笑着等我.",
       "n": [
        "Bài nói họ đợi.",
        "Bài không nói vậy."
       ],
       "g": "当时 = lúc đó. Động từ + 着 + động từ: vừa… vừa…."
      }
     },
     {
      "id": "b75-k2-c3",
      "q": "比赛 以后 他们 做 了 什么？|bǐsài yǐhòu tāmen zuòle shénme?|Sau cuộc thi họ làm gì?",
      "o": [
       "参观 音乐 学院|cānguān yīnyuè xuéyuàn",
       "去 饭馆 聚餐|qù fànguǎn jùcān",
       "又 唱 了 一 次|yòu chàngle yí cì"
      ],
      "e": 7,
      "x": {
       "y": "Dòng 8: 比赛之后，我们还参观了音乐学院.",
       "n": [
        "Bài không nói vậy.",
        "Bài không nói vậy."
       ],
       "g": "之前 = 以前, 之后 = 以后. 获奖 = đoạt giải."
      }
     }
    ]
   }
  ]
 },
 "76": {
  "texts": [
   {
    "id": "b76-k1",
    "t": "Lịch trình",
    "hz": "做一个时间表",
    "lines": [
     "A|你 怎么 老是 说 没有 时间？|nǐ zěnme lǎoshì shuō méiyǒu shíjiān?|Sao cậu cứ nói là không có thời gian mãi thế?",
     "B|本来 今天 要 写 作文， 可是 玩儿 了 一会儿 手机， 三 个 小时 就 过去 了。|běnlái jīntiān yào xiě zuòwén, kěshì wánrle yíhuìr shǒujī, sān ge xiǎoshí jiù guòqù le.|Vốn dĩ hôm nay phải viết văn, nhưng nghịch điện thoại một lúc là ba tiếng trôi qua.",
     "A|我 以前 也 这样， 后来 做 了 一 个 时间表。|wǒ yǐqián yě zhèyàng, hòulái zuòle yí ge shíjiānbiǎo.|Trước đây mình cũng thế, sau đó mình lập một thời gian biểu.",
     "B|怎么 做？|zěnme zuò?|Làm thế nào?",
     "A|首先， 写 下 今天 要 做 的 事。 其次， 写 清楚 每 件 事 要 多 长 时间。|shǒuxiān, xiě xià jīntiān yào zuò de shì. qícì, xiě qīngchu měi jiàn shì yào duō cháng shíjiān.|Đầu tiên, viết ra những việc hôm nay phải làm. Thứ hai, ghi rõ mỗi việc cần bao lâu.",
     "B|接着 呢？|jiēzhe ne?|Tiếp theo thì sao?",
     "A|做 事 的 时候， 把 手机 放 远 一点儿。 休息 的 时间 在 十 分钟 以内， 不要 超过。|zuò shì de shíhou, bǎ shǒujī fàng yuǎn yìdiǎnr. xiūxi de shíjiān zài shí fēnzhōng yǐnèi, búyào chāoguò.|Lúc làm việc thì để điện thoại xa ra. Thời gian nghỉ trong vòng mười phút, đừng vượt quá.",
     "B|原来 你 的 好 成绩 是 这样 来 的！|yuánlái nǐ de hǎo chéngjì shì zhèyàng lái de!|Hóa ra thành tích tốt của cậu là nhờ thế này!",
     "A|时间表 往往 写 起来 容易， 做 起来 难， 要 坚持。|shíjiānbiǎo wǎngwǎng xiě qǐlai róngyì, zuò qǐlai nán, yào jiānchí.|Thời gian biểu thường viết thì dễ, làm mới khó, phải kiên trì.",
     "B|好， 从 现在 起， 我 一 秒 也 不 玩儿 了！|hǎo, cóng xiànzài qǐ, wǒ yì miǎo yě bù wánr le!|Được, từ giờ mình không nghịch một giây nào nữa!"
    ],
    "qs": [
     {
      "id": "b76-k1-c1",
      "q": "他 今天 本来 要 做 什么？|tā jīntiān běnlái yào zuò shénme?|Hôm nay vốn dĩ người này phải làm gì?",
      "o": [
       "写 作文|xiě zuòwén",
       "玩儿 手机|wánr shǒujī",
       "做 时间表|zuò shíjiānbiǎo"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2: 本来今天要写作文.",
       "n": [
        "Đó là việc đã làm thay vì viết văn.",
        "Thời gian biểu là gợi ý của bạn."
       ],
       "g": "本来 = vốn dĩ. 老是 = cứ… mãi (thường là chê)."
      }
     },
     {
      "id": "b76-k1-c2",
      "q": "休息 的 时候 要 注意 什么？|xiūxi de shíhou yào zhùyì shénme?|Khi nghỉ cần chú ý gì?",
      "o": [
       "不要 超过 十 分钟|búyào chāoguò shí fēnzhōng",
       "要 睡 一会儿|yào shuì yíhuìr",
       "要 写 下来|yào xiě xiàlái"
      ],
      "e": 6,
      "x": {
       "y": "Dòng 7: 休息的时间在十分钟以内，不要超过.",
       "n": [
        "Bài không nói ngủ.",
        "Viết ra là việc phải làm và thời gian (dòng 5)."
       ],
       "g": "…以内 = trong vòng…. 超过 = vượt quá."
      }
     },
     {
      "id": "b76-k1-c3",
      "q": "朋友 觉得 时间表 怎么样？|péngyou juéde shíjiānbiǎo zěnmeyàng?|Người bạn thấy thời gian biểu thế nào?",
      "o": [
       "写 容易， 做 难|xiě róngyì, zuò nán",
       "写 难， 做 容易|xiě nán, zuò róngyì",
       "没什么 用|méishénme yòng"
      ],
      "e": 8,
      "x": {
       "y": "Dòng 9: 往往写起来容易，做起来难.",
       "n": [
        "Dòng 9 nói ngược lại.",
        "Người bạn nhờ nó mà học tốt."
       ],
       "g": "往往 = thường thường (có quy luật). 原来 = hóa ra. 首先…其次…接着…."
      }
     }
    ]
   },
   {
    "id": "b76-k2",
    "t": "Những tấm ảnh trong năm",
    "hz": "这一年的照片",
    "lines": [
     "|新年 将要 到来， 我 开始 整理 这 一 年 的 照片。|xīnnián jiāngyào dàolái, wǒ kāishǐ zhěnglǐ zhè yì nián de zhàopiàn.|Năm mới sắp đến, tôi bắt đầu sắp xếp lại ảnh của năm nay.",
     "|在 这些 照片 之中， 我 最 喜欢 在 江 边 照 的 那 张。|zài zhèxiē zhàopiàn zhīzhōng, wǒ zuì xǐhuan zài jiāng biān zhào de nà zhāng.|Trong những tấm ảnh này, tôi thích nhất tấm chụp bên bờ sông.",
     "|当时 刚 开学， 同学 之间 还 不 太 熟悉。|dāngshí gāng kāixué, tóngxué zhījiān hái bú tài shúxī.|Lúc đó mới khai giảng, bạn học với nhau còn chưa thân.",
     "|其中 有 几 个 人， 最终 成为 了 我 的 好 朋友。|qízhōng yǒu jǐ ge rén, zuìzhōng chéngwéile wǒ de hǎo péngyou.|Trong đó có mấy người cuối cùng trở thành bạn tốt của tôi.",
     "|目前， 我 已 是 一 名 研究生， 同时 还 在 一 家 公司 打工。|mùqián, wǒ yǐ shì yì míng yánjiūshēng, tóngshí hái zài yì jiā gōngsī dǎgōng.|Hiện nay tôi đã là học viên cao học, đồng thời còn làm thêm ở một công ty.",
     "|虽然 很 累， 但是 我 从中 学 到 了 很 多。|suīrán hěn lèi, dànshì wǒ cóngzhōng xué dàole hěn duō.|Tuy mệt nhưng tôi học được rất nhiều từ đó.",
     "|有的 同学 已经 回 国， 我们 仍然 常常 联系。|yǒude tóngxué yǐjīng huí guó, wǒmen réngrán chángcháng liánxì.|Có bạn đã về nước, chúng tôi vẫn thường xuyên liên lạc.",
     "|这些 美好 的 回忆， 我 永远 不 会 忘。|zhèxiē měihǎo de huíyì, wǒ yǒngyuǎn bú huì wàng.|Những kỷ niệm đẹp này tôi sẽ không bao giờ quên."
    ],
    "qs": [
     {
      "id": "b76-k2-c1",
      "q": "他 最 喜欢 哪 张 照片？|tā zuì xǐhuan nǎ zhāng zhàopiàn?|Người này thích nhất tấm ảnh nào?",
      "o": [
       "在 江 边 照 的|zài jiāng biān zhào de",
       "在 公司 照 的|zài gōngsī zhào de",
       "在 学校 照 的|zài xuéxiào zhào de"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2: 我最喜欢在江边照的那张.",
       "n": [
        "Công ty là nơi làm thêm.",
        "Dòng 2 nói bên bờ sông."
       ],
       "g": "在…之中 = trong số…. 之间 = giữa (hai hay nhiều bên)."
      }
     },
     {
      "id": "b76-k2-c2",
      "q": "他 目前 怎么样？|tā mùqián zěnmeyàng?|Hiện nay người này thế nào?",
      "o": [
       "一边 学习， 一边 打工|yìbiān xuéxí, yìbiān dǎgōng",
       "已经 回 国 了|yǐjīng huí guó le",
       "已经 不 学习 了|yǐjīng bù xuéxí le"
      ],
      "e": 4,
      "x": {
       "y": "Dòng 5: 我已是一名研究生，同时还在一家公司打工.",
       "n": [
        "Người về nước là một số bạn học.",
        "Dòng 5 nói là học viên cao học."
       ],
       "g": "目前 = hiện nay. 同时 = đồng thời. 已 = 已经 (văn viết)."
      }
     },
     {
      "id": "b76-k2-c3",
      "q": "他 和 回 国 的 同学 怎么样？|tā hé huí guó de tóngxué zěnmeyàng?|Người này và các bạn đã về nước thế nào?",
      "o": [
       "还 常常 联系|hái chángcháng liánxì",
       "不 再 联系|bú zài liánxì",
       "每天 见面|měitiān jiànmiàn"
      ],
      "e": 6,
      "x": {
       "y": "Dòng 7: 我们仍然常常联系.",
       "n": [
        "Dòng 7 nói vẫn liên lạc.",
        "Họ ở hai nước khác nhau."
       ],
       "g": "仍然 = 仍 = vẫn. 将要 = sắp."
      }
     }
    ]
   }
  ]
 },
 "77": {
  "texts": [
   {
    "id": "b77-k1",
    "t": "Mua điện thoại",
    "hz": "买手机",
    "lines": [
     "A|您 看， 这个 牌子 的 手机 今天 打折， 价钱 从 三 千 降 到 两 千 四。|nín kàn, zhège páizi de shǒujī jīntiān dǎzhé, jiàqián cóng sān qiān jiàng dào liǎng qiān sì.|Anh xem, điện thoại hãng này hôm nay giảm giá, từ ba nghìn còn hai nghìn tư.",
     "B|质量 怎么样？|zhìliàng zěnmeyàng?|Chất lượng thế nào?",
     "A|很 好。 对于 学生 来 说， 非常 适合。|hěn hǎo. duìyú xuésheng lái shuō, fēicháng shìhé.|Rất tốt. Đối với sinh viên thì cực kỳ phù hợp.",
     "B|旁边 那个 看 上去 差不多， 价格 怎么 高 了 一 千？|pángbiān nàge kàn shàngqù chàbuduō, jiàgé zěnme gāole yì qiān?|Cái bên cạnh trông cũng tương tự, sao giá cao hơn một nghìn?",
     "A|那个 是 今年 最 流行 的， 不过 普通 人 用 这个 就 可以 了。|nàge shì jīnnián zuì liúxíng de, búguò pǔtōng rén yòng zhège jiù kěyǐ le.|Cái đó đang thịnh hành nhất năm nay, có điều người bình thường dùng cái này là được.",
     "B|究竟 买 哪个 呢？ 我 平时 就 上网、 看 视频， 加上 打电话。|jiūjìng mǎi nǎge ne? wǒ píngshí jiù shàngwǎng, kàn shìpín, jiāshàng dǎdiànhuà.|Rốt cuộc nên mua cái nào đây? Bình thường tôi chỉ lên mạng, xem video, cộng thêm gọi điện.",
     "A|那 就 买 这个 吧， 很 值得。 里面 有 说明书， 一 看 就 懂。|nà jiù mǎi zhège ba, hěn zhídé. lǐmiàn yǒu shuōmíngshū, yí kàn jiù dǒng.|Vậy mua cái này đi, rất đáng. Bên trong có sách hướng dẫn, xem là hiểu ngay.",
     "B|好， 就 要 它 了， 还 能 节约 一些 钱。|hǎo, jiù yào tā le, hái néng jiéyuē yìxiē qián.|Được, lấy cái này, còn tiết kiệm được ít tiền."
    ],
    "qs": [
     {
      "id": "b77-k1-c1",
      "q": "这个 手机 现在 多少 钱？|zhège shǒujī xiànzài duōshao qián?|Chiếc điện thoại này bây giờ bao nhiêu tiền?",
      "o": [
       "两 千 四|liǎng qiān sì",
       "三 千|sān qiān",
       "一 千|yì qiān"
      ],
      "e": 0,
      "x": {
       "y": "Dòng 1: 价钱从三千降到两千四.",
       "n": [
        "Đó là giá trước khi giảm.",
        "Một nghìn là mức chênh với chiếc bên cạnh (dòng 4)."
       ],
       "g": "打折 = giảm giá. 价钱 = 价格 = giá."
      }
     },
     {
      "id": "b77-k1-c2",
      "q": "旁边 的 手机 为什么 贵？|pángbiān de shǒujī wèishénme guì?|Vì sao chiếc bên cạnh đắt?",
      "o": [
       "今年 最 流行|jīnnián zuì liúxíng",
       "质量 更 好|zhìliàng gèng hǎo",
       "有 说明书|yǒu shuōmíngshū"
      ],
      "e": 4,
      "x": {
       "y": "Dòng 5: 那个是今年最流行的.",
       "n": [
        "Bài không so sánh chất lượng.",
        "Sách hướng dẫn là của chiếc được mua."
       ],
       "g": "流行 = thịnh hành. 普通 = bình thường."
      }
     },
     {
      "id": "b77-k1-c3",
      "q": "他 用 手机 做 什么？|tā yòng shǒujī zuò shénme?|Người này dùng điện thoại làm gì?",
      "o": [
       "上网、 看 视频|shàngwǎng, kàn shìpín",
       "学习 语言|xuéxí yǔyán",
       "工作|gōngzuò"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6: 我平时就上网、看视频，加上打电话.",
       "n": [
        "Bài không nói vậy.",
        "Bài không nói vậy."
       ],
       "g": "究竟 = rốt cuộc (trong câu hỏi). 加上 = cộng thêm. 适合 + ai = hợp với ai."
      }
     }
    ]
   },
   {
    "id": "b77-k2",
    "t": "Có đáng không?",
    "hz": "值不值",
    "lines": [
     "|妹妹 特别 喜欢 购物， 看到 降价 的 商品 就 想 买。|mèimei tèbié xǐhuan gòuwù, kàndào jiàngjià de shāngpǐn jiù xiǎng mǎi.|Em gái tôi cực kỳ thích mua sắm, thấy hàng giảm giá là muốn mua.",
     "|上 个 月， 她 的 零花钱 不 到 十 天 就 没有 了。|shàng ge yuè, tā de línghuāqián bú dào shí tiān jiù méiyǒu le.|Tháng trước, tiền tiêu vặt của nó chưa đến mười ngày đã hết.",
     "|妈妈 问 她： 你 购买 的 这些 东西， 究竟 用 过 几 次？|māma wèn tā: nǐ gòumǎi de zhèxiē dōngxi, jiūjìng yòngguo jǐ cì?|Mẹ hỏi nó: những thứ con mua rốt cuộc đã dùng được mấy lần?",
     "|妹妹 说： 低价 的 时候 不 买， 以后 就 只能 高价 买 了。|mèimei shuō: dījià de shíhou bù mǎi, yǐhòu jiù zhǐnéng gāojià mǎi le.|Em nói: lúc giá thấp không mua thì sau này chỉ có thể mua giá cao.",
     "|妈妈 说： 不 需要 的 东西， 再 便宜 也 是 浪费。|māma shuō: bù xūyào de dōngxi, zài piányi yě shì làngfèi.|Mẹ nói: thứ không cần thì rẻ đến mấy cũng là lãng phí.",
     "|周末， 妈妈 让 她 去 市场 帮 阿姨 卖 水果， 一 天 赚 了 八 十 块 钱。|zhōumò, māma ràng tā qù shìchǎng bāng āyí mài shuǐguǒ, yì tiān zhuànle bāshí kuài qián.|Cuối tuần, mẹ bảo nó ra chợ bán hoa quả giúp dì, một ngày kiếm được tám mươi tệ.",
     "|妹妹 累 坏 了， 她 说： 原来 赚 钱 这么 难！|mèimei lèi huài le, tā shuō: yuánlái zhuàn qián zhème nán!|Em mệt lử, nó nói: hóa ra kiếm tiền khó thế!",
     "|从 那 以后， 买 东西 之前， 她 都 会 先 想 一 想： 这个 东西 值 不 值？|cóng nà yǐhòu, mǎi dōngxi zhīqián, tā dōu huì xiān xiǎng yi xiǎng: zhège dōngxi zhí bu zhí?|Từ đó, trước khi mua gì nó đều nghĩ trước: thứ này có đáng không?"
    ],
    "qs": [
     {
      "id": "b77-k2-c1",
      "q": "妹妹 为什么 总 买 东西？|mèimei wèishénme zǒng mǎi dōngxi?|Vì sao em gái cứ mua đồ?",
      "o": [
       "看到 降价 就 想 买|kàndào jiàngjià jiù xiǎng mǎi",
       "家里 需要|jiālǐ xūyào",
       "妈妈 让 她 买|māma ràng tā mǎi"
      ],
      "e": 0,
      "x": {
       "y": "Dòng 1: 看到降价的商品就想买.",
       "n": [
        "Mẹ nói đó là những thứ không cần.",
        "Mẹ không tán thành."
       ],
       "g": "降价 = giảm giá, 低价 = giá thấp, 高价 = giá cao. 商品 = hàng hóa."
      }
     },
     {
      "id": "b77-k2-c2",
      "q": "妈妈 认为 什么 是 浪费？|māma rènwéi shénme shì làngfèi?|Mẹ cho rằng thế nào là lãng phí?",
      "o": [
       "买 不 需要 的 东西|mǎi bù xūyào de dōngxi",
       "买 高价 的 东西|mǎi gāojià de dōngxi",
       "去 市场 买 水果|qù shìchǎng mǎi shuǐguǒ"
      ],
      "e": 4,
      "x": {
       "y": "Dòng 5: 不需要的东西，再便宜也是浪费.",
       "n": [
        "Mẹ nói rẻ đến mấy cũng lãng phí nếu không cần.",
        "Ra chợ là để bán hoa quả giúp dì."
       ],
       "g": "再 + tính từ + 也… = … đến mấy cũng…. 浪费 = lãng phí, trái nghĩa 节约."
      }
     },
     {
      "id": "b77-k2-c3",
      "q": "妹妹 是 怎么 改变 的？|mèimei shì zěnme gǎibiàn de?|Em gái thay đổi nhờ đâu?",
      "o": [
       "知道 了 赚 钱 很 难|zhīdàole zhuàn qián hěn nán",
       "零花钱 没有 了|línghuāqián méiyǒu le",
       "阿姨 批评 了 她|āyí pīpíngle tā"
      ],
      "e": 6,
      "x": {
       "y": "Dòng 7: 原来赚钱这么难！",
       "n": [
        "Hết tiền tiêu vặt là chuyện tháng trước, lúc đó em chưa đổi.",
        "Bài không nói vậy."
       ],
       "g": "赚钱 = kiếm tiền. 值 = 值得 = đáng."
      }
     }
    ]
   }
  ]
 },
 "78": {
  "texts": [
   {
    "id": "b78-k1",
    "t": "Tính xem mua bao nhiêu",
    "hz": "买多少水果",
    "lines": [
     "A|你 算 一下儿， 这 次 活动 要 买 多少 水果？|nǐ suàn yíxiàr, zhè cì huódòng yào mǎi duōshao shuǐguǒ?|Cậu tính xem hoạt động lần này phải mua bao nhiêu hoa quả?",
     "B|人数 是 六 十， 每 个 人 两 百 克， 共 十 二 千克。|rénshù shì liùshí, měi ge rén liǎng bǎi kè, gòng shí'èr qiānkè.|Số người là sáu mươi, mỗi người hai trăm gam, tổng cộng mười hai ki-lô-gam.",
     "A|买 苹果 和 香蕉 吧， 多数 人 都 喜欢。|mǎi píngguǒ hé xiāngjiāo ba, duōshù rén dōu xǐhuan.|Mua táo và chuối đi, đa số mọi người đều thích.",
     "B|少数 人 不 吃 香蕉， 再 买 少量 葡萄 吧。|shǎoshù rén bù chī xiāngjiāo, zài mǎi shǎoliàng pútao ba.|Một số ít người không ăn chuối, mua thêm ít nho đi.",
     "A|行。 这 家 的 苹果 五 块 一 斤， 对面 仅仅 三 块 五。|xíng. zhè jiā de píngguǒ wǔ kuài yì jīn, duìmiàn jǐnjǐn sān kuài wǔ.|Được. Táo nhà này năm tệ nửa ký, bên kia chỉ có ba tệ rưỡi.",
     "B|那 就 去 对面 买。 饮料 呢？|nà jiù qù duìmiàn mǎi. yǐnliào ne?|Thế sang bên kia mua. Còn đồ uống?",
     "A|去年 买 了 二 十 杯， 全都 喝 完 了， 有 人 还 没 喝 到。|qùnián mǎile èrshí bēi, quándōu hē wán le, yǒu rén hái méi hē dào.|Năm ngoái mua hai mươi cốc, uống hết sạch, có người còn không được uống.",
     "B|今年 的 人数 是 去年 的 两 倍， 要 多 买 一些。|jīnnián de rénshù shì qùnián de liǎng bèi, yào duō mǎi yìxiē.|Số người năm nay gấp đôi năm ngoái, phải mua nhiều hơn.",
     "A|好， 数量 我 写 下来， 所有 东西 今天 全部 买 完！|hǎo, shùliàng wǒ xiě xiàlái, suǒyǒu dōngxi jīntiān quánbù mǎi wán!|Được, để mình ghi lại số lượng, tất cả đồ hôm nay mua hết luôn!"
    ],
    "qs": [
     {
      "id": "b78-k1-c1",
      "q": "一共 要 买 多少 水果？|yígòng yào mǎi duōshao shuǐguǒ?|Tổng cộng phải mua bao nhiêu hoa quả?",
      "o": [
       "十 二 千克|shí'èr qiānkè",
       "两 百 克|liǎng bǎi kè",
       "六 十 千克|liùshí qiānkè"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2: 每个人两百克，共十二千克.",
       "n": [
        "Đó là phần của mỗi người.",
        "Sáu mươi là số người."
       ],
       "g": "克 = gam, 千克 = ki-lô-gam. 共 = tổng cộng."
      }
     },
     {
      "id": "b78-k1-c2",
      "q": "为什么 要 买 葡萄？|wèishénme yào mǎi pútao?|Vì sao phải mua nho?",
      "o": [
       "有 人 不 吃 香蕉|yǒu rén bù chī xiāngjiāo",
       "葡萄 最 便宜|pútao zuì piányi",
       "多数 人 喜欢 葡萄|duōshù rén xǐhuan pútao"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4: 少数人不吃香蕉，再买少量葡萄吧.",
       "n": [
        "Bài không nói giá nho.",
        "Đa số thích táo và chuối (dòng 3)."
       ],
       "g": "多数 = đa số, 少数 = thiểu số. 少量 = lượng ít."
      }
     },
     {
      "id": "b78-k1-c3",
      "q": "去年 来 了 多少 人？|qùnián láile duōshao rén?|Năm ngoái có bao nhiêu người đến?",
      "o": [
       "三 十 人 左右|sānshí rén zuǒyòu",
       "六 十 人 左右|liùshí rén zuǒyòu",
       "一 百 二 十 人 左右|yì bǎi èrshí rén zuǒyòu"
      ],
      "e": 7,
      "x": {
       "y": "Dòng 2 và 8: năm nay sáu mươi người, 是去年的两倍, nên năm ngoái khoảng ba mươi.",
       "n": [
        "Sáu mươi là năm nay.",
        "Năm nay gấp đôi năm ngoái, không phải ngược lại."
       ],
       "g": "A 是 B 的两倍 = A gấp đôi B."
      }
     }
    ]
   },
   {
    "id": "b78-k2",
    "t": "Những con số",
    "hz": "数字里的中国",
    "lines": [
     "|有些 数字 能 帮 我们 了解 一 个 国家。|yǒuxiē shùzì néng bāng wǒmen liǎojiě yí ge guójiā.|Có những con số giúp chúng ta hiểu một đất nước.",
     "|北京 有 两 千 多 万 人， 比 许多 国家 的 人数 都 多。|Běijīng yǒu liǎng qiān duō wàn rén, bǐ xǔduō guójiā de rénshù dōu duō.|Bắc Kinh có hơn hai mươi triệu người, nhiều hơn dân số của nhiều nước.",
     "|从 北京 到 南京 大约 一 千 公里， 坐 高铁 仅 要 三 个 多 小时。|cóng Běijīng dào Nánjīng dàyuē yì qiān gōnglǐ, zuò gāotiě jǐn yào sān ge duō xiǎoshí.|Từ Bắc Kinh đến Nam Kinh khoảng một nghìn ki-lô-mét, đi tàu cao tốc chỉ mất hơn ba tiếng.",
     "|冬天， 北部 有 一 部分 地方 的 气温 低于 零下 三 十 摄氏度。|dōngtiān, běibù yǒu yí bùfen dìfang de qìwēn dīyú língxià sānshí shèshìdù.|Mùa đông, một phần miền Bắc nhiệt độ thấp hơn âm ba mươi độ.",
     "|夏天， 整个 南部 的 气温 常常 高于 三 十 五 摄氏度。|xiàtiān, zhěnggè nánbù de qìwēn chángcháng gāoyú sānshíwǔ shèshìdù.|Mùa hè, nhiệt độ khắp miền Nam thường cao hơn ba mươi lăm độ.",
     "|常用 的 汉字 有 三 千 五 百 个 左右， 学 会 这个 数， 就 能 看 懂 大量 的 书 和 报纸。|chángyòng de hànzì yǒu sān qiān wǔ bǎi ge zuǒyòu, xué huì zhège shù, jiù néng kàn dǒng dàliàng de shū hé bàozhǐ.|Chữ Hán thường dùng có khoảng ba nghìn năm trăm chữ, học được chừng đó là đọc hiểu được rất nhiều sách báo.",
     "|这些 字， 我 整 整 学 了 四 年。|zhèxiē zì, wǒ zhěng zhěng xuéle sì nián.|Những chữ này tôi học suốt bốn năm trời.",
     "|数字 不 会 说话， 但是 它们 告诉 了 我们 许多 事。|shùzì bú huì shuōhuà, dànshì tāmen gàosule wǒmen xǔduō shì.|Con số không biết nói, nhưng chúng cho ta biết nhiều điều."
    ],
    "qs": [
     {
      "id": "b78-k2-c1",
      "q": "从 北京 到 南京 坐 高铁 要 多 长 时间？|cóng Běijīng dào Nánjīng zuò gāotiě yào duō cháng shíjiān?|Từ Bắc Kinh đến Nam Kinh đi tàu cao tốc mất bao lâu?",
      "o": [
       "三 个 多 小时|sān ge duō xiǎoshí",
       "一 个 多 小时|yí ge duō xiǎoshí",
       "十 个 小时|shí ge xiǎoshí"
      ],
      "e": 2,
      "x": {
       "y": "Dòng 3: 坐高铁仅要三个多小时.",
       "n": [
        "Bài nói hơn ba tiếng.",
        "Bài nói hơn ba tiếng."
       ],
       "g": "仅 = 仅仅 = chỉ (văn viết). 公里 = ki-lô-mét."
      }
     },
     {
      "id": "b78-k2-c2",
      "q": "夏天， 南部 的 气温 怎么样？|xiàtiān, nánbù de qìwēn zěnmeyàng?|Mùa hè, nhiệt độ miền Nam thế nào?",
      "o": [
       "常常 高于 三 十 五 摄氏度|chángcháng gāoyú sānshíwǔ shèshìdù",
       "低于 三 十 摄氏度|dīyú sānshí shèshìdù",
       "低于 零下 三 十 摄氏度|dīyú língxià sānshí shèshìdù"
      ],
      "e": 4,
      "x": {
       "y": "Dòng 5: 常常高于三十五摄氏度.",
       "n": [
        "Dòng 5 nói cao hơn ba mươi lăm độ.",
        "Đó là mùa đông ở một phần miền Bắc."
       ],
       "g": "高于 = cao hơn (văn viết), 低于 = thấp hơn."
      }
     },
     {
      "id": "b78-k2-c3",
      "q": "他 学 那些 常用 汉字 用 了 多 长 时间？|tā xué nàxiē chángyòng hànzì yòngle duō cháng shíjiān?|Người này học những chữ Hán thường dùng mất bao lâu?",
      "o": [
       "四 年|sì nián",
       "三 年|sān nián",
       "五 年|wǔ nián"
      ],
      "e": 6,
      "x": {
       "y": "Dòng 7: 我整整学了四年.",
       "n": [
        "Dòng 7 nói bốn năm.",
        "Dòng 7 nói bốn năm."
       ],
       "g": "整整 + thời gian = suốt, tròn. 整个 = toàn bộ, cả."
      }
     }
    ]
   }
  ]
 },
 "79": {
  "texts": [
   {
    "id": "b79-k1",
    "t": "Phỏng vấn",
    "hz": "面试",
    "lines": [
     "B|请坐， 先 介绍 一下儿 你 自己 吧。|qǐngzuò, xiān jièshào yíxiàr nǐ zìjǐ ba.|Mời ngồi, em giới thiệu về mình trước đi.",
     "A|各位 老师 好！ 我 是 今年 毕业 的 研究生， 来 应聘 翻译。|gèwèi lǎoshī hǎo! wǒ shì jīnnián bìyè de yánjiūshēng, lái yìngpìn fānyì.|Chào các thầy cô ạ! Em là học viên cao học tốt nghiệp năm nay, đến ứng tuyển vị trí phiên dịch.",
     "B|你 的 优点 是 什么？|nǐ de yōudiǎn shì shénme?|Điểm mạnh của em là gì?",
     "A|我 的 工作 态度 很 积极， 翻译 得 也 很 准确。|wǒ de gōngzuò tàidù hěn jījí, fānyì de yě hěn zhǔnquè.|Thái độ làm việc của em tích cực, dịch cũng rất chính xác.",
     "B|缺点 呢？|quēdiǎn ne?|Còn điểm yếu?",
     "A|我 的 口语 不如 听力， 不过 我 每天 都 在 练习。|wǒ de kǒuyǔ bùrú tīnglì, búguò wǒ měitiān dōu zài liànxí.|Khẩu ngữ của em không bằng kỹ năng nghe, có điều ngày nào em cũng luyện.",
     "B|翻译 人员 要 常常 出差， 你 能否 接受？|fānyì rényuán yào chángcháng chūchāi, nǐ néngfǒu jiēshòu?|Nhân viên phiên dịch phải thường xuyên đi công tác, em có chấp nhận được không?",
     "A|没 问题。 请问， 公司 是否 提供 住 的 地方？|méi wèntí. qǐngwèn, gōngsī shìfǒu tígōng zhù de dìfang?|Không vấn đề gì ạ. Cho em hỏi công ty có cung cấp chỗ ở không?",
     "B|提供。 面试 的 结果 由 经理 决定， 一 周 以内 通知 你。|tígōng. miànshì de jiéguǒ yóu jīnglǐ juédìng, yì zhōu yǐnèi tōngzhī nǐ.|Có. Kết quả phỏng vấn do giám đốc quyết định, trong vòng một tuần sẽ báo cho em.",
     "A|谢谢 各位！|xièxie gèwèi!|Cảm ơn các thầy cô ạ!"
    ],
    "qs": [
     {
      "id": "b79-k1-c1",
      "q": "他 来 应聘 什么 工作？|tā lái yìngpìn shénme gōngzuò?|Người này đến ứng tuyển việc gì?",
      "o": [
       "翻译|fānyì",
       "经理|jīnglǐ",
       "导游|dǎoyóu"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2: 我…来应聘翻译.",
       "n": [
        "Giám đốc là người quyết định kết quả.",
        "Bài không nhắc đến hướng dẫn viên."
       ],
       "g": "应聘 = ứng tuyển, 招聘 = tuyển dụng, 面试 = phỏng vấn."
      }
     },
     {
      "id": "b79-k1-c2",
      "q": "他 的 缺点 是 什么？|tā de quēdiǎn shì shénme?|Điểm yếu của người này là gì?",
      "o": [
       "口语 没有 听力 好|kǒuyǔ méiyǒu tīnglì hǎo",
       "听力 没有 口语 好|tīnglì méiyǒu kǒuyǔ hǎo",
       "不 愿意 出差|bú yuànyì chūchāi"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6: 我的口语不如听力.",
       "n": [
        "Dòng 6 nói ngược lại.",
        "Dòng 8 nói không vấn đề gì."
       ],
       "g": "A 不如 B = A không bằng B. 优点 = điểm mạnh, 缺点 = điểm yếu."
      }
     },
     {
      "id": "b79-k1-c3",
      "q": "谁 决定 面试 的 结果？|shéi juédìng miànshì de jiéguǒ?|Ai quyết định kết quả phỏng vấn?",
      "o": [
       "经理|jīnglǐ",
       "翻译 人员|fānyì rényuán",
       "各位 老师|gèwèi lǎoshī"
      ],
      "e": 8,
      "x": {
       "y": "Dòng 9: 面试的结果由经理决定.",
       "n": [
        "Đó là vị trí đang tuyển.",
        "Dòng 9 nói do giám đốc quyết định."
       ],
       "g": "由 + người + động từ = do ai…. 能否 = có thể… không, 是否 = có… không."
      }
     }
    ]
   },
   {
    "id": "b79-k2",
    "t": "Phỏng vấn lần hai",
    "hz": "第二次面试",
    "lines": [
     "|毕业 之前， 我 参加 了 一 个 专门 为 留学生 举办 的 招聘 活动。|bìyè zhīqián, wǒ cānjiāle yí ge zhuānmén wèi liúxuéshēng jǔbàn de zhāopìn huódòng.|Trước khi tốt nghiệp, tôi tham gia một buổi tuyển dụng tổ chức riêng cho du học sinh.",
     "|第 一 次 面试， 我 表现 得 很 差， 紧张 得 说 不 出 话。|dì yī cì miànshì, wǒ biǎoxiàn de hěn chà, jǐnzhāng de shuō bu chū huà.|Lần phỏng vấn đầu tôi thể hiện rất tệ, căng thẳng đến không nói nên lời.",
     "|公司 表示， 我 的 专业 符合 要求， 但是 经验 太 少。|gōngsī biǎoshì, wǒ de zhuānyè fúhé yāoqiú, dànshì jīngyàn tài shǎo.|Công ty cho biết chuyên ngành của tôi phù hợp yêu cầu, nhưng kinh nghiệm quá ít.",
     "|回家 以后， 我 把 问题 写 下来， 与 同学 一起 练习。|huíjiā yǐhòu, wǒ bǎ wèntí xiě xiàlái, yǔ tóngxué yìqǐ liànxí.|Về nhà tôi viết các câu hỏi ra, luyện tập cùng bạn học.",
     "|我 发现， 能够 通过 面试 的 人 都 有 一 个 特点： 自信。|wǒ fāxiàn, nénggòu tōngguò miànshì de rén dōu yǒu yí ge tèdiǎn: zìxìn.|Tôi phát hiện những người qua được phỏng vấn đều có một đặc điểm: tự tin.",
     "|第二 次 面试， 我 积极 回答 了 每 一 个 问题。|dì'èr cì miànshì, wǒ jījí huídále měi yí ge wèntí.|Lần phỏng vấn thứ hai, tôi tích cực trả lời từng câu hỏi.",
     "|三 天 以后， 我 接 到 通知， 成为 了 公司 的 正式 人员。|sān tiān yǐhòu, wǒ jiē dào tōngzhī, chéngwéile gōngsī de zhèngshì rényuán.|Ba ngày sau tôi nhận được thông báo, trở thành nhân viên chính thức của công ty.",
     "|从 那 以后， 我 再 也 不 怕 面试 了。|cóng nà yǐhòu, wǒ zài yě bú pà miànshì le.|Từ đó tôi không bao giờ sợ phỏng vấn nữa."
    ],
    "qs": [
     {
      "id": "b79-k2-c1",
      "q": "第 一 次 面试 他 怎么样？|dì yī cì miànshì tā zěnmeyàng?|Lần phỏng vấn đầu người này thế nào?",
      "o": [
       "紧张 得 说 不 出 话|jǐnzhāng de shuō bu chū huà",
       "回答 得 很 积极|huídá de hěn jījí",
       "迟到 了|chídào le"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2: 我表现得很差，紧张得说不出话.",
       "n": [
        "Đó là lần thứ hai (dòng 6).",
        "Bài không nói vậy."
       ],
       "g": "表现 = thể hiện. Tính từ + 得 + kết quả: đến mức…."
      }
     },
     {
      "id": "b79-k2-c2",
      "q": "公司 第 一 次 为什么 没 要 他？|gōngsī dì yī cì wèishénme méi yào tā?|Lần đầu vì sao công ty không nhận người này?",
      "o": [
       "经验 太 少|jīngyàn tài shǎo",
       "专业 不 符合 要求|zhuānyè bù fúhé yāoqiú",
       "汉语 说 得 不 好|Hànyǔ shuō de bù hǎo"
      ],
      "e": 2,
      "x": {
       "y": "Dòng 3: 专业符合要求，但是经验太少.",
       "n": [
        "Dòng 3 nói chuyên ngành phù hợp.",
        "Bài không nói vậy."
       ],
       "g": "符合要求 = phù hợp yêu cầu. 表示 = cho biết, bày tỏ."
      }
     },
     {
      "id": "b79-k2-c3",
      "q": "能够 通过 面试 的 人 有 什么 特点？|nénggòu tōngguò miànshì de rén yǒu shénme tèdiǎn?|Người qua được phỏng vấn có đặc điểm gì?",
      "o": [
       "自信|zìxìn",
       "年轻|niánqīng",
       "认识 经理|rènshi jīnglǐ"
      ],
      "e": 4,
      "x": {
       "y": "Dòng 5: 能够通过面试的人都有一个特点：自信.",
       "n": [
        "Bài không nói vậy.",
        "Bài không nói vậy."
       ],
       "g": "再也不…了 = không bao giờ… nữa. 与 = và, với (văn viết)."
      }
     }
    ]
   }
  ]
 },
 "80": {
  "texts": [
   {
    "id": "b80-k1",
    "t": "Đổi kế hoạch",
    "hz": "新的计划",
    "lines": [
     "A|经理， 明天 的 会议 要 取消 吗？|jīnglǐ, míngtiān de huìyì yào qǔxiāo ma?|Thưa giám đốc, cuộc họp ngày mai có hủy không ạ?",
     "B|不 取消， 推迟 一 天。 你 把 计划 再 看 看， 有的 地方 要 改。|bù qǔxiāo, tuīchí yì tiān. nǐ bǎ jìhuà zài kàn kan, yǒude dìfang yào gǎi.|Không hủy, lùi lại một ngày. Cậu xem lại kế hoạch đi, có chỗ phải sửa.",
     "A|我们 什么 时候 推出 新 手机？|wǒmen shénme shíhou tuīchū xīn shǒujī?|Khi nào chúng ta ra mắt điện thoại mới ạ?",
     "B|本来 是 六 月， 现在 要 提前 到 五 月， 所以 工作 要 加快。|běnlái shì liù yuè, xiànzài yào tíqián dào wǔ yuè, suǒyǐ gōngzuò yào jiākuài.|Vốn là tháng sáu, giờ phải đẩy lên tháng năm, nên phải tăng tốc công việc.",
     "A|时间 这么 短， 我 怕 质量 会 低于 标准。|shíjiān zhème duǎn, wǒ pà zhìliàng huì dīyú biāozhǔn.|Thời gian ngắn thế này, em sợ chất lượng thấp hơn tiêu chuẩn.",
     "B|质量 不 能 降低， 这 是 公司 的 规定。 可以 增加 几 个 人。|zhìliàng bù néng jiàngdī, zhè shì gōngsī de guīdìng. kěyǐ zēngjiā jǐ ge rén.|Chất lượng không được giảm, đó là quy định của công ty. Có thể tăng thêm vài người.",
     "A|明白 了。 那 钱 呢？|míngbai le. nà qián ne?|Em hiểu rồi. Còn tiền thì sao ạ?",
     "B|基本上 没 问题。 不过， 这些 钱 只能 用于 研究， 不 能 用来 请客。|jīběnshàng méi wèntí. búguò, zhèxiē qián zhǐnéng yòngyú yánjiū, bù néng yònglái qǐngkè.|Về cơ bản không vấn đề gì. Có điều số tiền này chỉ được dùng cho nghiên cứu, không được dùng để mời khách.",
     "A|放心 吧， 实际 使用 了 多少， 我 每 周 都 会 写 清楚。|fàngxīn ba, shíjì shǐyòngle duōshao, wǒ měi zhōu dōu huì xiě qīngchu.|Anh yên tâm, thực tế dùng bao nhiêu tuần nào em cũng ghi rõ."
    ],
    "qs": [
     {
      "id": "b80-k1-c1",
      "q": "明天 的 会议 怎么样 了？|míngtiān de huìyì zěnmeyàng le?|Cuộc họp ngày mai thế nào?",
      "o": [
       "推迟 一 天|tuīchí yì tiān",
       "取消 了|qǔxiāo le",
       "提前 一 天|tíqián yì tiān"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2: 不取消，推迟一天.",
       "n": [
        "Dòng 2: 不取消.",
        "Đẩy sớm lên là việc ra mắt điện thoại (dòng 4)."
       ],
       "g": "取消 = hủy, 推迟 = lùi lại, 提前 = làm sớm lên."
      }
     },
     {
      "id": "b80-k1-c2",
      "q": "他们 什么 时候 推出 新 手机？|tāmen shénme shíhou tuīchū xīn shǒujī?|Khi nào họ ra mắt điện thoại mới?",
      "o": [
       "五 月|wǔ yuè",
       "六 月|liù yuè",
       "下 周|xià zhōu"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4: 本来是六月，现在要提前到五月.",
       "n": [
        "Đó là kế hoạch cũ.",
        "Bài không nói vậy."
       ],
       "g": "推出 = ra mắt. 加快 = tăng tốc."
      }
     },
     {
      "id": "b80-k1-c3",
      "q": "这些 钱 能 用来 做 什么？|zhèxiē qián néng yònglái zuò shénme?|Số tiền này được dùng làm gì?",
      "o": [
       "做 研究|zuò yánjiū",
       "请客|qǐngkè",
       "发 奖金|fā jiǎngjīn"
      ],
      "e": 7,
      "x": {
       "y": "Dòng 8: 只能用于研究.",
       "n": [
        "Dòng 8: 不能用来请客.",
        "Bài không nói vậy."
       ],
       "g": "用于 + mục đích = dùng cho…; 用来 + động từ = dùng để…."
      }
     }
    ]
   },
   {
    "id": "b80-k2",
    "t": "Việc buôn bán của cô",
    "hz": "阿姨的生意",
    "lines": [
     "|阿姨 在 学校 附近 开 了 一 家 小 店， 卖 早餐。|āyí zài xuéxiào fùjìn kāile yì jiā xiǎo diàn, mài zǎocān.|Cô tôi mở một cửa hàng nhỏ gần trường, bán đồ ăn sáng.",
     "|开始 的 时候， 她 的 生意 不如 对面 的 快餐 店。|kāishǐ de shíhou, tā de shēngyi bùrú duìmiàn de kuàicān diàn.|Lúc đầu việc buôn bán của cô không bằng quán ăn nhanh đối diện.",
     "|她 降低 了 价格， 但是 完全 没有 效果。|tā jiàngdīle jiàgé, dànshì wánquán méiyǒu xiàoguǒ.|Cô giảm giá, nhưng hoàn toàn không có hiệu quả.",
     "|后来， 她 常常 跟 顾客 进行 交流， 发现 学生 早上 都 没 时间 等。|hòulái, tā chángcháng gēn gùkè jìnxíng jiāoliú, fāxiàn xuésheng zǎoshang dōu méi shíjiān děng.|Về sau cô thường trò chuyện với khách, phát hiện sinh viên buổi sáng đều không có thời gian đợi.",
     "|于是 她 换 了 一 种 方式： 晚上 在 手机 上 订 早餐， 早上 来 了 就 能 拿 走。|yúshì tā huànle yì zhǒng fāngshì: wǎnshang zài shǒujī shang dìng zǎocān, zǎoshang láile jiù néng ná zǒu.|Thế là cô đổi cách làm: tối đặt bữa sáng trên điện thoại, sáng đến là lấy được ngay.",
     "|她 还 加强 了 管理， 每天 检查 食品 是否 新鲜。|tā hái jiāqiángle guǎnlǐ, měitiān jiǎnchá shípǐn shìfǒu xīnxiān.|Cô còn tăng cường quản lý, ngày nào cũng kiểm tra thực phẩm có tươi không.",
     "|半年 以后， 店 里 的 收入 增长 了 一 倍， 早餐 基本 每天 都 能 卖 完。|bànnián yǐhòu, diàn li de shōurù zēngzhǎngle yí bèi, zǎocān jīběn měitiān dōu néng mài wán.|Nửa năm sau, thu nhập của quán tăng gấp đôi, bữa sáng về cơ bản ngày nào cũng bán hết.",
     "|随着 经济 的 发展， 生活 方式 也 在 变化。 实际上， 做 生意 最 重要 的 是 知道 顾客 需要 什么。|suízhe jīngjì de fāzhǎn, shēnghuó fāngshì yě zài biànhuà. shíjìshàng, zuò shēngyi zuì zhòngyào de shì zhīdào gùkè xūyào shénme.|Kinh tế phát triển, lối sống cũng thay đổi. Thực ra buôn bán quan trọng nhất là biết khách cần gì."
    ],
    "qs": [
     {
      "id": "b80-k2-c1",
      "q": "降低 价格 以后， 生意 怎么样？|jiàngdī jiàgé yǐhòu, shēngyi zěnmeyàng?|Sau khi giảm giá, việc buôn bán thế nào?",
      "o": [
       "没有 变 好|méiyǒu biàn hǎo",
       "增长 了 一 倍|zēngzhǎngle yí bèi",
       "比 对面 好|bǐ duìmiàn hǎo"
      ],
      "e": 2,
      "x": {
       "y": "Dòng 3: 她降低了价格，但是完全没有效果.",
       "n": [
        "Đó là sau khi đổi cách làm (dòng 7).",
        "Dòng 2 nói không bằng quán đối diện."
       ],
       "g": "降低 = giảm, hạ. 完全 = hoàn toàn."
      }
     },
     {
      "id": "b80-k2-c2",
      "q": "学生 们 早上 有 什么 问题？|xuéshengmen zǎoshang yǒu shénme wèntí?|Buổi sáng sinh viên gặp vấn đề gì?",
      "o": [
       "没 时间 等|méi shíjiān děng",
       "没有 钱|méiyǒu qián",
       "不 想 吃 早餐|bù xiǎng chī zǎocān"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4: 发现学生早上都没时间等.",
       "n": [
        "Bài không nói vậy.",
        "Bài không nói vậy."
       ],
       "g": "进行交流 = tiến hành trao đổi (进行 + động từ hai âm tiết)."
      }
     },
     {
      "id": "b80-k2-c3",
      "q": "她 认为 做 生意 什么 最 重要？|tā rènwéi zuò shēngyi shénme zuì zhòngyào?|Cô cho rằng buôn bán điều gì quan trọng nhất?",
      "o": [
       "知道 顾客 需要 什么|zhīdào gùkè xūyào shénme",
       "价格 要 低|jiàgé yào dī",
       "店 要 大|diàn yào dà"
      ],
      "e": 7,
      "x": {
       "y": "Dòng 8: 做生意最重要的是知道顾客需要什么.",
       "n": [
        "Giảm giá không có hiệu quả (dòng 3).",
        "Quán của cô là quán nhỏ."
       ],
       "g": "实际上 = thực ra. 增长 = tăng trưởng, 增加 = tăng thêm. 基本 = về cơ bản."
      }
     }
    ]
   }
  ]
 },
 "81": {
  "texts": [
   {
    "id": "b81-k1",
    "t": "Ở sân bay",
    "hz": "在机场",
    "lines": [
     "A|您 好， 请问 去 北京 的 航班 在 哪儿 登机？|nín hǎo, qǐngwèn qù Běijīng de hángbān zài nǎr dēngjī?|Chào chị, cho hỏi chuyến bay đi Bắc Kinh lên máy bay ở đâu?",
     "B|请 先 去 大厅 左边 安检。 我 看 一下儿 您 的 护照。|qǐng xiān qù dàtīng zuǒbian ānjiǎn. wǒ kàn yíxiàr nín de hùzhào.|Mời anh qua kiểm tra an ninh ở bên trái đại sảnh trước. Cho tôi xem hộ chiếu của anh.",
     "A|给 您。 我 是 越南 国籍， 这 是 我 的 签证。|gěi nín. wǒ shì Yuènán guójí, zhè shì wǒ de qiānzhèng.|Đây ạ. Tôi quốc tịch Việt Nam, đây là visa của tôi.",
     "B|好 的。 行李 里 有 水 吗？ 有 的话， 请 把 水 喝 了。|hǎo de. xíngli li yǒu shuǐ ma? yǒu dehuà, qǐng bǎ shuǐ hē le.|Vâng. Trong hành lý có nước không? Nếu có thì mời anh uống hết đi.",
     "A|有 一点儿， 我 现在 就 喝。 我 还 要 在 南京 转机， 来得及 吗？|yǒu yìdiǎnr, wǒ xiànzài jiù hē. wǒ hái yào zài Nánjīng zhuǎnjī, láidejí ma?|Có một ít, tôi uống ngay đây. Tôi còn phải chuyển máy bay ở Nam Kinh, có kịp không?",
     "B|来得及。 您 的 飞机 下午 一 点 在 南京 降落， 三 点 再 起飞。|láidejí. nín de fēijī xiàwǔ yì diǎn zài Nánjīng jiàngluò, sān diǎn zài qǐfēi.|Kịp ạ. Máy bay của anh hạ cánh ở Nam Kinh lúc một giờ chiều, ba giờ mới bay tiếp.",
     "A|行李 要 取 出来 吗？|xíngli yào qǔ chūlai ma?|Có phải lấy hành lý ra không?",
     "B|不用， 会 送 到 北京。 请 从 三 号 入口 进， 并且 准备 好 您 的 机票。|búyòng, huì sòng dào Běijīng. qǐng cóng sān hào rùkǒu jìn, bìngqiě zhǔnbèi hǎo nín de jīpiào.|Không cần, sẽ được chuyển đến Bắc Kinh. Mời anh vào từ lối số ba, và chuẩn bị sẵn vé máy bay.",
     "A|谢谢！|xièxie!|Cảm ơn chị!",
     "B|祝 您 旅行 顺利！|zhù nín lǚxíng shùnlì!|Chúc anh chuyến đi thuận lợi!"
    ],
    "qs": [
     {
      "id": "b81-k1-c1",
      "q": "他 的 目的地 是 哪儿？|tā de mùdìdì shì nǎr?|Điểm đến của người này là đâu?",
      "o": [
       "北京|Běijīng",
       "南京|Nánjīng",
       "越南|Yuènán"
      ],
      "e": 0,
      "x": {
       "y": "Dòng 1: 去北京的航班在哪儿登机？",
       "n": [
        "Nam Kinh là nơi chuyển máy bay.",
        "Việt Nam là quốc tịch của người này."
       ],
       "g": "目的地 = điểm đến. 转机 = chuyển máy bay. 航班 = chuyến bay."
      }
     },
     {
      "id": "b81-k1-c2",
      "q": "安检 的 人 让 他 把 水 怎么样？|ānjiǎn de rén ràng tā bǎ shuǐ zěnmeyàng?|Nhân viên an ninh bảo người này làm gì với nước?",
      "o": [
       "喝 了|hē le",
       "扔 了|rēng le",
       "放 在 行李 里|fàng zài xíngli li"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4: 请把水喝了.",
       "n": [
        "Dòng 4 bảo uống hết.",
        "Nước không được để trong hành lý."
       ],
       "g": "把 + tân ngữ + động từ + 了: xử lý xong, hết."
      }
     },
     {
      "id": "b81-k1-c3",
      "q": "飞机 几 点 在 南京 降落？|fēijī jǐ diǎn zài Nánjīng jiàngluò?|Máy bay hạ cánh ở Nam Kinh lúc mấy giờ?",
      "o": [
       "下午 一 点|xiàwǔ yì diǎn",
       "下午 三 点|xiàwǔ sān diǎn",
       "上午 十 点|shàngwǔ shí diǎn"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6: 下午一点在南京降落，三点再起飞.",
       "n": [
        "Ba giờ là giờ bay tiếp.",
        "Bài không nói vậy."
       ],
       "g": "降落 = hạ cánh, 起飞 = cất cánh. 并且 = và, hơn nữa."
      }
     }
    ]
   },
   {
    "id": "b81-k2",
    "t": "Chuyến đi một mình",
    "hz": "一个人旅行",
    "lines": [
     "|去年 冬天， 我 第 一 次 一 个 人 外出 旅行， 目的地 是 一 座 小 城。|qùnián dōngtiān, wǒ dì yī cì yí ge rén wàichū lǚxíng, mùdìdì shì yí zuò xiǎo chéng.|Mùa đông năm ngoái, lần đầu tôi đi du lịch một mình, điểm đến là một thành phố nhỏ.",
     "|出行 以前， 我 在 网上 订 了 一 家 旅馆。|chūxíng yǐqián, wǒ zài wǎngshang dìngle yì jiā lǚguǎn.|Trước khi đi, tôi đặt một nhà nghỉ trên mạng.",
     "|国际 航班 晚点 了， 我 从 出口 出来 的 时候， 已经 是 夜 里 十 点。|guójì hángbān wǎndiǎn le, wǒ cóng chūkǒu chūlai de shíhou, yǐjīng shì yè li shí diǎn.|Chuyến bay quốc tế bị trễ, lúc tôi ra khỏi cửa đã là mười giờ đêm.",
     "|外面 下 着 大 雪， 别的 旅客 都 走 了， 我 却 找 不 到 车。|wàimiàn xiàzhe dà xuě, biéde lǚkè dōu zǒu le, wǒ què zhǎo bu dào chē.|Bên ngoài tuyết rơi dày, hành khách khác đều đi cả rồi, tôi lại không tìm được xe.",
     "|旅馆 经理 知道 以后， 开车 来 接 我， 我 终于 顺利 入住 了。|lǚguǎn jīnglǐ zhīdào yǐhòu, kāichē lái jiē wǒ, wǒ zhōngyú shùnlì rùzhù le.|Quản lý nhà nghỉ biết chuyện, lái xe đến đón, cuối cùng tôi cũng nhận phòng suôn sẻ.",
     "|第二 天， 我 的 护照 不见 了， 急 得 饭 也 吃 不 下。|dì'èr tiān, wǒ de hùzhào bújiàn le, jí de fàn yě chī bu xià.|Hôm sau hộ chiếu của tôi biến mất, tôi cuống đến mức không ăn nổi cơm.",
     "|经理 帮 我 给 使馆 打电话， 后来， 护照 在 我 的 大衣 里 找到 了！|jīnglǐ bāng wǒ gěi shǐguǎn dǎdiànhuà, hòulái, hùzhào zài wǒ de dàyī li zhǎodào le!|Quản lý giúp tôi gọi cho đại sứ quán, về sau thì tìm thấy hộ chiếu ngay trong áo khoác của tôi!",
     "|那 座 小 城 没有 首都 那么 大， 却 让 我 永远 难忘。|nà zuò xiǎo chéng méiyǒu shǒudū nàme dà, què ràng wǒ yǒngyuǎn nánwàng.|Thành phố nhỏ ấy không lớn bằng thủ đô, nhưng lại khiến tôi mãi không quên."
    ],
    "qs": [
     {
      "id": "b81-k2-c1",
      "q": "他 为什么 很 晚 才 出来？|tā wèishénme hěn wǎn cái chūlai?|Vì sao người này ra muộn?",
      "o": [
       "航班 晚点 了|hángbān wǎndiǎn le",
       "找 不 到 出口|zhǎo bu dào chūkǒu",
       "护照 不见 了|hùzhào bújiàn le"
      ],
      "e": 2,
      "x": {
       "y": "Dòng 3: 国际航班晚点了.",
       "n": [
        "Bài không nói vậy.",
        "Mất hộ chiếu là chuyện hôm sau."
       ],
       "g": "晚点 = trễ giờ (tàu, máy bay). 旅客 = hành khách."
      }
     },
     {
      "id": "b81-k2-c2",
      "q": "他 是 怎么 去 旅馆 的？|tā shì zěnme qù lǚguǎn de?|Người này đến nhà nghỉ bằng cách nào?",
      "o": [
       "经理 来 接 他|jīnglǐ lái jiē tā",
       "坐 出租车|zuò chūzūchē",
       "自己 走路|zìjǐ zǒulù"
      ],
      "e": 4,
      "x": {
       "y": "Dòng 5: 旅馆经理…开车来接我.",
       "n": [
        "Dòng 4 nói không tìm được xe.",
        "Bài không nói vậy."
       ],
       "g": "入住 = nhận phòng. 却 = lại, nhưng lại, đứng sau chủ ngữ."
      }
     },
     {
      "id": "b81-k2-c3",
      "q": "护照 最后 在 哪儿 找到 了？|hùzhào zuìhòu zài nǎr zhǎodào le?|Cuối cùng tìm thấy hộ chiếu ở đâu?",
      "o": [
       "大衣 里|dàyī li",
       "使馆|shǐguǎn",
       "飞机 上|fēijī shang"
      ],
      "e": 6,
      "x": {
       "y": "Dòng 7: 护照在我的大衣里找到了.",
       "n": [
        "Đại sứ quán chỉ là nơi gọi điện hỏi.",
        "Bài không nói vậy."
       ],
       "g": "使馆 = đại sứ quán. 急得… = cuống đến mức…."
      }
     }
    ]
   }
  ]
 },
 "82": {
  "texts": [
   {
    "id": "b82-k1",
    "t": "Tắc đường rồi",
    "hz": "又堵车了",
    "lines": [
     "A|前面 的 车 怎么 都 停 了？ 又 堵车 了！|qiánmiàn de chē zěnme dōu tíng le? yòu dǔchē le!|Sao xe phía trước dừng hết rồi? Lại tắc đường!",
     "B|好像 是。 十字路口 还有 交警。|hǎoxiàng shì. shízìlùkǒu háiyǒu jiāojǐng.|Hình như vậy. Ở ngã tư còn có cảnh sát giao thông.",
     "A|动车 六 点 开， 我 怕 赶 不 上。|dòngchē liù diǎn kāi, wǒ pà gǎn bu shang.|Tàu sáu giờ chạy, mình sợ không kịp.",
     "B|别 急， 我们 换 一 条 街道， 从 高速 走。|bié jí, wǒmen huàn yì tiáo jiēdào, cóng gāosù zǒu.|Đừng sốt ruột, chúng mình đổi đường khác, đi đường cao tốc.",
     "A|车 还有 油 吗？|chē háiyǒu yóu ma?|Xe còn xăng không?",
     "B|不 多 了。 前面 会 路过 一 个 加油站， 加油 只要 五 分钟。|bù duō le. qiánmiàn huì lùguò yí ge jiāyóuzhàn, jiāyóu zhǐyào wǔ fēnzhōng.|Không còn nhiều. Phía trước sẽ đi ngang một trạm xăng, đổ xăng chỉ mất năm phút.",
     "A|那 你 开 快 一点儿！|nà nǐ kāi kuài yìdiǎnr!|Thế cậu lái nhanh lên!",
     "B|不行， 在 高速 公路 上， 车速 也 不 能 超过 一 百 二 十 公里。|bùxíng, zài gāosù gōnglù shang, chēsù yě bù néng chāoguò yì bǎi èrshí gōnglǐ.|Không được, trên đường cao tốc tốc độ xe cũng không được vượt quá một trăm hai mươi ki-lô-mét.",
     "A|车站 好 停车 吗？|chēzhàn hǎo tíngchē ma?|Ở ga có dễ đỗ xe không?",
     "B|停车场 的 车位 很 多， 放心 吧， 一定 能 赶上！|tíngchēchǎng de chēwèi hěn duō, fàngxīn ba, yídìng néng gǎnshàng!|Bãi đỗ nhiều chỗ lắm, yên tâm, nhất định kịp!"
    ],
    "qs": [
     {
      "id": "b82-k1-c1",
      "q": "他们 要 去 哪儿？|tāmen yào qù nǎr?|Họ đang đi đâu?",
      "o": [
       "车站|chēzhàn",
       "机场|jīchǎng",
       "加油站|jiāyóuzhàn"
      ],
      "e": 2,
      "x": {
       "y": "Dòng 3: 动车六点开，我怕赶不上.",
       "n": [
        "Dòng 3 nói đi tàu, không đi máy bay.",
        "Chỉ ghé qua trên đường."
       ],
       "g": "赶上 = kịp, 赶不上 = không kịp. 动车 = tàu cao tốc loại D."
      }
     },
     {
      "id": "b82-k1-c2",
      "q": "他们 为什么 换 了 一 条 路？|tāmen wèishénme huànle yì tiáo lù?|Vì sao họ đổi đường?",
      "o": [
       "前面 堵车|qiánmiàn dǔchē",
       "车 没有 油 了|chē méiyǒu yóu le",
       "走 错 路 了|zǒu cuò lù le"
      ],
      "e": 0,
      "x": {
       "y": "Dòng 1 và 4: 又堵车了…我们换一条街道.",
       "n": [
        "Dòng 6 nói xăng còn, chỉ không nhiều.",
        "Bài không nói vậy."
       ],
       "g": "堵车 = tắc đường. 十字路口 = ngã tư. 交警 = cảnh sát giao thông."
      }
     },
     {
      "id": "b82-k1-c3",
      "q": "高速 公路 上， 车速 不 能 超过 多少？|gāosù gōnglù shang, chēsù bù néng chāoguò duōshao?|Trên đường cao tốc, tốc độ không được vượt quá bao nhiêu?",
      "o": [
       "一 百 二 十 公里|yì bǎi èrshí gōnglǐ",
       "一 百 公里|yì bǎi gōnglǐ",
       "六 十 公里|liùshí gōnglǐ"
      ],
      "e": 7,
      "x": {
       "y": "Dòng 8: 车速也不能超过一百二十公里.",
       "n": [
        "Bài nói một trăm hai mươi.",
        "Bài không nhắc đến con số này."
       ],
       "g": "车速 = tốc độ xe. 停车场 = bãi đỗ xe, 车位 = chỗ đỗ."
      }
     }
    ]
   },
   {
    "id": "b82-k2",
    "t": "Đường đi làm",
    "hz": "怎么去上班",
    "lines": [
     "|我 家 离 公司 十 五 公里， 上班 要 一 个 小时 左右。|wǒ jiā lí gōngsī shíwǔ gōnglǐ, shàngbān yào yí ge xiǎoshí zuǒyòu.|Nhà tôi cách công ty mười lăm ki-lô-mét, đi làm mất khoảng một tiếng.",
     "|以前 我 自己 开车， 但是 道路 上车 太 多， 到 了 公司 却 找 不 到 车位。|yǐqián wǒ zìjǐ kāichē, dànshì dàolù shàngchē tài duō, dàole gōngsī què zhǎo bu dào chēwèi.|Trước đây tôi tự lái xe, nhưng trên đường quá nhiều xe, đến công ty lại không tìm được chỗ đỗ.",
     "|后来 我 改 乘 地铁， 中间 要 换乘 一 次。|hòulái wǒ gǎi chéng dìtiě, zhōngjiān yào huànchéng yí cì.|Sau đó tôi chuyển sang đi tàu điện ngầm, giữa đường phải đổi tuyến một lần.",
     "|早上 乘客 很 多， 但是 地铁 又 快 又 准时。|zǎoshang chéngkè hěn duō, dànshì dìtiě yòu kuài yòu zhǔnshí.|Buổi sáng hành khách rất đông, nhưng tàu điện ngầm vừa nhanh vừa đúng giờ.",
     "|下雨 的 时候， 我 就 坐 公司 的 大巴， 在 小区 门口 上车。|xiàyǔ de shíhou, wǒ jiù zuò gōngsī de dàbā, zài xiǎoqū ménkǒu shàngchē.|Lúc trời mưa tôi đi xe buýt của công ty, lên xe ngay cổng khu nhà.",
     "|有 一 天 我 起 晚 了， 赶 到 地铁 站 的 时候， 车 刚 走， 只能 乘坐 出租车。|yǒu yì tiān wǒ qǐ wǎn le, gǎn dào dìtiě zhàn de shíhou, chē gāng zǒu, zhǐnéng chéngzuò chūzūchē.|Một hôm tôi dậy muộn, chạy đến ga thì tàu vừa đi, đành phải đi taxi.",
     "|同事 说： 买 一 辆 电动车 吧， 又 便宜 又 方便。|tóngshì shuō: mǎi yí liàng diàndòngchē ba, yòu piányi yòu fāngbiàn.|Đồng nghiệp nói: mua một chiếc xe điện đi, vừa rẻ vừa tiện.",
     "|我 觉得 他 说 得 对。 不过， 不管 怎么 去， 交通 安全 最 重要。|wǒ juéde tā shuō de duì. búguò, bùguǎn zěnme qù, jiāotōng ānquán zuì zhòngyào.|Tôi thấy anh ấy nói đúng. Có điều, dù đi bằng gì thì an toàn giao thông vẫn là quan trọng nhất."
    ],
    "qs": [
     {
      "id": "b82-k2-c1",
      "q": "他 为什么 不 自己 开车 了？|tā wèishénme bú zìjǐ kāichē le?|Vì sao người này không tự lái xe nữa?",
      "o": [
       "车 多， 也 没有 车位|chē duō, yě méiyǒu chēwèi",
       "车 坏 了|chē huài le",
       "不 会 开车|bú huì kāichē"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2: 道路上车太多，到了公司却找不到车位.",
       "n": [
        "Bài không nói xe hỏng.",
        "Trước đây vẫn tự lái."
       ],
       "g": "却 = lại, nhưng lại. 车位 = chỗ đỗ xe."
      }
     },
     {
      "id": "b82-k2-c2",
      "q": "下雨 的 时候 他 怎么 去 公司？|xiàyǔ de shíhou tā zěnme qù gōngsī?|Trời mưa người này đi làm bằng gì?",
      "o": [
       "坐 公司 的 大巴|zuò gōngsī de dàbā",
       "坐 出租车|zuò chūzūchē",
       "坐 地铁|zuò dìtiě"
      ],
      "e": 4,
      "x": {
       "y": "Dòng 5: 下雨的时候，我就坐公司的大巴.",
       "n": [
        "Đi taxi là hôm dậy muộn.",
        "Trời mưa thì đi xe buýt của công ty."
       ],
       "g": "乘 = 乘坐 = 坐 (văn viết). 换乘 = đổi tuyến."
      }
     },
     {
      "id": "b82-k2-c3",
      "q": "他 认为 什么 最 重要？|tā rènwéi shénme zuì zhòngyào?|Người này cho rằng điều gì quan trọng nhất?",
      "o": [
       "安全|ānquán",
       "便宜|piányi",
       "时间|shíjiān"
      ],
      "e": 7,
      "x": {
       "y": "Dòng 8: 不管怎么去，交通安全最重要.",
       "n": [
        "Rẻ là lời đồng nghiệp nói về xe điện.",
        "Bài không nói vậy."
       ],
       "g": "不管…，… = dù…. 赶到 = chạy (vội) đến."
      }
     }
    ]
   }
  ]
 },
 "83": {
  "texts": [
   {
    "id": "b83-k1",
    "t": "Trận bóng hôm qua",
    "hz": "昨天的比赛",
    "lines": [
     "A|昨天 的 排球 比赛 你 看 了 吗？|zuótiān de páiqiú bǐsài nǐ kàn le ma?|Trận bóng chuyền hôm qua cậu xem chưa?",
     "B|看 了！ 我们 学校 的 球队 赢 了。 那 场 比赛 太 精彩 了！|kàn le! wǒmen xuéxiào de qiúduì yíng le. nà chǎng bǐsài tài jīngcǎi le!|Xem rồi! Đội trường mình thắng. Trận đó hay quá!",
     "A|是 啊， 开始 的 时候 我们 连 输 两 次， 差点儿 就 没 希望 了。|shì a, kāishǐ de shíhou wǒmen lián shū liǎng cì, chàdiǎnr jiù méi xīwàng le.|Ừ, lúc đầu mình thua liền hai hiệp, suýt nữa thì hết hy vọng.",
     "B|后来， 教练 让 队长 休息， 换 上 了 一 个 新 队员。|hòulái, jiàoliàn ràng duìzhǎng xiūxi, huàn shangle yí ge xīn duìyuán.|Sau đó huấn luyện viên cho đội trưởng nghỉ, thay một cầu thủ mới vào.",
     "A|那个 队员 真 强！ 速度 快， 跳 得 也 高。|nàge duìyuán zhēn qiáng! sùdù kuài, tiào de yě gāo.|Cầu thủ đó mạnh thật! Tốc độ nhanh, bật cũng cao.",
     "B|最后， 我们 队 打败 了 去年 的 第 一 名， 赢得 了 奖金。|zuìhòu, wǒmen duì dǎbàile qùnián de dì yī míng, yíngdéle jiǎngjīn.|Cuối cùng đội mình đánh bại đội hạng nhất năm ngoái, giành được tiền thưởng.",
     "A|球迷 都 高兴 得 跳 起来 了。 今天 下午 去 打 乒乓球 吗？|qiúmí dōu gāoxìng de tiào qǐlai le. jīntiān xiàwǔ qù dǎ pīngpāngqiú ma?|Người hâm mộ vui đến nhảy cả lên. Chiều nay đi đánh bóng bàn không?",
     "B|我 有点儿 累， 你 打 你 的 吧， 我 在 旁边 看。|wǒ yǒudiǎnr lèi, nǐ dǎ nǐ de ba, wǒ zài pángbiān kàn.|Mình hơi mệt, cậu cứ đánh đi, mình ngồi bên cạnh xem."
    ],
    "qs": [
     {
      "id": "b83-k1-c1",
      "q": "比赛 开始 的 时候 怎么样？|bǐsài kāishǐ de shíhou zěnmeyàng?|Lúc đầu trận đấu thế nào?",
      "o": [
       "他们 输 了 两 次|tāmen shūle liǎng cì",
       "他们 一直 赢|tāmen yìzhí yíng",
       "队长 受伤 了|duìzhǎng shòushāng le"
      ],
      "e": 2,
      "x": {
       "y": "Dòng 3: 开始的时候我们连输两次.",
       "n": [
        "Dòng 3 nói thua liền hai hiệp.",
        "Đội trưởng chỉ được cho nghỉ."
       ],
       "g": "连 + động từ + số lần = … liên tiếp. 赢 = thắng, 输 = thua. 差点儿 = suýt."
      }
     },
     {
      "id": "b83-k1-c2",
      "q": "教练 做 了 什么？|jiàoliàn zuòle shénme?|Huấn luyện viên đã làm gì?",
      "o": [
       "换 上 了 新 队员|huàn shangle xīn duìyuán",
       "批评 了 队员|pīpíngle duìyuán",
       "自己 参加 比赛|zìjǐ cānjiā bǐsài"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4: 教练让队长休息，换上了一个新队员.",
       "n": [
        "Bài không nói vậy.",
        "Bài không nói vậy."
       ],
       "g": "教练 = huấn luyện viên. 队长 = đội trưởng, 队员 = thành viên đội."
      }
     },
     {
      "id": "b83-k1-c3",
      "q": "你 打 你 的 吧， 是 什么 意思？|nǐ dǎ nǐ de ba, shì shénme yìsi?|\"你打你的吧\" nghĩa là gì?",
      "o": [
       "你 自己 打， 我 不 打|nǐ zìjǐ dǎ, wǒ bù dǎ",
       "我们 一起 打|wǒmen yìqǐ dǎ",
       "你 别 打 了|nǐ bié dǎ le"
      ],
      "e": 7,
      "x": {
       "y": "Dòng 8: 我有点儿累，你打你的吧，我在旁边看.",
       "n": [
        "Người này nói mệt, chỉ ngồi xem.",
        "Người này không ngăn bạn chơi."
       ],
       "g": "你 + động từ + 你的 (吧) = cậu cứ… đi, đừng bận tâm đến tôi."
      }
     }
    ]
   },
   {
    "id": "b83-k2",
    "t": "Tập gym",
    "hz": "去健身房",
    "lines": [
     "|三 个 月 以前， 我 走 几 步 路 就 累， 上 三 楼 都 要 休息 一会儿。|sān ge yuè yǐqián, wǒ zǒu jǐ bù lù jiù lèi, shàng sān lóu dōu yào xiūxi yíhuìr.|Ba tháng trước, tôi đi vài bước đã mệt, lên tầng ba cũng phải nghỉ một lúc.",
     "|大夫 让 我 多 运动， 于是 我 去 了 健身房。|dàifu ràng wǒ duō yùndòng, yúshì wǒ qùle jiànshēnfáng.|Bác sĩ bảo tôi vận động nhiều hơn, thế là tôi đến phòng gym.",
     "|教练 先 教 我 跑步， 然后 教 我 举 重。|jiàoliàn xiān jiāo wǒ pǎobù, ránhòu jiāo wǒ jǔ zhòng.|Huấn luyện viên dạy tôi chạy bộ trước, rồi dạy tôi nâng tạ.",
     "|开始 的 时候， 五 公斤 我 都 举 不 起来， 有 一 次， 东西 掉 了 下来， 差点儿 受伤。|kāishǐ de shíhou, wǔ gōngjīn wǒ dōu jǔ bu qǐlai, yǒu yí cì, dōngxi diàole xiàlái, chàdiǎnr shòushāng.|Lúc đầu năm cân tôi cũng không nâng nổi, có lần tạ rơi xuống, suýt bị thương.",
     "|教练 说： 别 想 快速 变 强， 要 一 步 一 步 来。|jiàoliàn shuō: bié xiǎng kuàisù biàn qiáng, yào yí bù yi bù lái.|Huấn luyện viên nói: đừng mong mạnh lên nhanh chóng, phải từng bước một.",
     "|我 每 周 去 健身 三 次， 还 常常 拉 着 大明 一起 去。|wǒ měi zhōu qù jiànshēn sān cì, hái chángcháng lāzhe Dàmíng yìqǐ qù.|Mỗi tuần tôi đi tập ba buổi, còn hay kéo Đại Minh đi cùng.",
     "|现在 我 能 举 二 十 公斤 了， 跑步 的 速度 也 比 以前 快 多 了。|xiànzài wǒ néng jǔ èrshí gōngjīn le, pǎobù de sùdù yě bǐ yǐqián kuài duō le.|Bây giờ tôi nâng được hai mươi cân rồi, tốc độ chạy cũng nhanh hơn trước nhiều.",
     "|上 个 月， 我 加入 了 学校 的 排球 队， 第 一 场 比赛 就 赢 了！|shàng ge yuè, wǒ jiārùle xuéxiào de páiqiú duì, dì yī chǎng bǐsài jiù yíng le!|Tháng trước tôi gia nhập đội bóng chuyền của trường, trận đầu tiên đã thắng!"
    ],
    "qs": [
     {
      "id": "b83-k2-c1",
      "q": "他 为什么 去 健身房？|tā wèishénme qù jiànshēnfáng?|Vì sao người này đến phòng gym?",
      "o": [
       "大夫 让 他 多 运动|dàifu ràng tā duō yùndòng",
       "大明 让 他 去|Dàmíng ràng tā qù",
       "他 要 参加 比赛|tā yào cānjiā bǐsài"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2: 大夫让我多运动，于是我去了健身房.",
       "n": [
        "Người này kéo Đại Minh đi cùng.",
        "Tham gia đội bóng là chuyện sau này."
       ],
       "g": "健身 = tập thể hình, 健身房 = phòng gym."
      }
     },
     {
      "id": "b83-k2-c2",
      "q": "有 一 次 发生 了 什么？|yǒu yí cì fāshēngle shénme?|Có lần đã xảy ra chuyện gì?",
      "o": [
       "他 差点儿 受伤|tā chàdiǎnr shòushāng",
       "他 受伤 了|tā shòushāng le",
       "教练 生气 了|jiàoliàn shēngqì le"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4: 东西掉了下来，差点儿受伤.",
       "n": [
        "差点儿受伤 = suýt bị thương, thực tế không bị.",
        "Bài không nói vậy."
       ],
       "g": "差点儿 + việc không mong muốn = suýt… (nhưng không xảy ra). 掉 = rơi."
      }
     },
     {
      "id": "b83-k2-c3",
      "q": "教练 的 话 是 什么 意思？|jiàoliàn de huà shì shénme yìsi?|Lời huấn luyện viên có nghĩa là gì?",
      "o": [
       "要 慢 慢 提高|yào mànmàn tígāo",
       "要 走 着 来 健身房|yào zǒuzhe lái jiànshēnfáng",
       "要 快速 变 强|yào kuàisù biàn qiáng"
      ],
      "e": 4,
      "x": {
       "y": "Dòng 5: 要一步一步来.",
       "n": [
        "一步一步 ở đây nghĩa là từng bước, không phải đi bộ.",
        "Huấn luyện viên nói 别想快速变强."
       ],
       "g": "一步一步 = từng bước một. 拉着 + người = kéo ai theo."
      }
     }
    ]
   }
  ]
 },
 "84": {
  "texts": [
   {
    "id": "b84-k1",
    "t": "Xếp hàng mua bánh bao",
    "hz": "排队买包子",
    "lines": [
     "A|你 去 哪儿 了？ 你 的 手机 响 了 好 几 次。|nǐ qù nǎr le? nǐ de shǒujī xiǎngle hǎo jǐ cì.|Cậu đi đâu thế? Điện thoại cậu reo mấy lần rồi.",
     "B|我 去 楼下 排队 买 包子 了， 连 手机 都 忘 了 带。|wǒ qù lóuxià páiduì mǎi bāozi le, lián shǒujī dōu wàngle dài.|Mình xuống nhà xếp hàng mua bánh bao, đến điện thoại cũng quên mang.",
     "A|好 香！ 我 一 闻 就 知道 是 肉 包子。|hǎo xiāng! wǒ yì wén jiù zhīdào shì ròu bāozi.|Thơm quá! Mình ngửi cái là biết bánh bao thịt.",
     "B|给 你 留 了 三 个， 路上 我 吃 了 两 个， 盒子 快 空 了。|gěi nǐ liúle sān ge, lùshang wǒ chīle liǎng ge, hézi kuài kōng le.|Để phần cậu ba cái, trên đường mình ăn hai cái, hộp sắp hết rồi.",
     "A|谢谢！ 我 给 你 倒 杯 茶。|xièxie! wǒ gěi nǐ dào bēi chá.|Cảm ơn cậu! Để mình rót cho cậu cốc trà.",
     "B|别 倒 太 满， 小心 流 出来。|bié dào tài mǎn, xiǎoxīn liú chūlai.|Đừng rót đầy quá, cẩn thận tràn ra.",
     "A|这个 包子 怎么 压 坏 了？|zhège bāozi zěnme yā huài le?|Cái bánh bao này sao bị bẹp thế?",
     "B|没关系， 还 能 吃。 下午 你 陪 我 去 一 趟 体育馆 吧。|méiguānxi, hái néng chī. xiàwǔ nǐ péi wǒ qù yí tàng tǐyùguǎn ba.|Không sao, vẫn ăn được. Chiều cậu đi với mình một chuyến đến nhà thi đấu nhé.",
     "A|去 干什么？|qù gànshénme?|Đến làm gì?",
     "B|学 功夫！ 昨天 老师 表扬 我 动作 做 得 好。|xué gōngfu! zuótiān lǎoshī biǎoyáng wǒ dòngzuò zuò de hǎo.|Học kung fu! Hôm qua thầy khen mình làm động tác tốt.",
     "A|真 巧， 我 也 想 学！|zhēn qiǎo, wǒ yě xiǎng xué!|Trùng hợp thật, mình cũng muốn học!"
    ],
    "qs": [
     {
      "id": "b84-k1-c1",
      "q": "他 为什么 没 接 电话？|tā wèishénme méi jiē diànhuà?|Vì sao người này không nghe điện thoại?",
      "o": [
       "没 带 手机|méi dài shǒujī",
       "手机 坏 了|shǒujī huài le",
       "在 学 功夫|zài xué gōngfu"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2: 连手机都忘了带.",
       "n": [
        "Điện thoại vẫn reo.",
        "Học kung fu là hôm qua và chiều nay."
       ],
       "g": "连…都/也… = đến… cũng…. 排队 = xếp hàng."
      }
     },
     {
      "id": "b84-k1-c2",
      "q": "他 给 朋友 留 了 几 个 包子？|tā gěi péngyou liúle jǐ ge bāozi?|Người này để phần bạn mấy cái bánh bao?",
      "o": [
       "三 个|sān ge",
       "两 个|liǎng ge",
       "五 个|wǔ ge"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4: 给你留了三个.",
       "n": [
        "Hai cái là số đã ăn trên đường.",
        "Năm là tổng số."
       ],
       "g": "留 = để lại, để phần. 空 (kōng) = trống."
      }
     },
     {
      "id": "b84-k1-c3",
      "q": "下午 他们 要 去 做 什么？|xiàwǔ tāmen yào qù zuò shénme?|Buổi chiều họ sẽ làm gì?",
      "o": [
       "学 功夫|xué gōngfu",
       "买 包子|mǎi bāozi",
       "喝 茶|hē chá"
      ],
      "e": 9,
      "x": {
       "y": "Dòng 8–10: 下午你陪我去一趟体育馆吧…学功夫.",
       "n": [
        "Bánh bao đã mua rồi.",
        "Họ đang uống trà lúc nói chuyện."
       ],
       "g": "趟 = chuyến (lượt đi và về). 表扬 + người + lý do: 表扬我动作做得好."
      }
     }
    ]
   },
   {
    "id": "b84-k2",
    "t": "Thầy dạy kung fu",
    "hz": "功夫老师",
    "lines": [
     "|教 我们 功夫 的 老师 六 十 多 岁 了， 头发 全 白 了， 眼睛 却 很 亮。|jiāo wǒmen gōngfu de lǎoshī liùshí duō suì le, tóufa quán bái le, yǎnjing què hěn liàng.|Thầy dạy kung fu của chúng tôi ngoài sáu mươi tuổi, tóc bạc trắng, nhưng mắt rất sáng.",
     "|他 生 在 一 个 小 村， 从小 跟 爷爷 练 功夫。|tā shēng zài yí ge xiǎo cūn, cóngxiǎo gēn yéye liàn gōngfu.|Thầy sinh ra ở một ngôi làng nhỏ, từ bé tập võ với ông nội.",
     "|上课 的 时候， 我们 排 好 队， 他 一 个 一 个 地 检查 动作。|shàngkè de shíhou, wǒmen pái hǎo duì, tā yí ge yi ge de jiǎnchá dòngzuò.|Trong giờ học, chúng tôi xếp hàng ngay ngắn, thầy kiểm tra động tác từng người.",
     "|他 轻 轻 一 转， 就 能 跳 得 很 高， 我们 却 连 站 都 站 不 住。|tā qīng qīng yì zhuǎn, jiù néng tiào de hěn gāo, wǒmen què lián zhàn dōu zhàn bu zhù.|Thầy khẽ xoay người là bật lên rất cao, còn chúng tôi đến đứng cũng không vững.",
     "|有 一 次， 他 指 着 我 的 腿， 指出 我 的 问题： 你 不 缺少 力气， 缺 的 是 耐心。|yǒu yí cì, tā zhǐzhe wǒ de tuǐ, zhǐchū wǒ de wèntí: nǐ bù quēshǎo lìqi, quē de shì nàixīn.|Có lần thầy chỉ vào chân tôi, nói rõ vấn đề của tôi: em không thiếu sức, cái em thiếu là kiên nhẫn.",
     "|开始 有 二 十 个 学生， 后来 只 剩 下 八 个 人。|kāishǐ yǒu èrshí ge xuésheng, hòulái zhǐ shèng xià bā ge rén.|Lúc đầu có hai mươi học trò, sau chỉ còn lại tám người.",
     "|留下 的 人， 每 次 都 练 得 全身 流 汗。|liúxià de rén, měi cì dōu liàn de quánshēn liú hàn.|Những người ở lại, buổi nào cũng tập đến mồ hôi chảy khắp người.",
     "|老师 说： 功夫 是 活 的， 不 能 只 学 动作， 还 要 学 做 人。|lǎoshī shuō: gōngfu shì huó de, bù néng zhǐ xué dòngzuò, hái yào xué zuò rén.|Thầy nói: võ là thứ sống động, không thể chỉ học động tác, còn phải học làm người."
    ],
    "qs": [
     {
      "id": "b84-k2-c1",
      "q": "老师 是 跟 谁 学 的 功夫？|lǎoshī shì gēn shéi xué de gōngfu?|Thầy học võ với ai?",
      "o": [
       "爷爷|yéye",
       "父亲|fùqīn",
       "学校 的 教练|xuéxiào de jiàoliàn"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2: 从小跟爷爷练功夫.",
       "n": [
        "Dòng 2 nói học với ông nội.",
        "Bài không nói vậy."
       ],
       "g": "生在 + nơi = sinh ra ở…. 从小 = từ nhỏ."
      }
     },
     {
      "id": "b84-k2-c2",
      "q": "老师 认为 他 缺少 什么？|lǎoshī rènwéi tā quēshǎo shénme?|Thầy cho rằng người này thiếu gì?",
      "o": [
       "耐心|nàixīn",
       "力气|lìqi",
       "时间|shíjiān"
      ],
      "e": 4,
      "x": {
       "y": "Dòng 5: 缺的是耐心.",
       "n": [
        "Dòng 5: 你不缺少力气.",
        "Bài không nói vậy."
       ],
       "g": "缺 = 缺少 = thiếu. 指 = chỉ (bằng tay), 指出 = chỉ ra."
      }
     },
     {
      "id": "b84-k2-c3",
      "q": "后来 还有 多少 学生？|hòulái háiyǒu duōshao xuésheng?|Về sau còn bao nhiêu học trò?",
      "o": [
       "八 个|bā ge",
       "二 十 个|èrshí ge",
       "十 二 个|shí'èr ge"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6: 开始有二十个学生，后来只剩下八个人.",
       "n": [
        "Hai mươi là số lúc đầu.",
        "Mười hai là số người bỏ học."
       ],
       "g": "剩下 = còn lại. 留下 = ở lại. 流汗 = chảy mồ hôi."
      }
     }
    ]
   }
  ]
 },
 "85": {
  "texts": [
   {
    "id": "b85-k1",
    "t": "Chiếc máy tính biết nói",
    "hz": "会说话的电脑",
    "lines": [
     "A|前方 就是 科学 楼， 今天 可以 免费 参观。|qiánfāng jiùshì kēxué lóu, jīntiān kěyǐ miǎnfèi cānguān.|Phía trước là tòa nhà khoa học, hôm nay được tham quan miễn phí.",
     "B|这么 多 人！ 他们 在 看 什么？|zhème duō rén! tāmen zài kàn shénme?|Đông người thế! Họ đang xem gì vậy?",
     "A|一 台 会 说话 的 电脑， 特别 吸引 孩子。|yì tái huì shuōhuà de diànnǎo, tèbié xīyǐn háizi.|Một chiếc máy tính biết nói, cực kỳ thu hút trẻ con.",
     "B|它 到底 能 做 什么？|tā dàodǐ néng zuò shénme?|Rốt cuộc nó làm được gì?",
     "A|你 问 它 问题， 它 马上 发出 声音， 回答 得 很 详细。|nǐ wèn tā wèntí, tā mǎshàng fāchū shēngyīn, huídá de hěn xiángxì.|Cậu hỏi nó, nó phát ra tiếng ngay, trả lời rất chi tiết.",
     "B|它 怎么 会 知道 答案 呢？|tā zěnme huì zhīdào dá'àn ne?|Sao nó lại biết câu trả lời nhỉ?",
     "A|这个 很 复杂， 我 也 说 不 清楚。 你 看， 下面 的 介绍 分为 三 个 部分。|zhège hěn fùzá, wǒ yě shuō bu qīngchu. nǐ kàn, xiàmiàn de jièshào fēnwéi sān ge bùfen.|Cái này phức tạp lắm, mình cũng không nói rõ được. Cậu xem, phần giới thiệu bên dưới chia làm ba phần.",
     "B|字 写 得 这么 小， 老人 看 着 很 不便。|zì xiě de zhème xiǎo, lǎorén kànzhe hěn búbiàn.|Chữ viết nhỏ thế này, người già đọc rất bất tiện.",
     "A|旁边 还有 大 字 的， 便于 老人 看。|pángbiān háiyǒu dà zì de, biànyú lǎorén kàn.|Bên cạnh còn có bản chữ to, tiện cho người già xem.",
     "B|现在 的 科技 发展 得 真 快！|xiànzài de kējì fāzhǎn de zhēn kuài!|Khoa học kỹ thuật bây giờ phát triển nhanh thật!"
    ],
    "qs": [
     {
      "id": "b85-k1-c1",
      "q": "什么 东西 特别 吸引 孩子？|shénme dōngxi tèbié xīyǐn háizi?|Thứ gì đặc biệt thu hút trẻ con?",
      "o": [
       "会 说话 的 电脑|huì shuōhuà de diànnǎo",
       "大 字 的 介绍|dà zì de jièshào",
       "科学 楼 的 图片|kēxué lóu de túpiàn"
      ],
      "e": 2,
      "x": {
       "y": "Dòng 3: 一台会说话的电脑，特别吸引孩子.",
       "n": [
        "Bản chữ to là để người già xem.",
        "Bài không nhắc đến tranh ảnh."
       ],
       "g": "台 là lượng từ cho máy móc. 吸引 = thu hút."
      }
     },
     {
      "id": "b85-k1-c2",
      "q": "那 台 电脑 回答 得 怎么样？|nà tái diànnǎo huídá de zěnmeyàng?|Chiếc máy tính trả lời thế nào?",
      "o": [
       "很 详细|hěn xiángxì",
       "很 慢|hěn màn",
       "常常 答 错|chángcháng dá cuò"
      ],
      "e": 4,
      "x": {
       "y": "Dòng 5: 它马上发出声音，回答得很详细.",
       "n": [
        "Dòng 5: 马上发出声音.",
        "Bài không nói vậy."
       ],
       "g": "详细 = chi tiết. 发出 = phát ra."
      }
     },
     {
      "id": "b85-k1-c3",
      "q": "为什么 还有 大 字 的 介绍？|wèishénme háiyǒu dà zì de jièshào?|Vì sao còn có bản giới thiệu chữ to?",
      "o": [
       "便于 老人 看|biànyú lǎorén kàn",
       "孩子 喜欢|háizi xǐhuan",
       "小 字 的 丢 了|xiǎo zì de diū le"
      ],
      "e": 8,
      "x": {
       "y": "Dòng 9: 旁边还有大字的，便于老人看.",
       "n": [
        "Bài nói tiện cho người già.",
        "Bản chữ nhỏ vẫn còn đó."
       ],
       "g": "便于 + động từ = tiện cho việc…. 不便 = bất tiện. 分为 = chia thành."
      }
     }
    ]
   },
   {
    "id": "b85-k2",
    "t": "Điện thoại và xã hội",
    "hz": "手机和社会",
    "lines": [
     "|进入 二 十 一 世纪 以后， 手机 出现 在 每 个 人 的 生活 里。|jìnrù èrshíyī shìjì yǐhòu, shǒujī chūxiàn zài měi ge rén de shēnghuó li.|Bước sang thế kỷ hai mươi mốt, điện thoại di động xuất hiện trong cuộc sống của mọi người.",
     "|提到 手机， 大家 都 说 它 方便。|tídào shǒujī, dàjiā dōu shuō tā fāngbiàn.|Nhắc đến điện thoại, ai cũng nói nó tiện.",
     "|然而， 它 也 产生 了 一些 新 问题。|rán'ér, tā yě chǎnshēngle yìxiē xīn wèntí.|Thế nhưng nó cũng nảy sinh một số vấn đề mới.",
     "|面对 眼前 的 家人， 有的 人 却 一直 看 手机。|miànduì yǎnqián de jiārén, yǒude rén què yìzhí kàn shǒujī.|Đối diện với người nhà ngay trước mắt, có người lại chỉ chăm chăm nhìn điện thoại.",
     "|这 引起 了 社会 的 关注： 到底 是 人 在 用 手机， 还是 手机 在 用 人？|zhè yǐnqǐle shèhuì de guānzhù: dàodǐ shì rén zài yòng shǒujī, háishi shǒujī zài yòng rén?|Điều này khiến xã hội quan tâm: rốt cuộc là người dùng điện thoại, hay điện thoại dùng người?",
     "|有的 学校 想 了 一 个 有效 的 办法： 上课 以前， 学生 把 手机 放 进 一 个 大 盒子 里。|yǒude xuéxiào xiǎngle yí ge yǒuxiào de bànfǎ: shàngkè yǐqián, xuésheng bǎ shǒujī fàng jìn yí ge dà hézi li.|Có trường nghĩ ra một cách hiệu quả: trước giờ học, học sinh bỏ điện thoại vào một cái hộp to.",
     "|下课 以后， 同学 们 一起 聊天儿、 学习 艺术、 了解 不同 民族 的 文化。|xiàkè yǐhòu, tóngxuémen yìqǐ liáotiānr, xuéxí yìshù, liǎojiě bùtóng mínzú de wénhuà.|Sau giờ học, các bạn cùng trò chuyện, học nghệ thuật, tìm hiểu văn hóa các dân tộc.",
     "|老师 说： 手机， 能 少 看 一 分钟 是 一 分钟。|lǎoshī shuō: shǒujī, néng shǎo kàn yì fēnzhōng shì yì fēnzhōng.|Thầy cô nói: điện thoại, bớt xem được phút nào hay phút ấy."
    ],
    "qs": [
     {
      "id": "b85-k2-c1",
      "q": "有的 人 面对 家人 的 时候 怎么样？|yǒude rén miànduì jiārén de shíhou zěnmeyàng?|Có người khi ở trước mặt người nhà thì thế nào?",
      "o": [
       "一直 看 手机|yìzhí kàn shǒujī",
       "一起 聊天儿|yìqǐ liáotiānr",
       "总是 生气|zǒngshì shēngqì"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4: 面对眼前的家人，有的人却一直看手机.",
       "n": [
        "Đó là học sinh sau giờ học (dòng 7).",
        "Bài không nói vậy."
       ],
       "g": "面对 = đối mặt với. 眼前 = trước mắt. 然而 = tuy nhiên (văn viết)."
      }
     },
     {
      "id": "b85-k2-c2",
      "q": "学校 想 了 什么 办法？|xuéxiào xiǎngle shénme bànfǎ?|Nhà trường nghĩ ra cách gì?",
      "o": [
       "把 手机 放 进 盒子 里|bǎ shǒujī fàng jìn hézi li",
       "不 让 学生 买 手机|bú ràng xuésheng mǎi shǒujī",
       "上课 用 手机 学习|shàngkè yòng shǒujī xuéxí"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6: 上课以前，学生把手机放进一个大盒子里.",
       "n": [
        "Bài không cấm mua.",
        "Học sinh cất điện thoại trước giờ học."
       ],
       "g": "有效 = có hiệu quả."
      }
     },
     {
      "id": "b85-k2-c3",
      "q": "老师 的 话 是 什么 意思？|lǎoshī de huà shì shénme yìsi?|Lời thầy cô có nghĩa là gì?",
      "o": [
       "少 看 手机|shǎo kàn shǒujī",
       "每天 只 看 一 分钟|měitiān zhǐ kàn yì fēnzhōng",
       "不 能 用 手机|bù néng yòng shǒujī"
      ],
      "e": 7,
      "x": {
       "y": "Dòng 8: 能少看一分钟是一分钟.",
       "n": [
        "能…一分钟是一分钟 nghĩa là được phút nào hay phút ấy.",
        "Thầy cô nói bớt xem, không cấm hẳn."
       ],
       "g": "能 + động từ + 一X是一X = được… nào hay… ấy."
      }
     }
    ]
   }
  ]
 },
 "86": {
  "texts": [
   {
    "id": "b86-k1",
    "t": "Phát thanh pháp luật",
    "hz": "法律广播",
    "lines": [
     "A|各位 听众， 大家 好！ 欢迎 收听 法律 广播。 今天 我们 请 来 了 李 律师。|gèwèi tīngzhòng, dàjiā hǎo! huānyíng shōutīng fǎlǜ guǎngbō. jīntiān wǒmen qǐng láile Lǐ lǜshī.|Kính chào quý thính giả! Chào mừng quý vị nghe chương trình phát thanh pháp luật. Hôm nay chúng tôi mời được luật sư Lý.",
     "B|大家 好！|dàjiā hǎo!|Xin chào mọi người!",
     "A|有 听众 问： 在 餐厅 吃饭， 发现 食物 不 卫生， 怎么办？|yǒu tīngzhòng wèn: zài cāntīng chīfàn, fāxiàn shíwù bú wèishēng, zěnmebàn?|Có thính giả hỏi: ăn ở nhà hàng, phát hiện đồ ăn không vệ sinh thì làm thế nào?",
     "B|首先， 把 食物 留下， 拍照， 然后 直接 找 餐厅 经理。|shǒuxiān, bǎ shíwù liúxià, pāizhào, ránhòu zhíjiē zhǎo cāntīng jīnglǐ.|Trước hết, giữ lại đồ ăn, chụp ảnh, rồi trực tiếp tìm quản lý nhà hàng.",
     "A|要是 经理 不管 呢？|yàoshi jīnglǐ bùguǎn ne?|Nếu quản lý mặc kệ thì sao?",
     "B|那 就 给 有关 部门 打电话， 他们 会 来 调查。|nà jiù gěi yǒuguān bùmén dǎdiànhuà, tāmen huì lái diàochá.|Thì gọi điện cho cơ quan có liên quan, họ sẽ đến điều tra.",
     "A|很 多 人 怕 麻烦， 不 是 什么 都 不 说， 就是 以后 不 去 了。|hěn duō rén pà máfan, bú shì shénme dōu bù shuō, jiùshì yǐhòu bú qù le.|Nhiều người ngại phiền, không im lặng thì cũng là từ đó không đến nữa.",
     "B|这样 做 不够。 法律 保护 每 一 个 人， 我们 怎么 能 不用 呢？|zhèyàng zuò búgòu. fǎlǜ bǎohù měi yí ge rén, wǒmen zěnme néng búyòng ne?|Làm vậy chưa đủ. Pháp luật bảo vệ mọi người, sao chúng ta lại không dùng chứ?",
     "A|您 说 得 对。 现在 我们 播放 一 段 音乐， 请 大家 不要 离开。|nín shuō de duì. xiànzài wǒmen bōfàng yí duàn yīnyuè, qǐng dàjiā búyào líkāi.|Ông nói đúng. Bây giờ chúng tôi phát một đoạn nhạc, mời quý vị đừng rời đi."
    ],
    "qs": [
     {
      "id": "b86-k1-c1",
      "q": "发现 食物 不 卫生， 首先 应该 怎么 做？|fāxiàn shíwù bú wèishēng, shǒuxiān yīnggāi zěnme zuò?|Phát hiện đồ ăn không vệ sinh, trước hết nên làm gì?",
      "o": [
       "留下 食物， 拍照|liúxià shíwù, pāizhào",
       "把 食物 扔 了|bǎ shíwù rēng le",
       "马上 离开|mǎshàng líkāi"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4: 首先，把食物留下，拍照.",
       "n": [
        "Luật sư bảo giữ lại.",
        "Bỏ đi thì chưa đủ (dòng 8)."
       ],
       "g": "直接 = trực tiếp. 卫生 = vệ sinh."
      }
     },
     {
      "id": "b86-k1-c2",
      "q": "经理 不管 的话， 可以 找 谁？|jīnglǐ bùguǎn dehuà, kěyǐ zhǎo shéi?|Quản lý mặc kệ thì có thể tìm ai?",
      "o": [
       "有关 部门|yǒuguān bùmén",
       "餐厅 的 厨师|cāntīng de chúshī",
       "广播 的 听众|guǎngbō de tīngzhòng"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6: 给有关部门打电话，他们会来调查.",
       "n": [
        "Bài không nói vậy.",
        "Thính giả là người hỏi."
       ],
       "g": "有关部门 = cơ quan có liên quan. 调查 = điều tra."
      }
     },
     {
      "id": "b86-k1-c3",
      "q": "李 律师 是 什么 意思？|Lǐ lǜshī shì shénme yìsi?|Ý luật sư Lý là gì?",
      "o": [
       "应该 用 法律|yīnggāi yòng fǎlǜ",
       "不 应该 用 法律|bù yīnggāi yòng fǎlǜ",
       "不 去 那 家 餐厅 就 行|bú qù nà jiā cāntīng jiù xíng"
      ],
      "e": 7,
      "x": {
       "y": "Dòng 8: 我们怎么能不用呢？ nghĩa là nên dùng.",
       "n": [
        "怎么能不用呢？ là câu hỏi tu từ, ý là phải dùng.",
        "Dòng 8 nói làm vậy chưa đủ."
       ],
       "g": "Câu hỏi tu từ 怎么能不…呢 = nhất định phải…. 不是…，就是… = không… thì cũng…."
      }
     }
    ]
   },
   {
    "id": "b86-k2",
    "t": "Đêm cháy",
    "hz": "小区着火了",
    "lines": [
     "|上 个 月， 我们 小区 着火 了， 正好 是 夜 里 两 点。|shàng ge yuè, wǒmen xiǎoqū zháohuǒ le, zhènghǎo shì yè li liǎng diǎn.|Tháng trước khu nhà tôi bị cháy, đúng lúc hai giờ đêm.",
     "|电梯 不 能 正常 使用， 大家 只好 走 楼梯。|diàntī bù néng zhèngcháng shǐyòng, dàjiā zhǐhǎo zǒu lóutī.|Thang máy không dùng được bình thường, mọi người đành đi cầu thang bộ.",
     "|有 一 位 老人 走路 有 困难， 两 个 小伙子 就 背 他 下 楼。|yǒu yí wèi lǎorén zǒulù yǒu kùnnan, liǎng ge xiǎohuǒzi jiù bēi tā xià lóu.|Có một ông cụ đi lại khó khăn, hai chàng trai cõng ông xuống.",
     "|警察 很 快 就 来 查看 情况， 调查 原因。|jǐngchá hěn kuài jiù lái chákàn qíngkuàng, diàochá yuányīn.|Cảnh sát nhanh chóng đến kiểm tra tình hình, điều tra nguyên nhân.",
     "|原来， 有 人 把 电动车 停 在 楼 里， 车 着火 了。|yuánlái, yǒu rén bǎ diàndòngchē tíng zài lóu li, chē zháohuǒ le.|Hóa ra có người để xe điện trong tòa nhà, xe bốc cháy.",
     "|在 公共 的 地方 乱 停 电动车， 不但 危险， 法律 也 是 禁止 的。|zài gōnggòng de dìfang luàn tíng diàndòngchē, búdàn wēixiǎn, fǎlǜ yě shì jìnzhǐ de.|Để xe điện bừa bãi ở nơi công cộng không những nguy hiểm mà pháp luật cũng cấm.",
     "|警察 说： 谁 不 想 安全 呢？ 可是， 不 注意 的 人 实在 太 多 了。|jǐngchá shuō: shéi bù xiǎng ānquán ne? kěshì, bú zhùyì de rén shízài tài duō le.|Cảnh sát nói: ai mà không muốn an toàn? Thế nhưng người không để ý thực sự quá nhiều.",
     "|从 那 以后， 小区 每 个 月 都 有 安全 活动， 教 大家 查找 危险。|cóng nà yǐhòu, xiǎoqū měi ge yuè dōu yǒu ānquán huódòng, jiāo dàjiā cházhǎo wēixiǎn.|Từ đó, tháng nào khu nhà cũng có hoạt động an toàn, dạy mọi người tìm ra chỗ nguy hiểm.",
     "|这些 知识， 我们 确实 应该 好好 学 一 学。|zhèxiē zhīshi, wǒmen quèshí yīnggāi hǎohǎo xué yi xué.|Những kiến thức này, chúng ta quả thật nên học cho kỹ."
    ],
    "qs": [
     {
      "id": "b86-k2-c1",
      "q": "大家 为什么 走 楼梯？|dàjiā wèishénme zǒu lóutī?|Vì sao mọi người đi cầu thang bộ?",
      "o": [
       "电梯 不 能 用|diàntī bù néng yòng",
       "走 楼梯 更 快|zǒu lóutī gèng kuài",
       "楼 不 高|lóu bù gāo"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2: 电梯不能正常使用，大家只好走楼梯.",
       "n": [
        "Bài không nói vậy.",
        "Bài không nói vậy."
       ],
       "g": "只好 = đành phải. 正常 = bình thường. 正好 = đúng lúc."
      }
     },
     {
      "id": "b86-k2-c2",
      "q": "为什么 会 着火？|wèishénme huì zháohuǒ?|Vì sao xảy ra cháy?",
      "o": [
       "有 人 把 电动车 停 在 楼 里|yǒu rén bǎ diàndòngchē tíng zài lóu li",
       "有 人 在 家里 吸 烟|yǒu rén zài jiālǐ xī yān",
       "有 人 在 楼下 烤 肉|yǒu rén zài lóuxià kǎo ròu"
      ],
      "e": 4,
      "x": {
       "y": "Dòng 5: 有人把电动车停在楼里，车着火了.",
       "n": [
        "Bài không nói vậy.",
        "Bài không nói vậy."
       ],
       "g": "着火 = bốc cháy. 原来 = hóa ra."
      }
     },
     {
      "id": "b86-k2-c3",
      "q": "谁 不 想 安全 呢， 这 句 话 是 什么 意思？|shéi bù xiǎng ānquán ne, zhè jù huà shì shénme yìsi?|\"谁不想安全呢\" nghĩa là gì?",
      "o": [
       "大家 都 想 安全|dàjiā dōu xiǎng ānquán",
       "没有 人 想 安全|méiyǒu rén xiǎng ānquán",
       "有的 人 不 想 安全|yǒude rén bù xiǎng ānquán"
      ],
      "e": 6,
      "x": {
       "y": "Dòng 7: 谁不想安全呢？ = ai cũng muốn an toàn.",
       "n": [
        "Câu hỏi tu từ, nghĩa ngược lại.",
        "Câu này nói ai cũng muốn."
       ],
       "g": "谁不…呢？ = ai mà chẳng…. 实在 = thực sự. 确实 = quả thật."
      }
     }
    ]
   }
  ]
 },
 "87": {
  "texts": [
   {
    "id": "b87-k1",
    "t": "Tối qua xem Kinh kịch",
    "hz": "著名的演员",
    "lines": [
     "A|昨天 的 京剧， 你 感觉 怎么样？|zuótiān de jīngjù, nǐ gǎnjué zěnmeyàng?|Vở Kinh kịch hôm qua cậu cảm thấy thế nào?",
     "B|棒 极 了！ 尤其 是 那 位 女 演员， 唱 得 太 好 了。|bàng jí le! yóuqí shì nà wèi nǚ yǎnyuán, chàng de tài hǎo le.|Tuyệt vời! Nhất là nữ diễn viên đó, hát hay quá.",
     "A|她 很 著名， 每 年 都 去 各地 演出。|tā hěn zhùmíng, měi nián dōu qù gèdì yǎnchū.|Cô ấy rất nổi tiếng, năm nào cũng đi diễn khắp nơi.",
     "B|听说 她 六 岁 就 开始 学， 每天 早上 五 点 起床， 多么 辛苦 啊！|tīngshuō tā liù suì jiù kāishǐ xué, měitiān zǎoshang wǔ diǎn qǐchuáng, duōme xīnkǔ a!|Nghe nói sáu tuổi cô ấy đã bắt đầu học, ngày nào cũng dậy lúc năm giờ sáng, vất vả biết bao!",
     "A|是 啊， 要是 我， 我 可 不 敢 保证 能 坚持。|shì a, yàoshi wǒ, wǒ kě bù gǎn bǎozhèng néng jiānchí.|Ừ, phải mình thì mình không dám chắc là kiên trì được.",
     "B|我 也 是， 稍微 早 起 一会儿 就 觉得 困。|wǒ yě shì, shāowēi zǎo qǐ yíhuìr jiù juéde kùn.|Mình cũng thế, dậy sớm hơn một chút là thấy buồn ngủ.",
     "A|演出 以后， 我 还 跟 她 聊 了 几 句， 她 十分 友好。|yǎnchū yǐhòu, wǒ hái gēn tā liáole jǐ jù, tā shífēn yǒuhǎo.|Sau buổi diễn mình còn nói chuyện với cô ấy mấy câu, cô ấy rất thân thiện.",
     "B|你 真 敢！ 她 说 了 什么？|nǐ zhēn gǎn! tā shuōle shénme?|Cậu dám thật! Cô ấy nói gì?",
     "A|她 说， 各 人 有 各 人 的 路， 喜欢 就 别 放弃。|tā shuō, gè rén yǒu gè rén de lù, xǐhuan jiù bié fàngqì.|Cô ấy nói, mỗi người có con đường của mình, thích thì đừng từ bỏ."
    ],
    "qs": [
     {
      "id": "b87-k1-c1",
      "q": "昨天 的 京剧 怎么样？|zuótiān de jīngjù zěnmeyàng?|Vở Kinh kịch hôm qua thế nào?",
      "o": [
       "非常 好|fēicháng hǎo",
       "有点儿 无聊|yǒudiǎnr wúliáo",
       "时间 太 长|shíjiān tài cháng"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2: 棒极了！",
       "n": [
        "Dòng 2 khen tuyệt vời.",
        "Bài không nói vậy."
       ],
       "g": "Tính từ + 极了 = cực kỳ…. 棒 = giỏi, tuyệt. 尤其是 = nhất là."
      }
     },
     {
      "id": "b87-k1-c2",
      "q": "那 位 演员 什么 时候 开始 学 京剧？|nà wèi yǎnyuán shénme shíhou kāishǐ xué jīngjù?|Nữ diễn viên bắt đầu học Kinh kịch khi nào?",
      "o": [
       "六 岁|liù suì",
       "五 岁|wǔ suì",
       "大学 毕业 以后|dàxué bìyè yǐhòu"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4: 她六岁就开始学.",
       "n": [
        "Năm là giờ thức dậy.",
        "Dòng 4 nói sáu tuổi."
       ],
       "g": "辛苦 = vất vả. 多么…啊 = biết bao…."
      }
     },
     {
      "id": "b87-k1-c3",
      "q": "她 对 他 说 了 什么？|tā duì tā shuōle shénme?|Cô ấy nói gì với người này?",
      "o": [
       "喜欢 就 别 放弃|xǐhuan jiù bié fàngqì",
       "要 每天 早 起|yào měitiān zǎo qǐ",
       "不要 学 京剧|búyào xué jīngjù"
      ],
      "e": 8,
      "x": {
       "y": "Dòng 9: 各人有各人的路，喜欢就别放弃.",
       "n": [
        "Dậy sớm là chuyện của cô ấy, không phải lời khuyên.",
        "Bài không nói vậy."
       ],
       "g": "各…有各…的… = mỗi… có… riêng. 敢 = dám. 保证 = cam đoan."
      }
     }
    ]
   },
   {
    "id": "b87-k2",
    "t": "Đồng nghiệp của tôi",
    "hz": "我的同事们",
    "lines": [
     "|我们 公司 里， 有着 来自 各地 的 人。|wǒmen gōngsī li, yǒuzhe láizì gèdì de rén.|Công ty tôi có người từ khắp nơi đến.",
     "|小 李 算 数字 算 得 特别 准， 各个 部门 都 请 他 帮忙。|Xiǎo Lǐ suàn shùzì suàn de tèbié zhǔn, gègè bùmén dōu qǐng tā bāngmáng.|Tiểu Lý tính toán rất chuẩn, các bộ phận đều nhờ cậu ấy giúp.",
     "|老张 十分 有趣， 讲 什么 都 能 让 人 笑， 这样 的 人 很 少见。|LǎoZhāng shífēn yǒuqù, jiǎng shénme dōu néng ràng rén xiào, zhèyàng de rén hěn shǎojiàn.|Lão Trương rất thú vị, kể gì cũng làm người ta cười, người như vậy hiếm thấy.",
     "|我 刚 来 的 时候， 大家 下班 以后 各 走 各 的， 不 怎么 聊天儿。|wǒ gāng lái de shíhou, dàjiā xiàbān yǐhòu gè zǒu gè de, bù zěnme liáotiānr.|Lúc tôi mới đến, tan làm là ai đi đường nấy, chẳng mấy khi trò chuyện.",
     "|后来， 我们 发现 了 一 个 共同 的 爱好： 做 菜。|hòulái, wǒmen fāxiànle yí ge gòngtóng de àihào: zuò cài.|Về sau chúng tôi phát hiện một sở thích chung: nấu ăn.",
     "|每 周 五， 每 个 人 都 带 一 个 家乡 的 菜， 菜 稍 辣 一点儿、 稍 咸 一点儿 都 没关系。|měi zhōu wǔ, měi ge rén dōu dài yí ge jiāxiāng de cài, cài shāo là yìdiǎnr, shāo xián yìdiǎnr dōu méiguānxi.|Thứ sáu hằng tuần, mỗi người mang một món quê mình, hơi cay một chút, hơi mặn một chút cũng không sao.",
     "|吃 着 各种 味道 的 菜， 我 感受 到 了 家 的 温度。|chīzhe gèzhǒng wèidào de cài, wǒ gǎnshòu dàole jiā de wēndù.|Ăn những món đủ mùi vị, tôi cảm nhận được hơi ấm gia đình.",
     "|现在， 我 更加 喜欢 这个 工作 了。|xiànzài, wǒ gèngjiā xǐhuan zhège gōngzuò le.|Bây giờ tôi càng thích công việc này hơn."
    ],
    "qs": [
     {
      "id": "b87-k2-c1",
      "q": "小 李 有 什么 特点？|Xiǎo Lǐ yǒu shénme tèdiǎn?|Tiểu Lý có đặc điểm gì?",
      "o": [
       "算 得 很 准|suàn de hěn zhǔn",
       "很 幽默|hěn yōumò",
       "做 菜 最好|zuò cài zuìhǎo"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2: 小李算数字算得特别准.",
       "n": [
        "Người hài hước là lão Trương.",
        "Bài không nói vậy."
       ],
       "g": "准 = chính xác. 各个 = từng… một, các."
      }
     },
     {
      "id": "b87-k2-c2",
      "q": "刚 来 的 时候， 同事 们 下班 以后 怎么样？|gāng lái de shíhou, tóngshìmen xiàbān yǐhòu zěnmeyàng?|Lúc mới đến, đồng nghiệp tan làm thì thế nào?",
      "o": [
       "各 走 各 的|gè zǒu gè de",
       "一起 做 菜|yìqǐ zuò cài",
       "一起 去 喝 酒|yìqǐ qù hē jiǔ"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4: 大家下班以后各走各的.",
       "n": [
        "Đó là chuyện sau này.",
        "Bài không nói vậy."
       ],
       "g": "各 + động từ + 各的 = ai… việc nấy."
      }
     },
     {
      "id": "b87-k2-c3",
      "q": "每 周 五 他们 做 什么？|měi zhōu wǔ tāmen zuò shénme?|Thứ sáu hằng tuần họ làm gì?",
      "o": [
       "一起 吃 家乡 的 菜|yìqǐ chī jiāxiāng de cài",
       "一起 回 家乡|yìqǐ huí jiāxiāng",
       "一起 去 餐厅|yìqǐ qù cāntīng"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6: 每周五，每个人都带一个家乡的菜.",
       "n": [
        "Mỗi người mang món quê nhà đến.",
        "Món ăn do mọi người tự mang."
       ],
       "g": "稍 = 稍微 = hơi. 共同 = chung. 感受到 = cảm nhận được."
      }
     }
    ]
   }
  ]
 },
 "88": {
  "texts": [
   {
    "id": "b88-k1",
    "t": "Lên lịch hoạt động",
    "hz": "安排活动",
    "lines": [
     "A|活动 的 内容 都 列 出来 了 吗？|huódòng de nèiróng dōu liè chūlai le ma?|Nội dung hoạt động đã liệt kê hết chưa?",
     "B|嗯， 列 好 了， 一共 八 项， 你 看 一 遍。|ǹg, liè hǎo le, yígòng bā xiàng, nǐ kàn yí biàn.|Ừ, liệt kê xong rồi, tất cả tám mục, cậu xem một lượt đi.",
     "A|活动 只有 两 个 小时， 八 项 恐怕 太 多 了。|huódòng zhǐyǒu liǎng ge xiǎoshí, bā xiàng kǒngpà tài duō le.|Hoạt động chỉ có hai tiếng, tám mục e là nhiều quá.",
     "B|那 就 减 两 项。 一 方面 时间 够， 另 一 方面 大家 也 不 累。|nà jiù jiǎn liǎng xiàng. yì fāngmiàn shíjiān gòu, lìng yì fāngmiàn dàjiā yě bú lèi.|Vậy bớt hai mục. Một mặt thời gian đủ, mặt khác mọi người cũng không mệt.",
     "A|按照 现有 的 人数， 一 间 教室 不够 坐。|ànzhào xiànyǒu de rénshù, yì jiān jiàoshì búgòu zuò.|Theo số người hiện có, một phòng học không đủ chỗ.",
     "B|我 另外 再 借 一 间。|wǒ lìngwài zài jiè yì jiān.|Mình mượn thêm một phòng khác.",
     "A|你 千万 要 提醒 大家， 参加 者 都 要 带 学生 证。|nǐ qiānwàn yào tíxǐng dàjiā, cānjiā zhě dōu yào dài xuésheng zhèng.|Cậu nhất định phải nhắc mọi người, người tham gia đều phải mang thẻ sinh viên.",
     "B|放心， 通知 里 都 写 了： 自 三 月 一 日 起 报名， 请 从 东 门 入 内。|fàngxīn, tōngzhī li dōu xiě le: zì sān yuè yí rì qǐ bàomíng, qǐng cóng dōng mén rù nèi.|Yên tâm, trong thông báo ghi cả rồi: đăng ký từ ngày một tháng ba, mời vào bằng cổng đông.",
     "A|校长 来 吗？|xiàozhǎng lái ma?|Hiệu trưởng có đến không?",
     "B|他 那 天 要 开会， 也许 来 不 了， 真 可惜！|tā nà tiān yào kāihuì, yěxǔ lái bu liǎo, zhēn kěxī!|Hôm đó thầy phải họp, có lẽ không đến được, tiếc thật!"
    ],
    "qs": [
     {
      "id": "b88-k1-c1",
      "q": "他们 最后 安排 几 项 内容？|tāmen zuìhòu ānpái jǐ xiàng nèiróng?|Cuối cùng họ sắp xếp mấy mục?",
      "o": [
       "六 项|liù xiàng",
       "八 项|bā xiàng",
       "两 项|liǎng xiàng"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 2 và 4: 一共八项…那就减两项, còn sáu mục.",
       "n": [
        "Tám mục là lúc đầu, sau đó bớt hai.",
        "Hai là số mục bị bớt."
       ],
       "g": "项 là lượng từ cho mục, hạng mục. 恐怕 = e rằng."
      }
     },
     {
      "id": "b88-k1-c2",
      "q": "为什么 要 再 借 一 间 教室？|wèishénme yào zài jiè yì jiān jiàoshì?|Vì sao phải mượn thêm một phòng học?",
      "o": [
       "人 太 多|rén tài duō",
       "教室 太 旧|jiàoshì tài jiù",
       "时间 不够|shíjiān búgòu"
      ],
      "e": 4,
      "x": {
       "y": "Dòng 5: 按照现有的人数，一间教室不够坐.",
       "n": [
        "Bài không nói vậy.",
        "Thời gian là lý do bớt mục."
       ],
       "g": "按照 = theo. 另外 = khác, thêm."
      }
     },
     {
      "id": "b88-k1-c3",
      "q": "校长 为什么 可能 不 来？|xiàozhǎng wèishénme kěnéng bù lái?|Vì sao hiệu trưởng có thể không đến?",
      "o": [
       "他 要 开会|tā yào kāihuì",
       "他 生病 了|tā shēngbìng le",
       "他 不 知道 这个 活动|tā bù zhīdào zhège huódòng"
      ],
      "e": 9,
      "x": {
       "y": "Dòng 10: 他那天要开会，也许来不了.",
       "n": [
        "Bài không nói vậy.",
        "Bài không nói vậy."
       ],
       "g": "也许 = có lẽ. 一方面…，另一方面… = một mặt…, mặt khác…. 者 = người (làm gì)."
      }
     }
    ]
   },
   {
    "id": "b88-k2",
    "t": "Phòng đọc của khu nhà",
    "hz": "小区里的图书室",
    "lines": [
     "|我们 小区 有 一 个 图 书 室， 自 去年 九 月 起， 每 个 人 都 可以 免费 借 书。|wǒmen xiǎoqū yǒu yí ge tú shū shì, zì qùnián jiǔ yuè qǐ, měi ge rén dōu kěyǐ miǎnfèi jiè shū.|Khu nhà tôi có một phòng đọc, từ tháng chín năm ngoái ai cũng được mượn sách miễn phí.",
     "|室 内 有 三 千 多 本 书， 内容 十分 多样。|shì nèi yǒu sān qiān duō běn shū, nèiróng shífēn duōyàng.|Trong phòng có hơn ba nghìn quyển sách, nội dung rất đa dạng.",
     "|按 规定， 每 个 人 一 次 能 借 三 本， 一 个 月 之 内 还。|àn guīdìng, měi ge rén yí cì néng jiè sān běn, yí ge yuè zhī nèi huán.|Theo quy định, mỗi người một lần được mượn ba quyển, trả trong vòng một tháng.",
     "|此外， 每 周 六 下午 还有 读书 活动。|cǐwài, měi zhōu liù xiàwǔ háiyǒu dúshū huódòng.|Ngoài ra, chiều thứ bảy hằng tuần còn có hoạt động đọc sách.",
     "|管理 图 书 室 的 王 奶奶 把 每 本 书 都 看 了 一 遍， 你 想 看 什么， 她 都 能 介绍。|guǎnlǐ tú shū shì de Wáng nǎinai bǎ měi běn shū dōu kànle yí biàn, nǐ xiǎng kàn shénme, tā dōu néng jièshào.|Bà Vương quản lý phòng đọc đã xem mỗi quyển một lượt, bạn muốn đọc gì bà đều giới thiệu được.",
     "|她 常 说： 读书 的 重要 性， 我 年轻 的 时候 不 懂， 老 了 才 明白。|tā cháng shuō: dúshū de zhòngyào xìng, wǒ niánqīng de shíhou bù dǒng, lǎole cái míngbai.|Bà hay nói: tầm quan trọng của việc đọc sách, hồi trẻ tôi không hiểu, già rồi mới thấu.",
     "|可惜， 图 书 室 晚上 不 开 门， 上班 的 人 来 不 了。|kěxī, tú shū shì wǎnshang bù kāi mén, shàngbān de rén lái bu liǎo.|Đáng tiếc phòng đọc buổi tối không mở cửa, người đi làm không đến được.",
     "|也许 有 一 天， 每 个 小区 都 会 有 这样 的 地方。|yěxǔ yǒu yì tiān, měi ge xiǎoqū dōu huì yǒu zhèyàng de dìfang.|Có lẽ một ngày nào đó, khu nhà nào cũng sẽ có một nơi như thế."
    ],
    "qs": [
     {
      "id": "b88-k2-c1",
      "q": "一 次 能 借 几 本 书？|yí cì néng jiè jǐ běn shū?|Một lần được mượn mấy quyển?",
      "o": [
       "三 本|sān běn",
       "一 本|yì běn",
       "九 本|jiǔ běn"
      ],
      "e": 2,
      "x": {
       "y": "Dòng 3: 每个人一次能借三本.",
       "n": [
        "Dòng 3 nói ba quyển.",
        "Chín là tháng bắt đầu mở (dòng 1)."
       ],
       "g": "按规定 = theo quy định. 还 đọc huán = trả. …之内 = trong vòng…."
      }
     },
     {
      "id": "b88-k2-c2",
      "q": "王 奶奶 为什么 什么 书 都 能 介绍？|Wáng nǎinai wèishénme shénme shū dōu néng jièshào?|Vì sao sách nào bà Vương cũng giới thiệu được?",
      "o": [
       "每 本 书 她 都 看 过|měi běn shū tā dōu kànguo",
       "她 是 老师|tā shì lǎoshī",
       "她 在 网上 查 过|tā zài wǎngshang cháguo"
      ],
      "e": 4,
      "x": {
       "y": "Dòng 5: 王奶奶把每本书都看了一遍.",
       "n": [
        "Bài không nói vậy.",
        "Bài không nói vậy."
       ],
       "g": "把 + tân ngữ + động từ + số lần: 把书看了一遍."
      }
     },
     {
      "id": "b88-k2-c3",
      "q": "图 书 室 有 什么 不 方便 的 地方？|tú shū shì yǒu shénme bù fāngbiàn de dìfang?|Phòng đọc có điểm gì bất tiện?",
      "o": [
       "晚上 不 开 门|wǎnshang bù kāi mén",
       "书 太 少|shū tài shǎo",
       "要 收费|yào shōufèi"
      ],
      "e": 6,
      "x": {
       "y": "Dòng 7: 可惜，图书室晚上不开门.",
       "n": [
        "Dòng 2 nói hơn ba nghìn quyển.",
        "Dòng 1 nói miễn phí."
       ],
       "g": "可惜 = đáng tiếc. 此外 = ngoài ra. 性 = tính: 重要性 = tầm quan trọng."
      }
     }
    ]
   }
  ]
 },
 "89": {
  "texts": [
   {
    "id": "b89-k1",
    "t": "Truyện lên phim",
    "hz": "小说和电视剧",
    "lines": [
     "A|你 看， 杂志 上 有 个 好 消息： 那 部 小说 要 拍 电视剧 了！|nǐ kàn, zázhì shang yǒu ge hǎo xiāoxi: nà bù xiǎoshuō yào pāi diànshìjù le!|Cậu xem này, trên tạp chí có tin vui: bộ tiểu thuyết đó sắp được dựng thành phim truyền hình!",
     "B|难道 是 我们 上课 时 读 过 的 那 部？|nándào shì wǒmen shàngkè shí dúguo de nà bù?|Chẳng lẽ là bộ chúng mình từng đọc trên lớp?",
     "A|对， 就是 那 部。 作者 还 要 在 电视剧 里 唱 一 首 歌。|duì, jiùshì nà bù. zuòzhě hái yào zài diànshìjù li chàng yì shǒu gē.|Đúng, chính là bộ đó. Tác giả còn sẽ hát một bài trong phim.",
     "B|真的 吗？ 不 会 是 广告 吧？|zhēnde ma? bú huì shì guǎnggào ba?|Thật không? Không phải quảng cáo đấy chứ?",
     "A|不 是， 是 一 篇 文章。 记者 跟 那 位 作家 谈 了 一 个 小时。|bú shì, shì yì piān wénzhāng. jìzhě gēn nà wèi zuòjiā tánle yí ge xiǎoshí.|Không, là một bài viết. Phóng viên đã nói chuyện với nhà văn đó một tiếng.",
     "B|他 的 作品 我 都 喜欢， 光 那 部 小说 我 就 看 了 三 遍！|tā de zuòpǐn wǒ dōu xǐhuan, guāng nà bù xiǎoshuō wǒ jiù kànle sān biàn!|Tác phẩm của ông ấy mình đều thích, chỉ riêng bộ tiểu thuyết đó mình đã đọc ba lần!",
     "A|我 也 是。|wǒ yě shì.|Mình cũng thế.",
     "B|时间 定 了 吗？ 什么 时候 能 看到？|shíjiān dìng le ma? shénme shíhou néng kàndào?|Đã định thời gian chưa? Khi nào xem được?",
     "A|还 没有， 说 不 定 是 明年 春天。|hái méiyǒu, shuō bu dìng shì míngnián chūntiān.|Chưa, không chừng là mùa xuân năm sau.",
     "B|那 时候， 我 就 待 在 家里， 哪儿 也 不 去！|nà shíhou, wǒ jiù dāi zài jiālǐ, nǎr yě bú qù!|Đến lúc đó mình sẽ ở lì trong nhà, chẳng đi đâu cả!"
    ],
    "qs": [
     {
      "id": "b89-k1-c1",
      "q": "杂志 上 有 什么 消息？|zázhì shang yǒu shénme xiāoxi?|Trên tạp chí có tin gì?",
      "o": [
       "小说 要 拍 电视剧|xiǎoshuō yào pāi diànshìjù",
       "作家 写 了 新 小说|zuòjiā xiěle xīn xiǎoshuō",
       "作家 要 来 学校|zuòjiā yào lái xuéxiào"
      ],
      "e": 0,
      "x": {
       "y": "Dòng 1: 那部小说要拍电视剧了.",
       "n": [
        "Bài nói về bộ tiểu thuyết đã đọc.",
        "Bài không nói vậy."
       ],
       "g": "拍电视剧 = quay phim truyền hình. 消息 = tin tức. 部 là lượng từ cho phim, truyện dài."
      }
     },
     {
      "id": "b89-k1-c2",
      "q": "那 部 小说 他 看 了 几 遍？|nà bù xiǎoshuō tā kànle jǐ biàn?|Bộ tiểu thuyết đó người này đọc mấy lần?",
      "o": [
       "三 遍|sān biàn",
       "一 遍|yí biàn",
       "没 看 过|méi kànguo"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6: 光那部小说我就看了三遍.",
       "n": [
        "Dòng 6 nói ba lần.",
        "Dòng 2 và 6 cho thấy đã đọc."
       ],
       "g": "光…就… = chỉ riêng… đã…. 作品 = tác phẩm."
      }
     },
     {
      "id": "b89-k1-c3",
      "q": "电视剧 什么 时候 能 看到？|diànshìjù shénme shíhou néng kàndào?|Khi nào xem được bộ phim?",
      "o": [
       "还 没 定|hái méi dìng",
       "今年 春天|jīnnián chūntiān",
       "下 个 月|xià ge yuè"
      ],
      "e": 8,
      "x": {
       "y": "Dòng 8–9: 时间定了吗？…还没有.",
       "n": [
        "Dòng 9 nói năm sau, và cũng chưa chắc.",
        "Bài không nói vậy."
       ],
       "g": "说不定 = không chừng. 难道…？ = chẳng lẽ…? 待 (dāi) = ở lại."
      }
     }
    ]
   },
   {
    "id": "b89-k2",
    "t": "Bài viết của tôi",
    "hz": "我的第一篇文章",
    "lines": [
     "|大学 的 时候， 我 给 一 家 杂志 写 过 一 篇 文章。|dàxué de shíhou, wǒ gěi yì jiā zázhì xiěguo yì piān wénzhāng.|Hồi đại học tôi từng viết một bài cho một tạp chí.",
     "|写 的 是 我 奶奶 和 她 画 的 一 幅 画。|xiě de shì wǒ nǎinai hé tā huà de yì fú huà.|Bài viết về bà nội tôi và một bức tranh bà vẽ.",
     "|画 上 有 一 道 门， 门 里 有 光， 奶奶 说 那 是 她 小时候 的 家。|huà shang yǒu yí dào mén, mén li yǒu guāng, nǎinai shuō nà shì tā xiǎoshíhou de jiā.|Trong tranh có một cánh cửa, trong cửa có ánh sáng, bà nói đó là ngôi nhà thời thơ ấu của bà.",
     "|文章 寄 出去 以后， 一直 没有 消息， 我 以为 失败 了。|wénzhāng jì chūqu yǐhòu, yìzhí méiyǒu xiāoxi, wǒ yǐwéi shībài le.|Gửi bài đi rồi mãi không có tin, tôi tưởng hỏng rồi.",
     "|一 个 月 以后， 我 忽然 收到 一 封 信， 他们 竟然 要 用 我 的 文章！|yí ge yuè yǐhòu, wǒ hūrán shōudào yì fēng xìn, tāmen jìngrán yào yòng wǒ de wénzhāng!|Một tháng sau tôi bỗng nhận được một bức thư, họ lại muốn dùng bài của tôi thật!",
     "|很 多 读者 给 我 写 信， 说 他们 看 的 时候 哭 了。|hěn duō dúzhě gěi wǒ xiě xìn, shuō tāmen kàn de shíhou kū le.|Nhiều độc giả viết thư cho tôi, nói họ đã khóc khi đọc.",
     "|有 一 位 读者 问 我： 你 为什么 不 当 一 名 作家 呢？|yǒu yí wèi dúzhě wèn wǒ: nǐ wèishénme bù dāng yì míng zuòjiā ne?|Có một độc giả hỏi tôi: sao bạn không làm nhà văn?",
     "|现在， 我 每天 都 写 一点儿。 只要 还有 一 个 读者， 我 就 会 写 下去。|xiànzài, wǒ měitiān dōu xiě yìdiǎnr. zhǐyào háiyǒu yí ge dúzhě, wǒ jiù huì xiě xiàqù.|Bây giờ ngày nào tôi cũng viết một chút. Chỉ cần còn một độc giả, tôi sẽ viết tiếp."
    ],
    "qs": [
     {
      "id": "b89-k2-c1",
      "q": "文章 写 的 是 什么？|wénzhāng xiě de shì shénme?|Bài viết nói về gì?",
      "o": [
       "奶奶 和 她 的 画|nǎinai hé tā de huà",
       "一 次 旅行|yí cì lǚxíng",
       "一 位 作家|yí wèi zuòjiā"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2: 写的是我奶奶和她画的一幅画.",
       "n": [
        "Bài không nói vậy.",
        "Nhà văn là gợi ý của độc giả."
       ],
       "g": "幅 là lượng từ cho tranh, 篇 cho bài viết, 道 cho cửa, tường."
      }
     },
     {
      "id": "b89-k2-c2",
      "q": "收到 信 的 时候， 他 觉得 怎么样？|shōudào xìn de shíhou, tā juéde zěnmeyàng?|Khi nhận được thư, người này thấy thế nào?",
      "o": [
       "没 想 到|méi xiǎng dào",
       "很 失望|hěn shīwàng",
       "早 就 知道|zǎo jiù zhīdào"
      ],
      "e": 4,
      "x": {
       "y": "Dòng 5: 他们竟然要用我的文章. 竟然 cho thấy bất ngờ.",
       "n": [
        "Thư báo tin vui.",
        "Trước đó tưởng đã thất bại (dòng 4)."
       ],
       "g": "竟然 = không ngờ lại…. 忽然 = bỗng nhiên."
      }
     },
     {
      "id": "b89-k2-c3",
      "q": "他 现在 怎么样？|tā xiànzài zěnmeyàng?|Bây giờ người này thế nào?",
      "o": [
       "每天 写 一点儿|měitiān xiě yìdiǎnr",
       "不 再 写 文章|bú zài xiě wénzhāng",
       "当 了 记者|dāngle jìzhě"
      ],
      "e": 7,
      "x": {
       "y": "Dòng 8: 我每天都写一点儿.",
       "n": [
        "Dòng 8 nói sẽ viết tiếp.",
        "Bài không nói vậy."
       ],
       "g": "Động từ + 下去 = tiếp tục…: 写下去."
      }
     }
    ]
   }
  ]
 },
 "90": {
  "texts": [
   {
    "id": "b90-k1",
    "t": "Đến muộn",
    "hz": "迟到了",
    "lines": [
     "A|你 怎么 这么 晚 才 来？ 我 差点儿 生气 了。|nǐ zěnme zhème wǎn cái lái? wǒ chàdiǎnr shēngqì le.|Sao giờ cậu mới đến? Mình suýt nổi giận rồi.",
     "B|对不起， 我 不 是 故意 的。 地铁 暂停 了， 我 只好 走 过来。|duìbuqǐ, wǒ bú shì gùyì de. dìtiě zàntíng le, wǒ zhǐhǎo zǒu guòlái.|Xin lỗi, mình không cố ý. Tàu điện ngầm tạm dừng, mình đành đi bộ đến.",
     "A|那 你 怎么 不 打电话？|nà nǐ zěnme bù dǎdiànhuà?|Thế sao cậu không gọi điện?",
     "B|打 了， 一直 打 不 通。|dǎ le, yìzhí dǎ bu tōng.|Gọi rồi, mãi không được.",
     "A|晚 就 晚 吧。 赶紧 进去， 理发 店 要 关 门 了。|wǎn jiù wǎn ba. gǎnjǐn jìnqu, lǐfà diàn yào guān mén le.|Muộn thì muộn vậy. Vào mau, tiệm cắt tóc sắp đóng cửa rồi.",
     "B|好。 理发 以后， 你 能 顺便 陪 我 去 交 电 费 吗？|hǎo. lǐfà yǐhòu, nǐ néng shùnbiàn péi wǒ qù jiāo diàn fèi ma?|Được. Cắt tóc xong, tiện thể cậu đi đóng tiền điện với mình được không?",
     "A|现在 手机 上 就 能 交， 省 时间。|xiànzài shǒujī shang jiù néng jiāo, shěng shíjiān.|Bây giờ đóng trên điện thoại là được, đỡ tốn thời gian.",
     "B|真的 吗？ 我 试 过 一 次， 没 成功。|zhēnde ma? wǒ shìguo yí cì, méi chénggōng.|Thật à? Mình thử một lần rồi mà không được.",
     "A|你 按 顺序 重新 填写 一 遍 就 行。 赶快 走 吧， 否则 真的 来不及 了！|nǐ àn shùnxù chóngxīn tiánxiě yí biàn jiù xíng. gǎnkuài zǒu ba, fǒuzé zhēnde láibují le!|Cậu điền lại từ đầu theo thứ tự là được. Đi nhanh thôi, không thì không kịp thật đấy!"
    ],
    "qs": [
     {
      "id": "b90-k1-c1",
      "q": "他 为什么 来 晚 了？|tā wèishénme lái wǎn le?|Vì sao người này đến muộn?",
      "o": [
       "地铁 暂停 了|dìtiě zàntíng le",
       "起 晚 了|qǐ wǎn le",
       "走 错 路 了|zǒu cuò lù le"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2: 地铁暂停了，我只好走过来.",
       "n": [
        "Bài không nói dậy muộn.",
        "Bài không nói đi nhầm."
       ],
       "g": "故意 = cố ý. 暂停 = tạm dừng. 只好 = đành phải."
      }
     },
     {
      "id": "b90-k1-c2",
      "q": "他们 先 去 哪儿？|tāmen xiān qù nǎr?|Họ đi đâu trước?",
      "o": [
       "理发 店|lǐfà diàn",
       "地铁 站|dìtiě zhàn",
       "银行|yínháng"
      ],
      "e": 4,
      "x": {
       "y": "Dòng 5: 赶紧进去，理发店要关门了.",
       "n": [
        "Người này vừa đi bộ từ đó đến.",
        "Bài không nhắc đến ngân hàng."
       ],
       "g": "赶紧 = 赶快 = nhanh lên, mau. X就X吧 = … thì… vậy (chấp nhận)."
      }
     },
     {
      "id": "b90-k1-c3",
      "q": "电 费 可以 怎么 交？|diàn fèi kěyǐ zěnme jiāo?|Có thể đóng tiền điện thế nào?",
      "o": [
       "在 手机 上 交|zài shǒujī shang jiāo",
       "去 理发 店 交|qù lǐfà diàn jiāo",
       "打电话 交|dǎdiànhuà jiāo"
      ],
      "e": 6,
      "x": {
       "y": "Dòng 7: 现在手机上就能交，省时间.",
       "n": [
        "Bài không nói vậy.",
        "Bài không nói vậy."
       ],
       "g": "交 = nộp, đóng. 省 = tiết kiệm (thời gian, tiền). 顺便 = tiện thể. 重新 = lại từ đầu."
      }
     }
    ]
   },
   {
    "id": "b90-k2",
    "t": "Một ngày bình thường",
    "hz": "普通的一天",
    "lines": [
     "|我 住 的 这个 区， 距离 学校 只有 两 公里。|wǒ zhù de zhège qū, jùlí xuéxiào zhǐyǒu liǎng gōnglǐ.|Khu tôi ở chỉ cách trường hai ki-lô-mét.",
     "|每天 早上， 我 先 量 一下儿 体重， 再 去 公园 跑步。|měitiān zǎoshang, wǒ xiān liáng yíxiàr tǐzhòng, zài qù gōngyuán pǎobù.|Sáng nào tôi cũng cân trước, rồi ra công viên chạy bộ.",
     "|秋天， 叶子 落 了 一 地， 空气 很 凉。|qiūtiān, yèzi luòle yì de, kōngqì hěn liáng.|Mùa thu, lá rụng đầy đất, không khí mát lạnh.",
     "|公园 旁边 有 一 条 小 街， 叫作 花 街， 街 上 的 小 店 普遍 开 门 很 早。|gōngyuán pángbiān yǒu yì tiáo xiǎo jiē, jiàozuò huā jiē, jiē shang de xiǎo diàn pǔbiàn kāi mén hěn zǎo.|Cạnh công viên có một con phố nhỏ tên là phố Hoa, các cửa hàng trên phố nhìn chung mở cửa rất sớm.",
     "|来 中国 四 年 了， 我 认识 了 来自 十 几 个 省 的 朋友。|lái Zhōngguó sì nián le, wǒ rènshile láizì shí jǐ ge shěng de péngyou.|Đến Trung Quốc bốn năm, tôi quen bạn bè từ mười mấy tỉnh.",
     "|有 人 说， 网上 的 朋友 都 是 假 的， 可是 大明 就是 我 在 网上 认识 的。|yǒu rén shuō, wǎngshang de péngyou dōu shì jiǎ de, kěshì Dàmíng jiùshì wǒ zài wǎngshang rènshi de.|Có người nói bạn trên mạng đều là giả, thế nhưng chính Đại Minh là người tôi quen trên mạng.",
     "|日常 生活 很 普通， 每天 三 分 之 一 的 时间 都 在 学习。|rìcháng shēnghuó hěn pǔtōng, měitiān sān fēn zhī yī de shíjiān dōu zài xuéxí.|Cuộc sống hằng ngày rất bình thường, mỗi ngày một phần ba thời gian là học.",
     "|有些 事 我 无法 改变， 但是 我 从来 没有 停止 努力。|yǒuxiē shì wǒ wúfǎ gǎibiàn, dànshì wǒ cónglái méiyǒu tíngzhǐ nǔlì.|Có những việc tôi không thể thay đổi, nhưng tôi chưa bao giờ ngừng cố gắng.",
     "|迟 一点儿 没关系， 每 一 天 都 可以 重新 开始。|chí yìdiǎnr méiguānxi, měi yì tiān dōu kěyǐ chóngxīn kāishǐ.|Muộn một chút cũng không sao, ngày nào cũng có thể bắt đầu lại."
    ],
    "qs": [
     {
      "id": "b90-k2-c1",
      "q": "他 每天 早上 先 做 什么？|tā měitiān zǎoshang xiān zuò shénme?|Mỗi sáng người này làm gì trước?",
      "o": [
       "量 体重|liáng tǐzhòng",
       "跑步|pǎobù",
       "吃 早饭|chī zǎofàn"
      ],
      "e": 1,
      "x": {
       "y": "Dòng 2: 我先量一下儿体重，再去公园跑步.",
       "n": [
        "Chạy bộ là việc làm sau: 再去公园跑步.",
        "Bài không nói vậy."
       ],
       "g": "量 (liáng) = đo, cân. 先…再… = trước… rồi…."
      }
     },
     {
      "id": "b90-k2-c2",
      "q": "花 街 的 小 店 怎么样？|huā jiē de xiǎo diàn zěnmeyàng?|Các cửa hàng ở phố Hoa thế nào?",
      "o": [
       "开 门 很 早|kāi mén hěn zǎo",
       "价格 很 高|jiàgé hěn gāo",
       "晚上 才 开 门|wǎnshang cái kāi mén"
      ],
      "e": 3,
      "x": {
       "y": "Dòng 4: 街上的小店普遍开门很早.",
       "n": [
        "Bài không nói vậy.",
        "Dòng 4 nói mở cửa rất sớm."
       ],
       "g": "普遍 = phổ biến, nhìn chung. 叫作 = gọi là. 距离 = cách."
      }
     },
     {
      "id": "b90-k2-c3",
      "q": "他 和 大明 是 怎么 认识 的？|tā hé Dàmíng shì zěnme rènshi de?|Người này và Đại Minh quen nhau thế nào?",
      "o": [
       "在 网上|zài wǎngshang",
       "在 公园|zài gōngyuán",
       "在 花 街|zài huā jiē"
      ],
      "e": 5,
      "x": {
       "y": "Dòng 6: 大明就是我在网上认识的.",
       "n": [
        "Công viên là nơi chạy bộ.",
        "Bài không nói vậy."
       ],
       "g": "假 (jiǎ) = giả, trái nghĩa 真. 无法 = không thể. 停止 = ngừng. 三分之一 = một phần ba."
      }
     }
    ]
   }
  ]
 }
};
