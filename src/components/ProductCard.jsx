function ProductCard({ product }) {
  return (
    <article className="group overflow-hidden rounded-2xl bg-white border border-gray-200 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">

      {/* Product image */}
      <div className="relative bg-gray-100 p-6">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-48 object-contain transition-transform duration-300 group-hover:scale-110"
        />

        {/* Sale badge */}
        {product.onSale && (
          <span className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full">
            SALE
          </span>
        )}

        {/* Out of stock badge */}
        {!product.inStock && (
          <span className="absolute top-3 right-3 bg-gray-800 text-white text-xs font-bold px-3 py-1 rounded-full">
            OUT OF STOCK
          </span>
        )}
      </div>

      {/* Product information */}
      <div className="p-5">
        <h3 className="text-lg font-semibold text-gray-900">
          {product.name}
        </h3>

        <p className="mt-2 text-2xl font-bold text-gray-900">
          {product.price.toFixed(2)} MAD
        </p>

        <p
          className={`mt-3 text-sm font-medium ${
            product.inStock ? "text-green-600" : "text-red-500"
          }`}
        >
          {product.inStock ? "● In stock" : "● Unavailable"}
        </p>
      </div>
    </article>
  );
}

export default ProductCard;