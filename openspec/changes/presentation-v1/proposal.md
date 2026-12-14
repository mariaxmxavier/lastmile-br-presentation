---
type: OpenSpec Proposal
title: LastMile interview presentation v1
description: Build an evidence-backed interactive deck of the LastMile project for the iFood GenAI 2027 AI Engineer interview.
resource: /openspec/changes/presentation-v1/proposal.md
---

# Proposal

Convention mirrored from `lastmile-br@264e77f openspec/changes/integrate-courier-runtime/` (frontmatter `type/title/description/resource`; `proposal.md`, `design.md`, `tasks.md`, `specs/<capability>/spec.md` with `ADDED Requirements` and `WHEN/THEN` scenarios). Simplified: one capability (`presentation`), no `specs/index.md`.

Status: PROPOSED. Phase stops before any slide implementation; human storyboard gate (G03) is pending.

## Why

The interview needs one technical narrative of LastMile that separates five things the audience could easily confuse:

1. **Existing application** (`lastmile-br@264e77f`): modular monolith, 4 OpenAPI contracts, local Qwen3-0.6B fact selection (EV-D01-001, EV-D01-008, EV-D02-001).
2. **Updated research** (`lastmile-research@85c5840`): market evidence, PRD, D30 metric definition (EV-D05-001, EV-D07-001).
3. **Newly generated datasets**: Kaggle-derived synthetic pipeline in lastmile-br (EV-D04-005) and synthetic v1.0.0 dataset in lastmile-research (EV-D06-002).
4. **Independently evaluated capabilities**: almost none. Only validator/unit runs and test collection are VERIFIED (EV-D03-004, EV-D06-002, EV-D06-003). No model quality metric exists (EV-D02-044, EV-D03-015).
5. **Proposed V2** (`mariaxmxavier/lastmile-br-v2@2adc1bb`): one-line README only (EV-D08-002, EV-D08-005).

Without an explicit evidence model, a deck would overclaim (e.g. "RAG", "GPS trajectories", DeepEval scores). See EV-D02-018, EV-D04-017, EV-D06-013.

## What Changes

- Add an Open Slide deck under `my-deck/slides/lastmile/` (pt-BR, English technical terms), 1920x1080.
- Add an evidence registry (`docs/evidence/registry.yaml`) keyed by EV IDs; every on-slide claim references one entry (ADR 0002).
- Add a live-demo scene with offline fallback (captures + fixture mode), real app only in Scene 14 (ADR 0003).
- Add an isolated eval harness outside the deck and outside lastmile-br, producing only labelled results (ADR 0004).
- Add presentation fitness functions (offline, evidence IDs, claim classes) as scripts (FF-05, FF-06 from D12).
- Reimplement explainer concepts only; no code copied from anything2explainer (ADR 0005).
- Add `GLOSSARY.md`, ADRs 0001-0005, `docs/literature-map.md`.

## Capabilities

### New Capabilities

- `presentation` covers deck structure, evidence labelling, motion, demo fallback, eval reporting, and verification gates.

### Modified Capabilities

None. lastmile-br and lastmile-research are read-only inputs.

## Out of scope

- Changes to lastmile-br or lastmile-research.
- Claims of model quality, latency, retention lift, or V2 architecture (no evidence exists).
- Publishing the deck publicly (licence questions open, ADR 0005).

## Open decisions (human)

- D-01 Dependency exception for `@remotion/player` / `motion` in my-deck (EV-D10-004 vs EV-D10-026). ADR 0001.
- D-02 Golden set size 20 (approved) vs 60 (prompt doc) (EV-D13-022, EV-D13-023).
- D-03 iframe vs browser tab for live demo (EV-D15-038). ADR 0003.
- D-04 anything2explainer: concept-only reuse vs author authorization (EV-D10-015). ADR 0005.
- D-05 Show V2 as labelled one-liner or omit (EV-D08-005).
- D-06 Which Qwen mode the demo shows (default-on vs opt-in, EV-D02-003).
- D-07 Run the eval harness before the interview or show method only (ADR 0004).
- D-08 Commit the presentation repo so EV IDs have a commit anchor (EV-D12-208).
