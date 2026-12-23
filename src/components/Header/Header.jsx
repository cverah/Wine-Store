import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import { FaWhatsapp } from "react-icons/fa";
import Logo from "./Logo";
import ItemMenu from "./ItemMenu";
import HeaderMobile from "./HeaderMobile";
import { generalWhatsAppUrl } from "../../url_whatsapp";

const Header = () => {
  const [openMenuMobile, setOpenMenuMobile] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setOpenMenuMobile(false);
  }, [pathname]);

  useEffect(() => {
    if (!openMenuMobile) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setOpenMenuMobile(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [openMenuMobile]);

  const toggleMenu = () => setOpenMenuMobile((isOpen) => !isOpen);
  const closeMenu = () => setOpenMenuMobile(false);

  return (
    <header className="safe-top sticky top-0 z-40 border-b border-sand/70 bg-cream">
      <div className="container-page">
        <div className="flex h-16 items-center justify-between gap-3">
          <Logo />

          <div className="flex items-center gap-2">
            <ItemMenu />
            <a
              href={generalWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden min-h-[44px] items-center gap-2 rounded-full bg-wine px-4 text-sm font-semibold text-cream transition-colors duration-200 hover:bg-wine-dark lg:inline-flex"
            >
              <FaWhatsapp aria-hidden="true" className="h-5 w-5" />
              Consultar por WhatsApp
            </a>
            <button
              type="button"
              onClick={toggleMenu}
              aria-expanded={openMenuMobile}
              aria-controls="mobile-menu"
              aria-label={openMenuMobile ? "Cerrar menú" : "Abrir menú"}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-wine/20 text-wine transition-colors duration-200 hover:bg-cream-dark md:hidden"
            >
              {openMenuMobile ? (
                <CloseIcon aria-hidden="true" />
              ) : (
                <MenuIcon aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      <HeaderMobile isOpen={openMenuMobile} onClose={closeMenu} />
    </header>
  );
};

export default Header;
