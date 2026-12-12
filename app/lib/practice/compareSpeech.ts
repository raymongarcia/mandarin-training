// Compares what speech recognition heard with the target phrase.
// Recognition returns characters, not tones, so this checks that the right words came out;
// tone accuracy is trained separately in the tone drill and by comparing recordings.

import type { Rating } from "./srs";

/** Traditional characters that recognition sometimes returns, mapped to the simplified forms the deck uses. */
const TRADITIONAL_TO_SIMPLIFIED: Record<string, string> = {
  們: "们", 個: "个", 說: "说", 謝: "谢", 這: "这", 嗎: "吗", 麼: "么", 點: "点", 錢: "钱", 會: "会",
  識: "识", 認: "认", 興: "兴", 對: "对", 關: "关", 係: "系", 見: "见", 語: "语", 國: "国", 學: "学",
  習: "习", 時: "时", 間: "间", 歡: "欢", 飯: "饭", 貴: "贵", 吧: "吧", 裡: "里", 裏: "里", 爲: "为",
  為: "为", 樣: "样", 氣: "气", 問: "问", 題: "题", 遍: "遍", 慢: "慢", 請: "请", 聽: "听", 懂: "懂",
  買: "买", 單: "单", 塊: "块", 歲: "岁", 師: "师", 電: "电", 腦: "脑", 東: "东", 車: "车", 開: "开",
  來: "来", 還: "还", 沒: "没", 吃: "吃", 喝: "喝", 茶: "茶", 號: "号", 幾: "几", 現: "现", 覺: "觉",
  得: "得", 讓: "让", 給: "给", 長: "长", 話: "话", 邊: "边", 員: "员", 務: "务", 喚: "唤",
};

/** Characters that sound alike and are interchangeable for a speaking check. */
const SOUND_ALIKE: Record<string, string> = { 她: "他", 它: "他", 地: "的", 得: "的", 妳: "你", 祢: "你" };

const DIGITS = ["零", "一", "二", "三", "四", "五", "六", "七", "八", "九"];

function numberToChinese(value: number): string {
  if (value < 10) return DIGITS[value];
  if (value < 20) return `十${value % 10 ? DIGITS[value % 10] : ""}`;
  if (value < 100) return `${DIGITS[Math.floor(value / 10)]}十${value % 10 ? DIGITS[value % 10] : ""}`;
  return String(value).split("").map((digit) => DIGITS[Number(digit)]).join("");
}

/** Normalizes a phrase for comparison: simplified characters, no punctuation, no erhua, digits as characters. */
export function normalizeMandarin(text: string) {
  return text
    .normalize("NFKC")
    .toLowerCase()
    .replace(/\d+/g, (digits) => numberToChinese(Number(digits)))
    .replace(/./gu, (character) => {
      const simplified = TRADITIONAL_TO_SIMPLIFIED[character] ?? character;
      return SOUND_ALIKE[simplified] ?? simplified;
    })
    .replace(/哪里/g, "哪").replace(/那里/g, "那").replace(/这里/g, "这")
    .replace(/(.)儿/gu, "$1")
    .replace(/[\s\p{P}\p{S}]/gu, "");
}

function editDistance(left: string[], right: string[]) {
  const previous = Array.from({ length: right.length + 1 }, (_, index) => index);
  for (let row = 1; row <= left.length; row += 1) {
    let diagonal = previous[0];
    previous[0] = row;
    for (let column = 1; column <= right.length; column += 1) {
      const above = previous[column];
      previous[column] = left[row - 1] === right[column - 1]
        ? diagonal
        : 1 + Math.min(diagonal, above, previous[column - 1]);
      diagonal = above;
    }
  }
  return previous[right.length];
}

/** Similarity between 0 and 1, from character edit distance. */
export function similarity(target: string, heard: string) {
  const left = Array.from(target);
  const right = Array.from(heard);
  if (left.length === 0 && right.length === 0) return 1;
  return 1 - editDistance(left, right) / Math.max(left.length, right.length);
}

/** Best similarity of `segment` against any same-length window of `heard`. */
function bestWindowSimilarity(segment: string, heard: string) {
  const characters = Array.from(heard);
  const length = Array.from(segment).length;
  if (characters.length <= length) return similarity(segment, heard);
  let best = 0;
  for (let start = 0; start + length <= characters.length; start += 1) {
    best = Math.max(best, similarity(segment, characters.slice(start, start + length).join("")));
    if (best === 1) break;
  }
  return best;
}

/**
 * Scores what was heard against the target, from 0 to 1. A target with "…" is a pattern
 * ("我叫…"): its fixed parts must appear, and the learner's own words in the gap are free.
 */
export function scoreSpeech(target: string, heard: string) {
  const normalizedHeard = normalizeMandarin(heard);
  if (!normalizedHeard) return 0;
  const segments = target.split("…").map(normalizeMandarin).filter(Boolean);
  if (segments.length === 0) return 0;
  if (!target.includes("…")) return similarity(segments[0], normalizedHeard);

  let weighted = 0;
  let total = 0;
  for (const segment of segments) {
    const length = Array.from(segment).length;
    weighted += bestWindowSimilarity(segment, normalizedHeard) * length;
    total += length;
  }
  return weighted / total;
}

/** Scores every recognition alternative and keeps the best. */
export function bestScore(target: string, alternatives: string[]) {
  return alternatives.reduce((best, heard) => Math.max(best, scoreSpeech(target, heard)), 0);
}

/** Suggested review rating for a speaking attempt. The learner can always override it. */
export function suggestRating(score: number): Rating {
  if (score >= 0.9) return "good";
  if (score >= 0.6) return "hard";
  return "again";
}

/** True when a free answer contains at least one of the expected keywords. */
export function answersPrompt(keywords: string[], heard: string) {
  const normalizedHeard = normalizeMandarin(heard);
  return keywords.some((keyword) => normalizedHeard.includes(normalizeMandarin(keyword)));
}
