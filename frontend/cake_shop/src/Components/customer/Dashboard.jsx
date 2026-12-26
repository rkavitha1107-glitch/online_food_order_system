import React, { useEffect, useState, useRef } from 'react';
import CustomerNavbar from './CustomerNavbar';
import { CustomerProvider } from './CustomerContext';
import CategoryCard from './CategoryCard';
import ProductCard from './ProductCard';
import { useNavigate } from 'react-router-dom';
import './Dashboard.css';

const categories = [
  
];


function Dashboard() {
  // Retrieve customer data from sessionStorage
  const customerData = JSON.parse(sessionStorage.getItem('customerData'));
  const email = customerData?.email || 'Unknown';

  // State for cakes
  const [cakes, setCakes] = useState([]);
  const navigate = useNavigate();
  const bgRef = useRef(null);

  // Fetch cakes from backend API
  useEffect(() => {
    fetch('http://localhost:6900/api/cakes')
      .then(res => res.json())
      .then(data => setCakes(data))
      .catch(err => {
        setCakes([]); // Show nothing if API fails
      });
  }, []);

  // Parallax effect
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!bgRef.current) return;
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX / innerWidth - 0.5) * 20; // max 10deg
      const y = (e.clientY / innerHeight - 0.5) * 20;
      bgRef.current.style.backgroundPosition = `${50 + x}% ${50 + y}%`;
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Card tilt handlers
  const handleCardMouseMove = (e, idx) => {
    const card = document.getElementById(`dashboard-card-${idx}`);
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * 8; // max 8deg
    const rotateY = ((x - centerX) / centerX) * -8;
    card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.04)`;
  };
  const handleCardMouseLeave = (idx) => {
    const card = document.getElementById(`dashboard-card-${idx}`);
    if (!card) return;
    card.style.transform = '';
  };

  return (
    <CustomerProvider>
      <div className="dashboard-bg" ref={bgRef}>
        <div className="dashboard-overlay"></div>
        <CustomerNavbar />
        {/* Show the logged-in user's email */}
       
        <main className="dashboard-main">
          {/* Back button removed as per user request */}
          <div className="dashboard-header fade-in">
            <h2 className="dashboard-title pop-in">Popular orders</h2>
            <a href="#" className="see-all-btn slide-in">See all &rarr;</a>
          </div>
          <div className="dashboard-cards">
            {cakes.map((prod, idx) => (
              <div
                key={prod.id}
                id={`dashboard-card-${idx}`}
                className="dashboard-card card-fade-in"
                onClick={() => navigate(`/cakes/${prod.id}`)}
                onMouseMove={e => handleCardMouseMove(e, idx)}
                onMouseLeave={() => handleCardMouseLeave(idx)}
              >
                <ProductCard
                  image={prod.imageUrl}
                  name={prod.name}
                  price={prod.price}
                  status="Free Delivery"
                  delivery="30 mins Delivery time"
                />
              </div>
            ))}
          </div>
        </main>
      </div>
    </CustomerProvider>
  );
}

export default Dashboard; 