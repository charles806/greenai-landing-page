import type { Metadata } from "next";

export const SITE_URL = "https://www.greenai.cv";
export const SITE_NAME = "Green AI";
export const HOME_URL = `${SITE_URL}/`;
export const HOME_TITLE = "Green AI | AI Workspace for Research, Writing & Coding";
export const HOME_DESCRIPTION =
  "Research, write, code, create images and learn in one AI-powered workspace. Green AI brings powerful AI capabilities and supported model integrations together.";

// Production Vercel deployments (and local production builds) are indexable;
// preview deployments and dev servers are not.
export const IS_INDEXABLE =
  process.env.VERCEL_ENV !== undefined
    ? process.env.VERCEL_ENV === "production"
    : process.env.NODE_ENV === "production";

const googleVerification = process.env.GOOGLE_SITE_VERIFICATION;
const bingVerification = process.env.BING_SITE_VERIFICATION;

export const verification: Metadata["verification"] = {
  ...(googleVerification ? { google: googleVerification } : {}),
  ...(bingVerification
    ? { other: { "msvalidate.01": bingVerification } }
    : {}),
};

// Only verified product facts: no offers, ratings, reviews, addresses or socials.
export const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
      logo: `${SITE_URL}/logo.png`,
      description:
        "Green AI builds an AI-powered workspace that brings research, writing, coding, image creation and learning together.",
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: SITE_URL,
      inLanguage: "en",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${SITE_URL}/#software`,
      name: SITE_NAME,
      url: SITE_URL,
      description:
        "An AI workspace for research, writing, coding, image creation and learning. Green AI automatically handles model selection and supports Gemini and OpenAI, with Claude and DeepSeek coming soon and a Bring Your Own Model approach.",
      applicationCategory: "BusinessApplication",
      applicationSubCategory: "AI workspace",
      operatingSystem: "Web",
      featureList: [
        "AI research",
        "AI writing",
        "AI coding",
        "AI image creation",
        "AI learning",
        "Automatic model selection",
        "Bring Your Own Model",
      ],
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ],
};
