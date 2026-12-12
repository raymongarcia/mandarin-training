// Content for Daily Practice: tone drills, phrase ("chunk") cards, mini-dialogues and speaking prompts.
// Simplified characters, Hanyu Pinyin with tone marks, and an English meaning for every item.

import { courseLessons } from "../courseLessons";

/** 1–4 are the four tones; 0 is the neutral tone. */
export type Tone = 0 | 1 | 2 | 3 | 4;

export interface ToneItem {
  id: string;
  hanzi: string;
  pinyin: string;
  meaning: string;
  /** Tones as actually spoken (after tone sandhi), one per syllable. */
  tones: Tone[];
  note?: string;
}

export interface ChunkCard {
  id: string;
  hanzi: string;
  pinyin: string;
  meaning: string;
  /** Rough order of introduction: 1 = first week. */
  stage: number;
}

export interface DialogueLine {
  speaker: "A" | "B";
  hanzi: string;
  pinyin: string;
  meaning: string;
}

export interface Dialogue {
  id: string;
  title: string;
  /** The dialogue becomes available once this chunk card has been introduced. */
  unlockAfter: string;
  lines: DialogueLine[];
}

export interface SpeakPrompt {
  id: string;
  question: string;
  pinyin: string;
  meaning: string;
  /** Suggested answer pattern shown as a hint. */
  hint: string;
  /** The answer counts as on-topic when the transcript contains any of these. */
  keywords: string[];
  unlockAfter: string;
}

const single = (id: string, hanzi: string, pinyin: string, meaning: string, tone: Tone): ToneItem =>
  ({ id, hanzi, pinyin, meaning, tones: [tone] });

export const toneItems: ToneItem[] = [
  // Minimal sets: the same syllable in all four tones.
  single("t-ma1", "妈", "mā", "mother", 1),
  single("t-ma2", "麻", "má", "hemp; numb", 2),
  single("t-ma3", "马", "mǎ", "horse", 3),
  single("t-ma4", "骂", "mà", "to scold", 4),
  single("t-yi1", "衣", "yī", "clothing", 1),
  single("t-yi2", "姨", "yí", "aunt", 2),
  single("t-yi3", "椅", "yǐ", "chair", 3),
  single("t-yi4", "意", "yì", "meaning", 4),
  single("t-ba1", "八", "bā", "eight", 1),
  single("t-ba2", "拔", "bá", "to pull out", 2),
  single("t-ba3", "把", "bǎ", "to hold", 3),
  single("t-ba4", "爸", "bà", "dad", 4),
  single("t-shi1", "诗", "shī", "poem", 1),
  single("t-shi2", "十", "shí", "ten", 2),
  single("t-shi3", "使", "shǐ", "to use", 3),
  single("t-shi4", "是", "shì", "to be", 4),
  single("t-tang1", "汤", "tāng", "soup", 1),
  single("t-tang2", "糖", "táng", "sugar", 2),
  single("t-tang3", "躺", "tǎng", "to lie down", 3),
  single("t-tang4", "烫", "tàng", "scalding hot", 4),
  single("t-wen1", "温", "wēn", "warm", 1),
  single("t-wen2", "文", "wén", "writing", 2),
  single("t-wen3", "吻", "wěn", "kiss", 3),
  single("t-wen4", "问", "wèn", "to ask", 4),
  // Two-syllable words: all 16 tone combinations.
  { id: "t-11", hanzi: "今天", pinyin: "jīntiān", meaning: "today", tones: [1, 1] },
  { id: "t-12", hanzi: "中国", pinyin: "Zhōngguó", meaning: "China", tones: [1, 2] },
  { id: "t-13", hanzi: "喝水", pinyin: "hē shuǐ", meaning: "drink water", tones: [1, 3] },
  { id: "t-14", hanzi: "工作", pinyin: "gōngzuò", meaning: "work", tones: [1, 4] },
  { id: "t-21", hanzi: "明天", pinyin: "míngtiān", meaning: "tomorrow", tones: [2, 1] },
  { id: "t-22", hanzi: "学习", pinyin: "xuéxí", meaning: "to study", tones: [2, 2] },
  { id: "t-23", hanzi: "牛奶", pinyin: "niúnǎi", meaning: "milk", tones: [2, 3] },
  { id: "t-24", hanzi: "学校", pinyin: "xuéxiào", meaning: "school", tones: [2, 4] },
  { id: "t-31", hanzi: "老师", pinyin: "lǎoshī", meaning: "teacher", tones: [3, 1] },
  { id: "t-32", hanzi: "很忙", pinyin: "hěn máng", meaning: "very busy", tones: [3, 2] },
  { id: "t-34", hanzi: "好看", pinyin: "hǎokàn", meaning: "good-looking", tones: [3, 4] },
  { id: "t-41", hanzi: "面包", pinyin: "miànbāo", meaning: "bread", tones: [4, 1] },
  { id: "t-42", hanzi: "大学", pinyin: "dàxué", meaning: "university", tones: [4, 2] },
  { id: "t-43", hanzi: "电脑", pinyin: "diànnǎo", meaning: "computer", tones: [4, 3] },
  { id: "t-44", hanzi: "再见", pinyin: "zàijiàn", meaning: "goodbye", tones: [4, 4] },
  // Tone sandhi: written tones change in speech. The drill asks for what you hear.
  { id: "t-33", hanzi: "你好", pinyin: "ní hǎo", meaning: "hello", tones: [2, 3], note: "Written nǐ hǎo: a 3rd tone before another 3rd tone is spoken as a 2nd tone." },
  { id: "t-bushi", hanzi: "不是", pinyin: "bú shì", meaning: "is not", tones: [2, 4], note: "不 (bù) becomes bú before a 4th tone." },
  // Neutral tone.
  { id: "t-10", hanzi: "妈妈", pinyin: "māma", meaning: "mom", tones: [1, 0] },
  { id: "t-20", hanzi: "朋友", pinyin: "péngyou", meaning: "friend", tones: [2, 0] },
  { id: "t-30", hanzi: "我们", pinyin: "wǒmen", meaning: "we", tones: [3, 0] },
  { id: "t-40", hanzi: "谢谢", pinyin: "xièxie", meaning: "thank you", tones: [4, 0] },
];

