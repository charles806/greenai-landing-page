import type { Metadata } from "next";

import { FAQ } from "@/components/sections/home/FAQ";
import { Features } from "@/components/sections/home/Features";
import { FinalCTA } from "@/components/sections/home/FinalCTA";
import { Hero } from "@/components/sections/home/Hero";
import { HowItWorks } from "@/components/sections/home/HowItWorks";
import { ModelEcosystem } from "@/components/sections/home/ModelEcosystem";
import { PricingPreview } from "@/components/sections/home/PricingPreview";
import {
  HOME_DESCRIPTION,
  HOME_TITLE,
  HOME_URL,
  SITE_NAME,
  jsonLd,
} from "@/lib/seo";

export const metadata: Metadata = {
  title: { absolute: HOME_TITLE },
  description: HOME_DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "en_US",
    url: HOME_URL,
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <main className="flex-1">
        <Hero />
        <Features />
        <ModelEcosystem />
        <HowItWorks />
        <PricingPreview />
        <FAQ />
        <FinalCTA />
      </main>
    </>
  );
}
