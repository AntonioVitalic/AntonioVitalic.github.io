# Testing

The first time, run `npm ci` and `npx playwright install chromium`.

| Command | What it checks |
| --- | --- |
| `npm test` | Everything below |
| `npm run test:unit` | Texts, links and saved settings, with Vitest |
| `npm run test:e2e` | Types, the build and the site in Chromium, with Playwright |

- Unit tests are in `tests/unit` and end in `.test.ts`.
- Browser tests are in `tests/e2e` and end in `.spec.ts`. They run on a desktop and a phone screen size, and also fail if the page shows a console error.
- Browser tests use http://127.0.0.1:4190. If a preview is already running there, they use it.
- Add a test for each new feature or fixed bug. GitHub Actions runs `npm test` on every push and pull request. Pushes to main only publish the site if the tests pass.
