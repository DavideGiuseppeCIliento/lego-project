import React from "react";
import { useWishlist } from "../../contexts/WishListContext";

const WishlistButton = ({ productId }) => {
  const { isInWishlist, addToWishlist, removeFromWishlist } = useWishlist();
  const id = Number(productId);
  const inWishlist = isInWishlist(id);

  const handleClick = () => {
    if (inWishlist) {
      removeFromWishlist(id);
    } else {
      addToWishlist(id);
    }
  };

  return (
    <button onClick={handleClick} className="btn btn-outline-danger">
      <i className={`bi ${inWishlist ? "bi-heartbreak-fill" : "bi-heart"}`}></i>
    </button>
  );
};

export default WishlistButton;
