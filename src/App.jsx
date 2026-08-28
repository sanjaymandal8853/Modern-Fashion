import { useState } from "react";

import Header from "./components/Header";
import Cart from "./components/Cart";
import Footer from "./components/Footer";
import Home from "./pages/Home";

function App() {
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);

  const addToCart = (product) => {
    setCart((currentCart) => [
      ...currentCart,
      product,
    ]);

    setCartOpen(true);
  };

  const buyNow = (product) => {
    setCart([product]);
    setCartOpen(true);
  };

  const removeFromCart = (index) => {
    setCart((currentCart) =>
      currentCart.filter(
        (_, itemIndex) => itemIndex !== index
      )
    );
  };

  return (
    <>
      <Header
        cartCount={cart.length}
        setCartOpen={setCartOpen}
      />

      <Home
        addToCart={addToCart}
        buyNow={buyNow}
      />

      <Footer />

      {cartOpen && (
        <Cart
          cart={cart}
          setCartOpen={setCartOpen}
          removeFromCart={removeFromCart}
        />
      )}
    </>
  );
}

export default App;