import { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import {
  A11y,
  Autoplay,
  Keyboard,
  Navigation,
  Pagination,
} from "swiper/modules";
import { FaPause, FaPlay } from "react-icons/fa";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "./wineSlider.css";
import { usePrefersReducedMotion } from "../../utils/usePrefersReducedMotion";
import { getOptimizedImageUrl } from "../../utils/images";

const IMAGES = [
  "https://res.cloudinary.com/dvxvdktvr/image/upload/v1702941596/samples/Wine-Store/slider/yvgfabipdmtnvwirkknd.webp",
  "https://res.cloudinary.com/dvxvdktvr/image/upload/v1702941596/samples/Wine-Store/slider/jddwqifsooebxxkhkgpk.webp",
  "https://res.cloudinary.com/dvxvdktvr/image/upload/v1702941596/samples/Wine-Store/slider/zd5tbvgw3o8rnaaal1hl.webp",
  "https://res.cloudinary.com/dvxvdktvr/image/upload/v1702941596/samples/Wine-Store/slider/xgcubey26zokzzan5lnr.webp",
  "https://res.cloudinary.com/dvxvdktvr/image/upload/v1702941596/samples/Wine-Store/slider/iszb1xwubo2fhvnjkkhc.webp",
  "https://res.cloudinary.com/dvxvdktvr/image/upload/v1702941597/samples/Wine-Store/slider/hwgotkpexvowsjoyjfig.webp",
  "https://res.cloudinary.com/dvxvdktvr/image/upload/v1702941597/samples/Wine-Store/slider/ebkhyfyhnvhdvulxqqvl.webp",
  "https://res.cloudinary.com/dvxvdktvr/image/upload/v1702941597/samples/Wine-Store/slider/lmaczupodtdnpitych73.webp",
];

const WineSlider = () => {
  const swiperRef = useRef(null);
  const [isPaused, setIsPaused] = useState(false);
  const prefersReducedMotion = usePrefersReducedMotion();
  const autoplayEnabled = !prefersReducedMotion && !isPaused;

  const stopForFocus = () => {
    if (autoplayEnabled) swiperRef.current?.autoplay?.stop();
  };

  const resumeAfterBlur = (event) => {
    if (autoplayEnabled && !event.currentTarget.contains(event.relatedTarget)) {
      swiperRef.current?.autoplay?.start();
    }
  };

  return (
    <div
      className="relative w-full min-w-0"
      onFocus={stopForFocus}
      onBlur={resumeAfterBlur}
    >
      <div
        aria-hidden="true"
        className="absolute -bottom-4 -left-3 -right-3 top-8 rounded-[2rem] border border-gold/30 bg-wine/[0.04]"
      />
      <div className="relative overflow-hidden rounded-[1.75rem] border border-sand bg-cream-soft p-2 shadow-card">
        <Swiper
          modules={[A11y, Autoplay, Keyboard, Navigation, Pagination]}
          spaceBetween={0}
          slidesPerView={1}
          loop
          keyboard={{ enabled: true, onlyInViewport: true }}
          a11y={{
            enabled: true,
            prevSlideMessage: "Imagen anterior",
            nextSlideMessage: "Imagen siguiente",
            paginationBulletMessage: "Ir a la imagen {{index}}",
          }}
          autoplay={
            autoplayEnabled
              ? { delay: 4500, disableOnInteraction: false, pauseOnMouseEnter: true }
              : false
          }
          pagination={{ clickable: true }}
          navigation
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          className="wine-swiper"
        >
          {IMAGES.map((imageUrl, index) => (
            <SwiperSlide key={imageUrl}>
              <div className="aspect-[4/3] w-full overflow-hidden rounded-[1.35rem] bg-cream-dark">
                <img
                  src={getOptimizedImageUrl(imageUrl, 900)}
                  alt={`Botellas de vinos de Vinos Abancay, imagen ${index + 1}`}
                  className="h-full w-full object-cover"
                  width="900"
                  height="675"
                  loading={index === 0 ? "eager" : "lazy"}
                  decoding="async"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {!prefersReducedMotion && (
          <button
            type="button"
            onClick={() => setIsPaused((paused) => !paused)}
            aria-label={isPaused ? "Reanudar presentación" : "Pausar presentación"}
            className="absolute right-5 top-5 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-cream-soft/95 text-wine shadow-soft transition-colors duration-200 hover:bg-cream-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
          >
            {isPaused ? (
              <FaPlay aria-hidden="true" className="h-4 w-4" />
            ) : (
              <FaPause aria-hidden="true" className="h-4 w-4" />
            )}
          </button>
        )}
      </div>
    </div>
  );
};

export default WineSlider;
