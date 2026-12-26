import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from './CartContext';
import './Cart.css';

const Cart = () => {
  const cartContext = useCart();
  const { cart, removeFromCart } = cartContext;
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredItem, setHoveredItem] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    setIsVisible(true);
  }, []);

  console.log('Cart component - full context:', cartContext);
  console.log('Cart contents:', cart);

  if (cart.length === 0) return (
    <div className={`cart-container empty-cart ${isVisible ? 'fade-in' : ''}`}>
      <div className="cart-background">
        <div className="floating-shapes">
          <div className="shape shape-1"></div>
          <div className="shape shape-2"></div>
          <div className="shape shape-3"></div>
          <div className="shape shape-4"></div>
        </div>
      </div>
      {/* Back Button for empty cart */}
      <button 
        className="back-btn"
        onClick={() => navigate('/dashboard')}
        title="Back to Dashboard"
        style={{ position: 'absolute', top: 32, left: 32, zIndex: 10 }}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M19 12H5M12 19l-7-7 7-7" />
        </svg>
        <span>Back to Dashboard</span>
      </button>
      <div className="empty-cart-content">
        <div className="empty-cart-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13l2.5 5m6-5v6a2 2 0 01-2 2H9a2 2 0 01-2-2v-6m8 0V9a2 2 0 00-2-2H9a2 2 0 00-2 2v4.01" />
          </svg>
        </div>
        <h2 className="empty-cart-title">Your cart is empty</h2>
        <p className="empty-cart-subtitle">Looks like you haven't added any delicious food yet!</p>
        <button 
          className="add-test-btn"
          onClick={() => {
            const testItem = {
              id: 999,
              name: 'Hyderabadi Biryani',
              price: 250,
              imageUrl: 'https://images.unsplash.com/photo-1543352634-8730f52a42c4?w=400&h=400&fit=crop',
              quantity: 1
            };
            console.log('Manually adding test item:', testItem);
            cartContext.addToCart(testItem);
          }}
        >
          <span>Add Sample Food</span>
          <div className="btn-shine"></div>
        </button>
      </div>
    </div>
  );

  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <div className={`cart-container ${isVisible ? 'fade-in' : ''}`}>
      <div className="cart-background">
        <div className="floating-shapes">
          <div className="shape shape-1"></div>
          <div className="shape shape-2"></div>
          <div className="shape shape-3"></div>
          <div className="shape shape-4"></div>
        </div>
      </div>


      <div className="cart-content">
        <div className="cart-header">
          <button 
            className="back-btn"
            onClick={() => navigate('/dashboard')}
            title="Back to Dashboard"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
            <span>Back to Dashboard</span>
          </button>
          <h1 className="cart-title">
            <span className="title-icon">🛒</span>
            Your Shopping Cart
          </h1>
          <div className="cart-summary">
            <span className="item-count">{cart.length} {cart.length === 1 ? 'item' : 'items'}</span>
          </div>
        </div>

        <div className="cart-items-container">
          {cart.map((item, index) => (
            <div 
              key={item.id} 
              className={`cart-item ${hoveredItem === item.id ? 'item-hovered' : ''}`}
              style={{ animationDelay: `${index * 0.1}s` }}
              onMouseEnter={() => setHoveredItem(item.id)}
              onMouseLeave={() => setHoveredItem(null)}
            >
              <div className="item-image-container">
                <img 
                  src={item.imageUrl} 
                  alt={item.name} 
                  className="item-image"
                />
                <div className="image-overlay"></div>
              </div>
              
              <div className="item-details">
                <h3 className="item-name">{item.name}</h3>
                <div className="item-email" style={{ fontSize: '0.95rem', color: '#888', marginBottom: '2px' }}>
                  Added by: <strong>{item.customerEmail || item.email || 'Unknown'}</strong>
                </div>
                <div className="item-price-info">
                  <span className="item-price">₹{item.price.toLocaleString()}</span>
                  <span className="item-quantity">× {item.quantity}</span>
                </div>
                <div className="item-total">
                  Total: ₹{(item.price * item.quantity).toLocaleString()}
                </div>
              </div>

              <button 
                className="remove-btn"
                onClick={() => removeFromCart(item.id)}
                title="Remove from cart"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>
            </div>
          ))}
        </div>

        <div className="cart-summary-card">
          <div className="summary-header">
            <h3>Order Summary</h3>
            <div className="summary-divider"></div>
          </div>
          
          <div className="summary-details">
            <div className="summary-row">
              <span>Subtotal:</span>
              <span>₹{total.toLocaleString()}</span>
            </div>
            <div className="summary-row">
              <span>Delivery:</span>
              <span className="free-delivery">FREE</span>
            </div>
            <div className="summary-divider"></div>
            <div className="summary-row total-row">
              <span>Total:</span>
              <span className="total-amount">₹{total.toLocaleString()}</span>
            </div>
          </div>

          <button className="checkout-btn">
            <span>Proceed to Checkout</span>
            <div className="btn-shine"></div>
            <svg className="arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart; 