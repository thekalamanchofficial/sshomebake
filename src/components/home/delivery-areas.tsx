"use client";

import { business } from "@/data/business";
import { SectionHeading } from "@/components/shared/section-heading";
import { MapPin } from "lucide-react";
import { FadeIn, StaggerChildren, StaggerItem } from "@/components/shared/fade-in";

export function DeliveryAreas() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <SectionHeading
            eyebrow="Delivery"
            title="Fresh cakes across East Bangalore"
            description="Based in Munnekollal, Marathahalli — confirm your pin code on WhatsApp for delivery slots and charges."
          />
        </FadeIn>

        <StaggerChildren className="mt-12 flex flex-wrap justify-center gap-3">
          {business.deliveryAreas.map((area) => (
            <StaggerItem key={area}>
              <span className="inline-flex items-center gap-2 rounded-full glass-card px-5 py-2.5 text-sm font-medium text-chocolate-800 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-premium">
                <MapPin className="h-3.5 w-3.5 text-rose-600" />
                {area}
              </span>
            </StaggerItem>
          ))}
        </StaggerChildren>

        <FadeIn delay={0.2}>
          <p className="mx-auto mt-10 max-w-xl text-center text-sm text-chocolate-500">
            Custom cakes Bangalore · Birthday cakes Bangalore · Eggless cakes
            Bangalore · Home baker Bangalore · Cakes in Marathahalli, Whitefield
            & Bellandur
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
