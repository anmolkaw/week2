export type StyleVariant = "saas" | "portfolio" | "agency" | "startup" | "local-business";

export type ToneVariant = "minimal" | "bold" | "futuristic" | "elegant";

export interface ProjectIdea {
  prompt: string;
  style: StyleVariant;
  tone: ToneVariant;
  createdAt: string;
}

export type SectionType =
  | "hero"
  | "features"
  | "about"
  | "stats"
  | "testimonials"
  | "faq"
  | "contact"
  | "final-cta";

interface BaseSection {
  id: string;
  type: SectionType;
  sectionLabel: string;
}

export interface HeroSectionConfig extends BaseSection {
  type: "hero";
  headline: string;
  subheadline: string;
  primaryCta: string;
  secondaryCta: string;
  trustBullets: string[];
}

export interface FeaturesSectionConfig extends BaseSection {
  type: "features";
  title: string;
  items: Array<{
    title: string;
    description: string;
    icon: "sparkles" | "wand" | "rocket" | "shield" | "bot" | "globe";
  }>;
}

export interface AboutSectionConfig extends BaseSection {
  type: "about";
  title: string;
  body: string;
  highlights: string[];
}

export interface StatsSectionConfig extends BaseSection {
  type: "stats";
  title: string;
  metrics: Array<{
    label: string;
    value: string;
    sublabel: string;
  }>;
}

export interface TestimonialsSectionConfig extends BaseSection {
  type: "testimonials";
  title: string;
  quotes: Array<{
    quote: string;
    name: string;
    role: string;
  }>;
}

export interface FaqSectionConfig extends BaseSection {
  type: "faq";
  title: string;
  items: Array<{
    question: string;
    answer: string;
  }>;
}

export interface ContactSectionConfig extends BaseSection {
  type: "contact";
  title: string;
  body: string;
  methods: Array<{
    label: string;
    value: string;
  }>;
}

export interface FinalCtaSectionConfig extends BaseSection {
  type: "final-cta";
  headline: string;
  body: string;
  primaryCta: string;
}

export type SectionConfig =
  | HeroSectionConfig
  | FeaturesSectionConfig
  | AboutSectionConfig
  | StatsSectionConfig
  | TestimonialsSectionConfig
  | FaqSectionConfig
  | ContactSectionConfig
  | FinalCtaSectionConfig;

export interface ThemeConfig {
  background: string;
  foreground: string;
  card: string;
  primary: string;
  accent: string;
  muted: string;
  gradient: string;
  radius: number;
  shadow: string;
}

export interface GeneratedProjectConfig {
  id: string;
  projectName: string;
  projectSlug: string;
  summary: string;
  style: StyleVariant;
  tone: ToneVariant;
  targetAudience: string;
  oneLiner: string;
  generatedAt: string;
  theme: ThemeConfig;
  sections: SectionConfig[];
  deploymentReadiness: {
    framework: string;
    runtime: string;
    estimatedBuildTime: string;
  };
}

export type DeploymentStage =
  | "queued"
  | "building"
  | "provisioning"
  | "routing"
  | "ssl-ready"
  | "live"
  | "failed";

export interface DeploymentStatus {
  stage: DeploymentStage;
  progress: number;
  message: string;
  terminal: boolean;
}

export interface DeployLog {
  id: string;
  timestamp: string;
  level: "info" | "success" | "warn" | "error";
  message: string;
}

export interface DeploymentRecord {
  id: string;
  provider: "buildwithlocus" | "mock";
  serviceName: string;
  environment: "production" | "staging";
  createdAt: string;
  updatedAt: string;
  status: DeploymentStatus;
  logs: DeployLog[];
  liveUrl?: string;
}

export interface GenerateRequestBody {
  idea: ProjectIdea;
}

export interface DeployRequestBody {
  config: GeneratedProjectConfig;
  environment: "production" | "staging";
}
