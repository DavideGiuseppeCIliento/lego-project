import { useParams } from "react-router-dom";
import { useLego } from "../../contexts/SetLegoContext";
import WishlistButton from "../elements/WishlistButton";
import CartButton from "../elements/CartButton";
import { getIdFromSlug } from "../elements/Slug";
import NotFoundPage from "./NotFoundPage";

export default function SetDetailsPage() {
  const { slug } = useParams();
  const products = useLego();

  const productId = getIdFromSlug(slug);
  const product = products.find((p) => p.id === productId);

  console.log(product);

  // Se non esiste, mostra la 404
  if (!product) {
    return <NotFoundPage />;
  }

  if (!product) {
    return (
      <div className="container">
        <div className="spinner-border" role="status">
          <div>Loading...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-5">
      {/* TITOLO E CODICE PRODOTTO */}
      <div className="text-center mb-5">
        <h1 className="fw-bold display-5 text-uppercase">{product.name}</h1>
        <p className="text-muted">Codice prodotto: {product.code}</p>
      </div>

      <div className="row gy-5 gx-lg-5 align-items-start">
        {/* CAROSELLO IMMAGINI */}
        <div className="col-lg-6">
          <div
            id="carouselProduct"
            className="carousel slide rounded overflow-hidden border"
            data-bs-ride="carousel"
            data-bs-interval="2000"
          >
            {/* Indicatori dinamici */}
            <div className="carousel-indicators">
              {product.images.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  data-bs-target="#carouselProduct"
                  data-bs-slide-to={index}
                  className={index === 0 ? "active" : ""}
                  aria-current={index === 0 ? "true" : undefined}
                  aria-label={`Slide ${index + 1}`}
                />
              ))}
            </div>
            <div
              className="carousel-inner pb-5"
              style={{
                backgroundColor: "#f8f9fa",
              }}
            >
              {product.images.map((img, index) => (
                <div
                  className={`carousel-item ${index === 0 ? "active" : ""}`}
                  key={img.title}
                >
                  <img
                    src={img.url}
                    alt={img.description}
                    className="d-block w-100"
                    style={{
                      maxHeight: "460px",
                      objectFit: "contain",
                      backgroundColor: "#f8f9fa",
                    }}
                  />
                </div>
              ))}
            </div>

            {/* Bottoni navigazione */}
            <button
              className="carousel-control-prev"
              type="button"
              data-bs-target="#carouselProduct"
              data-bs-slide="prev"
            >
              <span className="carousel-control-prev-icon bg-dark p-2 rounded-circle" />
              <span className="visually-hidden">Previous</span>
            </button>
            <button
              className="carousel-control-next"
              type="button"
              data-bs-target="#carouselProduct"
              data-bs-slide="next"
            >
              <span className="carousel-control-next-icon bg-dark p-2 rounded-circle" />
              <span className="visually-hidden">Next</span>
            </button>
          </div>
        </div>

        {/* DETTAGLI PRODOTTO */}
        <div className="col-lg-6">
          <div
            className="card border-0"
            style={{ boxShadow: "0 2px 12px rgba(0, 0, 0, 0.08)" }}
          >
            <div className="card-body px-4 py-4">
              {/* <h3 className="text-success fw-bold mb-4 fs-2">
                €{product.price}
              </h3> */}

              {product.discount_id !== null ? (
                <>
                  <div className="d-flex">
                    <p className="text-decoration-line-through fs-2 mb-4 me-2">
                      € {product.price}
                    </p>
                    <div className="text-success fw-bold mb-4 fs-2">
                      {(product.price * 0.85).toFixed(2)}€
                    </div>
                  </div>
                </>
              ) : (
                <div className="text-success fw-bold mb-4 fs-2">
                  € {product.price}
                </div>
              )}

              <ul className="list-unstyled fs-5 lh-lg mb-4">
                <li>
                  <strong>Anno di pubblicazione:</strong> {product.year}
                </li>
                <li>
                  <strong>Pezzi:</strong> {product.bricks}
                </li>
                <li>
                  <strong>Età consigliata:</strong> {product.age_range}
                </li>
              </ul>

              <div className="d-flex justify-content-end gap-2">
                <WishlistButton productId={product.id} />
                <CartButton productId={product.id} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* DESCRIZIONE PRODOTTO */}
      <div className="mt-5 pt-4 border-top">
        <h4 className="fs-2 fw-bold mb-3">Descrizione</h4>
        <p className="fs-5 text-muted">{product.description}</p>
      </div>
    </div>
  );
}
