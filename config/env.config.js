/**
 * Multi-environment configuration (Dev / Stage).
 * Switch environments using TEST_ENV=dev or TEST_ENV=stage.
 */
const environments = {
  dev: {
    name: 'dev',
    uiBaseUrl: 'https://www.saucedemo.com',
    apiBaseUrl: 'https://dummyjson.com',
    mockDemoUrl: 'https://demo.playwright.dev/api-mocking',
    timeout: 30000,
  },
  stage: {
    name: 'stage',
    uiBaseUrl: 'https://www.saucedemo.com',
    apiBaseUrl: 'https://dummyjson.com',
    mockDemoUrl: 'https://demo.playwright.dev/api-mocking',
    timeout: 45000,
  },
};

const currentEnv = (process.env.TEST_ENV || 'dev').toLowerCase();

if (!environments[currentEnv]) {
  throw new Error(
    `Invalid TEST_ENV "${currentEnv}". Supported environments: ${Object.keys(environments).join(', ')}`
  );
}

module.exports = environments[currentEnv];
