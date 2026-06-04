"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Star } from "lucide-react";
import { business } from "@/data/business";
import { galleryImages } from "@/data/gallery";
import { Button } from "@/components/ui/button";
import { WhatsAppCTA } from "@/components/shared/whatsapp-cta";

const heroImage =
  galleryImages.find((i) => i.featured) ?? galleryImages[0];

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Ambient orbs */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-32 top-20 h-96 w-96 rounded-full bg-rose-200/30 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-rose-200/25 blur-3xl"
      />

      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:items-center lg:gap-16 lg:py-28 lg:px-8">
        <motion.div variants={stagger} initial="hidden" animate="visible">
          <motion.div variants={item}>
            <div className="inline-flex items-center gap-2 rounded-full glass-card px-4 py-2 text-sm shadow-sm">
              <Star className="h-4 w-4 fill-rose-500 text-rose-500" />
              <span className="text-chocolate-700">
                {business.rating.value} · {business.rating.count}+ ratings on{" "}
                {business.rating.source}
              </span>
            </div>
          </motion.div>

          <motion.h1
            variants={item}
            className="font-display mt-8 text-[2.75rem] font-semibold leading-[1.08] tracking-tight text-chocolate-900 sm:text-5xl lg:text-[3.5rem]"
          >
            Custom Cakes Crafted{" "}
            <span className="gradient-text">For Every Celebration</span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-6 max-w-lg text-lg leading-relaxed text-chocolate-600"
          >
            {business.tagline} Theme cakes, birthday cakes, tea time cakes,
            cupcakes, donuts & cookies — from our home bakery in{" "}
            {business.address.locality}, Bangalore.
          </motion.p>

          <motion.div variants={item} className="mt-10 flex flex-wrap gap-3">
            <Button size="lg" asChild>
              <Link href="/order">
                Order Now
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </Button>
            <WhatsAppCTA size="lg" />
          </motion.div>

          <motion.p
            variants={item}
            className="mt-8 flex items-center gap-2 text-sm text-chocolate-500"
          >
            <Sparkles className="h-4 w-4 text-rose-600" />
            Silver Springs Layout · Marathahalli, Whitefield & Bellandur
          </motion.p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="relative lg:pl-4"
        >
          <div className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-br from-rose-200/30 via-rose-100/20 to-cream-200/20 blur-2xl" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-premium-lg ring-1 ring-cream-300/30">
            <Image
              src={heroImage.src}
              alt={heroImage.alt}
              fill
              className="object-cover transition-transform duration-700 hover:scale-[1.02]"
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-chocolate-950/30 via-transparent to-transparent" />
            {heroImage.isPlaceholder && (
              <span className="absolute bottom-4 left-4 rounded-full bg-black/45 px-3 py-1 text-xs text-white backdrop-blur-sm">
                Placeholder — replace with brand photo
              </span>
            )}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.5 }}
              className="absolute right-4 top-4 rounded-2xl glass-card px-4 py-3 shadow-premium"
            >
              <p className="font-display text-2xl font-semibold text-rose-800">
                5.0
              </p>
              <p className="text-xs text-chocolate-600">Customer loved</p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
