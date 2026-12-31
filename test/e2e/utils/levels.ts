import { chapters } from "../../../src/const/chapters";
import type { ILevel } from "../../../src/models/Game";

export function levelHash(chapterNumber: number, levelNumber: number) {
  return `#/chapter/${chapterNumber}/level/${levelNumber}`;
}

export function nextLevelHash(chapterIndex: number, levelIndex: number) {
  let nextChapterNumber = chapterIndex + 1;
  let nextLevelNumber = levelIndex + 2;

  if (nextLevelNumber > chapters[chapterIndex].levels.length) {
    nextChapterNumber += 1;
    nextLevelNumber = 1;
  }

  return levelHash(nextChapterNumber, nextLevelNumber);
}

export function buildAnswer(level: ILevel) {
  return level.solutions
    .map(([property, ...values]) => `${property}: ${values[0]};`)
    .join(" ");
}
