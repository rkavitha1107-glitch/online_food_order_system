import React from 'react';
import './Footer.css';
import { FaPhoneAlt, FaMapMarkerAlt } from 'react-icons/fa';
import 'aos/dist/aos.css';
import AOS from 'aos';
import { useEffect } from 'react';

const Footer = () => {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  return (
    <footer className="footer" data-aos="fade-up">
      <div className="footer-overlay">
        <div className="footer-content">
          <div className="footer-col">
            <h2 className="footer-title">Online Food Ordering</h2>
            <p>Serving fresh biryani, dosa, idly, meals, pizza, burgers and more since 2020.</p>
            <div className="footer-icons">
              <FaPhoneAlt />
              <FaMapMarkerAlt />
            </div>
          </div>
          <div className="footer-col">
            <h3>Hours</h3>
            <p>Monday - Friday: 8:00 AM - 8:00 PM</p>
            <p>Saturday: 9:00 AM - 9:00 PM</p>
            <p>Sunday: 9:00 AM - 6:00 PM</p>
          </div>
          <div className="footer-col">
            <h3>Contact</h3>
            <p>123 Food Street</p>
            <p>Flavor Town, 12345</p>
            <p>(555) 987-6543</p>
          </div>
        </div>
        <hr className="footer-divider" />
        <p className="footer-copyright">&copy; 2024 Online Food Ordering. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;