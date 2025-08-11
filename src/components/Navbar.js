import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      {/* This div container is what the CSS expects */}
      <div>
        <div className="navbar_logo">
          <Link to="/">Superb Bags</Link>
        </div>
        
        {/* Desktop Navigation */}
        <ul className="navbar_links">
          <li><Link to="/shop">Shop</Link></li>
          <li><Link to="/orders">Orders</Link></li>
          <li><Link to="/contact">Contact</Link></li>
          <li><Link to="/cart">Cart</Link></li>
          <li><Link to="/signin">Sign In</Link></li>
        </ul>

        {/* Mobile Menu Toggle */}
        <button 
          className="navbar_toggle" 
          onClick={toggleMobileMenu}
          aria-label="Toggle mobile menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`navbar_mobile-menu ${isMobileMenuOpen ? 'active' : ''}`}>
        <ul>
          <li><Link to="/shop" onClick={() => setIsMobileMenuOpen(false)}>Shop</Link></li>
          <li><Link to="/orders" onClick={() => setIsMobileMenuOpen(false)}>Orders</Link></li>
          <li><Link to="/contact" onClick={() => setIsMobileMenuOpen(false)}>Contact</Link></li>
          <li><Link to="/cart" onClick={() => setIsMobileMenuOpen(false)}>Cart</Link></li>
          <li><Link to="/signin" onClick={() => setIsMobileMenuOpen(false)}>Sign In</Link></li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;