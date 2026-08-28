const categories = [
  {
    name: "Women",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1000&q=85",
  },
  {
    name: "Men",
    image:
      "https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?auto=format&fit=crop&w=1000&q=85",
  },
  {
    name: "Accessories",
    image:
      "https://images.unsplash.com/photo-1492707892479-7bc8d5a4ee93?auto=format&fit=crop&w=1000&q=85",
  },
];

function Categories() {
  return (
    <section
      id="collections"
      className="mx-auto max-w-7xl px-5 py-24 lg:px-8"
    >

      <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">

        <div>

          <p className="mb-3 text-xs font-semibold tracking-[0.25em]">
            EXPLORE
          </p>

          <h2 className="text-4xl font-medium tracking-tight">
            Shop by category
          </h2>

        </div>

        <a
          href="#shop"
          className="text-sm underline underline-offset-4"
        >
          View all →
        </a>

      </div>

      <div className="grid gap-5 md:grid-cols-3">

        {categories.map((category) => (
          <a
            href="#shop"
            key={category.name}
            className="group relative h-[450px] overflow-hidden"
          >

            <img
              src={category.image}
              alt={category.name}
              className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

            <div className="absolute bottom-7 left-7 text-white">

              <h3 className="text-3xl">
                {category.name}
              </h3>

              <span className="mt-2 block text-sm">
                Discover →
              </span>

            </div>

          </a>
        ))}

      </div>

    </section>
  );
}

export default Categories;