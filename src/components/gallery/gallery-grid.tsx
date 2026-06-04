"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import {
  galleryImages,
  galleryCategories,
  type CakeCategory,
  type GalleryImage,
} from "@/data/gallery";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export function GalleryGrid() {
  const [category, setCategory] = useState<CakeCategory | "All">("All");
  const [query, setQuery] = useState("");
  const [lightbox, setLightbox] = useState<GalleryImage | null>(null);

  const filtered = useMemo(() => {
    return galleryImages.filter((img) => {
      const matchCat = category === "All" || img.category === category;
      const q = query.toLowerCase();
      const matchSearch =
        !q ||
        img.title.toLowerCase().includes(q) ||
        img.category.toLowerCase().includes(q) ||
        (img.flavor?.toLowerCase().includes(q) ?? false);
      return matchCat && matchSearch;
    });
  }, [category, query]);

  return (
    <>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative max-w-md flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-chocolate-400" />
          <Input
            placeholder="Search cakes, flavors, categories..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <p className="text-sm text-chocolate-500">
          {filtered.length} cake{filtered.length !== 1 ? "s" : ""}
        </p>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        <FilterChip
          active={category === "All"}
          onClick={() => setCategory("All")}
          label="All"
        />
        {galleryCategories.map((cat) => (
          <FilterChip
            key={cat}
            active={category === cat}
            onClick={() => setCategory(cat)}
            label={cat}
          />
        ))}
      </div>

      <div className="mt-10 columns-1 gap-4 sm:columns-2 lg:columns-3">
        {filtered.map((img) => (
          <button
            key={img.id}
            type="button"
            onClick={() => setLightbox(img)}
            className="mb-4 block w-full break-inside-avoid overflow-hidden rounded-2xl text-left shadow-premium ring-1 ring-cream-300/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-premium-lg hover:ring-rose-400/40 focus:outline-none focus:ring-2 focus:ring-rose-500/50"
          >
            <div className="relative w-full">
              <Image
                src={img.src}
                alt={img.alt}
                width={800}
                height={600}
                className="h-auto w-full object-cover"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>
            <div className="bg-cream-100 p-4">
              <p className="font-medium text-chocolate-900">{img.title}</p>
              <p className="text-xs text-rose-700">{img.category}</p>
              {(img.weight || img.flavor) && (
                <p className="mt-1 text-xs text-chocolate-500">
                  {[img.weight, img.flavor].filter(Boolean).join(" · ")}
                </p>
              )}
              {img.isPlaceholder && (
                <p className="mt-1 text-[10px] uppercase tracking-wide text-chocolate-400">
                  Placeholder image
                </p>
              )}
            </div>
          </button>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="py-20 text-center text-chocolate-500">
          No cakes match your search. Try another category or keyword.
        </p>
      )}

      {lightbox && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-chocolate-950/90 p-4"
          role="dialog"
          aria-modal
          onClick={() => setLightbox(null)}
        >
          <button
            type="button"
            className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white hover:bg-white/20"
            onClick={() => setLightbox(null)}
            aria-label="Close"
          >
            <X className="h-6 w-6" />
          </button>
          <div
            className="max-h-[90vh] max-w-4xl overflow-auto rounded-2xl bg-cream-100 ring-1 ring-cream-300/40"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[4/3] w-full min-w-[280px] sm:min-w-[480px]">
              <Image
                src={lightbox.src}
                alt={lightbox.alt}
                fill
                className="object-contain"
                sizes="90vw"
              />
            </div>
            <div className="p-6">
              <h3 className="font-display text-xl font-semibold text-chocolate-900">
                {lightbox.title}
              </h3>
              <p className="text-sm text-rose-700">{lightbox.category}</p>
              {lightbox.flavor && (
                <p className="mt-2 text-sm text-chocolate-600">
                  Flavor: {lightbox.flavor}
                </p>
              )}
              {lightbox.weight && (
                <p className="text-sm text-chocolate-600">
                  Weight: {lightbox.weight}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function FilterChip({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "rounded-full px-4 py-2 text-sm font-medium transition-all duration-300",
        active
          ? "bg-gradient-to-r from-rose-700 to-rose-600 text-white shadow-premium"
          : "glass-card text-chocolate-700 shadow-sm hover:-translate-y-0.5 hover:shadow-premium"
      )}
    >
      {label}
    </button>
  );
}
