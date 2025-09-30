// IMPORT ROUTER
import { NavLink, Link } from "react-router-dom";
import { useCart } from "../../contexts/CartContext";
import { useWishlist } from "../../contexts/WishListContext";
import { useEffect, useRef } from "react";

import { useState } from "react";
import { useNavigate } from "react-router-dom";
// IMPORT DATA
import pageNav from "../../data/pageNav";
import CartPopUp from "../elements/CartPopUp";

// IMPORT LOGO
import logo from "../../assets/image/my-favorite-lego-small.png";

export default function Header() {
  const [showCartPopup, setShowCartPopup] = useState(false);
  const { cart } = useCart();
  const { wishlist } = useWishlist();
  const inWishlist = wishlist.length > 0;

  const totalQuantity = cart.reduce((acc, item) => acc + item.quantity, 0);
  const isInCart = totalQuantity > 0;

  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  function handleCheckout() {
    navigate("/checkout");
    setShowCartPopup(false);
  }

  // #INVIIO FORM
  function handleSearchSubmit(e) {
    e.preventDefault();
    const trimmed = searchTerm.trim();
    if (trimmed) {
      navigate(`/shop?search=${encodeURIComponent(trimmed)}`);
    }
    setSearchTerm("");
  }

  // POPUP
  function toggleCartPopup() {
    setShowCartPopup((prev) => !prev);
  }
  const popupRef = useRef();
  const cartButtonRef = useRef();
  useEffect(() => {
    function handleClickOutside(event) {
      if (
        popupRef.current &&
        !popupRef.current.contains(event.target) &&
        cartButtonRef.current &&
        !cartButtonRef.current.contains(event.target)
      ) {
        setShowCartPopup(false);
      }
    }

    document.addEventListener("click", handleClickOutside);
    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, []);

  return (
    <header className="p-1 header-section border-bottom">
      <nav className="navbar navbar-expand-lg">
        <div className="container-fluid d-flex align-items-center justify-content-between">
          {/* Logo */}
          <NavLink className="navbar-brand me-3" to={pageNav.HOME}>
            <img
              src={logo}
              alt="MyFavoriteLego"
              className="img-fluid"
              style={{ maxHeight: "48px" }}
            />
          </NavLink>

          {/* form + wishlist + cart */}
          <div className="d-flex align-items-center order-lg-3 gap-3 me-2">
            {/* Ricerca */}
            <form className="d-flex" onSubmit={handleSearchSubmit}>
              <input
                type="text"
                className="form-control form-control-sm rounded-pill px-3"
                placeholder="Cerca un set LEGO"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{ maxWidth: "200px" }}
              />
            </form>

            {/* Wishlist */}
            <NavLink
              className="nav-link position-relative"
              to={pageNav.WISHLIST}
            >
              <i
                className={`bi ${
                  inWishlist ? "bi-heart-fill" : "bi-heart"
                } fs-5`}
              ></i>
            </NavLink>

            {/* Carrello */}
            <div className="position-relative" ref={cartButtonRef}>
              <button
                onClick={toggleCartPopup}
                className="btn btn-link nav-link p-0 d-flex align-items-center"
                type="button"
                aria-expanded={showCartPopup}
                aria-label="Apri carrello"
              >
                {isInCart && (
                  <span className="badge bg-danger text-white me-1">
                    {totalQuantity}
                  </span>
                )}
                <i
                  className={`bi ${isInCart ? "bi-cart-fill" : "bi-cart"} fs-5`}
                ></i>
              </button>

              {/* Popup carrello */}
              {showCartPopup && (
                <div
                  ref={popupRef}
                  className="position-absolute end-0 top-100 mt-2 z-3 card shadow-sm p-3"
                  style={{ width: "320px" }}
                >
                  <CartPopUp setShowCartPopup={setShowCartPopup} />
                  <button
                    className="btn btn-success w-100 mt-3"
                    onClick={handleCheckout}
                  >
                    Procedi al pagamento
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Hamburger */}
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNavAltMarkup"
            aria-controls="navbarNavAltMarkup"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* Nav links */}
          <div
            className="collapse navbar-collapse order-lg-2"
            id="navbarNavAltMarkup"
          >
            <div className="navbar-nav">
              <NavLink className="nav-link" to={pageNav.HOME}>
                Home
              </NavLink>
              <NavLink className="nav-link" to={pageNav.ABOUT}>
                About
              </NavLink>
              <NavLink className="nav-link" to={pageNav.SHOP}>
                Shop
              </NavLink>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
