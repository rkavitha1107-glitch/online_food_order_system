import React from 'react';

function CustomerNavbar() {
  // Get email from sessionStorage
  const customerData = JSON.parse(sessionStorage.getItem('customerData'));
  const email = customerData?.email || '';

  const handleLogout = () => {
    sessionStorage.clear();
    window.location.href = '/customer/login';
  };

  return (
    <nav style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '1rem 2.5rem',
      background: '#fff',
      boxShadow: '0 2px 12px rgba(162,89,255,0.10)',
      borderRadius: '0 0 18px 18px',
      marginBottom: '2rem',
      position: 'sticky',
      top: 0,
      zIndex: 100,
    }}>
      <div style={{ fontWeight: 700, fontSize: '1.7rem', color: '#a259ff', letterSpacing: 1 }}>
        <span style={{ marginRight: 8, verticalAlign: 'middle' }}>
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="12" r="10" fill="#f3e8ff"/><path d="M12 13c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v1h16v-1c0-2.66-5.33-4-8-4z" fill="#a259ff"/></svg>
        </span>
        Online Food Ordering
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '2.5rem' }}>
        <a href="#" style={{ textDecoration: 'none', color: '#333', fontWeight: 500, fontSize: '1.08rem', transition: 'color 0.2s' }}>Home</a>
        <a href="#" style={{ textDecoration: 'none', color: '#333', fontWeight: 500, fontSize: '1.08rem', transition: 'color 0.2s' }}>Orders</a>
        <a href="#" style={{ textDecoration: 'none', color: '#333', fontWeight: 500, fontSize: '1.08rem', transition: 'color 0.2s' }}>Profile</a>
        <a href="/customer/cart" style={{ textDecoration: 'none', color: '#a259ff', fontWeight: 600, fontSize: '1.08rem', transition: 'color 0.2s', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
          <span style={{ fontSize: 20 }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zm10 0c-1.1 0-1.99.9-1.99 2S15.9 22 17 22s2-.9 2-2-.9-2-2-2zM7.16 14.26l.03-.12L7.9 12h8.45c.75 0 1.41-.41 1.75-1.03l3.24-5.88A1 1 0 0021 4H5.21l-.94-2H1v2h2l3.6 7.59-1.35 2.44C4.52 15.37 5.48 17 7 17h12v-2H7.42c-.14 0-.25-.11-.26-.25z" fill="#a259ff"/></svg>
          </span>
          Cart
        </a>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1.2rem' }}>
        {email && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: '#f3e8ff', borderRadius: 20, padding: '0.3rem 1.1rem', border: '1px solid #e0d7f7' }}>
            <span style={{ fontSize: 20, color: '#a259ff', marginRight: 6 }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="8" r="4" fill="#a259ff"/><path d="M4 20c0-2.21 3.58-4 8-4s8 1.79 8 4" fill="#a259ff"/></svg>
            </span>
            <span style={{ color: '#a259ff', fontWeight: 600, fontSize: '1.05rem', letterSpacing: 0.2 }}>{email}</span>
          </div>
        )}
        <button
          onClick={handleLogout}
          style={{
            padding: '0.5rem 1.3rem',
            borderRadius: '8px',
            border: 'none',
            background: '#a259ff',
            color: '#fff',
            fontWeight: 600,
            fontSize: '1rem',
            cursor: 'pointer',
            boxShadow: '0 2px 8px #a259ff22',
            transition: 'background 0.2s, box-shadow 0.2s',
          }}
          onMouseOver={e => e.currentTarget.style.background = '#8a3cdb'}
          onMouseOut={e => e.currentTarget.style.background = '#a259ff'}
        >
          Logout
        </button>
      </div>
    </nav>
  );
}

export default CustomerNavbar; 