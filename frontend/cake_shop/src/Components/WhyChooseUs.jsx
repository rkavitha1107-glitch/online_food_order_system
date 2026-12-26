import React, { useEffect } from 'react';
import { ParallaxProvider, Parallax } from 'react-scroll-parallax';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { FaBirthdayCake, FaLeaf, FaAward, FaHeart } from 'react-icons/fa';

const features = [
  {
    icon: <FaBirthdayCake className="why-choose-icon" size={40} color="#b48ecb" />,
    title: 'Freshly Cooked Meals',
    desc: 'Enjoy biryani, dosa, idly, meals, pizza, burgers and more—prepared fresh every day.',
  },
  {
    icon: <FaLeaf className="why-choose-icon" size={40} color="#b48ecb" />,
    title: 'Quality Ingredients',
    desc: 'We use only the finest, natural ingredients for every dish.',
  },
  {
    icon: <FaAward className="why-choose-icon" size={40} color="#b48ecb" />,
    title: 'Trusted Restaurants',
    desc: 'Partnered with kitchens and chefs known for great taste and hygiene.',
  },
  {
    icon: <FaHeart className="why-choose-icon" size={40} color="#b48ecb" />,
    title: 'Delivered With Care',
    desc: 'Every order is packed carefully and delivered hot and fresh.',
  },
];

const cardClass = 'why-choose-card';
const iconClass = 'why-choose-icon';

const WhyChooseUs = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <ParallaxProvider>
      {/* Enhanced style for zoom-in/out, shadow, and icon transition */}
      <style>{`
        .${cardClass} {
          background: #fff;
          border-radius: 20px;
          box-shadow: 0 4px 16px rgba(60,30,10,0.10), 0 1.5px 6px rgba(180,142,203,0.08);
          padding: 2.5rem 1.5rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          min-height: 200px;
          transition: transform 0.35s cubic-bezier(.34,1.56,.64,1), box-shadow 0.35s cubic-bezier(.34,1.56,.64,1);
          will-change: transform, box-shadow;
          transform: scale(1);
        }
        .${iconClass} {
          transition: transform 0.35s cubic-bezier(.34,1.56,.64,1), filter 0.35s cubic-bezier(.34,1.56,.64,1);
          will-change: transform, filter;
        }
        .${cardClass}:hover {
          transform: scale(1.10);
          box-shadow: 0 12px 36px rgba(60,30,10,0.18), 0 4px 16px rgba(180,142,203,0.12);
          z-index: 2;
        }
        .${cardClass}:hover .${iconClass} {
          transform: scale(1.18) rotate(-6deg);
          filter: drop-shadow(0 0 8px #b48ecb88);
        }
      `}</style>
      <section style={{
        padding: '4rem 0',
        background: 'linear-gradient(135deg, #fff7f0 0%, #fff 100%)',
        textAlign: 'center',
      }}>
        <h2 style={{
          fontSize: '2.5rem',
          fontWeight: 800,
          color: '#7b3f00',
          marginBottom: '2.5rem',
          fontFamily: 'Poppins, sans-serif',
        }}>Why Choose Us?</h2>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: '2.5rem',
          maxWidth: 900,
          margin: '0 auto',
        }}>
          {features.map((f, i) => (
            <Parallax key={i} y={[-10, 10]}>
              <div
                className={cardClass}
                data-aos="zoom-in-up"
              >
                {f.icon}
                <h3 style={{
                  fontFamily: 'Poppins, sans-serif',
                  fontWeight: 700,
                  fontSize: '1.4rem',
                  margin: '1.2rem 0 0.7rem',
                  color: '#222',
                }}>{f.title}</h3>
                <p style={{
                  color: '#666',
                  fontSize: '1rem',
                  margin: 0,
                }}>{f.desc}</p>
              </div>
            </Parallax>
          ))}
        </div>
      </section>
    </ParallaxProvider>
  );
};

export default WhyChooseUs; 