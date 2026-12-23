import ProductGrid from "../components/Products/ProductGrid";
import { dataWine } from "../data_wine";

export const Catalogue = () => {
  const wines = [...dataWine].sort((a, b) => a.id - b.id);

  return (
    <>
      <section className="border-b border-sand/70 bg-cream-soft/80 py-10 sm:py-14">
        <div className="container-page">
          <h1 className="font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">
            Nuestro catálogo
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-mist sm:text-lg">
            Explora nuestros vinos y consulta directamente por WhatsApp el
            producto y la presentación que te interesen.
          </p>
        </div>
      </section>

      <section
        aria-labelledby="catalog-heading"
        className="pb-16 pt-10 sm:pb-20 sm:pt-12"
      >
        <div className="container-page">
          <h2 id="catalog-heading" className="sr-only">
            Productos del catálogo
          </h2>
          <ProductGrid wines={wines} />
        </div>
      </section>
    </>
  );
};
