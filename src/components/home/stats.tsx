"use client";

import { business } from "@/data/business";
import { StaggerChildren, StaggerItem } from "@/components/shared/fade-in";

const stats = [
  {
    label: "Customer rating",
    value: `${business.rating.value}/5`,
    sub: `${business.rating.count}+ on ${business.rating.source}`,
  },
  {
    label: "Indicative pricing",
    value: `₹${business.priceForTwo}`,
    sub: "for two (listing reference)",
  },
  {
    label: "Product range",
    value: "6+",
    sub: "cakes, cupcakes, donuts & more",
  },
  {
    label: "Delivery zones",
    value: "8+",
    sub: "East Bangalore localities",
  },
];

export function Stats() {
  return (
    <section className="relative py-6">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <StaggerChildren className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          {stats.map((stat) => (
            <StaggerItem key={stat.label}>
              <div className="group rounded-2xl glass-card p-6 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-premium">
                <p className="font-display text-3xl font-semibold text-rose-400 transition-colors group-hover:text-rose-300 sm:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-2 text-sm font-medium text-chocolate-900">
                  {stat.label}
                </p>
                <p className="mt-1 text-xs text-chocolate-500">{stat.sub}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerChildren>
      </div>
    </section>
  );
}
