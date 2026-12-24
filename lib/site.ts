export const GET_STARTED_URL = "https://www.greenai.cv/login";

// Only "/" is implemented. Section anchors point at real homepage sections
// until /product, /models, /pricing and /about routes exist.
export const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "Product", href: "/#features" },
  { label: "Models", href: "/#model-ecosystem" },
  { label: "Pricing", href: "/#pricing-preview" },
  { label: "About", href: "/#faq" },
] as const;

export const FOOTER_SECTIONS = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "/#features" },
      { label: "Models", href: "/#model-ecosystem" },
      { label: "Pricing preview", href: "/#pricing-preview" },
    ],
  },
  {
    title: "Explore",
    links: [
      { label: "How it works", href: "/#how-it-works" },
      { label: "FAQ", href: "/#faq" },
      { label: "Get started", href: "/#get-started" },
    ],
  },
] as const;