const chunk = (id: string, stage: number, hanzi: string, pinyin: string, meaning: string): ChunkCard =>
  ({ id, stage, hanzi, pinyin, meaning });

/** High-frequency beginner phrases (HSK 1 vocabulary), in the order they are introduced. */
export const coreChunks: ChunkCard[] = [
  // Stage 1: greetings, politeness, introductions.
  chunk("c-001", 1, "你好", "nǐ hǎo", "Hello"),
  chunk("c-002", 1, "谢谢", "xièxie", "Thank you"),
  chunk("c-003", 1, "不客气", "bú kèqi", "You're welcome"),
  chunk("c-004", 1, "再见", "zàijiàn", "Goodbye"),
  chunk("c-005", 1, "对不起", "duìbuqǐ", "Sorry"),
  chunk("c-006", 1, "没关系", "méi guānxi", "That's OK / never mind"),
  chunk("c-007", 1, "我叫…", "wǒ jiào…", "My name is…"),
  chunk("c-008", 1, "你叫什么名字？", "nǐ jiào shénme míngzi?", "What's your name?"),
  chunk("c-009", 1, "很高兴认识你", "hěn gāoxìng rènshi nǐ", "Nice to meet you"),
  chunk("c-010", 1, "你好吗？", "nǐ hǎo ma?", "How are you?"),
  chunk("c-011", 1, "我很好", "wǒ hěn hǎo", "I'm well"),
  chunk("c-012", 1, "你呢？", "nǐ ne?", "And you?"),
  chunk("c-013", 1, "早上好", "zǎoshang hǎo", "Good morning"),
  chunk("c-014", 1, "晚上好", "wǎnshang hǎo", "Good evening"),
  chunk("c-015", 1, "你是哪国人？", "nǐ shì nǎ guó rén?", "Which country are you from?"),
  chunk("c-016", 1, "我是…人", "wǒ shì … rén", "I'm from … (nationality)"),
  // Stage 2: getting by in conversation.
  chunk("c-017", 2, "是的", "shì de", "Yes, that's right"),
  chunk("c-018", 2, "不是", "bú shì", "No, it isn't"),
  chunk("c-019", 2, "我不知道", "wǒ bù zhīdào", "I don't know"),
  chunk("c-020", 2, "我听不懂", "wǒ tīng bu dǒng", "I don't understand (what I hear)"),
  chunk("c-021", 2, "请再说一遍", "qǐng zài shuō yí biàn", "Please say that again"),
  chunk("c-022", 2, "请说慢一点", "qǐng shuō màn yìdiǎn", "Please speak a bit slower"),
  chunk("c-023", 2, "我会说一点儿中文", "wǒ huì shuō yìdiǎnr Zhōngwén", "I can speak a little Chinese"),
  chunk("c-024", 2, "用中文怎么说？", "yòng Zhōngwén zěnme shuō?", "How do you say it in Chinese?"),
  chunk("c-025", 2, "这是什么？", "zhè shì shénme?", "What is this?"),
  chunk("c-026", 2, "你会说英语吗？", "nǐ huì shuō Yīngyǔ ma?", "Can you speak English?"),
  chunk("c-027", 2, "等一下", "děng yíxià", "Wait a moment"),
  chunk("c-028", 2, "没问题", "méi wèntí", "No problem"),
  chunk("c-029", 2, "可以吗？", "kěyǐ ma?", "Is that OK? / May I?"),
  chunk("c-030", 2, "好的", "hǎo de", "OK"),
  chunk("c-031", 2, "太好了", "tài hǎo le", "Great!"),
  chunk("c-032", 2, "真的吗？", "zhēn de ma?", "Really?"),
  // Stage 3: shopping, time, money.
  chunk("c-033", 3, "多少钱？", "duōshao qián?", "How much is it?"),
  chunk("c-034", 3, "太贵了", "tài guì le", "That's too expensive"),
  chunk("c-035", 3, "便宜一点儿吧", "piányi yìdiǎnr ba", "A bit cheaper, please"),
  chunk("c-036", 3, "我要这个", "wǒ yào zhège", "I want this one"),
  chunk("c-037", 3, "不要那个", "bú yào nàge", "Not that one"),
  chunk("c-038", 3, "一共多少钱？", "yígòng duōshao qián?", "How much altogether?"),
  chunk("c-039", 3, "现在几点？", "xiànzài jǐ diǎn?", "What time is it now?"),
  chunk("c-040", 3, "今天星期几？", "jīntiān xīngqī jǐ?", "What day of the week is it?"),
  chunk("c-041", 3, "明天见", "míngtiān jiàn", "See you tomorrow"),
  chunk("c-042", 3, "我有一个问题", "wǒ yǒu yí gè wèntí", "I have a question"),
  // Stage 4: food and places.
  chunk("c-043", 4, "我饿了", "wǒ è le", "I'm hungry"),
  chunk("c-044", 4, "我想喝水", "wǒ xiǎng hē shuǐ", "I'd like to drink some water"),
  chunk("c-045", 4, "我要一杯茶", "wǒ yào yì bēi chá", "I'd like a cup of tea"),
  chunk("c-046", 4, "很好吃", "hěn hǎochī", "It's delicious"),
  chunk("c-047", 4, "买单", "mǎidān", "The bill, please"),
  chunk("c-048", 4, "你吃饭了吗？", "nǐ chī fàn le ma?", "Have you eaten? (a common greeting)"),
  chunk("c-049", 4, "洗手间在哪儿？", "xǐshǒujiān zài nǎr?", "Where is the restroom?"),
  chunk("c-050", 4, "你在哪儿？", "nǐ zài nǎr?", "Where are you?"),
  chunk("c-051", 4, "我在家", "wǒ zài jiā", "I'm at home"),
  chunk("c-052", 4, "怎么走？", "zěnme zǒu?", "How do I get there?"),
  chunk("c-053", 4, "你喜欢什么？", "nǐ xǐhuan shénme?", "What do you like?"),
  chunk("c-054", 4, "我喜欢中国菜", "wǒ xǐhuan Zhōngguó cài", "I like Chinese food"),
  chunk("c-055", 4, "我不喜欢", "wǒ bù xǐhuan", "I don't like it"),
  // Stage 5: daily life and people.
  chunk("c-056", 5, "我是学生", "wǒ shì xuésheng", "I'm a student"),
  chunk("c-057", 5, "你做什么工作？", "nǐ zuò shénme gōngzuò?", "What do you do for work?"),
  chunk("c-058", 5, "我在学习中文", "wǒ zài xuéxí Zhōngwén", "I'm studying Chinese"),
  chunk("c-059", 5, "他是我的朋友", "tā shì wǒ de péngyou", "He is my friend"),
  chunk("c-060", 5, "你有时间吗？", "nǐ yǒu shíjiān ma?", "Do you have time?"),
  chunk("c-061", 5, "我很忙", "wǒ hěn máng", "I'm busy"),
  chunk("c-062", 5, "我累了", "wǒ lèi le", "I'm tired"),
  chunk("c-063", 5, "今天天气很好", "jīntiān tiānqì hěn hǎo", "The weather is nice today"),
  chunk("c-064", 5, "我住在…", "wǒ zhù zài…", "I live in…"),
  chunk("c-065", 5, "我觉得…", "wǒ juéde…", "I think…"),
  chunk("c-066", 5, "我想…", "wǒ xiǎng…", "I'd like to…"),
  chunk("c-067", 5, "我们走吧", "wǒmen zǒu ba", "Let's go"),
  chunk("c-068", 5, "我们一起去吧", "wǒmen yìqǐ qù ba", "Let's go together"),
];

