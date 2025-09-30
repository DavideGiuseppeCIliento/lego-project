import CartGrid from "../elements/CartGrid";

export default function CartPage() {
  return (
    <>
      <div className="container pt-5"></div>
      <div className="container pb-5">
        <div className="row">
          <div className="col text-center">
            <h3 className="text-warning text-center mb-5">
              Spedizione gratuita con una spesa minima di 50€!
            </h3>
            <CartGrid />
          </div>
        </div>
      </div>
    </>
  );
}
