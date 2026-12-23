import { Link } from "react-router-dom";
import ImgLogo from "../../assets/icons/NotoGrapes.svg";

const Logo = () => {
  return (
    <Link
      to="/"
      aria-label="Vinos Abancay, ir al inicio"
      className="flex items-center gap-2.5 rounded-full py-1 pr-2"
    >
      <span
        aria-hidden="true"
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cream-dark/80"
      >
        <img src={ImgLogo} alt="" className="h-7 w-7" width="28" height="28" />
      </span>
      <span className="font-display text-xl font-bold leading-none tracking-tight text-wine sm:text-2xl">
        Vinos Abancay
      </span>
    </Link>
  );
};

export default Logo;
