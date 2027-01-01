# Live map

Canonical public domain: `gflab.dev`.
Authoritative DNS: Hostinger.
Edge: Caddy on the Hostinger VPS.
Panel: `https://deploy.gflab.dev`.

This page is the public operating map. Architecture pages describe repository design. A repository pipeline is not a live public host.

## Live hosts

| Host | Role |
| --- | --- |
| `decisions.gflab.dev` | Decision Service |
| `deploy.gflab.dev` | Dokploy panel |
| `rigbench.gflab.dev` | Rigbench |
| `promptdesk.gflab.dev` | PromptDesk public demo |
| `promptdesk-api.gflab.dev` | PromptDesk API (`/health`) |
| `promptdesk-support.gflab.dev` | PromptDesk support |
| `argus.gflab.dev` | Argus guest MVP, static demo |
| `concurseria.gflab.dev` | Concurseria guest MVP, static demo |

The live PromptDesk demo uses Redis and Gemini Flash-Lite. The private dual-Postgres platform stays in the PromptDesk repository and is out of this live map.

Argus and Quizzeira/Concurseria are `live` / `mvp-guest`. Each public surface is a static guest: no login, API, database, live cameras, or crawler. Publication is Hostinger DNS and Caddy, not Cloudflare Pages.

Apex `gflab.dev` stays parked. This site does not publish mail or DNS runbooks.

`https://argus-app.pages.dev` is a leftover page titled `Argus — operations console`. It is not the Argus vision guest.

## Shared planes that are no longer live

- Headroom / `llm-proxy` is removed. Gemini and JEV are called as direct public APIs.
- Grafana / Loki / Alloy are not the current shared observability plane.
- Jenkins is not the deploy path.

## This documentation site

Live URL: `https://guilheeeeeeerme.github.io/ferredemo-docs/`.
No `gflab.dev` hostname is assigned to these docs.
