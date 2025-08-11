import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Shop from './pages/Shop';
import Product from './pages/Product';
import './App.css';
import Signup from './pages/SignUp';

function App() {
  return (
    <Router>
      <Navbar />
      <div className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/product/:id" element={<Product />} />
          <Route path="/signup" element={<Signup/>} />
          <Route path="/cart" element={<div>Cart Page</div>} />
          <Route path="/checkout" element={<div>Checkout Page</div>} />
          <Route path="/orders" element={<div>Orders Page</div>} />
          <Route path="/contact" element={<div>Contact Us Page</div>} />
          <Route path="/signin" element={<div>Sign In Page</div>} />
          <Route path="/signup" element={<div>Sign Up Page</div>} />
        </Routes>
      </div>
      <Footer />
    </Router>
  );
}

export default App;
