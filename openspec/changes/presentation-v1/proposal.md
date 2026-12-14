---
type: OpenSpec Proposal
title: LastMile interview presentation v1
description: Build an evidence-backed interactive deck of the LastMile project for the iFood GenAI 2027 AI Engineer interview.
resource: /openspec/changes/presentation-v1/proposal.md
---

# Proposal

Convention mirrored from `lastmile-br@264e77f openspec/changes/integrate-courier-runtime/` (frontmatter `type/title/description/resource`; `proposal.md`, `design.md`, `tasks.md`, `specs/<capability>/spec.md` with `ADDED Requirements` and `WHEN/THEN` scenarios). Simplified: one capability (`presentation`), no `specs/index.md`.

Status: PROPOSED. Human decisions D-01..D-08 APPROVED 2026-12-14 (see "Decisions (human, approved)"). G03 passed with fixes (`docs/review/G03-review-2.md`; M1-M7 resolved, N1 closed by D-10, N2 closed by EV-EVAL rows). Implementation in progress (theme + S09 pilot).

## Why

The interview needs one technical narrative of LastMile that separates five things the audience could easily confuse:

1. **Existing application** (`lastmile-br@264e77f`): modular monolith, 4 OpenAPI contracts, local Qwen3-0.6B fact selection (EV-D01-001, EV-D01-008, EV-D02-001).
2. **Updated research** (`lastmile-research@ac99292`, re-baselined from 85c5840 by D16): market evidence, PRD, D30 metric definition (EV-D05-001, EV-D07-001), and a provisional DeepEval run of the research extraction pipeline (EV-D16-003, EV-D16-004).
3. **Newly generated datasets**: Kaggle-derived synthetic pipeline in lastmile-br (EV-D04-005) and synthetic v1.0.0 dataset in lastmile-research (EV-D06-002).
4. **Independently evaluated capabilities**: none for the app yet. Validator/unit runs and test collection are VERIFIED (EV-D03-004, EV-D06-002, EV-D06-003). App model quality is unavailable (EV-D02-044, EV-D03-015). The research provisional run measures a different task with a different model (`llama3.2:3b`) and is RESEARCH/PROVISIONAL, never app quality (EV-D16-006, EV-D16-010).
5. **Proposed V2** (`mariaxmxavier/lastmile-br-v2@2adc1bb`): README and LICENSE only (EV-D08-002, EV-D08-005).

Without an explicit evidence model, a deck would overclaim (e.g. "RAG", "GPS trajectories", research DeepEval numbers as app quality). See EV-D02-018, EV-D04-017, EV-D16-012.

## What Changes

- Add an Open Slide deck under `my-deck/slides/lastmile/` (pt-BR, English technical terms), 1920x1080, exactly 14 scenes S01-S14. The evidence appendix is not a scene. V2 is a one-liner inside S13.
- Add an evidence registry (`docs/evidence/registry.yaml`) keyed by EV IDs; every on-slide claim references one entry (ADR 0002).
- Add a live-demo scene (S14 only): iframe, then new tab, then labelled static screenshot (ADR 0003). The demo runs keyword-only (ADR 0006).
- Add an isolated eval harness at `evaluation/` in this repo, outside the deck and outside lastmile-br, with a new app fact-selection golden set GS-APP and baselines B01-B03 (ADR 0004).
- Show the research provisional results in S11 as a separate, labelled track (ADR 0004).
- Add presentation fitness functions (offline, evidence IDs, claim classes) as scripts (FF-05, FF-06 from D12).
- Reimplement explainer concepts only; no code, template or asset copied from anything2explainer (ADR 0005).
- Add `GLOSSARY.md`, ADRs 0001-0006, `docs/literature-map.md`.

## Capabilities

### New Capabilities

- `presentation` covers deck structure, evidence labelling, motion, demo fallback, eval reporting, and verification gates.

### Modified Capabilities

None. lastmile-br and lastmile-research are read-only inputs.

## Out of scope

- Changes to lastmile-br or lastmile-research.
- Claims of app model quality, latency, retention lift, or V2 architecture without a stored run or source.
- Publishing the deck publicly (licence questions open, ADR 0005).

## Decisions (human, approved)

All APPROVED by the candidate on 2026-12-14. Recorded here; not reopened.

| ID | Decision | Where |
|---|---|---|
| D-01 | `@remotion/player` and `motion` are allowed in my-deck as a dependency exception, because the spec mandates them. Licence terms still to be read before install (THIRD_PARTY_LICENSES). | ADR 0001, AC16 |
| D-02 | The research 20-case golden set (DS-01) stays with the research extraction pipeline. The app gets a new fact-selection golden set, GS-APP. | ADR 0004 |
| D-03 | S14 uses an iframe. Fallback: new browser tab, then a labelled static screenshot. | ADR 0003 |
| D-04 | anything2explainer: concept-only reuse (PolyForm NC 1.0.0). Its folders exist locally and are git-ignored; nothing is redistributed. | ADR 0005 |
| D-05 | V2 is shown as one labelled PROPOSED line inside S13 (the repo has only README and LICENSE). | AC11 |
| D-06 | The live demo runs keyword-only (`LASTMILE_ASSISTANT_QWEN=0`). Qwen appears only through harness results, not in the demo. | ADR 0006 |
| D-07 | Run the isolated harness baselines B01/B02/B03 on GS-APP before the interview. | ADR 0004 |
| D-08 | The presentation repo is committed (015a056), so deck EV records have a commit anchor. | design Context |
| D-09 (research results) | The research provisional DeepEval results are SHOWN in S11, labelled PROVISIONAL, research pipeline, `llama3.2:3b`, a different task from the app. The contaminated held-out split is presented as a failure-analysis case. | ADR 0004, AC31 |
| D-10 | GS-APP reviewed by user 2026-12-14 (all 53 cases, `evaluation/golden/review.md`); app harness numbers cited as MEASURED. | ADR 0004, AC23, AC24 |

Open, not decided: the review-status conflict between `cases.jsonl` (approved x20) and the provisional results header (0 approved, 20 pending) (EV-D16-011). Until the user confirms, do not call the research gold labels human-approved in S11.
