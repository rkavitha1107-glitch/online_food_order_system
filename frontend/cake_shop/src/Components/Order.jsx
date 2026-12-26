import React from 'react';

const Order = () => (
  <div className="hero-container" style={{marginTop: '2.5rem', position: 'relative'}}>
    <img src="https://img.icons8.com/emoji/96/000000/cupcake.png" alt="food" className="bg-decor" style={{top: '20px', right: '-40px'}} />
    <div style={{flex: 1}}>
      <h2 style={{fontSize: '2rem', color: '#222', marginBottom: '1rem'}}>Order Food</h2>
      <p style={{color: '#444', marginBottom: '1.5rem'}}>Craving biryani, dosa, idly, meals, pizza or burgers? Place your order and we’ll deliver it hot and fresh!</p>
      <form style={{display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: 350}}>
        <input type="text" placeholder="Your Name" style={{padding: '0.7rem', borderRadius: '0.5rem', border: '1px solid #eee'}} />
        <input type="text" placeholder="Food Item (e.g., Biryani)" style={{padding: '0.7rem', borderRadius: '0.5rem', border: '1px solid #eee'}} />
        <input type="number" placeholder="Quantity" min="1" style={{padding: '0.7rem', borderRadius: '0.5rem', border: '1px solid #eee'}} />
        <button type="submit" style={{background: '#ff5722', color: '#fff', border: 'none', borderRadius: '0.7rem', padding: '0.8rem', fontWeight: 600, cursor: 'pointer'}}>Order Now</button>
      </form>
    </div>
  </div>
);

export default Order;