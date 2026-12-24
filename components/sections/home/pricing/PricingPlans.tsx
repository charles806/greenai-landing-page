"use client";

import { useSyncExternalStore } from "react";

import { Reveal } from "@/components/animations/reveal";
import {
  formatExchangeRate,
  formatRateUpdatedAt,
  type DisplayCurrency,
  type ExchangeRateInfo,
} from "@/lib/currency";

import { CurrencySwitcher } from "./CurrencySwitcher";
import { PricingPlanCard } from "./PricingPlanCard";
import {
  CURRENCY_STORAGE_KEY,
  DEFAULT_CURRENCY,
  PRICING_IS_PROPOSED,
  PRICING_PLANS,
} from "./pricingData";

type PricingPlansProps = {
  exchangeRate: ExchangeRateInfo;
};

const CURRENCY_EVENT = "greenai-currency-change";

const readStoredCurrency = (): DisplayCurrency => {
  try {
    return localStorage.getItem(CURRENCY_STORAGE_KEY) === "NGN" ? "NGN" : "USD";
  } catch {
    return DEFAULT_CURRENCY;
  }
};

const subscribeCurrency = (onChange: () => void) => {
  window.addEventListener(CURRENCY_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(CURRENCY_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
};

export function PricingPlans({ exchangeRate }: PricingPlansProps) {
  const ngnAvailable =
    exchangeRate.available &&
    exchangeRate.rate !== null &&
    exchangeRate.rate > 0;
  const ngnRate = ngnAvailable ? exchangeRate.rate : null;

  const stored = useSyncExternalStore(
    subscribeCurrency,
    readStoredCurrency,
    () => DEFAULT_CURRENCY,
  );
  const currency: DisplayCurrency =
    stored === "NGN" && ngnAvailable ? "NGN" : DEFAULT_CURRENCY;

  const changeCurrency = (next: DisplayCurrency) => {
    if (next === "NGN" && !ngnAvailable) return;
    try {
      localStorage.setItem(CURRENCY_STORAGE_KEY, next);
    } catch {
      // Storage can be unavailable; the switch still applies for this visit.
    }
    window.dispatchEvent(new Event(CURRENCY_EVENT));
  };

  const updatedLabel = exchangeRate.updatedAt
    ? formatRateUpdatedAt(exchangeRate.updatedAt)
    : "";

  return (
    <div className="mt-10 sm:mt-12">
      <Reveal distance={16}>
        <div className="flex flex-col gap-4 border-y border-border py-5 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
              Display currency
            </span>
            <CurrencySwitcher
              value={currency}
              onChange={changeCurrency}
              disabled={!ngnAvailable}
            />
          </div>

          <p className="text-xs leading-5 text-muted">
            {ngnAvailable && ngnRate !== null ? (
              <>
                <span className="tabular-nums">
                  {formatExchangeRate(ngnRate)}
                </span>
                {updatedLabel ? <> · Updated {updatedLabel}</> : null}
              </>
            ) : (
              "Naira display is unavailable right now. Prices are shown in USD."
            )}
          </p>
        </div>
      </Reveal>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 cursor-pointer">
        {PRICING_PLANS.map((plan, index) => (
          <Reveal
            key={plan.id}
            delay={0.06 * index}
            distance={24}
            className="h-full"
          >
            <PricingPlanCard
              plan={plan}
              currency={currency}
              ngnRate={ngnRate}
            />
          </Reveal>
        ))}
      </div>

      <div className="mt-5 min-h-5">
        {currency === "NGN" ? (
          <p className="text-xs leading-5 text-muted">
            Approximate Naira equivalent. Final billing currency and exchange
            rate are subject to confirmation.
          </p>
        ) : PRICING_IS_PROPOSED ? (
          <p className="text-xs leading-5 text-muted">
            Proposed pricing shown for preview. Amounts and plan details may
            change before launch.
          </p>
        ) : null}
      </div>
    </div>
  );
}
