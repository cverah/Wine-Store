import PropTypes from "prop-types";
import { FaStar, FaWhatsapp } from "react-icons/fa";
import { getOptimizedImageUrl } from "../../utils/images";
import { productWhatsAppUrl } from "../../url_whatsapp";

const ProductCard = ({ wine, onOpenDetails, priority = false }) => {
  const hasBox = Boolean(wine.box?.price_box && wine.box?.quantity);

  return (
    <article className="card-interactive flex h-full flex-col overflow-hidden rounded-2xl border border-sand/70 bg-cream-soft shadow-soft">
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-start justify-between gap-2 sm:min-h-[2.5rem]">
          <span className="inline-flex max-w-[75%] items-center rounded-full bg-cream-dark px-3 py-1 text-xs font-medium leading-snug text-earth">
            {wine.type}
          </span>
          <span
            className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-wine"
            aria-label={`Calificación: ${wine.qualification}`}
          >
            <FaStar aria-hidden="true" className="h-3.5 w-3.5 text-gold" />
            {Number(wine.qualification).toFixed(1)}
          </span>
        </div>

        <div className="my-4 flex h-64 w-full items-center justify-center overflow-hidden rounded-xl bg-gradient-to-b from-cream to-cream-dark/70 p-3 sm:h-auto sm:aspect-[4/5]">
          <img
            src={getOptimizedImageUrl(wine.url_picture, 600)}
            alt={wine.name}
            className="card-image h-full w-full object-contain"
            width="480"
            height="600"
            loading={priority ? "eager" : "lazy"}
            decoding="async"
          />
        </div>

        <h3 className="font-display text-xl font-semibold leading-snug text-ink sm:min-h-[2.75em]">
          {wine.name}
        </h3>
        <p className="mt-1 text-sm text-mist">
          {wine.size} · {wine.content}
        </p>

        <div className="mt-4 flex-1 space-y-2 border-t border-sand/70 pt-4">
          <div className="flex items-baseline justify-between gap-3">
            <span className="text-sm text-mist">
              Unidad <span className="text-xs">({wine.content})</span>
            </span>
            <span className="text-xl font-bold tabular-nums text-wine">
              {wine.price_unit}
            </span>
          </div>

          {hasBox ? (
            <div className="flex items-baseline justify-between gap-3 rounded-xl bg-cream-dark/70 px-3 py-2">
              <span className="text-sm text-earth">
                Caja <span className="text-xs">({wine.box.quantity} uds.)</span>
              </span>
              <span className="text-base font-semibold tabular-nums text-ink">
                {wine.box.price_box}
              </span>
            </div>
          ) : (
            <p className="rounded-xl bg-cream-dark/70 px-3 py-2 text-sm font-medium text-earth">
              Solo se vende por unidad
            </p>
          )}
        </div>

        <div className="mt-5 flex flex-col gap-2">
          <a
            href={productWhatsAppUrl(wine)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary w-full whitespace-nowrap px-3 text-[13px]"
          >
            <FaWhatsapp aria-hidden="true" className="h-5 w-5" />
            Consultar por WhatsApp
          </a>
          <button
            type="button"
            onClick={() => onOpenDetails(wine.id)}
            className="btn-outline w-full"
          >
            Ver detalles
          </button>
        </div>
      </div>
    </article>
  );
};

ProductCard.propTypes = {
  wine: PropTypes.object.isRequired,
  onOpenDetails: PropTypes.func.isRequired,
  priority: PropTypes.bool,
};

export default ProductCard;
