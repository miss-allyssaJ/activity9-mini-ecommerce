import React, { useState } from 'react';

export default function Cart({ cart, onCheckout }) {
  const [selected, setSelected] = useState([]);

  if (!cart || cart.length === 0) {
    return (
      <div className="cart-section">
        <h2>Shopping Cart</h2>
        <p>Your cart is empty</p>
      </div>
    );
  }

  const toggleItem = (productId) => {
    setSelected(prev =>
      prev.includes(productId)
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  const selectedItems = cart.filter(item =>
    selected.includes(item.productId)
  );

  const selectedTotal = selectedItems.reduce(
    (sum, item) => sum + (item.total || item.price * item.quantity),
    0
  );

  return (
    <div className="cart-section">
      <h2>Shopping Cart</h2>

      <div className="cart-list">
        {cart.map(item => (
          <div className="cart-item" key={item.productId}>
            <input
              type="checkbox"
              checked={selected.includes(item.productId)}
              onChange={() => toggleItem(item.productId)}
              style={{ marginRight: '0.75rem' }}
            />

            <div className="cart-item-info">
              <strong className="cart-item-name">
                {item.name || 'Unnamed Product'}
              </strong>
              <span className="cart-item-qty">
                Qty: {item.quantity}
              </span>
            </div>

            <div className="cart-item-price">
              ₱{item.total ?? item.price * item.quantity}
            </div>
          </div>
        ))}
      </div>

      <hr />

      <div className="cart-total">
        <strong>Total (Selected):</strong>
        <span>₱{selectedTotal}</span>
      </div>

      {onCheckout && (
        <button
          className="checkout-btn"
          onClick={() => onCheckout(selectedItems)}
          disabled={selectedItems.length === 0}
          style={{
            marginTop: '1rem',
            width: '100%',
            padding: '0.75rem',
            backgroundColor:
              selectedItems.length === 0 ? '#ccc' : '#2ecc71',
            color: '#fff',
            border: 'none',
            borderRadius: '8px',
            fontSize: '1rem',
            fontWeight: '600',
            cursor:
              selectedItems.length === 0 ? 'not-allowed' : 'pointer',
          }}
        >
          Proceed to Checkout
        </button>
      )}
    </div>
  );
}
