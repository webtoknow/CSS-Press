import { expect, type Page } from "@playwright/test";
import { levelHash } from "../utils/levels";

export class GamePage {
  constructor(private readonly page: Page) {}

  get codeEditor() {
    return this.page.getByTestId("code");
  }

  get codeInput() {
    return this.page.getByTestId("code-input");
  }

  get nextButton() {
    return this.page.getByTestId("next-button");
  }

  async openFreshDashboard() {
    await this.page.goto("/");
    await this.page.evaluate(() => localStorage.clear());
    await this.page.reload();
  }

  async openFreshLevel(chapterNumber = 1, levelNumber = 1) {
    await this.page.goto(`/${levelHash(chapterNumber, levelNumber)}`);
    await this.page.evaluate(() => localStorage.clear());
    await this.page.reload();
  }

  async skipTutorial() {
    const skipButton = this.page.getByTestId("skip-tutorial");

    await skipButton.waitFor({ state: "visible" });
    await skipButton.click();
    await expect(skipButton).toBeHidden();
    await expect(this.codeInput).toBeVisible();
  }

  async startPlaying(chapterNumber = 1, levelNumber = 1) {
    await this.openFreshLevel(chapterNumber, levelNumber);
    await this.skipTutorial();
  }

  async fillAnswer(answer: string) {
    await expect(this.codeInput).toBeVisible();
    await this.codeInput.fill(answer);
  }

  async expectReadyForNext() {
    await expect(this.nextButton).toHaveClass(/code__button--pulsing/);
  }

  async clickNext() {
    await expect(this.nextButton).toBeVisible();
    // The button pulses infinitely once the answer is correct, so Playwright's
    // stability check would never resolve. We already asserted visibility and
    // readiness above.
    await this.nextButton.click({ force: true });
  }
}
