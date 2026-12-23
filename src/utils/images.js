const CLOUDINARY_UPLOAD_MARKER = "/image/upload/";

/**
 * Returns a Cloudinary delivery URL for the same original image, resized and
 * format-optimized at delivery time. Non-Cloudinary URLs are returned as-is.
 */
export const getOptimizedImageUrl = (url, width) => {
  if (!url || typeof url !== "string" || !url.includes(CLOUDINARY_UPLOAD_MARKER)) {
    return url;
  }

  const parts = url.split(CLOUDINARY_UPLOAD_MARKER);
  if (parts.length < 2) return url;

  const transformation = `f_auto,q_auto,c_limit,w_${width}`;
  return `${parts[0]}${CLOUDINARY_UPLOAD_MARKER}${transformation}/${parts
    .slice(1)
    .join(CLOUDINARY_UPLOAD_MARKER)}`;
};
