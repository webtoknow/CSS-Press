import { expect, test } from "../fixtures";

test.describe("gameplay", () => {
  test("rejects a wrong answer and resolves a correct one", async ({
    game,
    page,
  }) => {
    await game.startPlaying();

    await game.fillAnswer("font-size: 12px;");
    await game.nextButton.click();

    await expect(game.codeEditor).toHaveClass(/code--shaking/);
    await expect(game.codeInput).toHaveAttribute("aria-invalid", "true");

    await expect(game.codeEditor).not.toHaveClass(/code--shaking/);
    await expect(game.codeInput).not.toHaveAttribute("aria-invalid", "true");

    await game.fillAnswer("font-size: 16px;");
    await game.expectReadyForNext();

    await expect
      .poll(() =>
        page.evaluate(() => localStorage.getItem("is-level-solved-1-1"))
      )
      .toBe("true");

    const resolvedStyle = await page.getByTestId("misprint").evaluate((element) => {
      const styles = getComputedStyle(element);

      return {
        padding: styles.padding,
        borderLeft: styles.borderLeftWidth,
        borderRight: styles.borderRightWidth,
        boxShadow: styles.boxShadow,
      };
    });

    expect(resolvedStyle).toEqual({
      padding: "0px",
      borderLeft: "0px",
      borderRight: "0px",
      boxShadow: "none",
    });

    await game.clickNext();
    await expect(page).toHaveURL(/#\/chapter\/1\/level\/2$/);
  });

  test("opens and closes the Pressmen Tools", async ({ game, page }) => {
    await game.startPlaying();

    const toggle = page.getByTestId("pressmen-tools-toggle");
    await toggle.click();
    await expect(page.getByTestId("pressmen-tools")).toBeVisible();

    await toggle.click();
    await expect(page.getByTestId("pressmen-tools")).toBeHidden();
  });
});
