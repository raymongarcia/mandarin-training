import { describe, expect, it } from "vitest";
import { courseLessons, courseUnits, FIRST_LESSON_ID } from "./courseLessons";
import { courseCatalogs } from "./learnerPaths";

const hanCharacters = (text: string) => text.match(/\p{Script=Han}/gu) ?? [];

describe("HSK course", () => {
  it("follows the 15, 15 and 20 lessons of HSK Standard Course 1 to 3", () => {
    expect(courseLessons).toHaveLength(50);
    expect(courseUnits.map((unit) => unit.lessons)).toEqual([8, 7, 8, 7, 10, 10]);
    expect(courseLessons[0].id).toBe(FIRST_LESSON_ID);
    expect(courseLessons[15].id).toBe("hsk-2-lesson-01");
    expect(new Set(courseLessons.map((lesson) => lesson.id)).size).toBe(50);
  });

  it("does not reuse lesson IDs from the earlier business course", () => {
    const reused = courseLessons.filter((lesson) => /^unit-\d+-lesson-\d+$/.test(lesson.id));
    expect(reused.map((lesson) => lesson.id)).toEqual([FIRST_LESSON_ID]);
  });

  it("introduces each word once", () => {
    const seen = new Map<string, string>();
    for (const lesson of courseLessons) {
      for (const word of lesson.words ?? []) {
        // A character with a different meaning (长 cháng / zhǎng) counts as another word.
        const key = `${word.hanzi} ${word.meaning}`;
        expect(seen.get(key), `${key} in ${lesson.id}`).toBeUndefined();
        seen.set(key, lesson.id);
      }
    }
  });

  it("builds phrases only from characters taught so far", () => {
    const taught = new Set<string>();
    for (const lesson of courseLessons) {
      for (const word of lesson.words ?? []) hanCharacters(word.hanzi).forEach((character) => taught.add(character));
      for (const phrase of lesson.phrases) {
        const unknown = hanCharacters(phrase.hanzi).filter((character) => !taught.has(character));
        expect(unknown, `${phrase.hanzi} in ${lesson.id}`).toEqual([]);
      }
    }
  });

  it("uses at least one of the lesson's new words in its phrases", () => {
    for (const lesson of courseLessons) {
      const text = lesson.phrases.map((phrase) => phrase.hanzi).join(" ");
      expect((lesson.words ?? []).some((word) => text.includes(word.hanzi)), lesson.id).toBe(true);
    }
  });
});

describe("every learner path", () => {
  const lessons = Object.values(courseCatalogs).flatMap((catalog) => catalog.lessons);

  it("fits the limits on saved lesson progress (3 answers, 32 played clips)", () => {
    for (const lesson of lessons) {
      expect(lesson.phrases, lesson.id).toHaveLength(3);
      expect((lesson.words?.length ?? 0) + lesson.phrases.length, lesson.id).toBeLessThanOrEqual(32);
    }
  });

  it("gives every entry hanzi, Pinyin and a meaning, without repeats inside a lesson", () => {
    for (const lesson of lessons) {
      for (const list of [lesson.words ?? [], lesson.phrases]) {
        expect(new Set(list.map((entry) => entry.hanzi)).size, lesson.id).toBe(list.length);
        for (const entry of list) {
          expect(hanCharacters(entry.hanzi).length, lesson.id).toBeGreaterThan(0);
          expect(entry.pinyin, entry.hanzi).toMatch(/^[a-zāáǎàēéěèīíǐìōóǒòūúǔùüǘǚǜ' ,?!…]+$/i);
          expect(entry.meaning.trim(), entry.hanzi).not.toBe("");
        }
      }
    }
  });
});
