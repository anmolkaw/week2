import {
  type GeneratedProjectConfig,
  type ProjectIdea,
  type SectionConfig,
  type StyleVariant,
  type ToneVariant
} from "@/types";
import { slugify, titleFromPrompt } from "@/lib/utils";

const STYLE_SIGNALS: Record<
  StyleVariant,
  {
    audience: string;
    oneLiner: string;
    keywords: string[];
  }
> = {
  saas: {
    audience: "Product teams and operators",
    oneLiner: "Turn ideas into launch-ready product experiences in minutes.",
    keywords: ["automation", "workspace", "speed", "clarity"]
  },
  portfolio: {
    audience: "Recruiters, clients, and collaborators",
    oneLiner: "A story-driven presence that turns visitors into opportunities.",
    keywords: ["credibility", "case studies", "personal brand", "results"]
  },
  agency: {
    audience: "Founders, CMOs, and growth teams",
    oneLiner: "A conversion-focused digital front door for service-led brands.",
    keywords: ["positioning", "proof", "offers", "conversion"]
  },
  startup: {
    audience: "Early adopters, investors, and future hires",
    oneLiner: "Launch your startup narrative with speed, confidence, and polish.",
    keywords: ["vision", "traction", "innovation", "momentum"]
  },
  "local-business": {
    audience: "Local customers searching nearby",
    oneLiner: "A trust-first local presence that drives bookings and walk-ins.",
    keywords: ["local trust", "booking", "reviews", "contact"]
  }
};

const TONE_THEME: Record<
  ToneVariant,
  {
    gradient: string;
    primary: string;
    accent: string;
    muted: string;
    shadow: string;
  }
> = {
  minimal: {
    gradient: "linear-gradient(135deg, #0f172a 0%, #111827 48%, #0b1022 100%)",
    primary: "#7dd3fc",
    accent: "#93c5fd",
    muted: "#9ca3af",
    shadow: "0 25px 50px rgba(15, 23, 42, 0.45)"
  },
  bold: {
    gradient: "linear-gradient(135deg, #111827 0%, #172554 46%, #0f172a 100%)",
    primary: "#22d3ee",
    accent: "#38bdf8",
    muted: "#94a3b8",
    shadow: "0 25px 55px rgba(6, 182, 212, 0.2)"
  },
  futuristic: {
    gradient: "linear-gradient(135deg, #0b1022 0%, #162454 44%, #101a36 100%)",
    primary: "#67e8f9",
    accent: "#60a5fa",
    muted: "#7c8fb4",
    shadow: "0 25px 65px rgba(59, 130, 246, 0.25)"
  },
  elegant: {
    gradient: "linear-gradient(135deg, #0b1120 0%, #1e1b4b 45%, #111827 100%)",
    primary: "#a5b4fc",
    accent: "#67e8f9",
    muted: "#9ca3af",
    shadow: "0 25px 60px rgba(129, 140, 248, 0.24)"
  }
};

function describePrompt(prompt: string): string {
  const cleaned = prompt.trim();

  if (cleaned.length < 24) {
    return `${cleaned} with conversion-focused copy, premium layout hierarchy, and trust-building sections that are deployment-ready.`;
  }

  return `${cleaned}. Structured for launch readiness with crisp messaging, social proof, and fast path to production deployment.`;
}

