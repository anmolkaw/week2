import type {
  DeploymentRecord,
  DeploymentStage,
  DeploymentStatus,
  DeployLog,
  GeneratedProjectConfig
} from "@/types";

interface DeploymentProvider {
  name: "buildwithlocus" | "mock";
  createDeployment: (
    config: GeneratedProjectConfig,
    environment: "production" | "staging"
  ) => Promise<{
    deploymentId?: string;
    serviceName: string;
    liveUrl?: string;
  }>;
}

type InternalDeployment = {
  id: string;
  provider: "buildwithlocus" | "mock";
  serviceName: string;
  environment: "production" | "staging";
  startMs: number;
  projectSlug: string;
  initialLiveUrl?: string;
};

const STAGE_TIMELINE: Array<{
  stage: DeploymentStage;
  startsAtMs: number;
  progress: number;
  message: string;
  log: string;
  level: DeployLog["level"];
}> = [
  {
    stage: "queued",
    startsAtMs: 0,
    progress: 8,
    message: "Queued in BuildWithLocus pipeline",
    log: "Deployment request accepted by orchestrator.",
    level: "info"
  },
  {
    stage: "building",
    startsAtMs: 1400,
    progress: 32,
    message: "Building application bundle",
    log: "Installing dependencies and creating optimized production build.",
    level: "info"
  },
  {
    stage: "provisioning",
    startsAtMs: 4800,
    progress: 56,
    message: "Provisioning runtime resources",
    log: "Allocating compute, storage, and edge cache warmup.",
    level: "info"
  },
  {
    stage: "routing",
    startsAtMs: 7600,
    progress: 74,
    message: "Configuring service routing",
    log: "Publishing route rules and health checks.",
    level: "info"
  },
  {
    stage: "ssl-ready",
    startsAtMs: 9800,
    progress: 90,
    message: "Certificates issued and SSL activated",
    log: "TLS certificates generated and attached to endpoint.",
    level: "success"
  },
  {
    stage: "live",
    startsAtMs: 12600,
    progress: 100,
    message: "Deployment is live",
    log: "Service passed readiness checks and is now serving traffic.",
    level: "success"
  }
];

const EXTRA_BUILD_LOGS: Array<{ offsetMs: number; message: string }> = [
  { offsetMs: 1900, message: "Resolving lockfile graph and cached artifacts." },
  { offsetMs: 2600, message: "Compiling server and client chunks." },
  { offsetMs: 3500, message: "Optimizing images and static assets." },
  { offsetMs: 4300, message: "Generating route manifests and trace output." }
];

const buildWithLocusProvider: DeploymentProvider = {
  name: "buildwithlocus",
  async createDeployment(config, environment) {
    const apiKey = process.env.BUILDWITHLOCUS_API_KEY;
    const baseUrl = process.env.BUILDWITHLOCUS_BASE_URL;

    if (!apiKey || !baseUrl) {
      throw new Error("Missing BuildWithLocus credentials");
    }

    const response = await fetch(`${baseUrl.replace(/\/$/, "")}/deployments`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        name: config.projectSlug,
        environment,
        framework: config.deploymentReadiness.framework,
        metadata: {
          projectId: config.id,
          generatedAt: config.generatedAt
        }
      })
    });

    if (!response.ok) {
      throw new Error(`BuildWithLocus API failed (${response.status})`);
    }

    const payload = (await response.json()) as {
      id?: string;
      serviceName?: string;
      url?: string;
    };

    return {
      deploymentId: payload.id,
      serviceName: payload.serviceName ?? `${config.projectSlug}-service`,
      liveUrl: payload.url
    };
  }
};

const mockProvider: DeploymentProvider = {
  name: "mock",
  async createDeployment(config) {
    return {
      serviceName: `${config.projectSlug}-web`
    };
  }
};

declare global {
  // eslint-disable-next-line no-var
  var __deploymateStore: Map<string, InternalDeployment> | undefined;
}

const deploymentStore = global.__deploymateStore ?? new Map<string, InternalDeployment>();
global.__deploymateStore = deploymentStore;

function createLog(deploymentId: string, level: DeployLog["level"], message: string): DeployLog {
  return {
    id: `${deploymentId}_${Math.random().toString(36).slice(2, 8)}`,
    timestamp: new Date().toISOString(),
    level,
    message
  };
}

function providerForEnvironment(): DeploymentProvider {
  if (process.env.BUILDWITHLOCUS_API_KEY && process.env.BUILDWITHLOCUS_BASE_URL) {
    return buildWithLocusProvider;
  }

  return mockProvider;
}

function stageFromElapsed(elapsedMs: number): {
  current: typeof STAGE_TIMELINE[number];
  completed: Array<typeof STAGE_TIMELINE[number]>;
} {
  const index = STAGE_TIMELINE.reduce((acc, stage, idx) => {
    return elapsedMs >= stage.startsAtMs ? idx : acc;
  }, 0);

  return {
    current: STAGE_TIMELINE[index],
    completed: STAGE_TIMELINE.slice(0, index + 1)
  };
}

function deploymentRecordFromInternal(deployment: InternalDeployment): DeploymentRecord {
  const elapsedMs = Math.max(0, Date.now() - deployment.startMs);
  const { current, completed } = stageFromElapsed(elapsedMs);

  const status: DeploymentStatus = {
    stage: current.stage,
    progress: current.progress,
    message: current.message,
    terminal: current.stage === "live" || current.stage === "failed"
  };

  const logs: DeployLog[] = completed.map((stage) => createLog(deployment.id, stage.level, stage.log));

  if (current.stage === "building") {
    const extraLogs = EXTRA_BUILD_LOGS.filter((entry) => elapsedMs >= entry.offsetMs).map((entry) =>
      createLog(deployment.id, "info", entry.message)
    );
    logs.push(...extraLogs);
  }

  const liveUrl =
    deployment.initialLiveUrl ??
    (status.stage === "live"
      ? `https://${deployment.serviceName}.${deployment.provider === "mock" ? "preview" : "apps"}.buildwithlocus.dev`
      : undefined);

  return {
    id: deployment.id,
    provider: deployment.provider,
    serviceName: deployment.serviceName,
    environment: deployment.environment,
    createdAt: new Date(deployment.startMs).toISOString(),
    updatedAt: new Date().toISOString(),
    status,
    logs,
    liveUrl
  };
}

export async function startDeployment(
  config: GeneratedProjectConfig,
  environment: "production" | "staging"
): Promise<DeploymentRecord> {
  const provider = providerForEnvironment();

  let providerResult: Awaited<ReturnType<DeploymentProvider["createDeployment"]>>;
  let providerName: "buildwithlocus" | "mock" = provider.name;

  try {
    providerResult = await provider.createDeployment(config, environment);
  } catch {
    providerName = "mock";
    providerResult = await mockProvider.createDeployment(config, environment);
  }

  const deploymentId =
    providerResult.deploymentId ?? `dep_${Math.random().toString(36).slice(2, 10)}${Date.now().toString(36).slice(-3)}`;

  const internal: InternalDeployment = {
    id: deploymentId,
    provider: providerName,
    serviceName: providerResult.serviceName,
    environment,
    startMs: Date.now(),
    projectSlug: config.projectSlug,
    initialLiveUrl: providerResult.liveUrl
  };

  deploymentStore.set(internal.id, internal);
  return deploymentRecordFromInternal(internal);
}

export function getDeployment(id: string): DeploymentRecord | null {
  const internal = deploymentStore.get(id);
  if (!internal) {
    return null;
  }

  return deploymentRecordFromInternal(internal);
}
