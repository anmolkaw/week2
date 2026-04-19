"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { DeploymentRecord, GeneratedProjectConfig, StyleVariant, ToneVariant } from "@/types";

interface BuilderStore {
  prompt: string;
  style: StyleVariant;
  tone: ToneVariant;
  generatedConfig: GeneratedProjectConfig | null;
  generationProvider: "mock" | "openai-with-fallback" | null;
  deployment: DeploymentRecord | null;
  isGenerating: boolean;
  isDeploying: boolean;
  history: GeneratedProjectConfig[];
  setPrompt: (prompt: string) => void;
  setStyle: (style: StyleVariant) => void;
  setTone: (tone: ToneVariant) => void;
  setGenerating: (value: boolean) => void;
  setGeneratedConfig: (config: GeneratedProjectConfig, provider: "mock" | "openai-with-fallback") => void;
  clearGenerated: () => void;
  setDeployment: (deployment: DeploymentRecord | null) => void;
  setDeploying: (value: boolean) => void;
  resetBuilder: () => void;
}

const DEFAULT_PROMPT = "Build a landing page for my AI startup";

export const useBuilderStore = create<BuilderStore>()(
  persist(
    (set) => ({
      prompt: DEFAULT_PROMPT,
      style: "startup",
      tone: "futuristic",
      generatedConfig: null,
      generationProvider: null,
      deployment: null,
      isGenerating: false,
      isDeploying: false,
      history: [],
      setPrompt: (prompt) => set({ prompt }),
      setStyle: (style) => set({ style }),
      setTone: (tone) => set({ tone }),
      setGenerating: (isGenerating) => set({ isGenerating }),
      setGeneratedConfig: (generatedConfig, generationProvider) =>
        set((state) => ({
          generatedConfig,
          generationProvider,
          deployment: null,
          history: [generatedConfig, ...state.history.filter((item) => item.id !== generatedConfig.id)].slice(0, 8)
        })),
      clearGenerated: () => set({ generatedConfig: null, deployment: null, generationProvider: null }),
      setDeployment: (deployment) => set({ deployment }),
      setDeploying: (isDeploying) => set({ isDeploying }),
      resetBuilder: () =>
        set({
          prompt: DEFAULT_PROMPT,
          style: "startup",
          tone: "futuristic",
          generatedConfig: null,
          generationProvider: null,
          deployment: null,
          isGenerating: false,
          isDeploying: false
        })
    }),
    {
      name: "deploymate-builder-store",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        prompt: state.prompt,
        style: state.style,
        tone: state.tone,
        generatedConfig: state.generatedConfig,
        generationProvider: state.generationProvider,
        deployment: state.deployment,
        history: state.history
      })
    }
  )
);
