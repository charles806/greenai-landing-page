export type DisplayCurrency = "USD" | "NGN";

export type ExchangeRateInfo = {
  available: boolean;
  rate: number | null;
  updatedAt: string | null;
};

// Round the exchange rate UP to two decimal places.
export const roundUpExchangeRate = (rate: number) =>
  Math.ceil(rate * 100) / 100;

// Round each converted plan price UP to the next whole naira.
export const convertUsdToNgn = (usdPrice: number, roundedRate: number) =>
  Math.ceil(usdPrice * roundedRate);

export function parseUsdNgnRate(payload: unknown): number | null {
  if (!payload || typeof payload !== "object") return null;
  const data = payload as { rate?: unknown; exchange_rate?: unknown };
  const raw = Number(data.exchange_rate ?? data.rate);
  if (!Number.isFinite(raw) || raw <= 0 || raw > 1_000_000) return null;
  return roundUpExchangeRate(raw);
}

export function formatPlanPrice(
  usdPrice: number,
  currency: DisplayCurrency,
  ngnRate: number | null,
): string {
  if (currency === "NGN" && ngnRate !== null) {
    return new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: "NGN",
      currencyDisplay: "narrowSymbol",
      maximumFractionDigits: 0,
    }).format(convertUsdToNgn(usdPrice, ngnRate));
  }
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    currencyDisplay: "narrowSymbol",
    maximumFractionDigits: 0,
  }).format(usdPrice);
}

export function formatExchangeRate(rate: number): string {
  const formatted = new Intl.NumberFormat("en-NG", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(rate);
  return `1 USD ≈ ₦${formatted}`;
}

export function formatRateUpdatedAt(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}
