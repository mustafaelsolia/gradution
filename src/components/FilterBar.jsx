import React from 'react';
import { categories } from '../data/products.js';

export default function FilterBar({ category, setCategory, query, setQuery }) {
  return (
    <section className="filter-bar" aria-label="Product filters">
      <div>
        <label htmlFor="search">Search products</label>
        <input
          id="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search by name, brand, or vehicle"
        />
      </div>
      <div>
        <label htmlFor="category">Category</label>
        <select id="category" value={category} onChange={(event) => setCategory(event.target.value)}>
          {categories.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </div>
    </section>
  );
}
