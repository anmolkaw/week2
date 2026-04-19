"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, CloudUpload, LoaderCircle, Rocket, WandSparkles } from "lucide-react";
import { AuroraBackground } from "@/components/AuroraBackground";
import { GlassCard } from "@/components/GlassCard";
import { PromptComposer } from "@/components/builder/PromptComposer";
import { PromptExamples } from "@/components/builder/PromptExamples";
import { StyleSelector } from "@/components/builder/StyleSelector";
import { GeneratedSpecPanel } from "@/components/builder/GeneratedSpecPanel";
import { LivePreviewFrame } from "@/components/builder/LivePreviewFrame";
import { DeployTimeline } from "@/components/builder/DeployTimeline";
import { DeployLogs } from "@/components/builder/DeployLogs";
import { SuccessUrlCard } from "@/components/builder/SuccessUrlCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useBuilderStore } from "@/lib/store/use-builder-store";
import { delay } from "@/lib/utils";
import type { GenerateRequestBody, ProjectIdea, StyleVariant, ToneVariant } from "@/types";

function LoadingSkeleton() {
  return (
    <div className="space-y-3 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
      <div className="h-4 w-2/5 animate-pulse rounded bg-white/10" />
      <div className="h-20 animate-pulse rounded bg-white/10" />
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="h-20 animate-pulse rounded bg-white/10" />
        <div className="h-20 animate-pulse rounded bg-white/10" />
        <div className="h-20 animate-pulse rounded bg-white/10" />
      </div>
    </div>
  );
}

