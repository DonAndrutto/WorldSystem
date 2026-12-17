# Publishing World System

## One-time repository setup

1. In **Settings → Pages → Build and deployment**, set **Source** to
   **GitHub Actions**. A branch-based Pages build can publish independently,
   even when this repository's checks fail.
2. Keep the existing custom domain and HTTPS setting. In **Environments →
   github-pages**, restrict deployments to the `main` branch. To prevent a
   failed change from merging, also require **Application checks** on `main`
   under **Rules → Rulesets**.
3. Run **Actions → Application checks → Run workflow** on `main`. Verify
   **Publish checked app** ran after the checks, the deployed commit matches
   `main` and no separate branch publisher ran. Open the custom domain and
   check the installed app on a real phone before signing off a release.

## What is checked

Run `npm ci`, `npx playwright install chromium`, `npm test`, `npm run test:upgrade`
and `npm run test:browser` on Node 22 or newer. After changing files served
by the app, regenerate `sw.js` with `npm run build:offline` before testing.
CI rejects a stale worker.

The upgrade test simulates two versions of an installed app. The other
Chromium suites use the actual Pages files with software WebGL. They cover
the game board, saved history, Polish and English, interrupted recitation,
the text view when 3D fails, rendered geometry and Web Audio. Their exact
list lives in `scripts/test-browser.mjs`.

The browser runner stages the worker's file list, the worker itself,
`CNAME`, license notices and the separate sculpture study. Tests, dependency
directories and source artwork stay out of Pages. Only a successful run on
the current `main` revision can publish that directory. Pull requests and
other branches have no upload or deployment step. If a release fails,
check the failing suite in Actions and fix it before retrying on `main`.
