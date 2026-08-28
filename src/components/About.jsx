function About() {
  return (
    <section
      id="about"
      className="mx-auto grid max-w-7xl gap-12 px-5 py-28 md:grid-cols-2 lg:px-8"
    >

      <div>

        <p className="mb-4 text-xs font-semibold tracking-[0.25em]">
          OUR PHILOSOPHY
        </p>

        <h2 className="text-4xl font-medium leading-tight sm:text-5xl">

          Fashion should feel
          <br />

          <span className="font-display italic">
            effortless.
          </span>

        </h2>

      </div>

      <div>

        <p className="max-w-xl text-lg leading-8 text-gray-600">
          We believe great style begins with
          exceptional essentials. LUXE brings
          together considered silhouettes,
          premium textures and modern design
          for everyday confidence.
        </p>

        <a
          href="#shop"
          className="mt-7 inline-block border-b border-black pb-1 text-sm"
        >
          Discover LUXE →
        </a>

      </div>

    </section>
  );
}

export default About;