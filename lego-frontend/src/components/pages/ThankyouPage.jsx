import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";

export default function ThankyouPage() {
  const location = useLocation();
  const customerName = location.state?.name || "Cliente";

  useEffect(() => {
    window.scrollTo(0, 0); // Scroll top automatico alla pagina
  }, []);

  return (
    <div className="container text-center py-5">
      <h1 className="display-4 text-success fw-bold">
        Grazie per il tuo ordine!
      </h1>
      <p className="lead my-4">
        {customerName}, abbiamo ricevuto il tuo ordine con successo.
      </p>
      <p className="mb-4">
        Ti abbiamo inviato una mail di conferma con tutti i dettagli. Se hai
        domande, non esitare a contattarci.
      </p>
      <Link to="/" className="btn btn-primary btn-lg">
        Torna alla Home
      </Link>
    </div>
  );
}
