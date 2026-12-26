import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import 'aos/dist/aos.css';
import AOS from 'aos';
import './AuthForm.css';
import axios from 'axios';

function CustomerRegister({ onRegister }) {
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    password: '',
    confirmPassword: '',
    terms: false,
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);
  const [registeredUser, setRegisteredUser] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    AOS.init({ duration: 900 });
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    if (!form.terms) {
      setError('You must agree to the Terms of Service and Privacy Policy');
      return;
    }
    if (form.firstName.length < 2 || form.firstName.length > 50) {
      setError('First name must be between 2 and 50 characters');
      return;
    }
    if (form.lastName.length < 2 || form.lastName.length > 50) {
      setError('Last name must be between 2 and 50 characters');
      return;
    }
    setError('');

    // Prepare the data to send
    const payload = {
      firstName: form.firstName,
      lastName: form.lastName,
      email: form.email,
      password: form.password,
      phone: form.phone,
      ...(form.address && { address: form.address }), // Only include address if it's not empty
    };

    try {
      const response = await axios.post(
        'http://localhost:6900/api/customers/register',
        payload,
        { headers: { 'Content-Type': 'application/json' } }
      );

      // Registration successful
      setRegisteredUser(response.data);
      setIsSuccess(true);
      setTimeout(() => {
        navigate('/customer-login');
      }, 2000);

    } catch (err) {
      console.error('Registration error:', err);
      let errorMessage = 'Registration failed';
      if (err.response && err.response.data && err.response.data.message) {
        errorMessage = err.response.data.message;
      } else if (err.message) {
        errorMessage = err.message;
      }
      setError(errorMessage);
    }
  };

  if (isSuccess) {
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
        <div className="auth-form" data-aos="zoom-in">
          <div className="auth-icon">
            <span className="material-icons" style={{ color: '#4CAF50', fontSize: '3rem' }}>✓</span>
          </div>
          <h2 className="auth-title">Registration Successful!</h2>
          <p className="auth-subtitle">Redirecting you to login page...</p>
          {registeredUser && (
            <div style={{ margin: '1.5rem 0', textAlign: 'left' }}>
              <h4 style={{ marginBottom: '0.5rem' }}>Registered User Details:</h4>
              <table style={{ width: '100%', borderCollapse: 'collapse', background: '#fff', borderRadius: '8px', overflow: 'hidden', fontSize: '1rem' }}>
                <tbody>
                  {Object.entries(registeredUser).map(([key, value]) => (
                    <tr key={key}>
                      <td style={{ fontWeight: 'bold', padding: '0.3rem 0.7rem', borderBottom: '1px solid #eee', textTransform: 'capitalize' }}>{key}</td>
                      <td style={{ padding: '0.3rem 0.7rem', borderBottom: '1px solid #eee' }}>{value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          <div style={{ textAlign: 'center', marginTop: '2rem' }}>
            <div style={{ width: '40px', height: '40px', border: '4px solid #f3f3f3', borderTop: '4px solid #a2591f', borderRadius: '50%', animation: 'spin 1s linear infinite', margin: '0 auto' }}></div>
          </div>
        </div>
      </div>
    );
  }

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
      <div className="auth-form" data-aos="zoom-in">
      <button
        className="back-icon"
        onClick={() => (typeof onRegister === 'function' ? onRegister() : navigate(-1))}
        aria-label="Back"
        type="button"
        style={{ position: 'absolute', top: 18, left: 18, background: 'none', border: 'none', cursor: 'pointer', fontSize: '1.5rem', color: '#7a4c13' }}
      >
        &#8592;
      </button>
      <div className="auth-icon">
        <span className="material-icons">person_add</span>
      </div>
      <h2 className="auth-title">Create Account</h2>
      <p className="auth-subtitle">Join our cake community today</p>
      <form className="register-form" onSubmit={handleSubmit}>
        <div className="form-row">
          <input
            type="text"
            name="firstName"
            placeholder="First Name *"
            value={form.firstName}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="lastName"
            placeholder="Last Name *"
            value={form.lastName}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-row">
          <input
            type="email"
            name="email"
            placeholder="Email Address *"
            value={form.email}
            onChange={handleChange}
            required
          />
          <input
            type="tel"
            name="phone"
            placeholder="Phone Number *"
            value={form.phone}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-row">
          <input
            type="text"
            name="address"
            placeholder="Address (Optional)"
            value={form.address}
            onChange={handleChange}
          />
          <div className="password-input-wrapper">
            <input
              type={showPassword ? 'text' : 'password'}
              name="password"
              placeholder="Password *"
              value={form.password}
              onChange={handleChange}
              required
            />
            <span
              className="toggle-password"
              onClick={() => setShowPassword((v) => !v)}
              tabIndex={0}
              role="button"
            >
              {showPassword ? '🙈' : '👁️'}
            </span>
          </div>
        </div>
        <div className="form-row">
          <div className="password-input-wrapper">
            <input
              type={showConfirmPassword ? 'text' : 'password'}
              name="confirmPassword"
              placeholder="Confirm Password *"
              value={form.confirmPassword}
              onChange={handleChange}
              required
            />
            <span
              className="toggle-password"
              onClick={() => setShowConfirmPassword((v) => !v)}
              tabIndex={0}
              role="button"
            >
              {showConfirmPassword ? '🙈' : '👁️'}
            </span>
          </div>
        </div>
        <div className="form-row terms-row">
          <label className="terms-label">
            <input
              type="checkbox"
              name="terms"
              checked={form.terms}
              onChange={handleChange}
              required
            />
            <span>I agree to the <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a></span>
          </label>
        </div>
        {error && <div className="error">{error}</div>}
        <button type="submit" className="register-btn">Create Account</button>
      </form>
              <div className="or-divider">Or sign up with</div>
      <div className="social-buttons">
        <button className="social-btn google-btn" type="button"> <span className="social-icon">G</span> Google</button>
        <button className="social-btn facebook-btn" type="button"> <span className="social-icon">f</span> Facebook</button>
      </div>
      <div className="signin-link">
        Already have an account?{' '}
        <a 
          href="/customer-login" 
          onClick={(e) => {
            e.preventDefault();
            navigate('/customer-login');
          }}
        >
          Sign in here
        </a>
      </div>
      </div>
    </div>
  );
}

export default CustomerRegister; 