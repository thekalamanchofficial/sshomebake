"use client";

import { useMemo, useState } from "react";
import {
  pricingConfig,
  calculateQuote,
} from "@/data/pricing";
import { business } from "@/data/business";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { buildWhatsAppUrl } from "@/lib/utils";

export function QuoteCalculator() {
  const [weight, setWeight] = useState("1");
  const [flavor, setFlavor] = useState(pricingConfig.flavors[0].value);
  const [style, setStyle] = useState(pricingConfig.styles[0].value);
  const [decoration, setDecoration] = useState(
    pricingConfig.decorations[0].value
  );
  const [eggless, setEggless] = useState(false);

  const estimate = useMemo(() => {
    const w = pricingConfig.weights.find((x) => String(x.value) === weight)!;
    const f = pricingConfig.flavors.find((x) => x.value === flavor)!;
    const s = pricingConfig.styles.find((x) => x.value === style)!;
    const d = pricingConfig.decorations.find((x) => x.value === decoration)!;
    return calculateQuote({
      weightKg: w.value,
      weightMultiplier: w.multiplier,
      flavorAddon: f.addon,
      styleMultiplier: s.multiplier,
      decorationAddon: d.addon,
      eggless,
    });
  }, [weight, flavor, style, decoration, eggless]);

  const summary = useMemo(() => {
    const w = pricingConfig.weights.find((x) => String(x.value) === weight)!;
    const f = pricingConfig.flavors.find((x) => x.value === flavor)!;
    const s = pricingConfig.styles.find((x) => x.value === style)!;
    const d = pricingConfig.decorations.find((x) => x.value === decoration)!;
    return { w, f, s, d };
  }, [weight, flavor, style, decoration]);

  function sendQuote() {
    const msg = [
      `*${business.name} — Cake Quote Request*`,
      "",
      `*Weight:* ${summary.w.label}`,
      `*Flavor:* ${summary.f.label}`,
      `*Style:* ${summary.s.label}`,
      `*Decoration:* ${summary.d.label}`,
      `*Eggless:* ${eggless ? "Yes" : "No"}`,
      `*Estimated total:* ₹${estimate} (website estimate)`,
      "",
      "Please confirm final price and delivery.",
    ].join("\n");
    window.open(buildWhatsAppUrl(business.phone, msg), "_blank");
  }

  return (
    <div className="rounded-2xl glass-card p-6 shadow-premium lg:p-8">
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <Label className="mb-2 block">Cake weight</Label>
          <Select
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
          >
            {pricingConfig.weights.map((w) => (
              <option key={w.value} value={String(w.value)}>
                {w.label}
              </option>
            ))}
          </Select>
        </div>
        <div>
          <Label className="mb-2 block">Flavor</Label>
          <Select value={flavor} onChange={(e) => setFlavor(e.target.value)}>
            {pricingConfig.flavors.map((f) => (
              <option key={f.value} value={f.value}>
                {f.label}
              </option>
            ))}
          </Select>
        </div>
        <div>
          <Label className="mb-2 block">Cake style</Label>
          <Select value={style} onChange={(e) => setStyle(e.target.value)}>
            {pricingConfig.styles.map((s) => (
              <option key={s.value} value={s.value}>
                {s.label}
              </option>
            ))}
          </Select>
        </div>
        <div>
          <Label className="mb-2 block">Decoration</Label>
          <Select
            value={decoration}
            onChange={(e) => setDecoration(e.target.value)}
          >
            {pricingConfig.decorations.map((d) => (
              <option key={d.value} value={d.value}>
                {d.label}
              </option>
            ))}
          </Select>
        </div>
        <div className="flex items-center gap-3 sm:col-span-2">
          <input
            id="eggless"
            type="checkbox"
            checked={eggless}
            onChange={(e) => setEggless(e.target.checked)}
            className="h-4 w-4 rounded border-cream-300 text-rose-700 focus:ring-rose-300"
          />
          <Label htmlFor="eggless">Eggless (+12% estimate)</Label>
        </div>
      </div>

      <div className="mt-8 rounded-xl bg-gradient-to-br from-rose-100/50 via-cream-100 to-cream-200/40 p-6 ring-1 ring-rose-200/40">
        <p className="text-sm font-medium text-chocolate-600">Estimated total</p>
        <p className="font-display text-4xl font-semibold text-rose-800 sm:text-5xl">
          ₹{estimate.toLocaleString("en-IN")}
        </p>
        <p className="mt-2 text-xs text-chocolate-500">
          {pricingConfig.disclaimer}
        </p>
      </div>

      <Button className="mt-6 w-full sm:w-auto" onClick={sendQuote}>
        Confirm quote on WhatsApp
      </Button>
    </div>
  );
}
