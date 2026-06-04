"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { galleryImages } from "@/data/gallery";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { FadeIn, StaggerChildren, StaggerItem } from "@/components/shared/fade-in";
import { cn } from "@/lib/utils";

export function FeaturedGallery() {
  const featured = galleryImages.filter((i) => i.featured).slice(0, 4);

  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <SectionHeading
            eyebrow="Our work"
            title="Celebration cakes you'll love"
            description="Theme cakes, birthdays, anniversaries, corporate events, and eggless options — browse the gallery or share your inspiration on WhatsApp."
          />
        </FadeIn>

        <StaggerChildren className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((img, i) => (
            <StaggerItem
              key={img.id}
              className={cn(i === 0 && "sm:col-span-2 sm:row-span-1 lg:col-span-2")}
            >
              <Link
                href="/gallery"
                className="group relative block aspect-square overflow-hidden rounded-2xl bg-cream-200 shadow-premium ring-1 ring-cream-300/40 transition-all duration-500 hover:-translate-y-1 hover:shadow-premium-lg sm:aspect-auto sm:h-full sm:min-h-[280px]"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-chocolate-950/85 via-chocolate-950/20 to-transparent opacity-90 transition-opacity group-hover:opacity-100" />
                <div className="absolute inset-x-0 bottom-0 translate-y-2 p-5 transition-transform duration-300 group-hover:translate-y-0">
                  <p className="font-display text-lg font-medium text-white">
                    {img.title}
                  </p>
                  <p className="text-sm text-slate-300">{img.category}</p>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-rose-300 opacity-0 transition-opacity group-hover:opacity-100">
                    View in gallery
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerChildren>

        <FadeIn delay={0.2} className="mt-12 text-center">
          <Button variant="secondary" asChild>
            <Link href="/gallery">View full gallery</Link>
          </Button>
        </FadeIn>
      </div>
    </section>
  );
}
