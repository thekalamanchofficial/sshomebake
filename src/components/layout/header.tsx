"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import { business } from "@/data/business";
import { Button } from "@/components/ui/button";
import { buildWhatsAppUrl } from "@/lib/utils";
import { cn } from "@/lib/utils";

const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/gallery", label: "Gallery" },
  { href: "/order", label: "Order" },
  { href: "/quote", label: "Quote" },
  { href: "/corporate", label: "Corporate" },
  { href: "/testimonials", label: "Reviews" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const waUrl = buildWhatsAppUrl(
    business.phone,
    `Hi ${business.name}, I'd like to order a cake.`
  );

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-all duration-500",
        scrolled
          ? "border-b border-cream-300/40 bg-cream-100/90 shadow-premium backdrop-blur-xl"
          : "border-b border-transparent bg-cream-50/60 backdrop-blur-sm"
      )}
    >
      <div className="mx-auto flex h-[4.25rem] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="group flex flex-col">
          <span className="font-display text-[1.35rem] font-semibold leading-none tracking-tight text-chocolate-900 transition-colors group-hover:text-rose-400">
            SS HOME BAKE
          </span>
          <span className="mt-1 flex items-center gap-2 text-[10px] uppercase tracking-[0.25em] text-chocolate-500">
            <span className="h-px w-4 bg-gradient-to-r from-rose-500 to-transparent" />
            Munnekollal · Bangalore
          </span>
        </Link>

        <nav className="hidden items-center gap-0.5 lg:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "relative rounded-full px-3 py-2 text-sm font-medium transition-colors duration-300",
                pathname === item.href
                  ? "text-rose-400"
                  : "text-chocolate-600 hover:text-rose-400"
              )}
            >
              {pathname === item.href && (
                <motion.span
                  layoutId="nav-pill"
                  className="absolute inset-0 rounded-full bg-rose-100/80 ring-1 ring-rose-200/60"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                />
              )}
              <span className="relative z-10">{item.label}</span>
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <Button variant="ghost" size="sm" asChild>
            <a href={`tel:${business.phone}`}>
              <Phone className="h-4 w-4" />
              Call
            </a>
          </Button>
          <Button variant="whatsapp" size="sm" asChild>
            <a href={waUrl} target="_blank" rel="noopener noreferrer">
              WhatsApp
            </a>
          </Button>
          <Button size="sm" asChild>
            <Link href="/order">Order Now</Link>
          </Button>
        </div>

        <button
          type="button"
          className="rounded-xl p-2.5 text-chocolate-800 transition-colors hover:bg-cream-100 lg:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-cream-300/40 bg-cream-100/95 backdrop-blur-xl lg:hidden"
          >
            <nav className="flex flex-col gap-1 px-4 py-4">
              {nav.map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                >
                  <Link
                    href={item.href}
                    className={cn(
                      "block rounded-xl px-4 py-3 text-sm font-medium transition-colors",
                      pathname === item.href
                        ? "bg-rose-100/60 text-rose-400 ring-1 ring-rose-200/50"
                        : "text-chocolate-700 hover:bg-cream-200"
                    )}
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
            <div className="flex flex-col gap-2 border-t border-cream-100 px-4 py-4">
              <Button variant="whatsapp" asChild>
                <a href={waUrl} target="_blank" rel="noopener noreferrer">
                  WhatsApp Us
                </a>
              </Button>
              <Button asChild>
                <Link href="/order">Order Now</Link>
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
