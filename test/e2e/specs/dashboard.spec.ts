import { chapters } from "../../../src/const/chapters";
import { expect, test } from "../fixtures";
import { levelHash } from "../utils/levels";

test.describe("dashboard", () => {
  test("displays every level link in order", async ({ game, page }) => {
    await game.openFreshDashboard();

    const expectedLinks = chapters.flatMap((chapter, chapterIndex) =>
      chapter.levels.map((_, levelIndex) =>
        levelHash(chapterIndex + 1, levelIndex + 1)
      )
    );
    const links = page.getByTestId("level-link");

    await expect(page.getByTestId("chapter")).toHaveCount(chapters.length);
    await expect(links).toHaveCount(expectedLinks.length);
    await expect
      .poll(() =>
        links.evaluateAll((elements) =>
          elements.map((element) => (element as HTMLAnchorElement).hash)
        )
      )
      .toEqual(expectedLinks);
  });
});
