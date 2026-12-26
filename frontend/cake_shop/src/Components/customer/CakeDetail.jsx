import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCart } from './CartContext';
import './CakeDetail.css';

function CakeDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const cartContext = useCart();
  const { addToCart } = cartContext;
  const [cake, setCake] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [quantity, setQuantity] = useState(1);

  // Retrieve customer data from sessionStorage
  const customerData = JSON.parse(sessionStorage.getItem('customerData'));
  const email = customerData?.email || 'Unknown';

  useEffect(() => {
    fetch(`http://localhost:6900/api/cakes/${id}`)
      .then(res => {
        if (!res.ok) throw new Error('Cake not found');
        return res.json();
      })
      .then(data => {
        setCake(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, [id]);

  const handleImageLoad = () => {
    setImageLoaded(true);
  };

  const handleQuantityChange = (e) => {
    const value = parseInt(e.target.value);
    if (value > 0) {
      setQuantity(value);
    }
  };

  const handleAddToCart = () => {
    if (cake) {
      const itemToAdd = {
        id: cake.id,
        name: cake.name,
        price: cake.price,
        imageUrl: cake.imageUrl,
        quantity: quantity,
        email: email // Add email to cart item
      };
      addToCart(itemToAdd);
      alert(`Added ${quantity} ${cake.name} to cart!`);
    }
  };

  if (loading) {
    return (
      <div className="cake-detail-container">
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>Loading delicious item details...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="item-detail-container">
        <div className="error-message">
          <h2>Oops! Something went wrong</h2>
          <p>{error}</p>
          <button onClick={() => navigate('/dashboard')} className="back-button">
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  if (!cake) {
    return (
      <div className="item-detail-container">
        <div className="error-message">
          <h2>Item Not Found</h2>
          <p>The item you're looking for doesn't exist.</p>
          <button onClick={() => navigate('/dashboard')} className="back-button">
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="cake-detail-container">
      <div className="cake-detail-card">
        {/* Left Side - Image */}
        <div className="image-section">
          <div className="image-container">
            <img 
              src={cake.imageUrl} 
              alt={cake.name} 
              className={`cake-image ${imageLoaded ? 'loaded' : ''}`}
              onLoad={handleImageLoad}
            />
            <div className="image-overlay">
              <div className="zoom-controls">
                <button className="zoom-btn" onClick={() => document.querySelector('.cake-image').style.transform = 'scale(1.2)'}>
                  <span>🔍+</span>
                </button>
                <button className="zoom-btn" onClick={() => document.querySelector('.cake-image').style.transform = 'scale(1)'}>
                  <span>🔍-</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Content */}
        <div className="content-section">
          <div className="content-wrapper">
            <button onClick={() => navigate('/dashboard')} className="back-button">
              ← Back to Dashboard
            </button>
            {/* Show logged-in customer email here for visibility */}
            <div className="customer-email" style={{ textAlign: 'right', marginBottom: '10px', fontSize: '1rem', color: '#555' }}>
              Logged in as: <strong>{email}</strong>
            </div>
            <div className="cake-info">
              <h1 className="cake-title">{cake.name}</h1>
              <div className="cake-rating">
                <span className="stars">★★★★★</span>
                <span className="rating-text">5.0 (120 reviews)</span>
              </div>
              
              <div className="cake-description">
                <p>{cake.description}</p>
              </div>

              <div className="cake-features">
                <div className="feature">
                  <span className="feature-icon">🍽️</span>
                  <span>Freshly Prepared</span>
                </div>
                <div className="feature">
                  <span className="feature-icon">🚚</span>
                  <span>Free Delivery</span>
                </div>
                <div className="feature">
                  <span className="feature-icon">⏰</span>
                  <span>Fast Delivery</span>
                </div>
              </div>

              <div className="price-section">
                <div className="price">
                  <span className="currency">₹</span>
                  <span className="amount">{cake.price}</span>
                </div>
                <div className="quantity-selector">
                  <label htmlFor="quantity">Quantity:</label>
                  <div className="quantity-controls">
                    <button 
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="qty-btn"
                    >
                      -
                    </button>
                    <input
                      type="number"
                      id="quantity"
                      value={quantity}
                      onChange={handleQuantityChange}
                      min="1"
                      className="quantity-input"
                    />
                    <button 
                      onClick={() => setQuantity(quantity + 1)}
                      className="qty-btn"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              <div className="total-price">
                <span>Total: ₹{cake.price * quantity}</span>
              </div>

              <div className="action-buttons">
                <button onClick={handleAddToCart} className="add-to-cart-btn">
                  <span className="btn-icon">🛒</span>
                  Add to Cart
                </button>
                <button className="buy-now-btn">
                  <span className="btn-icon">⚡</span>
                  Buy Now
                </button>
              </div>

              <div className="additional-info">
                <div className="info-item">
                  <span className="info-icon">📞</span>
                  <span>Call us: +91 98765 43210</span>
                </div>
                <div className="info-item">
                  <span className="info-icon">📍</span>
                  <span>Free delivery within 10km</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CakeDetail; 