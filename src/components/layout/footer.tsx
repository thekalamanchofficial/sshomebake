"use client";

import Link from "next/link";
import { Share2, Video, Globe } from "lucide-react";
import { business } from "@/data/business";
import { FadeIn } from "@/components/shared/fade-in";

export function Footer() {
  return (
    <footer className="relative mt-auto overflow-hidden border-t border-slate-800 bg-chocolate-950 text-slate-200">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-rose-500/40 to-transparent"
      />

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
            <div>
              <p className="font-display text-3xl font-semibold text-white">
                {business.name}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">
                {business.tagline}
              </p>
              <p className="mt-4 text-sm text-slate-500">
                {business.address.full}
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-rose-400">
                Quick links
              </p>
              <ul className="mt-5 space-y-3 text-sm text-slate-400">
                {[
                  ["/gallery", "Cake Gallery"],
                  ["/order", "Custom Order"],
                  ["/quote", "Instant Quote"],
                  ["/corporate", "Corporate Orders"],
                ].map(([href, label]) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="transition-colors hover:text-rose-300"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-rose-400">
                Service areas
              </p>
              <ul className="mt-5 space-y-3 text-sm text-slate-400">
                <li>Cakes in Marathahalli</li>
                <li>Cakes in Whitefield</li>
                <li>Cakes in Bellandur</li>
                <li>Custom Cakes Bangalore</li>
              </ul>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-rose-400">
                Connect
              </p>
              <p className="mt-5 text-sm">
                <a
                  href={`tel:${business.phone}`}
                  className="transition-colors hover:text-rose-300"
                >
                  {business.phoneDisplay}
                </a>
              </p>
              <p className="mt-2 text-sm text-slate-500">
                {business.email}{" "}
                <span className="text-xs">(placeholder)</span>
              </p>
              <div className="mt-5 flex gap-3">
                <a
                  href={business.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                    className="rounded-full border border-white/10 bg-white/5 p-2.5 transition-all hover:border-rose-500/30 hover:bg-white/10"
                  aria-label="Instagram"
                >
                  <Share2 className="h-5 w-5" />
                </a>
                <a
                  href={business.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                    className="rounded-full border border-white/10 bg-white/5 p-2.5 transition-all hover:border-rose-500/30 hover:bg-white/10"
                  aria-label="Facebook"
                >
                  <Globe className="h-5 w-5" />
                </a>
                <a
                  href={business.social.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                    className="rounded-full border border-white/10 bg-white/5 p-2.5 transition-all hover:border-rose-500/30 hover:bg-white/10"
                  aria-label="YouTube"
                >
                  <Video className="h-5 w-5" />
                </a>
              </div>
            </div>
          </div>
        </FadeIn>

        <div className="mt-14 border-t border-white/10 pt-8 text-center text-xs text-slate-500">
          © {new Date().getFullYear()} {business.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
