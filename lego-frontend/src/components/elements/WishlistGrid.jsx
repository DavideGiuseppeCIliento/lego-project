import PixarImage from "../../assets/image/pixar-image.png";

import { useWishlist } from "../../contexts/WishListContext";
import WishlistButton from "./WishlistButton";
import CartButton from "./CartButton";
import { Link } from "react-router-dom";
import { slugify, encodeId } from "./Slug";

export default function WishListGrid() {
  const { wishlist } = useWishlist();

  if (wishlist.length === 0) {
    return <h2>La tua wishlist è vuota.</h2>;
  }
  return (
    <>
      <div className="container mt-4 mb-5">
        {" "}
        <h2 className="text-center mb-4">La tua Wishlist</h2>{" "}
        <div className="row g-4 d-flex align-items-stretch">
          {wishlist.map((product) => (
            <div
              key={product.id}
              className="col-12 col-sm-6 col-md-4 col-lg-4 d-flex justify-content-center"
            >
              <div className="card h-100 w-100 shadow-sm d-flex flex-column rounded-lg">
                {" "}
                <div className="card-body d-flex flex-column justify-content-between text-center">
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
                    <h5 className="card-title fw-bold">{product.name}</h5>{" "}
                    {product.discount_id !== null ? (
                      <>
                        <div className="d-flex justify-content-center">
                          <p className="text-decoration-line-through">
                            € {product.price}
                          </p>
                          <div className="text-success fw-bold ms-2">
                            {(product.price * 0.85).toFixed(2)}€
                          </div>
                        </div>
                      </>
                    ) : (
                      <div className="d-flex justify-content-center">
                        <p className="card-text">€ {product.price} </p>
                      </div>
                    )}{" "}
                  </Link>
                  <div className="d-flex align-items-center gap-3 mt-3 justify-content-center">
                    <WishlistButton productId={product.id} />
                    <CartButton productId={product.id} />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
