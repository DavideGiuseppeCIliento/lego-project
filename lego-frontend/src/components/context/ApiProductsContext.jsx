import { createContext, useState, useEffect } from "react";
import axios from "axios";

export const ProductContext = createContext();

export default function ProductProvider({ children }) {
  const urlApi = "X";
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios
      .get(urlApi) // sostituire!!!!!!!!!!!!!!!!!!!!!!
      .then((res) => {
        setProducts(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Errore caricamento prodotti:", err);
        setError(err);
        setLoading(false);
      });
  }, []);

  return (
    <ProductContext.Provider value={{ products, loading, error }}>
      {children}
    </ProductContext.Provider>
  );
}
