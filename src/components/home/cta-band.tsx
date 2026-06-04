"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { WhatsAppCTA } from "@/components/shared/whatsapp-cta";
import { FadeIn } from "@/components/shared/fade-in";

export function CtaBand() {
  return (
    <section className="px-4 pb-24 sm:px-6">
      <FadeIn className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] shadow-premium-lg">
        <div className="absolute inset-0 bg-gradient-to-br from-chocolate-950 via-cream-50 to-rose-100/60" />
        <div
          aria-hidden
          className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-rose-600/10 blur-3xl"
        />
        <div
          aria-hidden
          className="absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-rose-500/15 blur-3xl"
        />

        <div className="relative px-6 py-16 text-center text-white sm:px-12 sm:py-20">
          <h2 className="font-display text-3xl font-semibold sm:text-4xl lg:text-5xl">
            Ready to order your celebration cake?
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-slate-300">
            Share your occasion, date, and design ideas — we&apos;ll respond on
            WhatsApp with availability and pricing.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Button
              size="lg"
              className="bg-gradient-to-r from-rose-600 to-rose-700 hover:from-rose-500 hover:to-rose-600"
              asChild
            >
              <Link href="/order">Start custom order</Link>
            </Button>
            <WhatsAppCTA
              size="lg"
              message="Hi SS HOME BAKE, I'd like a cake quote for my celebration."
            />
            <Button
              size="lg"
              variant="outline"
              className="border-white/25 bg-white/5 text-white backdrop-blur-sm hover:bg-white/10"
              asChild
            >
              <Link href="/quote">Get instant estimate</Link>
            </Button>
          </div>
        </div>
      </FadeIn>
    </section>
  );
}
