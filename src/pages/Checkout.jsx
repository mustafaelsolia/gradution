import React, { useState } from 'react';
import { useCart } from '../context/CartContext.jsx';
import { formatCurrency } from '../utils/formatCurrency.js';

export default function Checkout({ navigate }) {
  const { items, totals, clearCart } = useCart();
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
    clearCart();
  }

  if (submitted) {
    return (
      <section className="page-section confirmation-card">
        <span className="success-icon">✓</span>
        <h1>Order submitted successfully</h1>
        <p>Your order has been recorded. A confirmation email would be sent to the customer in a full production version.</p>
        <button className="primary-btn" onClick={() => navigate('products')}>Continue Shopping</button>
      </section>
    );
  }

  return (
    <section className="page-section checkout-layout">
      <form className="checkout-form" onSubmit={handleSubmit}>
        <span className="eyebrow">Checkout</span>
        <h1>Delivery and payment details</h1>
        <div className="form-grid">
          <label>Full Name<input required placeholder="Customer name" /></label>
          <label>Email<input required type="email" placeholder="customer@example.com" /></label>
          <label>Phone<input required placeholder="+20 100 000 0000" /></label>
          <label>City<input required placeholder="Cairo" /></label>
          <label className="wide">Delivery Address<input required placeholder="Street, building, floor, and landmark" /></label>
          <label>Payment Method<select><option>Cash on delivery</option><option>Card payment simulation</option></select></label>
        </div>
        <button className="primary-btn full" disabled={items.length === 0}>Place Order</button>
      </form>
      <aside className="summary-card">
        <h2>Checkout Summary</h2>
        {items.map((item) => (
          <div key={item.id}><span>{item.name} × {item.quantity}</span><strong>{formatCurrency(item.price * item.quantity)}</strong></div>
        ))}
        <div className="summary-total"><span>Total</span><strong>{formatCurrency(totals.total)}</strong></div>
      </aside>
    </section>
  );
}
