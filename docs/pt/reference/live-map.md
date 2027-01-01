# Mapa vivo

Domínio público canônico: `gflab.dev`.
DNS autoritativo: Hostinger.
Borda: Caddy na VPS Hostinger.
Painel: `https://deploy.gflab.dev`.

Esta página é o mapa operacional público. As páginas de arquitetura descrevem o desenho do repositório. Pipeline no código não é host público no ar.

## Hosts vivos

| Host | Papel |
| --- | --- |
| `decisions.gflab.dev` | Decision Service |
| `deploy.gflab.dev` | Painel Dokploy |
| `rigbench.gflab.dev` | Rigbench |
| `promptdesk.gflab.dev` | Demo pública PromptDesk |
| `promptdesk-api.gflab.dev` | API PromptDesk (`/health`) |
| `promptdesk-support.gflab.dev` | Support PromptDesk |
| `argus.gflab.dev` | Guest MVP Argus, demo estática |
| `concurseria.gflab.dev` | Guest MVP Concurseria, demo estática |

A demo viva do PromptDesk usa Redis e Gemini Flash-Lite. A plataforma privada dual-Postgres permanece no repositório PromptDesk e fica fora deste mapa vivo.

Argus e Quizzeira/Concurseria estão `live` / `mvp-guest`. Cada superfície pública é um guest estático: sem login, API, banco, câmera ao vivo ou crawler. A publicação é DNS Hostinger e Caddy, não Cloudflare Pages.

O apex `gflab.dev` continua estacionado. Este site não publica runbook de mail ou DNS.

`https://argus-app.pages.dev` é leftover com título `Argus — operations console`. Não é o guest Argus de visão.

## Planos compartilhados que já não estão vivos

- Headroom / `llm-proxy` foi removido. Gemini e JEV são APIs públicas diretas.
- Grafana / Loki / Alloy não são o plano atual de observabilidade compartilhada.
- Jenkins não é o caminho de deploy.

## Este site de documentação

URL viva: `https://guilheeeeeeerme.github.io/ferredemo-docs/`.
Nenhum hostname `gflab.dev` foi atribuído a estas docs.
