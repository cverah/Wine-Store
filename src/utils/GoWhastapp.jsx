import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { FaWhatsapp } from "react-icons/fa";
import { generalWhatsAppUrl } from "../url_whatsapp";

const SHOW_AFTER_SCROLL = 180;

const GoWhastapp = () => {
  const { pathname } = useLocation();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > SHOW_AFTER_SCROLL);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  if (pathname === "/contacto" || !visible) return null;

  return (
    <a
      href={generalWhatsAppUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Consultar por WhatsApp"
      title="Consultar por WhatsApp"
      className="floating-whatsapp floating-enter fixed z-40 inline-flex h-12 w-12 items-center justify-center rounded-full bg-wine text-cream shadow-float ring-1 ring-gold/50 transition-transform duration-200 hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
    >
      <FaWhatsapp aria-hidden="true" className="h-6 w-6" />
    </a>
  );
};

export default GoWhastapp;
