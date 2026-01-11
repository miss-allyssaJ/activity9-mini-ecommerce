import React from 'react';
import { checkoutApi } from '../api';

export default function Checkout({ cart }) {
  if (!cart || cart.length === 0) {
    return (
      <div className="cart-section">
        <h2>Checkout</h2>
        <p>No items selected for checkout.</p>
        <p style={{ fontSize: '0.85rem', color: '#666' }}>
          Please go back to the cart and select items.
        </p>
      </div>
    );
  }

  const total = cart.reduce(
    (sum, item) => sum + (item.total || item.price * item.quantity),
    0
  );

  const handleCheckout = async () => {
    try {
      await checkoutApi();
      alert('Order placed successfully!');
      window.location.reload();
    } catch (err) {
      alert(err.message || 'Checkout failed');
    }
  };

  return (
    <div className="cart-section">
      <h2>Checkout</h2>

      <div className="cart-list">
        {cart.map(item => (
          <div className="cart-item" key={item.productId}>
            <div>
              <strong>{item.name}</strong>
              <div>Qty: {item.quantity}</div>
            </div>
            <div>₱{item.total}</div>
          </div>
        ))}
      </div>

      <hr />

      <p><strong>Total:</strong> ₱{total}</p>

      <button
        onClick={handleCheckout}
        className="checkout-btn"
      >
        Place Order
      </button>
    </div>
  );
}
