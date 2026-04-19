import { cn } from "@/lib/utils";

interface AuroraBackgroundProps {
  className?: string;
}

export function AuroraBackground({ className }: AuroraBackgroundProps) {
  return (
    <div
      className={cn(
        "pointer-events-none absolute inset-0 -z-10 overflow-hidden",
        "[mask-image:radial-gradient(circle_at_center,black_40%,transparent_80%)]",
        className
      )}
      aria-hidden
    >
      <div className="absolute inset-0 bg-aurora opacity-90" />
      <div className="absolute left-[-18%] top-[12%] h-[35rem] w-[35rem] animate-float rounded-full bg-cyan-500/20 blur-[120px]" />
      <div className="absolute right-[-15%] top-[28%] h-[32rem] w-[32rem] animate-float rounded-full bg-blue-500/20 blur-[110px] [animation-delay:700ms]" />
      <div className="absolute bottom-[-26%] left-[30%] h-[30rem] w-[30rem] rounded-full bg-teal-400/15 blur-[120px]" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(148,163,184,0.09)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.09)_1px,transparent_1px)] bg-[size:70px_70px] opacity-[0.13]" />
    </div>
  );
}