function createSections(idea: ProjectIdea, projectName: string): SectionConfig[] {
  const style = STYLE_SIGNALS[idea.style];

  return [
    {
      id: "hero",
      type: "hero",
      sectionLabel: "Hero",
      headline: `${projectName}, deployed in one flow`,
      subheadline:
        "Describe the outcome you want. DeployMate AI plans your product, writes launch-ready content, and ships it through an agentic deployment pipeline.",
      primaryCta: "Generate This MVP",
      secondaryCta: "See Live Architecture",
      trustBullets: [
        "Agent-structured site map",
        "Production-grade copy generation",
        "BuildWithLocus-ready deployment"
      ]
    },
    {
      id: "features",
      type: "features",
      sectionLabel: "Features",
      title: "What your generated build includes",
      items: [
        {
          title: "Structured IA",
          description:
            "Smart section architecture tailored to the prompt and audience with conversion-first hierarchy.",
          icon: "sparkles"
        },
        {
          title: "Premium Messaging",
          description:
            "Headline systems, subcopy, and call-to-action variants tuned for clarity and intent.",
          icon: "wand"
        },
        {
          title: "Deployment Pipeline",
          description:
            "From queue to SSL-ready URL with status updates built for demos and real integrations.",
          icon: "rocket"
        }
      ]
    },
    {
      id: "about",
      type: "about",
      sectionLabel: "About",
      title: "Built for the way modern teams launch",
      body: `${projectName} is designed for ${style.audience.toLowerCase()}. Instead of spending days across docs, builders, and deployment setup, the agent handles structure, content, and deployment choreography in one experience.`,
      highlights: [
        "Human prompt + agent execution",
        "Readable JSON config output",
        "Ready-to-extend architecture"
      ]
    },
    {
      id: "stats",
      type: "stats",
      sectionLabel: "Stats",
      title: "Deployment-focused velocity",
      metrics: [
        {
          label: "Time to first preview",
          value: "< 20s",
          sublabel: "From idea to visual layout"
        },
        {
          label: "Deployment stages",
          value: "6",
          sublabel: "Queued to Live URL"
        },
        {
          label: "Launch confidence",
          value: "High",
          sublabel: "Copy + architecture generated"
        }
      ]
    },
    {
      id: "testimonials",
      type: "testimonials",
      sectionLabel: "Testimonials",
      title: "What teams say after using this flow",
      quotes: [
        {
          quote:
            "We turned a rough idea into a polished launch page and demo deploy during a single sprint call.",
          name: "Aria Shah",
          role: "Product Lead"
        },
        {
          quote:
            "The deployment storyline was the wow moment. Judges instantly understood the value.",
          name: "Noah Kim",
          role: "Hackathon Builder"
        }
      ]
    },
    {
      id: "faq",
      type: "faq",
      sectionLabel: "FAQ",
      title: "Questions people ask before launch",
      items: [
        {
          question: "Can this connect to real deployment APIs?",
          answer:
            "Yes. The deployment service layer is provider-based and already includes a BuildWithLocus adapter path."
        },
        {
          question: "Do I need API keys to run a demo?",
          answer:
            "No. DeployMate AI gracefully uses polished mock generation and deployment states when keys are missing."
        },
        {
          question: "Can I export the generated plan?",
          answer:
            "Yes. Generated project configuration can be viewed and copied as JSON directly from the builder panel."
        }
      ]
    },
    {
      id: "contact",
      type: "contact",
      sectionLabel: "Contact",
      title: "Ready for a launch sprint",
      body: `If ${projectName} is part of your next launch motion, the generated flow gives your team a shared starting point with instant deploy visibility.`,
      methods: [
        { label: "Email", value: "launch@deploymate.ai" },
        { label: "Response Time", value: "Within 24 hours" }
      ]
    },
    {
      id: "final-cta",
      type: "final-cta",
      sectionLabel: "Final CTA",
      headline: "Ship your first live version today",
      body: "Prompt the agent, inspect the generated blueprint, and push to a live deployment pipeline in one polished flow.",
      primaryCta: "Start Building with DeployMate AI"
    }
  ];
}

export function generateMockProjectConfig(idea: ProjectIdea): GeneratedProjectConfig {
  const projectName = titleFromPrompt(idea.prompt);
  const slug = slugify(projectName);
  const styleSignal = STYLE_SIGNALS[idea.style];
  const toneTheme = TONE_THEME[idea.tone];

  return {
    id: `proj_${Math.random().toString(36).slice(2, 10)}`,
    projectName,
    projectSlug: slug,
    style: idea.style,
    tone: idea.tone,
    summary: describePrompt(idea.prompt),
    targetAudience: styleSignal.audience,
    oneLiner: styleSignal.oneLiner,
    generatedAt: new Date().toISOString(),
    theme: {
      background: "#080b14",
      foreground: "#e2e8f0",
      card: "rgba(13, 18, 38, 0.72)",
      primary: toneTheme.primary,
      accent: toneTheme.accent,
      muted: toneTheme.muted,
      gradient: toneTheme.gradient,
      radius: 20,
      shadow: toneTheme.shadow
    },
    sections: createSections(idea, projectName),
    deploymentReadiness: {
      framework: "Next.js 14 App Router",
      runtime: "Node.js + Edge-compatible API routes",
      estimatedBuildTime: "2m 15s"
    }
  };
}

export function normalizeGeneratedConfig(raw: unknown, idea: ProjectIdea): GeneratedProjectConfig {
  if (!raw || typeof raw !== "object") {
    return generateMockProjectConfig(idea);
  }

  const parsed = raw as Partial<GeneratedProjectConfig>;
  const fallback = generateMockProjectConfig(idea);

  return {
    ...fallback,
    ...parsed,
    style: parsed.style ?? idea.style,
    tone: parsed.tone ?? idea.tone,
    sections: Array.isArray(parsed.sections) && parsed.sections.length > 0 ? parsed.sections : fallback.sections,
    theme: {
      ...fallback.theme,
      ...(parsed.theme ?? {})
    }
  };
}
