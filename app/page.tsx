import Link from "next/link";
import { ArrowRight, Bot, CheckCircle2, CloudUpload, LayoutPanelTop, Sparkles, Workflow } from "lucide-react";
import { AnimatedHero } from "@/components/landing/AnimatedHero";
import { FloatingPreviewCards } from "@/components/landing/FloatingPreviewCards";
import { AuroraBackground } from "@/components/AuroraBackground";
import { AnimatedSection } from "@/components/AnimatedSection";
import { GlassCard } from "@/components/GlassCard";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const trustSteps = [
  {
    icon: Sparkles,
    title: "Idea Input",
    body: "Drop a plain-English product idea and intent.",
    value: "01"
  },
  {
    icon: LayoutPanelTop,
    title: "Preview Build",
    body: "Agent generates structure, copy, and live preview sections.",
    value: "02"
  },
  {
    icon: CloudUpload,
    title: "Deploy Flow",
    body: "Push through BuildWithLocus deployment pipeline with live status.",
    value: "03"
  }
];

const howItWorks = [
  {
    title: "Prompt your goal",
    body: "Describe who the product is for, what action you want visitors to take, and your visual direction."
  },
  {
    title: "Agent composes MVP spec",
    body: "DEPLOYMATE AI writes section architecture, messaging, and visual tokens for a polished first version."
  },
  {
    title: "Deploy to live URL",
    body: "A realistic deployment choreography takes your generated config to a live service endpoint."
  }
];

const faqs = [
  {
    question: "Does this work without API keys?",
    answer: "Yes. It has premium mock generation and deployment behavior so demos work out of the box."
  },
  {
    question: "Where does BuildWithLocus fit in?",
    answer:
      "The deployment service uses a provider abstraction. Add credentials and endpoint config to call real BuildWithLocus APIs."
  },
  {
    question: "Can judges see a full deployment narrative?",
    answer:
      "Yes. The app includes staged deployment statuses, simulated stream logs, and a final live URL success state for storytelling."
  }
];

export default function HomePage() {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-background">
      <AuroraBackground />
      <Navbar />

      <main>
        <div className="grid mx-auto w-full max-w-7xl gap-10 px-6 lg:grid-cols-[1.2fr_0.8fr]">
          <AnimatedHero />
          <div className="pb-20 pt-16 lg:pt-24">
            <FloatingPreviewCards />
          </div>
        </div>

        <AnimatedSection className="mx-auto w-full max-w-7xl px-6 pb-16" delay={0.05}>
          <div className="grid gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-xl sm:grid-cols-3">
            {trustSteps.map((step) => {
              const Icon = step.icon;
              return (
                <div key={step.title} className="rounded-xl border border-white/10 bg-black/20 p-4">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="rounded-md border border-cyan-300/40 bg-cyan-300/10 p-1.5 text-cyan-200">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="text-xs text-muted-foreground">{step.value}</span>
                  </div>
                  <p className="text-sm font-semibold text-foreground">{step.title}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{step.body}</p>
                </div>
              );
            })}
          </div>
        </AnimatedSection>

        <AnimatedSection id="how-it-works" className="mx-auto w-full max-w-7xl px-6 pb-16" delay={0.08}>
          <div className="mb-8 space-y-2">
            <Badge variant="info">How It Works</Badge>
            <h2 className="font-display text-3xl font-semibold text-foreground sm:text-4xl">From rough idea to live URL in one guided flow</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {howItWorks.map((item, index) => (
              <GlassCard key={item.title} className="h-full">
                <p className="mb-2 text-xs text-cyan-200">Step {index + 1}</p>
                <h3 className="text-lg font-semibold text-foreground">{item.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{item.body}</p>
              </GlassCard>
            ))}
          </div>
        </AnimatedSection>

        <AnimatedSection id="agent-native" className="mx-auto w-full max-w-7xl px-6 pb-16" delay={0.12}>
          <div className="grid gap-6 rounded-2xl border border-white/10 bg-white/[0.03] p-6 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="space-y-4">
              <Badge>Why this wins with agents</Badge>
              <h2 className="font-display text-3xl font-semibold text-foreground sm:text-4xl">Deployment is the product moment, not an afterthought</h2>
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                DEPLOYMATE AI is designed for high-impact demos: an agent turns intent into structure, structure into preview, and preview into
                deployment with transparent status transitions.
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 text-emerald-300" />
                  Clear BuildWithLocus integration architecture
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 text-emerald-300" />
                  Premium generation and deployment storytelling
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 text-emerald-300" />
                  Strong hackathon narrative and judge-ready UX
                </li>
              </ul>
            </div>

            <div className="space-y-3 rounded-2xl border border-cyan-300/20 bg-cyan-400/10 p-5">
              <p className="font-mono text-xs uppercase tracking-[0.15em] text-cyan-100">Agent Deployment Flow</p>
              <div className="space-y-2">
                <div className="rounded-lg border border-white/15 bg-black/20 p-3 text-sm text-foreground">1. Planner agent creates MVP config</div>
                <div className="rounded-lg border border-white/15 bg-black/20 p-3 text-sm text-foreground">2. Content agent writes launch copy</div>
                <div className="rounded-lg border border-white/15 bg-black/20 p-3 text-sm text-foreground">3. UI agent renders responsive preview</div>
                <div className="rounded-lg border border-white/15 bg-black/20 p-3 text-sm text-foreground">4. Deploy agent ships via BuildWithLocus</div>
              </div>
              <div className="flex items-center gap-2 text-xs text-cyan-50/85">
                <Workflow className="h-3.5 w-3.5" />
                Queued → Building → Provisioning → Routing → SSL Ready → Live
              </div>
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection id="faq" className="mx-auto w-full max-w-7xl px-6 pb-16" delay={0.15}>
          <div className="mb-6">
            <Badge>FAQ</Badge>
            <h2 className="mt-2 font-display text-3xl font-semibold text-foreground">Common Questions</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {faqs.map((faq) => (
              <GlassCard key={faq.question}>
                <h3 className="text-sm font-semibold text-foreground">{faq.question}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{faq.answer}</p>
              </GlassCard>
            ))}
          </div>
        </AnimatedSection>

        <AnimatedSection className="mx-auto w-full max-w-7xl px-6 pb-20" delay={0.18}>
          <div className="rounded-2xl border border-cyan-300/20 bg-gradient-to-r from-cyan-400/15 to-blue-400/10 p-8 text-center">
            <p className="mb-2 inline-flex items-center gap-2 rounded-full border border-cyan-200/25 bg-cyan-200/10 px-3 py-1 text-xs text-cyan-100">
              <Bot className="h-3.5 w-3.5" />
              Built for unforgettable demo moments
            </p>
            <h2 className="font-display text-3xl font-semibold text-foreground sm:text-4xl">Ready to show prompt-to-deploy magic?</h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm text-muted-foreground sm:text-base">
              DEPLOYMATE AI gives you the fastest path from concept to credible live result with a narrative judges can instantly understand.
            </p>
            <Link href="/app" className="mt-6 inline-flex">
              <Button size="lg">
                Start Building
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </AnimatedSection>
      </main>

      <Footer />
    </div>
  );
}
