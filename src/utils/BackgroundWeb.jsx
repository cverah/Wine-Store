import PropTypes from "prop-types";

const BackgroundWeb = ({ imagesURL }) => {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${imagesURL})`,
        }}
      />
      <div className="absolute inset-0 bg-cream/80" />
    </div>
  );
};

BackgroundWeb.propTypes = {
  imagesURL: PropTypes.string,
};

export default BackgroundWeb;
