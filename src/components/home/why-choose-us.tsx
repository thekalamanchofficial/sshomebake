"use client";

import { business } from "@/data/business";
import { FadeIn, StaggerChildren, StaggerItem } from "@/components/shared/fade-in";
import { SectionHeading } from "@/components/shared/section-heading";
import { Sparkles } from "lucide-react";

export function WhyChooseUs() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <SectionHeading
            eyebrow="Why us"
            title={`Why families choose ${business.name}`}
            description="Handcrafted celebrations from a trusted Munnekollal home bakery."
          />
        </FadeIn>

        <StaggerChildren className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {business.insights.usps.map((u, i) => (
            <StaggerItem key={u}>
              <div className="group h-full rounded-2xl glass-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-premium">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-rose-100/80 to-rose-50/60 text-rose-400 ring-1 ring-rose-200/40 transition-transform group-hover:scale-105">
                  <Sparkles className="h-5 w-5" />
                </div>
                <p className="text-sm leading-relaxed text-chocolate-700">{u}</p>
                <span className="mt-4 block font-display text-2xl font-light text-chocolate-400">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
            </StaggerItem>
          ))}
        </StaggerChildren>
      </div>
    </section>
  );
}
