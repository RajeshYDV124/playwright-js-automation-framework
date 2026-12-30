const { test, expect } = require('../../fixtures/baseFixtures');
const { loginScenarios } = require('../../data/users.json');

test.describe('Authentication - Data-Driven Login Suite', () => {
  for (const scenario of loginScenarios) {
    test(`@ui @regression ${scenario.caseName}`, async ({ loginPage, inventoryPage }) => {
      await loginPage.goto();
      await loginPage.login(scenario.username, scenario.password);

      if (scenario.expectedSuccess) {
        await expect(inventoryPage.page).toHaveURL(/inventory\.html/);
        await expect(inventoryPage.pageTitle).toHaveText('Products');
      } else {
        await expect(loginPage.errorBanner).toBeVisible();
        const actualError = await loginPage.getErrorMessage();
        expect(actualError).toContain(scenario.expectedError);
      }
    });
  }
});
