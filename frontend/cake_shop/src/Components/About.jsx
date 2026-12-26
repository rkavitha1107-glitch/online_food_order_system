import React, { useEffect } from 'react';
import { ParallaxProvider, Parallax } from 'react-scroll-parallax';
import AOS from 'aos';
import 'aos/dist/aos.css';

const About = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <ParallaxProvider>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem 0', minHeight: '100vh' }}>
        <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '3rem', flexWrap: 'wrap' }}>
          <div style={{ flex: 1, minWidth: '320px' }}>
            <h1 style={{ fontSize: '4rem', fontWeight: 'bold', color: '#8B4513', marginBottom: '2rem' }} data-aos="fade-right">
              Our Story
            </h1>
            <p style={{ fontSize: '1.25rem', color: '#333', marginBottom: '1.5rem', maxWidth: '900px' }} data-aos="fade-up">
              Founded in 2020, our Online Food Ordering System has been serving delicious meals to our community. We believe in creating not just great food, but memorable dining experiences at home—whether it's biryani, dosa, idly, meals, pizza, or burgers.
            </p>
            <p style={{ fontSize: '1.25rem', color: '#333', marginBottom: '2rem', maxWidth: '900px' }} data-aos="fade-up" data-aos-delay="200">
              Our chefs and partner restaurants are dedicated to preparing fresh, high-quality dishes using the best ingredients and trusted recipes.
            </p>
            <div style={{ display: 'flex', gap: '1rem', marginBottom: '2.5rem' }} data-aos="fade-up" data-aos-delay="400">
              <button style={{ background: '#8B4513', color: '#fff', border: 'none', padding: '0.75rem 2rem', borderRadius: '10px', fontWeight: 'bold', fontSize: '1rem', boxShadow: '0 4px 12px rgba(0,0,0,0.08)', cursor: 'pointer', transition: 'background 0.2s' }}>
                Learn More
              </button>
              <button style={{ background: '#fff', color: '#8B4513', border: '2px solid #8B4513', padding: '0.75rem 2rem', borderRadius: '10px', fontWeight: 'bold', fontSize: '1rem', boxShadow: '0 4px 12px rgba(0,0,0,0.08)', cursor: 'pointer', transition: 'background 0.2s' }}>
                Contact Us
              </button>
            </div>
          </div>
          <div style={{ flex: 1, minWidth: '320px', display: 'flex', justifyContent: 'center' }} data-aos="zoom-in">
            <Parallax y={[-20, 20]}>
              <img
                src="https://i.pinimg.com/1200x/20/0a/cc/200acc4223beec2dc4c6bd364bd88531.jpg"
                alt="Restaurant & Kitchen"
                style={{ width: '500px', height: '500px', objectFit: 'cover', borderRadius: '24px', boxShadow: '0 8px 32px rgba(0,0,0,0.12)' }}
              />
            </Parallax>
          </div>
        </div>
      </div>
    </ParallaxProvider>
  );
};

export default About;