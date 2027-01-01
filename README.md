# ferredemo-docs

Public VitePress site for the Ferre live map and architecture atlas.

**Live map:** `gflab.dev` hosts `decisions`, `deploy`, `rigbench`, `promptdesk`, `promptdesk-api`, `promptdesk-support`, `argus`, `concurseria`. Argus and Quizzeira are `live` / `mvp-guest` static demos.

**Live:** https://guilheeeeeeerme.github.io/ferredemo-docs/

Product repos stay pure — this dedicated repo owns the multi-product docs site. Product-local SoTs (e.g. `docs/guardrails.md` in each app) remain in those repos.

## Local

```bash
npm ci
npm run dev
npm run build
```

Project Pages base path: `/ferredemo-docs/`.

## Language and atlas navigation

The root route chooses English (`/en/`) for every browser locale unless the
visitor has made an explicit saved language choice. The persistent **PT / EN** switch in the header records
an explicit preference and keeps the equivalent documentation page when one
exists. Both locales provide the same visual Technical Atlas: product flows,
the shared operating map, and audit-status concepts.

## Deploy

GitHub Actions workflow `.github/workflows/deploy-pages.yml` builds and deploys via `actions/deploy-pages`.

## Keeping docs current

See [`prompts/update-gh-pages.md`](prompts/update-gh-pages.md). Agents should update **this** repo from diffs across `quizzeira` / `argus` / `promptdesk` / `infra`, track SHAs, and never invent capabilities.
