# -*- coding: utf-8 -*-
"""Tạo tools/quan-ly-hinh/tu-khoa.json cho cả 506 từ: nhóm A/B/C, 2–3 từ khóa tiếng Anh theo nghĩa đang dạy, gợi ý chọn ảnh.
Sửa từ khóa ở bảng K dưới đây rồi chạy lại: python3 tools/quan-ly-hinh/tao-tu-khoa.py (giữ nguyên chỉnh sửa tay trong tu-khoa.json nếu có trường "sua_tay": true).
"""
import json, re, pathlib
HERE = pathlib.Path(__file__).resolve().parent; ROOT = HERE.parent.parent
C_NOTE = 'Từ chức năng / trừu tượng: hình dễ gây hiểu sai. Nên bấm Không cần ảnh, trừ khi thấy ảnh thật sự rõ nghĩa.'
K = """
我: child pointing at himself | boy pointing to chest
我们: group of friends together | children group hug
你: child pointing at viewer | pointing at you
你们: pointing at group of people | group of children
您: bowing politely to elder | respectful greeting elderly
他: boy portrait | young man portrait
他们: group of boys | group of men
她: girl portrait | young woman portrait
她们: group of girls | group of women
谁: question mark silhouette | mystery person silhouette
谢谢: saying thank you bow | grateful gesture hands
不客气: smiling welcome gesture | friendly smile you are welcome
对不起: apologizing bow | sorry apology gesture
没关系: it's okay gesture | ok hand sign smile
再见: waving goodbye | child waving hand
请: polite invitation gesture | please come gesture hand
请问: asking a question politely | person asking question
请进: welcome come in door | host opening door welcome
请坐: please sit down chair | offering seat
没什么: shrugging smile | no problem shrug
没事儿: it's okay comforting | reassuring friend
好: thumbs up | good thumbs up child
一: one finger | number one counting
二: two fingers | two apples
三: three fingers | three apples
四: four fingers | four apples
五: five fingers hand | five apples
六: six apples | number six counting
七: seven apples | number seven
八: eight apples | number eight
九: nine apples | number nine
十: ten fingers | ten apples
零: zero empty plate | empty basket
百: hundred coins pile | many dots hundred
两: two apples | pair of shoes
半: half apple | half orange
一半: half cake | apple cut in half
多: many apples pile | lots of candy
少: few apples | small amount
岁: birthday cake candles | child birthday
爸: father portrait | dad with child
爸爸: father and child | dad portrait
妈: mother portrait | mom with child
妈妈: mother and child | mom hugging child
哥: older brother and little sister | big brother
哥哥: older brother with sibling | teenage boy brother
姐: older sister with little brother | big sister
姐姐: older sister with sibling | teenage girl sister
弟: little brother | younger brother child
弟弟: little brother toddler | younger brother boy
妹: little sister | younger sister girl
妹妹: little sister toddler | younger sister child
爷爷: grandfather portrait | grandpa smiling
奶: glass of milk | milk bottle
奶奶: grandmother portrait | grandma smiling
儿子: father and son | mother and son
女儿: mother and daughter | father and daughter
孩子: child portrait | kids playing
子: child portrait | kid
家人: family portrait | happy family
小孩儿: little child | toddler
小朋友: children playing | kindergarten kids
人: person standing | people
男: man standing | male person
女: woman standing | female person
男人: man portrait | adult man
女人: woman portrait | adult woman
男孩儿: boy | little boy smiling
女孩儿: girl | little girl smiling
男生: schoolboy | boy student
女生: schoolgirl | girl student
朋友: two friends | friends smiling together
男朋友: young couple boyfriend | boyfriend girlfriend
女朋友: young couple girlfriend | couple holding hands
老人: elderly person | old man smiling
老师: teacher classroom | teacher blackboard
学生: student desk | pupil studying
同学: classmates | students together classroom
医生: doctor examining patient | doctor white coat
工人: construction worker | factory worker helmet
先生: gentleman suit | businessman
小姐: young lady | young woman smiling
病人: patient in bed | sick person hospital
网友: online friends video chat | chatting online
别人: other people | strangers crowd
去: person walking away | going out door
来: person coming toward | walking toward camera
做: doing work | hands working
哪儿: where question | person looking around
这儿: pointing here | finger pointing down here
那儿: pointing over there | pointing far away
是不是: question gesture | confused question
今天: calendar today | daily calendar
明天: tomorrow calendar | calendar next day
昨天: yesterday calendar | calendar past day
后天: calendar day after tomorrow | calendar days
前天: calendar day before yesterday | calendar days
天: blue sky sun | daytime sky
白天: daytime sunny | sunny day park
早上: early morning sunrise | morning wake up
上午: morning sun | morning school
中午: noon lunch | midday sun
下午: afternoon sun | afternoon park
晚上: night moon | evening city lights
早: early morning | sunrise
晚: night late | evening dark
现在: clock now | watch time
时候: clock time | time
时间: clock | hourglass
小时: hour clock | stopwatch
点: clock o'clock | wall clock
分: minute clock | stopwatch minutes
半天: half day clock | clock half
一会儿: wait a moment | short break
年: calendar year | new year calendar
今年: this year calendar | yearly calendar
明年: next year calendar | calendar new year
去年: last year calendar | old calendar
半年: six months calendar | calendar half year
新年: new year celebration | new year fireworks
月: moon | crescent moon
日: sun | calendar date
号: calendar date | date on calendar
日期: calendar date | date
星期: weekly calendar | week planner
星期日: sunday family picnic | weekend relax
星期天: sunday family picnic | weekend relax
生日: birthday party | birthday cake
有时: sometimes | occasional
有时候: sometimes | occasional
上次: last time | previous
下次: next time | next
先: first place | first in line
最后: last in line | finish line
马上: hurry | right away running
吃: eating food | child eating
吃饭: eating meal | family dinner
饭: meal rice bowl | food
米饭: bowl of rice | cooked rice
早饭: breakfast | breakfast table
午饭: lunch | lunch box
晚饭: dinner | family dinner table
菜: vegetables | vegetable dish
肉: meat | raw meat
鸡蛋: eggs | chicken egg
面包: bread | loaf of bread
面条儿: noodles | bowl of noodles
包子: steamed buns | baozi
水果: fruit | fruit basket
喝: drinking water | child drinking
水: glass of water | water
茶: cup of tea | tea
牛奶: glass of milk | milk
杯: cup | glass
杯子: cup | mug
好吃: delicious food happy | tasty food child
饿: hungry child | hungry person stomach
渴: thirsty | thirsty drinking water
要: want | asking for
想: thinking | child thinking
喜欢: like heart | child loves
看: looking | watching
买: shopping | buying in shop
学: studying | learning child
学习: studying | student studying
学校: school building | school
学院: college building | campus
小学: primary school | elementary school children
中学: high school | secondary school students
大学: university campus | university building
小学生: primary school student | schoolchild backpack
中学生: high school student | teenage student
大学生: university student | college student
上学: going to school | children walking to school
放学: leaving school | kids after school
上课: class lesson | classroom teacher
下课: school break | recess
课: lesson classroom | class
课本: textbook | school book
课文: reading textbook | text lesson
考: exam | test paper
考试: exam | students taking test
教: teaching | teacher teaching
教学楼: school building | classroom building
班: class students | classroom
书: book | books
书包: school backpack | schoolbag
本: books stack | notebook
本子: notebook | exercise book
读书: reading book | child reading
听写: dictation writing | writing while listening
页: book page | open book pages
汉语: Chinese language | learning Chinese
汉字: Chinese characters | calligraphy
中文: Chinese language | Chinese book
外语: foreign language | language learning
字: writing letters | handwriting
写: writing | child writing
读: reading aloud | reading
话: speech bubble | talking
说: speaking | talking
说话: talking | two people talking
问: asking question | raising hand
回答: answering question | student answering
知识: knowledge books | library learning
明白: understanding idea | lightbulb idea
记: taking notes | writing notes
记得: remembering | memory thinking
记住: memorize | remembering
忘: forgetting | forgetful
忘记: forgetting | forgetful person
认真: concentrating studying | focused student
试: trying | try on
会: can do | skill
能: able | can
家: home | house
家里: inside home | living room
住: house living | home
在家: at home | family at home
房子: house | home building
房间: room | bedroom
门: door | front door
门口: doorway | front door entrance
床: bed | bedroom bed
桌子: table | desk
东西: things | objects
衣服: clothes | clothing
穿: putting on clothes | getting dressed
洗: washing | washing hands
洗手间: restroom | bathroom
楼: building | apartment building
楼上: upstairs | stairs up
楼下: downstairs | stairs down
间: room | rooms
钱: money | coins banknotes
钱包: wallet | purse
手机: mobile phone | smartphone
电话: telephone | phone
打电话: phone call | talking on phone
电: electricity | lightning bolt
电脑: computer | laptop
电视: television | tv
电视机: television set | tv set
哪里: where question | map location
这里: here | pointing here
那里: there | pointing there
上: on top | above
下: below | under
前: in front | front
后: behind | back
里: inside | in box
外: outside | outdoors
中: middle | center
中间: middle | in between
旁边: beside | next to
上边: on top | above
下边: below | under
前边: in front | ahead
后边: behind | back
里边: inside | in
外边: outside | outdoors
左: left | left arrow
左边: left side | left arrow
右: right | right arrow
右边: right side | right arrow
东: east compass | sunrise east
东边: east | compass
西: west compass | sunset west
西边: west | compass
南: south compass | south
南边: south | compass
北: north compass | north
北边: north | compass
这边: this side | here
那边: that side | over there
一边: side | one side
来到: arriving | arrival
到: arrive | arrival
回: return | going back
回到: return | back home
回家: going home | coming home
回来: coming back | return
回去: going back | return
走: walking | walk
走路: walking | people walking
跑: child running | person running
进: entering | going in door
进来: come in | entering room
进去: go in | entering
出: exit | going out
出来: come out | exit door
出去: going out | leaving house
起来: standing up | get up
坐: sitting | sitting on chair
坐下: sit down | sitting down
站: standing | bus stop station
从: from | departure
过: crossing | walking across
跟: walking together | following
车: car | vehicle
汽车: car | automobile
火车: passenger train | train
飞机: airplane | aircraft
飞: flying bird | flying
打车: taxi | hailing taxi
开车: driving car | driver
上车: getting into car | boarding bus
下车: getting out of car | leaving bus
车上: inside car | passengers in car
车站: train station | bus station
车票: train ticket | bus ticket
机场: airport | airport terminal
机票: plane ticket | boarding pass
票: ticket | tickets
门票: entrance ticket | admission ticket
路: road | path
马路: street | road traffic
路口: crossroads | intersection
路上: on the road | street walking
远: far away | distance road
地方: place | location
地点: location pin | place
地图: map | world map
北京: Beijing | Forbidden City
中国: China | Great Wall
国: country | flags
国家: country | nation
国外: abroad travel | traveling suitcase
外国: foreign country | world travel
贵: expensive | luxury price
元: Chinese yuan | money coins
毛: coins | small change
商场: shopping mall | mall
商店: shop | store
书店: bookstore | bookshop
饭店: restaurant | hotel restaurant
医院: hospital | hospital building
图书馆: library | library books
电影院: cinema | movie theater
地上: on the ground | floor
花: flower | flowers
拿: holding | picking up
送: giving gift | present
给: giving | handing over
用: using | use tool
有用: useful | handy tool
找: searching | looking for
找到: found | finding
包: bag | handbag
别的: other | others
爱: love heart | family love
爱好: hobbies | hobby
电影: movie | film
球: ball | soccer ball
打球: playing ball | basketball
打: hitting | playing
唱: singing | singer
唱歌: singing | children singing
歌: song music notes | music
玩儿: playing | children playing
好玩儿: fun | having fun
上网: using internet | browsing laptop
网上: online | internet
开玩笑: joking laughing | friends laughing
好看: beautiful | pretty
好听: listening music headphones | beautiful music
笑: laughing | smiling
休息: resting | relaxing
放假: holiday | vacation
睡: sleeping | asleep
睡觉: sleeping in bed | child sleeping
起: getting up | waking up
起床: getting out of bed | waking up morning
上班: going to work | commuting office
下班: leaving work | end of work day
工作: working | office work
开会: meeting | business meeting
请假: day off | leave request
干: doing | working
干什么: what are you doing | question
事: task | things to do
打开: opening | open box
开: open | open door
关: close | switch off
关上: closing | close door
放: putting | placing
帮: helping | help
帮忙: helping each other | helping hand
准备: preparing | getting ready
等: waiting | waiting for bus
动: moving | movement
动作: action pose | movement
着: in progress | doing
看见: seeing | looking
看到: seeing | noticing
看病: doctor visit | seeing a doctor
听: listening | listening ear
听到: hearing | listening
听见: hearing | ear listening
觉得: thinking feeling | opinion
知道: knowing | idea lightbulb
认识: meeting someone | handshake introduction
见: meeting | seeing friend
见面: meeting friends | greeting handshake
叫: calling out | shouting name
名字: name tag | name badge
介绍: introducing | introduction handshake
告诉: telling | whispering
得到: receiving | getting gift
大: big | large elephant
小: small | tiny
高: tall | tall building
坏: broken | broken toy
新: new | brand new
老: old | elderly
快: fast | speed running
慢: slow | snail
冷: shivering cold | cold winter scarf
热: hot weather | sweating sun
忙: busy | busy office
累: tired | exhausted
难: difficult | hard problem
干净: clean | tidy room
白: white | white color
真: real | true
有名: famous | celebrity
重要: important | key
一样: same | identical
对: correct check mark | right
不对: wrong cross | incorrect
错: mistake | wrong
差: bad | poor
行: okay | ok gesture
重: heavy | heavy box
比: compare | comparison
病: sick | illness
生病: sick child | ill in bed
身体: body | healthy body
身上: on body | wearing
手: hand | hands
高兴: happy | joyful child
生气: angry | angry child
天气: weather | weather forecast
风: wind | windy
雨: rain | rainy day
下雨: raining | rain umbrella
树: tree | trees
山: mountain | mountains
"""
def main():
    src = (ROOT / 'js/data-hsk1.js').read_text(encoding='utf8')
    units = re.findall(r'\["([^"]*)","[^"]*",`(.*?)`,`(.*?)`\]', src, re.S)
    W = [l.split('|')[0].strip() for _, w, _ in units for l in w.strip().splitlines()]
    kw = {}
    for l in K.strip().splitlines():
        h, v = l.split(':', 1); kw[h.strip()] = [x.strip() for x in v.split('|') if x.strip()]
    aud = (pathlib.Path('/Users/trangphung/Test 2 Folder/image-manager-audit/audit.py')).read_text(encoding='utf8')
    C = set(re.search(r"C = set\('(.*?)'\.split", aud).group(1).split()); B = set(re.search(r"B = set\('(.*?)'\.split", aud).group(1).split())
    old = json.loads((HERE / 'tu-khoa.json').read_text(encoding='utf8')) if (HERE / 'tu-khoa.json').exists() else {}
    out = {'_ghi_chu': 'Từ khóa tìm ảnh (tiếng Anh) theo nghĩa đang dạy. nhom: A minh họa trực tiếp, B tình huống, C khó minh họa. Tạo bằng tao-tu-khoa.py; mục có "sua_tay": true được giữ khi chạy lại.'}
    miss = []
    for h in W:
        if h in old and old[h].get('sua_tay'): out[h] = old[h]; continue
        g = 'C' if h in C else 'B' if h in B else 'A'
        e = {'nhom': g, 'tu_khoa': kw.get(h, [])}
        if h in old and old[h].get('goi_y'): e['goi_y'] = old[h]['goi_y']
        elif g == 'C': e['goi_y'] = C_NOTE
        if not e['tu_khoa'] and g != 'C': miss.append(h)
        out[h] = e
    (HERE / 'tu-khoa.json').write_text(json.dumps(out, ensure_ascii=False, indent=0) + '\n', encoding='utf8')
    print(len(out) - 1, 'từ; thiếu từ khóa (nhóm A/B):', miss)
if __name__ == '__main__': main()
