export const WA_NUMBER = "919775255860";
export const PHONE_DISPLAY = "+91 9775255860";
export const INSTAGRAM_URL = ""; // Add Shibani's Instagram profile URL here; the link stays hidden while empty.
export const DELIVERY_NOTE = "Delivery availability and charges will be confirmed when placing your order.";
export const waLink = (text = "") => `https://wa.me/${WA_NUMBER}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
export const priceLabel = (p) => (p.price ? `₹${p.price}` : "Contact for Price");
export const productMsg = (p, qty = 1) =>
  `Hello Shibani's Crochet Corner!\n\nI'm interested in ordering:\n\nProduct: ${p.name}\nCategory: ${p.category}\nPrice: ${priceLabel(p)}\nQuantity: ${qty}\n\n` +
  (p.productionType !== "ready-made" ? "I'd also like to discuss customization.\n\n" : "") +
  `Could you please share more details about availability and ordering?\n\nThank you!`;
