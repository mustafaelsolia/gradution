import React from 'react';
import { useCart } from '../context/CartContext.jsx';
import { formatCurrency } from '../utils/formatCurrency.js';
import ProductIllustration from './ProductIllustration.jsx';

export default function ProductCard({ product, openProduct }) {
  const { addToCart } = useCart();
  return (
    <article className="product-card">
      <ProductIllustration type={product.image} />
      <div className="product-content">
        <span className="category-pill">{product.category}</span>
        <h3>{product.name}</h3>
        <p>{product.vehicle}</p>
        <div className="product-meta">
          <span>⭐ {product.rating}</span>
          <span>{product.stock} in stock</span>
        </div>
        <div className="product-actions">
          <strong>{formatCurrency(product.price)}</strong>
          <button onClick={() => openProduct(product.id)}>Details</button>
          <button className="primary-btn small" onClick={() => addToCart(product)}>Add</button>
        </div>
      </div>
    </article>
  );
}
