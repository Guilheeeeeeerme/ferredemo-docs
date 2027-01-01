# Model ladder & budgets

**Live status:** see [live map](/en/reference/live-map). Rank tables below are repository defaults, not proof that Argus or Quizzeira are publicly running.

<span class="status status-verified">VERIFIED</span> Shared cheapest-model rank pattern (PromptDesk reference; Argus has rank code that is unused on the live path — see Argus gaps).

## Rank contract

| Knob | Default | Meaning |
| --- | --- | --- |
| `MODEL_RANK_TOP_N` | `3` | Only N cheapest models used |
| `MODEL_RANK_REFRESH_MS` | `43200000` (12h) | Redis rank refresh |
| Seeds + live list | provider-specific | Cached under `models:rank:{provider}` |

```mermaid
sequenceDiagram
  participant W as Worker / rank service
  participant R as Redis
  participant P as Provider models.list
  W->>R: read models:rank
  alt empty or stale
    W->>P: list + price enrich
    W->>R: write rank + updatedAt
  end
  W->>W: attempt N → rank index N-1
```

## Budgets

Canonical names for other projects:

| Variable | Typical strict default | Scope |
| --- | --- | --- |
| `LLM_RATE_LIMIT_PER_MINUTE` | **20** | Per-entity requests/minute |
| `LLM_DAILY_BUDGET` | **500** | Per-entity daily requests |
| HTTP send caps | product-specific | e.g. PromptDesk chat rate window |

Fail closed before provider calls when caps are exceeded.

## LLM routing

Gemini and JEV are direct public APIs. Headroom / `llm-proxy` is removed and is not a live shared plane. See [live map](/en/reference/live-map).

| Product | Live public runtime | Repository note |
| --- | --- | --- |
| PromptDesk | public demo, Gemini Flash-Lite | private platform remains in the repo |
| Argus | static guest `argus.gflab.dev` (`mvp-guest`) | prompt-eval design stays in the repo |
| Quizzeira | static guest `concurseria.gflab.dev` (`mvp-guest`) | workers historically kept Headroom off |
