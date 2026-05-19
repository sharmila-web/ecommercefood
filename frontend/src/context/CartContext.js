// src/context/CartContext.js
import React, { createContext, useContext, useState } from 'react';

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  const addToCart = (food) => {
    setCart(prev => {
      const exists = prev.find(f => f.id === food.id);
      if (exists) return prev.map(f => f.id === food.id ? { ...f, qty: f.qty + 1 } : f);
      return [...prev, { ...food, qty: 1 }];
    });
  };

  const removeFromCart = (id) => setCart(prev => prev.filter(f => f.id !== id));

  const updateQty = (id, qty) => {
    if (qty < 1) { removeFromCart(id); return; }
    setCart(prev => prev.map(f => f.id === id ? { ...f, qty } : f));
  };

  const clearCart = () => setCart([]);

  const cartCount = cart.reduce((s, f) => s + f.qty, 0);
  const cartTotal = cart.reduce((s, f) => s + f.price * f.qty, 0);

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQty, clearCart, cartCount, cartTotal }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
