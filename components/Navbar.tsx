"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Bot, Sparkles } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

export function Navbar() {
  return (
    <motion.header
      className="sticky top-0 z-50 border-b border-white/10 bg-[#070a13]/75 backdrop-blur-xl"
      initial={{ y: -16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-6">
        <Link href="/" className="group flex items-center gap-2 text-sm font-semibold text-foreground">
          <span className="rounded-lg border border-cyan-300/40 bg-cyan-300/10 p-1.5 text-cyan-200 transition group-hover:scale-105">
            <Bot className="h-4 w-4" />
          </span>
          DEPLOYMATE AI
        </Link>

        <nav className="hidden items-center gap-7 text-sm text-muted-foreground md:flex">
          <Link href="#how-it-works" className="transition hover:text-foreground">
            How it works
          </Link>
          <Link href="#agent-native" className="transition hover:text-foreground">
            Agent-native
          </Link>
          <Link href="#faq" className="transition hover:text-foreground">
            FAQ
          </Link>
        </nav>

        <Link href="/app" className={buttonVariants({ variant: "ghost", size: "sm" })}>
          <Sparkles className="mr-2 h-3.5 w-3.5" />
          Start Building
        </Link>
      </div>
    </motion.header>
  );
}
