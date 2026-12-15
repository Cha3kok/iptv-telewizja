// Plain constants (no "use client") so the server layout can import them too.
export const PROMO = {
  enabled: true,
  endsAt: "2026-12-31T23:59:59+01:00",
  endsLabel: "31 grudnia",
  // months of the plan -> free bonus months
  bonus: { 6: 1, 12: 3 } as Record<number, number>,
};
