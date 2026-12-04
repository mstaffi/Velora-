export type Option = {
  id: string;
  name: string;
  price: number;
  description?: string;
  swatch?: string;
};

export const sizes: Option[] = [
  { id: "classic", name: "Classic", price: 85, description: "Signature arrangement height, 16–22 pieces" },
  { id: "elevated", name: "Elevated", price: 110, description: "Taller composition with richer chocolate accents" },
  { id: "grand", name: "Grand", price: 155, description: "Large statement showpiece, 28+ pieces" },
];

/** @deprecated Prefer `sizes` */
export const boxSizes = sizes;

export const colourThemes: Option[] = [
  { id: "pink", name: "Pink / Blush", price: 0, swatch: "#E8C9C9" },
  { id: "blue", name: "Blue", price: 0, swatch: "#A8C4D8" },
  { id: "rainbow", name: "Multicolour", price: 8, swatch: "#C5A078" },
  { id: "chocolate", name: "Chocolate / Espresso", price: 0, swatch: "#493632" },
  { id: "custom", name: "Custom palette", price: 14, swatch: "#B98F91" },
];

/** @deprecated Prefer `colourThemes` */
export const boxColours = colourThemes;

export const candyChoices: Option[] = [
  { id: "wrapped-assorted", name: "Assorted Wrapped Candies", price: 0, description: "Included base selection" },
  { id: "gummies-mix", name: "Premium Gummies Mix", price: 12 },
  { id: "hard-candy", name: "Artisan Hard Candies", price: 10 },
  { id: "lollipop-stems", name: "Lollipop Bouquet Stems", price: 14 },
  { id: "none-candy", name: "No extra candy", price: 0 },
];

export const chocolateChoices: Option[] = [
  { id: "none-chocolate", name: "No chocolate add-ons", price: 0 },
  { id: "milk-bars", name: "Milk Chocolate Bars (2)", price: 16 },
  { id: "dark-bars", name: "Dark Chocolate Bars (2)", price: 18 },
  { id: "truffles", name: "Belgian Truffles (6)", price: 28 },
  { id: "mixed-chocolate", name: "Mixed Chocolate Accent Set", price: 24 },
];

export const ribbonColours: Option[] = [
  { id: "champagne-satin", name: "Champagne Satin", price: 0, swatch: "#C5A078" },
  { id: "antique-rose", name: "Antique Rose", price: 0, swatch: "#B98F91" },
  { id: "ivory", name: "Warm Ivory", price: 0, swatch: "#F7F0E9" },
  { id: "espresso", name: "Deep Espresso", price: 0, swatch: "#493632" },
  { id: "blush", name: "Dusty Rose", price: 0, swatch: "#E8C9C9" },
  { id: "premium-cascade", name: "Premium Cascade Upgrade", price: 12, swatch: "#C5A078" },
];

export const wrappingOptions: Option[] = [
  {
    id: "cellophane-classic",
    name: "Classic Cellophane",
    price: 0,
    description: "Clear wrap with soft tissue layers",
  },
  {
    id: "fan-wrap",
    name: "Fan Wrapping",
    price: 10,
    description: "Editorial fan folds with ribbon curls",
  },
  {
    id: "gift-box",
    name: "Gift Box Presentation",
    price: 18,
    description: "Warm ivory or espresso box with satin ribbon",
  },
];

/** Alias used by packaging step naming */
export const packagingOptions = wrappingOptions;

export const addOns: Option[] = [
  { id: "none-addon", name: "No add-ons", price: 0 },
  { id: "teddy", name: "Plush Teddy Accent", price: 18 },
  { id: "artificial-flowers", name: "Artificial Flower Accents", price: 22 },
  { id: "plaque", name: "Keepsake Name Plaque", price: 16 },
  { id: "extra-chocolates", name: "Extra Chocolates", price: 24 },
  { id: "message-card", name: "Keepsake Message Card", price: 0 },
  { id: "name-card", name: "Personalized Name Card", price: 8 },
];

/** @deprecated Prefer `addOns` */
export const accessories = addOns;

export const treats = candyChoices;
export const florals: Option[] = [];
export const personalItems = addOns;

export const BUILD_BASE_FEE = 0;

export type BuildConfig = {
  sizeId: string;
  colourId: string;
  candyIds: string[];
  chocolateId: string;
  ribbonId: string;
  wrappingId: string;
  message: string;
  addOnIds: string[];
  /** Legacy compatibility */
  packagingId?: string;
  nameOrLogo?: string;
  accessoryIds?: string[];
  colourIdLegacy?: string;
  treatIds?: string[];
  floralId?: string;
  personalId?: string;
  referenceImageName?: string;
};

export function findOption(options: Option[], id: string): Option | undefined {
  return options.find((o) => o.id === id);
}

export function calculateBuildPrice(config: BuildConfig): number {
  const size = findOption(sizes, config.sizeId);
  const colour = findOption(colourThemes, config.colourId);
  const wrappingId = config.wrappingId || config.packagingId || "cellophane-classic";
  const wrapping = findOption(wrappingOptions, wrappingId);
  const chocolate = findOption(chocolateChoices, config.chocolateId);
  const ribbon = findOption(ribbonColours, config.ribbonId || "champagne-satin");

  const candyTotal = (config.candyIds ?? []).reduce((sum, id) => {
    const t = findOption(candyChoices, id);
    return sum + (t?.price ?? 0);
  }, 0);

  const addOnIds = config.addOnIds ?? config.accessoryIds ?? [];
  const addOnTotal = addOnIds.reduce((sum, id) => {
    const a = findOption(addOns, id);
    return sum + (a?.price ?? 0);
  }, 0);

  return (
    BUILD_BASE_FEE +
    (size?.price ?? 0) +
    candyTotal +
    (chocolate?.price ?? 0) +
    (colour?.price ?? 0) +
    (ribbon?.price ?? 0) +
    (wrapping?.price ?? 0) +
    addOnTotal
  );
}
