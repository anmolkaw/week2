"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const examples = [
  "I want a portfolio site for a backend fresher",
  "Build a landing page for my AI startup",
  "Make a small business site for a gym"
];

interface PromptExamplesProps {
  onSelect: (example: string) => void;
  className?: string;
}

export function PromptExamples({ onSelect, className }: PromptExamplesProps) {
  return (
    <div className={cn("space-y-3", className)}>
      <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground">Try an idea</p>
      <div className="grid gap-2">
        {examples.map((example, index) => (
          <motion.button
            key={example}
            type="button"
            onClick={() => onSelect(example)}
            className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-left text-sm text-muted-foreground transition hover:border-cyan-300/40 hover:bg-cyan-400/10 hover:text-foreground"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.06 * index }}
          >
            {example}
          </motion.button>
        ))}
      </div>
    </div>
  );
}
