import { NavLink } from "react-router-dom";

const menuItems = [
  { to: "/", label: "Inicio", end: true },
  { to: "/catalogo", label: "Catálogo" },
  { to: "/contacto", label: "Contacto" },
];

const ItemMenu = () => {
  return (
    <nav aria-label="Navegación principal" className="hidden items-center gap-1 md:flex">
      {menuItems.map(({ to, label, end }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          className={({ isActive }) =>
            `relative inline-flex min-h-[44px] items-center rounded-full px-4 text-sm font-medium transition-colors duration-200 ${
              isActive
                ? "bg-cream-dark text-wine"
                : "text-ink/80 hover:bg-cream-dark/70 hover:text-wine"
            }`
          }
        >
          {({ isActive }) => (
            <>
              {label}
              <span
                aria-hidden="true"
                className={`absolute inset-x-4 bottom-1 h-0.5 rounded-full bg-gold transition-opacity duration-200 ${
                  isActive ? "opacity-100" : "opacity-0"
                }`}
              />
            </>
          )}
        </NavLink>
      ))}
    </nav>
  );
};

export default ItemMenu;
