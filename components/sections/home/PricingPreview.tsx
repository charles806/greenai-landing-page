import BlurText from "@/components/BlurText";
import { Reveal } from "@/components/animations/reveal";
import { getUsdNgnExchangeRate } from "@/lib/exchangeRate";

import { BYOKExplanation } from "./pricing/BYOKExplanation";
import { PricingPlans } from "./pricing/PricingPlans";
import { PricingFaq } from "./pricing/PricingFaq";
import { UsageModel } from "./pricing/UsageModel";

export async function PricingPreview() {
  const exchangeRate = await getUsdNgnExchangeRate();

  return (
    <section
      id="pricing-preview"
      className="relative scroll-mt-24 border-t border-border"
    >
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <BlurText
              as="h2"
              text="Simple plans. Clear usage."
              effect="focus"
              animateBy="words"
              direction="bottom"
              staggerFrom="start"
              trigger="view"
              delay={80}
              stepDuration={0.45}
              className="max-w-[14ch] text-[clamp(2.25rem,5.5vw,4rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-foreground"
            />
          </div>
          <Reveal delay={0.4} className="lg:col-span-4">
            <p className="max-w-[40ch] text-base leading-7 text-muted">
              Four proposed plans, one hybrid usage model. Your subscription
              sets the plan; credits, quotas and your own provider keys shape
              what you run.
            </p>
          </Reveal>
        </div>

        <PricingPlans exchangeRate={exchangeRate} />
        <UsageModel />
        <BYOKExplanation />
        <PricingFaq />
      </div>
    </section>
  );
}
