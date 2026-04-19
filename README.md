# DEPLOYMATE AI
### "Describe your idea. Get a live deployed MVP."

DEPLOYMATE AI is a hackathon-ready, agent-native web app that turns plain-English ideas into:
1. a structured project plan,
2. polished website copy,
3. a rendered live preview,
4. a deployment pipeline with realistic status progression,
5. a final live URL state through a BuildWithLocus-ready integration layer.

The core demo moment is intentional: **Idea → Preview → Deploy** in one premium flow.

## Why This Project Is Compelling
- Fast visual wow factor with a premium, futuristic UI.
- Strong storytelling for judges around agent execution.
- Deployment is central to product value, not hidden in settings.
- Real integration path for BuildWithLocus with graceful fallback mocks.
- Clean architecture and typed data model for rapid extension.

## Feature List
- Premium animated landing page with glassmorphism, aurora background, and startup-grade copy.
- App builder with:
  - animated prompt typing placeholder,
  - style and tone selectors,
  - prompt examples,
  - generation and regeneration actions,
  - deployment trigger.
- Generation pipeline:
  - `POST /api/generate`
  - OpenAI integration path when `OPENAI_API_KEY` exists
  - polished mock fallback if keys are unavailable.
- Deployment pipeline:
  - `POST /api/deploy` to start deployment
  - `GET /api/deploy?id=...` to poll status
  - staged flow: queued → building → provisioning → routing → ssl-ready → live
  - terminal-style logs and success URL card.
- Dynamic preview engine renders sections directly from generated config.
- Local generation history page (`/app/history`) using persisted state.

## Stack
- Next.js 14+ (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion
- Zustand (persisted client state)
- lucide-react
- shadcn-style UI component primitives

## Architecture

### Routes
- `/` - premium launch landing page
- `/app` - prompt-to-preview-to-deploy builder
- `/app/history` - recent generated projects (local state)
- `/api/generate` - generation API endpoint
- `/api/deploy` - deployment create + status polling endpoint

### Core Modules
- `types/index.ts` - typed domain model (`ProjectIdea`, `GeneratedProjectConfig`, `DeploymentRecord`, etc.)
- `lib/services/generation-service.ts` - model-backed generation adapter + fallback behavior
- `lib/mock/generator.ts` - premium deterministic mock config generator
- `lib/services/deploy-service.ts` - BuildWithLocus-ready provider abstraction + realistic simulated timeline
- `lib/store/use-builder-store.ts` - app state + local persistence

### Key UX Components
- Landing:
  - `AnimatedHero`
  - `FloatingPreviewCards`
  - `AuroraBackground`
- Builder:
  - `PromptComposer`
  - `StyleSelector`
  - `GeneratedSpecPanel`
  - `LivePreviewFrame`
  - `DeployTimeline`
  - `DeployLogs`
  - `SuccessUrlCard`

## Local Setup

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Environment Variables
Create `.env.local` from `.env.example`.

```bash
OPENAI_API_KEY=
BUILDWITHLOCUS_API_KEY=
BUILDWITHLOCUS_BASE_URL=https://api.buildwithlocus.com
```

### Behavior Without Env Vars
- Generation uses premium mock content and structure.
- Deployment uses realistic simulated BuildWithLocus timeline and logs.
- App remains fully demoable offline from third-party APIs.

## How Generation Works
1. User submits idea + style + tone.
2. Client calls `POST /api/generate`.
3. Server uses `generation-service`:
   - tries OpenAI responses API if `OPENAI_API_KEY` is available,
   - validates/normalizes output,
   - falls back to mock generator on errors or missing keys.
4. UI renders:
   - JSON spec panel,
   - dynamic preview sections,
   - generation provider badge.

## How Deployment Works
1. User clicks Deploy.
2. Client calls `POST /api/deploy` with generated config.
3. Server `deploy-service` chooses provider:
   - BuildWithLocus provider if credentials are present,
   - mock provider otherwise.
4. Client polls `GET /api/deploy?id=...` for status progression.
5. UI shows timeline, logs, and final live URL success card.

## Where To Plug Real BuildWithLocus API
Update provider logic in:
- `lib/services/deploy-service.ts`

Specifically:
- `buildWithLocusProvider.createDeployment(...)`

Add:
- your exact API routes,
- auth headers,
- payload mapping,
- optional status endpoint polling if available.

Current architecture already isolates provider concerns so replacing mock behavior is straightforward.

## Demo Script (Judge-Friendly)
1. Open `/` and let the hero animation play for 3-5 seconds.
2. Click **Start Building**.
3. Enter prompt: `Build a landing page for my AI startup`.
4. Click **Generate Project Preview**.
5. Show:
   - generated JSON spec,
   - dynamic rendered preview,
   - style/tone-aware output.
6. Click **Deploy through BuildWithLocus**.
7. Narrate staged pipeline:
   - queued,
   - building,
   - provisioning,
   - routing,
   - ssl-ready,
   - live.
8. Highlight final live URL success state and logs.

## Future Improvements
- Real BuildWithLocus deploy status streaming over SSE/WebSocket.
- Multi-page generation (Home, Pricing, Docs, Contact).
- One-click export to GitHub repo.
- Team collaboration and share links.
- LLM prompt presets for vertical-specific builds.
- A/B copy generation and theme remixing.
