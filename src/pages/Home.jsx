import { Link } from "react-router-dom";
import Hero from "../components/Hero/Hero";
import ProductGrid from "../components/Products/ProductGrid";
import { dataWine } from "../data_wine";

const Home = () => {
  const featuredWines = [...dataWine]
    .sort((a, b) => b.qualification - a.qualification)
    .slice(0, 5);

  return (
    <>
      <Hero />

      <section aria-labelledby="featured-heading" className="pb-16 sm:pb-20">
        <div className="container-page">
          <div className="mb-6 flex flex-col gap-3 border-b border-sand/80 pb-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2
                id="featured-heading"
                className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl"
              >
                Productos destacados
              </h2>
              <p className="mt-2 text-sm text-mist sm:text-base">
                Los vinos mejor calificados de nuestro catálogo.
              </p>
            </div>
            <Link
              to="/catalogo"
              className="inline-flex min-h-[44px] items-center self-start text-sm font-semibold text-wine underline decoration-gold/60 underline-offset-4 transition-colors hover:text-wine-dark sm:self-auto"
            >
              Ver todo el catálogo
            </Link>
          </div>

          <ProductGrid wines={featuredWines} />
        </div>
      </section>
    </>
  );
};

export default Home;
