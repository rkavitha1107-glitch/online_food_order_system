import React, { createContext, useContext } from 'react';

const CustomerContext = createContext();

export function CustomerProvider({ children }) {
  // Try to get email from 'email' key
  let email = localStorage.getItem('email');
  // If not found, try to get it from a 'user' object
  if (!email) {
    const user = localStorage.getItem('user');
    if (user) {
      try {
        email = JSON.parse(user).email;
      } catch (e) {
        email = null;
      }
    }
  }
  return (
    <CustomerContext.Provider value={{ email }}>
      {children}
    </CustomerContext.Provider>
  );
}

export function useCustomer() {
  return useContext(CustomerContext);
} 