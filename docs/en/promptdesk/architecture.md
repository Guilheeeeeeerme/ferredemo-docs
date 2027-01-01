# PromptDesk architecture

**Live status:** public demo on `promptdesk.gflab.dev`, `promptdesk-api.gflab.dev`, and `promptdesk-support.gflab.dev`. Redis + Gemini Flash-Lite. The NestJS dual-Postgres platform below is private repository architecture, not the live map. See [live map](/en/reference/live-map).

<div class="flow-explainer"><img src="/atlas/promptdesk-flow.svg" alt="PromptDesk support request flow." /><div><h3>How it works</h3><p>A support request becomes a guarded worker job, then a ranked model response and visible status update.</p></div></div>

<span class="status status-verified">VERIFIED</span> NestJS API + BullMQ chat-worker + dual Postgres + Redis + Socket.IO status fan-out. Admin (web) and Support MFE are separate Vite apps.

```mermaid
flowchart TB
  WEB[web SSO host] --> API[NestJS API]
  SUP[support MFE] --> API
  SUP <-.->|Socket.IO status| API
  API --> PG[(Postgres core)]
  API --> PGC[(Postgres chat)]
  API --> REDIS[(Redis sessions BullMQ pub/sub)]
  API -->|enqueue| Q[BullMQ]
  Q --> W[chat-worker]
  W --> PG
  W --> PGC
  W --> LLM[Gemini / OpenAI]
  W -->|chat:events| REDIS
  REDIS --> API
```

## Processes

| Component | Role |
| --- | --- |
| `apps/api` | REST, Socket.IO gateway, dual Prisma, BullMQ producers |
| `apps/chat-worker` | Consumers → model ladder → persist → Redis events |
| `apps/web` / `apps/support` | Admin SSO host / support chat MFE |
| `apps/shared/auth` | Opaque session helpers + SSO return-origin allowlist |

## Data stores

- **Dual Postgres** — core (`prisma/`) vs chat (`prisma-chat/`); roles stay separate
- **Redis** — sessions (TTL **86400s**), BullMQ, pub/sub `chat:events`

## Trust

- Opaque Bearer session; tenant from **session**, not client claims
- `SSO_RETURN_ORIGINS` allow-list (open-redirect safe) — see [known gaps](./known-gaps) for client-only risk notes
