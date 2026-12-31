# CSS Press

A CSS learning game built with React, TypeScript, Vite, and XState.

## Development

```sh
npm install
npm run dev
```

## Testing

```sh
npx playwright install chromium # one-time browser download

npm test            # Vitest unit tests (XState machines)
npm run test:e2e    # Playwright e2e tests against a fresh Vite server
npm run test:e2e:ui # Playwright UI mode
```

E2E tests live in `test/e2e`. Playwright starts Vite on dedicated port `43127`
with `--strictPort`, so the suite is not affected by ports 5173/5174 being in
use. Override the port with `E2E_PORT` if needed.

For AI-assisted browser exploration and debugging, `opencode.json` configures
the Playwright MCP server. See `AGENTS.md` for the e2e conventions agents should
follow.

## Build and lint

```sh
npm run build
npm run lint
```
