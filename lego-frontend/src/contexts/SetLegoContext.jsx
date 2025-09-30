// src/contexts/SetLegoContext.jsx
import { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";

const LegoContext = createContext();

function LegoProvider({ children }) {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:3000/sets")
      .then((res) => {
        setProducts(Array.isArray(res.data) ? res.data : res.data?.data);
      })
      .catch((err) => {
        console.error("Errore nella fetch:", err);
      });
  }, []);

  return (
    <LegoContext.Provider value={products}>{children}</LegoContext.Provider>
  );
}

function useLego() {
  return useContext(LegoContext);
}

export { LegoProvider, useLego };
