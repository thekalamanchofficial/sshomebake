import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "center" | "left";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {eyebrow && (
        <div
          className={cn(
            "premium-divider mb-4",
            align === "center" ? "justify-center" : "max-w-xs"
          )}
        >
          <span>◆</span>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-rose-500">
            {eyebrow}
          </p>
          <span>◆</span>
        </div>
      )}
      <h2 className="font-display text-3xl font-semibold leading-tight tracking-tight text-chocolate-900 sm:text-4xl lg:text-[2.75rem]">
        {title}
      </h2>
      {description && (
        <p className="mt-5 text-base leading-relaxed text-chocolate-600 sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}
