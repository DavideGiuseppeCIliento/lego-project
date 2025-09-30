// # IMPORT ROUTER
import { BrowserRouter, Routes, Route } from "react-router-dom";

// # IMPORT  LAYOUT
import DefaultLayout from "./components/layout/DefaultLayout";
// IMPORT LEGO PROVIDER
import { LegoProvider } from "./contexts/SetLegoContext";
import { WishlistProvider } from "./contexts/WishListContext";
import { CartProvider } from "./contexts/CartContext";
import { PromoSetProvider } from "./contexts/PromoSetContext";

// # IMPORT PAGE
import HomePage from "./components/pages/HomePage";
import AboutPage from "./components/pages/AboutPage";
import ShopPage from "./components/pages/ShopPage";
import SetDetailsPage from "./components/pages/SetDetailsPage";
import CheckoutPage from "./components/pages/CheckoutPage";
import WishListPage from "./components/pages/WishlistPage";
import CartPage from "./components/pages/CartPage";
import NotFoundPage from "./components/pages/NotFoundPage";
import ThankyouPage from "./components/pages/ThankyouPage";

// # IMPORT DATA
import pageNav from "./data/pageNav";

// # IMPORT CONTEXT
import ProductProvider from "./components/context/ApiProductsContext";
import { CartTotalProvider } from "./contexts/CartTotalContext";
import { UltimiArriviProvider } from "./contexts/UltimiArriviContext";

function App() {
  return (
    <>
      <LegoProvider>
        <PromoSetProvider>
          <UltimiArriviProvider>
            <CartProvider>
              <WishlistProvider>
                <CartTotalProvider>
                  <BrowserRouter>
                    <Routes>
                      <Route element={<DefaultLayout />}>
                        <Route path={pageNav.HOME} element={<HomePage />} />
                        <Route path={pageNav.ABOUT} element={<AboutPage />} />
                        <Route path={pageNav.SHOP} element={<ShopPage />} />
                        <Route
                          path={pageNav.WISHLIST}
                          element={<WishListPage />}
                        />
                        <Route path={pageNav.CART} element={<CartPage />} />

                        <Route
                          path="/sets/:slug"
                          element={<SetDetailsPage />}
                        />
                        <Route path="/checkout" element={<CheckoutPage />} />
                        <Route path="/thankyou" element={<ThankyouPage />} />

                        {/* Gestione NOTFOUND */}
                        <Route path="*" element={<NotFoundPage />} />
                        <Route path="/sets/*" element={<NotFoundPage />} />
                      </Route>
                    </Routes>
                  </BrowserRouter>
                </CartTotalProvider>
              </WishlistProvider>
            </CartProvider>
          </UltimiArriviProvider>
        </PromoSetProvider>
      </LegoProvider>
    </>
  );
}

export default App;
