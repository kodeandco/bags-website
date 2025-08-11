import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css'; // Assuming you have a CSS file for styling the footer

const Footer = () => (
  <footer className="footer">
    <div className="footer__content">
      <p>&copy; {new Date().getFullYear()} Bags Store. All rights reserved.</p>
      <ul className="footer__links">
        <li><Link to="/contact">Contact</Link></li>
        <li><Link to="/orders">Orders</Link></li>
        <li><Link to="/shop">Shop</Link></li>
      </ul>
    </div>
  </footer>
);

export default Footer; 