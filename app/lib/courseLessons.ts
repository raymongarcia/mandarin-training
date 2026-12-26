// The main course: it follows the lesson order of the HSK Standard Course textbooks 1, 2 and 3
// (15 + 15 + 20 lessons). Each lesson lists the words that textbook lesson introduces, then three
// original practice phrases built only from words taught so far (checked in courseLessons.test.ts).
// Pinyin shows 一 and 不 with the tone they have when spoken.

export type LessonPhrase = {
  hanzi: string;
  pinyin: string;
  meaning: string;
};

export type CourseLesson = {
  id: string;
  audience: "kids" | "casual" | "business";
  unit: number;
  number: number;
  title: string;
  focus: string;
  /** New HSK words to memorize. Lessons without a word list memorize their phrases instead. */
  words?: LessonPhrase[];
  /** Exactly three: saved quiz progress holds at most three answers. */
  phrases: LessonPhrase[];
};

/** [hanzi, pinyin, meaning] */
type Entry = [string, string, string];

type HskLessonSeed = {
  title: string;
  /** Title of the matching lesson in the HSK Standard Course textbook. */
  textbookTitle: string;
  focus: string;
  words: Entry[];
  phrases: [Entry, Entry, Entry];
};

const hsk1: HskLessonSeed[] = [
  { title: "Hello", textbookTitle: "你好", focus: "Learn Pinyin and tones, say hello and apologize.", words: [
    ["你", "nǐ", "you"], ["好", "hǎo", "good; well"], ["您", "nín", "you (polite)"], ["你们", "nǐmen", "you (plural)"],
    ["对不起", "duìbuqǐ", "sorry"], ["没关系", "méi guānxi", "that's OK"],
  ], phrases: [
    ["您好", "nín hǎo", "Hello (polite)"],
    ["你们好", "nǐmen hǎo", "Hello, everyone"],
    ["没关系", "méi guānxi", "That's OK"],
  ] },
  { title: "Thank you", textbookTitle: "谢谢你", focus: "Say thank you, answer thanks and say goodbye.", words: [
    ["谢谢", "xièxie", "to thank; thanks"], ["不", "bù", "no; not"], ["不客气", "bú kèqi", "you're welcome"], ["再见", "zàijiàn", "goodbye"],
  ], phrases: [
    ["谢谢你", "xièxie nǐ", "Thank you"],
    ["不客气", "bú kèqi", "You're welcome"],
    ["谢谢您，再见", "xièxie nín, zàijiàn", "Thank you, goodbye"],
  ] },
  { title: "What's your name?", textbookTitle: "你叫什么名字", focus: "Ask names, and say who you are with 是.", words: [
    ["叫", "jiào", "to be called"], ["什么", "shénme", "what"], ["名字", "míngzi", "name"], ["我", "wǒ", "I; me"],
    ["是", "shì", "to be"], ["老师", "lǎoshī", "teacher"], ["吗", "ma", "question particle"], ["学生", "xuésheng", "student"],
    ["人", "rén", "person"], ["中国", "Zhōngguó", "China"], ["美国", "Měiguó", "the United States"],
  ], phrases: [
    ["你叫什么名字？", "nǐ jiào shénme míngzi?", "What's your name?"],
    ["我是老师，不是学生", "wǒ shì lǎoshī, bú shì xuésheng", "I'm a teacher, not a student"],
    ["您是中国人吗？", "nín shì Zhōngguó rén ma?", "Are you Chinese?"],
  ] },
  { title: "Who is she?", textbookTitle: "她是我的汉语老师", focus: "Introduce people and ask about nationality.", words: [
    ["她", "tā", "she; her"], ["他", "tā", "he; him"], ["谁", "shéi", "who"], ["的", "de", "possessive particle"],
    ["汉语", "Hànyǔ", "Chinese language"], ["哪", "nǎ", "which"], ["国", "guó", "country"], ["呢", "ne", "and…? (follow-up question)"],
    ["同学", "tóngxué", "classmate"], ["朋友", "péngyou", "friend"],
  ], phrases: [
    ["她是谁？", "tā shì shéi?", "Who is she?"],
    ["他是我的朋友", "tā shì wǒ de péngyou", "He is my friend"],
    ["你是哪国人？", "nǐ shì nǎ guó rén?", "Which country are you from?"],
  ] },
  { title: "Family and age", textbookTitle: "她女儿今年二十岁", focus: "Count from one to ten, and talk about family and age.", words: [
    ["一", "yī", "one"], ["二", "èr", "two"], ["三", "sān", "three"], ["四", "sì", "four"], ["五", "wǔ", "five"],
    ["六", "liù", "six"], ["七", "qī", "seven"], ["八", "bā", "eight"], ["九", "jiǔ", "nine"], ["十", "shí", "ten"],
    ["家", "jiā", "family; home"], ["有", "yǒu", "to have; there is"], ["口", "kǒu", "measure word for family members"],
    ["女儿", "nǚ'ér", "daughter"], ["几", "jǐ", "how many (small number)"], ["岁", "suì", "years old"],
    ["了", "le", "particle for a change or completed action"], ["今年", "jīnnián", "this year"], ["多", "duō", "how (much); many"], ["大", "dà", "big; old (age)"],
  ], phrases: [
    ["你家有几口人？", "nǐ jiā yǒu jǐ kǒu rén?", "How many people are in your family?"],
    ["你今年多大了？", "nǐ jīnnián duō dà le?", "How old are you this year?"],
    ["我女儿五岁了", "wǒ nǚ'ér wǔ suì le", "My daughter is five years old"],
  ] },
  { title: "I can speak Chinese", textbookTitle: "我会说汉语", focus: "Say what you can do with 会, and ask how with 怎么.", words: [
    ["会", "huì", "can; to know how to"], ["说", "shuō", "to speak; to say"], ["妈妈", "māma", "mom"], ["菜", "cài", "dish; cuisine"],
    ["很", "hěn", "very"], ["好吃", "hǎochī", "delicious"], ["做", "zuò", "to do; to make"], ["写", "xiě", "to write"],
    ["汉字", "Hànzì", "Chinese character"], ["字", "zì", "character; word"], ["怎么", "zěnme", "how"], ["读", "dú", "to read aloud"],
  ], phrases: [
    ["你会说汉语吗？", "nǐ huì shuō Hànyǔ ma?", "Can you speak Chinese?"],
    ["我妈妈会做中国菜", "wǒ māma huì zuò Zhōngguó cài", "My mom can cook Chinese food"],
    ["你的名字怎么写？", "nǐ de míngzi zěnme xiě?", "How do you write your name?"],
  ] },
  { title: "What's the date today?", textbookTitle: "今天几号", focus: "Talk about dates, days of the week and where you're going.", words: [
    ["请", "qǐng", "please"], ["问", "wèn", "to ask"], ["今天", "jīntiān", "today"], ["号", "hào", "day of the month; number"],
    ["月", "yuè", "month"], ["星期", "xīngqī", "week"], ["昨天", "zuótiān", "yesterday"], ["明天", "míngtiān", "tomorrow"],
    ["去", "qù", "to go"], ["学校", "xuéxiào", "school"], ["看", "kàn", "to look; to read; to watch"], ["书", "shū", "book"],
  ], phrases: [
    ["请问，今天几号？", "qǐngwèn, jīntiān jǐ hào?", "Excuse me, what's the date today?"],
    ["明天是星期三", "míngtiān shì xīngqīsān", "Tomorrow is Wednesday"],
    ["我去学校看书", "wǒ qù xuéxiào kàn shū", "I'm going to school to read"],
  ] },
  { title: "I'd like some tea", textbookTitle: "我想喝茶", focus: "Say what you'd like to eat, drink or buy, and ask the price.", words: [
    ["想", "xiǎng", "would like to; to think"], ["喝", "hē", "to drink"], ["茶", "chá", "tea"], ["吃", "chī", "to eat"],
    ["米饭", "mǐfàn", "cooked rice"], ["下午", "xiàwǔ", "afternoon"], ["商店", "shāngdiàn", "shop"], ["买", "mǎi", "to buy"],
    ["个", "gè", "general measure word"], ["杯子", "bēizi", "cup"], ["这", "zhè", "this"], ["那", "nà", "that"],
    ["多少", "duōshao", "how many; how much"], ["钱", "qián", "money"], ["块", "kuài", "yuan (spoken)"],
  ], phrases: [
    ["你想喝什么？", "nǐ xiǎng hē shénme?", "What would you like to drink?"],
    ["我想买这个杯子", "wǒ xiǎng mǎi zhège bēizi", "I'd like to buy this cup"],
    ["那个多少钱？", "nàge duōshao qián?", "How much is that one?"],
  ] },
  { title: "Where do you work?", textbookTitle: "你儿子在哪儿工作", focus: "Say where people and things are, and where someone works.", words: [
    ["小", "xiǎo", "small"], ["猫", "māo", "cat"], ["狗", "gǒu", "dog"], ["在", "zài", "to be at; in"],
    ["哪儿", "nǎr", "where"], ["那儿", "nàr", "there"], ["椅子", "yǐzi", "chair"], ["下", "xià", "under; below"],
    ["下面", "xiàmiàn", "underneath"], ["工作", "gōngzuò", "to work; job"], ["儿子", "érzi", "son"], ["爸爸", "bàba", "dad"],
    ["医院", "yīyuàn", "hospital"], ["医生", "yīshēng", "doctor"],
  ], phrases: [
    ["你在哪儿工作？", "nǐ zài nǎr gōngzuò?", "Where do you work?"],
    ["我爸爸是医生", "wǒ bàba shì yīshēng", "My dad is a doctor"],
    ["小猫在椅子下面", "xiǎo māo zài yǐzi xiàmiàn", "The kitten is under the chair"],
  ] },
  { title: "Can I sit here?", textbookTitle: "我能坐这儿吗", focus: "Describe what is where, and ask permission with 能.", words: [
    ["桌子", "zhuōzi", "table; desk"], ["上", "shàng", "on; above"], ["电脑", "diànnǎo", "computer"], ["和", "hé", "and"],
    ["本", "běn", "measure word for books"], ["里", "lǐ", "in; inside"], ["前面", "qiánmiàn", "front"], ["后面", "hòumiàn", "back; behind"],
    ["这儿", "zhèr", "here"], ["没有", "méiyǒu", "not have; there isn't"], ["能", "néng", "can; may"], ["坐", "zuò", "to sit; to travel by"],
  ], phrases: [
    ["我能坐这儿吗？", "wǒ néng zuò zhèr ma?", "Can I sit here?"],
    ["桌子上有一本书", "zhuōzi shàng yǒu yì běn shū", "There is a book on the table"],
    ["前面没有人", "qiánmiàn méiyǒu rén", "There is nobody in front"],
  ] },
  { title: "What time is it now?", textbookTitle: "现在几点", focus: "Tell the time and say when things happen.", words: [
    ["现在", "xiànzài", "now"], ["点", "diǎn", "o'clock"], ["分", "fēn", "minute"], ["中午", "zhōngwǔ", "noon"],
    ["吃饭", "chī fàn", "to have a meal"], ["时候", "shíhou", "time; moment"], ["回", "huí", "to return"], ["我们", "wǒmen", "we; us"],
    ["电影", "diànyǐng", "film"], ["住", "zhù", "to live; to stay"], ["前", "qián", "before; ago"], ["北京", "Běijīng", "Beijing"],
  ], phrases: [
    ["现在几点？", "xiànzài jǐ diǎn?", "What time is it now?"],
    ["我们中午十二点吃饭", "wǒmen zhōngwǔ shí'èr diǎn chī fàn", "We eat at twelve noon"],
    ["你什么时候回家？", "nǐ shénme shíhou huí jiā?", "When are you going home?"],
  ] },
  { title: "How's the weather?", textbookTitle: "明天天气怎么样", focus: "Talk about the weather and how someone is.", words: [
    ["天气", "tiānqì", "weather"], ["怎么样", "zěnmeyàng", "how is it"], ["太", "tài", "too; extremely"], ["热", "rè", "hot"],
    ["冷", "lěng", "cold"], ["下雨", "xià yǔ", "to rain"], ["小姐", "xiǎojiě", "Miss"], ["来", "lái", "to come"],
    ["身体", "shēntǐ", "body; health"], ["爱", "ài", "to love; to like"], ["些", "xiē", "some; a few"], ["水果", "shuǐguǒ", "fruit"], ["水", "shuǐ", "water"],
  ], phrases: [
    ["明天天气怎么样？", "míngtiān tiānqì zěnmeyàng?", "How's the weather tomorrow?"],
    ["今天太热了", "jīntiān tài rè le", "It's too hot today"],
    ["你想吃些水果吗？", "nǐ xiǎng chī xiē shuǐguǒ ma?", "Would you like some fruit?"],
  ] },
  { title: "What are you doing?", textbookTitle: "他在学做中国菜呢", focus: "Answer the phone and say what is happening right now with 在…呢.", words: [
    ["喂", "wéi", "hello (on the phone)"], ["也", "yě", "also; too"], ["学习", "xuéxí", "to study"], ["上午", "shàngwǔ", "morning"],
    ["睡觉", "shuìjiào", "to sleep"], ["电视", "diànshì", "television"], ["喜欢", "xǐhuan", "to like"], ["给", "gěi", "to; to give"],
    ["打电话", "dǎ diànhuà", "to make a phone call"], ["吧", "ba", "particle for a suggestion"],
  ], phrases: [
    ["喂，你在做什么呢？", "wéi, nǐ zài zuò shénme ne?", "Hello, what are you doing?"],
    ["我在学习汉语呢", "wǒ zài xuéxí Hànyǔ ne", "I'm studying Chinese"],
    ["明天给我打电话吧", "míngtiān gěi wǒ dǎ diànhuà ba", "Call me tomorrow"],
  ] },
  { title: "Going shopping", textbookTitle: "她买了不少衣服", focus: "Say what you bought or saw, using 了 for finished actions.", words: [
    ["东西", "dōngxi", "thing"], ["一点儿", "yìdiǎnr", "a little; some"], ["苹果", "píngguǒ", "apple"], ["看见", "kànjiàn", "to see"],
    ["先生", "xiānsheng", "Mr.; sir"], ["开", "kāi", "to drive; to open"], ["车", "chē", "car; vehicle"], ["回来", "huílai", "to come back"],
    ["分钟", "fēnzhōng", "minute (length of time)"], ["漂亮", "piàoliang", "pretty"], ["啊", "a", "particle showing feeling"], ["少", "shǎo", "few; little"],
    ["不少", "bù shǎo", "quite a few"], ["这些", "zhèxiē", "these"], ["都", "dōu", "all; both"], ["衣服", "yīfu", "clothes"],
  ], phrases: [
    ["我买了一点儿苹果", "wǒ mǎile yìdiǎnr píngguǒ", "I bought some apples"],
    ["这些衣服都很漂亮", "zhèxiē yīfu dōu hěn piàoliang", "These clothes are all pretty"],
    ["你看见我的东西了吗？", "nǐ kànjiàn wǒ de dōngxi le ma?", "Have you seen my things?"],
  ] },
  { title: "I came by plane", textbookTitle: "我是坐飞机来的", focus: "Say when, where and how something happened with 是…的.", words: [
    ["认识", "rènshi", "to know; to meet (someone)"], ["年", "nián", "year"], ["大学", "dàxué", "university"], ["饭店", "fàndiàn", "restaurant; hotel"],
    ["出租车", "chūzūchē", "taxi"], ["一起", "yìqǐ", "together"], ["高兴", "gāoxìng", "happy"], ["听", "tīng", "to listen"], ["飞机", "fēijī", "airplane"],
  ], phrases: [
    ["很高兴认识你", "hěn gāoxìng rènshi nǐ", "Nice to meet you"],
    ["你是怎么来的？", "nǐ shì zěnme lái de?", "How did you get here?"],
    ["我们坐出租车去饭店", "wǒmen zuò chūzūchē qù fàndiàn", "We're taking a taxi to the restaurant"],
  ] },
];

