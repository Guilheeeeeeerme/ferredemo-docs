# Comparison matrix

**Live status:** the `gflab.dev` hosts on the [live map](/en/reference/live-map) are public, including static guests `argus.gflab.dev` and `concurseria.gflab.dev`. Argus and Quizzeira are `live` / `mvp-guest`. Columns below describe repository architecture.

| Dimension | PromptDesk | Quizzeira | Argus |
| --- | --- | --- | --- |
| Domain | Support chat + guidelines | Exam → study bank | Vision triage |
| Primary stores | Dual Postgres + Redis | Discovery/Content PG + Study Postgres quizzeira_study + Redis + MinIO | Postgres+pgvector + Redis + MinIO |
| Async model | **BullMQ** | **runLoop** intervals | Pipeline services + Celery (rank unused) |
| Repository LLM process | chat-worker | content-worker / quality / corrector | **prompt-eval** |
| Headroom | removed / direct Gemini+JEV | removed / direct Gemini+JEV | removed / direct Gemini+JEV |
| Provider order | Gemini→OpenAI | Gemini→OpenAI (worker-kit) | Gemini→OpenAI |
| Rank refresh | 12h | where used | API path unused |
| Budgets | 20/min 500/day canonical | align | align |
| Streaming tokens | No | No | No |
| Agents | No | No | No |
| RAG | No | Embeddings 768d; search unused in gen | Partial; no query_embedding |
| Product i18n | — | — | en + pt-BR |
| Guardrails SoT | `docs/guardrails.md` | maps to same contracts | maps to same contracts |
