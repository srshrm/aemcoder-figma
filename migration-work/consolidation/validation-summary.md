## Validation Summary

**Consolidation:** AstraZeneca Hong Kong Patient Portal
**Market:** Hong Kong (zh-HK)
**Generated:** 2026-05-13
**Phase:** Planning complete — execution pending

## Status

| Area | Status | Notes |
| --- | --- | --- |
| Planning artifacts | PASS | All required JSON artifacts exist and validate against schemas |
| Source-content validation | NOT-RUN | Awaits batch migration execution |
| Target-design validation | NOT-RUN | Awaits batch migration execution + block collection decision |
| High-impact gaps surfaced | PASS | Documented in `source-target-map.json.highImpactGaps` |
| Representative batches identified | PASS | 10 batches in `migration-batches.json`; `representativeUrls` set per batch |
| Validation criteria documented | PASS | This file |

The skill's "ready for execution" completion criteria are met. The "complete" criteria require migration runs that have not yet occurred.

## Source-Content Validation Criteria

Per migrated page, verify against the source URL recorded in `source-target-map.json`:

1. **Completeness** — every visible content section in the source DOM (excluding chrome/nav/footer that the EDS portal supplies) is present in the EDS page. Headings, body paragraphs, lists, callouts, tables, and embedded media must transfer.
2. **Accuracy** — copy is character-for-character identical for zh-HK text. Drug names, PAP eligibility criteria, dosage references, and disclaimer text are particularly sensitive and must match.
3. **Links** — every internal link is rewritten to its `destination` in `source-target-map.json`. External links (NGO partners, pharmacy locators, regulatory disclosures) preserve the original href. Confirm zero references to the old domains (`*.azhealthclub.com.hk`, `*.azhealthclub-info.com.hk`) remain in the migrated body.
4. **Metadata** — page title and meta description match the source `<title>` and `<meta name=description>` unless explicitly remapped in `source-target-map.json`.
5. **Media** — every `<img>`, `<video>`, and downloadable asset (PDF eligibility forms in particular) is preserved and reachable from the EDS asset path. PAP application PDFs are mandatory artifacts and must not 404.
6. **Page role** — the EDS page's role matches the `role` field in `target-sitemap.json`. PAP detail pages must surface eligibility, application process, and contact CTA.

Run per representative URL in each batch. Record findings in this file as the migration progresses.

## Target-Design Validation Criteria

Run with `excat-page-critique` once a Figma block collection is in place (currently deferred per `block-match.json`).

1. **Block-collection conformance** — every block on the migrated page exists in the matched Figma collection. New blocks discovered mid-migration must be added to `block-match.json` as `unmatched` and resolved before the batch continues.
2. **Visual fidelity** — typography scale, spacing, color tokens, and block layout match the target design system. For zh-HK, verify the type ramp renders Traditional Chinese characters at the intended weights.
3. **Responsive behaviour** — mobile (<768px), tablet (768-1024px), and desktop (>1024px) breakpoints render without overflow or broken layouts.
4. **Accessibility** — heading hierarchy is sequential, link text is descriptive, color contrast meets WCAG 2.1 AA, and PAP forms (where embedded) have labelled fields.
5. **Performance** — Lighthouse score ≥ 90 for representative pages in each batch.

## Prerequisites Before Execution

These must be resolved before validation can produce useful results:

| Prerequisite | Owner | Status |
| --- | --- | --- |
| Figma file URL for block extraction | User | Deferred — `block-match.json.status = "deferred"` |
| Discovery of Forxiga / Symbicort / Crestor URLs (bot-protected) | Browser crawl | Resolved 2026-05-13 — 20 pages mapped, `brand-sites` batch is `ready` |
| Imfinzi placeholder content decision | User | Resolved — placeholder-only page at `/treatments/imfinzi/` |
| Oncology hub authoring (no source for `/oncology/`) | Content team | Pending — flagged in `highImpactGaps` |
| PAP duplicate slug ambiguity (Tagrisso, Iressa, Lynparza, Imfinzi) | Content team | Pending — needs review during pap-detail batch |
| Nexium slug inference | User | Resolved — confirmed as Nexium brand |
| Brilinta source site | User | Resolved — skip brand, migrate legal page only |

## High-Impact Gaps

Carried forward from `source-target-map.json.highImpactGaps` for visibility:

1. **Oncology hub** — `/oncology/` has no source page; requires net-new content authoring.
2. **Brand sites discovered (2026-05-13)** — Forxiga 10 pages + SC mirror, Symbicort single-page, Crestor 10 pages (news-update placeholder excluded). Crestor disease-content pages (good-or-bad, ideal-level, how-to-test, understanding, healthy-life) currently route under `/treatments/crestor/*` but overlap with `/cardiovascular/high-cholesterol/` — flag for content-team cross-link/merge decision after first migration run.
3. **PAP duplicate slug ambiguity** — drug names appear in multiple cancer-type sitemaps (bcpcp, pcpap, ocpap, livercancerpap, btcpap); slug allocation requires content-team review.
4. **SAPAP relocation** — Severe Asthma PAP currently grouped with oncology PAPs at the source; migrated to `/respiratory/severe-asthma-program/`.
5. **Cardiovascular typo** — source `/cardiovascualr/` normalised to `/cardiovascular/`; 301 redirect required at portal cutover.

## Recommended Execution Sequence

1. **Representative first run** — execute the `pap-detail` batch with its 3 `representativeUrls` only. This is the highest-volume content type (28 URLs) and the most likely to surface unknown blocks.
2. **Block discovery checkpoint** — after the representative run, inspect `tools/importer/page-templates.json`. Any block not in `block-match.json` is a new discovery; surface to user and resolve before scaling the batch.
3. **Scale `pap-detail`** — run the remaining 25 URLs once block decisions are made.
4. **Disease conditions → disease hubs → patient services** — execute in dependency order per `migration-batches.json.prerequisites`.
5. **Brand-sites discovery** — invoke `excat-site-migration` URL list mode with Playwright browser mode against `https://www.forxiga.com.hk/`, `https://www.symbicort.com.hk/`, `https://www.crestor.com.hk/`. Update `source-inventory.json` with discovered URLs, then re-run Step 3 mapping for these URLs, then add to the relevant batches.
6. **Manual batch** — work through `merge-redirect-exclude-needs-review` items individually (23 URLs across merge, split, backlink, redirect-only, archive actions).
7. **Home last** — `/` aggregates content from other pages; run after all dependencies are migrated.

## Next Actions

1. User decides whether to begin batch execution now or supply a Figma file first.
2. If executing now: invoke `excat-site-migration` for the `pap-detail` representative URLs.
3. If supplying Figma first: invoke `excat-figma-migration` to build the block collection, then resume Step 4 (Block Collection Readiness), then proceed to execution.
4. Re-open this file after each batch completes; append a per-batch result row to the Status table with PASS/FAIL counts.
