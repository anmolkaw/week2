"use client";

import { BarChart3, Bot, Globe2, Rocket, Shield, Sparkles, WandSparkles } from "lucide-react";
import type {
  FeaturesSectionConfig,
  GeneratedProjectConfig,
  HeroSectionConfig,
  SectionConfig,
  TestimonialsSectionConfig
} from "@/types";
import { GlassCard } from "@/components/GlassCard";

const iconMap = {
  sparkles: Sparkles,
  wand: WandSparkles,
  rocket: Rocket,
  shield: Shield,
  bot: Bot,
  globe: Globe2
};

function renderSection(section: SectionConfig) {
  switch (section.type) {
    case "hero": {
      const hero = section as HeroSectionConfig;
      return (
        <section key={hero.id} className="space-y-5 rounded-2xl border border-white/10 bg-white/[0.03] p-6">
          <h2 className="text-2xl font-semibold text-foreground sm:text-3xl">{hero.headline}</h2>
          <p className="max-w-2xl text-sm text-muted-foreground sm:text-base">{hero.subheadline}</p>
          <div className="flex flex-wrap gap-2 text-xs text-muted-foreground">
            {hero.trustBullets.map((bullet) => (
              <span key={bullet} className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1">
                {bullet}
              </span>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            <button className="rounded-xl bg-cyan-300 px-4 py-2 text-xs font-semibold text-slate-900">{hero.primaryCta}</button>
            <button className="rounded-xl border border-white/15 bg-white/[0.02] px-4 py-2 text-xs font-semibold text-foreground">
              {hero.secondaryCta}
            </button>
          </div>
        </section>
      );
    }

    case "features": {
      const features = section as FeaturesSectionConfig;
      return (
        <section key={features.id} className="space-y-4 rounded-2xl border border-white/10 bg-white/[0.03] p-6">
          <h3 className="text-lg font-semibold text-foreground">{features.title}</h3>
          <div className="grid gap-3 md:grid-cols-3">
            {features.items.map((item) => {
              const Icon = iconMap[item.icon];
              return (
                <div key={item.title} className="rounded-xl border border-white/10 bg-black/25 p-4">
                  <div className="mb-2 inline-flex rounded-lg bg-cyan-300/15 p-1.5 text-cyan-200">
                    <Icon className="h-4 w-4" />
                  </div>
                  <p className="text-sm font-medium text-foreground">{item.title}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{item.description}</p>
                </div>
              );
            })}
          </div>
        </section>
      );
    }

    case "about":
      return (
        <section key={section.id} className="space-y-3 rounded-2xl border border-white/10 bg-white/[0.03] p-6">
          <h3 className="text-lg font-semibold text-foreground">{section.title}</h3>
          <p className="text-sm text-muted-foreground">{section.body}</p>
          <ul className="grid gap-2 text-xs text-muted-foreground sm:grid-cols-3">
            {section.highlights.map((highlight) => (
              <li key={highlight} className="rounded-lg border border-white/10 bg-white/[0.03] px-2 py-1.5">
                {highlight}
              </li>
            ))}
          </ul>
        </section>
      );

    case "stats":
      return (
        <section key={section.id} className="space-y-4 rounded-2xl border border-white/10 bg-white/[0.03] p-6">
          <h3 className="text-lg font-semibold text-foreground">{section.title}</h3>
          <div className="grid gap-3 sm:grid-cols-3">
            {section.metrics.map((metric) => (
              <div key={metric.label} className="rounded-xl border border-white/10 bg-black/25 p-4">
                <div className="mb-2 inline-flex rounded-lg bg-sky-300/15 p-1.5 text-sky-200">
                  <BarChart3 className="h-4 w-4" />
                </div>
                <p className="text-xl font-semibold text-foreground">{metric.value}</p>
                <p className="text-xs text-muted-foreground">{metric.label}</p>
                <p className="mt-1 text-[11px] text-muted-foreground/80">{metric.sublabel}</p>
              </div>
            ))}
          </div>
        </section>
      );

    case "testimonials": {
      const testimonials = section as TestimonialsSectionConfig;
      return (
        <section key={testimonials.id} className="space-y-4 rounded-2xl border border-white/10 bg-white/[0.03] p-6">
          <h3 className="text-lg font-semibold text-foreground">{testimonials.title}</h3>
          <div className="grid gap-3 md:grid-cols-2">
            {testimonials.quotes.map((quote) => (
              <blockquote key={quote.name} className="rounded-xl border border-white/10 bg-black/25 p-4">
                <p className="text-sm text-foreground">“{quote.quote}”</p>
                <footer className="mt-2 text-xs text-muted-foreground">
                  {quote.name} · {quote.role}
                </footer>
              </blockquote>
            ))}
          </div>
        </section>
      );
    }

    case "faq":
      return (
        <section key={section.id} className="space-y-4 rounded-2xl border border-white/10 bg-white/[0.03] p-6">
          <h3 className="text-lg font-semibold text-foreground">{section.title}</h3>
          <div className="space-y-2">
            {section.items.map((item) => (
              <div key={item.question} className="rounded-xl border border-white/10 bg-black/25 p-4">
                <p className="text-sm font-medium text-foreground">{item.question}</p>
                <p className="mt-1 text-xs text-muted-foreground">{item.answer}</p>
              </div>
            ))}
          </div>
        </section>
      );

    case "contact":
      return (
        <section key={section.id} className="space-y-3 rounded-2xl border border-white/10 bg-white/[0.03] p-6">
          <h3 className="text-lg font-semibold text-foreground">{section.title}</h3>
          <p className="text-sm text-muted-foreground">{section.body}</p>
          <div className="grid gap-2 sm:grid-cols-2">
            {section.methods.map((method) => (
              <div key={method.label} className="rounded-lg border border-white/10 bg-black/25 p-3">
                <p className="text-[11px] uppercase tracking-wide text-muted-foreground">{method.label}</p>
                <p className="text-sm text-foreground">{method.value}</p>
              </div>
            ))}
          </div>
        </section>
      );

    case "final-cta":
      return (
        <section key={section.id} className="rounded-2xl border border-cyan-300/20 bg-cyan-500/10 p-6">
          <h3 className="text-xl font-semibold text-cyan-100">{section.headline}</h3>
          <p className="mt-2 text-sm text-cyan-50/80">{section.body}</p>
          <button className="mt-4 rounded-xl bg-cyan-200 px-4 py-2 text-xs font-semibold text-slate-900">
            {section.primaryCta}
          </button>
        </section>
      );

    default:
      return null;
  }
}

interface LivePreviewFrameProps {
  config: GeneratedProjectConfig | null;
}

export function LivePreviewFrame({ config }: LivePreviewFrameProps) {
  if (!config) {
    return (
      <GlassCard className="min-h-[420px]">
        <div className="flex h-full min-h-[380px] flex-col items-center justify-center text-center">
          <div className="mb-3 rounded-xl border border-white/10 bg-white/[0.03] p-3 text-cyan-200">
            <Sparkles className="h-5 w-5" />
          </div>
          <p className="text-sm font-medium text-foreground">Preview canvas is waiting</p>
          <p className="mt-1 max-w-xs text-xs text-muted-foreground">
            Generate from a prompt to render a fully structured live preview with sections, copy, and themed visuals.
          </p>
        </div>
      </GlassCard>
    );
  }

  return (
    <GlassCard className="overflow-hidden p-3 sm:p-4">
      <div className="mb-3 flex items-center justify-between rounded-xl border border-white/10 bg-black/30 px-3 py-2">
        <p className="text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">Live Preview Canvas</p>
        <p className="text-xs text-muted-foreground">/{config.projectSlug}</p>
      </div>

      <div
        className="space-y-4 rounded-2xl border border-white/10 p-4 sm:p-5"
        style={{
          background: config.theme.gradient,
          boxShadow: config.theme.shadow
        }}
      >
        {config.sections.map((section) => renderSection(section))}
      </div>
    </GlassCard>
  );
}
