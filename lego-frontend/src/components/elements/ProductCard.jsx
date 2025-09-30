import PixarImage from "../../assets/image/pixar-image.png";
import WishlistButton from "./WishlistButton";
import CartButton from "./CartButton";
import { Link } from "react-router-dom";
import { slugify, encodeId } from "../elements/Slug";

export default function ProductCard({ id, images, name, price, discount_id }) {
  const slug = `${slugify(name)}-${encodeId(id)}`;

  return (
    <div className="card card-body h-100 w-100 d-flex flex-column justify-content-between">
      <Link
        to={`/sets/${slug}`}
        className="text-decoration-none text-dark flex-grow-1"
      >
        <div className="img-container mb-3">
          <img
            src={images ? images.url : PixarImage}
            className="p-2 img-fluid"
            alt={name}
          />
        </div>
        <div className="card-body text-start flex-grow-1">
          <h5 className="card-title">{name}</h5>
          {discount_id !== null ? (
            <>
              <div className="d-flex">
                <p className="text-decoration-line-through">€ {price}</p>
                <div className="text-success fw-bold ms-2">
                  {(price * 0.85).toFixed(2)}€
                </div>
              </div>
            </>
          ) : (
            <p className="card-text">€ {price}</p>
          )}
        </div>
      </Link>

      <div className="card-footer bg-white border-0 d-flex justify-content-end px-3 pb-3">
        <div className="me-2">
          <WishlistButton productId={id} />
        </div>
        <div>
          <CartButton productId={id} />
        </div>
      </div>
    </div>
  );
}
