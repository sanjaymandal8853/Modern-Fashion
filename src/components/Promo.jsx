function Promo() {
  return (
    <section className="bg-[#f5f2ec] py-24">

      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 px-5 md:flex-row md:items-center lg:px-8">

        <div>

          <p className="mb-4 text-xs font-semibold tracking-[0.25em]">
            THE LUXE EDIT
          </p>

          <h2 className="font-display text-5xl">
            Less, but better.
          </h2>

          <p className="mt-4 max-w-lg text-gray-600">
            Timeless pieces. Thoughtful details.
            A wardrobe built to last.
          </p>

        </div>

        <a
          href="#shop"
          className="w-fit bg-black px-7 py-4 text-sm text-white"
        >
          Explore the edit →
        </a>

      </div>

    </section>
  );
}

export default Promo;