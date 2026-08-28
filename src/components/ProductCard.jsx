function ProductCard({ product, addToCart, buyNow }) {
  return (
    <article className="group">
      <div className="relative h-[420px] overflow-hidden bg-gray-100">

        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />

        {/* Wishlist */}
        <button
          className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white text-xl shadow"
          aria-label="Wishlist"
        >
          ♡
        </button>

        {/* Buttons */}
        <div className="absolute bottom-0 left-0 right-0 flex translate-y-full transition duration-300 group-hover:translate-y-0">

          <button
            onClick={() => addToCart(product)}
            className="flex-1 bg-white py-4 text-sm font-medium text-black hover:bg-gray-100"
          >
            Add to Bag
          </button>

          <button
            onClick={() => buyNow(product)}
            className="flex-1 bg-black py-4 text-sm font-medium text-white hover:bg-gray-800"
          >
            Buy Now
          </button>

        </div>
      </div>

      <div className="flex justify-between gap-4 pt-4">

        <div>
          <h3 className="text-sm font-medium">
            {product.name}
          </h3>

          <p className="mt-1 text-xs text-gray-500">
            {product.category}
          </p>
        </div>

        <strong className="text-sm">
          ${product.price}
        </strong>

      </div>
    </article>
  );
}

export default ProductCard;