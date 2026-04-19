import { NextRequest, NextResponse } from "next/server";
import { getDeployment, startDeployment } from "@/lib/services/deploy-service";
import type { DeployRequestBody, GeneratedProjectConfig } from "@/types";

function isGeneratedConfig(value: unknown): value is GeneratedProjectConfig {
  if (!value || typeof value !== "object") {
    return false;
  }

  const maybe = value as Partial<GeneratedProjectConfig>;
  return typeof maybe.id === "string" && typeof maybe.projectSlug === "string" && Array.isArray(maybe.sections);
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as DeployRequestBody;

    if (!isGeneratedConfig(body.config) || (body.environment !== "production" && body.environment !== "staging")) {
      return NextResponse.json({ error: "Invalid deployment payload" }, { status: 400 });
    }

    const deployment = await startDeployment(body.config, body.environment);

    return NextResponse.json({ deployment }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      {
        error: "Failed to start deployment",
        details: error instanceof Error ? error.message : "Unknown error"
      },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  const id = request.nextUrl.searchParams.get("id");

  if (!id) {
    return NextResponse.json({ error: "Missing deployment id" }, { status: 400 });
  }

  const deployment = getDeployment(id);

  if (!deployment) {
    return NextResponse.json({ error: "Deployment not found" }, { status: 404 });
  }

  return NextResponse.json({ deployment }, { status: 200 });
}