const hsk2: HskLessonSeed[] = [
  { title: "The best time to travel", textbookTitle: "九月去北京旅游最好", focus: "Give an opinion with 觉得, say what is best with 最, and ask why.", words: [
    ["旅游", "lǚyóu", "to travel"], ["觉得", "juéde", "to think; to feel"], ["最", "zuì", "most"], ["为什么", "wèishénme", "why"],
    ["运动", "yùndòng", "to exercise; sport"], ["踢足球", "tī zúqiú", "to play soccer"], ["要", "yào", "to want; will"], ["新", "xīn", "new"],
    ["它", "tā", "it"], ["眼睛", "yǎnjing", "eye"],
  ], phrases: [
    ["我觉得九月最好", "wǒ juéde jiǔyuè zuì hǎo", "I think September is best"],
    ["你为什么不去旅游？", "nǐ wèishénme bú qù lǚyóu?", "Why don't you go traveling?"],
    ["我们一起去踢足球吧", "wǒmen yìqǐ qù tī zúqiú ba", "Let's go play soccer together"],
  ] },
  { title: "My daily routine", textbookTitle: "我每天六点起床", focus: "Describe what you do every day and how you feel.", words: [
    ["每", "měi", "every"], ["早上", "zǎoshang", "early morning"], ["起床", "qǐchuáng", "to get up"], ["跑步", "pǎobù", "to run"],
    ["药", "yào", "medicine"], ["生病", "shēngbìng", "to get sick"], ["出", "chū", "to go out"], ["出院", "chūyuàn", "to leave the hospital"],
    ["高", "gāo", "tall; high"], ["米", "mǐ", "meter"], ["知道", "zhīdào", "to know"], ["休息", "xiūxi", "to rest"],
    ["忙", "máng", "busy"], ["时间", "shíjiān", "time"],
  ], phrases: [
    ["我每天早上六点起床", "wǒ měi tiān zǎoshang liù diǎn qǐchuáng", "I get up at six every morning"],
    ["你今天忙吗？", "nǐ jīntiān máng ma?", "Are you busy today?"],
    ["我生病了，要休息", "wǒ shēngbìng le, yào xiūxi", "I'm sick and need to rest"],
  ] },
  { title: "The red one is mine", textbookTitle: "左边那个红色的是我的", focus: "Point out which one you mean by color and position.", words: [
    ["手表", "shǒubiǎo", "wristwatch"], ["千", "qiān", "thousand"], ["报纸", "bàozhǐ", "newspaper"], ["送", "sòng", "to deliver; to give"],
    ["一下", "yíxià", "a bit; briefly"], ["牛奶", "niúnǎi", "milk"], ["房间", "fángjiān", "room"], ["丈夫", "zhàngfu", "husband"],
    ["旁边", "pángbiān", "beside"], ["真", "zhēn", "really"], ["颜色", "yánsè", "color"], ["粉色", "fěnsè", "pink"],
    ["红", "hóng", "red"], ["左边", "zuǒbian", "left side"],
  ], phrases: [
    ["这个颜色真漂亮", "zhège yánsè zhēn piàoliang", "This color is really pretty"],
    ["红色的手表是我的", "hóngsè de shǒubiǎo shì wǒ de", "The red watch is mine"],
    ["我丈夫在左边的房间", "wǒ zhàngfu zài zuǒbian de fángjiān", "My husband is in the room on the left"],
  ] },
  { title: "Birthdays and introductions", textbookTitle: "这个工作是他帮我介绍的", focus: "Wish someone well, introduce people, and say what has already happened.", words: [
    ["生日", "shēngrì", "birthday"], ["快乐", "kuàilè", "happy"], ["接", "jiē", "to answer (the phone); to receive"], ["晚上", "wǎnshang", "evening; night"],
    ["非常", "fēicháng", "extremely"], ["开始", "kāishǐ", "to begin"], ["已经", "yǐjīng", "already"], ["长", "cháng", "long"],
    ["两", "liǎng", "two (of something)"], ["帮", "bāng", "to help"], ["介绍", "jièshào", "to introduce"],
  ], phrases: [
    ["生日快乐！", "shēngrì kuàilè!", "Happy birthday!"],
    ["我介绍一下，这是我的同学", "wǒ jièshào yíxià, zhè shì wǒ de tóngxué", "Let me introduce you: this is my classmate"],
    ["电影已经开始了", "diànyǐng yǐjīng kāishǐ le", "The film has already started"],
  ] },
  { title: "I'll take this one", textbookTitle: "就买这件吧", focus: "Make a choice, and say something is fairly good with 还.", words: [
    ["外面", "wàimiàn", "outside"], ["准备", "zhǔnbèi", "to prepare; to plan"], ["就", "jiù", "just; then"], ["鱼", "yú", "fish"],
    ["件", "jiàn", "measure word for clothes and matters"], ["还", "hái", "fairly; still; also"], ["可以", "kěyǐ", "OK; can"], ["不错", "búcuò", "not bad; pretty good"],
    ["考试", "kǎoshì", "exam; to take an exam"], ["咖啡", "kāfēi", "coffee"], ["对", "duì", "to; for; correct"], ["意思", "yìsi", "meaning"], ["以后", "yǐhòu", "after; later"],
  ], phrases: [
    ["这件衣服还可以", "zhè jiàn yīfu hái kěyǐ", "This piece of clothing is OK"],
    ["我在准备考试", "wǒ zài zhǔnbèi kǎoshì", "I'm preparing for an exam"],
    ["这个字是什么意思？", "zhège zì shì shénme yìsi?", "What does this character mean?"],
  ] },
  { title: "Why aren't you eating?", textbookTitle: "你怎么不吃了", focus: "Give reasons with 因为 and 所以, and talk about food and sports.", words: [
    ["门", "mén", "door"], ["外", "wài", "outside; outer"], ["自行车", "zìxíngchē", "bicycle"], ["羊肉", "yángròu", "lamb; mutton"],
    ["面条", "miàntiáo", "noodles"], ["打篮球", "dǎ lánqiú", "to play basketball"], ["因为", "yīnwèi", "because"], ["所以", "suǒyǐ", "so; therefore"],
    ["游泳", "yóuyǒng", "to swim"], ["经常", "jīngcháng", "often"], ["公斤", "gōngjīn", "kilogram"], ["姐姐", "jiějie", "older sister"],
  ], phrases: [
    ["因为下雨，所以我没去", "yīnwèi xià yǔ, suǒyǐ wǒ méi qù", "I didn't go because it was raining"],
    ["我姐姐经常去游泳", "wǒ jiějie jīngcháng qù yóuyǒng", "My older sister often goes swimming"],
    ["羊肉面条很好吃", "yángròu miàntiáo hěn hǎochī", "Lamb noodles are delicious"],
  ] },
  { title: "Is it far?", textbookTitle: "你家离公司远吗", focus: "Talk about distance with 离 and how long a trip takes.", words: [
    ["教室", "jiàoshì", "classroom"], ["机场", "jīchǎng", "airport"], ["路", "lù", "road"], ["离", "lí", "to be away from"],
    ["公司", "gōngsī", "company"], ["远", "yuǎn", "far"], ["公共汽车", "gōnggòng qìchē", "bus"], ["小时", "xiǎoshí", "hour"],
    ["慢", "màn", "slow"], ["快", "kuài", "fast; soon"], ["过", "guò", "to spend (time); to celebrate"], ["走", "zǒu", "to walk; to leave"], ["到", "dào", "to arrive; to"],
  ], phrases: [
    ["你家离公司远吗？", "nǐ jiā lí gōngsī yuǎn ma?", "Is your home far from the office?"],
    ["坐公共汽车要一个小时", "zuò gōnggòng qìchē yào yí gè xiǎoshí", "It takes an hour by bus"],
    ["我快到机场了", "wǒ kuài dào jīchǎng le", "I'm almost at the airport"],
  ] },
  { title: "Let me think about it", textbookTitle: "让我想想再告诉你", focus: "Put off an answer politely and ask someone to wait.", words: [
    ["再", "zài", "again; then"], ["让", "ràng", "to let"], ["告诉", "gàosu", "to tell"], ["等", "děng", "to wait"],
    ["找", "zhǎo", "to look for"], ["事情", "shìqing", "matter; thing"], ["服务员", "fúwùyuán", "waiter; attendant"], ["白", "bái", "white"],
    ["黑", "hēi", "black"], ["贵", "guì", "expensive"],
  ], phrases: [
    ["请等一下", "qǐng děng yíxià", "Please wait a moment"],
    ["我明天再告诉你", "wǒ míngtiān zài gàosu nǐ", "I'll tell you tomorrow"],
    ["你在找什么？", "nǐ zài zhǎo shénme?", "What are you looking for?"],
  ] },
  { title: "Questions and mistakes", textbookTitle: "题太多，我没做完", focus: "Say whether you finished or understood, using result words like 完 and 懂.", words: [
    ["错", "cuò", "wrong"], ["从", "cóng", "from"], ["跳舞", "tiàowǔ", "to dance"], ["第一", "dì yī", "first"],
    ["希望", "xīwàng", "to hope"], ["问题", "wèntí", "question; problem"], ["欢迎", "huānyíng", "to welcome"], ["上班", "shàngbān", "to go to work"],
    ["懂", "dǒng", "to understand"], ["完", "wán", "to finish"], ["题", "tí", "question (on a test)"],
  ], phrases: [
    ["对不起，我没听懂", "duìbuqǐ, wǒ méi tīngdǒng", "Sorry, I didn't understand"],
    ["你有什么问题吗？", "nǐ yǒu shénme wèntí ma?", "Do you have any questions?"],
    ["我从九点开始上班", "wǒ cóng jiǔ diǎn kāishǐ shàngbān", "I start work at nine"],
  ] },
  { title: "Stop looking, it's here", textbookTitle: "别找了，手机在桌子上呢", focus: "Tell someone not to do something with 别, and say what is in progress.", words: [
    ["课", "kè", "class; lesson"], ["帮助", "bāngzhù", "to help; help"], ["别", "bié", "don't"], ["哥哥", "gēge", "older brother"],
    ["鸡蛋", "jīdàn", "egg"], ["西瓜", "xīguā", "watermelon"], ["正在", "zhèngzài", "in the middle of (doing)"], ["手机", "shǒujī", "mobile phone"], ["洗", "xǐ", "to wash"],
  ], phrases: [
    ["别找了，手机在这儿", "bié zhǎo le, shǒujī zài zhèr", "Stop looking, the phone is here"],
    ["哥哥正在洗衣服", "gēge zhèngzài xǐ yīfu", "My older brother is washing clothes"],
    ["谢谢你的帮助", "xièxie nǐ de bāngzhù", "Thank you for your help"],
  ] },
  { title: "Comparing people and things", textbookTitle: "他比我大三岁", focus: "Compare with 比, and ask someone's surname politely.", words: [
    ["唱歌", "chànggē", "to sing"], ["男", "nán", "male"], ["女", "nǚ", "female"], ["孩子", "háizi", "child"],
    ["右边", "yòubian", "right side"], ["比", "bǐ", "than; compared with"], ["便宜", "piányi", "cheap"], ["说话", "shuōhuà", "to talk"],
    ["可能", "kěnéng", "maybe; possible"], ["去年", "qùnián", "last year"], ["姓", "xìng", "surname; to be surnamed"],
  ], phrases: [
    ["这个比那个便宜", "zhège bǐ nàge piányi", "This one is cheaper than that one"],
    ["哥哥比我大两岁", "gēge bǐ wǒ dà liǎng suì", "My older brother is two years older than me"],
    ["您贵姓？", "nín guìxìng?", "May I ask your surname?"],
  ] },
  { title: "You speak very well", textbookTitle: "你穿得太少了", focus: "Say how well something is done with 得.", words: [
    ["得", "de", "links a verb to how it is done"], ["妻子", "qīzi", "wife"], ["雪", "xuě", "snow"], ["零", "líng", "zero"],
    ["度", "dù", "degree"], ["穿", "chuān", "to wear"], ["进", "jìn", "to enter"], ["弟弟", "dìdi", "younger brother"], ["近", "jìn", "near"],
  ], phrases: [
    ["你说得很好", "nǐ shuō de hěn hǎo", "You speak very well"],
    ["外面在下雪", "wàimiàn zài xià xuě", "It's snowing outside"],
    ["请进，请坐", "qǐng jìn, qǐng zuò", "Please come in and have a seat"],
  ] },
  { title: "The door is open", textbookTitle: "门开着呢", focus: "Describe a state with 着 and give simple directions.", words: [
    ["着", "zhe", "particle for an ongoing state"], ["手", "shǒu", "hand"], ["拿", "ná", "to hold; to take"], ["铅笔", "qiānbǐ", "pencil"],
    ["班", "bān", "class (group)"], ["笑", "xiào", "to laugh; to smile"], ["宾馆", "bīnguǎn", "hotel"], ["一直", "yìzhí", "straight; all along"],
    ["往", "wǎng", "toward"], ["路口", "lùkǒu", "intersection"],
  ], phrases: [
    ["教室的门开着呢", "jiàoshì de mén kāizhe ne", "The classroom door is open"],
    ["请一直往前走", "qǐng yìzhí wǎng qián zǒu", "Please go straight ahead"],
    ["宾馆在路口旁边", "bīnguǎn zài lùkǒu pángbiān", "The hotel is beside the intersection"],
  ] },
  { title: "Have you seen it?", textbookTitle: "你看过那个电影吗", focus: "Talk about experiences with 过, and contrast ideas with 虽然…但是.", words: [
    ["有意思", "yǒu yìsi", "interesting"], ["虽然", "suīrán", "although"], ["但是", "dànshì", "but"], ["次", "cì", "time (occurrence)"],
    ["玩儿", "wánr", "to play; to have fun"], ["晴", "qíng", "sunny; clear"], ["百", "bǎi", "hundred"],
  ], phrases: [
    ["你去过中国吗？", "nǐ qùguo Zhōngguó ma?", "Have you been to China?"],
    ["这本书很有意思", "zhè běn shū hěn yǒu yìsi", "This book is interesting"],
    ["虽然很贵，但是我很喜欢", "suīrán hěn guì, dànshì wǒ hěn xǐhuan", "It's expensive, but I like it a lot"],
  ] },
  { title: "New Year is coming", textbookTitle: "新年就要到了", focus: "Say what is about to happen with 要…了, and buy a ticket.", words: [
    ["日", "rì", "day; date"], ["新年", "xīnnián", "New Year"], ["票", "piào", "ticket"], ["火车站", "huǒchēzhàn", "train station"],
    ["大家", "dàjiā", "everyone"], ["更", "gèng", "even more"], ["妹妹", "mèimei", "younger sister"], ["阴", "yīn", "overcast"],
  ], phrases: [
    ["大家新年快乐！", "dàjiā xīnnián kuàilè!", "Happy New Year, everyone!"],
    ["火车站离这儿远吗？", "huǒchēzhàn lí zhèr yuǎn ma?", "Is the train station far from here?"],
    ["你买票了吗？", "nǐ mǎi piào le ma?", "Did you buy the tickets?"],
  ] },
];

