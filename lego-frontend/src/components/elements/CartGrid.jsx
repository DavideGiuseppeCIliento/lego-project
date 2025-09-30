import React, { useEffect } from "react";
import PixarImage from "../../assets/image/pixar-image.png";
import { useCart } from "../../contexts/CartContext";
import WishlistButton from "./WishlistButton";
import { Link, useNavigate } from "react-router-dom";
import { useCartTotal } from "../../contexts/CartTotalContext";
import { slugify, encodeId } from "../elements/Slug";

export default function CartGrid() {
  const navigate = useNavigate();
  const { setCartTotal } = useCartTotal();
  const { cart, addToCart, decreaseQuantity, removeFromCart } = useCart();

  const total = cart.reduce((sum, item) => {
    const effectivePrice =
      typeof item.discount_id === "number" && item.discount_id > 0
        ? item.price * 0.85
        : item.price;
    return sum + effectivePrice * item.quantity;
  }, 0);
  const finalTotal = total > 50 ? total : total + 5;

  useEffect(() => {
    setCartTotal(finalTotal);
  }, [finalTotal, setCartTotal]);

  function handleCheckout() {
    navigate("/checkout");
  }

  if (cart.length === 0) {
    return <h2 className="text-center mt-5">Il tuo Carrello è vuoto.</h2>;
  }

  return (
    <div className="container mt-4 mb-5">
      <h2 className="text-center mb-4">Il tuo Carrello</h2>
      <div className="row">
        {/* Colonna prodotti */}
        <div className="col-12 col-lg-9">
          <div className="row g-4">
            {cart.map((product) => (
              <div
                key={product.id}
                className="col-12 col-sm-12 col-md-6 col-lg-4 d-flex"
              >
                <div className="card h-100 w-100 d-flex flex-column rounded">
                  <div className="card-body d-flex flex-column text-center">
                    <Link
                      to={`/sets/${slugify(product.name)}-${encodeId(
                        product.id
                      )}`}
                      className="text-decoration-none text-dark flex-grow-1"
                    >
                      <div className="img-container mb-3">
                        <img
                          src={
                            product.images && product.images.length > 0
                              ? product.images[0].url
                              : PixarImage
                          }
                          alt={product.name}
                          className="img-fluid"
                        />
                      </div>

                      <h5 className="card-title fw-bold">{product.name}</h5>

                      {product.discount_id !== null ? (
                        <p className="card-text fw-semibold">
                          {product.quantity} x{" "}
                          <span className="text-decoration-line-through">
                            € {product.price}
                          </span>{" "}
                          <span className="text-success fw-bold ms-1">
                            € {(product.price * 0.85).toFixed(2)}
                          </span>
                          {product.quantity > 1 && (
                            <>
                              {" "}
                              ={" "}
                              <span className="fw-bold">
                                €
                                {(
                                  product.price *
                                  0.85 *
                                  product.quantity
                                ).toFixed(2)}
                              </span>
                            </>
                          )}
                        </p>
                      ) : (
                        <p className="card-text fw-semibold">
                          {product.quantity} x € {product.price}
                          {product.quantity > 1 && (
                            <>
                              {" "}
                              = €{(product.price * product.quantity).toFixed(2)}
                            </>
                          )}
                        </p>
                      )}
                    </Link>

                    <div className="d-flex align-items-center gap-2 justify-content-center mt-3">
                      <WishlistButton productId={product.id} />
                      <div className="d-flex align-items-center gap-2">
                        <button
                          className="btn btn-outline-secondary rounded px-3 py-1"
                          onClick={() => {
                            product.quantity > 1
                              ? decreaseQuantity(product.id)
                              : "";
                          }}
                        >
                          -
                        </button>
                        <span className="fw-bold mx-2">{product.quantity}</span>
                        <button
                          className="btn btn-outline-secondary rounded px-3 py-1"
                          onClick={() => addToCart(product.id)}
                        >
                          +
                        </button>
                        <button
                          className="btn btn-outline-danger rounded px-3 py-1"
                          onClick={() => {
                            product.quantity > 1
                              ? decreaseQuantity(product.id)
                              : removeFromCart(product.id);
                          }}
                        >
                          <i className="bi bi-trash-fill"></i>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Colonna totali */}
        <div className="col-12 col-lg-3 mt-4 mt-lg-0">
          <div className="p-3 border rounded shadow-sm bg-light h-100">
            <h4>Totale Ordine</h4>
            <hr />
            <p>
              <strong>Subtotale:</strong> € {total.toFixed(2)}
            </p>
            <p>
              <strong>Spedizione:</strong> {total > 50 ? "Gratis" : "€ 5"}
            </p>
            <hr />
            <p>
              <strong>Totale:</strong> € {finalTotal.toFixed(2)}
            </p>
            <button
              className="btn btn-success w-100 mt-3"
              onClick={handleCheckout}
            >
              Procedi al pagamento
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
