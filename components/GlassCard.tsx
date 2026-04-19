import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
}

export function GlassCard({ children, className }: GlassCardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-white/12 bg-[linear-gradient(130deg,rgba(255,255,255,0.12),rgba(255,255,255,0.03))] p-5 shadow-glass backdrop-blur-xl",
        className
      )}
    >
      {children}
    </div>
  );
}
