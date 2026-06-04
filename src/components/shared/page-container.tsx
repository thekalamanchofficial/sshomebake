"use client";

import { FadeIn } from "@/components/shared/fade-in";
import { cn } from "@/lib/utils";

export function PageContainer({
  children,
  className,
  wide = false,
}: {
  children: React.ReactNode;
  className?: string;
  wide?: boolean;
}) {
  return (
    <FadeIn>
      <div
        className={cn(
          "mx-auto px-4 py-16 sm:px-6 sm:py-20 lg:px-8",
          wide ? "max-w-7xl" : "max-w-4xl",
          className
        )}
      >
        {children}
      </div>
    </FadeIn>
  );
}

export function ContentCard({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-2xl glass-card p-6 shadow-premium sm:p-8",
        className
      )}
    >
      {children}
    </div>
  );
}
