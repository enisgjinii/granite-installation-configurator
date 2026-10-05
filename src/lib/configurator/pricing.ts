/**
 * Review-only pricing: the configurator never shows numeric prices.
 * It prepares the specification for personal review by Granite
 * Installation — the estimator costs every job by hand.
 */

export const PRICE_INFLUENCES = [
  "Stone choice and slab availability",
  "Total worktop area and number of joints",
  "20mm vs 30mm thickness and edge profile",
  "Upstands, splashbacks and cladding",
  "Island size and waterfall ends",
  "Sink and hob cut-outs and finishing",
  "Access, templating and installation detail",
] as const;
