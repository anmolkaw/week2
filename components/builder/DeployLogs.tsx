"use client";

import type { DeploymentRecord } from "@/types";
import { formatTimestamp } from "@/lib/utils";

interface DeployLogsProps {
  deployment: DeploymentRecord | null;
}

function levelColor(level: "info" | "success" | "warn" | "error"): string {
  switch (level) {
    case "success":
      return "text-emerald-300";
    case "warn":
      return "text-amber-200";
    case "error":
      return "text-rose-300";
    default:
      return "text-sky-200";
  }
}

export function DeployLogs({ deployment }: DeployLogsProps) {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#050912]/90 p-4">
      <div className="mb-3 flex items-center justify-between">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">Agent Deploy Logs</p>
        {deployment ? <p className="text-[11px] text-muted-foreground">{deployment.environment}</p> : null}
      </div>

      <div className="max-h-52 space-y-1.5 overflow-auto rounded-xl border border-white/10 bg-black/40 p-3 font-mono text-[11px]">
        {!deployment ? (
          <p className="text-muted-foreground">[awaiting] deployment event stream…</p>
        ) : (
          deployment.logs.map((log) => (
            <p key={log.id} className="leading-relaxed text-muted-foreground">
              <span className="text-slate-400">[{formatTimestamp(log.timestamp)}]</span>{" "}
              <span className={levelColor(log.level)}>{log.level.toUpperCase()}</span>{" "}
              {log.message}
            </p>
          ))
        )}
      </div>
    </div>
  );
}
