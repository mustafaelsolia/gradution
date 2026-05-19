import React from 'react';
import { useCart } from '../context/CartContext.jsx';
import { formatCurrency } from '../utils/formatCurrency.js';

export default function Cart({ navigate }) {
  const { items, updateQuantity, removeFromCart, totals } = useCart();
  return (
    <section className="page-section cart-layout">
      <div>
        <div className="section-heading compact">
          <span className="eyebrow">Shopping cart</span>
          <h1>Review selected spare parts</h1>
        </div>
        {items.length === 0 ? (
          <div className="empty-card">
            <h2>Your cart is empty</h2>
            <p>Add products from the catalogue to continue the checkout process.</p>
            <button className="primary-btn" onClick={() => navigate('products')}>Browse Products</button>
          </div>
        ) : (
          <div className="cart-list">
            {items.map((item) => (
              <article key={item.id} className="cart-item">
                <div>
                  <strong>{item.name}</strong>
                  <span>{item.vehicle}</span>
                </div>
                <input
                  type="number"
                  min="1"
                  value={item.quantity}
                  onChange={(event) => updateQuantity(item.id, Number(event.target.value))}
                />
                <strong>{formatCurrency(item.price * item.quantity)}</strong>
                <button onClick={() => removeFromCart(item.id)}>Remove</button>
              </article>
            ))}
          </div>
        )}
      </div>
      <aside className="summary-card">
        <h2>Order Summary</h2>
        <div><span>Subtotal</span><strong>{formatCurrency(totals.subtotal)}</strong></div>
        <div><span>Tax</span><strong>{formatCurrency(totals.tax)}</strong></div>
        <div><span>Shipping</span><strong>{formatCurrency(totals.shipping)}</strong></div>
        <div className="summary-total"><span>Total</span><strong>{formatCurrency(totals.total)}</strong></div>
        <button className="primary-btn full" disabled={items.length === 0} onClick={() => navigate('checkout')}>Proceed to Checkout</button>
      </aside>
    </section>
  );
}
