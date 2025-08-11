import React from 'react';
import products from '../data/products';
import ProductCard from '../components/ProductCard';

const Shop = () => (
  <div className="shop-page">
    <h2 className="shop-page__title">Shop All Bags</h2>
    <div className="shop-page__grid">
      {products.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  </div>
);

export default Shop; 