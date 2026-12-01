import { test, expect } from '@playwright/test';
import { CartsApi } from '../api/CartsApi';

test('returns 422 when adding a product without quantity and leaves the cart empty', async ({ request }) => {
  const cartsApi = new CartsApi(request);

  const productsRes = await cartsApi.getProducts();
  expect(productsRes.status()).toBe(200);
  const productId: string = (await productsRes.json()).data[0].id;

  const createRes = await cartsApi.createCart();
  expect(createRes.status()).toBe(201);
  const cartId: string = (await createRes.json()).id;

  try {
    const addRes = await cartsApi.addItemWithoutQuantity(cartId, productId);
    expect(addRes.status()).toBe(422);
    expect(addRes.headers()['content-type']).toContain('application/json');
    expect(JSON.stringify(await addRes.json())).toContain('quantity');

    const getRes = await cartsApi.getCart(cartId);
    expect(getRes.status()).toBe(200);
    expect((await getRes.json()).cart_items).toHaveLength(0);
  } finally {
    const deleteRes = await cartsApi.deleteCart(cartId);
    expect([200, 204]).toContain(deleteRes.status());
  }
});
