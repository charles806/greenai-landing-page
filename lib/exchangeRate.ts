import { cacheLife } from "next/cache";

import { parseUsdNgnRate, type ExchangeRateInfo } from "@/lib/currency";

const EXCHANGE_RATE_URL = "https://api.api-ninjas.com/v1/exchangerate?pair=USD_NGN";
const CACHE_SECONDS = 1_209_600; // 14 days

// Last valid rate seen by this server instance; kept when the API fails.
let lastValid: ExchangeRateInfo = {
  available: false,
  rate: null,
  updatedAt: null,
};

async function fetchUsdNgnRate(): Promise<{ rate: number; updatedAt: string }> {
  "use cache";
  cacheLife({
    stale: 300,
    revalidate: CACHE_SECONDS,
    expire: CACHE_SECONDS * 2,
  });

  const apiKey = process.env.API_NINJAS_API_KEY;
  if (!apiKey) throw new Error("API_NINJAS_API_KEY is not configured");

  const response = await fetch(EXCHANGE_RATE_URL, {
    headers: { "X-Api-Key": apiKey },
  });
  if (!response.ok) {
    throw new Error(`Exchange rate API returned ${response.status}`);
  }

  const rate = parseUsdNgnRate(await response.json());
  if (rate === null) {
    throw new Error("Exchange rate API returned an invalid rate");
  }

  return { rate, updatedAt: new Date().toISOString() };
}

export async function getUsdNgnExchangeRate(): Promise<ExchangeRateInfo> {
  try {
    const fresh = await fetchUsdNgnRate();
    lastValid = {
      available: true,
      rate: fresh.rate,
      updatedAt: fresh.updatedAt,
    };
  } catch {
    // Keep the last valid rate; never replace it with zero or an invalid value.
  }
  return lastValid;
}
