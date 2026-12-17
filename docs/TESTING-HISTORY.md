# Testing history: partner-circle

Last updated 17 Dec 2026

Product code: P03 (Partner Circle and API Hub). Repo: FChecklist/partner-circle, default branch `main`.

## 1. Scope and sources

- **Window:** 18 Oct 2026 to 17 Dec 2026. GitHub run times are UTC dates.
- **Master note (all products, same window):** https://github.com/FChecklist/ops-register/blob/docs/testing-60-days-2026-12-17/portfolio/TESTING-COMMON-2026-12-17.md (this repo is in its section 4).
- **Sources used:**
  - Registry row 39 in `tests.csv` (ops-register).
  - GitHub Actions run list for this repo: 16 runs in window (read 17 Dec 2026).
  - The repo itself: default branch `main`.
- **Repo's own test commands:** section 6. No test was run to write this page.

## 2. Dated test and check runs

| Date | Layer | What | Count or result | Commit | Source |
|---|---|---|---|---|---|
| 10 Dec 2026 | unit (`node --test`, repo runner) | Partner Circle unit tests ("repo PR-free check") | PASS, 154 of 154. The registry says earlier `bun test` failures came from using the wrong runner. | 80168fc | `tests.csv` row 39; `audit-reports/2026-12-10/steps/P3-partner-circle-api-hub-100.csv` (path cited in registry, not opened here) |
| 25 Nov 2026 | CI (workflow "CI", branch `feat/partner-circle-v1`) | 16 runs in window | SUCCESS, 16 of 16 | 4f43d19b3 | GitHub run 45698617674 (run list); master note section 4 |

## 3. CI run counts in window

| Workflow | Runs in window | Success | Failure | Cancelled or skipped | Date range (UTC) |
|---|---|---|---|---|---|
| CI | 16 | 16 | 0 | 0 | 25 Nov 2026 only |

Counts are workflow runs, not test cases. All 16 runs were on branch `feat/partner-circle-v1`. The clone has no `.github/` folder on `main`, so the workflow file is not on the default branch (location on the feature branch: `unverified`).

## 4. Latest run per workflow

| Workflow | Date (UTC) | Branch | Result | Commit | Run URL |
|---|---|---|---|---|---|
| CI | 25 Nov 2026 20:49 | feat/partner-circle-v1 | success | 4f43d19b3f6bb181062451eab2d0b06cf63021e3 | https://github.com/FChecklist/partner-circle/actions/runs/45698617674 |

## 5. Known failures and flaky results

- **10 Dec 2026, `bun test` failures:** recorded in registry row 39 as caused by the wrong test runner, not by the code. Not investigated further here.
- **Flaky results:** none recorded in the registry for this repo.
- **Owner-named failures (master note section 15):** none for this repo.

## 6. How to run each suite

These commands are copied from `package.json`. They were not run for this page.

| Suite | Command | Notes |
|---|---|---|
| Unit tests | `npm test` (runs `node --test test/`) | Test files: `test/core.test.js` and `test/helpers.js`. This is the runner used for registry row 39. |
| Build check | `npm run build` (runs `node scripts/build-check.mjs`) | Build check, not a test suite. |
| Dev server | `npm run dev` (runs `node scripts/dev-server.mjs`) | Local server, not a test. |

Node version required: `unverified` (no version is stated in the repo).

## 7. Gaps and open owner steps

- **Not deployed:** the product is not deployed (master note section 4; the API Hub README also marks Partner Circle as "not deployed").
- **Live:** no live smoke check is recorded.
- **Not recorded in window:** end-to-end, browser/UI, security and performance tests.
- **Owner test steps (master note section 19):** none names this repo.

## 8. Master note

https://github.com/FChecklist/ops-register/blob/docs/testing-60-days-2026-12-17/portfolio/TESTING-COMMON-2026-12-17.md
