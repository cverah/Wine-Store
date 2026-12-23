import { Link } from "react-router-dom";
import { FaWhatsapp } from "react-icons/fa";
import { generalWhatsAppUrl } from "../../url_whatsapp";
import WineSlider from "./WineSlider";

const Hero = () => {
  return (
    <section className="relative overflow-hidden pb-12 pt-10 sm:pb-16 sm:pt-14 lg:pb-20 lg:pt-16">
      <div className="container-page">
        <div className="grid min-w-0 grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="hero-entry min-w-0 lg:col-span-6 xl:col-span-5">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-gold/40 bg-cream-soft px-4 py-1.5 text-xs font-medium text-earth">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-gold" />
              Ica, Perú
            </p>
            <h1 className="font-display text-4xl font-bold leading-[1.1] tracking-tight text-ink sm:text-5xl xl:text-[3.5rem]">
              Vinos de Ica, directo de la vitivinícola Gilberto Rojas
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-mist sm:text-lg">
              Venta de vinos al por mayor y menor directamente desde Ica, Perú.
              Contamos con vino semiseco, vino especial blanco, vino dulce,
              maracuyá, higo y rosé en tamaño normal, damajuana y mamajuana,
              entre otros gustos y sabores.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link to="/catalogo" className="btn-primary px-6">
                Explorar catálogo
              </Link>
              <a
                href={generalWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline px-6"
              >
                <FaWhatsapp aria-hidden="true" className="h-5 w-5" />
                Consultar por WhatsApp
              </a>
            </div>
            <p className="mt-5 text-sm text-mist">
              Consultas y coordinación por WhatsApp.
            </p>
          </div>

          <div className="hero-entry-delay min-w-0 lg:col-span-6 xl:col-span-7">
            <WineSlider />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
