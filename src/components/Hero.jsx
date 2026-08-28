function Hero() {
  return (
    <section
      id="home"
      className="relative h-[calc(100vh-80px)] min-h-[600px] overflow-hidden text-white"
    >

      <img
        src="https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=2000&q=90"
        alt="Fashion collection"
        className="absolute inset-0 h-full w-full object-cover"
      />

      <div className="absolute inset-0 bg-black/45" />

      <div className="relative z-10 mx-auto flex h-full max-w-7xl items-center px-5 lg:px-8">

        <div className="max-w-2xl">

          <p className="mb-5 text-xs font-semibold tracking-[0.25em]">
            NEW SEASON 2026
          </p>

          <h1 className="text-6xl font-medium leading-[0.9] tracking-tight sm:text-7xl md:text-8xl lg:text-[105px]">

            Style that
            <br />

            <span className="font-display italic">
              speaks.
            </span>

          </h1>

          <p className="mt-7 max-w-md text-lg text-white/85">
            Curated essentials designed
            for modern living.
          </p>

          <a
            href="#shop"
            className="mt-8 inline-block bg-white px-7 py-4 text-sm text-black transition hover:bg-gray-200"
          >
            Shop the collection →
          </a>

        </div>

      </div>

    </section>
  );
}

export default Hero;