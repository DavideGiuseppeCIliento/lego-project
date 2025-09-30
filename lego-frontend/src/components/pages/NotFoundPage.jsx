import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div
      className="container d-flex flex-column justify-content-center align-items-center text-center py-5"
      style={{ minHeight: "80vh" }}
    >
      <h1 className="display-1 fw-bold text-danger mb-4">404</h1>
      <h2 className="mb-3 fw-semibold">Oops! Pagina non trovata</h2>
      <p className="mb-4 text-muted">
        La pagina che stai cercando potrebbe essere stata rimossa o non esiste.
      </p>
      <Link to="/" className="btn btn-primary px-4 py-2 fw-bold">
        Torna alla Home
      </Link>
    </div>
  );
}