/** Strips punctuation and the "…" placeholder so phrases can be compared for duplicates. */
function phraseKey(hanzi: string) {
  return hanzi.replace(/[\s。，、！？!?.…:;'"“”‘’（）()-]/gu, "");
}

/**
 * Every chunk card, in introduction order: the core beginner deck first, then the phrases
 * from the guided course that are not already in it.
 */
export const chunkCards: ChunkCard[] = (() => {
  const seen = new Set(coreChunks.map((card) => phraseKey(card.hanzi)));
  const extra: ChunkCard[] = [];
  for (const lesson of courseLessons) {
    for (const phrase of lesson.phrases) {
      const key = phraseKey(phrase.hanzi);
      if (!key || seen.has(key)) continue;
      seen.add(key);
      extra.push({ id: `course:${key}`, stage: 6, hanzi: phrase.hanzi, pinyin: phrase.pinyin, meaning: phrase.meaning });
    }
  }
  return [...coreChunks, ...extra];
})();

export const chunkCardById: Record<string, ChunkCard> = Object.fromEntries(chunkCards.map((card) => [card.id, card]));
export const toneItemById: Record<string, ToneItem> = Object.fromEntries(toneItems.map((item) => [item.id, item]));

const line = (speaker: "A" | "B", hanzi: string, pinyin: string, meaning: string): DialogueLine =>
  ({ speaker, hanzi, pinyin, meaning });

export const dialogues: Dialogue[] = [
  {
    id: "d-meeting",
    title: "Meeting someone",
    unlockAfter: "c-012",
    lines: [
      line("A", "你好！", "nǐ hǎo!", "Hello!"),
      line("B", "你好！你叫什么名字？", "nǐ hǎo! nǐ jiào shénme míngzi?", "Hello! What's your name?"),
      line("A", "我叫大卫。你呢？", "wǒ jiào Dàwèi. nǐ ne?", "I'm David. And you?"),
      line("B", "我叫王丽。很高兴认识你。", "wǒ jiào Wáng Lì. hěn gāoxìng rènshi nǐ.", "I'm Wang Li. Nice to meet you."),
      line("A", "我也很高兴认识你。", "wǒ yě hěn gāoxìng rènshi nǐ.", "Nice to meet you too."),
    ],
  },
  {
    id: "d-chinese",
    title: "Do you speak Chinese?",
    unlockAfter: "c-023",
    lines: [
      line("A", "你会说中文吗？", "nǐ huì shuō Zhōngwén ma?", "Can you speak Chinese?"),
      line("B", "我会说一点儿中文。", "wǒ huì shuō yìdiǎnr Zhōngwén.", "I can speak a little Chinese."),
      line("A", "你说得很好！", "nǐ shuō de hěn hǎo!", "You speak very well!"),
      line("B", "谢谢！请说慢一点。", "xièxie! qǐng shuō màn yìdiǎn.", "Thanks! Please speak a bit slower."),
    ],
  },
  {
    id: "d-shopping",
    title: "At the market",
    unlockAfter: "c-038",
    lines: [
      line("A", "这个多少钱？", "zhège duōshao qián?", "How much is this?"),
      line("B", "五十块。", "wǔshí kuài.", "Fifty yuan."),
      line("A", "太贵了！便宜一点儿吧。", "tài guì le! piányi yìdiǎnr ba.", "Too expensive! A bit cheaper, please."),
      line("B", "好吧，四十块。", "hǎo ba, sìshí kuài.", "All right, forty yuan."),
      line("A", "好的，我要这个。", "hǎo de, wǒ yào zhège.", "OK, I'll take this one."),
    ],
  },
  {
    id: "d-restaurant",
    title: "Going to eat",
    unlockAfter: "c-047",
    lines: [
      line("A", "你饿了吗？", "nǐ è le ma?", "Are you hungry?"),
      line("B", "我饿了。我们去吃饭吧。", "wǒ è le. wǒmen qù chī fàn ba.", "I'm hungry. Let's go eat."),
      line("A", "你想喝什么？", "nǐ xiǎng hē shénme?", "What would you like to drink?"),
      line("B", "我要一杯茶。", "wǒ yào yì bēi chá.", "I'd like a cup of tea."),
      line("A", "很好吃！服务员，买单！", "hěn hǎochī! fúwùyuán, mǎidān!", "Delicious! Waiter, the bill please!"),
    ],
  },
  {
    id: "d-directions",
    title: "Asking the way",
    unlockAfter: "c-052",
    lines: [
      line("A", "请问，洗手间在哪儿？", "qǐngwèn, xǐshǒujiān zài nǎr?", "Excuse me, where is the restroom?"),
      line("B", "在那儿。", "zài nàr.", "Over there."),
      line("A", "谢谢！", "xièxie!", "Thank you!"),
      line("B", "不客气。", "bú kèqi.", "You're welcome."),
    ],
  },
  {
    id: "d-coffee",
    title: "Making plans",
    unlockAfter: "c-068",
    lines: [
      line("A", "你今天忙吗？", "nǐ jīntiān máng ma?", "Are you busy today?"),
      line("B", "不忙。你呢？", "bù máng. nǐ ne?", "Not busy. And you?"),
      line("A", "我也不忙。我们一起去喝咖啡吧。", "wǒ yě bù máng. wǒmen yìqǐ qù hē kāfēi ba.", "I'm not busy either. Let's go get coffee together."),
      line("B", "太好了！走吧。", "tài hǎo le! zǒu ba.", "Great! Let's go."),
    ],
  },
];

export const speakPrompts: SpeakPrompt[] = [
  { id: "p-name", question: "你叫什么名字？", pinyin: "nǐ jiào shénme míngzi?", meaning: "What's your name?", hint: "我叫…", keywords: ["我叫", "我是"], unlockAfter: "c-008" },
  { id: "p-howareyou", question: "你好吗？", pinyin: "nǐ hǎo ma?", meaning: "How are you?", hint: "我很好，你呢？", keywords: ["好", "累", "忙"], unlockAfter: "c-012" },
  { id: "p-country", question: "你是哪国人？", pinyin: "nǐ shì nǎ guó rén?", meaning: "Which country are you from?", hint: "我是…人", keywords: ["我是", "人"], unlockAfter: "c-016" },
  { id: "p-chinese", question: "你会说中文吗？", pinyin: "nǐ huì shuō Zhōngwén ma?", meaning: "Can you speak Chinese?", hint: "我会说一点儿中文", keywords: ["会说", "一点", "中文"], unlockAfter: "c-023" },
  { id: "p-time", question: "现在几点？", pinyin: "xiànzài jǐ diǎn?", meaning: "What time is it now?", hint: "现在…点", keywords: ["点"], unlockAfter: "c-039" },
  { id: "p-eaten", question: "你吃饭了吗？", pinyin: "nǐ chī fàn le ma?", meaning: "Have you eaten?", hint: "吃了 / 还没吃", keywords: ["吃", "没"], unlockAfter: "c-048" },
  { id: "p-like", question: "你喜欢什么？", pinyin: "nǐ xǐhuan shénme?", meaning: "What do you like?", hint: "我喜欢…", keywords: ["喜欢"], unlockAfter: "c-054" },
  { id: "p-where", question: "你在哪儿？", pinyin: "nǐ zài nǎr?", meaning: "Where are you?", hint: "我在…", keywords: ["我在", "在"], unlockAfter: "c-051" },
  { id: "p-work", question: "你做什么工作？", pinyin: "nǐ zuò shénme gōngzuò?", meaning: "What do you do for work?", hint: "我是… / 我在…工作", keywords: ["我是", "工作", "学生"], unlockAfter: "c-057" },
  { id: "p-live", question: "你住在哪儿？", pinyin: "nǐ zhù zài nǎr?", meaning: "Where do you live?", hint: "我住在…", keywords: ["住在", "住"], unlockAfter: "c-064" },
  { id: "p-weather", question: "今天天气怎么样？", pinyin: "jīntiān tiānqì zěnmeyàng?", meaning: "How's the weather today?", hint: "今天天气很好", keywords: ["天气", "好", "热", "冷"], unlockAfter: "c-063" },
];

export const dialogueById: Record<string, Dialogue> = Object.fromEntries(dialogues.map((item) => [item.id, item]));
export const speakPromptById: Record<string, SpeakPrompt> = Object.fromEntries(speakPrompts.map((item) => [item.id, item]));
