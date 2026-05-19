import React from 'react';
import { products } from '../data/products.js';
import ProductCard from '../components/ProductCard.jsx';

export default function Home({ navigate, openProduct }) {
  const featured = products.slice(0, 3);
  return (
    <>
      <section className="hero-section">
        <div className="hero-copy">
          <span className="eyebrow">Automotive e-commerce platform</span>
          <h1>Find the right spare part with confidence.</h1>
          <p>
            Das Auto helps drivers, mechanics, and workshops browse compatible automotive spare parts,
            compare specifications, and complete orders through a convenient digital marketplace.
          </p>
          <div className="hero-actions">
            <button className="primary-btn" onClick={() => navigate('products')}>Browse Catalogue</button>
            <button className="ghost-btn" onClick={() => navigate('admin')}>View Admin Dashboard</button>
          </div>
        </div>
        <div className="hero-panel">
          <div className="dashboard-card glass-card">
            <span>Today&apos;s marketplace status</span>
            <strong>126</strong>
            <p>active product listings</p>
          </div>
          <div className="mini-stats">
            <div><strong>98%</strong><span>Order accuracy</span></div>
            <div><strong>24h</strong><span>Average fulfilment</span></div>
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="section-heading">
          <span className="eyebrow">Featured catalogue</span>
          <h2>Popular spare parts</h2>
        </div>
        <div className="product-grid three">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} openProduct={openProduct} />
          ))}
        </div>
      </section>

      <section className="value-grid">
        <div><strong>Vehicle-based filtering</strong><p>Customers can search by brand, model, year, and part category.</p></div>
        <div><strong>Transparent pricing</strong><p>Clear product prices, stock availability, tax, and shipping summary.</p></div>
        <div><strong>Admin monitoring</strong><p>Central dashboard for orders, inventory, and marketplace performance.</p></div>
      </section>
    </>
  );
}
