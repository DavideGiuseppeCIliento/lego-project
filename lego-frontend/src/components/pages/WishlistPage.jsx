import WishListGrid from "../elements/WishlistGrid";

export default function WishListPage() {
  return (
    <>
      <div className="container pt-5"></div>
      <div className="container pb-5">
        <div className="row">
          <div className="col text-center">
            <WishListGrid />
          </div>
        </div>
      </div>
    </>
  );
}
