import { test as base, expect } from "@playwright/test";
import { GamePage } from "./pages/GamePage";

type Fixtures = {
  game: GamePage;
};

export const test = base.extend<Fixtures>({
  game: async ({ page }, provideGame) => {
    await provideGame(new GamePage(page));
  },
});

export { expect };
