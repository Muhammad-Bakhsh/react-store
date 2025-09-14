import React, { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext();
export function useCart() { return useContext(CartContext); }

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    try {
      const raw = localStorage.getItem("cart");
      return raw ? JSON.parse(raw) : [];
    } catch { return []; }
  });

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  function addToCart(product, quantity = 1) {
    setCart(prev => {
      const idx = prev.findIndex(p => p.id === product.id);
      if (idx === -1) return [...prev, { ...product, quantity }];
      const copy = [...prev];
      copy[idx] = { ...copy[idx], quantity: copy[idx].quantity + quantity };
      return copy;
    });
  }

  function updateQuantity(productId, quantity) {
    setCart(prev =>
      quantity <= 0
        ? prev.filter(p => p.id !== productId)
        : prev.map(p => p.id === productId ? { ...p, quantity } : p)
    );
  }

  function removeFromCart(productId) {
    setCart(prev => prev.filter(p => p.id !== productId));
  }

  function clearCart() { setCart([]); }
  function getTotal() { return cart.reduce((sum, p) => sum + p.price * p.quantity, 0); }

  return (
    <CartContext.Provider value={{ cart, addToCart, updateQuantity, removeFromCart, clearCart, getTotal }}>
      {children}
    </CartContext.Provider>
  );
}
