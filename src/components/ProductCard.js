import React from 'react';
import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => (
  <div className="product-card">
    <img src={product.image} alt={product.name} className="product-card_img" />
    <div className="product-card_info">
      <h3 className="product-card_name">{product.name}</h3>
      <p className="product-card_price">₹{product.price}</p>
      <Link to={`/product/${product.id}`} className="product-card_btn">View Details</Link>
    </div>
  </div>
);

export default ProductCard; 