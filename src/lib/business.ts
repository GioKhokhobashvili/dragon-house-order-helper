export const BUSINESS = {
  name: "Dragon House",
  phoneDisplay: "+1 (347) 249-1224",
  phoneHref: "tel:+13472491224",
  addressLine: "280 Sand Ln",
  cityLine: "Staten Island, NY 10305",
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=280+Sand+Ln%2C+Staten+Island%2C+NY+10305",
} as const;

export const REVIEWS = [
  {
    quote:
      "Very nice, friendly place. Food is delicious. After ordering a few times the owner remembered my usual order. Their eggplant is my favorite.",
    name: "Lanchik",
    detail: "Local Guide · 35 reviews",
    favorite: "Garlic eggplant",
  },
  {
    quote:
      "Staff is hard working. Food is always delicious and fresh and sometimes they even deliver super late which is a huge plus.",
    name: "Nick Fuentes",
    detail: "Local Guide · 22 reviews",
    favorite: "Dumplings & honey wings",
  },
  {
    quote:
      "One of the only places open on Staten Island after 10pm! The owner is very understanding and the food is always done how specified.",
    name: "Durand Blue",
    detail: "Neighborhood guest",
    favorite: "Late-night orders",
  },
  {
    quote:
      "Great portions with reasonable prices. Honest, dependable drivers for delivery.",
    name: "Colon Girl",
    detail: "Local Guide · 48 reviews",
    favorite: "Generous portions",
  },
] as const;
