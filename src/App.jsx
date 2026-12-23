import { lazy, Suspense } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { ThemeProvider } from "@mui/material/styles";
import { theme } from "./theme";
import BackgroundWeb from "./utils/BackgroundWeb";
import GoWhastapp from "./utils/GoWhastapp";
import ScrollToTop from "./utils/ScrollToTop";
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import Home from "./pages/Home";
import { Catalogue } from "./pages/Catalogue";
import { getOptimizedImageUrl } from "./utils/images";

const Contact = lazy(() => import("./pages/Contact"));

const BACKGROUND_IMAGE =
  "https://res.cloudinary.com/dvxvdktvr/image/upload/v1701884219/samples/Wine-Store/pa3cd7p4sbvy8jwniaw1.webp";

function App() {
  const backgroundUrl = getOptimizedImageUrl(BACKGROUND_IMAGE, 1600);

  return (
    <ThemeProvider theme={theme}>
      <div className="relative flex min-h-screen flex-col">
        <BackgroundWeb imagesURL={backgroundUrl} />
        <ScrollToTop />

        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-wine focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-cream"
        >
          Saltar al contenido
        </a>

        <Header />

        <main id="contenido" className="relative z-10 flex-1">
          <Suspense
            fallback={
              <div className="container-page py-16 text-center text-sm text-mist">
                Cargando...
              </div>
            }
          >
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/catalogo" element={<Catalogue />} />
              <Route path="/contacto" element={<Contact />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </main>

        <Footer />
        <GoWhastapp />
      </div>
    </ThemeProvider>
  );
}

export default App;
