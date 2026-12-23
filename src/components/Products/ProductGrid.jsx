import PropTypes from "prop-types";
import { useState } from "react";
import ProductCard from "./ProductCard";
import ProductModal from "../ProductModal/ProductModal";

const ProductGrid = ({ wines }) => {
  const [selectedWine, setSelectedWine] = useState(null);

  const handleOpenDetails = (idWine) => {
    const wine = wines.find((item) => item.id === idWine) ?? null;
    setSelectedWine(wine);
  };

  const handleCloseDetails = () => setSelectedWine(null);

  return (
    <>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
        {wines.map((wine, index) => (
          <ProductCard
            key={wine.id}
            wine={wine}
            onOpenDetails={handleOpenDetails}
            priority={index < 4}
          />
        ))}
      </div>

      <ProductModal
        open={Boolean(selectedWine)}
        handleClose={handleCloseDetails}
        wine={selectedWine}
      />
    </>
  );
};

ProductGrid.propTypes = {
  wines: PropTypes.array.isRequired,
};

export default ProductGrid;
