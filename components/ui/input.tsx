import * as React from "react";
import { cn } from "@/lib/utils";

export type InputProps = React.InputHTMLAttributes<HTMLInputElement>;

const Input = React.forwardRef<HTMLInputElement, InputProps>(({ className, ...props }, ref) => {
  return (
    <input
      ref={ref}
      className={cn(
        "flex h-11 w-full rounded-xl border border-white/12 bg-white/[0.04] px-4 py-2 text-sm text-foreground placeholder:text-muted-foreground/80 outline-none transition duration-200 focus:border-primary/70 focus:ring-2 focus:ring-primary/35",
        className
      )}
      {...props}
    />
  );
});

Input.displayName = "Input";

export { Input };
