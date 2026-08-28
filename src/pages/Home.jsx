import Hero from "../components/Hero";
import Categories from "../components/Categories";
import Shop from "../components/Shop";
import Promo from "../components/Promo";
import About from "../components/About";
import Newsletter from "../components/Newsletter";

function Home({ addToCart }) {
  return (
    <main>
      <Hero />

      <Categories />

      <Shop addToCart={addToCart} />

      <Promo />

      <About />

      <Newsletter />
    </main>
  );
}

export default Home;