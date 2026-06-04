"use client";

import { MessageCircle } from "lucide-react";
import { business } from "@/data/business";
import { buildWhatsAppUrl } from "@/lib/utils";

export function FloatingWhatsApp() {
  const url = buildWhatsAppUrl(
    business.phone,
    `Hi ${business.name}, I'd like to enquire about a custom cake.`
  );

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-premium-lg transition-transform hover:scale-105 active:scale-95 motion-safe:animate-float"
    >
      <MessageCircle className="h-6 w-6" />
      <span className="absolute -top-1 -right-1 flex h-3 w-3">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-75" />
        <span className="relative inline-flex h-3 w-3 rounded-full bg-emerald-200" />
      </span>
    </a>
  );
}