export default function BuilderPage() {
  const {
    prompt,
    style,
    tone,
    generatedConfig,
    generationProvider,
    deployment,
    isGenerating,
    isDeploying,
    setPrompt,
    setStyle,
    setTone,
    setGenerating,
    setGeneratedConfig,
    setDeployment,
    setDeploying,
    clearGenerated
  } = useBuilderStore();

  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    setError(null);
    setGenerating(true);

    try {
      const idea: ProjectIdea = {
        prompt,
        style,
        tone,
        createdAt: new Date().toISOString()
      };

      const response = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ idea } satisfies GenerateRequestBody)
      });

      if (!response.ok) {
        throw new Error(`Generation failed (${response.status})`);
      }

      const payload = (await response.json()) as {
        config: typeof generatedConfig;
        meta: {
          provider: "mock" | "openai-with-fallback";
        };
      };

      if (!payload.config) {
        throw new Error("Generation response missing config");
      }

      setGeneratedConfig(payload.config, payload.meta.provider);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Unknown generation error");
    } finally {
      setGenerating(false);
    }
  };

  const pollDeployment = async (deploymentId: string) => {
    for (let attempt = 0; attempt < 40; attempt += 1) {
      await delay(1100);
      const response = await fetch(`/api/deploy?id=${deploymentId}`, {
        method: "GET"
      });

      if (!response.ok) {
        break;
      }

      const payload = (await response.json()) as { deployment: typeof deployment };
      if (!payload.deployment) {
        break;
      }

      setDeployment(payload.deployment);

      if (payload.deployment.status.terminal) {
        break;
      }
    }

    setDeploying(false);
  };

  const handleDeploy = async () => {
    if (!generatedConfig || isDeploying) {
      return;
    }

    setError(null);
    setDeploying(true);

    try {
      const response = await fetch("/api/deploy", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          config: generatedConfig,
          environment: "production"
        })
      });

      if (!response.ok) {
        throw new Error(`Deployment failed (${response.status})`);
      }

      const payload = (await response.json()) as { deployment: typeof deployment };
      if (!payload.deployment) {
        throw new Error("Deployment response missing deployment details");
      }

      setDeployment(payload.deployment);
      await pollDeployment(payload.deployment.id);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Unknown deployment error");
      setDeploying(false);
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-background">
      <AuroraBackground />

      <main className="mx-auto w-full max-w-[1280px] px-4 pb-12 pt-6 sm:px-6 lg:px-8">
        <motion.section
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-6 flex flex-wrap items-center justify-between gap-3"
        >
          <div>
            <Link href="/" className="mb-2 inline-flex items-center gap-2 text-xs text-muted-foreground transition hover:text-foreground">
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to landing
            </Link>
            <h1 className="font-display text-2xl font-semibold text-foreground sm:text-3xl">DEPLOYMATE AI Builder</h1>
            <p className="text-sm text-muted-foreground">Describe your app, generate a launch-ready preview, and deploy with one flow.</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="info">Idea → Preview → Deploy</Badge>
            <Badge variant={generationProvider === "mock" || !generationProvider ? "warning" : "success"}>
              {generationProvider === "mock" || !generationProvider ? "Mock-ready" : "Live-model mode"}
            </Badge>
          </div>
        </motion.section>

        <section className="grid gap-5 xl:grid-cols-[1.05fr_1.6fr_1.05fr]">
          <motion.div
            initial={{ opacity: 0, x: -18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55 }}
            className="space-y-5"
          >
            <GlassCard className="space-y-5">
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-semibold text-foreground">Prompt Composer</p>
                <Button size="sm" variant="ghost" onClick={clearGenerated}>
                  Reset
                </Button>
              </div>

              <PromptComposer prompt={prompt} onPromptChange={setPrompt} onGenerate={handleGenerate} loading={isGenerating} />
              <StyleSelector
                style={style as StyleVariant}
                tone={tone as ToneVariant}
                onStyleChange={setStyle}
                onToneChange={setTone}
              />
              <PromptExamples onSelect={setPrompt} />
            </GlassCard>

            <GlassCard className="space-y-3">
              <p className="text-sm font-semibold text-foreground">Deploy Action</p>
              <p className="text-xs text-muted-foreground">
                Trigger the deployment pipeline to simulate or call BuildWithLocus with full status progression and logs.
              </p>
              <Button
                onClick={handleDeploy}
                disabled={!generatedConfig || isGenerating || isDeploying}
                className="w-full"
                variant="secondary"
              >
                {isDeploying ? <LoaderCircle className="mr-2 h-4 w-4 animate-spin" /> : <CloudUpload className="mr-2 h-4 w-4" />}
                {isDeploying ? "Deploying…" : "Deploy through BuildWithLocus"}
              </Button>
            </GlassCard>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.06 }}
            className="space-y-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3">
              <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                <WandSparkles className="h-4 w-4 text-cyan-200" />
                Generated Preview Experience
              </div>
              <Button onClick={handleGenerate} disabled={isGenerating || prompt.trim().length < 5}>
                {isGenerating ? <LoaderCircle className="mr-2 h-4 w-4 animate-spin" /> : <Rocket className="mr-2 h-4 w-4" />}
                Regenerate
              </Button>
            </div>

            {isGenerating ? <LoadingSkeleton /> : <LivePreviewFrame config={generatedConfig} />}

            <SuccessUrlCard deployment={deployment} />
            <DeployTimeline deployment={deployment} />
            <DeployLogs deployment={deployment} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="space-y-5"
          >
            <GeneratedSpecPanel config={generatedConfig} provider={generationProvider} />

            <GlassCard className="space-y-2">
              <p className="text-sm font-semibold text-foreground">Deployment Story</p>
              <p className="text-xs leading-relaxed text-muted-foreground">
                This demo is built for hackathons: users describe a goal, the agent generates an MVP blueprint, and BuildWithLocus
                deployment becomes the centerpiece moment.
              </p>
            </GlassCard>

            {error ? (
              <GlassCard className="border-red-400/25 bg-red-500/10">
                <p className="text-xs text-red-200">{error}</p>
              </GlassCard>
            ) : null}
          </motion.div>
        </section>
      </main>
    </div>
  );
}
