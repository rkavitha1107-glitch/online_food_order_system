import React from 'react';
import PageTransition from './PageTransition';

const Contact = () => (
  <PageTransition>
    <div style={{ minHeight: '100vh', background: 'linear-gradient(120deg, #f7f7fa 60%, #f3e8ff 100%)', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
      <div style={{ display: 'flex', flexDirection: 'row', gap: '2.5rem', alignItems: 'center', justifyContent: 'center', flexWrap: 'wrap' }}>
        {/* Left Side: Image OUTSIDE the card */}
        <div style={{ flex: '1 1 280px', display: 'flex', justifyContent: 'center', alignItems: 'center', minWidth: 220 }}>
          <img 
            src="https://i.pinimg.com/736x/2b/f2/cc/2bf2cc224b03915e5bcfdae415012a75.jpg" 
            alt="Food Ordering" 
            style={{ width: '100%', maxWidth: 320, borderRadius: 16, boxShadow: '0 2px 16px rgba(124,58,237,0.10)' }}
          />
        </div>
        {/* Right Side: Contact Info INSIDE the card */}
        <main style={{ flex: '2 1 340px', minWidth: 260, width: '100%', maxWidth: 900, background: '#fff', borderRadius: 18, boxShadow: '0 4px 24px rgba(0,0,0,0.07)', padding: '2.5rem 2rem' }}>
          <h1 style={{ fontWeight: 700, fontSize: '2.5rem', marginBottom: '1.5rem', color: '#7c3aed' }}>Contact Us</h1>
          <p style={{ fontSize: '1.1rem', marginBottom: '2.5rem', color: '#444' }}>
            We'd love to hear from you! Whether you have a question about our food menu, want to place an order for biryani, dosa, idly, meals, pizza, burgers, or just want to say hello, we're here to help.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', background: '#f7f7fa', borderRadius: 12, padding: '1.1rem 1.5rem', fontSize: '1.1rem' }}>
              <span style={{ fontSize: '1.7rem', marginRight: 18 }}>📍</span>
              <span style={{ fontWeight: 600, marginRight: 10 }}>Address:</span>
              <span>123 Coffee Street, City, State 12345</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', background: '#f7f7fa', borderRadius: 12, padding: '1.1rem 1.5rem', fontSize: '1.1rem' }}>
              <span style={{ fontSize: '1.7rem', marginRight: 18 }}>📞</span>
              <span style={{ fontWeight: 600, marginRight: 10 }}>Phone:</span>
              <span>(555) 123-4567</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', background: '#f7f7fa', borderRadius: 12, padding: '1.1rem 1.5rem', fontSize: '1.1rem' }}>
              <span style={{ fontSize: '1.7rem', marginRight: 18 }}>⏰</span>
              <span style={{ fontWeight: 600, marginRight: 10 }}>Hours:</span>
              <span>Mon-Fri: 7AM–8PM, Sat–Sun: 8AM–9PM</span>
            </div>
          </div>
        </main>
      </div>
    </div>
  </PageTransition>
);

export default Contact;