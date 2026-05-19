import React, { useMemo, useState } from 'react';
import FilterBar from '../components/FilterBar.jsx';
import ProductCard from '../components/ProductCard.jsx';
import { products } from '../data/products.js';

export default function Products({ openProduct }) {
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');

  const filteredProducts = useMemo(() => {
    const searchValue = query.trim().toLowerCase();
    return products.filter((product) => {
      const matchesCategory = category === 'All' || product.category === category;
      const matchesSearch =
        !searchValue ||
        product.name.toLowerCase().includes(searchValue) ||
        product.brand.toLowerCase().includes(searchValue) ||
        product.vehicle.toLowerCase().includes(searchValue);
      return matchesCategory && matchesSearch;
    });
  }, [category, query]);

  return (
    <section className="page-section">
      <div className="section-heading compact">
        <span className="eyebrow">Product catalogue</span>
        <h1>Search compatible automotive parts</h1>
        <p>Filter by category and search by vehicle, brand, or spare part name.</p>
      </div>
      <FilterBar category={category} setCategory={setCategory} query={query} setQuery={setQuery} />
      <div className="result-summary">Showing {filteredProducts.length} product(s)</div>
      <div className="product-grid">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} openProduct={openProduct} />
        ))}
      </div>
    </section>
  );
}
