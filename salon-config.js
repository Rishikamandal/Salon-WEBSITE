// ============================================================
// CUT MASTER SALON UNISEX — CENTRAL CONFIGURATION
// Update your phone number & WhatsApp number once here,
// and both static layouts will update automatically!
// ============================================================
window.SALON_CONFIG = {
  name: "CUT MASTER SALON UNISEX",
  tagline: "Precision Grooming & Luxury Hair Studio",
  rating: "4.9",
  reviewCount: "2.1K+",
  hours: "Open Daily · Closes 10:30 PM",
  address:
    "34, 35 Ground Floor, SWC Hub, Vasna - Bhayli Main Rd, opp. Rajpath Complex, Bhayli, Vadodara, Gujarat 391410",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=CUT+MASTER+SALON+UNISEX+SWC+Hub+Vasna+Bhayli+Main+Rd+Vadodara+Gujarat+391410",
  instagramUrl: "https://www.instagram.com/cutmastersalonunisex/",
  facebookUrl: "https://www.facebook.com/",
  // Replace with your actual 10-digit Indian mobile number (with country code 91, no + or spaces for WhatsApp)
  whatsappNumber: "919876543210",
  // Replace with your display & tel: phone number
  phoneDisplay: "+91 98765 43210",
  phoneHref: "tel:+919876543210",
  defaultWhatsappMessage:
    "Hi Cut Master Salon Unisex! I would like to book an appointment."
};

window.buildWhatsAppUrl = function (customMessage) {
  const cfg = window.SALON_CONFIG;
  const text = encodeURIComponent(customMessage || cfg.defaultWhatsappMessage);
  return `https://wa.me/${cfg.whatsappNumber}?text=${text}`;
};

window.applySalonConfig = function () {
  const cfg = window.SALON_CONFIG;
  document.querySelectorAll("[data-call-link]").forEach((el) => {
    el.setAttribute("href", cfg.phoneHref);
  });
  document.querySelectorAll("[data-phone-text]").forEach((el) => {
    el.textContent = cfg.phoneDisplay;
  });
  document.querySelectorAll("[data-wa-link]").forEach((el) => {
    const service = el.getAttribute("data-service");
    const msg = service
      ? `Hi Cut Master Salon Unisex! I'd like to book *${service}*. Please share available slots.`
      : cfg.defaultWhatsappMessage;
    el.setAttribute("href", window.buildWhatsAppUrl(msg));
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener noreferrer");
  });
  document.querySelectorAll("[data-maps-link]").forEach((el) => {
    el.setAttribute("href", cfg.mapsUrl);
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener noreferrer");
  });
  document.querySelectorAll("[data-ig-link]").forEach((el) => {
    el.setAttribute("href", cfg.instagramUrl);
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener noreferrer");
  });
  document.querySelectorAll("[data-fb-link]").forEach((el) => {
    el.setAttribute("href", cfg.facebookUrl);
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener noreferrer");
  });
};
