import React, { useEffect, useState } from 'react';
import { getProducts } from '../api';

export default function ProductList({ addToCart }) {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    getProducts()
      .then(data => setProducts(data))
      .catch(err => setError(err.message));
  }, []);

  if (error) {
    return <p>Error: {error}</p>;
  }

  return (
    <div className="products-section">
      {products.length === 0 ? (
        <p>No products available.</p>
      ) : (
        products.map(product => (
          <div className="product-card" key={product.id}>
            <h3>{product.name}</h3>
            <p>₱{product.price}</p>
            <p>Stock: {product.stock}</p>
            <button onClick={() => addToCart(product)}>
              Add to Cart
            </button>
          </div>
        ))
      )}
    </div>
  );
}
