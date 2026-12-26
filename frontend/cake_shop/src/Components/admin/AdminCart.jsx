import React, { useEffect, useState } from 'react';
import './AdminCart.css';
import { useNavigate } from 'react-router-dom';

const AdminCart = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetch('http://localhost:6900/api/orders')
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch orders');
        return res.json();
      })
      .then(data => {
        setOrders(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <div>Loading orders...</div>;
  if (error) return <div style={{ color: 'red' }}>Error: {error}</div>;

  return (
    <div className="admin-cart-bg">
      <button
        className="admin-cart-back-btn"
        onClick={() => navigate('/admin-dashboard')}
        title="Back to Dashboard"
      >
        &larr; Back to Dashboard
      </button>
      <h2 className="admin-cart-title">All Customer Orders</h2>
      {orders.length === 0 ? (
        <p className="admin-cart-empty">No orders found.</p>
      ) : (
        <div className="admin-cart-orders">
          {orders.map((order) => (
            <div key={order.orderId} className="admin-cart-order-card">
              <h3>Order ID: {order.orderId}</h3>
              <div><strong>Customer Email:</strong> {order.customerEmail || 'Unknown'}</div>
              <div><strong>Cake Name:</strong> {order.cakeName}</div>
              <div><strong>Price:</strong> ₹{order.price}</div>
              <div><strong>Quantity:</strong> {order.quantity}</div>
              <div><strong>Total:</strong> ₹{order.price * order.quantity}</div>
              {order.imageUrl && (
                <div style={{ marginTop: 8 }}>
                  <img src={order.imageUrl} alt={order.cakeName} style={{ width: 120, borderRadius: 8 }} />
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminCart; 