# Atlas do ecossistema

<div class="atlas-hero"><p class="eyebrow">ECOSSISTEMA FERRE / MAPA VIVO</p><h1>Veja quais hosts estão no ar.</h1><p class="atlas-lede">O runtime público é <code>gflab.dev</code>. PromptDesk, Decision Service, Rigbench, o painel Dokploy e os guests estáticos Argus e Concurseria estão vivos. As páginas de arquitetura descrevem o desenho do repositório.</p></div>

## Hosts vivos

| Host | Papel |
| --- | --- |
| `decisions.gflab.dev` | Decision Service |
| `deploy.gflab.dev` | Painel Dokploy |
| `rigbench.gflab.dev` | Rigbench |
| `promptdesk.gflab.dev` | Demo pública PromptDesk |
| `promptdesk-api.gflab.dev` | API PromptDesk |
| `promptdesk-support.gflab.dev` | Support PromptDesk |
| `argus.gflab.dev` | Guest MVP Argus, demo estática |
| `concurseria.gflab.dev` | Guest MVP Concurseria, demo estática |

Mapa completo: [Mapa vivo](/pt/reference/live-map). Status: Argus e Quizzeira estão `live` / `mvp-guest`. As superfícies públicas são demos estáticas, sem login, API, câmera ao vivo ou crawler.

<div class="atlas-grid">
  <a class="atlas-card" href="/pt/promptdesk/architecture"><img src="/icons/promptdesk.svg" alt="" /><span>01 / IA DE SUPORTE</span><strong>PromptDesk</strong><p>Demo pública viva em gflab.dev. A plataforma privada dual-Postgres permanece no repositório.</p></a>
  <a class="atlas-card" href="/pt/quizzeira/architecture"><img src="/icons/quizzeira.svg" alt="" /><span>02 / SISTEMA DE ESTUDO</span><strong>Quizzeira</strong><p>Guest estático vivo em concurseria.gflab.dev. A arquitetura dos três planos permanece no repositório.</p></a>
  <a class="atlas-card" href="/pt/argus/architecture"><img src="/icons/argus.svg" alt="" /><span>03 / TRIAGEM VISUAL</span><strong>Argus</strong><p>Guest estático vivo em argus.gflab.dev. A arquitetura do pipeline de visão permanece no repositório.</p></a>
</div>

## Mapa operacional

<img class="atlas-diagram" src="/atlas/system-map.svg" alt="Diagrama dos hosts vivos em gflab.dev, inclusive os guests Argus e Concurseria." />

<div class="concept-strip"><div><b>Borda viva</b><span>Caddy serve os hosts gflab.dev. Dokploy é só o painel.</span></div><div><b>Roteamento LLM</b><span>Gemini e JEV são APIs públicas diretas. Headroom foi removido.</span></div><div><b>Status auditado</b><span>As etiquetas mostram evidência, não promessa de marketing.</span></div></div>

## Leia cada sistema como uma história

<div class="flow-explainer"><img src="/atlas/promptdesk-flow.svg" alt="Fluxo de suporte do PromptDesk." /><div><h3>PromptDesk</h3><p>A demo pública viva gera rascunhos de suporte. As páginas de arquitetura ainda descrevem a plataforma privada do repositório.</p><a href="/pt/promptdesk/architecture">Explorar a arquitetura →</a></div></div>
<div class="flow-explainer"><img src="/atlas/quizzeira-flow.svg" alt="Fluxo de conteúdo e estudo do Quizzeira." /><div><h3>Quizzeira</h3><p>Desenho do repositório: três planos, gate de avaliação, pílulas. Runtime público: live / mvp-guest, demo estática.</p><a href="/pt/quizzeira/architecture">Explorar a arquitetura →</a></div></div>
<div class="flow-explainer"><img src="/atlas/argus-flow.svg" alt="Fluxo de triagem visual do Argus." /><div><h3>Argus</h3><p>Desenho do repositório: frames, prompt-eval, triagem humana. Runtime público: live / mvp-guest, demo estática. Sem host de câmera ao vivo.</p><a href="/pt/argus/architecture">Explorar a arquitetura →</a></div></div>

## Como ler a evidência

<span class="status status-verified">VERIFIED</span> implementado e comprovado. <span class="status status-partial">PARTIAL</span> incompleto no caminho ativo. <span class="status status-unused">UNUSED</span> existe, mas não está ativo. <span class="status status-notfound">NOT FOUND</span> não há evidência. Comece pelo [mapa vivo](/pt/reference/live-map), [legenda](/pt/reference/status-legend), [guardrails](/pt/standards/guardrails) ou [matriz comparativa](/pt/reference/comparison-matrix).
