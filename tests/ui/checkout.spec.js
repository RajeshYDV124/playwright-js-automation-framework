const { test, expect } = require('../../fixtures/baseFixtures');
const checkoutData = require('../../data/checkout.json');

test.describe('E-Commerce Checkout & Catalog Flows', () => {
  test('@ui @smoke sorts products by price low to high', async ({
    authenticatedPage,
    inventoryPage,
  }) => {
    await expect(authenticatedPage).toHaveURL(/inventory\.html/);
    await inventoryPage.sortBy('lohi');

    const prices = await inventoryPage.getProductPrices();
    const sortedPrices = [...prices].sort((a, b) => a - b);

    expect(prices.length).toBeGreaterThan(0);
    expect(prices).toEqual(sortedPrices);
  });

  test('@ui @e2e completes end-to-end multi-item checkout', async ({
    authenticatedPage,
    inventoryPage,
    cartPage,
  }) => {
    await expect(authenticatedPage).toHaveURL(/inventory\.html/);

    for (const product of checkoutData.products) {
      await inventoryPage.addProductToCart(product);
    }

    await expect(inventoryPage.cartBadge).toHaveText(String(checkoutData.products.length));
    await inventoryPage.openCart();

    await expect(authenticatedPage).toHaveURL(/cart\.html/);
    await expect(
      cartPage.page.locator('[data-test="inventory-item-name"]')
    ).toHaveText(checkoutData.products);

    await cartPage.startCheckout();
    await cartPage.fillShippingDetails(checkoutData.customer);
    await cartPage.completeOrder();

    await expect(cartPage.confirmationHeader).toHaveText('Thank you for your order!');
  });
});