export type Option = {
  id: string;
  name: string;
  price: number;
  description?: string;
  swatch?: string;
};

export const sizes: Option[] = [
  { id: "petite", name: "Petite", price: 39, description: "Intimate candy cluster, 8–12 pieces" },
  { id: "classic", name: "Classic", price: 65, description: "Signature arrangement, 14–20 pieces" },
  { id: "signature", name: "Signature", price: 95, description: "Elevated height with chocolate accents" },
  { id: "grand", name: "Grand", price: 135, description: "Abundant showpiece, 24+ pieces" },
];

/** @deprecated Prefer `sizes` — kept as alias for any residual imports */
export const boxSizes = sizes;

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

export const colourThemes: Option[] = [
  { id: "pink", name: "Pink", price: 0, swatch: "#E8C9C9" },
  { id: "blue", name: "Blue", price: 0, swatch: "#A8C4D8" },
  { id: "rainbow", name: "Rainbow", price: 6, swatch: "#C5A078" },
  { id: "chocolate", name: "Chocolate", price: 0, swatch: "#493632" },
  { id: "custom", name: "Custom palette", price: 12, swatch: "#B98F91" },
];

/** @deprecated Prefer `colourThemes` */
export const boxColours = colourThemes;

export const packagingOptions: Option[] = [
  {
    id: "cellophane-classic",
    name: "Classic Cellophane",
    price: 0,
    description: "Clear wrap with tissue layers",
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
  {
    id: "hamper-base",
    name: "Hamper Base",
    price: 28,
    description: "Elevated tray presentation for grand gifts",
  },
];

export const accessories: Option[] = [
  { id: "none-accessory", name: "No accessories", price: 0 },
  { id: "message-card", name: "Keepsake Message Card", price: 0 },
  { id: "name-card", name: "Personalized Name Card", price: 8 },
  { id: "logo-card", name: "Logo-Ready Card Insert", price: 14 },
  { id: "champagne-ribbon", name: "Champagne Ribbon Upgrade", price: 6 },
  { id: "balloon-accent", name: "Mini Balloon Accent", price: 12 },
];

/** Legacy option sets retained so older step labels degrade gracefully if referenced */
export const treats = candyChoices;
export const florals: Option[] = [];
export const personalItems = accessories;
export const ribbonColours: Option[] = [
  { id: "champagne-satin", name: "Champagne Satin", price: 0, swatch: "#C5A078" },
  { id: "antique-rose", name: "Antique Rose", price: 0, swatch: "#B98F91" },
  { id: "ivory", name: "Warm Ivory", price: 0, swatch: "#F7F0E9" },
  { id: "espresso", name: "Deep Espresso", price: 0, swatch: "#493632" },
  { id: "blush", name: "Dusty Rose", price: 0, swatch: "#E8C9C9" },
];

export const BUILD_BASE_FEE = 0;

export type BuildConfig = {
  sizeId: string;
  candyIds: string[];
  chocolateId: string;
  colourId: string;
  packagingId: string;
  message: string;
  nameOrLogo: string;
  accessoryIds: string[];
  /** Legacy fields for compatibility */
  colourIdLegacy?: string;
  treatIds?: string[];
  floralId?: string;
  personalId?: string;
  ribbonId?: string;
  referenceImageName?: string;
};

export function findOption(options: Option[], id: string): Option | undefined {
  return options.find((o) => o.id === id);
}

export function calculateBuildPrice(config: BuildConfig): number {
  const size = findOption(sizes, config.sizeId);
  const colour = findOption(colourThemes, config.colourId);
  const packaging = findOption(packagingOptions, config.packagingId);
  const chocolate = findOption(chocolateChoices, config.chocolateId);

  const candyTotal = (config.candyIds ?? []).reduce((sum, id) => {
    const t = findOption(candyChoices, id);
    return sum + (t?.price ?? 0);
  }, 0);

  const accessoryTotal = (config.accessoryIds ?? []).reduce((sum, id) => {
    const a = findOption(accessories, id);
    return sum + (a?.price ?? 0);
  }, 0);

  const nameLogoFee = config.nameOrLogo.trim() ? 8 : 0;

  return (
    BUILD_BASE_FEE +
    (size?.price ?? 0) +
    candyTotal +
    (chocolate?.price ?? 0) +
    (colour?.price ?? 0) +
    (packaging?.price ?? 0) +
    accessoryTotal +
    nameLogoFee
  );
}
