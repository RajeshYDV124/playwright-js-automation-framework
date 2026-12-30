const { test, expect } = require('@playwright/test');
const envConfig = require('../../config/env.config');

test.describe('API + UI Integration & Network Mocking', () => {
  test('@integration mocks backend response to verify custom UI rendering', async ({ page }) => {
    const mockedItems = [
      { name: 'Playwright Mocked Mango', id: 101 },
      { name: 'QA Automation Apple', id: 102 },
    ];

    await page.route('**/api/v1/fruits', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(mockedItems),
      });
    });

    await page.goto(envConfig.mockDemoUrl);

    for (const item of mockedItems) {
      await expect(page.getByText(item.name)).toBeVisible();
    }
  });

  test('@integration handles empty API response edge case gracefully', async ({ page }) => {
    await page.route('**/api/v1/fruits', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify([]),
      });
    });

    await page.goto(envConfig.mockDemoUrl);
    await expect(page.locator('li')).toHaveCount(0);
  });

  test('@integration combined API + UI test feeds live REST API data into browser view', async ({
    request,
    page,
  }) => {
    // Step 1: Fetch real product data via Playwright APIRequestContext
    const apiResponse = await request.get(`${envConfig.apiBaseUrl}/products?limit=3`);
    expect(apiResponse.status()).toBe(200);
    const { products } = await apiResponse.json();
    expect(products).toHaveLength(3);

    const mappedPayload = products.map((product) => ({
      id: product.id,
      name: product.title,
    }));

    // Step 2: Intercept browser API call with live validated API payload
    await page.route('**/api/v1/fruits', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(mappedPayload),
      });
    });

    // Step 3: Assert every API-returned title renders accurately in the UI
    await page.goto(envConfig.mockDemoUrl);
    for (const product of products) {
      await expect(page.getByText(product.title, { exact: true })).toBeVisible();
    }
  });
});
