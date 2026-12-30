const { test, expect } = require('@playwright/test');
const envConfig = require('../../config/env.config');
const { validateSchema } = require('../../utils/schemaValidator');

const productSchema = {
  id: 'number',
  title: 'string',
  description: 'string',
  price: 'number',
  category: 'string',
  stock: 'number',
};

test.describe('REST API - Products Contract & CRUD Validation', () => {
  test('@api @smoke GET /products validates status, headers, and response schema', async ({
    request,
  }) => {
    const response = await request.get(`${envConfig.apiBaseUrl}/products?limit=5`);

    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('application/json');

    const body = await response.json();
    expect(Array.isArray(body.products)).toBe(true);
    expect(body.products).toHaveLength(5);

    for (const product of body.products) {
      const result = validateSchema(product, productSchema);
      expect(result.valid, `Schema errors: ${result.errors.join(', ')}`).toBe(true);
    }
  });

  test('@api POST /products/add creates a new product resource', async ({ request }) => {
    const payload = {
      title: 'Playwright QA Mechanical Keyboard',
      price: 129,
      category: 'electronics',
    };

    const response = await request.post(`${envConfig.apiBaseUrl}/products/add`, {
      data: payload,
    });

    expect([200, 201]).toContain(response.status());
    const created = await response.json();
    expect(created.id).toBeTruthy();
    expect(created.title).toBe(payload.title);
    expect(created.price).toBe(payload.price);
  });

  test('@api PUT /products/1 updates an existing product title', async ({ request }) => {
    const updatedTitle = 'Updated QA Test Product';
    const response = await request.put(`${envConfig.apiBaseUrl}/products/1`, {
      data: { title: updatedTitle },
    });

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.id).toBe(1);
    expect(body.title).toBe(updatedTitle);
  });

  test('@api GET /products/999999 handles non-existent resource with 404', async ({
    request,
  }) => {
    const response = await request.get(`${envConfig.apiBaseUrl}/products/999999`);
    expect(response.status()).toBe(404);
  });
});
