"use client";

import { useEffect, useMemo, useState } from "react";
import { LoaderCircle, Sparkles } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

const placeholderExamples = [
  "Build a landing page for my AI startup",
  "I want a portfolio site for a backend fresher",
  "Make a modern website for a local gym with testimonials"
];

interface PromptComposerProps {
  prompt: string;
  onPromptChange: (value: string) => void;
  onGenerate: () => void;
  disabled?: boolean;
  loading?: boolean;
}

export function PromptComposer({ prompt, onPromptChange, onGenerate, disabled, loading }: PromptComposerProps) {
  const examples = useMemo(() => placeholderExamples, []);
  const [display, setDisplay] = useState("");
  const [lineIndex, setLineIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (prompt.length > 0) {
      return;
    }

    const current = examples[lineIndex % examples.length] ?? "";

    const timeout = setTimeout(
      () => {
        if (!deleting && charIndex < current.length) {
          setDisplay(current.slice(0, charIndex + 1));
          setCharIndex((index) => index + 1);
          return;
        }

        if (!deleting && charIndex >= current.length) {
          setDeleting(true);
          return;
        }

        if (deleting && charIndex > 0) {
          setDisplay(current.slice(0, charIndex - 1));
          setCharIndex((index) => index - 1);
          return;
        }

        setDeleting(false);
        setLineIndex((index) => (index + 1) % examples.length);
      },
      deleting ? 26 : charIndex === current.length ? 1300 : 50
    );

    return () => clearTimeout(timeout);
  }, [charIndex, deleting, examples, lineIndex, prompt.length]);

  return (
    <div className="space-y-4">
      <div className="relative">
        <Textarea
          value={prompt}
          onChange={(event) => onPromptChange(event.target.value)}
          className="min-h-[144px] resize-none pr-4"
          disabled={disabled || loading}
        />
        {prompt.length === 0 ? (
          <div className="pointer-events-none absolute left-4 top-3.5 text-sm text-muted-foreground/75">
            {display}
            <span className="ml-0.5 inline-block h-4 w-px animate-pulse bg-cyan-200" />
          </div>
        ) : null}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-muted-foreground">
          Describe audience, goal, and style in one sentence for best output quality.
        </p>
        <Button onClick={onGenerate} disabled={disabled || loading || prompt.trim().length < 5}>
          {loading ? <LoaderCircle className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
          Generate Project Preview
        </Button>
      </div>
    </div>
  );
}
