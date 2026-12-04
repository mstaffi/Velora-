export type Option = {
  id: string;
  name: string;
  price: number;
  description?: string;
  swatch?: string;
};

export const boxSizes: Option[] = [
  { id: "petite", name: "Petite", price: 28, description: "Intimate gestures, 4–6 items" },
  { id: "classic", name: "Classic", price: 42, description: "Our signature size, 6–9 items" },
  { id: "grand", name: "Grand", price: 68, description: "Abundant presentation, 9–12 items" },
];

export const boxColours: Option[] = [
  { id: "dusty-rose", name: "Dusty Rose", price: 0, swatch: "#E8C9C9" },
  { id: "warm-ivory", name: "Warm Ivory", price: 0, swatch: "#F7F0E9" },
  { id: "rose-beige", name: "Rose Beige", price: 0, swatch: "#EADFD9" },
  { id: "deep-espresso", name: "Deep Espresso", price: 8, swatch: "#493632" },
  { id: "champagne", name: "Champagne Soft", price: 6, swatch: "#C5A078" },
];

export const treats: Option[] = [
  { id: "belgian-truffles", name: "Belgian Truffles (6)", price: 28 },
  { id: "sea-salt-caramels", name: "Sea Salt Caramels (8)", price: 22 },
  { id: "gold-almonds", name: "Gold-Dusted Almonds", price: 18 },
  { id: "macaron-trio", name: "Macaron Trio", price: 24 },
  { id: "shortbread", name: "Artisan Shortbread Tin", price: 20 },
  { id: "sparkling-cordial", name: "Sparkling Cordial", price: 26 },
  { id: "none-treats", name: "No treats", price: 0 },
];

export const florals: Option[] = [
  { id: "dried-bouquet", name: "Dried Floral Accent", price: 32 },
  { id: "preserved-rose", name: "Single Preserved Rose", price: 48 },
  { id: "babys-breath", name: "Baby’s Breath Sprig", price: 16 },
  { id: "eucalyptus", name: "Eucalyptus Bundle", price: 22 },
  { id: "none-floral", name: "No florals", price: 0 },
];

export const personalItems: Option[] = [
  { id: "candle", name: "Soy Wax Candle", price: 34 },
  { id: "journal", name: "Linen Journal", price: 38 },
  { id: "silk-scarf", name: "Silk Scarf Square", price: 52 },
  { id: "jewellery-tray", name: "Ceramic Jewellery Tray", price: 36 },
  { id: "eye-mask", name: "Silk Eye Mask", price: 28 },
  { id: "none-personal", name: "No personal item", price: 0 },
];

export const ribbonColours: Option[] = [
  { id: "champagne-satin", name: "Champagne Satin", price: 0, swatch: "#C5A078" },
  { id: "antique-rose", name: "Antique Rose", price: 0, swatch: "#B98F91" },
  { id: "ivory", name: "Warm Ivory", price: 0, swatch: "#F7F0E9" },
  { id: "espresso", name: "Deep Espresso", price: 0, swatch: "#493632" },
  { id: "blush", name: "Dusty Rose", price: 0, swatch: "#E8C9C9" },
];

export const BUILD_BASE_FEE = 18;

export type BuildConfig = {
  sizeId: string;
  colourId: string;
  treatIds: string[];
  floralId: string;
  personalId: string;
  message: string;
  ribbonId: string;
  referenceImageName?: string;
};

export function findOption(options: Option[], id: string): Option | undefined {
  return options.find((o) => o.id === id);
}

export function calculateBuildPrice(config: BuildConfig): number {
  const size = findOption(boxSizes, config.sizeId);
  const colour = findOption(boxColours, config.colourId);
  const floral = findOption(florals, config.floralId);
  const personal = findOption(personalItems, config.personalId);
  const ribbon = findOption(ribbonColours, config.ribbonId);
  const treatTotal = config.treatIds.reduce((sum, id) => {
    const t = findOption(treats, id);
    return sum + (t?.price ?? 0);
  }, 0);

  return (
    BUILD_BASE_FEE +
    (size?.price ?? 0) +
    (colour?.price ?? 0) +
    treatTotal +
    (floral?.price ?? 0) +
    (personal?.price ?? 0) +
    (ribbon?.price ?? 0)
  );
}
