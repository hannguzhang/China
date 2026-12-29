# Nguồn và giấy phép ghi âm từ vựng

Bảng đầy đủ từng từ: `KIEM-KE.csv`. File `.m4a` là nguồn bổ sung, chi tiết từng file trong `nguon.json`:

- **Wei Gao** (nam, Bắc Kinh): Shtooka `cmn-balm-hsk1`, CC-BY 2.0 FR, © 2006 Wei Gao, Vion Nicolas. Lấy từ bản lưu web.archive.org của packs.shtooka.net (trang gốc không còn), chọn đúng bản ghi theo pinyin trong `index.tags.txt` của gói (ví dụ 了 le, 地 de, 还 hái). 哪儿 lấy từ Wikimedia Commons `File:Zh-nǎr.ogg` (cùng người đọc, cùng giấy phép).
- **Congcong** (Thượng Hải): Shtooka `cmn-balm-congcong`, CC-BY 3.0 US, © 2010 Association Shtooka.
- **Luilui6666** (nữ, tự ghi là người bản ngữ tiếng Trung trên trang cá nhân Commons): Lingua Libre, CC-BY-SA 4.0.
- **CanonNi** (nam, tự ghi zh-N): Lingua Libre, CC0.
- Thay đổi: cắt khoảng lặng, chỉnh âm lượng, chuyển sang AAC 64 kbps (`tools/them-ghi-am.py`). Không lọc, không đổi cao độ hay tốc độ. Các file vẫn theo giấy phép gốc.

## Yue Tan (file .mp3)

- 419 file `.mp3`, lấy từ dự án **audio-cmn**: https://github.com/hugolpz/audio-cmn, thư mục `64k/hsk/` (bộ gốc Shtooka cmn-caen-tan).
- Giọng đọc: **Yue Tan**. Quản lý dự án, nén và đặt tên file: Hugo Lopez (PLIDAM, INALCO). Phần mềm ghi âm: Nicolas Vion.
- Giấy phép: **CC-BY-SA**, theo README của audio-cmn. Các file ở đây vẫn theo giấy phép này.
- Thay đổi: đổi tên file (mã Unicode từng chữ, 手机 → 624b-673a), cắt khoảng lặng đầu và cuối, chỉnh âm lượng theo bước 1,5 dB; không mã hóa lại (tools/chuan-hoa-ghi-am.py).
- Nguồn có 433 từ khớp danh sách 506. Không dùng 14 từ: 你 哪 来 跟 高 多 那 (đo cao độ thấy lệch thanh rõ), 的 了 着 地 还 都 行 (chữ nhiều âm đọc hoặc thanh nhẹ); 14 từ này nay dùng bản của Wei Gao. Bản lưu gói gốc ghi 还 = huàn, nên việc loại là đúng.
- Ngày tải: 01/12/2026. Cao độ được đo tự động; chưa có người nghe lại từng file.

## HSK 2 (bước 5, 07/12/2026)

- **90 file `.mp3` của Yue Tan**, cùng nguồn audio-cmn `64k/hsk/`, cùng giấy phép và cách xử lý (`tools/chuan-hoa-ghi-am.py --theo-hien-co`: âm lượng theo mức giữa của bộ đang có, không ghi đè file cũ).
- audio-cmn có 93/104 từ HSK 2. Không dùng 3 từ, theo quy tắc chữ nhiều âm đọc hoặc thanh nhẹ ở trên:
  - 得 (de) và 啊 (a): thanh nhẹ. Dùng giọng máy.
  - 长: hai âm đọc, cháng / zhǎng. Dùng ghi âm âm tiết cháng của Chen Wang.
- **红色, 绿茶: Luilui6666** (Lingua Libre, CC-BY-SA 4.0), file `.m4a`. Chi tiết trong `nguon.json`.
- 9 từ không tìm thấy ở audio-cmn, Shtooka Congcong và Lingua Libre, nên dùng giọng máy: 小时候 白色 黑色 绿色 奶茶 公交车 出国 药店 快要.
- Ngày tải: 07/12/2026. Chưa có người nghe lại; danh sách cần nghe ở `CAN-NGHE.md`.

## HSK 3 (bước 5, 11/12/2026)

- **381 file `.mp3` của Yue Tan**, cùng nguồn audio-cmn `64k/hsk/`, cùng giấy phép và cách xử lý (`tools/chuan-hoa-ghi-am.py --theo-hien-co`, không ghi đè file cũ).
- audio-cmn có 393/448 từ HSK 3. Không dùng 12 chữ có nhiều cách đọc, vì bản ghi không cho biết đọc âm nào: 扫 更 角 种 卡 把 发 为 节 脏 查 可. Các chữ này dùng ghi âm âm tiết của Chen Wang, theo đúng pinyin trên thẻ (ví dụ 发 → fā, 为 → wèi), giống 长 ở HSK 2.
- **12 file Lingua Libre** (Wikimedia Commons), xử lý bằng `tools/them-ghi-am.py` (AAC `.m4a`). Chi tiết từng file trong `nguon.json`.
  - **CanonNi** (CC0): 冰激凌 冰箱 卫生间 信用卡 受到 网站 视频 黄河.
  - **Luilui6666** (CC-BY-SA 4.0): 分开 笔记本 英国 南京.
  - Không dùng 除了: bản duy nhất là của một người đọc chưa từng dùng ở đây, và 了 đọc thanh nhẹ.
