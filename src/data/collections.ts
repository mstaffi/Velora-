export type Collection = {
  slug: string;
  name: string;
  description: string;
  group: "arrangement" | "bouquet" | "chocolate" | "box" | "hamper";
};

export const collections: Collection[] = [
  {
    slug: "petite-candy-arrangements",
    name: "Petite Candy Arrangements",
    description: "Intimate compositions of wrapped sweets — perfect for a thoughtful hello.",
    group: "arrangement",
  },
  {
    slug: "classic-candy-arrangements",
    name: "Classic Candy Arrangements",
    description: "Our signature size: cellophane, ribbons, and a balanced candy story.",
    group: "arrangement",
  },
  {
    slug: "signature-candy-arrangements",
    name: "Signature Candy Arrangements",
    description: "Elevated arrangements with chocolate bars, message cards, and fan wrapping.",
    group: "arrangement",
  },
  {
    slug: "grand-candy-arrangements",
    name: "Grand Candy Arrangements",
    description: "Abundant showpieces for milestones that deserve a grand entrance.",
    group: "arrangement",
  },
  {
    slug: "personalized-candy-bouquets",
    name: "Personalized Candy Bouquets",
    description: "Bouquet-style candy compositions with colour themes and keepsake cards.",
    group: "bouquet",
  },
  {
    slug: "chocolate-gift-arrangements",
    name: "Chocolate Gift Arrangements",
    description: "Chocolate-forward gifts — bars, truffles, and cocoa-rich presentations.",
    group: "chocolate",
  },
  {
    slug: "custom-gift-boxes",
    name: "Custom Gift Boxes",
    description: "Personalized boxes with name, logo-ready cards, and curated treats.",
    group: "box",
  },
  {
    slug: "luxury-gift-hampers",
    name: "Luxury Gift Hampers",
    description: "Generous hampers of candy, chocolate, and finishing details for VIP moments.",
    group: "hamper",
  },
];

export const colourThemes = [
  { id: "pink", name: "Pink", swatch: "#E8C9C9" },
  { id: "blue", name: "Blue", swatch: "#A8C4D8" },
  { id: "rainbow", name: "Rainbow", swatch: "#C5A078" },
  { id: "chocolate", name: "Chocolate", swatch: "#493632" },
  { id: "custom", name: "Custom", swatch: "#B98F91" },
] as const;

export type ColourThemeId = (typeof colourThemes)[number]["id"];
