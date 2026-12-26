import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './Components/Navbar';
import Footer from './Components/Footer';
import Index from './Components/index/index.jsx';
import About from './Components/About';
import Menu from './Components/Menu';
import Contact from './Components/Contact';
import Testimonials from './Components/Testimonials';
import Dashboard from './Components/customer/Dashboard';
import AdminDashboard from './Components/admin/AdminDashboard';
import CustomerLogin from './Components/customer/CustomerLogin';
import CustomerRegister from './Components/customer/CustomerRegister';
import AdminLogin from './Components/admin/AdminLogin';
import AdminRegister from './Components/admin/AdminRegister';
import Cart from './Components/customer/Cart';
import CakeDetail from './Components/customer/CakeDetail';
import { CartProvider } from './Components/customer/CartContext';
import AdminCart from './Components/admin/AdminCart';
import AdminCustomers from './Components/admin/AdminCustomers';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [role, setRole] = useState(null); // 'admin' or 'customer'
  const [showAuth, setShowAuth] = useState(false); // controls login/register modal
  const [authMode, setAuthMode] = useState(null); // 'admin-login', 'customer-login', 'customer-register', 'admin-register'
  const [scrolled, setScrolled] = useState(false);
  const [loading, setLoading] = useState(true); // loading state for splash screen

  useEffect(() => {
    // Simulate loading delay
    const timer = setTimeout(() => setLoading(false), 6000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    // Check sessionStorage for admin login
    const adminLoggedIn = sessionStorage.getItem('isAdminLoggedIn');
    if (adminLoggedIn === 'true') {
      setIsLoggedIn(true);
      setRole('admin');
    }
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogin = (userRole) => {
    setRole(userRole);
    setIsLoggedIn(true);
    setShowAuth(false);
    setAuthMode(null);
    if (userRole === 'admin') {
      sessionStorage.setItem('isAdminLoggedIn', 'true');
    }
  };

  const handleRegister = (userRole) => {
    setRole(userRole);
    setIsLoggedIn(true);
    setShowAuth(false);
    setAuthMode(null);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setRole(null);
    sessionStorage.removeItem('isAdminLoggedIn'); // Remove admin login flag
    window.location.href = '/'; // Force redirect to main page after logout
  };

  // New handlers for Navbar
  const handleAdminLoginClick = () => {
    setAuthMode('admin-login');
    setShowAuth(true);
  };
  const handleCustomerLoginClick = () => {
    setAuthMode('customer-login');
    setShowAuth(true);
  };
  const handleRegisterClick = () => {
    setAuthMode('customer-register');
    setShowAuth(true);
  };

  if (loading) {
    return (
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        background: 'linear-gradient(120deg, #fff6f6 60%, #fbeaea 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 9999
      }}>
        <img
          src="https://i.pinimg.com/originals/da/08/2c/da082c176aea0f8e5ab294ff7a0f90d1.gif"
          alt="Loading..."
          style={{ width: '480px', height: '480px', borderRadius: '50%', boxShadow: '0 4px 32px #f5cbcb55' }}
        />
      </div>
    );
  }

  // Main site component with Navbar and login/register modal
  const MainSite = () => (
    <div style={{
      minHeight: '100vh',
      width: '100vw',
      position: 'relative',
      overflowX: 'hidden',
      backgroundImage: `linear-gradient(120deg, rgba(247,247,250,0.7) 60%, rgba(243,232,255,0.7) 100%), url('https://www.iointeriors.in/assets/img/top-5-creative-ideas-for-small-coffee-shop-interior-design.webp')`,
      backgroundAttachment: 'fixed',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
      zIndex: 0
    }}>
      <Navbar
        isLoggedIn={isLoggedIn}
        onAdminLoginClick={handleAdminLoginClick}
        onCustomerLoginClick={handleCustomerLoginClick}
        onRegisterClick={handleRegisterClick}
        onLogoutClick={handleLogout}
        scrolled={scrolled}
      />
      {showAuth && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', background: 'rgba(0,0,0,0.18)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ position: 'relative', zIndex: 1001 }}>
            {authMode === 'admin-login' && <AdminLogin onLogin={handleLogin} onClose={() => setShowAuth(false)} />}
            {authMode === 'customer-login' && <CustomerLogin onLogin={handleLogin} onClose={() => setShowAuth(false)} />}
            {authMode === 'customer-register' && (
              <CustomerRegister onRegister={handleRegister} onClose={() => setShowAuth(false)} />
            )}
            <div style={{ textAlign: 'center', marginTop: '1rem' }}>
              {authMode === 'admin-login' && (
                <>
                  Not an admin?{' '}
                  <button style={{ color: '#a259ff', background: 'none', border: 'none', cursor: 'pointer' }} onClick={handleCustomerLoginClick}>
                    Customer Login
                  </button>
                  <button style={{ color: '#a259ff', background: 'none', border: 'none', cursor: 'pointer', marginLeft: '1rem' }} onClick={handleRegisterClick}>
                    Register
                  </button>
                  <div style={{ marginTop: '0.5rem' }}>
                    <button style={{ color: '#a259ff', background: 'none', border: 'none', cursor: 'pointer' }} onClick={() => window.location.href = '/customer-register'}>
                      Go to Registration Page
                    </button>
                  </div>
                </>
              )}
              {authMode === 'customer-login' && (
                <>
                  Not a customer?{' '}
                  <button style={{ color: '#a259ff', background: 'none', border: 'none', cursor: 'pointer' }} onClick={handleAdminLoginClick}>
                    Admin Login
                  </button>
                  <button style={{ color: '#a259ff', background: 'none', border: 'none', cursor: 'pointer', marginLeft: '1rem' }} onClick={handleRegisterClick}>
                    Register
                  </button>
                  <div style={{ marginTop: '0.5rem' }}>
                    <button style={{ color: '#a259ff', background: 'none', border: 'none', cursor: 'pointer' }} onClick={() => window.location.href = '/customer-login'}>
                      Go to Login Page
                    </button>
                  </div>
                </>
              )}
            </div>
            {(authMode === 'admin-login' || authMode === 'customer-login') && (
              <div style={{ textAlign: 'center', marginTop: '0.5rem' }}>
                <button style={{ color: '#888', background: 'none', border: 'none', cursor: 'pointer', fontSize: '1.1rem' }} onClick={() => setShowAuth(false)}>
                  Close
                </button>
              </div>
            )}
          </div>
        </div>
      )}
      <div id="home">
        <Index />
      </div>
      <div id="about">
        <About />
      </div>
      <div id="menu">
        <Menu />
      </div>
      <div id="testimonials">
        <Testimonials />
      </div>
      <div id="contact">
        <Contact />
      </div>
      <Footer />
    </div>
  );

  return (
    <CartProvider>
      <Routes>
        {/* Protected routes - redirect to login if not authenticated */}
        <Route 
          path="/dashboard" 
          element={
            isLoggedIn && role === 'customer' ? 
            <Dashboard /> : 
            <Navigate to="/customer-login" replace />
          } 
        />
        <Route 
          path="/cakes/:id" 
          element={<CakeDetail />} 
        />
        <Route 
          path="/admin-dashboard" 
          element={
            isLoggedIn && role === 'admin' ? 
            <AdminDashboard onLogout={handleLogout} /> : 
            <Navigate to="/admin-login" replace />
          } 
        />
        <Route path="/admin/carts" element={<AdminCart />} />
        <Route 
          path="/admin/customers" 
          element={
            isLoggedIn && role === 'admin' ? 
            <AdminCustomers /> : 
            <Navigate to="/admin-login" replace />
          } 
        />
        {/* Cart route for customer */}
        <Route path="/customer/cart" element={<Cart />} />
        {/* Auth routes */}
        <Route 
          path="/customer-login" 
          element={
            isLoggedIn && role === 'customer' ? 
            <Navigate to="/dashboard" replace /> : 
            <CustomerLogin onLogin={handleLogin} />
          } 
        />
        <Route 
          path="/admin-login" 
          element={
            isLoggedIn && role === 'admin' ? 
            <Navigate to="/admin-dashboard" replace /> : 
            <AdminLogin onLogin={handleLogin} />
          } 
        />
        <Route 
          path="/customer-register" 
          element={
            isLoggedIn && role === 'customer' ? 
            <Navigate to="/dashboard" replace /> : 
            <CustomerRegister onRegister={handleRegister} />
          } 
        />
        
        {/* Main site route */}
        <Route path="/" element={<MainSite />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </CartProvider>
  );
}

export default App;