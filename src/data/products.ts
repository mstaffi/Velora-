import type { ColourThemeId } from "@/data/collections";

export type ProductUpgrade = {
  id: string;
  name: string;
  price: number;
  description?: string;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  price: number;
  collection: string;
  colourTheme: ColourThemeId;
  colourOptions: ColourThemeId[];
  shortDescription: string;
  description: string;
  includes: string[];
  customizationAvailable: boolean;
  customizationOptions: string[];
  upgrades: ProductUpgrade[];
  occasions: string[];
  images: string[];
  featured?: boolean;
  bestSeller?: boolean;
};

const img = (id: string, w = 1200) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

/** Shared PDP upgrades — prices shown on product pages */
export const defaultUpgrades: ProductUpgrade[] = [
  { id: "teddy", name: "Plush Teddy Accent", price: 18, description: "Soft companion tucked into the arrangement" },
  { id: "artificial-flowers", name: "Artificial Flower Accents", price: 22, description: "Lasting floral stems in matching tones" },
  { id: "plaque", name: "Keepsake Name Plaque", price: 16, description: "Engraved-style plaque with recipient name" },
  { id: "premium-ribbon", name: "Premium Ribbon Cascade", price: 12, description: "Layered champagne & antique-rose satin" },
  { id: "extra-chocolates", name: "Extra Chocolates", price: 24, description: "Additional bars and truffle accents" },
  { id: "custom-message", name: "Custom Message Card Upgrade", price: 8, description: "Hand-finished keepsake card with your wording" },
];

