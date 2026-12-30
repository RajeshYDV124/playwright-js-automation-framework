# AI-Generated Test Code Review Checklist

Every test case or script drafted with **Claude**, **GitHub Copilot**, or **Playwright MCP** must pass this human-review checklist before being merged into `main`:

## 1. Locator Quality & Stability
- [ ] Uses resilient user-facing or test-id locators (`getByRole`, `getByLabel`, `getByText`, `[data-test="..."]`).
- [ ] Zero brittle XPath chains, auto-generated CSS hashes, or nth-index selectors unless strictly justified.
- [ ] Page selectors live inside `pages/` (Page Object Model) rather than being duplicated in spec files.

## 2. Synchronization & Anti-Flake Standards
- [ ] Zero hardcoded sleeps (`page.waitForTimeout(...)`).
- [ ] Uses Playwright auto-waiting web-first assertions (`await expect(locator).toBeVisible()`, `toHaveText()`, `toHaveURL()`).
- [ ] No unnecessary `retries` masking real product or timing bugs.

## 3. Test Independence & Data Hygiene
- [ ] Test can run in any order and in parallel (`fullyParallel: true`) without depending on prior tests.
- [ ] Test data is externalized to `data/*.json` or generated deterministically.
- [ ] No hardcoded secrets, personal tokens, or production credentials committed.

## 4. Meaningful Assertions & Coverage
- [ ] Verifies actual business outcomes (status codes, response schema, cart totals, error messages), not just page load.
- [ ] Covers negative and boundary edge cases (locked user, empty payload, 404/error states).
- [ ] Verified locally with `npx playwright test` across target browsers before pushing.
