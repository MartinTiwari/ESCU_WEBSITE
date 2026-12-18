export const site = {
  name: "Everest Super Chemical Udhyog",
  shortName: "ESCU",
  tagline:
    "We make and supply water treatment chemicals, pool and cleaning products, and cooking fuel for hotels, resorts, hospitals, and businesses across Nepal.",
  url: "https://www.everestsuperchemical.com.np",
  sisterCompany: {
    name: "Everest Beverage",
    url: "https://everestbeverage.com.np/",
  },

  // Founding year confirmed by the business, in Bikram Sambat.
  founded: { bs: 2048 },
  phone: "01-4543654",
  phoneInternational: "+977-1-4543654",
  instagram: "https://www.instagram.com/everestsuperchemicals/",
  googleReviewUrl: "https://g.page/r/CbUQqnLr7ElaEBM/review",
  whatsapp: "+9779768380800",
  whatsappDisplay: "+977 9768380800",
  // Routed by Cloudflare Email Routing to everestchem.np@gmail.com. Proven
  // working — Google's Business Profile verification code arrived this way.
  email: "info@everestsuperchemical.com.np",
  address: "Banshidhar Marg, Kathmandu 44600, Nepal",
  streetAddress: "Banshidhar Marg",
  registeredAddress: "Gokarneshor-06, Kathmandu, Nepal",
  // Exact pin from the Google Maps listing — used for the embed and for
  // the LocalBusiness geo coordinates, so the map never mis-geocodes.
  geo: { lat: 27.7158594, lng: 85.3370884 },
  hours: "Sunday–Friday, 10am–5pm",
  trustSignals: [
    "Quality Assured Products",
    "Wholesale Pricing",
    "Nationwide Delivery",
    "Technical Support",
    "Long-Term Supply Agreements",
  ],
  whyChooseUs: [
    "Quality assured products",
    "Competitive wholesale pricing",
    "Bulk supply available",
    "Reliable delivery across Nepal",
    "Technical support available",
    "Trusted by hotels, resorts & engineering projects",
    "Custom supply plans",
    "Long-term supply deals available",
  ],
};

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${site.whatsapp.replace("+", "")}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const hiringApplicationUrl = whatsappLink("Hi ESCU, I’d like to apply for a job.\nName: \nRole: ");
