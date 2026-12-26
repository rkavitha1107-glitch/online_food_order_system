import React, { useState } from 'react';

function Login({ onLogin }) {
  const [role, setRole] = useState('customer');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Mock authentication
    onLogin(role);
  };

  return (
    <div style={{ maxWidth: 350, margin: '4rem auto', padding: '2rem', background: '#fff', borderRadius: 16, boxShadow: '0 2px 16px rgba(0,0,0,0.07)' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '1.5rem' }}>Login</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '1rem' }}>
          <label style={{ fontWeight: 500 }}>Role:</label>
          <select value={role} onChange={e => setRole(e.target.value)} style={{ width: '100%', padding: '0.5rem', borderRadius: 8, marginTop: 4 }}>
            <option value="customer">Customer</option>
            <option value="admin">Admin</option>
          </select>
        </div>
        <div style={{ marginBottom: '1rem' }}>
          <label>Email:</label>
          <input type="email" value={email} onChange={e => setEmail(e.target.value)} required style={{ width: '100%', padding: '0.5rem', borderRadius: 8, marginTop: 4 }} />
        </div>
        <div style={{ marginBottom: '1.5rem' }}>
          <label>Password:</label>
          <input type="password" value={password} onChange={e => setPassword(e.target.value)} required style={{ width: '100%', padding: '0.5rem', borderRadius: 8, marginTop: 4 }} />
        </div>
        <button type="submit" style={{ width: '100%', padding: '0.7rem', background: '#a259ff', color: '#fff', border: 'none', borderRadius: 8, fontWeight: 600, fontSize: '1rem', cursor: 'pointer' }}>Login</button>
      </form>
    </div>
  );
}

export default Login; 