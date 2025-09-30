import React from "react";
import { useCart } from "../../contexts/CartContext";

const CartButton = ({ productId }) => {
  const { isInCart, addToCart, removeFromCart } = useCart();
  const id = Number(productId);

  const cartItem = isInCart(id); // restituisce l'oggetto o falsy

  const handleClick = () => {
    addToCart(id);
  };

  return (
    <button onClick={handleClick} className="btn btn-outline-secondary">
      {cartItem ? (
        <>
          {cartItem.quantity} <i className="bi bi-cart-fill"></i>
        </>
      ) : (
        <i className="bi bi-cart"></i>
      )}
    </button>
  );
};

export default CartButton;
