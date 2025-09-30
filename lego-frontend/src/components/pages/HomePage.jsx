import { useRef, useEffect } from "react";

// IMPORT ELEMENT
import PixarImage from "../../assets/image/pixar-image.png";

// IMPORT COMPONENTS

import ProductGrid from "../elements/ProductGrid";
import { useLego } from "../../contexts/SetLegoContext";
import { Link, Links } from "react-router-dom";
import { usePromoSet } from "../../contexts/PromoSetContext";
import { useUltimiArriviSet } from "../../contexts/UltimiArriviContext";

export default function HomePage() {
  const imageRef = useRef();
  const products = useLego();
  const promoSet = usePromoSet();
  const ultimiArriviSet = useUltimiArriviSet();

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const offset = scrollY * 0.2;
      if (imageRef.current) {
        imageRef.current.style.transform = `translateY(${offset}px)`;
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* HERO SECTION */}
      <div className="main-container">
        <h3 className="text-warning text-center mb-5">
          SPEDIZIONE GRATUITA CON UNA SPESA MINIMA DI 50€!
        </h3>

        <div className="container-fluid pb-5">
          <div className="row align-items-center justify-content-between mx-auto g-4">
            {/* Immagine */}
            <div className="col-12 col-lg-6 text-center text-lg-start">
              <img
                src={PixarImage}
                alt="Set LEGO Pixar"
                className="img-fluid hero-image"
                ref={imageRef}
              />
            </div>

            {/* Testo */}
            <div className="col-12 col-lg-6 text-center text-lg-end text-white hero-text">
              <h1 className="fw-bold text-uppercase">
                Ottienilo in anteprima!
              </h1>
              <p className="lead mb-4">
                Scopri i nuovi set LEGO Icons disponibili da luglio
              </p>
              <Link to="/shop">
                <button className="btn btn-card-product text-white">
                  Scopri di più
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* DISCOUNT PRODUCT */}
      <div className="container pt-5">
        <div className="row">
          <div className="col text-center ">
            <h2 className="fw-bold pb-3">
              Prodotti in Promozione{" "}
              <span className="badge rounded-pill text-bg-warning">- 15 %</span>
            </h2>
          </div>
        </div>
      </div>
      <div className="container pb-5">
        <div className="row">
          <div className="col text-center">
            <ProductGrid products={promoSet} />
          </div>
        </div>
        <div className="d-flex justify-content-end me-5">
          <Link to="/shop?discounts=promo">
            <button className="btn btn-outline-secondary">Vedi tutti</button>
          </Link>{" "}
        </div>
      </div>

      {/* BANNER CONTAINER */}
      <div className="container-fluid mt-5 mb-5 banner-container d-flex align-items-center p-5">
        <div className="row">
          <div className="ps-5 pe-5 col-sm-12 col-md-6 col-lg-10 text-center ">
            <h3 className="fw-bold">Solo il meglio a prezzi imbattibili</h3>
            <h1 className="fw-bold text-uppercase">Ottienilo in anteprima!</h1>
            <p className="lead mb-4">
              Scopri i nuovi set LEGO Icons disponibili da luglio
            </p>
            <Link to={`/shop`}>
              <button className="btn btn-card-product text-white">
                Scopri di più
              </button>
            </Link>
          </div>
        </div>
      </div>

      {/* ULTIMI ARRIVI */}
      <div className="container pt-5">
        <div className="row">
          <div className="col text-center ">
            <h2 className="fw-bold pb-3">Ultimi Arrivi</h2>
          </div>
        </div>
      </div>
      <div className="container pb-5">
        <div className="row">
          <div className="col text-center">
            <ProductGrid products={ultimiArriviSet} />
          </div>
        </div>
      </div>
    </>
  );
}
