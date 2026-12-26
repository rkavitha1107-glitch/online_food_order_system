import React from 'react';
import { Link as ScrollLink } from 'react-scroll';
import './Navbar.css';
import { FaUserShield, FaSignInAlt, FaUserPlus, FaInfoCircle, FaQuestionCircle, FaShoppingCart, FaBirthdayCake, FaUtensils, FaCommentDots, FaHome } from 'react-icons/fa';

function Navbar({ isLoggedIn, onAdminLoginClick, onCustomerLoginClick, onRegisterClick, onLogoutClick, scrolled }) {
  return (
    <nav className={`modern-navbar${scrolled ? ' scrolled' : ''}`}>
      <div className="navbar-logo">
        <FaUtensils style={{ marginRight: 8, fontSize: 24 }} />
        <span className="brand">Online Food Ordering</span>
      </div>
      
      <div className="navbar-links">
        <ScrollLink to="home" smooth={true} duration={500} spy={true} offset={-80} activeClass="active" className="nav-btn"><FaHome /> Home</ScrollLink>
        <ScrollLink to="about" smooth={true} duration={500} spy={true} offset={-80} activeClass="active" className="nav-btn"><FaInfoCircle /> About Us</ScrollLink>
        <ScrollLink to="menu" smooth={true} duration={500} spy={true} offset={-80} activeClass="active" className="nav-btn"><FaUtensils /> Menu</ScrollLink>
        <ScrollLink to="testimonials" smooth={true} duration={500} spy={true} offset={-80} activeClass="active" className="nav-btn"><FaCommentDots /> Testimonials</ScrollLink>
        <ScrollLink to="contact" smooth={true} duration={500} spy={true} offset={-80} activeClass="active" className="nav-btn"><FaQuestionCircle /> Contact Us</ScrollLink>
      </div>
      
      <div className="navbar-auth">
        <button className="nav-btn auth-btn" onClick={onAdminLoginClick}><FaUserShield /> Admin Login</button>
        <button className="nav-btn auth-btn" onClick={onCustomerLoginClick}><FaSignInAlt /> Customer Login</button>
        <button className="nav-btn auth-btn" onClick={onRegisterClick}><FaUserPlus /> Register</button>
      </div>
      
      <div className="navbar-cart">
        <FaShoppingCart />
      </div>
    </nav>
  );
}

export default Navbar; 