const hsk3: HskLessonSeed[] = [
  { title: "Weekend plans", textbookTitle: "周末你有什么打算", focus: "Talk about plans, homework and packing for a trip.", words: [
    ["周末", "zhōumò", "weekend"], ["打算", "dǎsuàn", "to plan; plan"], ["跟", "gēn", "with"], ["游戏", "yóuxì", "game"],
    ["作业", "zuòyè", "homework"], ["着急", "zháojí", "to worry; anxious"], ["复习", "fùxí", "to review"], ["南方", "nánfāng", "the south"],
    ["北方", "běifāng", "the north"], ["面包", "miànbāo", "bread"], ["带", "dài", "to bring; to carry"], ["地图", "dìtú", "map"], ["搬", "bān", "to move (house, things)"],
  ], phrases: [
    ["周末你有什么打算？", "zhōumò nǐ yǒu shénme dǎsuàn?", "What are your plans for the weekend?"],
    ["我打算跟朋友去旅游", "wǒ dǎsuàn gēn péngyou qù lǚyóu", "I plan to travel with a friend"],
    ["别着急", "bié zháojí", "Don't worry"],
  ] },
  { title: "When will he be back?", textbookTitle: "他什么时候回来", focus: "Ask for someone at the office, and say what hurts.", words: [
    ["腿", "tuǐ", "leg"], ["疼", "téng", "to hurt"], ["脚", "jiǎo", "foot"], ["树", "shù", "tree"],
    ["容易", "róngyì", "easy"], ["难", "nán", "difficult"], ["太太", "tàitai", "Mrs.; wife"], ["秘书", "mìshū", "secretary"],
    ["经理", "jīnglǐ", "manager"], ["办公室", "bàngōngshì", "office"], ["辆", "liàng", "measure word for vehicles"], ["楼", "lóu", "building; floor"],
    ["把", "bǎ", "measure word for things with a handle"], ["伞", "sǎn", "umbrella"], ["胖", "pàng", "fat"], ["其实", "qíshí", "actually"], ["瘦", "shòu", "thin"],
  ], phrases: [
    ["经理在办公室吗？", "jīnglǐ zài bàngōngshì ma?", "Is the manager in the office?"],
    ["汉语其实不难", "Hànyǔ qíshí bù nán", "Chinese actually isn't difficult"],
    ["我的腿很疼", "wǒ de tuǐ hěn téng", "My leg hurts a lot"],
  ] },
  { title: "Tea or coffee?", textbookTitle: "桌子上放着很多饮料", focus: "Offer a choice with 还是, and describe clothes and drinks.", words: [
    ["还是", "háishi", "or (in a question)"], ["爬山", "pá shān", "to climb a mountain; to hike"], ["小心", "xiǎoxīn", "to be careful"], ["条", "tiáo", "measure word for long, thin things"],
    ["裤子", "kùzi", "pants"], ["记得", "jìde", "to remember"], ["衬衫", "chènshān", "shirt"], ["元", "yuán", "yuan (written)"],
    ["新鲜", "xīnxiān", "fresh"], ["甜", "tián", "sweet"], ["只", "zhǐ", "only"], ["放", "fàng", "to put"],
    ["饮料", "yǐnliào", "drink"], ["或者", "huòzhě", "or (in a statement)"], ["舒服", "shūfu", "comfortable"], ["花", "huā", "flower"], ["绿", "lǜ", "green"], ["又", "yòu", "again; both…and"],
  ], phrases: [
    ["你想喝茶还是咖啡？", "nǐ xiǎng hē chá háishi kāfēi?", "Would you like tea or coffee?"],
    ["这条裤子很舒服", "zhè tiáo kùzi hěn shūfu", "These pants are comfortable"],
    ["爬山的时候要小心", "pá shān de shíhou yào xiǎoxīn", "Be careful when you're hiking"],
  ] },
  { title: "Describing people", textbookTitle: "她总是笑着跟客人说话", focus: "Describe someone's character and habits with 总是.", words: [
    ["比赛", "bǐsài", "competition; match"], ["照片", "zhàopiàn", "photo"], ["年级", "niánjí", "grade (school year)"], ["聪明", "cōngming", "clever"],
    ["热情", "rèqíng", "warm; enthusiastic"], ["努力", "nǔlì", "hard-working"], ["总是", "zǒngshì", "always"], ["回答", "huídá", "to answer"],
    ["站", "zhàn", "to stand"], ["饿", "è", "hungry"], ["超市", "chāoshì", "supermarket"], ["蛋糕", "dàngāo", "cake"],
    ["年轻", "niánqīng", "young"], ["认真", "rènzhēn", "serious; careful"], ["客人", "kèrén", "guest; customer"], ["角", "jiǎo", "1/10 yuan"], ["分", "fēn", "1/100 yuan"],
  ], phrases: [
    ["我饿了，想吃蛋糕", "wǒ è le, xiǎng chī dàngāo", "I'm hungry, I'd like some cake"],
    ["她总是很努力", "tā zǒngshì hěn nǔlì", "She always works hard"],
    ["服务员对客人很热情", "fúwùyuán duì kèrén hěn rèqíng", "The waiter is very friendly to customers"],
  ] },
  { title: "Seasons and health", textbookTitle: "我最近越来越胖了", focus: "Describe change with 越来越, and say you have a cold.", words: [
    ["最近", "zuìjìn", "recently"], ["感冒", "gǎnmào", "to have a cold"], ["发烧", "fāshāo", "to have a fever"], ["照顾", "zhàogù", "to take care of"],
    ["用", "yòng", "to use"], ["越", "yuè", "the more"], ["当然", "dāngrán", "of course"], ["季节", "jìjié", "season"],
    ["春天", "chūntiān", "spring"], ["夏天", "xiàtiān", "summer"], ["草", "cǎo", "grass"], ["裙子", "qúnzi", "skirt"], ["为", "wèi", "for"],
  ], phrases: [
    ["我最近感冒了", "wǒ zuìjìn gǎnmào le", "I've had a cold recently"],
    ["天气越来越冷了", "tiānqì yuè lái yuè lěng le", "The weather is getting colder and colder"],
    ["你最喜欢哪个季节？", "nǐ zuì xǐhuan nǎge jìjié?", "Which season do you like best?"],
  ] },
  { title: "I can't find it", textbookTitle: "怎么突然找不到了", focus: "Say what you can or can't manage to do, and ask for help.", words: [
    ["眼镜", "yǎnjìng", "glasses"], ["突然", "tūrán", "suddenly"], ["离开", "líkāi", "to leave"], ["清楚", "qīngchu", "clear"],
    ["刚才", "gāngcái", "just now"], ["帮忙", "bāngmáng", "to help out"], ["特别", "tèbié", "especially"], ["讲", "jiǎng", "to explain; to tell"],
    ["明白", "míngbai", "to understand"], ["锻炼", "duànliàn", "to work out"], ["音乐", "yīnyuè", "music"], ["公园", "gōngyuán", "park"],
    ["聊天儿", "liáotiānr", "to chat"], ["睡着", "shuìzháo", "to fall asleep"],
  ], phrases: [
    ["我的眼镜找不到了", "wǒ de yǎnjìng zhǎo bu dào le", "I can't find my glasses"],
    ["你能帮忙吗？", "nǐ néng bāngmáng ma?", "Can you help?"],
    ["刚才我没听清楚", "gāngcái wǒ méi tīng qīngchu", "I didn't hear that clearly just now"],
  ] },
  { title: "How long has it been?", textbookTitle: "我跟她都认识五年了", focus: "Say how long something has lasted, and what you're interested in.", words: [
    ["同事", "tóngshì", "colleague"], ["银行", "yínháng", "bank"], ["久", "jiǔ", "long (time)"], ["感兴趣", "gǎn xìngqù", "to be interested"],
    ["结婚", "jiéhūn", "to get married"], ["迟到", "chídào", "to be late"], ["半", "bàn", "half"], ["接", "jiē", "to pick up (someone)"],
    ["刻", "kè", "quarter of an hour"], ["差", "chà", "to be short of; to (the hour)"], ["以前", "yǐqián", "before; in the past"],
  ], phrases: [
    ["对不起，我迟到了", "duìbuqǐ, wǒ chídào le", "Sorry, I'm late"],
    ["我对音乐很感兴趣", "wǒ duì yīnyuè hěn gǎn xìngqù", "I'm very interested in music"],
    ["我们结婚三年了", "wǒmen jiéhūn sān nián le", "We've been married for three years"],
  ] },
  { title: "Where shall we meet?", textbookTitle: "你去哪儿我就去哪儿", focus: "Arrange to meet and find your way around a building.", words: [
    ["满意", "mǎnyì", "satisfied"], ["电梯", "diàntī", "elevator"], ["层", "céng", "floor; layer"], ["害怕", "hàipà", "to be afraid"],
    ["熊猫", "xióngmāo", "panda"], ["见面", "jiànmiàn", "to meet"], ["安静", "ānjìng", "quiet"], ["可乐", "kělè", "cola"],
    ["一会儿", "yíhuìr", "a little while"], ["马上", "mǎshàng", "right away"], ["洗手间", "xǐshǒujiān", "restroom"], ["老", "lǎo", "old"],
    ["几乎", "jīhū", "almost"], ["变化", "biànhuà", "change; to change"], ["健康", "jiànkāng", "healthy; health"], ["重要", "zhòngyào", "important"],
  ], phrases: [
    ["我们几点见面？", "wǒmen jǐ diǎn jiànmiàn?", "What time shall we meet?"],
    ["洗手间在几层？", "xǐshǒujiān zài jǐ céng?", "Which floor is the restroom on?"],
    ["请等一会儿，我马上到", "qǐng děng yíhuìr, wǒ mǎshàng dào", "Please wait a moment, I'll be right there"],
  ] },
  { title: "Just the same", textbookTitle: "她的汉语说得跟中国人一样好", focus: "Say things are the same with 跟…一样, and reassure someone.", words: [
    ["中间", "zhōngjiān", "middle"], ["一定", "yídìng", "certainly"], ["一样", "yíyàng", "the same"], ["比较", "bǐjiào", "fairly; to compare"],
    ["最后", "zuìhòu", "last; finally"], ["先", "xiān", "first"], ["参加", "cānjiā", "to take part in"], ["影响", "yǐngxiǎng", "to affect; influence"],
    ["了解", "liǎojiě", "to understand; to know well"], ["放心", "fàngxīn", "to set one's mind at rest"], ["担心", "dānxīn", "to worry"],
  ], phrases: [
    ["我的手机跟你的一样", "wǒ de shǒujī gēn nǐ de yíyàng", "My phone is the same as yours"],
    ["别担心，一定可以", "bié dānxīn, yídìng kěyǐ", "Don't worry, it will definitely work"],
    ["你先走吧", "nǐ xiān zǒu ba", "You go first"],
  ] },
  { title: "Schools and neighborhoods", textbookTitle: "数学比历史难多了", focus: "Compare by how much with 多了, and describe where you live.", words: [
    ["数学", "shùxué", "mathematics"], ["历史", "lìshǐ", "history"], ["体育", "tǐyù", "physical education; sports"], ["骑", "qí", "to ride"],
    ["旧", "jiù", "old (things)"], ["换", "huàn", "to change; to exchange"], ["地方", "dìfang", "place"], ["中介", "zhōngjiè", "agent"],
    ["主要", "zhǔyào", "main; mainly"], ["环境", "huánjìng", "environment"], ["附近", "fùjìn", "nearby"], ["矮", "ǎi", "short (height)"],
    ["个子", "gèzi", "height; build"], ["方便", "fāngbiàn", "convenient"],
  ], phrases: [
    ["附近有超市吗？", "fùjìn yǒu chāoshì ma?", "Is there a supermarket nearby?"],
    ["这个地方方便多了", "zhège dìfang fāngbiàn duō le", "This place is much more convenient"],
    ["我每天骑自行车上班", "wǒ měi tiān qí zìxíngchē shàngbān", "I cycle to work every day"],
  ] },
  { title: "Don't forget", textbookTitle: "别忘了把空调关了", focus: "Use 把 to say what to do with something, and give reminders.", words: [
    ["图书馆", "túshūguǎn", "library"], ["借", "jiè", "to borrow; to lend"], ["词典", "cídiǎn", "dictionary"], ["还", "huán", "to give back"],
    ["灯", "dēng", "light; lamp"], ["会议", "huìyì", "meeting"], ["结束", "jiéshù", "to end"], ["忘记", "wàngjì", "to forget"],
    ["空调", "kōngtiáo", "air conditioner"], ["关", "guān", "to close; to turn off"], ["地铁", "dìtiě", "subway"], ["双", "shuāng", "pair"],
    ["筷子", "kuàizi", "chopsticks"], ["啤酒", "píjiǔ", "beer"], ["口", "kǒu", "mouthful"], ["瓶子", "píngzi", "bottle"],
    ["笔记本", "bǐjìběn", "notebook; laptop"], ["电子邮件", "diànzǐ yóujiàn", "email"], ["习惯", "xíguàn", "habit; to be used to"],
  ], phrases: [
    ["请把灯关了", "qǐng bǎ dēng guān le", "Please turn off the light"],
    ["会议几点结束？", "huìyì jǐ diǎn jiéshù?", "What time does the meeting end?"],
    ["别忘记去图书馆还书", "bié wàngjì qù túshūguǎn huán shū", "Don't forget to return the books to the library"],
  ] },
  { title: "Bags and passports", textbookTitle: "把重要的东西放在我这儿吧", focus: "Say where to put things with 把…放在, and get ready to fly.", words: [
    ["太阳", "tàiyáng", "sun"], ["西", "xī", "west"], ["生气", "shēngqì", "to be angry"], ["行李箱", "xínglixiāng", "suitcase"],
    ["自己", "zìjǐ", "oneself"], ["包", "bāo", "bag"], ["发现", "fāxiàn", "to discover; to notice"], ["护照", "hùzhào", "passport"],
    ["起飞", "qǐfēi", "to take off"], ["司机", "sījī", "driver"], ["教", "jiāo", "to teach"], ["画", "huà", "to draw; painting"],
    ["需要", "xūyào", "to need"], ["黑板", "hēibǎn", "blackboard"],
  ], phrases: [
    ["你把护照放在哪儿了？", "nǐ bǎ hùzhào fàng zài nǎr le?", "Where did you put the passport?"],
    ["飞机几点起飞？", "fēijī jǐ diǎn qǐfēi?", "What time does the plane take off?"],
    ["你需要帮助吗？", "nǐ xūyào bāngzhù ma?", "Do you need help?"],
  ] },
  { title: "I walked back", textbookTitle: "我是走回来的", focus: "Show direction with 回来 and 过去, and describe two actions at once with 一边.", words: [
    ["终于", "zhōngyú", "finally"], ["爷爷", "yéye", "grandfather (father's side)"], ["奶奶", "nǎinai", "grandmother (father's side)"], ["礼物", "lǐwù", "gift"],
    ["遇到", "yùdào", "to run into"], ["一边", "yìbiān", "at the same time (as)"], ["过去", "guòqù", "the past"], ["一般", "yìbān", "usually; ordinary"],
    ["愿意", "yuànyì", "to be willing"], ["起来", "qǐlai", "up (upward movement)"], ["应该", "yīnggāi", "should"], ["生活", "shēnghuó", "life; to live"],
    ["校长", "xiàozhǎng", "school principal"], ["坏", "huài", "bad; broken"],
  ], phrases: [
    ["这是我给你买的礼物", "zhè shì wǒ gěi nǐ mǎi de lǐwù", "This is a gift I bought for you"],
    ["你应该多休息", "nǐ yīnggāi duō xiūxi", "You should rest more"],
    ["爷爷喜欢一边喝茶一边看报纸", "yéye xǐhuan yìbiān hē chá yìbiān kàn bàozhǐ", "Grandpa likes to drink tea while he reads the newspaper"],
  ] },
  { title: "Around the house", textbookTitle: "你把水果拿过来", focus: "Talk about chores and put steps in order with 先…然后.", words: [
    ["打扫", "dǎsǎo", "to clean"], ["干净", "gānjìng", "clean"], ["然后", "ránhòu", "then; after that"], ["冰箱", "bīngxiāng", "refrigerator"],
    ["洗澡", "xǐzǎo", "to take a shower or bath"], ["节目", "jiémù", "program; show"], ["月亮", "yuèliang", "moon"], ["像", "xiàng", "to be like"],
    ["盘子", "pánzi", "plate"], ["刮风", "guā fēng", "to be windy"], ["叔叔", "shūshu", "uncle"], ["阿姨", "āyí", "aunt"],
    ["故事", "gùshi", "story"], ["声音", "shēngyīn", "sound; voice"], ["菜单", "càidān", "menu"], ["简单", "jiǎndān", "simple"], ["香蕉", "xiāngjiāo", "banana"],
  ], phrases: [
    ["请把菜单拿过来", "qǐng bǎ càidān ná guòlai", "Please bring the menu over"],
    ["我们先洗手，然后吃饭", "wǒmen xiān xǐ shǒu, ránhòu chī fàn", "We wash our hands first, then eat"],
    ["房间打扫干净了", "fángjiān dǎsǎo gānjìng le", "The room has been cleaned"],
  ] },
  { title: "Studying abroad", textbookTitle: "其他都没什么问题", focus: "Talk about improving your Chinese, and add to a list with 除了.", words: [
    ["留学", "liúxué", "to study abroad"], ["水平", "shuǐpíng", "level"], ["提高", "tígāo", "to improve"], ["练习", "liànxí", "to practice; exercise"],
    ["完成", "wánchéng", "to complete"], ["句子", "jùzi", "sentence"], ["其他", "qítā", "other"], ["发", "fā", "to send"],
    ["要求", "yāoqiú", "requirement; to require"], ["注意", "zhùyì", "to pay attention"], ["上网", "shàngwǎng", "to go online"], ["除了", "chúle", "besides; except"],
    ["新闻", "xīnwén", "news"], ["花", "huā", "to spend"], ["极了", "jíle", "extremely"], ["节日", "jiérì", "festival"],
    ["举行", "jǔxíng", "to hold (an event)"], ["世界", "shìjiè", "world"], ["街道", "jiēdào", "street"], ["各", "gè", "each; every"], ["文化", "wénhuà", "culture"],
  ], phrases: [
    ["我想提高汉语水平", "wǒ xiǎng tígāo Hànyǔ shuǐpíng", "I want to improve my Chinese"],
    ["你完成练习了吗？", "nǐ wánchéng liànxí le ma?", "Have you finished the exercises?"],
    ["除了茶，我还喜欢咖啡", "chúle chá, wǒ hái xǐhuan kāfēi", "Besides tea, I also like coffee"],
  ] },
  { title: "If it rains", textbookTitle: "我现在累得下了班就想睡觉", focus: "Talk about conditions with 如果…就, and describe how someone looks.", words: [
    ["城市", "chéngshì", "city"], ["如果", "rúguǒ", "if"], ["认为", "rènwéi", "to think; to believe"], ["皮鞋", "píxié", "leather shoes"],
    ["帽子", "màozi", "hat"], ["长", "zhǎng", "to grow; to look"], ["可爱", "kě'ài", "cute"], ["鼻子", "bízi", "nose"],
    ["头发", "tóufa", "hair"], ["检查", "jiǎnchá", "to check; examination"], ["刷牙", "shuāyá", "to brush one's teeth"], ["关系", "guānxi", "relationship"],
    ["别人", "biéren", "other people"], ["词语", "cíyǔ", "words and expressions"],
  ], phrases: [
    ["如果下雨，我就不去了", "rúguǒ xià yǔ, wǒ jiù bú qù le", "If it rains, I won't go"],
    ["你女儿长得真可爱", "nǐ nǚ'ér zhǎng de zhēn kě'ài", "Your daughter is really cute"],
    ["我很喜欢这个城市", "wǒ hěn xǐhuan zhège chéngshì", "I like this city a lot"],
  ] },
  { title: "Hobbies and habits", textbookTitle: "谁都有办法看好你的“病”", focus: "Talk about hobbies, decisions and asking for time off.", words: [
    ["请假", "qǐngjià", "to ask for leave"], ["一共", "yígòng", "altogether"], ["邻居", "línjū", "neighbor"], ["后来", "hòulái", "later; afterwards"],
    ["爱好", "àihào", "hobby"], ["办法", "bànfǎ", "way; method"], ["饱", "bǎo", "full (after eating)"], ["为了", "wèile", "in order to"],
    ["决定", "juédìng", "to decide; decision"], ["选择", "xuǎnzé", "to choose; choice"], ["冬天", "dōngtiān", "winter"], ["必须", "bìxū", "must"],
    ["根据", "gēnjù", "according to"], ["口", "kǒu", "mouth"], ["渴", "kě", "thirsty"], ["情况", "qíngkuàng", "situation"],
  ], phrases: [
    ["你有什么爱好？", "nǐ yǒu shénme àihào?", "What are your hobbies?"],
    ["一共多少钱？", "yígòng duōshao qián?", "How much is it altogether?"],
    ["我明天想请假", "wǒ míngtiān xiǎng qǐngjià", "I'd like to take tomorrow off"],
  ] },
  { title: "I believe they'll agree", textbookTitle: "我相信他们会同意的", focus: "Agree, express confidence, and build on an idea with 不但…而且.", words: [
    ["向", "xiàng", "toward; to"], ["万", "wàn", "ten thousand"], ["只", "zhī", "measure word for some animals"], ["嘴", "zuǐ", "mouth"],
    ["动物", "dòngwù", "animal"], ["段", "duàn", "section; period"], ["不但", "búdàn", "not only"], ["而且", "érqiě", "but also; and"],
    ["有名", "yǒumíng", "famous"], ["同意", "tóngyì", "to agree"], ["相信", "xiāngxìn", "to believe"], ["关于", "guānyú", "about; regarding"],
    ["机会", "jīhuì", "opportunity"], ["国家", "guójiā", "country"], ["种", "zhǒng", "kind; type"], ["奇怪", "qíguài", "strange"],
    ["地", "de", "links a description to a verb"], ["特点", "tèdiǎn", "characteristic"],
  ], phrases: [
    ["我相信他会同意的", "wǒ xiāngxìn tā huì tóngyì de", "I believe he'll agree"],
    ["这是一个很好的机会", "zhè shì yí gè hěn hǎo de jīhuì", "This is a great opportunity"],
    ["这儿不但有名，而且很漂亮", "zhèr búdàn yǒumíng, érqiě hěn piàoliang", "This place is not only famous but also beautiful"],
  ] },
  { title: "Autumn by the river", textbookTitle: "你没看出来吗", focus: "Describe faces and nature, and buy a number of tickets.", words: [
    ["耳朵", "ěrduo", "ear"], ["脸", "liǎn", "face"], ["短", "duǎn", "short (length)"], ["马", "mǎ", "horse"],
    ["张", "zhāng", "measure word for flat things"], ["位", "wèi", "measure word for people (polite)"], ["蓝", "lán", "blue"], ["秋天", "qiūtiān", "autumn"],
    ["过", "guò", "to pass; to cross"], ["鸟", "niǎo", "bird"], ["哭", "kū", "to cry"], ["船", "chuán", "boat"],
    ["经过", "jīngguò", "to pass by"], ["黄河", "Huáng Hé", "the Yellow River"],
  ], phrases: [
    ["我要买两张船票", "wǒ yào mǎi liǎng zhāng chuánpiào", "I want to buy two boat tickets"],
    ["孩子为什么哭了？", "háizi wèishénme kū le?", "Why is the child crying?"],
    ["北京的秋天最漂亮", "Běijīng de qiūtiān zuì piàoliang", "Autumn is when Beijing is most beautiful"],
  ] },
  { title: "Solving problems", textbookTitle: "我被他影响了", focus: "Use 被 to say what was done to someone, and pay by card.", words: [
    ["照相机", "zhàoxiàngjī", "camera"], ["被", "bèi", "by (passive)"], ["难过", "nánguò", "sad"], ["东", "dōng", "east"],
    ["信用卡", "xìnyòngkǎ", "credit card"], ["关心", "guānxīn", "to care about"], ["只有", "zhǐyǒu", "only if"], ["才", "cái", "only then"],
    ["成绩", "chéngjì", "grade; result"], ["碗", "wǎn", "bowl"], ["分", "fēn", "to divide; to tell apart"], ["解决", "jiějué", "to solve"],
    ["试", "shì", "to try"], ["真正", "zhēnzhèng", "real; truly"], ["多么", "duōme", "how; what (a)"],
  ], phrases: [
    ["可以用信用卡吗？", "kěyǐ yòng xìnyòngkǎ ma?", "Can I use a credit card?"],
    ["问题已经解决了", "wèntí yǐjīng jiějué le", "The problem has already been solved"],
    ["我的照相机被弟弟拿走了", "wǒ de zhàoxiàngjī bèi dìdi názǒu le", "My camera was taken by my younger brother"],
  ] },
];

