import { expect, test } from "../fixtures";

test.describe("menu", () => {
  test("opens, navigates to a level, and closes", async ({ game, page }) => {
    await game.startPlaying();

    const openButton = page.getByRole("button", { name: "Open menu" });
    await openButton.click();
    await expect(openButton).toHaveAttribute("aria-expanded", "true");
    await expect(page.getByTestId("menu-list")).toHaveClass(/menu__list--open/);

    await page.getByTestId("menu-level-1-2").click();

    await expect(page).toHaveURL(/#\/chapter\/1\/level\/2$/);
    await expect(openButton).toHaveAttribute("aria-expanded", "false");
  });

  test("resets the game and returns to the dashboard", async ({
    game,
    page,
  }) => {
    await game.startPlaying();

    await page.getByRole("button", { name: "Open menu" }).click();
    await page.getByTestId("reset-game").click();

    await expect(page).toHaveURL(/#\/$/);
    await expect(page.getByTestId("chapter").first()).toBeVisible();

    const progressKeys = await page.evaluate(() =>
      Object.keys(localStorage).filter(
        (key) =>
          key.startsWith("is-level-solved-") ||
          key.startsWith("level-answer-")
      )
    );
    expect(progressKeys).toEqual([]);
  });
});
