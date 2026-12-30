# Playwright End-to-End Automation Framework (JavaScript)

A scalable **UI, REST API, and Network Mocking** test automation framework built with **Playwright (JavaScript)** using the **Page Object Model (POM)**, custom fixtures, JSON data-driven testing, multi-environment configuration, Docker, and GitHub Actions CI/CD.

## Key Features
- **Page Object Model (POM):** Modular page classes (`BasePage`, `LoginPage`, `InventoryPage`, `CartPage`) for clean separation of selectors and test logic.
- **Custom Fixtures:** Reusable Playwright fixtures (`fixtures/baseFixtures.js`) providing pre-initialized Page Objects and an `authenticatedPage` state.
- **Data-Driven Testing:** Externalized JSON datasets (`data/users.json`, `data/checkout.json`) driving positive and negative test scenarios.
- **Cross-Browser & Mobile Emulation:** Configured for **Chromium, Firefox, WebKit**, plus **Pixel 5 (Mobile Chrome)** and **iPhone 13 (Mobile Safari)**.
- **REST API & Schema Validation:** Automated `GET`, `POST`, `PUT`, and `404` contract tests using Playwright's `request` context and a reusable schema validator (`utils/schemaValidator.js`).
- **Combined API + UI & Network Mocking:** Intercepts and mocks network responses (`page.route`) to test custom data, empty states, and live API-to-UI integration flows.
- **Multi-Environment Support:** Switch seamlessly between `dev` and `stage` via `config/env.config.js`.
- **CI/CD & Docker:** Automated execution on every push and pull request in **GitHub Actions** inside the official **Playwright Docker image**, publishing HTML reports and Trace Viewer artifacts.
- **AI-Assisted QA Governance:** Documented agentic **Playwright MCP** workflow (`docs/PLAYWRIGHT_MCP_WORKFLOW.md`) paired with a mandatory human-review checklist (`docs/AI_CODE_REVIEW_CHECKLIST.md`).

## Demo Websites Used
- **UI E-Commerce Flows:** `https://www.saucedemo.com`
- **REST API Testing:** `https://dummyjson.com`
- **Network Mocking & API+UI Integration:** `https://demo.playwright.dev/api-mocking`

## Project Structure
```text
playwright-js-automation-framework/
├── .github/workflows/playwright.yml   # GitHub Actions CI inside Playwright Docker container
├── config/env.config.js               # Dev / Stage environment configuration
├── data/                              # JSON test datasets (login scenarios & checkout data)
├── docs/                              # Playwright MCP workflow & AI code review checklist
├── fixtures/baseFixtures.js           # Custom Playwright fixtures
├── pages/                             # Page Object Model classes
├── tests/
│   ├── ui/                            # Data-driven login & E2E checkout specs
│   ├── api/                           # REST API CRUD & schema validation specs
│   └── integration/                   # Network mocking & combined API + UI specs
├── utils/schemaValidator.js           # Reusable JSON schema validator
├── Dockerfile                         # Local Docker execution setup
├── package.json
└── playwright.config.js
```

## Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm

### Installation
```bash
npm install
npx playwright install
```

### Run Tests
```bash
# Run full suite across all browsers and mobile profiles
npm test

# Run by environment (works on Windows PowerShell, CMD, macOS, and Linux)
npm run test:dev
npm run test:stage

# Run specific suites
npm run test:ui
npm run test:api
npm run test:integration

# Run on a specific browser or mobile emulation
npm run test:chromium
npm run test:firefox
npm run test:webkit
npm run test:mobile

# View HTML report
npm run report
```

### Run with Docker
```bash
docker build -t playwright-qa-framework .
docker run --rm playwright-qa-framework
```
