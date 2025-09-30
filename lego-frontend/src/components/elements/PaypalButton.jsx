import axios from "axios";
import { PayPalScriptProvider, PayPalButtons } from "@paypal/react-paypal-js";
import { useNavigate } from "react-router-dom";
import { useCart } from "../../contexts/CartContext";

export default function PaypalButton({ totalPrice, customer, items }) {
  const navigate = useNavigate();
  const { setCartItems } = useCart();

  const isFormValid = Object.values(customer).every(
    (field) => field.trim() !== ""
  );

  if (!isFormValid) {
    return (
      <div className="alert alert-warning">
        Compila e conferma il modulo per procedere al pagamento.
      </div>
    );
  }
  return (
    <PayPalScriptProvider
      options={{
        "client-id": import.meta.env.VITE_PAYPAL_CLIENT_ID,
        currency: "EUR",
      }}
    >
      <PayPalButtons
        style={{ layout: "vertical" }}
        createOrder={(data, actions) => {
          return actions.order.create({
            purchase_units: [
              {
                amount: {
                  value: totalPrice.toFixed(2),
                },
              },
            ],
          });
        }}
        onApprove={(data, actions) => {
          return actions.order.capture().then((details) => {
            const name = details.payer.name.given_name;

            // Costruisci il payload completo (compatibile con il backend)
            const payload = {
              customer,
              items,
            };

            // Chiamata AXIOS
            axios
              .post("http://localhost:3000/orders", payload)
              .then((res) => {
                navigate("/thankyou", { state: { name: customer.name } }); // REDIRECT A PAGINA RINGRAZIAMENTO
                setCartItems([]);
              })
              .catch((err) => {
                console.error("Errore durante l'invio dell'ordine", err);
                alert("Pagamento completato, ma errore nell'invio ordine.");
              });
          });
        }}
      />
    </PayPalScriptProvider>
  );
}
