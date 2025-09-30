import ProductCard from "./ProductCard";

const dataLego = [
  { id: "5", name: "Lego 1", price: 10.0, image: "pixar-image.png" },
  { id: "6", name: "Lego 2", price: 10.0, image: "pixar-image.png" },
  { id: "7", name: "Lego 3", price: 10.0, image: "pixar-image.png" },
  { id: "8", name: "Lego 4", price: 10.0, image: "pixar-image.png" },
];

export default function ProductGrid({ products }) {
  return (
    <div className="container my-4">
      <div className="row g-4">
        {products.map((product) => (
          <div
            className="col-12 col-sm-6 col-lg-4 col-xl-3 d-flex justify-content-center"
            key={product.id}
          >
            <ProductCard
              id={product.id}
              images={product.images?.[0]}
              name={product.name}
              price={product.price}
              discount_id={product.discount_id}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
