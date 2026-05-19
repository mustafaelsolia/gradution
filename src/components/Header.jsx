import React from 'react';
import { useCart } from '../context/CartContext.jsx';

export default function Header({ route, navigate }) {
  const { items } = useCart();
  const count = items.reduce((sum, item) => sum + item.quantity, 0);
  const links = [
    ['home', 'Home'],
    ['products', 'Products'],
    ['admin', 'Admin'],
    ['login', 'Login']
  ];

  return (
    <header className="site-header">
      <button className="brand" onClick={() => navigate('home')} aria-label="Das Auto home page">
        <span className="brand-mark">DA</span>
        <span>
          <strong>Das Auto</strong>
          <small>Smart Spare Parts Marketplace</small>
        </span>
      </button>
      <nav className="main-nav" aria-label="Main navigation">
        {links.map(([key, label]) => (
          <button key={key} className={route === key ? 'active' : ''} onClick={() => navigate(key)}>
            {label}
          </button>
        ))}
        <button className="cart-link" onClick={() => navigate('cart')}>
          Cart <span>{count}</span>
        </button>
      </nav>
    </header>
  );
}
