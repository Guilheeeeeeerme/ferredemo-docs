# Arquitetura Quizzeira

**Status vivo:** `live` / `mvp-guest` em `https://concurseria.gflab.dev`. A superfície pública é um fixture estático só leitura. Crawler e APIs de estudo não estão no ar como site público. Ver [mapa vivo](/pt/reference/live-map).

<div class="flow-explainer"><img src="/atlas/quizzeira-flow.svg" alt="Fluxo de conteúdo e estudo do Quizzeira." /><div><h3>Como funciona</h3><p>Discovery, conteúdo e estudo são planos independentes unidos por um gate explícito de avaliação.</p></div></div>

<span class="status status-verified">VERIFIED</span> Três planos (Discovery / Content / Study). Workers com **runLoop**, não BullMQ. Headroom **OFF**.

Detalhe: [English](/en/quizzeira/architecture).
