import assert from "node:assert/strict";
import test from "node:test";

import {
  convertUsdToNgn,
  formatExchangeRate,
  formatPlanPrice,
  formatRateUpdatedAt,
  parseUsdNgnRate,
  roundUpExchangeRate,
} from "./currency.ts";

test("rounds exchange rate up to two decimals", () => {
  assert.equal(roundUpExchangeRate(1393.401), 1393.41);
  assert.equal(roundUpExchangeRate(1393.41), 1393.41);
  assert.equal(roundUpExchangeRate(1500), 1500);
});

test("converts plan prices up to whole naira", () => {
  const rate = roundUpExchangeRate(1393.401);
  assert.equal(convertUsdToNgn(0, rate), 0);
  assert.equal(convertUsdToNgn(10, rate), 13935);
  assert.equal(convertUsdToNgn(25, rate), 34836);
  assert.equal(convertUsdToNgn(100, rate), 139341);
});

test("parses valid API payloads and rejects invalid rates", () => {
  assert.equal(
    parseUsdNgnRate({ currency_pair: "USD_NGN", exchange_rate: 1398.509888 }),
    1398.51,
  );
  assert.equal(parseUsdNgnRate({ pair: "USD_NGN", rate: 1393.401 }), 1393.41);
  assert.equal(parseUsdNgnRate({ rate: 0 }), null);
  assert.equal(parseUsdNgnRate({ exchange_rate: 0 }), null);
  assert.equal(parseUsdNgnRate({ rate: -5 }), null);
  assert.equal(parseUsdNgnRate({ rate: "abc" }), null);
  assert.equal(parseUsdNgnRate({ rate: 5_000_000 }), null);
  assert.equal(parseUsdNgnRate(null), null);
});

test("formats USD and NGN without decimals", () => {
  assert.equal(formatPlanPrice(0, "USD", null), "$0");
  assert.equal(formatPlanPrice(25, "USD", null), "$25");
  assert.equal(formatPlanPrice(10, "NGN", 1393.41), "₦13,935");
  assert.equal(formatPlanPrice(100, "NGN", 1393.41), "₦139,341");
  assert.equal(formatPlanPrice(10, "NGN", null), "$10");
});

test("formats exchange rate and timestamp deterministically", () => {
  assert.equal(formatExchangeRate(1393.41), "1 USD ≈ ₦1,393.41");
  assert.equal(formatRateUpdatedAt("2026-12-24T10:00:00.000Z"), "24 Dec 2026");
  assert.equal(formatRateUpdatedAt("not-a-date"), "");
});
