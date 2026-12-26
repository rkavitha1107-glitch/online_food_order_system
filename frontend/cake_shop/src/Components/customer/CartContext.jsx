import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]); // No localStorage, backend only
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch cart from backend on mount
  useEffect(() => {
    const customerData = JSON.parse(sessionStorage.getItem('customerData'));
    const email = customerData?.email;
    if (!email) {
      setLoading(false);
      return;
    }
    fetch(`http://localhost:6900/api/orders/customer/${email}`)
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch cart from backend');
        return res.json();
      })
      .then(data => {
        setCart(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  // Add to cart: store in backend
  const addToCart = async (item) => {
    // Fetch customer email from sessionStorage
    const customerData = JSON.parse(sessionStorage.getItem('customerData'));
    const email = customerData?.email || 'Unknown';

    // Prepare order data for backend
    const orderData = {
      cakeName: item.name,
      price: item.price,
      quantity: item.quantity,
      imageUrl: item.imageUrl,
      customerEmail: email
    };

    try {
      const response = await fetch('http://localhost:6900/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(orderData)
      });
      if (!response.ok) throw new Error('Failed to add to cart (backend)');
      const savedOrder = await response.json();
      setCart((prev) => [...prev, savedOrder]); // Add backend order to cart state
      alert('Added to cart and saved in database!');
    } catch (err) {
      alert('Error adding to cart: ' + err.message);
    }
  };

  // Remove from cart: remove from backend (optional, if you have a DELETE endpoint)
  const removeFromCart = async (orderId) => {
    try {
      const response = await fetch(`http://localhost:6900/api/orders/${orderId}`, {
        method: 'DELETE'
      });
      if (!response.ok) throw new Error('Failed to remove from cart (backend)');
      setCart((prev) => prev.filter((item) => item.orderId !== orderId));
    } catch (err) {
      alert('Error removing from cart: ' + err.message);
    }
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, loading, error }}>
      {children}
    </CartContext.Provider>
  );
}; 