- **43 từ dùng giọng máy**, vì không có ở audio-cmn và Lingua Libre (hoặc chưa tải được): 身高 服务台 方便面 外卖 小区 搬家 银行卡 除了 晚点 相机 收到 邮件 高铁 耳机 红绿灯 检票 路边 充电宝 北京南站 短裤 开机 得分 奥运会 刘长春 难听 休假 邮箱 老张 工作日 关注 开花 的话 姐妹 聊天儿 班级 电子书 怎么办 景点 大熊猫 国宝 关机 过节 矿泉水.
  - Lingua Libre có 矿泉水 (CanonNi), nhưng Commons chặn tải vì gửi quá nhiều yêu cầu (lỗi 429), nên tạm dùng giọng máy.
- Ngày tải: 11/12/2026. Chưa có người nghe lại; danh sách cần nghe ở `CAN-NGHE.md`.

## HSK 4 (bước 5, 24/12/2026)

- **768 file `.mp3` của Yue Tan**, cùng nguồn audio-cmn `64k/hsk/`, cùng giấy phép và cách xử lý (`tools/chuan-hoa-ghi-am.py --theo-hien-co`, không ghi đè file cũ).
- audio-cmn có 804/968 từ HSK 4. Không dùng 36 từ:
  - 33 chữ có nhiều cách đọc và 稍, theo quy tắc ở trên. Dùng ghi âm âm tiết của Chen Wang theo pinyin trên thẻ, riêng 嗯 dùng giọng máy.
  - 背包 (bảng pinyin của gói gốc ghi bèibāo, thẻ là bēi bāo) và 老是 (gói gốc ghi lǎoshi, thẻ là lǎo shì): dùng giọng máy.
- Đã đối chiếu pinyin trên thẻ với bảng `index.tags.txt` của gói gốc Shtooka cmn-caen-tan (bản lưu web.archive.org). 13 từ khác ở thanh nhẹ được ghi chú trong `co.json`.
- **30 file Lingua Libre** (Wikimedia Commons), xử lý bằng `tools/them-ghi-am.py`. Chi tiết từng file trong `nguon.json`.
  - **CanonNi** (CC0): 硕士 词语 盒子 互联网 密码 短信 表格 打印 巧克力 果汁 小吃 受不了 打工 使 管理 皮鞋 摄氏度 亚洲 着火 购物 打折 应聘 堵车 加油站 乘坐 健身.
  - **Luilui6666** (CC-BY-SA 4.0): 听力 早餐 午餐 外套.
- **135 từ dùng giọng máy**: 本科 毕业生 师生 自习 举例 提出 市区 纸巾 袋子 底下 网页 网址 网购 扫码 转发 发送 回复 线上 线下 不光 快递 身份证 打印机 上门 收费 聚餐 红包 葡萄酒 酸奶 零食 美食 结账 月饼 头痛 体检 远离 全身 晚安 负责人 售票员 起到 错过 游玩 度假 假日 节假日 歌声 感人 难忘 好笑 男士 此次 毛衣 背包 点头 抬头 降温 零下 再次 全球 美景 景区 环保 考生 试题 期中 期末 年底 父母 父子 父女 母子 母女 爱心 参赛 大赛 获奖 之间 最终 老是 时间表 低价 高价 加上 零花钱 说明书 人数 低于 高于 面试 能否 各位 加快 推出 用于 用来 基本上 实际上 登机 转机 安检 使馆 入住 目的地 出行 大厅 停车 停车场 车位 车速 十字路口 大巴 动车 电动车 换乘 交警 健身房 留下 分为 提到 不便 查看 查找 收听 好好 有着 少见 各个 各地 多样 现有 嗯 电视剧 叫作 暂停.
- Ngày tải: 24/12/2026. Chưa có người nghe lại; danh sách cần nghe ở `CAN-NGHE.md`.

## HSK 5 (bước 5, 25/12/2026)

- **1293 file `.mp3` của Yue Tan**, cùng nguồn audio-cmn `64k/hsk/`, cùng giấy phép và cách xử lý (`tools/chuan-hoa-ghi-am.py --theo-hien-co`, không ghi đè file cũ).
- audio-cmn có 1323/1575 từ HSK 5. Không dùng 30 từ:
  - 29 chữ có nhiều cách đọc: 炸 切 薄 调 亲 唉 呀 哦 挣 涨 度 传 曾 据 朝 单 结 冲 划 藏 占 系 令 称 合 处 同 便 挑. Dùng ghi âm âm tiết của Chen Wang theo pinyin trên thẻ.
  - 尽量 (bảng pinyin của gói gốc ghi jìnliàng, thẻ là jǐn liàng): dùng giọng máy.
