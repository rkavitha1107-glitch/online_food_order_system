import React, { useEffect } from 'react';
import { ParallaxProvider, Parallax } from 'react-scroll-parallax';
import AOS from 'aos';
import 'aos/dist/aos.css';
import chocolateDreamImg from '../assets/biryani.jpg';
import aiGeneratedCake from '../assets/dosa.jpg';
import prideCakeImg from '../assets/idly.jpg';
import blackForestImg from '../assets/meals.jpg';
import lavaCakeImg from '../assets/pizza.jpg';
import truffleCakeImg from '../assets/burger.jpg';
import cupCakeImg from '../assets/paneertikka.jpg';
import oreoCakeImg from '../assets/shawarma.jpg';

const cakes = [
  {
    name: 'Hyderabadi Biryani',
    desc: 'Aromatic basmati rice cooked with spices and tender meat/veg.',
    img: chocolateDreamImg,
  },
  {
    name: 'Masala Dosa',
    desc: 'Crispy dosa filled with spiced potato masala, served with chutney.',
    img: aiGeneratedCake,
  },
  {
    name: 'Idly Sambar',
    desc: 'Soft steamed idlies served with hot sambar and coconut chutney.',
    img: prideCakeImg,
  },
  {
    name: 'Veg Thali Meals',
    desc: 'A wholesome Indian meal platter with curry, dal, rice, roti and more.',
    img: blackForestImg,
  },
  {
    name: 'Margherita Pizza',
    desc: 'Classic pizza with fresh mozzarella, basil and tangy tomato sauce.',
    img: lavaCakeImg,
  },
  {
    name: 'Cheese Burger',
    desc: 'Juicy patty with melted cheese, lettuce and our special sauce.',
    img: truffleCakeImg,
  },
  {
    name: 'Paneer Tikka',
    desc: 'Tandoor-grilled paneer cubes marinated in spices and yogurt.',
    img: cupCakeImg,
  },
  {
    name: 'Chicken Shawarma',
    desc: 'Middle Eastern wrap with spiced chicken, veggies and garlic sauce.',
    img: oreoCakeImg,
  },
];

