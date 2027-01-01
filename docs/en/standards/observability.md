# Observability

**Live status:** Grafana / Loki / Alloy are not the current shared plane. See [live map](/en/reference/live-map).

## Product notes

| Product | Logging policy |
| --- | --- |
| PromptDesk | No message/guideline body logs; ids/statuses/models only |
| Quizzeira | Align with Promptdesk-compatible guardrails. Public runtime is static `mvp-guest` at `concurseria.gflab.dev`. |
| Argus | Log ids/statuses — not raw frame/prompt payloads. Public runtime is static `mvp-guest` at `argus.gflab.dev`. |

## What is not claimed

<span class="status status-notfound">NOT FOUND</span> as a shared product mesh: distributed tracing product API, unified Prometheus app metrics contract, or cross-app APM.
