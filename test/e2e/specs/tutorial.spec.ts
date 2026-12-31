import { expect, test } from "../fixtures";
import { levelHash } from "../utils/levels";

test.describe("tutorial", () => {
  test("opens the tutorial prompt on the first level", async ({ game, page }) => {
    await game.openFreshLevel();

    await expect(page.getByTestId("skip-tutorial")).toBeVisible();
    await expect
      .poll(() => page.evaluate(() => window.location.hash))
      .toBe(levelHash(1, 1));
  });
});
