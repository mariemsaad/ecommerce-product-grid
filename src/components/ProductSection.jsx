import products from "../data/product.js";
import ProductCard from "./ProductCard.jsx";

function ProductSection() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-12">

      {/* Section title */}
      <div className="mb-10">
        <p className="text-sm font-semibold tracking-widest text-gray-500 uppercase">
          Discover our collection
        </p>

        <h2 className="mt-2 text-4xl font-bold text-gray-900">
          Featured Products
        </h2>

        <p className="mt-3 text-gray-500">
          Find the best products at the best prices.
        </p>
      </div>

      {/* Product grid */}
      {products.length === 0 ? (
        <p className="text-center text-gray-500 py-10">
          No products available.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default ProductSection;