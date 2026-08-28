import { useState } from "react";

function Header({
  cartCount,
  setCartOpen,
}) {
  const [menuOpen, setMenuOpen] =
    useState(false);

  const links = [
    ["Home", "#home"],
    ["Shop", "#shop"],
    ["Collections", "#collections"],
    ["About", "#about"],
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-gray-100 bg-white">

      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">

        {/* Mobile menu */}

        <button
          className="text-2xl md:hidden"
          onClick={() =>
            setMenuOpen(!menuOpen)
          }
        >
          {menuOpen ? "×" : "☰"}
        </button>

        {/* Logo */}

        <a
          href="#home"
          className="text-2xl font-semibold tracking-[0.25em]"
        >
          LUXE<span className="font-serif">.</span>
        </a>

        {/* Desktop navigation */}

        <nav className="hidden gap-8 text-sm md:flex">

          {links.map(([name, url]) => (
            <a
              key={name}
              href={url}
              className="transition hover:text-gray-500"
            >
              {name}
            </a>
          ))}

        </nav>

        {/* Actions */}

        <div className="flex items-center gap-4 text-sm">

          <a
            href="#shop"
            className="text-xl"
          >
            ⌕
          </a>

          <button
            onClick={() =>
              setCartOpen(true)
            }
          >
            Bag ({cartCount})
          </button>

        </div>

      </div>

      {/* Mobile navigation */}

      {menuOpen && (
        <nav className="border-t border-gray-100 bg-white px-5 py-5 md:hidden">

          <div className="flex flex-col gap-5">

            {links.map(([name, url]) => (
              <a
                key={name}
                href={url}
                onClick={() =>
                  setMenuOpen(false)
                }
                className="text-sm"
              >
                {name}
              </a>
            ))}

          </div>

        </nav>
      )}

    </header>
  );
}

export default Header;