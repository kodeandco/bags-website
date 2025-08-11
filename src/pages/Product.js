import React from 'react';
import { useParams, Link } from 'react-router-dom';
import products from '../data/products';
import './Product.css'; // Assuming you have a CSS file for styling the product page

const Product = () => {
  const { id } = useParams();
  const product = products.find(p => p.id === Number(id));
  if (!product) return <div>Product not found.</div>;
  return (
    <div className="product-detail">
      <img src={product.image} alt={product.name} className="product-detail__img" />
      <div className="product-detail__info">
        <h2 className="product-detail__name">{product.name}</h2>
        <p className="product-detail__price">₹{product.price}</p>
        <p className="product-detail__desc">{product.description}</p>
        <button className="product-detail__btn">Add to Cart</button>
        <Link to="/shop" className="product-detail__back">Back to Shop</Link>
      </div>
    </div>
  );
};

export default Product; 