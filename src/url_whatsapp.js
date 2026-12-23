const WHATSAPP_COUNTRY_CODE = "51";
const WHATSAPP_LOCAL_NUMBER = "928646027";
const WHATSAPP_PHONE = `${WHATSAPP_COUNTRY_CODE}${WHATSAPP_LOCAL_NUMBER}`;

export const url_whatsapp = `https://wa.me/${WHATSAPP_PHONE}`;

export const buildWhatsAppUrl = (message) => {
  if (!message) return url_whatsapp;
  return `${url_whatsapp}?text=${encodeURIComponent(message)}`;
};

export const buildProductMessage = (wine, { box = false } = {}) => {
  const presentation = [wine.size, wine.content].filter(Boolean).join(" · ");

  if (box && wine.box?.quantity) {
    return `Hola, me interesa el producto "${wine.name}" (${presentation}) y quisiera consultar por la caja de ${wine.box.quantity} unidades.`;
  }

  if (box) {
    return `Hola, me interesa el producto "${wine.name}" (${presentation}) y quisiera consultar por compras al por mayor.`;
  }

  return `Hola, me interesa el producto "${wine.name}" (${presentation}). ¿Podrían brindarme más información?`;
};

export const productWhatsAppUrl = (wine, options) =>
  buildWhatsAppUrl(buildProductMessage(wine, options));

export const generalWhatsAppUrl = buildWhatsAppUrl(
  "Hola, quisiera hacer una consulta sobre los vinos de Vinos Abancay."
);
