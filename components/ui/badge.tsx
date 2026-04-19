import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full px-3 py-1 text-xs font-medium backdrop-blur-xl",
  {
    variants: {
      variant: {
        default: "border border-white/15 bg-white/[0.08] text-foreground",
        success: "border border-emerald-400/30 bg-emerald-500/15 text-emerald-200",
        warning: "border border-amber-400/30 bg-amber-400/15 text-amber-100",
        info: "border border-sky-400/30 bg-sky-500/15 text-sky-200"
      }
    },
    defaultVariants: {
      variant: "default"
    }
  }
);

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
