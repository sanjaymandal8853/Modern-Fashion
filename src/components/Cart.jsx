function Cart({
  cart,
  setCartOpen,
  removeFromCart,
}) {
  const total = cart.reduce(
    (sum, product) =>
      sum + product.price,
    0
  );

  return (
    <div
      className="fixed inset-0 z-[100] bg-black/40"
      onClick={() => setCartOpen(false)}
    >

      <aside
        onClick={(event) =>
          event.stopPropagation()
        }
        className="ml-auto flex h-full w-full max-w-md flex-col bg-white p-6"
      >

        <div className="flex items-center justify-between border-b pb-5">

          <h2 className="text-2xl font-medium">
            Your bag
          </h2>

          <button
            className="text-3xl"
            onClick={() =>
              setCartOpen(false)
            }
          >
            ×
          </button>

        </div>

        {cart.length === 0 ? (
          <div className="flex flex-1 items-center justify-center text-gray-500">
            Your bag is empty.
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto">

              {cart.map(
                (product, index) => (
                  <div
                    key={`${product.id}-${index}`}
                    className="flex gap-4 border-b py-5"
                  >

                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-24 w-20 object-cover"
                    />

                    <div className="flex-1">

                      <h3 className="text-sm">
                        {product.name}
                      </h3>

                      <p className="mt-2 text-sm">
                        ${product.price}
                      </p>

                      <button
                        onClick={() =>
                          removeFromCart(index)
                        }
                        className="mt-3 text-xs underline"
                      >
                        Remove
                      </button>

                    </div>

                  </div>
                )
              )}

            </div>

            <div className="border-t pt-5">

              <div className="mb-5 flex justify-between">
                <span>Total</span>

                <strong>
                  ${total}
                </strong>
              </div>

              <button className="w-full bg-black py-4 text-sm text-white">
                Checkout
              </button>

            </div>

          </>
        )}

      </aside>

    </div>
  );
}

export default Cart;