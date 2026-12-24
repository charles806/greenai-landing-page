import type { MetadataRoute } from "next";

import { HOME_URL } from "@/lib/seo";

// Add future public routes here once their pages exist (see SEO_STRATEGY.md).
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: HOME_URL,
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
