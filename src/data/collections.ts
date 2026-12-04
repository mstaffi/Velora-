export type Collection = {
  slug: string;
  name: string;
  description: string;
  group: "signature" | "personalized" | "corporate";
};

export const collections: Collection[] = [
  {
    slug: "signature-edits",
    name: "Signature Edits",
    description:
      "Five house candy arrangements — blush, blue, colour pop, chocolate, and the VELORA Grand.",
    group: "signature",
  },
];

export const colourThemes = [
  { id: "pink", name: "Pink", swatch: "#E8C9C9" },
  { id: "blue", name: "Blue", swatch: "#A8C4D8" },
  { id: "rainbow", name: "Multicolour", swatch: "#C5A078" },
  { id: "chocolate", name: "Chocolate", swatch: "#493632" },
  { id: "custom", name: "Custom", swatch: "#B98F91" },
] as const;

export type ColourThemeId = (typeof colourThemes)[number]["id"];

export const occasions = [
  { id: "birthday", name: "Birthday", href: "/shop?occasion=birthday" },
  { id: "thank-you", name: "Thank You", href: "/shop?occasion=thank-you" },
  { id: "congratulations", name: "Congratulations", href: "/shop?occasion=congratulations" },
  { id: "romance", name: "Romance", href: "/shop?occasion=romance" },
  { id: "new-baby", name: "New Baby", href: "/shop?occasion=new-baby" },
  { id: "celebration", name: "Celebration", href: "/shop?occasion=celebration" },
  { id: "milestone", name: "Milestone", href: "/shop?occasion=milestone" },
  { id: "corporate", name: "Corporate", href: "/corporate" },
  { id: "just-because", name: "Just Because", href: "/shop?occasion=just-because" },
] as const;
