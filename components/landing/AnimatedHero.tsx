"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Workflow } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const words = ["Describe", "Generate", "Deploy"];

export function AnimatedHero() {
  return (
    <section className="relative mx-auto flex w-full max-w-7xl flex-col gap-12 px-6 pb-20 pt-16 lg:flex-row lg:items-center lg:justify-between lg:gap-16">
      <div className="max-w-3xl space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="flex flex-wrap items-center gap-2"
        >
          <Badge variant="info" className="gap-1.5 text-xs uppercase tracking-wide">
            <Sparkles className="h-3.5 w-3.5" />
            Agent-Native MVP Builder
          </Badge>
          <Badge>BuildWithLocus Deployment Ready</Badge>
        </motion.div>

        <div className="space-y-5">
          <motion.h1
            className="font-display text-4xl font-semibold leading-tight text-balance text-foreground sm:text-5xl lg:text-6xl"
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08 }}
          >
            <span className="block">Describe your idea.</span>
            <span className="block bg-gradient-to-r from-cyan-200 via-sky-200 to-teal-100 bg-[length:180%_100%] bg-clip-text text-transparent animate-shine">
              Get a live deployed MVP.
            </span>
          </motion.h1>

          <motion.p
            className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.2 }}
          >
            DEPLOYMATE AI turns plain-English prompts into a polished product blueprint, beautiful preview experience, and a
            full deployment pipeline through BuildWithLocus.
          </motion.p>

          <motion.div
            className="flex items-center gap-3"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            {words.map((word, index) => (
              <div key={word} className="rounded-full border border-white/12 bg-white/[0.03] px-3 py-1.5 text-xs text-muted-foreground">
                <span className="text-foreground">{index + 1}.</span> {word}
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          className="flex flex-wrap items-center gap-3"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
        >
          <Link href="/app">
            <Button size="lg" className="group">
              Start Building
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Button>
          </Link>
          <a href="#how-it-works">
            <Button variant="secondary" size="lg">
              <Workflow className="mr-2 h-4 w-4" />
              See the Flow
            </Button>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
