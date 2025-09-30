import React, { createContext, useContext, useEffect, useState } from "react";
import { useLego } from "./SetLegoContext";

const WishlistContext = createContext();

const WishlistProvider = ({ children }) => {
  const [wishlistIds, setWishlistIds] = useState([]);
  const products = useLego();

  const addToWishlist = (productId) => {
    setWishlistIds((prev) =>
      prev.includes(productId) ? prev : [...prev, productId]
    );
  };
  const removeFromWishlist = (productId) => {
    setWishlistIds((prev) => prev.filter((id) => id !== productId));
  };
  const isInWishlist = (productId) => {
    return wishlistIds.includes(productId);
  };
  const wishlist = products.filter((product) =>
    wishlistIds.includes(product.id)
  );

  return (
    <WishlistContext.Provider
      value={{
        wishlist,
        wishlistIds,
        addToWishlist,
        removeFromWishlist,
        isInWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
};
function useWishlist() {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error();
  }
  return context;
}
export { WishlistProvider, useWishlist };
