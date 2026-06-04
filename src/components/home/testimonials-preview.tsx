"use client";

import Link from "next/link";
import { Star } from "lucide-react";
import { testimonials, aggregateRating } from "@/data/testimonials";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FadeIn, StaggerChildren, StaggerItem } from "@/components/shared/fade-in";

export function TestimonialsPreview() {
  const preview = testimonials.slice(0, 3);

  return (
    <section className="relative py-24">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-rose-100/20 via-cream-100/30 to-transparent"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <SectionHeading
            eyebrow="Reviews"
            title="Loved by Bangalore celebrations"
            description={`${aggregateRating.value} average from ${aggregateRating.count}+ ratings on magicpin.`}
          />
        </FadeIn>

        <StaggerChildren className="mt-14 grid gap-6 md:grid-cols-3">
          {preview.map((t) => (
            <StaggerItem key={t.id}>
              <article className="flex h-full flex-col rounded-2xl glass-card p-7 shadow-premium transition-all duration-300 hover:-translate-y-1 hover:shadow-premium-lg">
                <div className="flex items-center gap-1 text-rose-500">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="mt-5 flex-1 text-sm leading-relaxed text-chocolate-700">
                  &ldquo;{t.review}&rdquo;
                </p>
                <div className="mt-6 flex items-center justify-between border-t border-cream-200/80 pt-4">
                  <p className="text-sm font-medium text-chocolate-900">
                    {t.name}
                  </p>
                  {!t.verified && <Badge variant="muted">Placeholder</Badge>}
                </div>
                <p className="mt-1 text-xs text-chocolate-500">{t.source}</p>
              </article>
            </StaggerItem>
          ))}
        </StaggerChildren>

        <FadeIn delay={0.15} className="mt-12 text-center">
          <Button variant="secondary" asChild>
            <Link href="/testimonials">All reviews</Link>
          </Button>
        </FadeIn>
      </div>
    </section>
  );
}
