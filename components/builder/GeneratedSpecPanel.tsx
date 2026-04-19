"use client";

import { useMemo, useState } from "react";
import { Check, ClipboardList, Copy, FileJson } from "lucide-react";
import { motion } from "framer-motion";
import type { GeneratedProjectConfig } from "@/types";
import { GlassCard } from "@/components/GlassCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface GeneratedSpecPanelProps {
  config: GeneratedProjectConfig | null;
  provider: "mock" | "openai-with-fallback" | null;
}

export function GeneratedSpecPanel({ config, provider }: GeneratedSpecPanelProps) {
  const [copied, setCopied] = useState(false);

  const exportJson = useMemo(() => {
    if (!config) {
      return "";
    }

    return JSON.stringify(config, null, 2);
  }, [config]);

  if (!config) {
    return (
      <GlassCard className="h-full min-h-[320px]">
        <div className="flex h-full flex-col items-center justify-center gap-3 text-center">
          <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3 text-cyan-200">
            <ClipboardList className="h-5 w-5" />
          </div>
          <p className="text-sm text-foreground">No generated spec yet</p>
          <p className="max-w-xs text-xs text-muted-foreground">
            Run generation to see project architecture, section mapping, and deployment metadata.
          </p>
        </div>
      </GlassCard>
    );
  }

  return (
    <GlassCard className="h-full space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-foreground">Generated Project Spec</p>
          <p className="text-xs text-muted-foreground">{config.projectName}</p>
        </div>
        <Badge variant={provider === "mock" ? "warning" : "success"}>
          {provider === "mock" ? "Mock Generation" : "LLM Generation"}
        </Badge>
      </div>

      <div className="grid grid-cols-2 gap-3 text-xs">
        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
          <p className="text-muted-foreground">Style</p>
          <p className="mt-1 font-medium text-foreground">{config.style}</p>
        </div>
        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
          <p className="text-muted-foreground">Tone</p>
          <p className="mt-1 font-medium text-foreground">{config.tone}</p>
        </div>
        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
          <p className="text-muted-foreground">Sections</p>
          <p className="mt-1 font-medium text-foreground">{config.sections.length}</p>
        </div>
        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
          <p className="text-muted-foreground">Build Target</p>
          <p className="mt-1 font-medium text-foreground">{config.deploymentReadiness.framework}</p>
        </div>
      </div>

      <div className="space-y-2 rounded-xl border border-white/10 bg-[#050912]/80 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <FileJson className="h-3.5 w-3.5" />
            JSON Output
          </div>
          <Button
            size="sm"
            variant="secondary"
            onClick={async () => {
              await navigator.clipboard.writeText(exportJson);
              setCopied(true);
              setTimeout(() => setCopied(false), 1200);
            }}
          >
            {copied ? <Check className="mr-1.5 h-3.5 w-3.5" /> : <Copy className="mr-1.5 h-3.5 w-3.5" />}
            {copied ? "Copied" : "Copy"}
          </Button>
        </div>
        <motion.pre
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-h-[220px] overflow-auto rounded-lg border border-white/10 bg-black/30 p-3 font-mono text-[11px] leading-relaxed text-cyan-100/90"
        >
          {exportJson}
        </motion.pre>
      </div>
    </GlassCard>
  );
}
