import "./Chapter.scss";

import { IChapter } from "../../models/Game";
import Level from "../level/Level";
import { Link } from "react-router-dom";
import { getStorageValue } from "../../hooks/useLocalStorage";
import { localStorageNames } from "../../utils/constants";
import { getChapterProgress } from "../../utils/helpers";

type Props = {
  chapter: IChapter;
  chapterNumber: number;
};

export default function Chapter({ chapter, chapterNumber}: Props) {
  const levelJSX = chapter.levels.map((level, levelIndex) => (
  <li key={levelIndex}>
    <Link key={levelIndex} data-testid="level-link" to={`chapter/${chapterNumber}/level/${levelIndex + 1}`}>
     <Level name={level.levelName} content={level.articleContent} solved={getStorageValue(localStorageNames.getIsLevelSolved(chapterNumber, levelIndex + 1), "") === "true"} />
    </Link>
  </li>
  ));
  return (
    <section className="chapter" data-testid="chapter">
      <h2 className="chapter__title">{chapter.chapterName} | {getChapterProgress(chapter, chapterNumber - 1)}%</h2>
      <ul className="chapter__body">{levelJSX}</ul>
    </section>
  );
}
