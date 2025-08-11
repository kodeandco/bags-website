import React from 'react';
import { Link } from 'react-router-dom';
import products from '../data/products';
import ProductCard from '../components/ProductCard';
import './Home.css';

const Home = () => (
  <div className="home-page">
    <section className="hero">
      <div className="hero__content">
        <h1 className="hero__title">Elevate Your Style</h1>
        <p className="hero__subtitle">Discover premium bags at unbeatable prices.</p>
        <Link to="/shop" className="hero__cta">Shop Now</Link>
      </div>
    </section>
    <section className="featured">
      <h2 className="featured__title">Featured Bags</h2>
      <div className="featured__grid">
        {products.slice(0, 3).map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  </div>
);

export default Home; 