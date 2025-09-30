import React, { createContext, useContext, useEffect, useState } from "react";
import { useLego } from "./SetLegoContext";

const CartContext = createContext();

const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const products = useLego();

  const addToCart = (productId) => {
    setCartItems((prev) => {
      const existingItem = prev.find((item) => item.id === productId);
      if (existingItem) {
        return prev.map((item) =>
          item.id === productId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { id: productId, quantity: 1 }];
    });
  };

  const removeFromCart = (productId) => {
    setCartItems((prev) => prev.filter((item) => item.id !== productId));
  };

  const decreaseQuantity = (productId) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.id === productId
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const isInCart = (productId) => {
    return cartItems.find((item) => item.id === productId) || null;
  };

  const cart = cartItems
    .map((item) => {
      const product = products.find((p) => p.id === item.id);
      if (!product) return null;
      return {
        ...product,
        quantity: item.quantity,
      };
    })
    .filter(Boolean);

  return (
    <CartContext.Provider
      value={{
        cart,
        cartItems,
        addToCart,
        removeFromCart,
        decreaseQuantity,
        isInCart,
        setCartItems,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error();
  }
  return context;
}
export { CartProvider, useCart };
