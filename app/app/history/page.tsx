"use client";

import Link from "next/link";
import { ArrowLeft, Clock3, FileStack } from "lucide-react";
import { motion } from "framer-motion";
import { AuroraBackground } from "@/components/AuroraBackground";
import { GlassCard } from "@/components/GlassCard";
import { Button } from "@/components/ui/button";
import { useBuilderStore } from "@/lib/store/use-builder-store";

export default function HistoryPage() {
  const history = useBuilderStore((state) => state.history);

  return (
    <div className="relative min-h-screen bg-background">
      <AuroraBackground />
      <main className="mx-auto w-full max-w-6xl px-6 py-8">
        <div className="mb-6 flex items-center justify-between gap-3">
          <div>
            <Link href="/app" className="mb-2 inline-flex items-center gap-2 text-xs text-muted-foreground transition hover:text-foreground">
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Builder
            </Link>
            <h1 className="font-display text-3xl font-semibold text-foreground">Generation History</h1>
            <p className="text-sm text-muted-foreground">Your recent generated project configs are stored locally in browser state.</p>
          </div>
          <Link href="/app">
            <Button>New Build</Button>
          </Link>
        </div>

        {history.length === 0 ? (
          <GlassCard className="min-h-[220px]">
            <div className="flex h-full min-h-[180px] flex-col items-center justify-center gap-3 text-center">
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3 text-cyan-200">
                <FileStack className="h-5 w-5" />
              </div>
              <p className="text-sm text-foreground">No projects yet</p>
              <p className="max-w-xs text-xs text-muted-foreground">Generate a project from the builder to populate deploy-ready history snapshots.</p>
            </div>
          </GlassCard>
        ) : (
          <div className="grid gap-4">
            {history.map((item, index) => (
              <motion.div key={item.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, delay: index * 0.05 }}>
                <GlassCard className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-lg font-semibold text-foreground">{item.projectName}</p>
                      <p className="text-sm text-muted-foreground">{item.oneLiner}</p>
                    </div>
                    <div className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-muted-foreground">/{item.projectSlug}</div>
                  </div>

                  <div className="grid gap-2 text-xs sm:grid-cols-4">
                    <div className="rounded-lg border border-white/10 bg-black/25 p-2.5">
                      <p className="text-muted-foreground">Style</p>
                      <p className="mt-1 text-foreground">{item.style}</p>
                    </div>
                    <div className="rounded-lg border border-white/10 bg-black/25 p-2.5">
                      <p className="text-muted-foreground">Tone</p>
                      <p className="mt-1 text-foreground">{item.tone}</p>
                    </div>
                    <div className="rounded-lg border border-white/10 bg-black/25 p-2.5">
                      <p className="text-muted-foreground">Sections</p>
                      <p className="mt-1 text-foreground">{item.sections.length}</p>
                    </div>
                    <div className="rounded-lg border border-white/10 bg-black/25 p-2.5">
                      <p className="text-muted-foreground">Created</p>
                      <p className="mt-1 inline-flex items-center gap-1 text-foreground">
                        <Clock3 className="h-3 w-3" />
                        {new Date(item.generatedAt).toLocaleString()}
                      </p>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
