import React, { useState, useEffect } from 'react';
import './index.css';
import WhyChooseUs from '../WhyChooseUs';

const carouselImages = [
  
  'https://img.freepik.com/premium-vector/food-restaurant-menu-social-media-marketing-web-banner-template-design_673898-382.jpg?semt=ais_incoming&w=740&q=80',
  'https://img.freepik.com/premium-psd/super-delicious-food-menu-facebook-cover-templat_407398-694.jpg?semt=ais_incoming&w=740&q=80',
  'https://img.freepik.com/free-psd/modern-banner-breakfast-restaurant_23-2148351348.jpg',
  'https://graphicsfamily.com/wp-content/uploads/edd/2023/05/Website-Food-Banner-Design-1180x664.jpg',
  'https://img.freepik.com/free-vector/gradient-indian-restaurant-sale-banner_23-2149440854.jpg',
  'https://cdn.printnetwork.com/production/assets/themes/5966561450122033bd4456f8/imageLocker/5f206dc35d4bff1ada62fb4c/blog/blog-description/1647973541988_restaurant-banner.png',
];

const HeroSection = () => {
  const [current, setCurrent] = useState(0);
  const total = carouselImages.length;

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev === total - 1 ? 0 : prev + 1));
    }, 3000);
    return () => clearInterval(interval);
  }, [total]);

  const goLeft = () => setCurrent((prev) => (prev === 0 ? total - 1 : prev - 1));
  const goRight = () => setCurrent((prev) => (prev === total - 1 ? 0 : prev + 1));

  return (
    <div style={{
      width: '100%',
      minHeight: '70vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: `url('${carouselImages[current]}') center/cover no-repeat`,
      position: 'relative',
      padding: '3rem 0',
      transition: 'background-image 0.5s ease',
    }}>
      {/* Carousel Controls */}
      <button onClick={goLeft} style={{
        position: 'absolute',
        left: 30,
        top: '50%',
        transform: 'translateY(-50%)',
        background: 'rgba(255,255,255,0.7)',
        border: 'none',
        borderRadius: '50%',
        width: 40,
        height: 40,
        fontSize: 24,
        cursor: 'pointer',
        zIndex: 2,
      }}>&lt;</button>
      <button onClick={goRight} style={{
        position: 'absolute',
        right: 30,
        top: '50%',
        transform: 'translateY(-50%)',
        background: 'rgba(255,255,255,0.7)',
        border: 'none',
        borderRadius: '50%',
        width: 40,
        height: 40,
        fontSize: 24,
        cursor: 'pointer',
        zIndex: 2,
      }}>&gt;</button>
      {/* Dots */}
      <div style={{
        position: 'absolute',
        bottom: 30,
        left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex',
        gap: 10,
        zIndex: 2,
      }}>
        {carouselImages.map((_, idx) => (
          <span key={idx} style={{
            display: 'inline-block',
            width: 12,
            height: 12,
            borderRadius: '50%',
            background: idx === current ? '#b48ecb' : '#fff',
            border: '2px solid #b48ecb',
            cursor: 'pointer',
          }} onClick={() => setCurrent(idx)} />
        ))}
      </div>
      {/* Google Fonts link for Poppins */}
      <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@500;700;800&display=swap" rel="stylesheet" />
    </div>
  );
};

const Index = () => (
  <>
    <HeroSection />
    <WhyChooseUs />
  </>
);

export default Index;