// SPDX-License-Identifier: MIT
// Copyright (c) 2026 ayleen

// Unified website pricing — single source for all calculators and static HTML.
// CI compares this current schedule with src/usage.js DEEPSEEK_PRICING. Prices
// are USD per 1M tokens.
// Profile: 28K in + 4.7K out per delegated request, summary 1.5K in + 0.3K out read by primary.
export const PROFILE = { inK: 28, outK: 4.7, sumInK: 1.5, sumOutK: 0.3 };

export const ANTHROPIC = {
  // https://www.anthropic.com/news/claude-opus-4-7  —  $5/$25
  // Sonnet 4 pricing is $3/$15 (standard)
  sonnet: { input: 3, output: 15 },
  opus: { input: 5, output: 25 },
};

export const DEEPSEEK = {
  // Off-peak calculator defaults; the direct API's peak rates are 2×.
  standard: { input: 0.15, cache: 0.003, output: 0.60 },
  advanced: { input: 0.66, cache: 0.022, output: 1.98 },
  standardPeak: { input: 0.30, cache: 0.006, output: 1.20 },
  advancedPeak: { input: 1.32, cache: 0.044, output: 3.96 },
};

export const DEEPSEEK_EFFECTIVE_AT = "2026-09-10T04:00:00.000Z";
export const DEEPSEEK_SOURCE = {
  notice: "https://api-docs.deepseek.com/news/news260910/",
  priceCard: "https://api-docs.deepseek.com/img/v4.1_260910_price_en.jpeg",
};

export function primaryPerReq(model) {
  const p = ANTHROPIC[model];
  return (PROFILE.inK * p.input + PROFILE.outK * p.output) / 1000;
}

export function summaryPerReq(model) {
  const p = ANTHROPIC[model];
  return (PROFILE.sumInK * p.input + PROFILE.sumOutK * p.output) / 1000;
}

export function delegatedPerReq(modelClass, cacheHit) {
  const d = DEEPSEEK[modelClass];
  const inUncached = PROFILE.inK * (1 - cacheHit / 100) * d.input / 1000;
  const inCache = PROFILE.inK * (cacheHit / 100) * d.cache / 1000;
  const out = PROFILE.outK * d.output / 1000;
  return inUncached + inCache + out;
}

export function trissPerReq(primaryModel, providerModel, cacheHit) {
  return delegatedPerReq(providerModel, cacheHit) + summaryPerReq(primaryModel);
}

// Default calculator state (shared by index and cost)
export const DEFAULTS = { reqs: 40, share: 65, primary: "sonnet", providerModel: "standard", cacheHit: 77 };

export function calcMonthly({ reqs, share, primary, providerModel, cacheHit }) {
  const monthly = reqs * 30;
  const delegated = monthly * (share / 100);
  const kept = monthly - delegated;
  const primaryPer = primaryPerReq(primary);
  const trissPer = trissPerReq(primary, providerModel, cacheHit);
  const without = monthly * primaryPer;
  const withTriss = kept * primaryPer + delegated * trissPer;
  return { monthly, without, withTriss, saved: without - withTriss, primaryPer, trissPer };
}
