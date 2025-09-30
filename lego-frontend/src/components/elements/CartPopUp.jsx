import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { slugify, encodeId } from "../elements/Slug";

import pageNav from "../../data/pageNav";
import { useCart } from "../../contexts/CartContext";
import PixarImage from "../../assets/image/pixar-image.png";

export default function CartPopUp() {
  const navigate = useNavigate();

  const { cart, addToCart, decreaseQuantity, removeFromCart } = useCart();

  if (cart.length === 0) {
    return (
      <div className="card p-3">
        <p className="mb-0">Il carrello è vuoto.</p>
      </div>
    );
  }

  return (
    <div>
      <div className="cart-popup-scrollable">
        {cart.map((item) => (
          <div className="d-flex align-items-center mb-3 pop-up-cart">
            <Link
              key={item.id}
              to={`/sets/${slugify(item.name)}-${encodeId(item.id)}`}
              className="text-decoration-none text-dark flex-grow-1"
            >
              <img
                src={item.images?.[0]?.url || PixarImage}
                alt={item.name}
                style={{ width: "60px" }}
                className="me-3 rounded"
              />
            </Link>
            <div className="flex-grow-1">
              <p className="card-title fw-bold">{item.name}</p>
              {item.discount_id !== null ? (
                <p className="card-text fw-semibold text-xl">
                  {item.quantity > 1 ? `${item.quantity} x ` : ""}
                  <span className="text-decoration-line-through">
                    € {item.price}
                  </span>{" "}
                  <span className="text-success fw-bold ms-1">
                    € {(item.price * 0.85).toFixed(2)}
                  </span>
                  {item.quantity > 1 && (
                    <>
                      {" "}
                      ={" "}
                      <span className="fw-bold">
                        € {(item.price * 0.85 * item.quantity).toFixed(2)}
                      </span>
                    </>
                  )}
                </p>
              ) : (
                <p className="card-text fw-semibold text-xl">
                  {item.quantity > 1 ? `${item.quantity} x ` : ""}€ {item.price}
                  {item.quantity > 1 && (
                    <> = € {(item.price * item.quantity).toFixed(2)}</>
                  )}
                </p>
              )}
              <button
                className="me-2 btn btn-outline-secondary rounded-full px-3 py-1 text-lg font-bold shadow-md hover:bg-orange-600 transition-colors duration-300"
                onClick={() => {
                  item.quantity > 1 ? decreaseQuantity(item.id) : "";
                }}
              >
                -
              </button>
              <button
                className="me-2 btn btn-outline-secondary rounded-full px-3 py-1 text-lg font-bold shadow-md hover:bg-orange-600 transition-colors duration-300"
                onClick={() => addToCart(item.id)}
              >
                +
              </button>
              <button
                className="btn btn-outline-secondary rounded-full px-3 py-1 text font-bold shadow-md hover:bg-orange-600 transition-colors duration-300"
                onClick={() => {
                  removeFromCart(item.id);
                }}
              >
                <i className="bi bi-trash-fill"></i>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
