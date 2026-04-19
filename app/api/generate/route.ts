import { NextResponse } from "next/server";
import { generateProjectConfig } from "@/lib/services/generation-service";
import type { GenerateRequestBody, ProjectIdea, StyleVariant, ToneVariant } from "@/types";

const STYLES: StyleVariant[] = ["saas", "portfolio", "agency", "startup", "local-business"];
const TONES: ToneVariant[] = ["minimal", "bold", "futuristic", "elegant"];

function isProjectIdea(value: unknown): value is ProjectIdea {
  if (!value || typeof value !== "object") {
    return false;
  }

  const maybe = value as Partial<ProjectIdea>;

  return (
    typeof maybe.prompt === "string" &&
    maybe.prompt.trim().length > 3 &&
    typeof maybe.createdAt === "string" &&
    STYLES.includes(maybe.style as StyleVariant) &&
    TONES.includes(maybe.tone as ToneVariant)
  );
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as GenerateRequestBody;

    if (!isProjectIdea(body.idea)) {
      return NextResponse.json({ error: "Invalid generation payload" }, { status: 400 });
    }

    const config = await generateProjectConfig(body.idea);

    return NextResponse.json(
      {
        config,
        meta: {
          provider: process.env.OPENAI_API_KEY ? "openai-with-fallback" : "mock"
        }
      },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      {
        error: "Failed to generate project config",
        details: error instanceof Error ? error.message : "Unknown error"
      },
      { status: 500 }
    );
  }
}
