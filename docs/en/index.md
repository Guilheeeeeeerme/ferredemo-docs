# Ecosystem atlas

<div class="atlas-hero">
  <p class="eyebrow">FERRE ECOSYSTEM / LIVE MAP</p>
  <h1>See which hosts are live.</h1>
  <p class="atlas-lede">Public runtime is <code>gflab.dev</code>. PromptDesk, Decision Service, Rigbench, the Dokploy panel, and the Argus and Concurseria static guests are live. Architecture pages describe repository design.</p>
</div>

## Live hosts

| Host | Role |
| --- | --- |
| `decisions.gflab.dev` | Decision Service |
| `deploy.gflab.dev` | Dokploy panel |
| `rigbench.gflab.dev` | Rigbench |
| `promptdesk.gflab.dev` | PromptDesk public demo |
| `promptdesk-api.gflab.dev` | PromptDesk API |
| `promptdesk-support.gflab.dev` | PromptDesk support |
| `argus.gflab.dev` | Argus guest MVP, static demo |
| `concurseria.gflab.dev` | Concurseria guest MVP, static demo |

Full map: [Live map](/en/reference/live-map). Status: Argus and Quizzeira are `live` / `mvp-guest`. The public surfaces are static demos, with no login, API, live cameras, or crawler.

<div class="atlas-grid">
  <a class="atlas-card" href="/en/promptdesk/architecture"><img src="/icons/promptdesk.svg" alt="" /><span>01 / SUPPORT AI</span><strong>PromptDesk</strong><p>Live public demo on gflab.dev. Private dual-Postgres platform stays in the repo.</p></a>
  <a class="atlas-card" href="/en/quizzeira/architecture"><img src="/icons/quizzeira.svg" alt="" /><span>02 / STUDY SYSTEM</span><strong>Quizzeira</strong><p>Live static guest at concurseria.gflab.dev. Three-plane architecture remains in the repository.</p></a>
  <a class="atlas-card" href="/en/argus/architecture"><img src="/icons/argus.svg" alt="" /><span>03 / VISION TRIAGE</span><strong>Argus</strong><p>Live static guest at argus.gflab.dev. Vision-pipeline architecture remains in the repository.</p></a>
</div>

## The operating map

<img class="atlas-diagram" src="/atlas/system-map.svg" alt="Diagram of live gflab.dev hosts including Argus and Concurseria guests." />

<div class="concept-strip"><div><b>Live edge</b><span>Caddy serves the gflab.dev hosts. Dokploy is the panel only.</span></div><div><b>LLM routing</b><span>Gemini and JEV are direct public APIs. Headroom is removed.</span></div><div><b>Audit status</b><span>Claims are evidence labels, not marketing claims.</span></div></div>

## Read a system as a story

<div class="flow-explainer"><img src="/atlas/promptdesk-flow.svg" alt="PromptDesk support request flow." /><div><h3>PromptDesk</h3><p>The live public demo answers support drafts. Architecture pages still describe the private platform in the repository.</p><a href="/en/promptdesk/architecture">Explore the architecture →</a></div></div>
<div class="flow-explainer"><img src="/atlas/quizzeira-flow.svg" alt="Quizzeira content and study flow." /><div><h3>Quizzeira</h3><p>Repository design: three planes, eval gate, study pills. Public runtime: live / mvp-guest static demo.</p><a href="/en/quizzeira/architecture">Explore the architecture →</a></div></div>
<div class="flow-explainer"><img src="/atlas/argus-flow.svg" alt="Argus vision triage flow." /><div><h3>Argus</h3><p>Repository design: frames, prompt-eval, human triage. Public runtime: live / mvp-guest static demo. No live camera host.</p><a href="/en/argus/architecture">Explore the architecture →</a></div></div>

## How to read evidence

<span class="status status-verified">VERIFIED</span> implemented and proven. <span class="status status-partial">PARTIAL</span> incomplete on the active path. <span class="status status-unused">UNUSED</span> exists, but is not active. <span class="status status-notfound">NOT FOUND</span> no evidence. Start with the [live map](/en/reference/live-map), [status legend](/en/reference/status-legend), [guardrails](/en/standards/guardrails), or [comparison matrix](/en/reference/comparison-matrix).
