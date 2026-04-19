import { generateMockProjectConfig, normalizeGeneratedConfig } from "@/lib/mock/generator";
import type { GeneratedProjectConfig, ProjectIdea } from "@/types";

const OPENAI_URL = "https://api.openai.com/v1/responses";

function buildSystemPrompt(): string {
  return [
    "You are an elite product marketing and web experience generator.",
    "Return ONLY valid JSON matching this exact TypeScript shape:",
    "{",
    '  "projectName": string,',
    '  "projectSlug": string,',
    '  "summary": string,',
    '  "targetAudience": string,',
    '  "oneLiner": string,',
    '  "theme": { "background": string, "foreground": string, "card": string, "primary": string, "accent": string, "muted": string, "gradient": string, "radius": number, "shadow": string },',
    '  "sections": SectionConfig[] with section types: hero,features,about,stats,testimonials,faq,contact,final-cta',
    "}",
    "Make it modern, premium, concise, and deployment oriented.",
    "Use realistic copy."
  ].join("\n");
}

function buildUserPrompt(idea: ProjectIdea): string {
  return [
    `Prompt: ${idea.prompt}`,
    `Style: ${idea.style}`,
    `Tone: ${idea.tone}`,
    "Generate polished content with sections that increase trust and conversion.",
    "Keep headlines strong and modern."
  ].join("\n");
}

function safeJsonParse(value: string): unknown {
  try {
    return JSON.parse(value);
  } catch {
    const match = value.match(/\{[\s\S]*\}/);
    if (!match) {
      return null;
    }

    try {
      return JSON.parse(match[0]);
    } catch {
      return null;
    }
  }
}

async function generateWithOpenAI(idea: ProjectIdea): Promise<GeneratedProjectConfig> {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return generateMockProjectConfig(idea);
  }

  const response = await fetch(OPENAI_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model: process.env.OPENAI_MODEL ?? "gpt-4.1-mini",
      input: [
        {
          role: "system",
          content: [{ type: "input_text", text: buildSystemPrompt() }]
        },
        {
          role: "user",
          content: [{ type: "input_text", text: buildUserPrompt(idea) }]
        }
      ],
      max_output_tokens: 1300,
      temperature: 0.8
    })
  });

  if (!response.ok) {
    throw new Error(`OpenAI generation failed with ${response.status}`);
  }

  const data = (await response.json()) as {
    output_text?: string;
  };

  const parsed = safeJsonParse(data.output_text ?? "");
  return normalizeGeneratedConfig(parsed, idea);
}

export async function generateProjectConfig(idea: ProjectIdea): Promise<GeneratedProjectConfig> {
  try {
    return await generateWithOpenAI(idea);
  } catch {
    return generateMockProjectConfig(idea);
  }
}
