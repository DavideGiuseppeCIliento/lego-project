// # IMPORT
import { useLego } from "../../contexts/SetLegoContext";
import { useState, useEffect } from "react";
import ProductGrid from "../elements/ProductGrid";
import { Pagination } from "react-bootstrap";
import axios from "axios";
import { useSearchParams } from "react-router-dom";

export default function ShopPage() {
  // FILTRO DISCOUNT
  const [showPromoOnly, setShowPromoOnly] = useState(false);

  const products = useLego();
  const [searchParams, setSearchParams] = useSearchParams();

  // # STATE
  const [productsList, setProductsList] = useState(products); // Lista prodotti
  const [inputValue, setInputValue] = useState(
    searchParams.get("search") || ""
  ); // input di ricerca
  const [currentPage, setCurrentPage] = useState(1); // pagina corrente
  const [selectedThemes, setSelectedThemes] = useState([]); // temi selezionati
  const [minPrice, setMinPrice] = useState(""); // prezzo minimo
  const [maxPrice, setMaxPrice] = useState(""); // prezzo massimo
  const [totalPage, setTotalPage] = useState(0); // numero totale di pagine
  const [themesList, setThemesList] = useState([]); // lista temi
  const [productsPerPage, setProductsPerPage] = useState(12); // prodotti per pagina
  // const [sortOrder, setSortOrder] = useState(""); // Stato per ordinamento

  // ORDINAMENTO
  const [sortField, setSortField] = useState("");
  const [sortDirection, setSortDirection] = useState("");

  const [alert, setAlert] = useState("");

  // # CARICAMENTO INIZIALE E CAMBIO PRODUCTS PER PAGE
  // useEffect(() => {
  //   requestAPIFiltered(setParams());
  // }, [productsPerPage]);

  // # AGGIORNA STATI E RICHIAMA API SE CAMBIA L’URL
  useEffect(() => {
    const search = searchParams.get("search") || "";
    const min = searchParams.get("min_price") || "";
    const max = searchParams.get("max_price") || "";
    const theme = searchParams.get("theme_id") || "";
    const page = parseInt(searchParams.get("page")) || 1;
    const discountsFlag = searchParams.has("discounts");
    // const order = searchParams.get("sort_order") || "";
    const sort = searchParams.get("sort") || "";
    const order = searchParams.get("order") || "";

    setInputValue(search);
    setMinPrice(min);
    setMaxPrice(max);
    setSelectedThemes(theme ? theme.split(",").map(Number) : []);
    setCurrentPage(page);
    setShowPromoOnly(discountsFlag);
    // setSortOrder(order);
    setSortField(sort);
    setSortDirection(order);

    const params = setParams();
    if (discountsFlag) params.discount_id = "2";

    params.search = search;
    params.min_price = min;
    params.max_price = max;
    if (theme) params.theme_id = theme;
    params.page = page;
    if (order) params.sort_order = order;
    if (sort) params.sort = sort;
    if (order) params.order = order;

    requestAPIFiltered(params);
  }, [searchParams]);

  // # CARICA LA LISTA DEI TEMI
  useEffect(() => {
    async function fetchThemes() {
      try {
        const response = await axios.get("http://localhost:3000/themes");
        setThemesList(response.data.themes);
      } catch (error) {
        console.error("Errore nel fetch dei temi:", error);
      }
    }
    fetchThemes();
  }, []);

  // # HANDLE CAMBIO CHECKBOX TEMI
  function handleSelectedTheme(e, themeId) {
    if (e.target.checked) {
      setSelectedThemes([...selectedThemes, themeId]);
    } else {
      setSelectedThemes(selectedThemes.filter((t) => t !== themeId));
    }
  }

  // # HANDLE PREZZO
  function handleSelectedPriceMin(e) {
    const value = e.target.value;

    if (value === "") {
      setMinPrice("");
      setAlert(""); // Rimuovi l’alert se svuoti il campo
    } else if (/^\d+$/.test(value)) {
      setMinPrice(value);
      setAlert(""); // Rimuovi l’alert se il valore è valido
    } else {
      setAlert(
        "Campo PREZZO MINIMO NON VALIDO. Inserisci solo numeri interi positivi."
      );
    }
  }

  function handleSelectedPriceMax(e) {
    const value = e.target.value;

    if (value === "") {
      setMaxPrice("");
      setAlert(""); // Rimuovi l’alert se svuoti il campo
    } else if (/^\d+$/.test(value)) {
      setMaxPrice(value);
      setAlert(""); // Rimuovi l’alert se il valore è valido
    } else {
      setAlert(
        "Campo PREZZO MASSIMO NON VALIDO. Inserisci solo numeri interi positivi."
      );
    }
  }

  // # HANDLE CAMBIO INPUT
  function handleFilterChange(e) {
    setInputValue(e.target.value);
  }

  // # SUBMIT DEL FORM FILTRI
  function handleFilterSubmit(e) {
    e.preventDefault();
    setCurrentPage(1);
    const params = setParams();
    params.page = 1;

    // Costruzione URL
    const query = {};

    if (params.search) query.search = params.search;
    if (params.min_price) query.min_price = params.min_price;
    if (params.max_price) query.max_price = params.max_price;
    if (params.theme_id) query.theme_id = params.theme_id;
    if (showPromoOnly) query.discounts = "promo";
    // if (sortOrder) query.sort_order = sortOrder;
    if (sortField) query.sort = sortField;
    if (sortDirection) query.order = sortDirection;
    query.page = 1;
    query.limit = params.limit;

    setSearchParams(query); // aggiorna l'URL

    requestAPIFiltered(params);
  }

  // # COSTRUISCE I PARAMS DA INVIARE A AXIOS
  function setParams({ customLimit } = {}) {
    const params = {
      page: currentPage,
      limit: customLimit || productsPerPage,
    };
    if (inputValue.trim()) params.search = inputValue.trim();
    if (minPrice) params.min_price = minPrice;
    if (maxPrice) params.max_price = maxPrice;
    if (selectedThemes.length > 0) params.theme_id = selectedThemes.join(",");
    if (showPromoOnly) params.discount_id = "2";
    // if (sortOrder) params.sort_order = sortOrder;
    if (sortField) params.sort = sortField;
    if (sortDirection) params.order = sortDirection;
    return params;
  }

  // # REQUEST API PER OTTENERE I PRODOTTI FILTRATI
  async function requestAPIFiltered(params) {
    try {
      const response = await axios.get("http://localhost:3000/sets", {
        params: params,
      });
      const { data, totalPages } = response.data;
      setProductsList(data);
      setTotalPage(totalPages);
    } catch (error) {
      console.error("Errore durante la chiamata API:", error);
    }
  }

  // # CAMBIO PAGINA
  function handlePageChange(newPage) {
    setCurrentPage(newPage);
    const params = setParams();
    params.page = newPage;
    requestAPIFiltered(params);
  }

  // # RENDER PAGINATION
  const paginationItems = [];
  for (let number = 1; number <= totalPage; number++) {
    paginationItems.push(
      <Pagination.Item
        key={number}
        active={number === currentPage}
        onClick={() => handlePageChange(number)}
      >
        {number}
      </Pagination.Item>
    );
  }

  // # RESET FILTRI
  function handleResetFilters() {
    setInputValue("");
    setMinPrice("");
    setMaxPrice("");
    setSelectedThemes([]);
    setCurrentPage(1);
    setAlert("");
    setShowPromoOnly(false);
    // setSortOrder("");
    setSortField("");
    setSortDirection("");

    setSearchParams({});

    // Richiesta senza filtri
    requestAPIFiltered({
      page: 1,
      limit: productsPerPage,
    });
  }

  return (
    <>
      <div className="container py-5">
        <h2 className="fw-bold text-center mb-5">Lista Prodotti</h2>

        <div className="row">
          {/* COLONNA SINISTRA - FILTRI DESKTOP */}
          <div className="col-lg-3 mb-4 d-none d-lg-block">
            <div className="border rounded p-3 shadow-sm bg-light">
              <div className="col-md-12 mb-4">
                <div className="border rounded p-3 shadow-sm bg-light">
                  <h5 className="fw-semibold mb-3">
                    Aggiungi i campi alla tua Ricerca:
                  </h5>
                  {alert && (
                    <div
                      className="alert alert-danger text-center p-2"
                      role="alert"
                    >
                      {alert}
                    </div>
                  )}

                  <form onSubmit={handleFilterSubmit}>
                    {/* RICERCA */}

                    {/* ORDINAMENTO FILTRO */}
                    <div className="mb-3">
                      <label className="form-label fw-semibold">
                        Ordina per campo
                      </label>
                      <select
                        className="form-select"
                        value={sortField}
                        onChange={(e) => setSortField(e.target.value)}
                      >
                        <option value="">-- Seleziona campo --</option>
                        <option value="price">Prezzo</option>
                        <option value="year">Anno</option>
                        <option value="name">Nome</option>
                      </select>
                    </div>

                    <div className="mb-4">
                      <label className="form-label fw-semibold">
                        Direzione
                      </label>
                      <select
                        className="form-select"
                        value={sortDirection}
                        onChange={(e) => setSortDirection(e.target.value)}
                      >
                        <option value="">-- Seleziona direzione --</option>
                        <option value="asc">Crescente</option>
                        <option value="desc">Decrescente</option>
                      </select>
                    </div>

                    <div className="mb-4">
                      <label className="form-label fw-semibold">Cerca</label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Cerca un set LEGO"
                        value={inputValue}
                        onChange={handleFilterChange}
                      />
                    </div>

                    {/* PREZZO */}
                    <div className="mb-4">
                      <label className="form-label fw-semibold">Prezzo</label>
                      <div className="row">
                        <div className="col">
                          <input
                            type="number"
                            className="form-control"
                            placeholder="Min €"
                            value={minPrice}
                            onChange={handleSelectedPriceMin}
                          />
                        </div>
                        <div className="col">
                          <input
                            type="number"
                            className="form-control"
                            placeholder="Max €"
                            value={maxPrice}
                            onChange={handleSelectedPriceMax}
                          />
                        </div>
                      </div>
                    </div>
                    <div className="form-check mt-3 mb-3 pb-3 border-bottom">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        id="promoOnly"
                        checked={showPromoOnly}
                        onChange={(e) => setShowPromoOnly(e.target.checked)}
                      />
                      <label
                        className="form-check-label fw-bold"
                        htmlFor="promoOnly"
                      >
                        Prodotti in promozione
                      </label>
                    </div>

                    {/* TEMI */}
                    {themesList.map((theme) => (
                      <div className="form-check" key={theme.id}>
                        <input
                          type="checkbox"
                          className="form-check-input"
                          id={`theme-${theme.id}`}
                          checked={selectedThemes.includes(theme.id)}
                          onChange={(e) => handleSelectedTheme(e, theme.id)}
                        />
                        <label
                          htmlFor={`theme-${theme.id}`}
                          className="form-check-label"
                        >
                          {theme.title}
                        </label>
                      </div>
                    ))}

                    {/* BOTTONE FILTRA */}
                    <div className="d-grid mt-3">
                      <button type="submit" className="btn btn-warning">
                        Applica Filtri
                      </button>
                    </div>

                    {/* BOTTONE RESET */}
                    <div className="d-grid mt-2">
                      <button
                        type="button"
                        className="btn btn-outline-secondary"
                        onClick={handleResetFilters}
                      >
                        Reset Filtri
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>

          {/* COLONNA SINISTRA - FILTRI MOBILE */}

          <div
            className="offcanvas offcanvas-start"
            tabIndex="-1"
            id="offcanvasFilters"
            aria-labelledby="offcanvasFiltersLabel"
          >
            <div className="offcanvas-header">
              <h5 className="offcanvas-title" id="offcanvasFiltersLabel">
                Filtri
              </h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="offcanvas"
                aria-label="Close"
              ></button>
            </div>
            <div className="offcanvas-body">
              {/* Contenuto filtri */}
              <div className="border rounded p-3 shadow-sm bg-light">
                <div className="col-md-12 mb-4">
                  <div className="border rounded p-3 shadow-sm bg-light">
                    <h5 className="fw-semibold mb-3">
                      Aggiungi i campi alla tua Ricerca:
                    </h5>
                    {alert && (
                      <div
                        className="alert alert-danger text-center p-2"
                        role="alert"
                      >
                        {alert}
                      </div>
                    )}

                    <form onSubmit={handleFilterSubmit}>
                      {/* RICERCA */}

                      {/* CAMPO ORDINAMENTO */}
                      <div className="mb-3">
                        <label className="form-label fw-semibold">
                          Ordina per campo
                        </label>
                        <select
                          className="form-select"
                          value={sortField}
                          onChange={(e) => setSortField(e.target.value)}
                        >
                          <option value="">-- Seleziona campo --</option>
                          <option value="price">Prezzo</option>
                          <option value="year">Anno</option>
                          <option value="name">Nome</option>
                        </select>
                      </div>

                      {/* DIREZIONE */}
                      <div className="mb-4">
                        <label className="form-label fw-semibold">
                          Direzione
                        </label>
                        <select
                          className="form-select"
                          value={sortDirection}
                          onChange={(e) => setSortDirection(e.target.value)}
                        >
                          <option value="">-- Seleziona direzione --</option>
                          <option value="asc">Crescente</option>
                          <option value="desc">Decrescente</option>
                        </select>
                      </div>

                      <div className="mb-4">
                        <label className="form-label fw-semibold">Cerca</label>
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Cerca un set LEGO"
                          value={inputValue}
                          onChange={handleFilterChange}
                        />
                      </div>

                      {/* PREZZO */}
                      <div className="mb-4">
                        <label className="form-label fw-semibold">Prezzo</label>
                        <div className="row">
                          <div className="col">
                            <input
                              type="number"
                              className="form-control"
                              placeholder="Min €"
                              value={minPrice}
                              onChange={handleSelectedPriceMin}
                            />
                          </div>
                          <div className="col">
                            <input
                              type="number"
                              className="form-control"
                              placeholder="Max €"
                              value={maxPrice}
                              onChange={handleSelectedPriceMax}
                            />
                          </div>
                        </div>
                      </div>
                      <div className="form-check mt-3 mb-3 pb-3 border-bottom">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          id="promoOnly"
                          checked={showPromoOnly}
                          onChange={(e) => setShowPromoOnly(e.target.checked)}
                        />
                        <label
                          className="form-check-label fw-bold"
                          htmlFor="promoOnly"
                        >
                          Prodotti in promozione
                        </label>
                      </div>

                      {/* TEMI */}
                      {themesList.map((theme) => (
                        <div className="form-check" key={theme.id}>
                          <input
                            type="checkbox"
                            className="form-check-input"
                            id={`theme-${theme.id}`}
                            checked={selectedThemes.includes(theme.id)}
                            onChange={(e) => handleSelectedTheme(e, theme.id)}
                          />
                          <label
                            htmlFor={`theme-${theme.id}`}
                            className="form-check-label"
                          >
                            {theme.title}
                          </label>
                        </div>
                      ))}

                      {/* BOTTONE FILTRA */}
                      <div className="d-grid mt-3">
                        <button type="submit" className="btn btn-warning">
                          Applica Filtri
                        </button>
                      </div>

                      {/* BOTTONE RESET */}
                      <div className="d-grid mt-2">
                        <button
                          type="button"
                          className="btn btn-outline-secondary"
                          onClick={handleResetFilters}
                        >
                          Reset Filtri
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* COLONNA DESTRA - PRODOTTI */}
          <div className="col-md-9">
            <div className="">
              {/* SELECT NUMERI PER PAGINA */}
              <div className=" d-flex justify-content-between mb-3">
                <div className="d-lg-none">
                  <button
                    className="btn btn-primary"
                    type="button"
                    data-bs-toggle="offcanvas"
                    data-bs-target="#offcanvasFilters"
                    aria-controls="offcanvasFilters"
                  >
                    Filtri
                  </button>
                </div>
                <div className="d-flex align-items-center">
                  <label className="me-2 fw-semibold">Vedi:</label>
                  <select
                    className="form-select w-auto"
                    value={productsPerPage}
                    onChange={(e) => {
                      const value = parseInt(e.target.value);
                      setProductsPerPage(value);
                    }}
                  >
                    <option value={12}>12</option>
                    <option value={20}>20</option>
                    <option value={40}>40</option>
                    <option value={60}>60</option>
                  </select>
                </div>
              </div>
            </div>

            {/* GRIGLIA PRODOTTI */}
            {productsList && <ProductGrid products={productsList} />}
            {productsList.length === 0 && <h4>Nessun risultato</h4>}

            {/* PAGINAZIONE */}
            {totalPage > 1 && (
              <div className="d-flex justify-content-center mt-4">
                <Pagination className="yellow-pagination">
                  <Pagination.Prev
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                  />
                  {paginationItems}
                  <Pagination.Next
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage === totalPage}
                  />
                </Pagination>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
