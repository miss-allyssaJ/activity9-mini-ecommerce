const API_URL = 'http://localhost:3000';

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

  if (!res.ok) throw new Error('Failed to add to cart');
  return res.json();
}
