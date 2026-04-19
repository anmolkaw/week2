import Link from "next/link";
import { Bot } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#060912]/80">
      <div className="mx-auto grid w-full max-w-7xl gap-8 px-6 py-12 md:grid-cols-[1.5fr_1fr_1fr]">
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-sm font-semibold">
            <span className="rounded-lg border border-cyan-300/40 bg-cyan-300/10 p-1.5 text-cyan-200">
              <Bot className="h-4 w-4" />
            </span>
            DEPLOYMATE AI
          </div>
          <p className="max-w-sm text-sm text-muted-foreground">
            Describe your idea. Get a structured MVP and deployment-ready flow built for agentic launch speed.
          </p>
        </div>

        <div className="space-y-2">
          <p className="text-sm font-semibold text-foreground">Product</p>
          <Link href="/app" className="block text-sm text-muted-foreground transition hover:text-foreground">
            Builder
          </Link>
          <Link href="/app/history" className="block text-sm text-muted-foreground transition hover:text-foreground">
            History
          </Link>
        </div>

        <div className="space-y-2">
          <p className="text-sm font-semibold text-foreground">Hackathon</p>
          <p className="text-sm text-muted-foreground">BuildWithLocus deployment narrative included</p>
          <p className="text-xs text-muted-foreground/80">© {new Date().getFullYear()} DeployMate AI</p>
        </div>
      </div>
    </footer>
  );
}
