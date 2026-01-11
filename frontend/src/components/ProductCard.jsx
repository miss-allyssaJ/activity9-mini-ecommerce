import React from 'react';

export default function ProductCard({ product, onAdd }) {
  return (
    <div className="product-card">
      <img
        src="https://via.placeholder.com/300x200?text=Product"
        alt={product.name}
      />

      <h3>{product.name}</h3>

      <p className="product-price">₱{product.price}</p>
      <p className="product-stock">Stock: {product.stock}</p>

      <button
        disabled={product.stock <= 0}
        onClick={() => onAdd(product)}
      >
        Add to Cart
      </button>
    </div>
  );
}
