import PropTypes from "prop-types";
import { NavLink } from "react-router-dom";
import { FaWhatsapp } from "react-icons/fa";
import { generalWhatsAppUrl } from "../../url_whatsapp";

const menuItems = [
  { to: "/", label: "Inicio", end: true },
  { to: "/catalogo", label: "Catálogo" },
  { to: "/contacto", label: "Contacto" },
];

const HeaderMobile = ({ isOpen, onClose }) => {
  return (
    <div
      id="mobile-menu"
      hidden={!isOpen}
      className={`${isOpen ? "mobile-menu-enter" : ""} border-t border-sand/70 bg-cream md:hidden`}
    >
      <nav aria-label="Navegación móvil" className="container-page flex flex-col gap-1 py-4">
        {menuItems.map(({ to, label, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            onClick={onClose}
            className={({ isActive }) =>
              `flex min-h-[44px] items-center rounded-xl px-4 text-base font-medium transition-colors duration-200 ${
                isActive
                  ? "bg-cream-dark text-wine"
                  : "text-ink/80 hover:bg-cream-dark/70 hover:text-wine"
              }`
            }
          >
            {label}
          </NavLink>
        ))}
        <a
          href={generalWhatsAppUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={onClose}
          className="btn-primary mt-3 w-full"
        >
          <FaWhatsapp aria-hidden="true" className="h-5 w-5" />
          Consultar por WhatsApp
        </a>
      </nav>
    </div>
  );
};

HeaderMobile.propTypes = {
  isOpen: PropTypes.bool,
  onClose: PropTypes.func,
};

export default HeaderMobile;
