import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function CustomerLogin({ onLogin, onClose }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const response = await fetch('http://localhost:6900/api/customers/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        setError(errorData.message || 'Login failed');
        setIsLoading(false);
        return;
      }

      const responseData = await response.json();
      console.log('Login successful:', responseData);
      
      // Store user data in session storage
      sessionStorage.setItem('customerData', JSON.stringify(responseData));
      
      onLogin && onLogin('customer');
      navigate('/dashboard');
    } catch (err) {
      console.error('Login error:', err);
      setError('Network error. Could not connect to the server. Please try again later.');
      setIsLoading(false);
    }
  };

  const handleBack = () => {
    navigate('/');
  };

  return (
    <div style={{
      minHeight: '100vh',
      width: '100vw',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(120deg, rgba(247,247,250,0.7) 60%, rgba(243,232,255,0.7) 100%), url("https://www.iointeriors.in/assets/img/top-5-creative-ideas-for-small-coffee-shop-interior-design.webp")',
      backgroundAttachment: 'fixed',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
    }}>
      <div style={{
        width: '100%',
        maxWidth: 420,
        background: '#fff',
        borderRadius: 20,
        boxShadow: '0 4px 32px rgba(0,0,0,0.10)',
        padding: '2.5rem 2rem 2rem 2rem',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        boxSizing: 'border-box',
      }}>
        {/* Back arrow */}
        <span
          onClick={() => (typeof onClose === 'function' ? onClose() : navigate(-1))}
          style={{ position: 'absolute', left: 24, top: 24, fontSize: 22, cursor: 'pointer', color: '#a2591f' }}
        >&larr;</span>
        {/* User icon */}
        <div style={{ fontSize: 48, color: '#a2591f', marginBottom: 8 }}>
          <svg height="48" width="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="8" r="4" fill="#a2591f"/><path d="M4 20c0-2.21 3.58-4 8-4s8 1.79 8 4" fill="#a2591f"/></svg>
        </div>
        <h2 style={{ textAlign: 'center', margin: 0, color: '#8a3c0b', fontWeight: 700, fontSize: '2.2rem', marginBottom: 4 }}>Customer Login</h2>
        <div style={{ color: '#888', textAlign: 'center', margin: '0.5rem 0 2rem', fontSize: 16 }}>
          Welcome back! Please sign in to your account
        </div>
        {error && (
          <div style={{ 
            color: '#d32f2f', 
            backgroundColor: '#ffebee', 
            padding: '0.75rem', 
            borderRadius: '8px', 
            marginBottom: '1rem', 
            fontSize: '14px',
            textAlign: 'center'
          }}>
            {error}
          </div>
        )}
        <form onSubmit={handleSubmit} style={{ width: '100%' }} autoComplete="off">
          <div style={{ marginBottom: '1.2rem', width: '100%' }}>
            <label style={{ fontWeight: 500, fontSize: 15, display: 'block', marginBottom: 4 }}>Email Address *</label>
            <div style={{ position: 'relative', width: '100%' }}>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
                placeholder="Email Address *"
                style={{
                  width: '100%',
                  padding: '0.7rem 2.5rem 0.7rem 1rem',
                  borderRadius: 8,
                  border: '1px solid #ddd',
                  fontSize: 16,
                  boxSizing: 'border-box',
                  outline: 'none',
                  transition: 'border 0.2s',
                }}
              />
              <span style={{
                position: 'absolute',
                right: 12,
                top: '50%',
                transform: 'translateY(-50%)',
                color: '#a2591f',
                fontSize: 20,
                display: 'flex',
                alignItems: 'center',
                height: '100%',
              }}>
                <svg width="20" height="20" fill="none" viewBox="0 0 24 24"><path d="M2 6.5A2.5 2.5 0 014.5 4h15A2.5 2.5 0 0122 6.5v11A2.5 2.5 0 0119.5 20h-15A2.5 2.5 0 012 17.5v-11z" stroke="#a2591f" strokeWidth="1.5"/><path d="M22 6.5l-10 7-10-7" stroke="#a2591f" strokeWidth="1.5"/></svg>
              </span>
            </div>
          </div>
          <div style={{ marginBottom: '1.5rem', width: '100%' }}>
            <label style={{ fontWeight: 500, fontSize: 15, display: 'block', marginBottom: 4 }}>Password *</label>
            <div style={{ position: 'relative', width: '100%' }}>
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
                placeholder="Password *"
                style={{
                  width: '100%',
                  padding: '0.7rem 2.5rem 0.7rem 1rem',
                  borderRadius: 8,
                  border: '1px solid #ddd',
                  fontSize: 16,
                  boxSizing: 'border-box',
                  outline: 'none',
                  transition: 'border 0.2s',
                }}
              />
              <span
                onClick={() => setShowPassword(s => !s)}
                style={{
                  position: 'absolute',
                  right: 12,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: '#a2591f',
                  fontSize: 20,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  height: '100%',
                }}
              >
                {showPassword ? (
                  <svg width="20" height="20" fill="none" viewBox="0 0 24 24"><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z" stroke="#a2591f" strokeWidth="1.5"/><circle cx="12" cy="12" r="3" stroke="#a2591f" strokeWidth="1.5"/></svg>
                ) : (
                  <svg width="20" height="20" fill="none" viewBox="0 0 24 24"><path d="M17.94 17.94A10.97 10.97 0 0112 19c-7 0-11-7-11-7a21.8 21.8 0 014.06-5.94M9.53 9.53A3.5 3.5 0 0114.47 14.47M1 1l22 22" stroke="#a2591f" strokeWidth="1.5"/></svg>
                )}
              </span>
            </div>
          </div>
          <button
            type="submit"
            disabled={isLoading}
            style={{
              width: '100%',
              padding: '0.9rem',
              background: isLoading ? '#ccc' : '#a2591f',
              color: '#fff',
              border: 'none',
              borderRadius: 8,
              fontWeight: 700,
              fontSize: '1.1rem',
              cursor: isLoading ? 'not-allowed' : 'pointer',
              boxShadow: '0 2px 6px #a2591f22',
              marginBottom: 18,
              transition: 'background 0.2s',
            }}
          >
            {isLoading ? 'Signing In...' : 'Sign In'}
          </button>
        </form>
        <div style={{ width: '100%', textAlign: 'center', color: '#aaa', margin: '1.2rem 0 0.7rem', fontSize: 15, position: 'relative' }}>
          <span style={{ background: '#fff', padding: '0 1rem', position: 'relative', zIndex: 1 }}>Or continue with</span>
          <div style={{ position: 'absolute', left: 0, right: 0, top: '50%', height: 1, background: '#eee', zIndex: 0 }} />
        </div>
        <div style={{ display: 'flex', gap: 16, width: '100%', justifyContent: 'center', marginBottom: 18 }}>
          <button style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, border: '1.5px solid #a2591f', borderRadius: 8, padding: '0.6rem 0', background: '#fff', color: '#a2591f', fontWeight: 600, fontSize: 16, cursor: 'pointer', transition: 'border 0.2s' }}>
            <svg width="20" height="20" viewBox="0 0 48 48"><g><path fill="#FFC107" d="M43.611 20.083H42V20H24v8h11.303C34.917 32.417 30.036 36 24 36c-6.627 0-12-5.373-12-12s5.373-12 12-12c2.93 0 5.607 1.044 7.711 2.764l6.435-6.435C34.583 5.61 29.627 4 24 4 12.954 4 4 12.954 4 24s8.954 20 20 20c11.045 0 19.954-8.954 19.954-20 0-1.341-.138-2.651-.343-3.917z"/><path fill="#FF3D00" d="M6.306 14.691l6.571 4.819C14.655 16.108 19.001 13 24 13c2.93 0 5.607 1.044 7.711 2.764l6.435-6.435C34.583 5.61 29.627 4 24 4c-7.732 0-14.41 4.41-17.694 10.691z"/><path fill="#4CAF50" d="M24 44c5.922 0 11.057-2.27 14.994-5.941l-6.934-5.668C29.627 34.956 27.001 36 24 36c-6.017 0-10.892-3.584-11.292-8.417l-6.57 5.081C9.59 39.59 16.268 44 24 44z"/><path fill="#1976D2" d="M43.611 20.083H42V20H24v8h11.303c-1.13 3.417-4.303 5.917-7.303 5.917-2.93 0-5.607-1.044-7.711-2.764l-6.435 6.435C13.417 42.39 18.373 44 24 44c7.732 0 14.41-4.41 17.694-10.691z"/></g></svg>
            Google
          </button>
          <button style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, border: '1.5px solid #4267B2', borderRadius: 8, padding: '0.6rem 0', background: '#fff', color: '#4267B2', fontWeight: 600, fontSize: 16, cursor: 'pointer', transition: 'border 0.2s' }}>
            <svg width="20" height="20" viewBox="0 0 32 32"><path fill="#4267B2" d="M29 0H3C1.3 0 0 1.3 0 3v26c0 1.7 1.3 3 3 3h13V20h-4v-5h4v-3.6C16 7.7 18.4 6 21.7 6c1.3 0 2.6.1 2.9.2v4h-2c-1.6 0-2 .8-2 2V15h4.5l-.5 5H20v12h9c1.7 0 3-1.3 3-3V3c0-1.7-1.3-3-3-3z"/></svg>
            Facebook
          </button>
        </div>
        <div style={{ width: '100%', borderTop: '1px solid #eee', margin: '1.2rem 0 0.5rem' }} />
        <div style={{ textAlign: 'center', color: '#888', fontSize: 15 }}>
          Don't have an account?{' '}
          <a 
            href="/customer-register" 
            style={{ color: '#a2591f', fontWeight: 600, textDecoration: 'none' }}
            onClick={(e) => {
              e.preventDefault();
              navigate('/customer-register');
            }}
          >
            Sign up here
          </a>
        </div>
      </div>
    </div>
  );
}

export default CustomerLogin; 