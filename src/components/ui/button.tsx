import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500/50 focus-visible:ring-offset-2 focus-visible:ring-offset-cream-50 disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98]",
  {
    variants: {
      variant: {
        default:
          "bg-gradient-to-r from-rose-600 via-rose-500 to-rose-600 bg-[length:200%_auto] text-chocolate-950 shadow-premium hover:bg-[position:100%_center] hover:shadow-premium-lg",
        secondary:
          "glass-card text-chocolate-800 shadow-sm hover:bg-cream-200 hover:shadow-premium",
        outline:
          "border border-cream-300/80 bg-cream-100/50 text-rose-400 backdrop-blur-sm hover:border-rose-400/50 hover:bg-rose-100/40",
        ghost: "text-chocolate-700 hover:bg-cream-200/80",
        whatsapp:
          "bg-[#25D366] text-white shadow-premium hover:bg-[#1da851] hover:shadow-premium-lg",
      },
      size: {
        default: "h-11 px-6 py-2",
        sm: "h-9 px-4 text-xs",
        lg: "h-12 px-8 text-base tracking-wide",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
