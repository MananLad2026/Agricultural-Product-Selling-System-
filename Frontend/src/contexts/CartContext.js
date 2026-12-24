import React, { createContext, useState, useEffect } from "react";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    const c = localStorage.getItem("cart");
    return c ? JSON.parse(c) : [];
  });

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product, qty = 1) => {
    // Always include required fields for cart display
    const cartItem = {
      _id: product._id,
      name: product.name,
      price: product.price,
      image: product.image,
      qty,
    };
    setCart((prev) => {
      const exists = prev.find((p) => p._id === cartItem._id);
      if (exists) {
        return prev.map((p) =>
          p._id === cartItem._id ? { ...p, qty: p.qty + qty } : p
        );
      }
      return [...prev, cartItem];
    });
  };

  const removeFromCart = (id) => setCart((prev) => prev.filter((p) => p._id !== id));
  const clearCart = () => setCart([]);

  return (
    <CartContext.Provider
      value={{ cart, setCart, addToCart, removeFromCart, clearCart }}
    >
      {children}
    </CartContext.Provider>
  );
};
