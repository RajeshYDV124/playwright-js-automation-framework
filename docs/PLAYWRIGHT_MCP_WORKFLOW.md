# Agentic QA Workflow with Playwright MCP, Claude & GitHub Copilot

This repository follows a structured **human-in-the-loop AI-assisted QA workflow** to speed up test authoring and failure analysis while maintaining strict code quality.

## Daily Workflow
1. **Exploratory Discovery (Playwright MCP + Claude):**
   - Launch the target user flow via Playwright MCP to inspect live DOM accessibility trees and network requests.
   - Generate candidate happy-path, negative, and boundary test scenarios (e.g., locked-out accounts, empty API states, invalid credentials).
2. **Boilerplate & POM Acceleration (GitHub Copilot):**
   - Draft Page Object methods, custom fixture wiring, and JSON data fixtures while adhering to existing naming conventions in `pages/` and `fixtures/`.
3. **Failure & Root-Cause Analysis:**
   - Inspect failed CI runs using `playwright-report` and Playwright Trace Viewer (`npx playwright show-trace <trace.zip>`).
   - Feed stack traces and DOM snapshots to Claude to distinguish locator drift, test flakiness, and genuine application defects.
4. **Mandatory Validation Gate:**
   - Execute generated specs locally across Chromium, Firefox, and WebKit.
   - Complete `docs/AI_CODE_REVIEW_CHECKLIST.md` before committing.
