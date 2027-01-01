# Arquitetura Argus

**Status vivo:** `live` / `mvp-guest` em `https://argus.gflab.dev`. A superfície pública é uma demo estática, sem login, API ou câmera ao vivo. Esta página descreve a arquitetura do repositório. Não é serviço de câmera ao vivo. Ver [mapa vivo](/pt/reference/live-map).

<div class="flow-explainer"><img src="/atlas/argus-flow.svg" alt="Fluxo de triagem visual do Argus." /><div><h3>Como funciona</h3><p>Frames viram evidência para avaliação multimodal do repositório antes da decisão humana de triagem.</p></div></div>

<span class="status status-verified">VERIFIED</span> `stream-gateway` → `stream-prep` → `prompt-eval` → API WS → triage. LLM ao vivo só em **prompt-eval**. i18n de produto: en + pt-BR.

Detalhe: [English](/en/argus/architecture).
