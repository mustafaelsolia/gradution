import React from 'react';
import ProductIllustration from '../components/ProductIllustration.jsx';
import { useCart } from '../context/CartContext.jsx';
import { formatCurrency } from '../utils/formatCurrency.js';

export default function ProductDetails({ product, navigate }) {
  const { addToCart } = useCart();
  return (
    <section className="details-layout page-section">
      <div className="details-media">
        <ProductIllustration type={product.image} />
      </div>
      <div className="details-copy">
        <span className="category-pill">{product.category}</span>
        <h1>{product.name}</h1>
        <p className="lead-text">{product.description}</p>
        <div className="details-price">{formatCurrency(product.price)}</div>
        <div className="details-grid">
          <div><span>Brand</span><strong>{product.brand}</strong></div>
          <div><span>Vehicle</span><strong>{product.vehicle}</strong></div>
          <div><span>Rating</span><strong>{product.rating} / 5</strong></div>
          <div><span>Stock</span><strong>{product.stock} units</strong></div>
        </div>
        <h2>Compatibility</h2>
        <ul className="compatibility-list">
          {product.compatibility.map((item) => <li key={item}>{item}</li>)}
        </ul>
        <div className="hero-actions">
          <button className="primary-btn" onClick={() => addToCart(product)}>Add to Cart</button>
          <button className="ghost-btn" onClick={() => navigate('products')}>Back to Products</button>
        </div>
      </div>
    </section>
  );
}
