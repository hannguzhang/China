/* Thư viện truyện thiếu nhi (js/truyen.js, trang #truyen). Ba truyện lấy từ file PDF của người quản trị, CHƯA CÓ NGƯỜI BẢN NGỮ DUYỆT.
   id: mã truyện, không đổi sau khi phát hành (khóa tiến độ S.done['truyen-<id>']). lv: cấp HSK của truyện. bia: trang làm bìa. bh: bài học.
   goc:1: tranh img/truyen/<id>-<trang>.jpg, giọng audio/truyen/<id>-<câu thứ mấy của truyện>.m4a. khong: những câu không có bản ghi, web đọc bằng giọng của máy.
   pages: mỗi trang một tranh, gồm các câu "chữ (cách theo từ)|pinyin (cách theo từ, khớp từng từ với chữ)|nghĩa".
   tu: từ không có trong thẻ học HSK 1–6 và data-mo-rong.js (hoặc cần nghĩa khác thẻ): "chữ|pinyin (cách âm tiết)|nghĩa"; pinyin viết hoa là tên riêng.
   TRUYEN_TU: từ ngoài thẻ dùng chung cho mọi truyện. Kiểm tra: node tools/kiem-tra-truyen.js */
window.TRUYEN_TU = `
慢慢|màn màn|chậm rãi, từ từ
越来越|yuè lái yuè|càng ngày càng
`;
window.TRUYEN = [
{id:'ben-ben', lv:5, goc:1, hz:'笨笨等圣诞节', py:'Bènben děng Shèngdànjié', t:'Bèn Bèn chờ Giáng sinh', src:'Tranh tạo bằng AI', bia:4,
 bh:'Biết chờ đợi thì niềm vui đến sẽ càng trọn vẹn.',
 tu:['雪地|xuě dì|vùng tuyết, nền tuyết','木屋|mù wū|nhà gỗ','白兔|bái tù|thỏ trắng','笨笨|Bèn ben|Bèn Bèn (tên chú thỏ)','绿|lǜ|xanh lá','雪花|xuě huā|bông tuyết','圣诞节|Shèng dàn jié|lễ Giáng sinh','兔|tù|thỏ','叹气|tàn qì|thở dài','快点|kuài diǎn|nhanh lên, mau','拿来|ná lái|mang tới','花环|huā huán|vòng hoa','蜡烛|là zhú|cây nến','圣诞|Shèng dàn|Giáng sinh','点|diǎn|thắp, châm (nến, lửa)','数一数|shǔ yi shǔ|đếm thử','第一|dì yī|thứ nhất','第三|dì sān|thứ ba','第四|dì sì|thứ tư','折|zhé|gấp (giấy)','窗外|chuāng wài|ngoài cửa sổ','下雪|xià xuě|tuyết rơi','屋里|wū lǐ|trong nhà, trong phòng','抱住|bào zhù|ôm chặt','天天|tiān tiān|ngày nào cũng'],
 pages:[
 ['雪地 里， 有 一 座 小 木屋。|xuědì lǐ, yǒu yí zuò xiǎo mùwū.|Trong vùng tuyết trắng có một ngôi nhà gỗ nhỏ.'],
 ['小 白兔 笨笨 戴 着 绿 围巾。|xiǎo báitù Bènben dài zhe lǜ wéijīn.|Thỏ trắng nhỏ Bèn Bèn quàng khăn xanh lá.'],
 ['他 喜欢 雪花， 也 喜欢 饼干。|tā xǐhuan xuěhuā, yě xǐhuan bǐnggān.|Cậu thích bông tuyết, cũng thích bánh quy.'],
 ['笨笨 最 喜欢 圣诞节！|Bènben zuì xǐhuan Shèngdànjié!|Bèn Bèn thích lễ Giáng sinh nhất!'],
 ['早上， 笨笨 跑 去 问 兔 奶奶。|zǎoshang, Bènben pǎo qù wèn tù nǎinai.|Buổi sáng, Bèn Bèn chạy đi hỏi bà Thỏ.'],
 ['“ 奶奶， 明天 是 圣诞节 吗？”|nǎinai, míngtiān shì Shèngdànjié ma?|“Bà ơi, ngày mai là Giáng sinh phải không ạ?”'],
 ['奶奶 笑 着 说：“ 还 没有 呢！”|nǎinai xiào zhe shuō: hái méiyǒu ne!|Bà cười nói: “Chưa đâu cháu à!”'],
 ['笨笨 叹气：“ 我 想 快点 到！”|Bènben tànqì: wǒ xiǎng kuàidiǎn dào!|Bèn Bèn thở dài: “Cháu muốn mau tới cơ!”'],
 ['奶奶 拿来 一 个 绿 花环。|nǎinai nálái yí gè lǜ huāhuán.|Bà mang tới một vòng hoa màu xanh.'],
 ['上面 有 三 根 紫 蜡烛， 一 根 粉 蜡烛。|shàngmiàn yǒu sān gēn zǐ làzhú, yì gēn fěn làzhú.|Phía trên có ba cây nến tím, một cây nến hồng.'],
 ['笨笨 问：“ 这 是 什么 呀？”|Bènben wèn: zhè shì shénme ya?|Bèn Bèn hỏi: “Đây là gì thế ạ?”'],
 ['奶奶 说：“ 这 是 圣诞 蜡烛。”|nǎinai shuō: zhè shì Shèngdàn làzhú.|Bà nói: “Đây là nến Giáng sinh.”'],
 ['“ 每 个 星期天， 点 一 根 蜡烛。”|měi gè xīngqītiān, diǎn yì gēn làzhú.|Bà dặn: “Mỗi Chủ nhật, thắp một cây nến.”'],
 ['笨笨 数一数：“ 一、 二、 三、 四。”|Bènben shǔyishǔ: yī, èr, sān, sì.|Bèn Bèn đếm: “Một, hai, ba, bốn.”'],
 ['“ 四 个 星期天？ 太 长 啦！”|sì gè xīngqītiān? tài cháng la!|“Bốn ngày Chủ nhật ư? Lâu quá đi!”'],
 ['奶奶 笑 了：“ 好 东西 要 慢慢 等。”|nǎinai xiào le: hǎo dōngxi yào mànmàn děng.|Bà cười: “Điều tốt đẹp cần chờ từ từ.”'],
 ['第一 个 星期天， 第一 根 蜡烛 亮 了。|dìyī gè xīngqītiān, dìyī gēn làzhú liàng le.|Chủ nhật đầu tiên, cây nến thứ nhất sáng lên.'],
 ['第二、 第三 根 蜡烛 也 亮 了， 真 香！|dìèr, dìsān gēn làzhú yě liàng le, zhēn xiāng!|Nến thứ hai, thứ ba cũng sáng, thơm quá!'],
 ['笨笨 不 着急， 开心 折 星星。|Bènben bù zháojí, kāixīn zhé xīngxing.|Bèn Bèn không vội nữa, vui vẻ gấp ngôi sao.'],
 ['第四 根 粉 蜡烛 亮 了， 家里 好 暖！|dìsì gēn fěn làzhú liàng le, jiālǐ hǎo nuǎn!|Nến hồng thứ tư sáng lên, cả nhà thật ấm!'],
 ['窗外 下雪 了， 屋里 真 明亮。|chuāngwài xiàxuě le, wūlǐ zhēn míngliàng.|Ngoài cửa sổ tuyết rơi, trong nhà thật sáng.'],
 ['笨笨 抱住 奶奶， 心里 好 甜。|Bènben bàozhù nǎinai, xīnlǐ hǎo tián.|Bèn Bèn ôm chặt bà, trong lòng thật ngọt ngào.'],
 ['慢慢 等待， 圣诞节 更 快乐！|mànmàn děngdài, Shèngdànjié gèng kuàilè!|Chờ đợi từ từ, Giáng sinh càng thêm vui!'],
 ['圣诞 快乐！ 祝 你 天天 开心！|Shèngdàn kuàilè! zhù nǐ tiāntiān kāixīn!|Giáng sinh vui vẻ! Chúc bạn ngày nào cũng vui!']
 ]},
{id:'chon-bao', lv:4, goc:1, hz:'臭宝的篝火之夜', py:'Chòubǎo de gōuhuǒ zhī yè', t:'Chồn Bảo và đêm lửa trại', src:'Tranh tạo bằng AI', bia:1,
 bh:'Điều khiến bạn khác mọi người có khi lại là điểm mạnh của bạn.',
 tu:['新来|xīn lái|mới đến','毛|máo|lông','光滑|guāng huá|mượt mà, trơn bóng','多大|duō dà|bao nhiêu tuổi','浆果|jiāng guǒ|quả mọng','臭鼬|chòu yòu|chồn hôi','臭气|chòu qì|mùi hôi','哥们|gē men|bạn thân, anh bạn','闻闻|wén wen|ngửi thử','咦|yí|ủa (ngạc nhiên)','闻不到|wén bu dào|không ngửi thấy','臭味|chòu wèi|mùi hôi','万不得已|wàn bù dé yǐ|bất đắc dĩ, không còn cách nào khác','孩子们|hái zi men|các con, bọn trẻ','臭宝|Chòu bǎo|Chồn Bảo (tên chú chồn)','教教|jiāo jiao|dạy cho','甩|shuǎi|vẫy, vung','试试|shì shi|thử xem','澡|zǎo|tắm (trong 洗澡)'],
 pages:[
 ['嗯， 大家 好， 我 是 新来 的。|èn, dàjiā hǎo, wǒ shì xīnlái de.|Chồn Bảo: Ừm… chào các bạn, tớ là bạn mới tới nè.'],
 ['哇， 你 的 毛 怎么 这么 光滑 呀？|wā, nǐ de máo zěnme zhème guānghuá ya?|Thỏ Trắng: Oa, bộ lông của cậu sao mà mượt mà thế nhỉ?'],
 ['你 多大 了？ 你 从 哪里 来 呀？ 你 累 不 累， 要 不 要 吃 点 浆果？|nǐ duōdà le? nǐ cóng nǎlǐ lái ya? nǐ lèi bu lèi, yào bu yào chī diǎn jiāngguǒ?|Nai Con: Cậu mấy tuổi rồi? Cậu từ đâu tới thế? Cậu có mệt không, ăn chút quả mọng nhé?'],
 ['根据 我 书 上 说 的， 臭鼬 身上 有 一 种 特别 的 气味。|gēnjù wǒ shū shàng shuō de, chòuyòu shēnshang yǒu yì zhǒng tèbié de qìwèi.|Cú Mèo: Theo sách của tớ thì trên người chồn hôi có một mùi rất đặc biệt.'],
 ['我 准备 好 了。 我 超级 爱 干净 的， 臭气 只有 遇到 危险 才 会 用！|wǒ zhǔnbèi hǎo le. wǒ chāojí ài gānjìng de, chòuqì zhǐyǒu yùdào wēixiǎn cái huì yòng!|Chồn Bảo: Tớ sẵn sàng rồi nè. Tớ siêu yêu sạch sẽ, mùi hôi chỉ dùng khi gặp nguy hiểm thôi!'],
 ['哥们， 你 快 闻闻 我。 我 今天 刚 洗 过 澡， 我 是 不 是 超级 香？|gēmen, nǐ kuài wénwen wǒ. wǒ jīntiān gāng xǐ guo zǎo, wǒ shì bu shì chāojí xiāng?|Chồn Bảo: Bạn ơi, ngửi thử tớ xem nào. Hôm nay tớ vừa tắm xong, tớ có thơm ơi là thơm không?'],
 ['咦， 我 怎么 什么 味道 都 闻不到 呀？|yí, wǒ zěnme shénme wèidào dōu wénbudào ya?|Sóc Con: Ủa, sao tớ chẳng ngửi thấy mùi gì hết vậy nhỉ?'],
 ['这 很 正常， 臭味 是 它们 的 武器， 是 很 珍贵 的 东西。 只有 万不得已 的 时候， 它们 才 会 用。|zhè hěn zhèngcháng, chòuwèi shì tāmen de wǔqì, shì hěn zhēnguì de dōngxi. zhǐyǒu wànbùdéyǐ de shíhou, tāmen cái huì yòng.|Ngỗng Trắng: Chuyện này bình thường mà. Mùi hôi là vũ khí của các bạn ấy, quý lắm đấy, chỉ lúc bất đắc dĩ mới dùng thôi.'],
 ['快 看， 那边 有 东西 在 动。|kuài kàn, nàbiān yǒu dōngxi zài dòng.|Thỏ Trắng: Mau nhìn kìa, đằng kia có gì đang động đậy!'],
 ['晚上 好 孩子们， 你们 在 干 什么 呀？|wǎnshang hǎo háizimen, nǐmen zài gàn shénme ya?|Rùa Lớn: Chào buổi tối các con, các con đang làm gì thế?'],
 ['啊， 我 的 眼睛， 这 到底 是 什么 味道 啊？|à, wǒ de yǎnjing, zhè dàodǐ shì shénme wèidào a?|Con thú lạ: Ôi, mắt của tôi, rốt cuộc là mùi gì thế này?'],
 ['臭宝， 你 是 我们 大家 的 英雄！ 你 救 了 大家！|Chòubǎo, nǐ shì wǒmen dàjiā de yīngxióng! nǐ jiù le dàjiā!|Bé gái và các bạn: Chồn Bảo ơi, cậu là người hùng của tất cả bọn tớ! Cậu đã cứu mọi người!'],
 ['我 只是 做 了 我 该 做 的 事。|wǒ zhǐshì zuò le wǒ gāi zuò de shì.|Chồn Bảo: Tớ chỉ làm điều nên làm thôi mà.'],
 ['教教 我 那 个 转身 甩 尾巴 的 动作， 太 酷 了。|jiāojiao wǒ nà ge zhuǎnshēn shuǎi wěiba de dòngzuò, tài kù le.|Thỏ Trắng: Cậu dạy tớ động tác xoay người vẫy đuôi đi, ngầu lắm luôn ấy!'],
 ['可是 你 没有 长 尾巴 呀， 那 你 要 怎么 转身 甩 尾巴 呢？|kěshì nǐ méiyǒu cháng wěiba ya, nà nǐ yào zěnme zhuǎnshēn shuǎi wěiba ne?|Chồn Bảo: Nhưng cậu đâu có đuôi dài, vậy cậu xoay người vẫy đuôi thế nào đây?'],
 ['我 可以 试试。|wǒ kěyǐ shìshi.|Thỏ Trắng: Tớ thử xem sao nè!','哈哈 哈哈。|hāhā hāhā.|Cả nhóm: Ha ha ha ha!']
 ]},
{id:'kien-a-mac', lv:5, goc:1, khong:[23,24], hz:'小蚂蚁阿默和大火', py:'Xiǎo mǎyǐ Āmò hé dàhuǒ', t:'Kiến nhỏ A Mặc và đám cháy', src:'Tranh và lời: HuongXy', bia:24,
 bh:'Dũng cảm thật sự là biết gọi mọi người cùng nhau bảo vệ quê hương.',
 tu:['干|gān|khô','草堆|cǎo duī|đống cỏ','浓烟|nóng yān|khói dày đặc','清走|qīng zǒu|dọn đi','树枝|shù zhī|cành cây','清出|qīng chū|dọn ra','防火带|fáng huǒ dài|dải đất trống ngăn lửa','搬走|bān zǒu|chuyển đi','快点|kuài diǎn|nhanh lên, mau','落下|là xià|bỏ sót','盖住|gài zhù|đắp kín, che kín','边缘|biān yuán|mép, rìa','火星|huǒ xīng|tia lửa, đốm lửa','阿默|Ā mò|A Mặc (tên chú kiến)','亮亮|liàng liàng|sáng loáng','起火|qǐ huǒ|bốc cháy','聚成|jù chéng|gom lại thành'],
 pages:[
 ['那 是 什么 烟？|nà shì shénme yān?|Đó là khói gì vậy?'],
 ['着火 了！ 着火 了！ 大 火！|zháohuǒ le! zháohuǒ le! dà huǒ!|Cháy rồi! Cháy rồi! Cháy lớn rồi!'],
 ['我 不 能 再 靠近 了。|wǒ bù néng zài kàojìn le.|Mình không thể lại gần hơn được nữa.'],
 ['救命， 干 草堆 冒 浓烟 了。|jiùmìng, gān cǎoduī mào nóngyān le.|Cứu với, đống cỏ khô bốc khói dày đặc rồi!'],
 ['大 火， 浓烟， 我们 需要 帮忙。|dà huǒ, nóngyān, wǒmen xūyào bāngmáng.|Cháy lớn, khói dày đặc, chúng ta cần giúp đỡ!'],
 ['大家 保持 冷静。|dàjiā bǎochí lěngjìng.|Mọi người giữ bình tĩnh!'],
 ['停， 火 太 大 了。|tíng, huǒ tài dà le.|Dừng lại, lửa lớn quá rồi.'],
 ['干 树叶 烧 起来 了。|gān shùyè shāo qǐlái le.|Lá khô bốc cháy rồi.'],
 ['一 队， 把 附近 的 干 树叶 都 清走。|yī duì, bǎ fùjìn de gān shùyè dōu qīngzǒu.|Đội Một, dọn sạch hết lá khô xung quanh đi.'],
 ['每 根 干 树枝 都 捡 起来。|měi gēn gān shùzhī dōu jiǎn qǐlái.|Nhặt hết từng cành cây khô lên!'],
 ['二 队， 清出 一 条 防火带。|èr duì, qīngchū yì tiáo fánghuǒdài.|Đội Hai, dọn ra một dải đất trống ngăn lửa.'],
 ['右边 有 干 树叶， 快 把 它们 搬走。|yòubian yǒu gān shùyè, kuài bǎ tāmen bānzǒu.|Bên phải có lá khô, mau chuyển chúng đi!'],
 ['快点， 什么 都 别 落下。|kuàidiǎn, shénme dōu bié làxià.|Nhanh lên! Đừng bỏ sót cái gì cả!'],
 ['三 队， 用 湿 泥 盖住 边缘。|sān duì, yòng shī ní gàizhù biānyuán.|Đội Ba, dùng bùn ướt đắp kín phần rìa đi!'],
 ['火星 被 挡 在 里面 了。|huǒxīng bèi dǎng zài lǐmiàn le.|Tia lửa đã bị chặn lại bên trong rồi!'],
 ['右边 烟 更 多 了。|yòubian yān gèng duō le.|Bên phải khói nhiều hơn rồi!'],
 ['大家 注意 安全。|dàjiā zhùyì ānquán.|Mọi người chú ý an toàn!'],
 ['火 越来越 小 了。|huǒ yuèláiyuè xiǎo le.|Lửa đang nhỏ dần rồi!'],
 ['阿默， 你 做 得 对。|Āmò, nǐ zuò de duì.|A Mặc, em làm đúng lắm!'],
 ['为什么 那 块 亮亮 的 玻璃 会 起火 呀？|wèishénme nà kuài liàngliàng de bōli huì qǐhuǒ ya?|Tại sao miếng kính sáng loáng đó lại gây cháy vậy?'],
 ['它 能 把 阳光 聚成 一 个 很 烫 的 点。|tā néng bǎ yángguāng jùchéng yí gè hěn tàng de diǎn.|Nó có thể gom ánh nắng thành một điểm rất nóng.'],
 ['真正 的 勇气 是 叫 大家 一起 保护 家园。|zhēnzhèng de yǒngqì shì jiào dàjiā yìqǐ bǎohù jiāyuán.|Dũng cảm thật sự là kêu gọi mọi người cùng nhau bảo vệ quê hương!'],
 ['我们 一起 保护 家园！|wǒmen yìqǐ bǎohù jiāyuán!|Chúng ta cùng bảo vệ quê hương!'],
 ['保护 家园， 大家 一起！|bǎohù jiāyuán, dàjiā yìqǐ!|Bảo vệ quê hương, tất cả cùng nhau!']
 ]}
];
