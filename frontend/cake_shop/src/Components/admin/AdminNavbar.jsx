import React from 'react';

function AdminNavbar({ onLogout }) {
  return (
    <nav style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      background: '#fff',
      padding: '1rem 2rem',
      boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
      borderRadius: '0 0 18px 18px',
      marginBottom: '2rem',
    }}>
      <div style={{ fontWeight: 'bold', fontSize: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <span role="img" aria-label="admin">🛠️</span> Admin Panel
      </div>
      <button
        onClick={onLogout}
        style={{
          padding: '0.5rem 1.2rem',
          borderRadius: '8px',
          border: 'none',
          background: '#a2591f',
          color: '#fff',
          fontWeight: 600,
          fontSize: '1rem',
          cursor: 'pointer',
          boxShadow: '0 2px 8px rgba(162,89,31,0.10)',
          transition: 'background 0.2s',
        }}
      >
        Logout
      </button>
    </nav>
  );
}

export default AdminNavbar; 