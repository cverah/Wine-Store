import { FaWhatsapp } from "react-icons/fa";
import PlaceOutlinedIcon from "@mui/icons-material/PlaceOutlined";
import LocalPhoneOutlinedIcon from "@mui/icons-material/LocalPhoneOutlined";
import DeliveryDiningOutlinedIcon from "@mui/icons-material/DeliveryDiningOutlined";
import { generalWhatsAppUrl } from "../../url_whatsapp";
import Bitel from "../../assets/icons/icono-bitel.svg";
import Movistar from "../../assets/icons/icono-movistar.svg";

const ContactInfo = () => {
  return (
    <aside
      aria-labelledby="contacto-directo-heading"
      className="min-w-0 rounded-2xl bg-wine-dark p-6 text-cream shadow-card sm:p-7"
    >
      <h2
        id="contacto-directo-heading"
        className="font-display text-2xl font-bold"
      >
        Contacto directo
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-cream/80">
        La forma más rápida de consultar por nuestros vinos es por WhatsApp.
      </p>

      <a
        href={generalWhatsAppUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-5 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-cream px-5 py-2.5 text-sm font-semibold text-wine transition-colors duration-200 hover:bg-cream-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-wine-dark"
      >
        <FaWhatsapp aria-hidden="true" className="h-5 w-5" />
        Escribir por WhatsApp
      </a>

      <ul className="mt-6 space-y-4 text-sm">
        <li className="flex items-start gap-3">
          <PlaceOutlinedIcon
            aria-hidden="true"
            fontSize="small"
            className="mt-0.5 shrink-0 text-gold-soft"
          />
          <div>
            <p className="font-semibold text-cream">Ubicación</p>
            <p className="mt-0.5 text-cream/80">Abancay - Apurímac, Perú</p>
          </div>
        </li>

        <li className="flex items-start gap-3">
          <LocalPhoneOutlinedIcon
            aria-hidden="true"
            fontSize="small"
            className="mt-0.5 shrink-0 text-gold-soft"
          />
          <div className="flex-1">
            <p className="font-semibold text-cream">Teléfonos</p>
            <div className="mt-1 space-y-1">
              <div className="flex items-center gap-2">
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
              <div className="flex items-center gap-2">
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
            </div>
          </div>
        </li>

        <li className="flex items-start gap-3">
          <DeliveryDiningOutlinedIcon
            aria-hidden="true"
            fontSize="small"
            className="mt-0.5 shrink-0 text-gold-soft"
          />
          <div>
            <p className="font-semibold text-cream">Delivery</p>
            <p className="mt-0.5 text-cream/80">Se hace servicio delivery</p>
            <p className="text-cream/65">
              (Solo para personas que residen en Abancay - Apurímac)
            </p>
          </div>
        </li>
      </ul>
    </aside>
  );
};

export default ContactInfo;
