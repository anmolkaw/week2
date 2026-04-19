"use client";

import { cn } from "@/lib/utils";
import { Select } from "@/components/ui/select";
import type { StyleVariant, ToneVariant } from "@/types";

const styles: Array<{ value: StyleVariant; label: string }> = [
  { value: "saas", label: "SaaS" },
  { value: "portfolio", label: "Portfolio" },
  { value: "agency", label: "Agency" },
  { value: "startup", label: "Startup" },
  { value: "local-business", label: "Local Business" }
];

const tones: Array<{ value: ToneVariant; label: string }> = [
  { value: "minimal", label: "Minimal" },
  { value: "bold", label: "Bold" },
  { value: "futuristic", label: "Futuristic" },
  { value: "elegant", label: "Elegant" }
];

interface StyleSelectorProps {
  style: StyleVariant;
  tone: ToneVariant;
  onStyleChange: (style: StyleVariant) => void;
  onToneChange: (tone: ToneVariant) => void;
  className?: string;
}

export function StyleSelector({ style, tone, onStyleChange, onToneChange, className }: StyleSelectorProps) {
  return (
    <div className={cn("grid gap-4 md:grid-cols-2", className)}>
      <label className="space-y-2">
        <span className="text-xs uppercase tracking-[0.16em] text-muted-foreground">Style</span>
        <Select value={style} onChange={(event) => onStyleChange(event.target.value as StyleVariant)}>
          {styles.map((item) => (
            <option key={item.value} value={item.value}>
              {item.label}
            </option>
          ))}
        </Select>
      </label>

      <label className="space-y-2">
        <span className="text-xs uppercase tracking-[0.16em] text-muted-foreground">Tone</span>
        <Select value={tone} onChange={(event) => onToneChange(event.target.value as ToneVariant)}>
          {tones.map((item) => (
            <option key={item.value} value={item.value}>
              {item.label}
            </option>
          ))}
        </Select>
      </label>
    </div>
  );
}
