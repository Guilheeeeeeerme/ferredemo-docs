import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'

const root = new URL('../', import.meta.url)

async function read(rel) {
  return readFile(new URL(rel, root), 'utf8')
}

const LIVE_HOSTS = [
  'decisions.gflab.dev',
  'deploy.gflab.dev',
  'rigbench.gflab.dev',
  'promptdesk.gflab.dev',
  'promptdesk-api.gflab.dev',
  'promptdesk-support.gflab.dev',
  'argus.gflab.dev',
  'concurseria.gflab.dev',
]

const CANONICAL = [
  'README.md',
  'prompts/update-gh-pages.md',
  'docs/en/index.md',
  'docs/pt/index.md',
  'docs/en/reference/live-map.md',
  'docs/pt/reference/live-map.md',
  'docs/en/promptdesk/architecture.md',
  'docs/pt/promptdesk/architecture.md',
  'docs/en/argus/architecture.md',
  'docs/pt/argus/architecture.md',
  'docs/en/quizzeira/architecture.md',
  'docs/pt/quizzeira/architecture.md',
  'docs/en/quizzeira/sampling-and-study.md',
  'docs/en/standards/observability.md',
  'docs/pt/standards/observability.md',
  'docs/en/standards/model-ladder-and-budgets.md',
  'docs/pt/standards/model-ladder-and-budgets.md',
  'docs/en/reference/comparison-matrix.md',
  'docs/pt/reference/comparison-matrix.md',
  'docs/en/reference/not-in-scope.md',
  'docs/public/atlas/system-map.svg',
  'docs/.vitepress/config.mts',
]

test('live-map pages list the gflab.dev hosts and guest mvp targets', async () => {
  const pages = await Promise.all([
    read('docs/en/reference/live-map.md'),
    read('docs/pt/reference/live-map.md'),
    read('docs/en/index.md'),
    read('docs/pt/index.md'),
  ])
  for (const page of pages) {
    for (const host of LIVE_HOSTS) {
      assert.match(page, new RegExp(host.replaceAll('.', '\\.')))
    }
    assert.match(page, /mvp-guest/)
    assert.match(page, /live/)
  }
})

test('canonical docs do not invent retired Argus or Quizzeira public hosts', async () => {
  const forbidden = [
    /app\.argus\./,
    /triage\.argus\./,
    /api\.argus\./,
    /quizzeira\.gflab\.dev/,
    /app\.concurseria\./,
    /api\.concurseria\./,
    /quizzeira-web\.pages\.dev/,
    /argus-triage\.pages\.dev/,
  ]
  for (const rel of CANONICAL) {
    const text = await read(rel)
    for (const pattern of forbidden) {
      assert.doesNotMatch(text, pattern, `${rel} invents host ${pattern}`)
    }
  }
})

test('canonical docs do not treat retired shared planes as live', async () => {
  const files = [
    'docs/en/index.md',
    'docs/pt/index.md',
    'docs/en/reference/live-map.md',
    'docs/pt/reference/live-map.md',
    'docs/en/standards/observability.md',
    'docs/pt/standards/observability.md',
    'docs/en/standards/model-ladder-and-budgets.md',
    'docs/pt/standards/model-ladder-and-budgets.md',
    'docs/en/reference/not-in-scope.md',
    'docs/public/atlas/system-map.svg',
    'docs/en/quizzeira/architecture.md',
    'docs/en/quizzeira/sampling-and-study.md',
    'docs/en/reference/comparison-matrix.md',
  ]
  for (const rel of files) {
    const text = await read(rel)
    assert.doesNotMatch(text, /Headroom proxy/)
    assert.doesNotMatch(text, /Loki · Alloy · Grafana/)
    assert.doesNotMatch(text, /\(Jenkins\)/)
    assert.doesNotMatch(text, /Study MySQL/)
    assert.doesNotMatch(text, /\(MySQL\)/)
    assert.doesNotMatch(text, /MySQL \+ Redis/)
  }
})

test('product architecture pages carry a live-status banner', async () => {
  const promptDesk = await Promise.all([
    read('docs/en/promptdesk/architecture.md'),
    read('docs/pt/promptdesk/architecture.md'),
  ])
  for (const page of promptDesk) {
    assert.match(page, /promptdesk\.gflab\.dev/)
    assert.match(page, /promptdesk-api\.gflab\.dev/)
    assert.match(page, /promptdesk-support\.gflab\.dev/)
  }
  const guests = [
    ['docs/en/argus/architecture.md', /argus\.gflab\.dev/],
    ['docs/pt/argus/architecture.md', /argus\.gflab\.dev/],
    ['docs/en/quizzeira/architecture.md', /concurseria\.gflab\.dev/],
    ['docs/pt/quizzeira/architecture.md', /concurseria\.gflab\.dev/],
  ]
  for (const [rel, host] of guests) {
    const page = await read(rel)
    assert.match(page, /mvp-guest/)
    assert.match(page, /live/)
    assert.match(page, host)
  }
})

test('docs homepage stays on GitHub Pages and leftover Argus Pages is not the guest MVP', async () => {
  const readme = await read('README.md')
  const liveMap = await read('docs/en/reference/live-map.md')
  assert.match(readme, /https:\/\/guilheeeeeeerme\.github\.io\/ferredemo-docs\//)
  assert.match(liveMap, /argus-app\.pages\.dev/)
  assert.match(liveMap, /not the Argus vision guest|não é o guest/i)
  assert.doesNotMatch(liveMap, /docs\.gflab\.dev/)
})
