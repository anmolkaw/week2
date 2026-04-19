"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, ExternalLink } from "lucide-react";
import type { DeploymentRecord } from "@/types";
import { Button } from "@/components/ui/button";

interface SuccessUrlCardProps {
  deployment: DeploymentRecord | null;
}

export function SuccessUrlCard({ deployment }: SuccessUrlCardProps) {
  const particles = useMemo(
    () =>
      Array.from({ length: 18 }).map((_, index) => ({
        id: index,
        left: `${5 + (index * 5) % 90}%`,
        delay: index * 0.03,
        x: (index % 2 === 0 ? 1 : -1) * (20 + (index % 5) * 4)
      })),
    []
  );

  if (!deployment || deployment.status.stage !== "live" || !deployment.liveUrl) {
    return null;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative overflow-hidden rounded-2xl border border-emerald-400/25 bg-emerald-400/10 p-4"
    >
      {particles.map((item) => (
        <motion.span
          key={item.id}
          className="pointer-events-none absolute bottom-4 h-1.5 w-1.5 rounded-full bg-emerald-200"
          style={{ left: item.left }}
          initial={{ opacity: 0.9, y: 0, x: 0, scale: 1 }}
          animate={{ opacity: 0, y: -72, x: item.x, scale: 0.3 }}
          transition={{ duration: 1.4, delay: item.delay, ease: "easeOut" }}
        />
      ))}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="flex items-center gap-2 text-sm font-semibold text-emerald-100">
            <CheckCircle2 className="h-4 w-4" />
            Deployment Live
          </p>
          <p className="mt-1 text-xs text-emerald-50/90">{deployment.liveUrl}</p>
        </div>
        <Button
          variant="secondary"
          onClick={() => {
            window.open(deployment.liveUrl, "_blank", "noopener,noreferrer");
          }}
        >
          <ExternalLink className="mr-2 h-4 w-4" />
          Open URL
        </Button>
      </div>
    </motion.div>
  );
}
