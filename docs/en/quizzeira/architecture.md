# Quizzeira architecture

**Live status:** `live` / `mvp-guest` at `https://concurseria.gflab.dev`. The public surface is a static read-only fixture. Crawler and study APIs are not running as a public site. See [live map](/en/reference/live-map).

<div class="flow-explainer"><img src="/atlas/quizzeira-flow.svg" alt="Quizzeira content and study flow." /><div><h3>How it works</h3><p>Discovery, content, and study are independent planes joined by an explicit evaluation gate.</p></div></div>

<span class="status status-verified">VERIFIED</span> Three planes: **Discovery**, **Content**, **Study**. Workers use **runLoop** intervals — not BullMQ.

```mermaid
flowchart TB
  subgraph discovery [Discovery]
    DA[discovery-api]
    DC[discovery-crawler]
    DPG[(Postgres quizzeira_discovery)]
    MINIO[(MinIO)]
  end
  subgraph content [Content]
    CA[content-api]
    CW[content-worker]
    CQ[content-quality]
    CPG[(Postgres+pgvector quizzeira_content)]
  end
  subgraph study [Study]
    API[api]
    WEB[web]
    QC[quiz-corrector]
    PG[(Postgres quizzeira_study)]
    RD[(Redis)]
  end
  DC --> DPG
  DC --> MINIO
  CW --> CPG
  CQ --> CPG
  API --> PG
  API --> RD
  QC --> PG
```

## Intervals (defaults)

| Loop | Interval |
| --- | --- |
| Study / quality / corrector | **60s** |
| content-worker | **120s** |
| Crawler | **30m** |
| Source `intervalSec` | **1800** |
| Politeness delay | **1000ms** |

## LLM / Headroom

<span class="status status-verified">VERIFIED</span> `LLM_USE_HEADROOM=false` — workers do not join Headroom without fixing network/auth (infra `docs/quizzeira-headroom.md`).

## Spec SoT

<span class="status status-verified">VERIFIED</span> Crawler redesign SoT: `docs/crawler-redesign-spec.md` wins over `specs/001-crawler-redesign/spec.md` (Ralph compatibility only; **specs/001 missing** content parity).
