import { Reveal } from "@/components/animations/reveal";

import { PRICING_FAQ } from "./pricingData";

export function PricingFaq() {
  return (
    <div className="mt-16 sm:mt-20">
      <div className="grid gap-6 lg:grid-cols-12 lg:items-start lg:gap-10">
        <Reveal className="lg:col-span-4">
          <h3 className="text-[clamp(1.5rem,2.6vw,2rem)] font-semibold leading-[1.1] tracking-[-0.035em] text-foreground">
            Pricing questions.
          </h3>
          <p className="mt-3 max-w-[34ch] text-sm leading-7 text-muted">
            The short version of how plans, credits and BYOK fit together.
          </p>
        </Reveal>

        <Reveal delay={0.12} className="lg:col-span-8">
          <dl className="divide-y divide-border border-y border-border">
            {PRICING_FAQ.map((item) => (
              <div
                key={item.question}
                className="grid gap-2 py-5 sm:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] sm:gap-8"
              >
                <dt className="text-sm font-semibold tracking-[-0.01em] text-foreground">
                  {item.question}
                </dt>
                <dd className="text-sm leading-6 text-muted">{item.answer}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </div>
  );
}
