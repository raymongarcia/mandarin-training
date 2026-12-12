import { describe, expect, it } from "vitest";
import { answersPrompt, bestScore, normalizeMandarin, scoreSpeech, similarity, suggestRating } from "./compareSpeech";

describe("normalizeMandarin", () => {
  it("strips punctuation, spaces and symbols", () => {
    expect(normalizeMandarin("你好吗？ ")).toBe("你好吗");
    expect(normalizeMandarin("好吧，四十块。")).toBe("好吧四十块");
  });
  it("maps traditional characters and sound-alike pronouns", () => {
    expect(normalizeMandarin("謝謝")).toBe("谢谢");
    expect(normalizeMandarin("她是我的朋友")).toBe("他是我的朋友");
  });
  it("treats erhua and 哪里/哪儿 as the same", () => {
    expect(normalizeMandarin("洗手间在哪里")).toBe(normalizeMandarin("洗手间在哪儿？"));
    expect(normalizeMandarin("一点儿")).toBe("一点");
  });
  it("turns digits into characters", () => {
    expect(normalizeMandarin("50块")).toBe("五十块");
    expect(normalizeMandarin("现在3点")).toBe("现在三点");
    expect(normalizeMandarin("12")).toBe("十二");
  });
});

describe("scoreSpeech", () => {
  it("gives 1 for an exact match, ignoring punctuation", () => {
    expect(scoreSpeech("你叫什么名字？", "你叫什么名字")).toBe(1);
  });
  it("gives partial credit for a near miss", () => {
    const score = scoreSpeech("很高兴认识你", "很高兴认识");
    expect(score).toBeGreaterThan(0.8);
    expect(score).toBeLessThan(1);
  });
  it("gives a low score for the wrong phrase and 0 for silence", () => {
    expect(scoreSpeech("多少钱？", "我饿了")).toBeLessThan(0.4);
    expect(scoreSpeech("多少钱？", "")).toBe(0);
    expect(scoreSpeech("多少钱？", "。")).toBe(0);
  });
  it("lets the learner fill the gap in a pattern", () => {
    expect(scoreSpeech("我叫…", "我叫大卫")).toBe(1);
    expect(scoreSpeech("我是…人", "我是菲律宾人")).toBe(1);
    expect(scoreSpeech("我叫…", "你好")).toBeLessThan(0.5);
  });
});

describe("bestScore and suggestRating", () => {
  it("keeps the best recognition alternative", () => {
    expect(bestScore("谢谢", ["写写", "谢谢"])).toBe(1);
  });
  it("maps scores to ratings", () => {
    expect(suggestRating(1)).toBe("good");
    expect(suggestRating(0.75)).toBe("hard");
    expect(suggestRating(0.2)).toBe("again");
  });
  it("measures similarity symmetrically", () => {
    expect(similarity("abc", "abd")).toBeCloseTo(2 / 3);
  });
});

describe("answersPrompt", () => {
  it("accepts an answer that contains a keyword", () => {
    expect(answersPrompt(["我叫", "我是"], "我叫大卫")).toBe(true);
    expect(answersPrompt(["喜欢"], "我不喜欢")).toBe(true);
    expect(answersPrompt(["喜欢"], "你好")).toBe(false);
  });
});
