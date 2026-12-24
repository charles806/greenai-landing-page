import type { DisplayCurrency } from "@/lib/currency";
import { GET_STARTED_URL } from "@/lib/site";

// Pricing publication control: flip to "approved" once Green AI Pricing
// Strategy is signed off. While "proposed", every price surface is labelled.
export const PRICING_STATUS: "proposed" | "approved" = "proposed";
export const PRICING_IS_PROPOSED = PRICING_STATUS === "proposed";

export const CURRENCY_STORAGE_KEY = "greenai-display-currency";
export const DEFAULT_CURRENCY: DisplayCurrency = "USD";
export const SUPPORTED_CURRENCIES: DisplayCurrency[] = ["USD", "NGN"];

export type PricingPlanId = "free" | "plus" | "pro" | "max";

export type PricingPlan = {
  id: PricingPlanId;
  name: string;
  priceUsd: number;
  audience: string;
  description: string;
  cta: string;
  recommended?: boolean;
};

// Source of truth: Green AI Pricing Strategy v0.2 (proposed). Prices in USD.
export const PRICING_PLANS: PricingPlan[] = [
  {
    id: "free",
    name: "Free",
    priceUsd: 0,
    audience: "New users, learners and evaluators.",
    description: "Experience Green AI's core value with controlled usage.",
    cta: "Start free",
  },
  {
    id: "plus",
    name: "Plus",
    priceUsd: 10,
    audience: "Casual developers and learners.",
    description: "Regular individual use with moderate managed AI access.",
    cta: "Choose Plus",
  },
  {
    id: "pro",
    name: "Pro",
    priceUsd: 25,
    audience: "Active developers and serious project builders.",
    description:
      "The primary paid plan, offering stronger coding, research and creation workflows.",
    cta: "Choose Pro",
    recommended: true,
  },
  {
    id: "max",
    name: "Max",
    priceUsd: 100,
    audience: "Power users and intensive individual workflows.",
    description: "Highest standard allowance and priority processing.",
    cta: "Choose Max",
  },
];

export const PLAN_CTA_HREF = GET_STARTED_URL;

export type FeatureMatrixRow = {
  capability: string;
  values: [string, string, string, string];
};

// Illustrative differentiation from the pricing draft; subject to product readiness.
export const FEATURE_MATRIX: FeatureMatrixRow[] = [
  { capability: "AI chat", values: ["Limited", "Included", "Included", "Included"] },
  { capability: "Code generation", values: ["Limited", "Standard", "Advanced", "Extended"] },
  { capability: "Debugging", values: ["Basic", "Advanced", "Advanced", "Advanced"] },
  {
    capability: "Agentic coding",
    values: ["Very limited", "Standard", "Extended", "Highest allowance"],
  },
  { capability: "Codebase analysis", values: ["Basic", "Standard", "Advanced", "Extended"] },
  { capability: "Documentation", values: ["Basic", "Standard", "Advanced", "Extended"] },
  { capability: "Web research", values: ["Limited", "Standard", "Advanced", "Extended"] },
  { capability: "Deep research", values: ["Unavailable", "Limited", "Included", "Extended"] },
  { capability: "BYOK", values: ["Limited", "Included", "Included", "Included"] },
];

export const ROADMAP_CAPABILITIES = [
  "Design generation",
  "Manual editing",
  "Architecture diagrams",
  "Design-to-code",
];

export type UsageLayer = {
  index: string;
  title: string;
  description: string;
  items: string[];
  note: string;
};

export const USAGE_LAYERS: UsageLayer[] = [
  {
    index: "01",
    title: "Monthly Green AI credits",
    description: "Credits meter managed AI usage across product areas.",
    items: [
      "Coding",
      "Agent tasks",
      "Research",
      "Documentation",
      "AI design",
      "Architecture generation",
    ],
    note: "Credit allowances have not been finalised.",
  },
  {
    index: "02",
    title: "Feature-specific quotas",
    description:
      "Some operations have independent limits even when you still have credits.",
    items: [
      "Deep research",
      "Image generation",
      "Concurrent agents",
      "Task duration",
      "Upload size",
      "Project context size",
    ],
    note: "Quota values vary by plan and have not been finalised.",
  },
];

export const PRICING_FAQ = [
  {
    question: "Is this the final pricing?",
    answer:
      "No. These prices are proposed and shown for preview. They may change before launch.",
  },
  {
    question: "What does \u201cIncluded\u201d mean?",
    answer:
      "Included means the feature is available on the plan. It does not mean unlimited consumption.",
  },
  {
    question: "Can I pay in Naira?",
    answer:
      "Naira amounts are approximate conversions shown for display only. Final billing currency and exchange rate are subject to confirmation.",
  },
  {
    question: "How is usage billed?",
    answer:
      "Each plan sets a subscription price. Managed usage is metered through monthly credits and feature-specific quotas, while calls made with your own model-provider credentials are paid directly to that provider.",
  },
] as const;
