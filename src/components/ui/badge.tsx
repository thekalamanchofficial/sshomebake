import { cn } from "@/lib/utils";

export function Badge({
  className,
  children,
  variant = "default",
}: {
  className?: string;
  children: React.ReactNode;
  variant?: "default" | "outline" | "muted";
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-medium",
        variant === "default" && "border border-rose-400/30 bg-rose-100/60 text-rose-400",
        variant === "outline" && "border border-rose-400/40 text-rose-400",
        variant === "muted" && "bg-cream-200 text-chocolate-600",
        className
      )}
    >
      {children}
    </span>
  );
}
