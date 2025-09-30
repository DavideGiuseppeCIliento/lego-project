import { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";

const UltimiArriviContext = createContext();

export function UltimiArriviProvider({ children }) {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:3000/sets?sort=year&order=desc&page=1&limit=12") //verificare chiamata da backend
      .then((res) => {
        setProducts(res.data.data);
      })
      .catch((err) => {
        console.error("Errore nella fetch:", err);
      });
  }, []);
  return (
    <UltimiArriviContext.Provider value={products}>
      {children}
    </UltimiArriviContext.Provider>
  );
}

export function useUltimiArriviSet() {
  return useContext(UltimiArriviContext);
}
