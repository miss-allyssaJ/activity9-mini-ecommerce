const API_URL = 'http://localhost:3000';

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