const Menu = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <ParallaxProvider>
      <div className="hero-container" style={{marginTop: '2.5rem', position: 'relative'}}>
        <div style={{flex: 1}}>
          <h2 style={{
            fontSize: '3rem',
            color: '#2d1a0b',
            marginBottom: '1.5rem',
            fontWeight: 800,
            textAlign: 'center',
            fontFamily: 'Poppins, Arial, sans-serif',
          }}>Our Menu</h2>
          <div style={{
            display: 'flex',
            gap: '1.5rem',
            justifyContent: 'center',
            marginBottom: '2.5rem',
          }}>
            {['All', 'Mains', 'Sides', 'Desserts', 'Beverages'].map((label, idx) => (
              <button
                key={label}
                style={{
                  padding: '0.7rem 2.2rem',
                  border: '2px solid #d3a86b', // soft gold border
                  borderRadius: '2rem',
                  background: '#fffbe7', // soft cream background
                  color: '#7b3f00', // brown text
                  fontWeight: 700,
                  fontSize: '1.2rem',
                  fontFamily: 'Poppins, Arial, sans-serif',
                  cursor: 'pointer',
                  outline: 'none',
                  boxShadow: '0 2px 8px rgba(211, 168, 107, 0.10)',
                  transition: 'background 0.18s, color 0.18s, box-shadow 0.18s',
                }}
                onMouseOver={e => {
                  e.currentTarget.style.background = '#ffe0ec'; // pastel pink
                  e.currentTarget.style.color = '#b97a2a'; // gold-brown
                  e.currentTarget.style.boxShadow = '0 4px 16px rgba(211, 168, 107, 0.18)';
                }}
                onMouseOut={e => {
                  e.currentTarget.style.background = '#fffbe7';
                  e.currentTarget.style.color = '#7b3f00';
                  e.currentTarget.style.boxShadow = '0 2px 8px rgba(211, 168, 107, 0.10)';
                }}
              >
                {label}
              </button>
            ))}
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', width: '100%' }}>
            <p style={{
              color: '#7b3f00',
              marginBottom: '2rem',
              textAlign: 'center',
              fontSize: '1.35rem',
              fontFamily: 'Poppins, serif',
              letterSpacing: '0.03em',
              fontWeight: 500,
              lineHeight: 1.6,
              textShadow: '0 2px 8px #ffe0ec55',
              background: 'linear-gradient(90deg, #fffbe7 0%, #ffe0ec 100%)',
              borderRadius: '1.2rem',
              padding: '0.8rem 1.5rem',
              display: 'inline-block',
              maxWidth: '700px',
            }}>
              Discover our delicious selection of foods and desserts, prepared fresh every day to make your meals and celebrations extra special!
            </p>
          </div>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: 0,
            placeItems: 'center',
            marginTop: '1rem',
            width: '100%',
            marginLeft: 'auto',
            marginRight: 'auto',
          }}>
            {cakes.map((cake, i) => (
              <Parallax key={cake.name} y={[-20, 20]}>
                <div
                  data-aos="zoom-in"
                  data-aos-delay={i * 120}
                  style={{
                    background: 'linear-gradient(135deg, #fffbe7 0%, #ffe0ec 100%)',
                    borderRadius: '1.2rem',
                    boxShadow: '0 4px 24px rgba(125, 85, 30, 0.10), 0 1.5px 6px rgba(255, 224, 236, 0.18)',
                    padding: '1.5rem',
                    width: '260px',
                    height: '320px',
                    textAlign: 'center',
                    marginBottom: '1.5rem',
                    transition: 'transform 0.28s cubic-bezier(.34,1.56,.64,1), box-shadow 0.28s cubic-bezier(.34,1.56,.64,1)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'flex-start',
                    marginLeft: 'auto',
                    marginRight: 'auto',
                  }}
                  onMouseOver={e => {
                    e.currentTarget.style.transform = 'scale(1.09)';
                    e.currentTarget.style.boxShadow = '0 12px 36px rgba(125, 85, 30, 0.16), 0 2.5px 12px rgba(255, 224, 236, 0.22)';
                  }}
                  onMouseOut={e => {
                    e.currentTarget.style.transform = 'scale(1)';
                    e.currentTarget.style.boxShadow = '0 4px 24px rgba(125, 85, 30, 0.10), 0 1.5px 6px rgba(255, 224, 236, 0.18)';
                  }}
                >
                  <img src={cake.img} alt={cake.name} style={{ width: '100%', borderRadius: '1rem', marginBottom: '1rem', height: '140px', objectFit: 'cover' }} />
                  <h3 style={{ color: '#e52e71', fontSize: '1.3rem', margin: '0.5rem 0' }}>{cake.name}</h3>
                  <p style={{ color: '#333', fontSize: '1rem' }}>{cake.desc}</p>
                  <button
                    style={{
                      marginTop: 'auto',
                      background: 'linear-gradient(90deg,#ffe0ec 0%, #d3a86b 100%)', // pastel pink to gold
                      color: '#7b3f00', // brown text
                      border: 'none',
                      borderRadius: '2rem',
                      padding: '0.7rem 1.6rem',
                      fontWeight: 700,
                      fontSize: '1.08rem',
                      fontFamily: 'Poppins, Arial, sans-serif',
                      cursor: 'pointer',
                      boxShadow: '0 2px 8px rgba(211, 168, 107, 0.10)',
                      transition: 'background 0.18s, box-shadow 0.18s, color 0.18s',
                    }}
                    onMouseOver={e => {
                      e.currentTarget.style.background = 'linear-gradient(90deg, #fffbe7 0%, #b97a2a 100%)'; // cream to deeper gold
                      e.currentTarget.style.color = '#fff';
                      e.currentTarget.style.boxShadow = '0 4px 16px rgba(211, 168, 107, 0.18)';
                    }}
                    onMouseOut={e => {
                      e.currentTarget.style.background = 'linear-gradient(90deg,#ffe0ec 0%, #d3a86b 100%)';
                      e.currentTarget.style.color = '#7b3f00';
                      e.currentTarget.style.boxShadow = '0 2px 8px rgba(211, 168, 107, 0.10)';
                    }}
                  >
                    Add to Cart
                  </button>
                </div>
              </Parallax>
            ))}
          </div>
        </div>
      </div>
    </ParallaxProvider>
  );
};

export default Menu; 