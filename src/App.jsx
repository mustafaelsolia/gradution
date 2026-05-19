import React, { useMemo, useState } from 'react';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import Products from './pages/Products.jsx';
import ProductDetails from './pages/ProductDetails.jsx';
import Cart from './pages/Cart.jsx';
import Checkout from './pages/Checkout.jsx';
import Login from './pages/Login.jsx';
import AdminDashboard from './pages/AdminDashboard.jsx';
import { products } from './data/products.js';

export default function App() {
  const [route, setRoute] = useState('home');
  const [selectedProductId, setSelectedProductId] = useState(products[0].id);

  const selectedProduct = useMemo(
    () => products.find((product) => product.id === selectedProductId) ?? products[0],
    [selectedProductId]
  );

  function navigate(nextRoute) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setRoute(nextRoute);
  }

  function openProduct(productId) {
    setSelectedProductId(productId);
    navigate('details');
  }

  const pages = {
    home: <Home navigate={navigate} openProduct={openProduct} />,
    products: <Products openProduct={openProduct} />,
    details: <ProductDetails product={selectedProduct} navigate={navigate} />,
    cart: <Cart navigate={navigate} />,
    checkout: <Checkout navigate={navigate} />,
    login: <Login navigate={navigate} />,
    admin: <AdminDashboard />
  };

  return (
    <div className="app-shell">
      <Header route={route} navigate={navigate} />
      <main>{pages[route]}</main>
      <Footer />
    </div>
  );
}
