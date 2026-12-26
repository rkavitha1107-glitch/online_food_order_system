import React from 'react';
import PageTransition from './PageTransition';

const testimonials = [
  {
    name: 'Emily Davis',
    review: 'Love the variety of food options and the quick delivery!',
    rating: 5,
  },
  {
    name: 'David Wilson',
    review: 'Amazing biryani and great service. My go-to for weeknight dinners!',
    rating: 5,
  },
  {
    name: 'Lisa Brown',
    review: 'Delicious dosa and idly. Super fresh and arrives hot. Highly recommended!',
    rating: 5,
  },
  {
    name: 'Priya S.',
    review: 'The meals and pizza are absolutely delicious!',
    rating: 5,
  },
  {
    name: 'Rahul M.',
    review: 'Best food ordering experience in town, hands down.',
    rating: 5,
  },
];

const starIcon = (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="#FFC107" xmlns="http://www.w3.org/2000/svg" style={{marginRight: 2}}>
    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
  </svg>
);

const cardStyle = {
  background: '#fff',
  borderRadius: '18px',
  boxShadow: '0 4px 24px rgba(0,0,0,0.08)',
  padding: '2rem',
  margin: '1rem',
  minWidth: 320,
  maxWidth: 400,
  flex: '0 0 350px',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
};

const headingStyle = {
  color: '#7a3a06',
  fontWeight: 700,
  fontSize: '3rem',
  textAlign: 'center',
  marginBottom: '1.5rem',
};

const marqueeOuterStyle = {
  width: '100%',
  overflow: 'hidden',
  position: 'relative',
  padding: '2rem 0',
};

const marqueeInnerStyle = {
  display: 'flex',
  width: 'fit-content',
  animation: 'marquee-scroll 25s linear infinite',
};

const Testimonials = () => (
  <PageTransition>
    <section className="page-section" style={{background: '#faf9f7', padding: '3rem 0'}}>
      <h1 style={headingStyle}>What Our Customers Say</h1>
      <style>{`
        @keyframes marquee-scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .marquee-outer:hover .marquee-inner,
        .marquee-inner:has(.testimonial-card:hover) {
          animation-play-state: paused;
        }
        .testimonial-card {
          transition: transform 0.3s cubic-bezier(.4,2,.6,1);
        }
        .testimonial-card:hover {
          transform: scale(1.06);
          z-index: 2;
        }
      `}</style>
      <div className="marquee-outer" style={marqueeOuterStyle}>
        <div
          className="marquee-inner"
          style={marqueeInnerStyle}
        >
          {/* Duplicate testimonials for seamless looping */}
          {[...testimonials, ...testimonials].map((t, i) => (
            <div key={i} className="testimonial-card" style={cardStyle}>
              <div style={{marginBottom: '1rem'}}>
                {[...Array(t.rating)].map((_, idx) => (
                  <span key={idx}>{starIcon}</span>
                ))}
              </div>
              <div style={{fontStyle: 'italic', color: '#333', marginBottom: '1.5rem', fontSize: '1.1rem'}}>
                "{t.review}"
              </div>
              <div style={{fontWeight: 700, color: '#a05a13'}}>
                - {t.name}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  </PageTransition>
);

export default Testimonials; 