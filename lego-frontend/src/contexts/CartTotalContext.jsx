import { createContext, useContext, useState } from "react";

const CartTotalContext = createContext();

export function CartTotalProvider({ children }) {
  const [cartTotal, setCartTotal] = useState(0);
  return (
    <CartTotalContext.Provider value={{ cartTotal, setCartTotal }}>
      {children}
    </CartTotalContext.Provider>
  );
}

export function useCartTotal() {
  return useContext(CartTotalContext);
}
