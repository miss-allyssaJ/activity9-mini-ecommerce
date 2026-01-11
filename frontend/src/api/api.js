const API_URL = 'http://localhost:3000';

export async function getProducts() {
  const res = await fetch(`${API_URL}/products`);
  if (!res.ok) throw new Error('Failed to fetch products');
  return res.json();
}

export async function getCart() {
  const res = await fetch(`${API_URL}/cart`);
  if (!res.ok) throw new Error('Failed to fetch cart');
  return res.json();
}

export async function addToCartApi(productId, quantity = 1) {
  const res = await fetch(`${API_URL}/cart`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ productId, quantity }),
  });

  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.message || 'Failed to add to cart');
  }

  return res.json();
}

export async function clearCartApi() {
  const res = await fetch(`${API_URL}/cart/clear`, {
    method: 'POST',
  });

  if (!res.ok) throw new Error('Failed to clear cart');
  return res.json();
}

export async function checkoutApi() {
  const res = await fetch(`${API_URL}/orders`, {
    method: 'POST',
  });

  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.message || 'Checkout failed');
  }

  return res.json();
}