export const products: Product[] = [
  {
    id: "vel-blush",
    slug: "the-blush-edit",
    name: "The Blush Edit",
    price: 85,
    collection: "signature-edits",
    colourTheme: "pink",
    colourOptions: ["pink", "custom"],
    shortDescription: "A soft pink candy arrangement with champagne ribbon and keepsake card.",
    description:
      "The Blush Edit is VELORA’s pink-forward candy arrangement — wrapped sweets, soft tissue, cellophane sheen, and champagne ribbon composed for birthdays, thank-yous, and romantic occasions. Feminine without being childish; refined enough for a lasting first impression.",
    includes: [
      "Curated pink-themed wrapped candies",
      "Chocolate accents",
      "Dusty blush tissue & clear cellophane",
      "Champagne satin ribbon",
      "Keepsake message card",
    ],
    customizationAvailable: true,
    customizationOptions: [
      "Colour theme (pink or custom blush tones)",
      "Personalization / recipient name",
      "Gift message",
      "Optional upgrades",
    ],
    upgrades: defaultUpgrades,
    occasions: ["birthday", "thank-you", "romance", "just-because"],
    images: [
      img("photo-1513885535751-8b9238bd345a", 1400),
      img("photo-1549465220-1a8b9238cd48", 1200),
      img("photo-1606983340126-99ab4feaa64a", 1200),
    ],
    featured: true,
    bestSeller: true,
  },
  {
    id: "vel-blue",
    slug: "the-blue-edit",
    name: "The Blue Edit",
    price: 85,
    collection: "signature-edits",
    colourTheme: "blue",
    colourOptions: ["blue", "custom"],
    shortDescription: "Cool blue candy arrangement with crisp bows and chocolate accents.",
    description:
      "The Blue Edit brings calm, celebratory blues to a composed candy arrangement — wrapped sweets, sky tissue layers, clear wrap, and a tidy satin bow. Ideal for new babies, congratulations, and anyone who prefers cool tones over blush.",
    includes: [
      "Blue-themed wrapped candies & mini chocolates",
      "Sky-blue tissue layers",
      "Clear cellophane presentation",
      "Satin ribbon bow",
      "Message card",
    ],
    customizationAvailable: true,
    customizationOptions: [
      "Colour theme (blue or custom cool tones)",
      "Personalization / recipient name",
      "Gift message",
      "Optional upgrades",
    ],
    upgrades: defaultUpgrades,
    occasions: ["congratulations", "new-baby", "thank-you", "corporate"],
    images: [
      img("photo-1607344645866-009c320b63e0", 1400),
      img("photo-1603532648955-039310d9ed75", 1200),
      img("photo-1582058091505-f87a2e55a40f", 1200),
    ],
    featured: true,
    bestSeller: true,
  },
  {
    id: "vel-colour-pop",
    slug: "the-colour-pop",
    name: "The Colour Pop",
    price: 95,
    collection: "signature-edits",
    colourTheme: "rainbow",
    colourOptions: ["rainbow", "pink", "blue", "custom"],
    shortDescription: "A vibrant multicolour candy composition for joyful celebrations.",
    description:
      "The Colour Pop is a multicolour candy arrangement designed to make the room pause — bright wrapped sweets under crystal-clear cellophane, champagne gold ribbon, and celebratory volume. Birthday magic and milestone energy without fruit baskets or generic fillers.",
    includes: [
      "Multicolour wrapped candy assortment",
      "Chocolate bar accents",
      "Rainbow tissue layers",
      "Champagne gold ribbon",
      "Celebration message card",
    ],
    customizationAvailable: true,
    customizationOptions: [
      "Colour emphasis (full rainbow or focused palette)",
      "Personalization / recipient name",
      "Gift message",
      "Optional upgrades",
    ],
    upgrades: defaultUpgrades,
    occasions: ["birthday", "celebration", "congratulations", "just-because"],
    images: [
      img("photo-1582058091505-f87a2e55a40f", 1400),
      img("photo-1550617931-e17a7b70dce2", 1200),
      img("photo-1595433707802-6b2626ef1c91", 1200),
    ],
    featured: true,
    bestSeller: true,
  },
  {
    id: "vel-chocolate",
    slug: "the-chocolate-edit",
    name: "The Chocolate Edit",
    price: 110,
    collection: "signature-edits",
    colourTheme: "chocolate",
    colourOptions: ["chocolate", "custom"],
    shortDescription: "Chocolate, espresso, and champagne — a cocoa-forward luxury arrangement.",
    description:
      "The Chocolate Edit is cocoa-forward luxury: chocolate bars, truffles, and wrapped sweets framed in espresso and ivory tones with champagne gold ribbon. Sophisticated, expensive, and built for chocolate lovers who expect more than a basic box.",
    includes: [
      "Chocolate bars & Belgian-style truffle accents",
      "Wrapped candy highlights",
      "Espresso & ivory tissue with cellophane",
      "Champagne gold ribbon & seal",
      "Tasting / message card",
    ],
    customizationAvailable: true,
    customizationOptions: [
      "Espresso–champagne or deeper cocoa palette",
      "Personalization / recipient name",
      "Gift message",
      "Dietary note",
      "Optional upgrades",
    ],
    upgrades: defaultUpgrades,
    occasions: ["thank-you", "romance", "corporate", "celebration"],
    images: [
      img("photo-1606313564200-e75d5e30476c", 1400),
      img("photo-1481391319762-47dff72954d9", 1200),
      img("photo-1511381939415-e44015466834", 1200),
    ],
    featured: true,
    bestSeller: true,
  },
  {
    id: "vel-grand",
    slug: "the-velora-grand",
    name: "The VELORA Grand",
    price: 155,
    collection: "signature-edits",
    colourTheme: "pink",
    colourOptions: ["pink", "blue", "rainbow", "chocolate", "custom"],
    shortDescription: "Our large statement candy arrangement — abundant, sculptural, unforgettable.",
    description:
      "The VELORA Grand is the house showpiece: abundant wrapped candies, chocolate bars, layered cellophane volume, and cascading ribbons. A large statement arrangement for milestones that deserve an entrance — personal VIP moments and executive gifting alike.",
    includes: [
      "Abundant candy & chocolate selection",
      "Layered cellophane & tissue architecture",
      "Cascading champagne & antique-rose ribbons",
      "Premium keepsake card",
      "Presentation stand accents",
    ],
    customizationAvailable: true,
    customizationOptions: [
      "Full colour theme selection",
      "Personalization / recipient name",
      "Gift message",
      "Logo-ready card for corporate",
      "Optional upgrades",
    ],
    upgrades: defaultUpgrades,
    occasions: ["milestone", "celebration", "corporate", "romance"],
    images: [
      img("photo-1513201099705-a9746e1e201f", 1400),
      img("photo-1607478900766-efe13248b125", 1200),
      img("photo-1607083206869-4c7672e72a8a", 1200),
    ],
    featured: true,
    bestSeller: true,
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCollection(collectionSlug: string): Product[] {
  return products.filter((p) => p.collection === collectionSlug);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}

export function getBestSellers(): Product[] {
  return products.filter((p) => p.bestSeller);
}

export function getProductsByOccasion(occasion: string): Product[] {
  return products.filter((p) => p.occasions.includes(occasion));
}
