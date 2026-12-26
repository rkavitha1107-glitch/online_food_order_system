import React from 'react';

const navItems = [
  { label: 'Home', icon: '🏠' },
  { label: 'Explore', icon: '🔍' },
  { label: 'Favourites', icon: '❤️' },
  { label: 'Message', icon: '💬' },
  { label: 'Settings', icon: '⚙️' },
];

function Sidebar() {
  const handleLogout = () => {
    localStorage.clear(); // Clear all localStorage (adjust if you use sessionStorage or specific keys)
    window.location.href = '/customer/login'; // Redirect to login page
  };

  return (
    <aside style={{
      width: '220px',
      background: '#fff',
      borderRadius: '24px',
      boxShadow: '0 4px 24px rgba(0,0,0,0.06)',
      padding: '2rem 1rem',
      display: 'flex',
      flexDirection: 'column',
      gap: '1.5rem',
      minHeight: '80vh',
      justifyContent: 'space-between', // Push logout to bottom
    }}>
      <div>
        {navItems.map(item => (
          <div key={item.label} style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
            padding: '0.75rem 1rem',
            borderRadius: '12px',
            cursor: 'pointer',
            transition: 'background 0.2s',
          }}
          tabIndex={0}
          >
            <span style={{ fontSize: '1.3rem' }}>{item.icon}</span>
            <span style={{ fontSize: '1.1rem' }}>{item.label}</span>
          </div>
        ))}
      </div>
      <button
        onClick={handleLogout}
        style={{
          marginTop: 'auto',
          padding: '0.75rem 1rem',
          borderRadius: '12px',
          border: 'none',
          background: '#a259ff',
          color: '#fff',
          fontWeight: 600,
          fontSize: '1.1rem',
          cursor: 'pointer',
          boxShadow: '0 2px 8px rgba(162,89,255,0.08)',
        }}
      >
        Logout
      </button>
    </aside>
  );
}

export default Sidebar; 