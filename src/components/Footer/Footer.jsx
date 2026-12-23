import { Link } from "react-router-dom";
import { FaWhatsapp } from "react-icons/fa";
import NotoGrapes from "../../assets/icons/NotoGrapes.svg";
import Movistar from "../../assets/icons/icono-movistar.svg";
import Bitel from "../../assets/icons/icono-bitel.svg";
import { generalWhatsAppUrl } from "../../url_whatsapp";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 bg-wine-dark text-cream">
      <div className="container-page pb-24 pt-10 sm:pb-10">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10">
          <div>
            <Link
              to="/"
              aria-label="Vinos Abancay, ir al inicio"
              className="inline-flex min-h-[44px] items-center gap-2.5"
            >
              <span
                aria-hidden="true"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-cream/95"
              >
                <img src={NotoGrapes} alt="" className="h-7 w-7" width="28" height="28" />
              </span>
              <span className="font-display text-xl font-bold text-cream">
                Vinos Abancay
              </span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-cream/80">
              Abancay - Apurímac, Perú
            </p>
            <p className="mt-2 text-sm leading-relaxed text-cream/75">
              Venta de vinos al por mayor y menor de la vitivinícola Gilberto
              Rojas, directamente de Ica, Perú.
            </p>
          </div>

          <div>
            <h2 className="font-display text-lg font-semibold text-cream">
              Contáctanos
            </h2>
            <a
              href={generalWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary mt-4 w-full bg-cream text-wine hover:bg-cream-dark sm:w-auto"
            >
              <FaWhatsapp aria-hidden="true" className="h-5 w-5" />
              Consultar por WhatsApp
            </a>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <div className="flex min-h-[44px] items-center gap-2.5">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-cream p-1">
                    <img src={Bitel} alt="" className="h-5 w-5" width="20" height="20" />
                  </span>
                  <a
                    href="tel:+51928646027"
                    className="inline-flex min-h-[44px] items-center text-cream/90 underline-offset-4 transition-colors hover:text-gold-soft hover:underline"
                  >
                    +51 928646027
                  </a>
                </div>
              </li>
              <li>
                <div className="flex min-h-[44px] items-center gap-2.5">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-cream p-1">
                    <img
                      src={Movistar}
                      alt=""
                      className="h-5 w-5"
                      width="20"
                      height="20"
                    />
                  </span>
                  <a
                    href="tel:+51959602455"
                    className="inline-flex min-h-[44px] items-center text-cream/90 underline-offset-4 transition-colors hover:text-gold-soft hover:underline"
                  >
                    +51 959602455
                  </a>
                </div>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-display text-lg font-semibold text-cream">
              Delivery
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-cream/85">
              Se hace servicio delivery
            </p>
            <p className="mt-1 text-sm leading-relaxed text-cream/70">
              (Solo para personas que residen en Abancay - Apurímac)
            </p>
            <Link
              to="/catalogo"
              className="mt-4 inline-flex min-h-[44px] items-center text-sm font-semibold text-gold-soft underline decoration-gold/50 underline-offset-4 transition-colors hover:text-cream"
            >
              Ver catálogo
            </Link>
          </div>
        </div>

        <div className="mt-8 border-t border-cream/15 pt-5 text-center text-xs text-cream/65">
          <p>Copyright {year} - CMVH</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
