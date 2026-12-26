import React from 'react';

function CategoryCard({ icon, label, count }) {
  return (
    <div style={{
      background: '#f7f7fa',
      borderRadius: '18px',
      padding: '1.2rem 1.5rem',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
      cursor: 'pointer',
      transition: 'transform 0.2s, box-shadow 0.2s',
      margin: '0.5rem',
    }}
    tabIndex={0}
    onMouseOver={e => e.currentTarget.style.transform = 'translateY(-4px) scale(1.04)'}
    onMouseOut={e => e.currentTarget.style.transform = 'none'}
    >
      <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>{icon}</div>
      <div style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>{label}</div>
      <div style={{ color: '#888', fontSize: '0.95rem', marginTop: '0.2rem' }}>{count} options</div>
    </div>
  );
}

export default CategoryCard; 