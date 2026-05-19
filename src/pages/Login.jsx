import React from 'react';

export default function Login({ navigate }) {
  return (
    <section className="auth-page">
      <form className="auth-card">
        <span className="eyebrow">Customer access</span>
        <h1>Login to Das Auto</h1>
        <p>Access saved orders, checkout details, and personalized vehicle compatibility information.</p>
        <label>Email Address<input type="email" placeholder="customer@example.com" /></label>
        <label>Password<input type="password" placeholder="Enter password" /></label>
        <button type="button" className="primary-btn full" onClick={() => navigate('products')}>Login</button>
        <button type="button" className="text-btn">Create a new account</button>
      </form>
    </section>
  );
}
