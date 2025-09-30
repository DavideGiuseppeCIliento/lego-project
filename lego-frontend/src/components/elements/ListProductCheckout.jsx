import { useEffect, useMemo } from "react";
import PixarImage from "../../assets/image/pixar-image.png";
import { useCart } from "../../contexts/CartContext";
import WishlistButton from "./WishlistButton";
import { Link } from "react-router-dom";
import { useCartTotal } from "../../contexts/CartTotalContext";
import { slugify, encodeId } from "./Slug";

export default function ListProductCheckout() {
  const { cart, addToCart, decreaseQuantity, removeFromCart } = useCart();
  const { setCartTotal } = useCartTotal();

  const total = useMemo(() => {
    return cart.reduce((sum, item) => {
      const rawPrice = parseFloat(item.price);
      const price = item.discount_id !== null ? rawPrice * 0.85 : rawPrice;
      return sum + price * item.quantity;
    }, 0);
  }, [cart]);

  const finalTotal = total > 50 ? total : total + 5;

  useEffect(() => {
    setCartTotal(finalTotal);
  }, [finalTotal, setCartTotal]);

  if (cart.length === 0) {
    return <h2 className="text-center mt-5">Il tuo Carrello è vuoto.</h2>;
  }

  return (
    <>
      {cart.map((product) => {
        const rawPrice = parseFloat(product.price);
        const hasDiscount = product.discount_id !== null;
        const discountedUnitPrice = hasDiscount ? rawPrice * 0.85 : rawPrice;
        const totalProductPrice = discountedUnitPrice * product.quantity;

        return (
          <div
            key={product.id}
            className="card mb-3 shadow-sm my-checkout-card"
          >
            <div className="row g-0 align-items-center h-100">
              <div className="col-3 p-2 text-center h-100">
                <Link
                  to={`/sets/${slugify(product.name)}-${encodeId(product.id)}`}
                  className="h-100"
                >
                  <img
                    src={product.images?.[0]?.url || PixarImage}
                    alt={product.name}
                    className="img-fluid rounded h-100"
                  />
                </Link>
              </div>
              <div className="col-9 h-100">
                <div className="card-body d-flex flex-column flex-md-row justify-content-between align-items-md-center h-100">
                  <div>
                    <h5 className="card-title fw-bold">{product.name}</h5>
                    <p className="card-text">
                      {hasDiscount ? (
                        <>
                          <span className="text-decoration-line-through text-muted me-2">
                            € {rawPrice.toFixed(2)}
                          </span>
                          <strong className="text-success">
                            € {discountedUnitPrice.toFixed(2)}
                          </strong>
                          {product.quantity > 1 && (
                            <>
                              {" "}
                              |{" "}
                              <strong>€ {totalProductPrice.toFixed(2)}</strong>
                            </>
                          )}
                        </>
                      ) : (
                        <>
                          € {rawPrice.toFixed(2)}
                          {product.quantity > 1 && (
                            <>
                              {" "}
                              |{" "}
                              <strong>
                                € {(rawPrice * product.quantity).toFixed(2)}
                              </strong>
                            </>
                          )}
                        </>
                      )}
                    </p>
                  </div>
                  <div className="d-flex flex-wrap align-items-center gap-2 justify-content-end">
                    <WishlistButton productId={product.id} />
                    <div className="d-flex align-items-center gap-2">
                      <button
                        className="btn btn-outline-secondary px-2"
                        onClick={() => decreaseQuantity(product.id)}
                      >
                        -
                      </button>
                      <span className="fw-bold">{product.quantity}</span>
                      <button
                        className="btn btn-outline-secondary px-2"
                        onClick={() => addToCart(product.id)}
                      >
                        +
                      </button>
                      <button
                        className="btn btn-outline-danger"
                        onClick={() => removeFromCart(product.id)}
                      >
                        <i className="bi bi-trash-fill"></i>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </>
  );
}
