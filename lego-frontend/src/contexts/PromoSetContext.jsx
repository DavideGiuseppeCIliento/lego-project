import { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";

const PromoSetContext = createContext();

export function PromoSetProvider({ children }) {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:3000/discounts?page=1&limit=8")
      .then((res) => {
        setProducts(res.data.discounts);
      })
      .catch((err) => {
        console.error("Errore nella fetch:", err);
      });
  }, []);
  return (
    <PromoSetContext.Provider value={products}>
      {children}
    </PromoSetContext.Provider>
  );
}

export function usePromoSet() {
  return useContext(PromoSetContext);
}
