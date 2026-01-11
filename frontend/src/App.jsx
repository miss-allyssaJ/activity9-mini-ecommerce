import React, { useEffect, useState } from 'react';
import ProductList from './components/ProductList';
import Cart from './components/Cart';
import Checkout from './components/Checkout';
import { getCart, addToCartApi } from './api';
import './App.css';

export default function App() {
  const [cart, setCart] = useState([]);
  const [page, setPage] = useState('products');
  const [selectedItems, setSelectedItems] = useState([]);

  useEffect(() => {
    getCart()
      .then(setCart)
      .catch(err => console.error('Failed to load cart:', err));
  }, []);

  const addToCart = async (product) => {
    try {
      await addToCartApi(product.id, 1);
      const updatedCart = await getCart();
      setCart(updatedCart);
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <>
      {/* NAVBAR */}
      <header className="navbar">
        <h1 className="logo">Pikbuy</h1>

        <nav className="nav-icons">
          {/* PRODUCTS */}
          <button
            className={`nav-btn ${page === 'products' ? 'active' : ''}`}
            onClick={() => setPage('products')}
          >
            <svg viewBox="0 0 24 24" className="nav-icon">
              <rect x="3" y="3" width="18" height="18" rx="2" />
            </svg>
            <span>Products</span>
          </button>

          {/* CART */}
          <button
            className={`nav-btn ${page === 'cart' ? 'active' : ''}`}
            onClick={() => setPage('cart')}
          >
            <svg viewBox="0 0 24 24" className="nav-icon">
              <path d="M3 5h2l3 9h8l3-7H7" />
              <circle cx="10" cy="20" r="1" />
              <circle cx="17" cy="20" r="1" />
            </svg>
            <span>Cart ({cart.length})</span>
          </button>

          {/* CHECKOUT – ALWAYS CLICKABLE */}
          <button
            className={`nav-btn ${page === 'checkout' ? 'active' : ''}`}
            onClick={() => setPage('checkout')}
          >
            <svg viewBox="0 0 24 24" className="nav-icon">
              <path d="M4 4h16v16H4z" />
              <path d="M4 9h16" />
            </svg>
            <span>Checkout</span>
          </button>
        </nav>
      </header>

      {/* MAIN CONTENT */}
      <main className="main-content">
        <div className="content-container">
          {/* PRODUCTS PAGE */}
          {page === 'products' && (
            <ProductList addToCart={addToCart} />
          )}

          {/* CART PAGE (WITH CHECKBOXES) */}
          {page === 'cart' && (
            <Cart
              cart={cart}
              onCheckout={(items) => {
                setSelectedItems(items); 
                setPage('checkout');     
              }}
            />
          )}

          {/* CHECKOUT PAGE */}
          {page === 'checkout' && (
            <Checkout cart={selectedItems} />
          )}
        </div>
      </main>

      {/* FOOTER */}
      <footer className="footer">
        © 2025 Pikbuy
      </footer>
    </>
  );
}
