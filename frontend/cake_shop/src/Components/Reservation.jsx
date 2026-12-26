import React, { useEffect } from 'react';
import { ParallaxProvider, Parallax } from 'react-scroll-parallax';
import AOS from 'aos';
import 'aos/dist/aos.css';

const Reservation = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <ParallaxProvider>
      <div className="hero-container" style={{marginTop: '2.5rem', position: 'relative'}}>
        <Parallax y={[-18, 18]}>
          <img src="https://img.icons8.com/emoji/96/000000/birthday-cake.png" alt="cake" className="bg-decor" style={{top: '20px', left: '-40px'}} />
        </Parallax>
        <div style={{flex: 1}}>
          <h2 style={{fontSize: '2rem', color: '#222', marginBottom: '1rem'}} data-aos="fade-right">Reserve a Table</h2>
          <p style={{color: '#444', marginBottom: '1.5rem'}} data-aos="fade-up" data-aos-delay="150">Book your spot for a special occasion or a sweet treat with friends!</p>
          <form style={{display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: 350, margin: '0 auto'}} data-aos="zoom-in-up" data-aos-delay="300">
            <input type="text" placeholder="Your Name" style={{padding: '0.7rem', borderRadius: '0.5rem', border: '1px solid #eee', fontSize: '1.08rem', transition: 'box-shadow 0.18s', boxShadow: '0 2px 8px #e52e7112'}} />
            <input type="date" style={{padding: '0.7rem', borderRadius: '0.5rem', border: '1px solid #eee', fontSize: '1.08rem', transition: 'box-shadow 0.18s', boxShadow: '0 2px 8px #e52e7112'}} />
            <input type="time" style={{padding: '0.7rem', borderRadius: '0.5rem', border: '1px solid #eee', fontSize: '1.08rem', transition: 'box-shadow 0.18s', boxShadow: '0 2px 8px #e52e7112'}} />
            <button type="submit" style={{background: 'linear-gradient(90deg, #e52e71 0%, #ff8a00 100%)', color: '#fff', border: 'none', borderRadius: '0.7rem', padding: '0.8rem', fontWeight: 600, cursor: 'pointer', fontSize: '1.1rem', boxShadow: '0 2px 8px #e52e7133', transition: 'background 0.18s, box-shadow 0.18s'}} onMouseOver={e => {e.currentTarget.style.background = 'linear-gradient(90deg, #ff8a00 0%, #e52e71 100%)';e.currentTarget.style.boxShadow = '0 6px 18px #e52e7199';}} onMouseOut={e => {e.currentTarget.style.background = 'linear-gradient(90deg, #e52e71 0%, #ff8a00 100%)';e.currentTarget.style.boxShadow = '0 2px 8px #e52e7133';}}>Reserve Now</button>
          </form>
        </div>
      </div>
    </ParallaxProvider>
  );
};

export default Reservation; 