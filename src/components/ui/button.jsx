import * as React from "react";

import { Slot } from "@radix-ui/react-slot";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

/*
  Parallelogram buttons — clip-path skew on all sides.
  The skew is applied via CSS clip-path polygon with an 8% horizontal offset.
  Padding is wider on left (pl-8) to compensate for the cutoff.
  Icons inside are NOT skewed; they are counter-skewed by wrapping in a span.
*/

const buttonVariants = cva(
  [
    "wb-btn",
    "inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium",
    "ring-offset-background transition-all duration-300",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
    "disabled:pointer-events-none disabled:opacity-50",
    "[&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  ].join(" "),
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground hover:bg-primary/90",
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline:
          "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost:
          "hover:bg-white/5 hover:text-foreground",
        link:
          "text-primary underline-offset-4 hover:underline",
        hero:
          "relative bg-gradient-primary text-primary-foreground font-semibold tracking-wide shadow-[0_10px_40px_-10px_hsl(var(--primary)/0.7)] hover:shadow-[0_15px_60px_-10px_hsl(var(--secondary)/0.9)] hover:-translate-y-0.5 overflow-hidden before:absolute before:inset-0 before:bg-gradient-to-r before:from-white/0 before:via-white/30 before:to-white/0 before:-translate-x-full hover:before:translate-x-full before:transition-transform before:duration-700",
        glass:
          "glass text-foreground hover:bg-white/10 hover:border-primary/40 hover:-translate-y-0.5",
        gold:
          "bg-gradient-gold text-accent-foreground font-semibold shadow-[0_10px_40px_-10px_hsl(var(--accent)/0.6)] hover:shadow-[0_15px_50px_-10px_hsl(var(--accent)/0.9)] hover:-translate-y-0.5",
        outline_glow:
          "border border-primary/40 bg-primary/5 text-foreground hover:bg-primary/10 hover:border-primary hover:shadow-[0_0_30px_hsl(var(--primary)/0.5)]",
      },
      size: {
        default: "h-11 px-8 py-2",
        sm:      "h-9 px-6",
        lg:      "h-14 px-10 text-base",
        xl:      "h-16 px-12 text-base",
        icon:    "h-11 w-14",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

const Button = React.forwardRef(({ className, variant, size, asChild = false, ...props }, ref) => {
  const Comp = asChild ? Slot : "button";
  return (
    <Comp
      className={cn(buttonVariants({ variant, size, className }))}
      ref={ref}
      {...props}
    />
  );
});
Button.displayName = "Button";

export { Button, buttonVariants };
