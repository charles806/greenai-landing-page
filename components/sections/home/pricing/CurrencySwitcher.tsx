"use client";

import RubberSegment from "@/components/react-bits/RubberSegment";

import type { DisplayCurrency } from "@/lib/currency";

type CurrencySwitcherProps = {
  value: DisplayCurrency;
  onChange: (value: DisplayCurrency) => void;
  disabled?: boolean;
};

const ITEMS = [
  { value: "USD", label: "USD $" },
  { value: "NGN", label: "NGN ₦" },
];

export function CurrencySwitcher({
  value,
  onChange,
  disabled = false,
}: CurrencySwitcherProps) {
  return (
    <RubberSegment
      aria-label="Display currency"
      items={ITEMS}
      value={value}
      onChange={(next) => {
        if (next === "USD" || next === "NGN") onChange(next);
      }}
      disabled={disabled}
      size="md"
      radius={14}
      inset={4}
      trackColor="var(--surface-elevated)"
      thumbColor="var(--foreground)"
      textColor="var(--muted)"
      activeTextColor="var(--background)"
    />
  );
}
