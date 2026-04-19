"use client";

import { motion } from "framer-motion";
import { CheckCircle2, CircleDashed, LoaderCircle } from "lucide-react";
import type { DeploymentRecord, DeploymentStage } from "@/types";
import { Progress } from "@/components/ui/progress";

const stages: Array<{ key: DeploymentStage; label: string }> = [
  { key: "queued", label: "Queued" },
  { key: "building", label: "Building" },
  { key: "provisioning", label: "Provisioning" },
  { key: "routing", label: "Routing" },
  { key: "ssl-ready", label: "SSL Ready" },
  { key: "live", label: "Live" }
];

interface DeployTimelineProps {
  deployment: DeploymentRecord | null;
}

function stageIndex(stage: DeploymentStage): number {
  return stages.findIndex((item) => item.key === stage);
}

export function DeployTimeline({ deployment }: DeployTimelineProps) {
  if (!deployment) {
    return (
      <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
        <p className="text-sm text-muted-foreground">Deployment timeline will appear once you click Deploy.</p>
      </div>
    );
  }

  const currentStageIdx = stageIndex(deployment.status.stage);

  return (
    <div className="space-y-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-sm font-semibold text-foreground">Deployment Flow</p>
          <p className="text-xs text-muted-foreground">{deployment.status.message}</p>
        </div>
        <p className="text-xs text-muted-foreground">ID: {deployment.id}</p>
      </div>

      <Progress value={deployment.status.progress} />

      <div className="grid gap-2 sm:grid-cols-3">
        {stages.map((stage, index) => {
          const completed = index < currentStageIdx || deployment.status.stage === "live";
          const active = index === currentStageIdx && deployment.status.stage !== "live";

          return (
            <motion.div
              key={stage.key}
              className="flex items-center gap-2 rounded-lg border border-white/10 bg-black/20 p-2.5"
              animate={{
                borderColor: active ? "rgba(103, 232, 249, 0.45)" : "rgba(255,255,255,0.1)",
                backgroundColor: active ? "rgba(6, 182, 212, 0.12)" : "rgba(0,0,0,0.2)"
              }}
              transition={{ duration: 0.25 }}
            >
              {completed ? (
                <CheckCircle2 className="h-4 w-4 text-emerald-300" />
              ) : active ? (
                <LoaderCircle className="h-4 w-4 animate-spin text-cyan-200" />
              ) : (
                <CircleDashed className="h-4 w-4 text-muted-foreground" />
              )}
              <span className="text-xs text-foreground">{stage.label}</span>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
