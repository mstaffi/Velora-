import type { ColourThemeId } from "@/data/collections";

export type Product = {
  id: string;
  slug: string;
  name: string;
  price: number;
  collection: string;
  colourTheme: ColourThemeId;
  shortDescription: string;
  description: string;
  includes: string[];
  customizationAvailable: boolean;
  customizationOptions: string[];
  images: string[];
  featured?: boolean;
};

const img = (id: string, w = 1200) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const products: Product[] = [
  {
    id: "vel-p01",
    slug: "petite-blush-candy-cluster",
    name: "Petite Blush Candy Cluster",
    price: 39,
    collection: "petite-candy-arrangements",
    colourTheme: "pink",
    shortDescription: "Soft pink wraps, ribbon curls, and a keepsake message card.",
    description:
      "A petite candy arrangement in dusty blush tones — wrapped sweets, cellophane sheen, and a champagne ribbon. Designed for birthdays, thank-yous, and just-because moments.",
    includes: [
      "Assorted wrapped candies",
      "Dusty blush tissue & cellophane",
      "Champagne satin ribbon",
      "Message card",
    ],
    customizationAvailable: true,
    customizationOptions: ["Personal message", "Ribbon colour", "Colour theme tweak"],
    images: [img("photo-1549465220-1a8b9238cd48"), img("photo-1513885535751-8b9238bd345a")],
    featured: true,
  },
  {
    id: "vel-p02",
    slug: "petite-sky-sweet-stack",
    name: "Petite Sky Sweet Stack",
    price: 39,
    collection: "petite-candy-arrangements",
    colourTheme: "blue",
    shortDescription: "Cool blue accents with wrapped candies and a tidy bow.",
    description:
      "A compact blue-themed candy stack with cellophane wrapping and a crisp bow — ideal for new babies, congratulations, and calm celebrations.",
    includes: [
      "Wrapped candies & mini chocolates",
      "Sky-blue tissue layers",
      "Clear cellophane wrap",
      "Message card",
    ],
    customizationAvailable: true,
    customizationOptions: ["Personal message", "Recipient name on card"],
    images: [img("photo-1607344645866-009c320b63e0"), img("photo-1582058091505-f87a2e55a40f")],
  },
  {
    id: "vel-c01",
    slug: "classic-rose-candy-arrangement",
    name: "Classic Rose Candy Arrangement",
    price: 65,
    collection: "classic-candy-arrangements",
    colourTheme: "pink",
    shortDescription: "Fan-wrapped sweets with antique rose ribbon and chocolate accents.",
    description:
      "Our classic candy arrangement: fan wrapping, mixed wrapped candies, chocolate accents, and an antique rose ribbon finished with a handwritten-style card.",
    includes: [
      "Fan-wrapped candy selection",
      "Chocolate bar accents",
      "Antique rose ribbon",
      "Cellophane presentation",
      "Keepsake message card",
    ],
    customizationAvailable: true,
    customizationOptions: ["Personal message", "Ribbon colour", "Colour theme"],
    images: [img("photo-1513885535751-8b9238bd345a"), img("photo-1607083206869-4c7672e72a8a")],
    featured: true,
  },
  {
    id: "vel-c02",
    slug: "classic-rainbow-celebration",
    name: "Classic Rainbow Celebration",
    price: 65,
    collection: "classic-candy-arrangements",
    colourTheme: "rainbow",
    shortDescription: "Vibrant multi-colour candies in clear cellophane with gold ribbon.",
    description:
      "A joyful classic arrangement of colourful wrapped candies under crystal-clear cellophane, finished with champagne gold ribbon for birthdays and celebrations.",
    includes: [
      "Multi-colour wrapped candies",
      "Clear cellophane wrap",
      "Champagne gold ribbon",
      "Celebration message card",
    ],
    customizationAvailable: true,
    customizationOptions: ["Personal message", "Occasion note"],
    images: [img("photo-1582058091505-f87a2e55a40f"), img("photo-1550617931-e17a7b70dce2")],
    featured: true,
  },
  {
    id: "vel-s01",
    slug: "signature-champagne-candy-tower",
    name: "Signature Champagne Candy Tower",
    price: 95,
    collection: "signature-candy-arrangements",
    colourTheme: "custom",
    shortDescription: "Layered sweets, chocolate bars, and champagne ribbon in a signature height.",
    description:
      "A signature-height candy tower with layered wrapped sweets, full-size chocolate bars, fan wrapping, and champagne satin — composed for unforgettable occasions.",
    includes: [
      "Layered wrapped candy assortment",
      "Full-size chocolate bars",
      "Fan wrapping & tissue",
      "Champagne satin ribbon",
      "Premium message card",
    ],
    customizationAvailable: true,
    customizationOptions: ["Personal message", "Name on card", "Ribbon colour", "Colour theme"],
    images: [img("photo-1513201099705-a9746e1e201f"), img("photo-1549465220-1a8b9238cd48")],
    featured: true,
  },
  {
    id: "vel-s02",
    slug: "signature-cocoa-ribbon-arrangement",
    name: "Signature Cocoa Ribbon Arrangement",
    price: 95,
    collection: "signature-candy-arrangements",
    colourTheme: "chocolate",
    shortDescription: "Espresso-toned packaging with rich chocolates and gold seal.",
    description:
      "Deep espresso and cocoa tones frame chocolate bars, truffles, and wrapped sweets — sealed with champagne gold for a refined chocolate-forward signature gift.",
    includes: [
      "Chocolate bars & truffle selection",
      "Wrapped candy accents",
      "Espresso tissue & cellophane",
      "Champagne gold seal & ribbon",
      "Message card",
    ],
    customizationAvailable: true,
    customizationOptions: ["Personal message", "Dietary note"],
    images: [img("photo-1606313564200-e75d5e30476c"), img("photo-1481391319762-47dff72954d9")],
  },
  {
    id: "vel-g01",
    slug: "grand-velvet-candy-showcase",
    name: "Grand Velvet Candy Showcase",
    price: 135,
    collection: "grand-candy-arrangements",
    colourTheme: "pink",
    shortDescription: "An abundant blush showcase of candies, chocolates, and ribbon cascades.",
    description:
      "Our grand personal arrangement: abundant wrapped candies, chocolate bars, cellophane volume, and cascading dusty blush ribbons — a true showpiece gift.",
    includes: [
      "Abundant candy & chocolate selection",
      "Layered cellophane & tissue",
      "Cascading blush ribbons",
      "Premium keepsake card",
      "Gift presentation stand accents",
    ],
    customizationAvailable: true,
    customizationOptions: ["Personal message", "Name on card", "Ribbon colour", "Colour theme"],
    images: [img("photo-1513201099705-a9746e1e201f"), img("photo-1606983340126-99ab4feaa64a")],
    featured: true,
  },
  {
    id: "vel-g02",
    slug: "grand-rainbow-extravaganza",
    name: "Grand Rainbow Extravaganza",
    price: 135,
    collection: "grand-candy-arrangements",
    colourTheme: "rainbow",
    shortDescription: "A grand multi-colour candy composition for statement celebrations.",
    description:
      "Vibrant candies and chocolates arranged in a grand silhouette with multi-colour tissue, clear wrap, and gold ribbon — designed to make the room pause.",
    includes: [
      "Grand candy & chocolate assortment",
      "Rainbow tissue layers",
      "Clear cellophane wrap",
      "Champagne gold ribbon",
      "Celebration card",
    ],
    customizationAvailable: true,
    customizationOptions: ["Personal message", "Occasion seal"],
    images: [img("photo-1550617931-e17a7b70dce2"), img("photo-1582058091505-f87a2e55a40f")],
  },
  {
    id: "vel-b01",
    slug: "blush-candy-bouquet",
    name: "Blush Candy Bouquet",
    price: 72,
    collection: "personalized-candy-bouquets",
    colourTheme: "pink",
    shortDescription: "Bouquet-style wrapped sweets with blush tissue and a name card.",
    description:
      "A personalized candy bouquet arranged like florals — wrapped candies, blush tissue petals, cellophane, and a name-ready message card.",
    includes: [
      "Bouquet-style candy stems",
      "Blush tissue wrapping",
      "Clear cellophane",
      "Personalized name card",
      "Satin ribbon bow",
    ],
    customizationAvailable: true,
    customizationOptions: ["Recipient name", "Personal message", "Ribbon colour"],
    images: [img("photo-1558326567-98ae2405596b"), img("photo-1549465220-1a8b9238cd48")],
    featured: true,
  },
  {
    id: "vel-b02",
    slug: "azure-candy-bouquet",
    name: "Azure Candy Bouquet",
    price: 72,
    collection: "personalized-candy-bouquets",
    colourTheme: "blue",
    shortDescription: "Cool blue candy bouquet with chocolate stems and satin bow.",
    description:
      "An azure-themed candy bouquet with chocolate accents, blue tissue, and a satin bow — lovely for congratulations and new beginnings.",
    includes: [
      "Candy & chocolate bouquet stems",
      "Blue tissue layers",
      "Cellophane wrap",
      "Message / name card",
    ],
    customizationAvailable: true,
    customizationOptions: ["Recipient name", "Personal message"],
    images: [img("photo-1603532648955-039310d9ed75"), img("photo-1607344645866-009c320b63e0")],
  },
  {
    id: "vel-b03",
    slug: "rainbow-candy-bouquet",
    name: "Rainbow Candy Bouquet",
    price: 78,
    collection: "personalized-candy-bouquets",
    colourTheme: "rainbow",
    shortDescription: "Bright multi-colour candy bouquet with celebratory ribbon curls.",
    description:
      "A cheerful personalized bouquet of colourful wrapped candies, ribbon curls, and a celebratory card — birthday magic without flowers.",
    includes: [
      "Assorted colourful candies",
      "Rainbow tissue",
      "Cellophane & ribbon curls",
      "Personalized card",
    ],
    customizationAvailable: true,
    customizationOptions: ["Recipient name", "Personal message", "Colour emphasis"],
    images: [img("photo-1595433707802-6b2626ef1c91"), img("photo-1582058091505-f87a2e55a40f")],
  },
  {
    id: "vel-ch01",
    slug: "truffle-chocolate-gift-arrangement",
    name: "Truffle Chocolate Gift Arrangement",
    price: 88,
    collection: "chocolate-gift-arrangements",
    colourTheme: "chocolate",
    shortDescription: "Truffles, chocolate bars, and cocoa packaging with gold ribbon.",
    description:
      "A chocolate-forward arrangement of truffles and bars, wrapped in espresso-and-ivory tones with champagne gold ribbon and a tasting note card.",
    includes: [
      "Assorted truffles",
      "Chocolate bars",
      "Espresso & ivory wrapping",
      "Champagne gold ribbon",
      "Tasting / message card",
    ],
    customizationAvailable: true,
    customizationOptions: ["Personal message", "Dietary note"],
    images: [img("photo-1481391319762-47dff72954d9"), img("photo-1606313564200-e75d5e30476c")],
    featured: true,
  },
  {
    id: "vel-ch02",
    slug: "cocoa-bar-celebration",
    name: "Cocoa Bar Celebration",
    price: 82,
    collection: "chocolate-gift-arrangements",
    colourTheme: "chocolate",
    shortDescription: "Stacked chocolate bars with cellophane sheen and antique rose accents.",
    description:
      "A celebration of chocolate bars arranged with cellophane, antique rose accents, and a keepsake card — for cocoa lovers who prefer substance over flowers.",
    includes: [
      "Assorted chocolate bars",
      "Cellophane presentation",
      "Antique rose ribbon",
      "Message card",
    ],
    customizationAvailable: true,
    customizationOptions: ["Personal message", "Ribbon colour"],
    images: [img("photo-1511381939415-e44015466834"), img("photo-1563805042-7684c019e1cb")],
  },
  {
    id: "vel-bx01",
    slug: "personalized-ivory-gift-box",
    name: "Personalized Ivory Gift Box",
    price: 95,
    collection: "custom-gift-boxes",
    colourTheme: "custom",
    shortDescription: "Warm ivory box with curated candies, chocolates, and name-ready lid card.",
    description:
      "A custom gift box in warm ivory: curated candies and chocolates, champagne ribbon, and space for a name or logo-ready card insert.",
    includes: [
      "Warm ivory gift box",
      "Curated candy & chocolate selection",
      "Champagne satin ribbon",
      "Name / logo-ready card",
      "Tissue & seal",
    ],
    customizationAvailable: true,
    customizationOptions: ["Name on card", "Logo-ready insert", "Personal message", "Ribbon colour"],
    images: [img("photo-1607083206869-4c7672e72a8a"), img("photo-1549465220-1a8b9238cd48")],
    featured: true,
  },
  {
    id: "vel-bx02",
    slug: "espresso-custom-treat-box",
    name: "Espresso Custom Treat Box",
    price: 105,
    collection: "custom-gift-boxes",
    colourTheme: "chocolate",
    shortDescription: "Deep espresso box with chocolate-forward treats and gold seal.",
    description:
      "A custom espresso-toned treat box filled with chocolates and wrapped sweets, finished with a gold seal and personalization-ready card.",
    includes: [
      "Deep espresso gift box",
      "Chocolate & candy assortment",
      "Gold seal",
      "Personalization card",
      "Satin ribbon",
    ],
    customizationAvailable: true,
    customizationOptions: ["Name on card", "Logo-ready insert", "Personal message"],
    images: [img("photo-1607920591413-4ec007e70023"), img("photo-1481391319762-47dff72954d9")],
  },
  {
    id: "vel-h01",
    slug: "luxury-blush-gift-hamper",
    name: "Luxury Blush Gift Hamper",
    price: 165,
    collection: "luxury-gift-hampers",
    colourTheme: "pink",
    shortDescription: "An abundant blush hamper of candies, chocolates, and finishing details.",
    description:
      "A luxury gift hamper in dusty blush tones: abundant candies, chocolate bars, ribbon flourishes, and a keepsake card — for VIP personal moments.",
    includes: [
      "Presentation hamper base",
      "Abundant candy & chocolate selection",
      "Blush tissue & cellophane",
      "Champagne & antique rose ribbons",
      "Premium keepsake card",
    ],
    customizationAvailable: true,
    customizationOptions: ["Personal message", "Name on card", "Dietary note"],
    images: [img("photo-1513201099705-a9746e1e201f"), img("photo-1607478900766-efe13248b125")],
    featured: true,
  },
  {
    id: "vel-h02",
    slug: "executive-cocoa-hamper",
    name: "Executive Cocoa Hamper",
    price: 185,
    collection: "luxury-gift-hampers",
    colourTheme: "chocolate",
    shortDescription: "Executive-scale chocolate and candy hamper with espresso presentation.",
    description:
      "An executive cocoa hamper of premium chocolates and curated sweets in espresso-and-ivory presentation — suited to personal VIP gifting or a corporate sample reference.",
    includes: [
      "Executive hamper presentation",
      "Premium chocolate selection",
      "Curated wrapped sweets",
      "Espresso ribbon & gold seal",
      "Keepsake card",
    ],
    customizationAvailable: true,
    customizationOptions: ["Personal message", "Logo-ready card", "Dietary note"],
    images: [img("photo-1621955964441-c173e01c135b"), img("photo-1606313564200-e75d5e30476c")],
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
