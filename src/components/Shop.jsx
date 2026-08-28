import { useState } from "react";
import ProductCard from "./ProductCard";

const products = [
  {
    id: 1,
    name: "Essential Linen Shirt",
    category: "Men",
    price: 59,
    image:
      "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 2,
    name: "Satin Evening Dress",
    category: "Women",
    price: 129,
    image:
      "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 3,
    name: "Minimal Leather Bag",
    category: "Accessories",
    price: 89,
    image:
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 4,
    name: "Classic Tailored Blazer",
    category: "Men",
    price: 149,
    image:
      "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 5,
    name: "Silk Wrap Top",
    category: "Women",
    price: 79,
    image:
      "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 6,
    name: "Aviator Sunglasses",
    category: "Accessories",
    price: 49,
    image:
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=900&q=85",
  },
];

function Shop({ addToCart }) {
  const [filter, setFilter] = useState("All");

  const filters = [
    "All",
    "Women",
    "Men",
    "Accessories",
  ];

  const filteredProducts =
    filter === "All"
      ? products
      : products.filter(
          (product) =>
            product.category === filter
        );

  return (
    <section
      id="shop"
      className="mx-auto max-w-7xl px-5 py-24 lg:px-8"
    >

      <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">

        <div>

          <p className="mb-3 text-xs font-semibold tracking-[0.25em]">
            CURATED FOR YOU
          </p>

          <h2 className="text-4xl font-medium tracking-tight">
            New arrivals
          </h2>

        </div>

        <div className="flex gap-5 overflow-x-auto">

          {filters.map((filterName) => (
            <button
              key={filterName}
              onClick={() =>
                setFilter(filterName)
              }
              className={`whitespace-nowrap border-b pb-2 text-sm ${
                filter === filterName
                  ? "border-black text-black"
                  : "border-transparent text-gray-400"
              }`}
            >
              {filterName}
            </button>
          ))}

        </div>

      </div>

      <div className="grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">

        {filteredProducts.map(
          (product) => (
            <ProductCard
              key={product.id}
              product={product}
              addToCart={addToCart}
            />
          )
        )}

      </div>

    </section>
  );
}

export default Shop;