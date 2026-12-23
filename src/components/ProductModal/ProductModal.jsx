import PropTypes from "prop-types";
import { FaStar, FaWhatsapp } from "react-icons/fa";
import CloseIcon from "@mui/icons-material/Close";
import { Modal } from "@mui/material";
import { getOptimizedImageUrl } from "../../utils/images";
import { productWhatsAppUrl } from "../../url_whatsapp";

const ProductModal = ({ open, handleClose, wine }) => {
  if (!wine) return null;

  const hasBox = Boolean(wine.box?.price_box && wine.box?.quantity);

  return (
    <Modal
      open={open}
      onClose={handleClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      aria-describedby="product-modal-description"
    >
      <div className="modal-scroll fixed left-1/2 top-1/2 flex w-[calc(100%-1.5rem)] max-w-3xl -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-2xl border border-sand bg-cream-soft shadow-card">
        <button
          type="button"
          onClick={handleClose}
          aria-label="Cerrar detalles del producto"
          className="absolute right-3 top-3 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full bg-cream-soft/95 text-earth shadow-soft transition-colors duration-200 hover:bg-cream-dark hover:text-wine focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-cream-soft"
        >
          <CloseIcon aria-hidden="true" />
        </button>

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
          <div className="grid sm:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <div className="relative flex items-center justify-center bg-gradient-to-b from-cream to-cream-dark/80 p-5 sm:p-7">
              <div className="aspect-[4/5] w-full max-w-[240px] overflow-hidden rounded-xl">
                <img
                  src={getOptimizedImageUrl(wine.url_picture, 900)}
                  alt={wine.name}
                  className="h-full w-full object-contain"
                  width="720"
                  height="900"
                  loading="eager"
                  decoding="async"
                />
              </div>
            </div>

            <div className="relative flex flex-col p-5 pt-6 sm:p-7">
              <div className="flex flex-wrap items-center gap-2 pr-12">
                <span className="rounded-full bg-cream-dark px-3 py-1 text-xs font-medium text-earth">
                  {wine.type}
                </span>
                <span
                  className="inline-flex items-center gap-1 text-sm font-semibold text-wine"
                  aria-label={`Calificación: ${wine.qualification}`}
                >
                  <FaStar aria-hidden="true" className="h-3.5 w-3.5 text-gold" />
                  {Number(wine.qualification).toFixed(1)}
                </span>
              </div>

              <h2
                id="product-modal-title"
                className="mt-3 font-display text-2xl font-bold leading-tight text-ink sm:text-3xl"
              >
                {wine.name}
              </h2>
              <p
                id="product-modal-description"
                className="mt-2 text-sm text-mist"
              >
                {wine.size} · {wine.content}
              </p>

              <dl className="mt-5 space-y-3 border-t border-sand/70 pt-4">
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-sm text-mist">
                    Unidad ({wine.content})
                  </dt>
                  <dd className="text-2xl font-bold tabular-nums text-wine">
                    {wine.price_unit}
                  </dd>
                </div>

                {hasBox ? (
                  <div className="flex items-baseline justify-between gap-4 rounded-xl bg-cream-dark/70 px-3 py-2.5">
                    <dt className="text-sm text-earth">
                      Caja ({wine.box.quantity} uds.)
                    </dt>
                    <dd className="text-lg font-semibold tabular-nums text-ink">
                      {wine.box.price_box}
                    </dd>
                  </div>
                ) : (
                  <div className="rounded-xl bg-cream-dark/70 px-3 py-2.5">
                    <dt className="sr-only">Caja</dt>
                    <dd className="text-sm font-medium text-earth">
                      Esta bebida solo se vende por unidad.
                    </dd>
                  </div>
                )}
              </dl>

              <div className="mt-5 flex flex-col gap-2">
                <a
                  href={productWhatsAppUrl(wine)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary w-full"
                >
                  <FaWhatsapp aria-hidden="true" className="h-5 w-5" />
                  Consultar por WhatsApp
                </a>
                <a
                  href={productWhatsAppUrl(wine, { box: true })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline w-full"
                >
                  {hasBox
                    ? `Consultar por caja (${wine.box.quantity} uds.)`
                    : "Consultar al por mayor"}
                </a>
              </div>

              <button
                type="button"
                onClick={handleClose}
                className="btn-outline mt-3 w-full sm:hidden"
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
};

ProductModal.propTypes = {
  open: PropTypes.bool,
  handleClose: PropTypes.func,
  wine: PropTypes.object,
};

export default ProductModal;