const toPhrase = ([hanzi, pinyin, meaning]: Entry): LessonPhrase => ({ hanzi, pinyin, meaning });

/** Saved progress and the dashboard refer to the first lesson by this ID, so it never changes. */
export const FIRST_LESSON_ID = "unit-01-lesson-01";

/** Each textbook is split into two units. `firstUnitSize` is where the split falls. */
const textbooks = [
  { level: 1, lessons: hsk1, firstUnitSize: 8 },
  { level: 2, lessons: hsk2, firstUnitSize: 8 },
  { level: 3, lessons: hsk3, firstUnitSize: 10 },
];

// Lesson numbers follow the textbook, so HSK 1 lesson 9 is the first lesson of unit 2. The IDs differ
// from the earlier business course ("unit-02-lesson-01"), so finishing an old lesson does not mark
// (and lock away) a new one the learner has never seen.
export const courseLessons: CourseLesson[] = textbooks.flatMap(({ level, lessons, firstUnitSize }) =>
  lessons.map((lesson, index) => {
    const number = index + 1;
    return {
      id: level === 1 && number === 1 ? FIRST_LESSON_ID : `hsk-${level}-lesson-${String(number).padStart(2, "0")}`,
      audience: "business" as const,
      unit: level * 2 - (number <= firstUnitSize ? 1 : 0),
      number,
      title: lesson.title,
      focus: `HSK ${level}, lesson ${number} (${lesson.textbookTitle}). ${lesson.focus}`,
      words: lesson.words.map(toPhrase),
      phrases: lesson.phrases.map(toPhrase),
    };
  }));

export const courseUnits = [
  { number: "01", title: "HSK 1: first words", detail: "Lessons 1–8 · greetings, family, dates & shopping", color: "coral" },
  { number: "02", title: "HSK 1: daily life", detail: "Lessons 9–15 · places, time, weather & travel", color: "blue" },
  { number: "03", title: "HSK 2: routines & choices", detail: "Lessons 1–8 · habits, opinions & getting around", color: "yellow" },
  { number: "04", title: "HSK 2: telling more", detail: "Lessons 9–15 · comparisons, directions & experiences", color: "lavender" },
  { number: "05", title: "HSK 3: plans & people", detail: "Lessons 1–10 · plans, health, meeting up & describing", color: "green" },
  { number: "06", title: "HSK 3: getting things done", detail: "Lessons 11–20 · requests, travel, study & decisions", color: "peach" },
].map((unit) => ({
  ...unit,
  lessons: courseLessons.filter((lesson) => lesson.unit === Number(unit.number)).length,
}));
