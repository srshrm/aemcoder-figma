# Consolidation Plan

**Name:** AstraZeneca Hong Kong Patient Portal Consolidation
**Market:** Hong Kong (zh-HK)
**Source sites:** 6
**Generated:** 2026-05-13

## Steps
- [x] 0. Initialize
- [x] 1. Source Discovery
- [x] 2. Target Sitemap
- [x] 3. Source-to-Target Mapping
- [x] 4. Block Collection Readiness (deferred per user - see `block-match.json`)
- [x] 5. Migration Batching
- [x] 6. Validation (criteria documented; execution awaits migration run)

## Artifacts
- `brief.json` — confirmed (target IA hybrid, Figma design source, full discovery, Imfinzi placeholder only)
- `source-inventory.json` — 133 pages catalogued (113 umbrella/info + 20 brand pages after 2026-05-13 browser discovery)
- `locale-pairs.json` — 1 pair (Forxiga `/tc/` ↔ `/sc/` Simplified Chinese mirror; SC out of scope)
- `target-sitemap.json` — hybrid IA, 53+ target pages across 8 sections
- `source-target-map.json` — 99 migrate actions + redirects/excludes/needs-review; highImpactGaps documented
- `block-match.json` — deferred per user
- `migration-batches.json` — 10 batches grouped by target template
- `validation-summary.md` — readiness criteria + per-page validation rubric
- `consolidation-plan.md` — this file

## Resolved at Step 0
1. Imfinzi: placeholder-only at `/treatments/imfinzi`, redirect from old domain.
2. Discount info site renamed: use `azhealthclub-info.com.hk` as canonical.
3. Brand sites blocked: discovery deferred to `excat-site-migration` browser-based import.
4. Target IA hybrid; design system: Figma (file to be provided before Step 4).

## Source Discovery findings (Step 1)
- **113 URLs total** across all sources.
- **~50 unique in-scope pages on azhealthclub.com.hk** — umbrella + disease hubs + PAP programs.
- **10 unique in-scope pages on azhealthclub-info.com.hk** — patient services (pharmacy, NGO, how-to-participate, discount offers).
- **~30 duplicate PAP pages on azhealthclub-info.com.hk** — marked `out-of-scope`; canonical lives on the umbrella site.
- **4 brand sites: discovered via browser crawl on 2026-05-13** — Forxiga (10 zh-HK pages + 1 zh-CN mirror), Symbicort (single-page site), Crestor (10 pages, 1 placeholder excluded), Imfinzi (parked — placeholder-only target).
- **1 locale pair** — Forxiga ships `/sc/` Simplified Chinese mirror; portal is zh-HK only, SC redirects at cutover.
- **Surprise finding: `/index/tcbrilinta/`** suggests **Brilinta** brand exists in the AZ HK portfolio but no Brilinta source site was provided. Will surface to user during mapping.
- **Source typo `/cardiovascualr/`** (missing 'l') — target path will be normalised to `/cardiovascular/`.
- **Legacy `/node/19/, /node/953/, /node/1042/` Drupal-style URLs** — flagged `needs-review`; treat as redirect sources, not content sources.
