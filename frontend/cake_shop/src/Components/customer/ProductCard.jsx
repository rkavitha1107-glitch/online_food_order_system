import React from 'react';
import './ProductCard.css';

function ProductCard({ image, name, price, status, delivery, onAddToCart }) {
  return (
    <div className="product-card" tabIndex={0}>
      <div className="product-card-img-wrapper">
        <img src={image} alt={name} className="product-card-img" />
      </div>
      <div className="product-card-name">{name}</div>
      <div className="product-card-price">${price}</div>
      {status && <div className="product-card-status">{status}</div>}
      {delivery && <div className="product-card-delivery">{delivery}</div>}
      <button className="product-card-btn" onClick={onAddToCart}>Add to Cart</button>
    </div>
  );
}

export default ProductCard; 