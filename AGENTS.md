# Agent guide

## Commands

- Unit tests (Vitest): `npm test` or `npm run test:unit`
- E2E tests (Playwright): `npm run test:e2e`
- E2E UI mode: `npm run test:e2e:ui`
- Run one e2e spec: `npx playwright test test/e2e/specs/gameplay.spec.ts`
- Build: `npm run build`
- Lint: `npm run lint`

## E2E rules

- Use Playwright Test, not ad-hoc browser scripts.
- Prefer user-facing locators: `getByRole`, `getByLabel`, then `getByTestId`.
- Stable game test ids live on the components (`code-input`, `next-button`,
  `misprint`, `pressmen-tools`, `menu-level-1-2`, etc.).
- Never add `waitForTimeout`. Use web-first assertions such as
  `expect(locator).toBeVisible()`, `toHaveValue()`, `toHaveClass()`, or
  `expect.poll()`.
- Each test gets its own browser context. Prepare state through the `game`
  fixture (`startPlaying`, `fillAnswer`, `expectReadyForNext`) and do not
  share state between tests.
- Assert user-visible behavior rather than implementation details. State
  attributes like `aria-invalid`, `aria-expanded`, and `data-testid` are
  preferred over brittle CSS selectors.
- Keep the full-game completion smoke test, but add focused specs for new
  flows instead of extending the completion loop.
- Before claiming a UI change is done, run the relevant e2e spec, then
  `npm run build` and `npm run lint`.
- For explorative browser debugging, use the Playwright MCP server configured
  in `opencode.json`; always turn findings into committed Playwright specs.
