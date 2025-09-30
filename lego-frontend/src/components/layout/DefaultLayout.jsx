import { Outlet } from "react-router";
import Header from "./Header";
import Footer from "./Footer";

export default function DefaultLayout() {
  return (
    <div className="page-container">
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
