import { chapters } from "../../../src/const/chapters";
import { expect, test } from "../fixtures";
import { buildAnswer, levelHash, nextLevelHash } from "../utils/levels";

test.describe("game completion", () => {
  test("completes every level and shows the completion modal", async ({
    game,
    page,
  }) => {
    test.setTimeout(180_000);
    await game.startPlaying();

    for (const [chapterIndex, chapter] of chapters.entries()) {
      for (const [levelIndex, level] of chapter.levels.entries()) {
        const currentHash = levelHash(chapterIndex + 1, levelIndex + 1);
        const isLastLevel =
          chapterIndex === chapters.length - 1 &&
          levelIndex === chapter.levels.length - 1;

        await expect
          .poll(() => page.evaluate(() => window.location.hash))
          .toBe(currentHash);
        await expect(game.codeInput).toBeVisible();
        await expect(game.codeInput).toHaveValue("");

        await game.fillAnswer(buildAnswer(level));
        await game.expectReadyForNext();
        await game.clickNext();

        if (isLastLevel) {
          await expect(page.getByText("Congratulations!")).toBeVisible();
          await expect(
            page.getByRole("button", { name: "Go to Dashboard" })
          ).toBeVisible();
          return;
        }

        await expect
          .poll(() => page.evaluate(() => window.location.hash))
          .toBe(nextLevelHash(chapterIndex, levelIndex));
      }
    }
  });
});
