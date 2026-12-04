export type Product = {
  id: string;
  slug: string;
  name: string;
  price: number;
  collection: string;
  shortDescription: string;
  description: string;
  includes: string[];
  customizationAvailable: boolean;
  customizationOptions: string[];
  images: string[];
  featured?: boolean;
};

export const products: Product[] = [
  {
    id: "vel-001",
    slug: "blush-bloom-birthday-box",
    name: "Blush Bloom Birthday Box",
    price: 148,
    collection: "birthday-gifting",
    shortDescription: "Satin-ribbon gift box with artisan chocolates and dried florals.",
    description:
      "A soft blush presentation box filled with Belgian chocolates, pressed florals, a scented candle, and a keepsake card — composed for birthdays that deserve ceremony.",
    includes: [
      "Dusty rose gift box with champagne satin ribbon",
      "Assorted Belgian truffles (6 pc)",
      "Dried floral accent bouquet",
      "Soy wax candle in warm ivory vessel",
      "Handwritten-style keepsake card",
    ],
    customizationAvailable: true,
    customizationOptions: ["Personal message", "Ribbon colour", "Recipient name on card"],
    images: [
      "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1513885535751-8b9238bd345a?auto=format&fit=crop&w=1200&q=80",
    ],
    featured: true,
  },
  {
    id: "vel-002",
    slug: "champagne-toast-set",
    name: "Champagne Toast Set",
    price: 186,
    collection: "congratulations",
    shortDescription: "Two flutes, sparkling cordial, and gold-accent confectionery.",
    description:
      "Raise a quiet toast with crystal-inspired flutes, a non-alcoholic sparkling cordial, gold-dusted almonds, and a linen napkin set — for promotions, proposals accepted, and hard-won wins.",
    includes: [
      "Pair of stemmed toasting flutes",
      "Sparkling elderflower cordial (200 ml)",
      "Gold-dusted almonds",
      "Linen napkin pair",
      "Congratulations seal card",
    ],
    customizationAvailable: true,
    customizationOptions: ["Personal message", "Occasion seal"],
    images: [
      "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&w=1200&q=80",
    ],
    featured: true,
  },
  {
    id: "vel-003",
    slug: "eternal-rose-romance",
    name: "Eternal Rose Romance",
    price: 220,
    collection: "anniversary-romance",
    shortDescription: "Preserved rose dome with silk ribbon and chocolate pairing.",
    description:
      "A glass-dome preserved rose, paired with dark chocolate batons and a silk ribbon wrap — designed for anniversaries and evenings meant to linger.",
    includes: [
      "Preserved rose under glass dome",
      "Dark chocolate batons (4)",
      "Silk champagne ribbon",
      "Velvet presentation base",
      "Love note card",
    ],
    customizationAvailable: true,
    customizationOptions: ["Personal message", "Rose accent colour"],
    images: [
      "https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1512909006721-3d6018887383?auto=format&fit=crop&w=1200&q=80",
    ],
    featured: true,
  },
  {
    id: "vel-004",
    slug: "scholars-keepsake",
    name: "Scholar’s Keepsake",
    price: 132,
    collection: "graduation",
    shortDescription: "Journal, gold pen, and congratulatory confectionery.",
    description:
      "A linen-bound journal, champagne-gold pen, and delicate confectionery nestled in a soft rose beige box — a refined nod to the next chapter.",
    includes: [
      "Linen-bound journal",
      "Champagne-gold roller pen",
      "Artisan shortbread tin",
      "Rose beige gift box",
      "Graduation card",
    ],
    customizationAvailable: true,
    customizationOptions: ["Personal message", "Monogram on journal"],
    images: [
      "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=1200&q=80",
    ],
  },
  {
    id: "vel-005",
    slug: "soft-arrival-bundle",
    name: "Soft Arrival Bundle",
    price: 168,
    collection: "baby-new-beginnings",
    shortDescription: "Organic cotton keepsakes with gentle florals and sweets for parents.",
    description:
      "Thoughtful for new parents: organic cotton swaddle, soft teether, dried baby’s breath accent, and a petite sweet for the adults celebrating.",
    includes: [
      "Organic cotton swaddle",
      "Natural wood teether",
      "Dried baby’s breath sprig",
      "Parent chocolate duo",
      "Welcome little one card",
    ],
    customizationAvailable: true,
    customizationOptions: ["Baby name on card", "Colour preference"],
    images: [
      "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1522771930-78848d9293e8?auto=format&fit=crop&w=1200&q=80",
    ],
  },
  {
    id: "vel-006",
    slug: "gratitude-garden",
    name: "Gratitude Garden",
    price: 124,
    collection: "thank-you-appreciation",
    shortDescription: "Herbal tea tin, honey wand, and pressed botanical card.",
    description:
      "A quiet thank-you: botanical tea blend, wildflower honey, wooden wand, and a pressed botanical card — for mentors, hosts, and everyday kindness.",
    includes: [
      "Botanical tea tin",
      "Wildflower honey jar",
      "Honey wand",
      "Pressed botanical card",
      "Antique rose ribbon",
    ],
    customizationAvailable: true,
    customizationOptions: ["Personal message"],
    images: [
      "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=80",
    ],
  },
  {
    id: "vel-007",
    slug: "sunday-surprise",
    name: "Sunday Surprise",
    price: 98,
    collection: "just-because",
    shortDescription: "Petite luxury box with sweets, ribbon, and a spontaneous note.",
    description:
      "No occasion required. A compact dusty rose box with artisan caramels, a mini candle, and a blank note for your spontaneous words.",
    includes: [
      "Petite dusty rose box",
      "Artisan caramels (4)",
      "Mini soy candle",
      "Blank note card",
      "Champagne satin bow",
    ],
    customizationAvailable: true,
    customizationOptions: ["Personal message", "Ribbon colour"],
    images: [
      "https://images.unsplash.com/photo-1607344645866-009c320b63e0?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1607083206869-4c7672e72a8a?auto=format&fit=crop&w=1200&q=80",
    ],
    featured: true,
  },
  {
    id: "vel-008",
    slug: "ontario-harvest-hamper",
    name: "Ontario Harvest Hamper",
    price: 268,
    collection: "luxury-gift-hampers",
    shortDescription: "Abundant local-inspired gourmets in a woven presentation.",
    description:
      "A generous hamper celebrating Ontario-inspired flavours: preserves, crackers, chocolate, sparkling cordial, and linen wrap — abundant without excess.",
    includes: [
      "Woven presentation hamper",
      "Stone fruit preserve",
      "Artisan crackers",
      "Dark chocolate bar",
      "Sparkling cordial",
      "Linen wrap & gold seal",
    ],
    customizationAvailable: true,
    customizationOptions: ["Personal message", "Dietary note"],
    images: [
      "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&w=1200&q=80",
    ],
    featured: true,
  },
  {
    id: "vel-009",
    slug: "velvet-milestone",
    name: "Velvet Milestone",
    price: 198,
    collection: "congratulations",
    shortDescription: "Velvet pouch with jewellery tray and celebratory treats.",
    description:
      "A soft velvet pouch, mini jewellery tray, and celebratory sweets — for the moments that change a life’s trajectory.",
    includes: [
      "Antique rose velvet pouch",
      "Ceramic jewellery tray",
      "Champagne truffles (4)",
      "Gold seal card",
    ],
    customizationAvailable: false,
    customizationOptions: [],
    images: [
      "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1200&q=80",
    ],
  },
  {
    id: "vel-010",
    slug: "midnight-amour",
    name: "Midnight Amour",
    price: 242,
    collection: "anniversary-romance",
    shortDescription: "Candlelit duo with dark chocolate and silk eye masks.",
    description:
      "An intimate evening set: twin silk eye masks, amber candle, dark chocolate tasting squares, and a sealed love letter envelope.",
    includes: [
      "Silk eye masks (pair)",
      "Amber soy candle",
      "Dark chocolate tasting squares",
      "Sealed letter envelope",
      "Deep espresso ribbon",
    ],
    customizationAvailable: true,
    customizationOptions: ["Personal message", "Custom letter insert"],
    images: [
      "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?auto=format&fit=crop&w=1200&q=80",
    ],
  },
  {
    id: "vel-011",
    slug: "hostess-harmony",
    name: "Hostess Harmony",
    price: 142,
    collection: "thank-you-appreciation",
    shortDescription: "Linen napkin set, olive oil, and botanical salt.",
    description:
      "For the host who made the evening: washed linen napkins, finishing olive oil, and botanical salt in a soft rose beige wrap.",
    includes: [
      "Washed linen napkins (4)",
      "Finishing olive oil (100 ml)",
      "Botanical salt tin",
      "Rose beige wrap",
    ],
    customizationAvailable: true,
    customizationOptions: ["Personal message"],
    images: [
      "https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=1200&q=80",
    ],
  },
  {
    id: "vel-012",
    slug: "celebration-tower",
    name: "Celebration Tower",
    price: 312,
    collection: "luxury-gift-hampers",
    shortDescription: "Three-tier tower of sweets, florals, and keepsakes.",
    description:
      "Our most abundant composition: three tiers of confectionery, dried florals, a candle, and a keepsake ornament — for weddings, holidays, and VIP moments.",
    includes: [
      "Three-tier presentation tower",
      "Assorted confectionery selection",
      "Dried floral crown accent",
      "Signature candle",
      "Keepsake ornament",
      "Champagne gold seal",
    ],
    customizationAvailable: true,
    customizationOptions: ["Personal message", "Dietary preferences", "Ribbon colour"],
    images: [
      "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&w=1200&q=80",
    ],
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
