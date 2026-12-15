// Contact details exactly as given in the House of Rivaem B2B Service PDF.

export const site = {
  name: "House of Rivaem",
  legalName: "RIVAEM Fashion and Accessories Private Limited",
  moq: "50 pcs / single colour",
  phone: "8882213214",
  phoneDisplay: "+91 88822 13214",
  phoneHref: "tel:+918882213214",
  email: "rivaemfashionandaccessories@gmail.com",
  instagramHandle: "@houseofrivaem",
  instagramUrl: "https://instagram.com/houseofrivaem",
  address: [
    "103, Gali Number 15,",
    "Vipin Garden Extension, Uttam Nagar,",
    "Nawada, New Delhi, Delhi 110059",
  ],
  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent(
      "103, Gali Number 15, Vipin Garden Extension, Uttam Nagar, Nawada, New Delhi, Delhi 110059",
    ),
} as const;

/** wa.me link, optionally with a pre-filled message. */
export function whatsapp(text?: string) {
  const base = "https://wa.me/91" + site.phone;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export const mailto = (subject = "Enquiry from website") =>
  `mailto:${site.email}?subject=${encodeURIComponent(subject)}`;