- 签 泪 赠 键 扇: hai nguồn đều không có, dùng ghi âm âm tiết của Chen Wang.
- Đã đối chiếu pinyin trên thẻ với bảng `index.tags.txt` của gói gốc. 18 từ khác bảng được ghi chú trong `co.json` (16 từ khác ở thanh nhẹ; 高度, 高大 do bảng gõ sai).
- **28 file Lingua Libre** (Wikimedia Commons), xử lý bằng `tools/them-ghi-am.py`. Chi tiết từng file trong `nguon.json`.
  - **CanonNi** (CC0): 拼音 公寓 中介 口味 外公 分手 婚礼 恭喜 哈 减肥 名片 员工 账户 网络 下载 删除 嘉宾 魅力 合影 休闲 迷路 宠物 大象 压岁钱 商务 占线 唯一.
  - **Luilui6666** (CC-BY-SA 4.0): 及.
- **220 từ dùng giọng máy**: 学分 发音 读音 中级 住址 押金 书房 阳台 车库 物业 社区 装修 家电 台灯 闹钟 拖鞋 油条 美味 火锅 烧烤 海鲜 甜品 雪糕 盒饭 餐饮 打包 吸管 橙子 夜市 酒吧 子女 姥爷 大爷 大妈 老公 亲情 亲朋好友 成年 失恋 相处 陪伴 纪念日 约定 泪水 惊喜 无奈 胆小 急诊 过敏 流感 疼痛 救护车 熬夜 缓解 心态 低头 简历 离职 职场 公务员 总部 团队 作出 高效 电商 商家 客服 客户 售价 折扣 促销 好评 配送 运费 品牌 二手 保质期 过期 账号 充值 话费 登录 上传 浏览 点赞 鼠标 屏幕 在线 留言 二维码 媒体 影视 收看 纪录片 平台 互动 分享 动画 图书 久远 酸甜苦辣 角色 国画 歌词 音量 完美 赛场 纪录 汗水 旅行社 住宿 相册 户外 本地 前来 时差 车祸 车主 超速 驾照 安全带 站台 飞行员 路人 城区 省份 非洲 欧洲 降水 升温 灯光 年夜饭 国庆 生肖 中华 中华民族 好运 丰富多彩 日历 西装 领带 牛仔裤 样式 灰色 五颜六色 此前 近日 中期 年初 宽度 小于 轻重 机器人 工艺 高科技 实验 实验室 研发 电动 充电 调研 销量 消费者 便利店 开业 报警 保安 特有 无关 开幕式 志愿者 在场 展示 中外 拨打 打断 领取 全新 升级 开通 电子版 一次性 适用 造成 尽量 从不 改天 正如 由此 凭借 人际 熟人 总体 单一 在内 问卷 近年来 一代 知名 没法儿 不符 面向 原有 应对 称为 视为 当作 当成 最佳 足够 有助于 行走 向上 共享 大事 提起 出自 首次 一路 刚好.
- Ngày tải: 25/12/2026. Chưa có người nghe lại; danh sách cần nghe ở `CAN-NGHE.md`.

## HSK 6 (bước 5, 25/12/2026)

- **1304 file `.mp3` của Yue Tan**, cùng nguồn audio-cmn `64k/hsk/`, cùng giấy phép và cách xử lý (`tools/chuan-hoa-ghi-am.py --theo-hien-co`, không ghi đè file cũ).
- Đã đối chiếu pinyin trên thẻ với bảng `index.tags.txt` của gói gốc Shtooka cmn-caen-tan. Không dùng 5 bản ghi đọc khác thẻ: 得了 播种 地道 人家 用人. Các từ này dùng giọng máy.
- Chữ có nhiều cách đọc dùng ghi âm âm tiết của Chen Wang theo pinyin trên thẻ: 泡 杂 夹 叉 塞 盛 服 吐 晕 仰 撒 吓 券 卷 曲 剑 哇 圈 横 漂 轮 率 粘 扎 钻 铺 棍 栏 酷 尽 散 混 露 识 折 解 业.
- 14 từ chỉ khác ở thanh nhẹ, vẫn dùng ghi âm và có ghi chú trong `co.json`: 夫人 媳妇 近视 痛快 打交道 佩服 尺寸 码头 徒弟 教训 周到 势力 情形 用处.
- **32 file Lingua Libre** (Wikimedia Commons), người đọc **CanonNi** (CC0), xử lý bằng `tools/them-ghi-am.py`: 附件 内涵 偶像 话筒 王子 公主 公元 剑 夏令营 托运 北极 基因 母语 钓鱼 特长 公正 投诉 周边 一流 出示 回报 长辈 胃口 颈椎 免疫 小气 冲动 不耐烦 总裁 兼职 彩票 羽绒服. Chi tiết trong `nguon.json`.
- **401 từ dùng giọng máy**; danh sách ở `docs/BAO-CAO-HSK6-BUOC-5.md`.
- Ngày tải: 25/12/2026. Chưa có người nghe lại; danh sách cần nghe ở `CAN-NGHE.md`.
