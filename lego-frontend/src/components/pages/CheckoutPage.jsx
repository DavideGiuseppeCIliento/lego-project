import PaypalButton from "../elements/PaypalButton";
import { useCart } from "../../contexts/CartContext";
import ListProductCheckout from "../elements/ListProductCheckout";
import { useState, useEffect, useMemo } from "react";
import { useCartTotal } from "../../contexts/CartTotalContext";

export default function CheckoutPage() {
  // MOCK: Dati del cliente (da sostituire poi con form utente)
  const [customer, setCustomer] = useState({
    name: "",
    lastname: "",
    street: "",
    city: "",
    postal_code: "",
    country: "",
    email: "",
    phone_number: "",
  });
  const [formValid, setFormValid] = useState(false);
  const [wasSubmitted, setWasSubmitted] = useState(false);
  const [formCompleted, setFormCompleted] = useState(false);

  const { cart } = useCart();
  const { cartTotal, setCartTotal } = useCartTotal();

  // Calcolo del totale con sconto incluso
  const total = useMemo(() => {
    return cart.reduce((sum, item) => {
      const price = parseFloat(item.price);
      const discountedPrice = item.discount_id !== null ? price * 0.85 : price;
      return sum + discountedPrice * item.quantity;
    }, 0);
  }, [cart]);

  useEffect(() => {
    const finalTotal = total < 50 && total > 0 ? total + 5 : total;
    setCartTotal(finalTotal);
  }, [total, setCartTotal]);

  const { shipping, productAmount } = ProductsAmount(total);

  function ProductsAmount(total) {
    let shipping = 0;
    let productAmount = 0;

    if (total === 0) {
      shipping = 0;
      productAmount = 0;
    } else if (total < 50) {
      shipping = 5;
      productAmount = total;
    } else {
      shipping = 0;
      productAmount = total;
    }

    return { total, shipping, productAmount };
  }

  // Adattamento dati
  const items = cart.map((item) => ({
    set_id: item.id,
    quantity: item.quantity,
  }));

  useEffect(() => {
    if (wasSubmitted) {
      const form = document.querySelector(".needs-validation");
      if (form) {
        setFormValid(form.checkValidity());
      }
    }
  }, [customer, wasSubmitted]);

  return (
    <div className="container py-5">
      <h1 className="mb-5 text-center text-uppercase fw-bold">Checkout</h1>

      <div className="row g-5">
        <div className="col-lg-8">
          <div className="p-4 border rounded shadow-sm bg-light">
            <h4 className="mb-4 fw-semibold">Il tuo carrello</h4>
            <ListProductCheckout />
          </div>
        </div>

        <div className="col-lg-4">
          <div className="card shadow-sm mb-4">
            <div className="card-body">
              <h5 className="card-title fw-bold mb-3">Dati Cliente</h5>

              {!formCompleted ? (
                <form
                  className="needs-validation"
                  noValidate
                  onSubmit={(e) => {
                    e.preventDefault();
                    const form = e.target;

                    if (!form.checkValidity()) {
                      form.classList.add("was-validated");
                      setFormValid(false);
                    } else {
                      form.classList.add("was-validated");
                      setFormValid(true);
                      setFormCompleted(true); // ✅ nasconde il form dopo submit valido
                    }

                    setWasSubmitted(true);
                  }}
                >
                  <div className="mb-3">
                    <input
                      type="text"
                      placeholder="Nome"
                      className="form-control"
                      value={customer.name}
                      onChange={(e) =>
                        setCustomer({ ...customer, name: e.target.value })
                      }
                      required
                    />
                    <div className="invalid-feedback">Inserisci il nome</div>
                  </div>
                  <div className="mb-3">
                    <input
                      type="text"
                      placeholder="Cognome"
                      className="form-control"
                      value={customer.lastname}
                      onChange={(e) =>
                        setCustomer({ ...customer, lastname: e.target.value })
                      }
                      required
                    />
                    <div className="invalid-feedback">Inserisci il cognome</div>
                  </div>
                  <div className="mb-3">
                    <input
                      type="email"
                      placeholder="Email"
                      className="form-control"
                      value={customer.email}
                      onChange={(e) =>
                        setCustomer({ ...customer, email: e.target.value })
                      }
                      required
                    />
                    <div className="invalid-feedback">
                      Inserisci un'email valida
                    </div>
                  </div>
                  <div className="mb-3">
                    <input
                      type="text"
                      placeholder="Telefono"
                      className="form-control"
                      pattern="\d{10}"
                      value={customer.phone_number}
                      onChange={(e) =>
                        setCustomer({
                          ...customer,
                          phone_number: e.target.value,
                        })
                      }
                      required
                    />
                    <div className="invalid-feedback">
                      Inserisci un numero valido (10 cifre)
                    </div>
                  </div>
                  <div className="mb-3">
                    <input
                      type="text"
                      placeholder="Indirizzo"
                      className="form-control"
                      value={customer.street}
                      onChange={(e) =>
                        setCustomer({ ...customer, street: e.target.value })
                      }
                      required
                    />
                    <div className="invalid-feedback">
                      Inserisci l'indirizzo
                    </div>
                  </div>
                  <div className="mb-3">
                    <input
                      type="text"
                      placeholder="Città"
                      className="form-control"
                      value={customer.city}
                      onChange={(e) =>
                        setCustomer({ ...customer, city: e.target.value })
                      }
                      required
                    />
                    <div className="invalid-feedback">Inserisci la città</div>
                  </div>
                  <div className="mb-3">
                    <input
                      type="text"
                      placeholder="CAP"
                      className="form-control"
                      pattern="\d{5}"
                      value={customer.postal_code}
                      onChange={(e) =>
                        setCustomer({
                          ...customer,
                          postal_code: e.target.value,
                        })
                      }
                      required
                    />
                    <div className="invalid-feedback">
                      Inserisci un CAP valido (5 cifre)
                    </div>
                  </div>
                  <div className="mb-3">
                    <input
                      type="text"
                      placeholder="Nazione"
                      className="form-control"
                      value={customer.country}
                      onChange={(e) =>
                        setCustomer({ ...customer, country: e.target.value })
                      }
                      required
                    />
                    <div className="invalid-feedback">Inserisci la nazione</div>
                  </div>
                  <button type="submit" className="btn btn-warning w-100">
                    Conferma dati
                  </button>
                </form>
              ) : (
                <div className="alert alert-success text-center">
                  ✅ Dati confermati! Puoi procedere al pagamento.
                </div>
              )}
            </div>
          </div>

          <div className="card shadow-sm">
            <div className="card-body">
              <h5 className="card-title fw-bold mb-3">Riepilogo Ordine</h5>

              <div className="d-flex justify-content-between mb-3">
                <span className="fw-bold">Totale:</span>
                <strong>€ {cartTotal.toFixed(2)}</strong>
              </div>

              <div className="d-flex justify-content-between mb-3">
                <span>Costo prodotto:</span>
                <strong>€ {productAmount.toFixed(2)}</strong>
              </div>

              <div className="d-flex justify-content-between mb-3">
                <span>Spedizione:</span>
                <strong>€ {shipping.toFixed(2)}</strong>
              </div>

              <p className="card-text mb-4">
                <small>Scegli il tuo metodo di pagamento preferito:</small>
              </p>

              {!formValid && (
                <div className="alert alert-warning">
                  Compila e conferma il modulo per procedere al pagamento.
                </div>
              )}

              {formValid && (
                <div className="mt-4">
                  <PaypalButton
                    totalPrice={cartTotal}
                    customer={customer}
                    items={items}
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
