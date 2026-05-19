import React from 'react';
import { products } from '../data/products.js';
import { formatCurrency } from '../utils/formatCurrency.js';

export default function AdminDashboard() {
  const inventoryValue = products.reduce((sum, product) => sum + product.price * product.stock, 0);
  const lowStock = products.filter((product) => product.stock < 10);

  return (
    <section className="page-section admin-page">
      <div className="section-heading compact">
        <span className="eyebrow">Admin dashboard</span>
        <h1>Marketplace management overview</h1>
        <p>Monitor inventory, order activity, catalogue quality, and platform performance.</p>
      </div>
      <div className="admin-stats">
        <div><span>Total Products</span><strong>{products.length}</strong></div>
        <div><span>Inventory Value</span><strong>{formatCurrency(inventoryValue)}</strong></div>
        <div><span>Low Stock Items</span><strong>{lowStock.length}</strong></div>
        <div><span>Open Orders</span><strong>14</strong></div>
      </div>
      <div className="admin-grid">
        <section className="admin-card">
          <h2>Product Management</h2>
          <table>
            <thead><tr><th>SKU</th><th>Product</th><th>Stock</th><th>Status</th></tr></thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id}>
                  <td>{product.id}</td>
                  <td>{product.name}</td>
                  <td>{product.stock}</td>
                  <td><span className={product.stock < 10 ? 'status warning' : 'status'}>{product.stock < 10 ? 'Low' : 'Available'}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
        <section className="admin-card">
          <h2>Recent Order Flow</h2>
          <div className="timeline">
            <p><strong>09:15</strong> Brake pad order confirmed</p>
            <p><strong>10:40</strong> Battery stock updated</p>
            <p><strong>12:05</strong> Checkout payment simulation completed</p>
            <p><strong>14:20</strong> New customer account registered</p>
          </div>
        </section>
      </div>
    </section>
  );
}
