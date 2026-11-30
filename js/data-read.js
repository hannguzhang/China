/* Đoạn văn đọc hiểu (js/doc.js). Tự soạn cho web này, chỉ dùng từ trong danh sách cấp 1 (GF0025-2021).
   unit: bài nhỏ nhất đã dạy hết từ trong đoạn. lines: chữ|pinyin|nghĩa. qs: q câu hỏi, o lựa chọn (đúng đứng đầu), e câu chứa đáp án. */
window.READINGS = [
 {
  "id": "r13",
  "t": "Bạn của tôi",
  "hz": "我的朋友",
  "unit": 4,
  "lines": [
   "这 是 我 的 好 朋友。|zhè shì wǒ de hǎo péngyou.|Đây là bạn tốt của tôi.",
   "她 是 学生。|tā shì xuésheng.|Bạn ấy là học sinh.",
   "她 有 一 个 哥哥 和 一 个 妹妹。|tā yǒu yí ge gēge hé yí ge mèimei.|Bạn ấy có một anh trai và một em gái.",
   "哥哥 是 医生， 妹妹 八 岁。|gēge shì yīshēng, mèimei bā suì.|Anh trai là bác sĩ, em gái tám tuổi."
  ],
  "qs": [
   {
    "q": "她 有 几 个 哥哥？|tā yǒu jǐ ge gēge?|Bạn ấy có mấy anh trai?",
    "o": [
     "一 个|yí ge",
     "两 个|liǎng ge",
     "三 个|sān ge"
    ],
    "e": 2
   },
   {
    "q": "她 哥哥 是 老师 吗？|tā gēge shì lǎoshī ma?|Anh trai bạn ấy là giáo viên à?",
    "o": [
     "不 是， 是 医生|bú shì, shì yīshēng",
     "是 老师|shì lǎoshī",
     "不 是， 是 工人|bú shì, shì gōngrén"
    ],
    "e": 3
   },
   {
    "q": "她 妹妹 几 岁？|tā mèimei jǐ suì?|Em gái bạn ấy mấy tuổi?",
    "o": [
     "八 岁|bā suì",
     "六 岁|liù suì",
     "九 岁|jiǔ suì"
    ],
    "e": 3
   }
  ]
 },
 {
  "id": "r14",
  "t": "Bữa sáng",
  "hz": "吃早饭",
  "unit": 7,
  "lines": [
   "现在 是 早上 七 点。|xiànzài shì zǎoshang qī diǎn.|Bây giờ là bảy giờ sáng.",
   "我 吃 面包， 喝 牛奶。|wǒ chī miànbāo, hē niúnǎi.|Tôi ăn bánh mì, uống sữa.",
   "妈妈 吃 包子， 喝 茶。|māma chī bāozi, hē chá.|Mẹ ăn bánh bao, uống trà.",
   "包子 很 好吃。|bāozi hěn hǎochī.|Bánh bao rất ngon."
  ],
  "qs": [
   {
    "q": "现在 几 点？|xiànzài jǐ diǎn?|Bây giờ mấy giờ?",
    "o": [
     "七 点|qī diǎn",
     "八 点|bā diǎn",
     "十 点|shí diǎn"
    ],
    "e": 0
   },
   {
    "q": "妈妈 吃 什么？|māma chī shénme?|Mẹ ăn gì?",
    "o": [
     "包子|bāozi",
     "面包|miànbāo",
     "米饭|mǐfàn"
    ],
    "e": 2
   },
   {
    "q": "妈妈 喝 什么？|māma hē shénme?|Mẹ uống gì?",
    "o": [
     "茶|chá",
     "牛奶|niúnǎi",
     "水|shuǐ"
    ],
    "e": 2
   }
  ]
 },
 {
  "id": "r15",
  "t": "Trường của tôi",
  "hz": "我的学校",
  "unit": 11,
  "lines": [
   "我 是 大学生， 住 在 学校 里。|wǒ shì dàxuéshēng, zhù zài xuéxiào li.|Tôi là sinh viên, ở trong trường.",
   "我们 班 有 二十 个 学生。|wǒmen bān yǒu èrshí ge xuésheng.|Lớp chúng tôi có hai mươi sinh viên.",
   "教学楼 在 左边， 我 住 的 楼 在 右边。|jiàoxuélóu zài zuǒbian, wǒ zhù de lóu zài yòubian.|Tòa nhà dạy học ở bên trái, tòa nhà tôi ở nằm bên phải.",
   "上午 我 上课， 下午 我 在 房间 学习。|shàngwǔ wǒ shàngkè, xiàwǔ wǒ zài fángjiān xuéxí.|Buổi sáng tôi lên lớp, buổi chiều tôi học ở phòng."
  ],
  "qs": [
   {
    "q": "他们 班 有 多少 学生？|tāmen bān yǒu duōshao xuésheng?|Lớp họ có bao nhiêu sinh viên?",
    "o": [
     "二十 个|èrshí ge",
     "十 个|shí ge",
     "三十 个|sānshí ge"
    ],
    "e": 1
   },
   {
    "q": "教学楼 在 哪儿？|jiàoxuélóu zài nǎr?|Tòa nhà dạy học ở đâu?",
    "o": [
     "左边|zuǒbian",
     "右边|yòubian",
     "后边|hòubian"
    ],
    "e": 2
   },
   {
    "q": "他 下午 在 哪儿 学习？|tā xiàwǔ zài nǎr xuéxí?|Buổi chiều anh ấy học ở đâu?",
    "o": [
     "房间|fángjiān",
     "教学楼|jiàoxuélóu",
     "家里|jiālǐ"
    ],
    "e": 3
   }
  ]
 },
 {
  "id": "r2",
  "t": "Nhà tôi",
  "hz": "我的家",
  "unit": 16,
  "lines": [
   "我 家 有 五 口 人： 爸爸、 妈妈、 哥哥、 妹妹 和 我。|wǒ jiā yǒu wǔ kǒu rén: bàba, māma, gēge, mèimei hé wǒ.|Nhà tôi có năm người: bố, mẹ, anh trai, em gái và tôi.",
   "爸爸 是 医生， 妈妈 是 老师。|bàba shì yīshēng, māma shì lǎoshī.|Bố là bác sĩ, mẹ là giáo viên.",
   "哥哥 在 北京 工作， 妹妹 是 小学生。|gēge zài Běijīng gōngzuò, mèimei shì xiǎoxuéshēng.|Anh trai làm việc ở Bắc Kinh, em gái là học sinh tiểu học.",
   "今天 是 妈妈 的 生日， 哥哥 也 从 北京 回来 了。|jīntiān shì māma de shēngrì, gēge yě cóng Běijīng huílai le.|Hôm nay là sinh nhật mẹ, anh trai cũng từ Bắc Kinh về rồi."
  ],
  "qs": [
   {
    "q": "他 家 有 几 口 人？|tā jiā yǒu jǐ kǒu rén?|Nhà anh ấy có mấy người?",
    "o": [
     "五 口 人|wǔ kǒu rén",
     "四 口 人|sì kǒu rén",
     "三 口 人|sān kǒu rén"
    ],
    "e": 0
   },
   {
    "q": "妈妈 做 什么 工作？|māma zuò shénme gōngzuò?|Mẹ làm nghề gì?",
    "o": [
     "老师|lǎoshī",
     "医生|yīshēng",
     "工人|gōngrén"
    ],
    "e": 1
   },
   {
    "q": "哥哥 在 哪儿 工作？|gēge zài nǎr gōngzuò?|Anh trai làm việc ở đâu?",
    "o": [
     "北京|Běijīng",
     "医院|yīyuàn",
     "学校|xuéxiào"
    ],
    "e": 2
   },
   {
    "q": "今天 是 谁 的 生日？|jīntiān shì shéi de shēngrì?|Hôm nay là sinh nhật ai?",
    "o": [
     "妈妈|māma",
     "爸爸|bàba",
     "妹妹|mèimei"
    ],
    "e": 3
   }
  ]
 },
 {
  "id": "r5",
  "t": "Trời mưa",
  "hz": "下雨了",
  "unit": 19,
  "lines": [
   "今天 天气 不 好， 外边 下雨 了。|jīntiān tiānqì bù hǎo, wàibian xiàyǔ le.|Hôm nay thời tiết không tốt, bên ngoài mưa rồi.",
   "风 很 大， 也 很 冷。|fēng hěn dà, yě hěn lěng.|Gió rất to, trời cũng rất lạnh.",
   "我 不 想 出去， 在 家里 看 电影。|wǒ bù xiǎng chūqu, zài jiālǐ kàn diànyǐng.|Tôi không muốn ra ngoài, ở nhà xem phim.",
   "明天 天气 很 好， 我 要 跟 朋友 去 山 上 玩儿。|míngtiān tiānqì hěn hǎo, wǒ yào gēn péngyou qù shān shang wánr.|Ngày mai thời tiết đẹp, tôi sẽ cùng bạn lên núi chơi."
  ],
  "qs": [
   {
    "q": "今天 外边 冷 不 冷？|jīntiān wàibian lěng bu lěng?|Hôm nay bên ngoài có lạnh không?",
    "o": [
     "很 冷|hěn lěng",
     "不 冷|bù lěng",
     "很 热|hěn rè"
    ],
    "e": 1
   },
   {
    "q": "他 今天 做 什么？|tā jīntiān zuò shénme?|Hôm nay anh ấy làm gì?",
    "o": [
     "看 电影|kàn diànyǐng",
     "去 山 上 玩儿|qù shān shang wánr",
     "打球|dǎqiú"
    ],
    "e": 2
   },
   {
    "q": "明天 他 跟 谁 去 玩儿？|míngtiān tā gēn shéi qù wánr?|Ngày mai anh ấy đi chơi với ai?",
    "o": [
     "朋友|péngyou",
     "爸爸|bàba",
     "老师|lǎoshī"
    ],
    "e": 3
   }
  ]
 },
 {
  "id": "r7",
  "t": "Đi Bắc Kinh",
  "hz": "去北京",
  "unit": 19,
  "lines": [
   "后天 我 要 去 北京。|hòutiān wǒ yào qù Běijīng.|Ngày kia tôi sẽ đi Bắc Kinh.",
   "我 坐 飞机 去， 在 网上 买 了 机票。|wǒ zuò fēijī qù, zài wǎngshang mǎi le jīpiào.|Tôi đi máy bay, đã mua vé trên mạng.",
   "我 有 一 个 好 朋友 在 北京 学 中文。|wǒ yǒu yí ge hǎo péngyou zài Běijīng xué Zhōngwén.|Tôi có một người bạn tốt học tiếng Trung ở Bắc Kinh.",
   "他 说 他 在 机场 等 我。|tā shuō tā zài jīchǎng děng wǒ.|Bạn ấy nói sẽ đợi tôi ở sân bay.",
   "我们 要 去 很 多 地方 玩儿， 我 真 高兴！|wǒmen yào qù hěn duō dìfang wánr, wǒ zhēn gāoxìng!|Chúng tôi sẽ đi chơi nhiều nơi, tôi vui quá!"
  ],
  "qs": [
   {
    "q": "他 什么 时候 去 北京？|tā shénme shíhou qù Běijīng?|Khi nào anh ấy đi Bắc Kinh?",
    "o": [
     "后天|hòutiān",
     "明天|míngtiān",
     "今天|jīntiān"
    ],
    "e": 0
   },
   {
    "q": "他 怎么 去 北京？|tā zěnme qù Běijīng?|Anh ấy đi Bắc Kinh bằng gì?",
    "o": [
     "坐 飞机|zuò fēijī",
     "坐 火车|zuò huǒchē",
     "开车|kāichē"
    ],
    "e": 1
   },
   {
    "q": "他 朋友 在 北京 做 什么？|tā péngyou zài Běijīng zuò shénme?|Bạn anh ấy làm gì ở Bắc Kinh?",
    "o": [
     "学 中文|xué Zhōngwén",
     "看病|kànbìng",
     "开会|kāihuì"
    ],
    "e": 2
   },
   {
    "q": "朋友 在 哪儿 等 他？|péngyou zài nǎr děng tā?|Bạn đợi anh ấy ở đâu?",
    "o": [
     "机场|jīchǎng",
     "车站|chēzhàn",
     "饭店|fàndiàn"
    ],
    "e": 3
   }
  ]
 },
 {
  "id": "r10",
  "t": "Ngày chủ nhật",
  "hz": "星期天",
  "unit": 19,
  "lines": [
   "星期天 我 不 上班， 早上 九 点 起床。|xīngqītiān wǒ bú shàngbān, zǎoshang jiǔ diǎn qǐchuáng.|Chủ nhật tôi không đi làm, chín giờ sáng mới dậy.",
   "上午 我 在 家里 洗 衣服。|shàngwǔ wǒ zài jiālǐ xǐ yīfu.|Buổi sáng tôi ở nhà giặt quần áo.",
   "下午 我 跟 朋友 去 打球， 很 累， 也 很 高兴。|xiàwǔ wǒ gēn péngyou qù dǎqiú, hěn lèi, yě hěn gāoxìng.|Buổi chiều tôi cùng bạn đi chơi bóng, rất mệt, cũng rất vui.",
   "晚上 我 女朋友 来 我 家， 我们 一边 吃饭， 一边 看 电视。|wǎnshang wǒ nǚpéngyou lái wǒ jiā, wǒmen yìbiān chīfàn, yìbiān kàn diànshì.|Buổi tối bạn gái đến nhà tôi, chúng tôi vừa ăn cơm vừa xem ti vi."
  ],
  "qs": [
   {
    "q": "星期天 他 几 点 起床？|xīngqītiān tā jǐ diǎn qǐchuáng?|Chủ nhật anh ấy dậy lúc mấy giờ?",
    "o": [
     "九 点|jiǔ diǎn",
     "七 点|qī diǎn",
     "八 点|bā diǎn"
    ],
    "e": 0
   },
   {
    "q": "他 下午 做 什么？|tā xiàwǔ zuò shénme?|Buổi chiều anh ấy làm gì?",
    "o": [
     "打球|dǎqiú",
     "洗 衣服|xǐ yīfu",
     "看 电视|kàn diànshì"
    ],
    "e": 2
   },
   {
    "q": "晚上 谁 来 他 家？|wǎnshang shéi lái tā jiā?|Buổi tối ai đến nhà anh ấy?",
    "o": [
     "女朋友|nǚpéngyou",
     "老师|lǎoshī",
     "妈妈|māma"
    ],
    "e": 3
   }
  ]
 },
 {
  "id": "r1",
  "t": "Một ngày của tôi",
  "hz": "我的一天",
  "unit": 20,
  "lines": [
   "我 是 大学生。|wǒ shì dàxuéshēng.|Tôi là sinh viên.",
   "我 早上 六 点 半 起床， 七 点 吃 早饭。|wǒ zǎoshang liù diǎn bàn qǐchuáng, qī diǎn chī zǎofàn.|Buổi sáng tôi dậy lúc sáu giờ rưỡi, bảy giờ ăn sáng.",
   "上午 我 有 课， 下午 在 图书馆 看 书。|shàngwǔ wǒ yǒu kè, xiàwǔ zài túshūguǎn kàn shū.|Buổi sáng tôi có tiết học, buổi chiều đọc sách ở thư viện.",
   "晚上 我 常 上网， 十一 点 睡觉。|wǎnshang wǒ cháng shàngwǎng, shíyī diǎn shuìjiào.|Buổi tối tôi thường lên mạng, mười một giờ đi ngủ."
  ],
  "qs": [
   {
    "q": "他 几 点 起床？|tā jǐ diǎn qǐchuáng?|Anh ấy dậy lúc mấy giờ?",
    "o": [
     "六 点 半|liù diǎn bàn",
     "七 点|qī diǎn",
     "十一 点|shíyī diǎn"
    ],
    "e": 1
   },
   {
    "q": "他 下午 在 哪儿 看 书？|tā xiàwǔ zài nǎr kàn shū?|Buổi chiều anh ấy đọc sách ở đâu?",
    "o": [
     "在 图书馆|zài túshūguǎn",
     "在 家里|zài jiālǐ",
     "在 书店|zài shūdiàn"
    ],
    "e": 2
   },
   {
    "q": "他 晚上 常 做 什么？|tā wǎnshang cháng zuò shénme?|Buổi tối anh ấy thường làm gì?",
    "o": [
     "上网|shàngwǎng",
     "打球|dǎqiú",
     "唱歌|chànggē"
    ],
    "e": 3
   }
  ]
 },
 {
  "id": "r3",
  "t": "Căn phòng của tôi",
  "hz": "我的房间",
  "unit": 20,
  "lines": [
   "这 是 我 的 房间， 不 大， 很 干净。|zhè shì wǒ de fángjiān, bú dà, hěn gānjìng.|Đây là phòng tôi, không rộng, rất sạch.",
   "门 的 左边 是 床， 右边 是 桌子。|mén de zuǒbian shì chuáng, yòubian shì zhuōzi.|Bên trái cửa là giường, bên phải là bàn.",
   "桌子 上 有 电脑、 书 和 一 杯 水。|zhuōzi shang yǒu diànnǎo, shū hé yì bēi shuǐ.|Trên bàn có máy tính, sách và một cốc nước.",
   "房间 里 没有 电视。|fángjiān li méiyǒu diànshì.|Trong phòng không có ti vi.",
   "我 常 在 这儿 学习， 也 在 这儿 听 歌。|wǒ cháng zài zhèr xuéxí, yě zài zhèr tīng gē.|Tôi thường học ở đây, cũng nghe nhạc ở đây."
  ],
  "qs": [
   {
    "q": "床 在 哪儿？|chuáng zài nǎr?|Giường ở đâu?",
    "o": [
     "门 的 左边|mén de zuǒbian",
     "门 的 右边|mén de yòubian",
     "桌子 的 右边|zhuōzi de yòubian"
    ],
    "e": 1
   },
   {
    "q": "桌子 上 有 什么？|zhuōzi shang yǒu shénme?|Trên bàn có gì?",
    "o": [
     "电脑|diànnǎo",
     "手机|shǒujī",
     "书包|shūbāo"
    ],
    "e": 2
   },
   {
    "q": "房间 里 没有 什么？|fángjiān li méiyǒu shénme?|Trong phòng không có gì?",
    "o": [
     "电视|diànshì",
     "床|chuáng",
     "桌子|zhuōzi"
    ],
    "e": 3
   },
   {
    "q": "他 常 在 房间 里 做 什么？|tā cháng zài fángjiān li zuò shénme?|Anh ấy thường làm gì trong phòng?",
    "o": [
     "学习|xuéxí",
     "吃饭|chīfàn",
     "打球|dǎqiú"
    ],
    "e": 4
   }
  ]
 },
 {
  "id": "r6",
  "t": "Thăm bạn ốm",
  "hz": "看病人",
  "unit": 20,
  "lines": [
   "我 朋友 今天 没 来 上课。|wǒ péngyou jīntiān méi lái shàngkè.|Hôm nay bạn tôi không đến lớp.",
   "老师 说 他 病 了， 在 医院。|lǎoshī shuō tā bìng le, zài yīyuàn.|Cô giáo nói bạn ấy ốm, đang ở bệnh viện.",
   "下课 的 时候， 我 去 医院 看 他。|xiàkè de shíhou, wǒ qù yīyuàn kàn tā.|Lúc tan học, tôi đến bệnh viện thăm bạn ấy.",
   "我 给 他 买 了 水果 和 牛奶。|wǒ gěi tā mǎi le shuǐguǒ hé niúnǎi.|Tôi mua cho bạn ấy hoa quả và sữa.",
   "医生 说 他 要 多 喝 水， 多 休息。|yīshēng shuō tā yào duō hē shuǐ, duō xiūxi.|Bác sĩ nói bạn ấy cần uống nhiều nước, nghỉ ngơi nhiều."
  ],
  "qs": [
   {
    "q": "他 朋友 今天 在 哪儿？|tā péngyou jīntiān zài nǎr?|Hôm nay bạn anh ấy ở đâu?",
    "o": [
     "医院|yīyuàn",
     "学校|xuéxiào",
     "商店|shāngdiàn"
    ],
    "e": 1
   },
   {
    "q": "他 给 朋友 买 了 什么？|tā gěi péngyou mǎi le shénme?|Anh ấy mua gì cho bạn?",
    "o": [
     "水果 和 牛奶|shuǐguǒ hé niúnǎi",
     "面包 和 茶|miànbāo hé chá",
     "衣服 和 书|yīfu hé shū"
    ],
    "e": 3
   },
   {
    "q": "医生 说 要 多 做 什么？|yīshēng shuō yào duō zuò shénme?|Bác sĩ nói cần làm gì nhiều?",
    "o": [
     "多 休息|duō xiūxi",
     "多 学习|duō xuéxí",
     "多 走路|duō zǒulù"
    ],
    "e": 4
   }
  ]
 },
 {
  "id": "r8",
  "t": "Học tiếng Hán",
  "hz": "学汉语",
  "unit": 20,
  "lines": [
   "我 在 大学 学习 汉语。|wǒ zài dàxué xuéxí Hànyǔ.|Tôi học tiếng Hán ở trường đại học.",
   "我 觉得 说 汉语 不 难， 写 汉字 很 难。|wǒ juéde shuō Hànyǔ bù nán, xiě hànzì hěn nán.|Tôi thấy nói tiếng Hán không khó, viết chữ Hán rất khó.",
   "我 的 老师 是 中国 人， 她 教 我们 读 课文、 写 汉字。|wǒ de lǎoshī shì Zhōngguó rén, tā jiāo wǒmen dú kèwén, xiě hànzì.|Cô giáo tôi là người Trung Quốc, cô dạy chúng tôi đọc bài khóa, viết chữ Hán.",
   "我 常常 跟 同学 说 汉语， 有时候 也 看 中国 电影。|wǒ chángcháng gēn tóngxué shuō Hànyǔ, yǒushíhou yě kàn Zhōngguó diànyǐng.|Tôi thường nói tiếng Hán với bạn học, thỉnh thoảng cũng xem phim Trung Quốc."
  ],
  "qs": [
   {
    "q": "他 觉得 什么 很 难？|tā juéde shénme hěn nán?|Anh ấy thấy cái gì rất khó?",
    "o": [
     "写 汉字|xiě hànzì",
     "说 汉语|shuō Hànyǔ",
     "看 电影|kàn diànyǐng"
    ],
    "e": 1
   },
   {
    "q": "谁 教 他们 写 汉字？|shéi jiāo tāmen xiě hànzì?|Ai dạy họ viết chữ Hán?",
    "o": [
     "老师|lǎoshī",
     "同学|tóngxué",
     "朋友|péngyou"
    ],
    "e": 2
   },
   {
    "q": "他 有时候 看 什么？|tā yǒushíhou kàn shénme?|Thỉnh thoảng anh ấy xem gì?",
    "o": [
     "中国 电影|Zhōngguó diànyǐng",
     "电视|diànshì",
     "地图|dìtú"
    ],
    "e": 3
   }
  ]
 },
 {
  "id": "r9",
  "t": "Hỏi đường",
  "hz": "问路",
  "unit": 20,
  "lines": [
   "我 想 去 书店， 不 知道 书店 在 哪儿。|wǒ xiǎng qù shūdiàn, bù zhīdào shūdiàn zài nǎr.|Tôi muốn đến hiệu sách, không biết hiệu sách ở đâu.",
   "我 问 了 一 个 老人。|wǒ wèn le yí ge lǎorén.|Tôi hỏi một cụ già.",
   "他 说 书店 在 医院 北边， 不 远， 走路 去 就 行。|tā shuō shūdiàn zài yīyuàn běibian, bù yuǎn, zǒulù qù jiù xíng.|Cụ nói hiệu sách ở phía bắc bệnh viện, không xa, đi bộ là được.",
   "我 走 到 医院， 看到 了 书店。|wǒ zǒu dào yīyuàn, kàndào le shūdiàn.|Tôi đi đến bệnh viện, nhìn thấy hiệu sách.",
   "书店 里 人 很 多， 我 买 了 两 本 书。|shūdiàn li rén hěn duō, wǒ mǎi le liǎng běn shū.|Trong hiệu sách rất đông người, tôi mua hai quyển sách."
  ],
  "qs": [
   {
    "q": "他 想 去 哪儿？|tā xiǎng qù nǎr?|Anh ấy muốn đi đâu?",
    "o": [
     "书店|shūdiàn",
     "医院|yīyuàn",
     "图书馆|túshūguǎn"
    ],
    "e": 0
   },
   {
    "q": "书店 在 哪儿？|shūdiàn zài nǎr?|Hiệu sách ở đâu?",
    "o": [
     "医院 北边|yīyuàn běibian",
     "医院 南边|yīyuàn nánbian",
     "学校 旁边|xuéxiào pángbiān"
    ],
    "e": 2
   },
   {
    "q": "他 问 了 谁？|tā wèn le shéi?|Anh ấy hỏi ai?",
    "o": [
     "一 个 老人|yí ge lǎorén",
     "一 个 医生|yí ge yīshēng",
     "一 个 学生|yí ge xuésheng"
    ],
    "e": 1
   },
   {
    "q": "他 买 了 几 本 书？|tā mǎi le jǐ běn shū?|Anh ấy mua mấy quyển sách?",
    "o": [
     "两 本|liǎng běn",
     "一 本|yì běn",
     "三 本|sān běn"
    ],
    "e": 4
   }
  ]
 },
 {
  "id": "r4",
  "t": "Đi mua sắm",
  "hz": "买东西",
  "unit": 21,
  "lines": [
   "昨天 我 跟 姐姐 去 商场 买 东西。|zuótiān wǒ gēn jiějie qù shāngchǎng mǎi dōngxi.|Hôm qua tôi cùng chị gái đến trung tâm thương mại mua đồ.",
   "姐姐 买 了 一些 衣服， 我 买 了 一 个 书包。|jiějie mǎi le yìxiē yīfu, wǒ mǎi le yí ge shūbāo.|Chị mua ít quần áo, tôi mua một cái cặp sách.",
   "书包 一百二十 块， 不 太 贵。|shūbāo yìbǎi'èrshí kuài, bú tài guì.|Cặp sách một trăm hai mươi tệ, không đắt lắm.",
   "我 没 买 手机， 新 手机 太 贵 了。|wǒ méi mǎi shǒujī, xīn shǒujī tài guì le.|Tôi không mua điện thoại, điện thoại mới đắt quá."
  ],
  "qs": [
   {
    "q": "他 昨天 跟 谁 去 商场？|tā zuótiān gēn shéi qù shāngchǎng?|Hôm qua anh ấy đi trung tâm thương mại với ai?",
    "o": [
     "姐姐|jiějie",
     "妈妈|māma",
     "朋友|péngyou"
    ],
    "e": 0
   },
   {
    "q": "姐姐 买 了 什么？|jiějie mǎi le shénme?|Chị gái mua gì?",
    "o": [
     "衣服|yīfu",
     "书包|shūbāo",
     "手机|shǒujī"
    ],
    "e": 1
   },
   {
    "q": "书包 多少 钱？|shūbāo duōshao qián?|Cặp sách bao nhiêu tiền?",
    "o": [
     "一百二十 块|yìbǎi'èrshí kuài",
     "一百 块|yìbǎi kuài",
     "二十 块|èrshí kuài"
    ],
    "e": 2
   }
  ]
 },
 {
  "id": "r11",
  "t": "Quán ăn cạnh trường",
  "hz": "学校旁边的饭店",
  "unit": 21,
  "lines": [
   "学校 旁边 有 一 家 饭店。|xuéxiào pángbiān yǒu yì jiā fàndiàn.|Cạnh trường có một quán ăn.",
   "那 家 饭店 的 包子 最 好吃， 面条儿 也 很 好吃。|nà jiā fàndiàn de bāozi zuì hǎochī, miàntiáor yě hěn hǎochī.|Bánh bao của quán đó ngon nhất, mì cũng rất ngon.",
   "中午 人 太 多， 我们 常常 要 等 半 个 小时。|zhōngwǔ rén tài duō, wǒmen chángcháng yào děng bàn ge xiǎoshí.|Buổi trưa đông quá, chúng tôi thường phải đợi nửa tiếng.",
   "今天 我 没 去 饭店， 在 学校 里 吃 了 米饭 和 鸡蛋。|jīntiān wǒ méi qù fàndiàn, zài xuéxiào li chī le mǐfàn hé jīdàn.|Hôm nay tôi không đến quán, ở trong trường ăn cơm và trứng."
  ],
  "qs": [
   {
    "q": "饭店 在 哪儿？|fàndiàn zài nǎr?|Quán ăn ở đâu?",
    "o": [
     "学校 旁边|xuéxiào pángbiān",
     "医院 旁边|yīyuàn pángbiān",
     "车站 旁边|chēzhàn pángbiān"
    ],
    "e": 0
   },
   {
    "q": "那 家 饭店 的 什么 最 好吃？|nà jiā fàndiàn de shénme zuì hǎochī?|Món gì của quán đó ngon nhất?",
    "o": [
     "包子|bāozi",
     "面条儿|miàntiáor",
     "米饭|mǐfàn"
    ],
    "e": 1
   },
   {
    "q": "中午 他们 常常 要 等 多少 时间？|zhōngwǔ tāmen chángcháng yào děng duōshao shíjiān?|Buổi trưa họ thường phải đợi bao lâu?",
    "o": [
     "半 个 小时|bàn ge xiǎoshí",
     "一 个 小时|yí ge xiǎoshí",
     "两 个 小时|liǎng ge xiǎoshí"
    ],
    "e": 2
   },
   {
    "q": "今天 他 在 哪儿 吃饭？|jīntiān tā zài nǎr chīfàn?|Hôm nay anh ấy ăn ở đâu?",
    "o": [
     "学校 里|xuéxiào li",
     "饭店 里|fàndiàn li",
     "家里|jiālǐ"
    ],
    "e": 3
   }
  ]
 },
 {
  "id": "r12",
  "t": "Bạn học mới",
  "hz": "新同学",
  "unit": 21,
  "lines": [
   "我们 班 来 了 一 个 新 同学， 是 女生。|wǒmen bān lái le yí ge xīn tóngxué, shì nǚshēng.|Lớp chúng tôi có một bạn mới, là nữ.",
   "她 比 我 高。|tā bǐ wǒ gāo.|Bạn ấy cao hơn tôi.",
   "她 喜欢 唱歌， 也 喜欢 打球。|tā xǐhuan chànggē, yě xǐhuan dǎqiú.|Bạn ấy thích hát, cũng thích chơi bóng.",
   "她 说 她 从 国外 来， 会 说 一点儿 中文。|tā shuō tā cóng guówài lái, huì shuō yìdiǎnr Zhōngwén.|Bạn ấy nói mình từ nước ngoài đến, biết nói một chút tiếng Trung.",
   "下课 的 时候， 同学 们 都 跟 她 说话。|xiàkè de shíhou, tóngxué men dōu gēn tā shuōhuà.|Lúc tan học, các bạn đều nói chuyện với bạn ấy."
  ],
  "qs": [
   {
    "q": "新 同学 比 谁 高？|xīn tóngxué bǐ shéi gāo?|Bạn mới cao hơn ai?",
    "o": [
     "我|wǒ",
     "老师|lǎoshī",
     "哥哥|gēge"
    ],
    "e": 1
   },
   {
    "q": "新 同学 喜欢 做 什么？|xīn tóngxué xǐhuan zuò shénme?|Bạn mới thích làm gì?",
    "o": [
     "唱歌 和 打球|chànggē hé dǎqiú",
     "看 书 和 写 字|kàn shū hé xiě zì",
     "上网 和 睡觉|shàngwǎng hé shuìjiào"
    ],
    "e": 2
   },
   {
    "q": "新 同学 从 哪儿 来？|xīn tóngxué cóng nǎr lái?|Bạn mới từ đâu đến?",
    "o": [
     "国外|guówài",
     "北京|Běijīng",
     "医院|yīyuàn"
    ],
    "e": 3
   },
   {
    "q": "下课 的 时候 同学 们 做 什么？|xiàkè de shíhou tóngxué men zuò shénme?|Lúc tan học các bạn làm gì?",
    "o": [
     "跟 她 说话|gēn tā shuōhuà",
     "回家|huíjiā",
     "打电话|dǎ diànhuà"
    ],
    "e": 4
   }
  ]
 }
];
