function Footer() {
  return (
    <footer className="bg-white">

      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-20 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">

        <div className="sm:col-span-2">

          <a
            href="#home"
            className="text-2xl font-semibold tracking-[0.25em]"
          >
            LUXE<span className="font-serif">.</span>
          </a>

          <p className="mt-4 max-w-xs text-sm text-gray-500">
            Modern fashion for modern living.
          </p>

        </div>

        <div>

          <h3 className="mb-5 text-xs font-semibold uppercase tracking-widest">
            Shop
          </h3>

          <div className="flex flex-col gap-3 text-sm text-gray-500">

            <a href="#shop">Women</a>
            <a href="#shop">Men</a>
            <a href="#shop">Accessories</a>

          </div>

        </div>

        <div>

          <h3 className="mb-5 text-xs font-semibold uppercase tracking-widest">
            Company
          </h3>

          <div className="flex flex-col gap-3 text-sm text-gray-500">

            <a href="#about">About us</a>
            <a href="#home">Shipping</a>
            <a href="#home">Returns</a>
            <a href="#home">Contact</a>

          </div>

        </div>

      </div>

      <div className="border-t px-5 py-6 text-center text-xs text-gray-400">
        © 2026 LUXE. Fashion Store Template.
      </div>

    </footer>
  );
}

export default Footer;