/** Configurable pricing for the instant quote calculator (INR, estimates only). */
export const pricingConfig = {
  currency: "INR",
  disclaimer:
    "Estimates only. Final price depends on design complexity, ingredients, and delivery. Confirm on WhatsApp.",
  basePerKg: 900,
  weights: [
    { label: "0.5 kg", value: 0.5, multiplier: 1.15 },
    { label: "1 kg", value: 1, multiplier: 1 },
    { label: "1.5 kg", value: 1.5, multiplier: 0.97 },
    { label: "2 kg", value: 2, multiplier: 0.95 },
    { label: "3 kg", value: 3, multiplier: 0.92 },
  ],
  flavors: [
    { label: "Vanilla", value: "vanilla", addon: 0 },
    { label: "Chocolate", value: "chocolate", addon: 50 },
    { label: "Red Velvet", value: "red-velvet", addon: 120 },
    { label: "Butterscotch", value: "butterscotch", addon: 80 },
    { label: "Black Forest", value: "black-forest", addon: 100 },
    { label: "Pineapple", value: "pineapple", addon: 60 },
    { label: "Fruit", value: "fruit", addon: 90 },
    { label: "[Custom flavor]", value: "custom", addon: 150 },
  ],
  styles: [
    { label: "Classic frosted", value: "classic", multiplier: 1 },
    { label: "Designer / fondant", value: "designer", multiplier: 1.45 },
    { label: "Photo cake", value: "photo", multiplier: 1.35 },
    { label: "Tiered", value: "tiered", multiplier: 1.6 },
  ],
  decorations: [
    { label: "Minimal", value: "minimal", addon: 0 },
    { label: "Standard florals & toppers", value: "standard", addon: 250 },
    { label: "Premium theme props", value: "premium", addon: 600 },
    { label: "Full custom sculpt", value: "sculpt", addon: 1200 },
  ],
  egglessSurcharge: 0.12,
};

export function calculateQuote(params: {
  weightKg: number;
  flavorAddon: number;
  styleMultiplier: number;
  decorationAddon: number;
  eggless: boolean;
  weightMultiplier: number;
}): number {
  const {
    weightKg,
    flavorAddon,
    styleMultiplier,
    decorationAddon,
    eggless,
    weightMultiplier,
  } = params;
  const base =
    pricingConfig.basePerKg *
    weightKg *
    weightMultiplier *
    styleMultiplier;
  let total = base + flavorAddon + decorationAddon;
  if (eggless) total *= 1 + pricingConfig.egglessSurcharge;
  return Math.round(total);
}
