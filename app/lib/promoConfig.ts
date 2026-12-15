// Plain constants (no "use client") so the server layout can import them too.
export const PROMO = {
  enabled: true,
  endsAt: "2026-12-31T23:59:59+01:00",
  endsLabel: "31 grudnia",
  // months of the plan -> free bonus months
  bonus: { 6: 1, 12: 3 } as Record<number, number>,
  // Promo price = normal price x multiplier (1 device: 6 mo 42 -> 49, 12 mo 62 -> 71)
  // Plain price cut (no bonus months): 1 month 15 -> 13
  discount: { 1: 13 / 15 } as Record<number, number>,
  priceMultiplier: { 6: 49 / 42, 12: 71 / 62 } as Record<number, number>,
};
