"use client";

import { motion } from "framer-motion";
import { Bot, CloudUpload, LayoutTemplate, TerminalSquare } from "lucide-react";
import { GlassCard } from "@/components/GlassCard";

const cards = [
  {
    title: "Prompt In",
    body: "\"Build a landing page for my AI startup\"",
    icon: TerminalSquare,
    y: 0,
    delay: 0.1
  },
  {
    title: "Agent Plan",
    body: "Structured sections, premium copy, and responsive preview tokens.",
    icon: Bot,
    y: 26,
    delay: 0.2
  },
  {
    title: "Deploy Live",
    body: "Queued → Building → Provisioning → SSL Ready → Live URL",
    icon: CloudUpload,
    y: 6,
    delay: 0.3
  }
];

export function FloatingPreviewCards() {
  return (
    <div className="relative w-full max-w-xl">
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="absolute inset-0 -z-10 rounded-[2rem] bg-gradient-to-tr from-cyan-500/20 via-blue-500/10 to-transparent blur-3xl"
      />

      <GlassCard className="border-white/15 p-6">
        <div className="mb-4 flex items-center gap-2 text-sm font-medium text-cyan-100">
          <LayoutTemplate className="h-4 w-4" />
          Live Agent Pipeline
        </div>

        <div className="space-y-3">
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.title}
                className="rounded-xl border border-white/10 bg-white/[0.03] p-4"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: card.y }}
                transition={{ duration: 0.7, delay: card.delay, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-foreground">
                  <span className="rounded-md border border-cyan-300/35 bg-cyan-300/10 p-1 text-cyan-200">
                    <Icon className="h-3.5 w-3.5" />
                  </span>
                  {card.title}
                </div>
                <p className="text-sm text-muted-foreground">{card.body}</p>
              </motion.div>
            );
          })}
        </div>
      </GlassCard>
    </div>
  );
}
