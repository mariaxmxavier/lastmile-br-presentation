---
type: OpenSpec Spec Delta
title: Presentation
description: Evidence-backed interactive deck of LastMile for the interview.
resource: /openspec/changes/presentation-v1/specs/presentation/spec.md
---

# Spec Delta

## Purpose

Present LastMile so every claim is traceable to repo + commit + path and labelled with its evidence class and domain.

## ADDED Requirements

### Requirement: Traceable claims
Every factual claim on a slide SHALL reference an evidence ID in the registry, and the registry entry SHALL carry repo, commit, path and line or section.

#### Scenario: Number on slide
- **WHEN** a slide shows a number
- **THEN** it carries an `EV-*` ID resolvable in `docs/evidence/registry.yaml`
- **AND** the number equals the registry value

#### Scenario: Metric missing
- **WHEN** a metric has no source
- **THEN** the slide shows "indisponível" and never 0 or an estimate

### Requirement: Domain separation
Slides SHALL distinguish existing application, updated research, generated datasets, independently evaluated capabilities and proposed V2.

#### Scenario: Research mentioned next to app
- **WHEN** a research finding appears on an app slide
- **THEN** it carries the RESEARCH badge and is not described as implemented

### Requirement: Offline-safe demo
The deck SHALL run without network, and the live app SHALL appear only in Scene 14 with a fallback. The demo SHALL run keyword-only (`LASTMILE_ASSISTANT_QWEN=0`).

#### Scenario: App down during interview
- **WHEN** the iframe cannot load the app
- **THEN** Scene 14 opens the app in a new tab, and if that also fails, shows a labelled static screenshot, each within one keypress

### Requirement: Isolated evaluation
App model-quality numbers SHALL come only from the isolated harness under `evaluation/` with run metadata, on the app golden set GS-APP (baselines B01/B02/B03).

#### Scenario: No harness run
- **WHEN** no `evaluation/results/*` run exists
- **THEN** the eval scene shows method and "indisponível"

#### Scenario: Research provisional results
- **WHEN** S11 shows the lastmile-research provisional DeepEval numbers
- **THEN** they carry the labels PROVISIONAL, research pipeline, `llama3.2:3b`, different task than the app
- **AND** the contaminated held-out split is presented as a failure-analysis case, never as app quality or EVAL

### Requirement: Scene count
The deck SHALL have exactly 14 scenes S01-S14. The evidence appendix is not a scene. V2 appears only as a one-liner inside S13.

#### Scenario: Scene list check
- **WHEN** the deck is built
- **THEN** scene IDs are S01..S14 and match `docs/storyboard/scenes.yaml`

## Acceptance criteria

Verification methods: **SCRIPT** = automated check (fitness script/grep), **BUILD** = Open Slide build/dev run, **REVIEW** = human review against checklist, **REHEARSAL** = timed run-through, **INSPECT** = file inspection.

| AC | Criterion | Method |
|---|---|---|
| AC01 | Deck lives in `my-deck/slides/lastmile/index.tsx`, default-exports `Page[]`, exports `meta` and `notes`. | INSPECT + BUILD |
| AC02 | Every page renders at 1920x1080 without overflow. | BUILD + screenshot REVIEW |
| AC03 | Every number and factual claim on a slide has an `EV-*` ID. | SCRIPT (FF-06: regex digits/claims vs EV IDs) |
| AC04 | Every EV ID on slides exists in registry with repo, commit, path. | SCRIPT (FF-06) |
| AC05 | Each claim shows one of the 7 classes; no other class strings. | SCRIPT |
| AC06 | Each content slide shows a domain badge (APP/RESEARCH/DATASET/EVAL/V2). | SCRIPT + REVIEW |
| AC07 | Forbidden phrases absent ("RAG" as capability, "trajetórias GPS", DeepEval scores as results, "testes passam" without run). | SCRIPT (grep list from design.md) |
| AC08 | Missing metrics read "indisponível", never 0. | SCRIPT + REVIEW |
| AC09 | Targets labelled "meta"/PROPOSED, never "resultado". | REVIEW |
| AC10 | Contradictions shown (e.g. Qwen default-on vs README opt-in; 278 mil vs 376 mil universes) are not merged. | REVIEW against D01/D05 contradictions |
| AC11 | V2 appears only as one PROPOSED line inside S13 (D-05). | REVIEW |
| AC12 | Theme tokens copied from lastmile-br tokens.css with source cited. | INSPECT |
| AC13 | Text contrast meets WCAG AA (red text uses #d41927 rule). | SCRIPT (contrast calc) |
| AC14 | Diagrams are inline SVG with no external assets. | SCRIPT (grep http, img src) |
| AC15 | Animations respect `prefers-reduced-motion` (0ms). | INSPECT + BUILD |
| AC16 | No dependency beyond react, @open-slide/core, and the D-01 exception (`@remotion/player`, `motion`). | SCRIPT (package.json diff) |
| AC17 | Real app referenced only in Scene 14. | SCRIPT (FF-05 grep localhost/iframe) |
| AC18 | Scene 14 fallback ladder iframe -> new tab -> labelled static screenshot, one keypress per step. | REHEARSAL |
| AC19 | Deck runs with network disabled. | REHEARSAL (offline) + SCRIPT (0 http URLs) |
| AC20 | Every page has pt-BR speaker notes; English kept for technical terms. | SCRIPT (notes length > 0) + REVIEW |
| AC21 | Eval harness lives under `evaluation/`, writes nothing outside it. | INSPECT + SCRIPT (git status after run) |
| AC22 | Each eval run stores timestamp, commit SHAs, model ID/revision, dataset version, seed, raw outputs. | INSPECT result schema |
| AC23 | Held-out cases not used for tuning; split recorded. | REVIEW of run log |
| AC24 | Eval scene reflects only stored runs; none = method only. | SCRIPT (scene values vs results files) |
| AC25 | FF-05 offline check passes. | SCRIPT |
| AC26 | FF-06 evidence check passes. | SCRIPT |
| AC27 | No code, template or asset copied from anything2explainer (similarity grep covers its `reference/` and `template/`); attribution for visual-explainer if used. | REVIEW + SCRIPT (similarity grep) |
| AC28 | No PII, secrets, or .env content in deck, notes, registry. | SCRIPT (secret/PII scan) + REVIEW |
| AC29 | Talk fits time slot (target set at G03) in rehearsal. | REHEARSAL (timed) |
| AC30 | QA report lists every AC with pass/fail and evidence. | INSPECT `docs/qa/report.md` |
| AC31 | S11 research numbers carry PROVISIONAL, research pipeline, `llama3.2:3b`, different-task labels and EV-D16 IDs; never shown as APP or EVAL. | SCRIPT + REVIEW |
| AC32 | Exactly 14 scenes S01-S14; S14 demo runs with `LASTMILE_ASSISTANT_QWEN=0`. | SCRIPT + REHEARSAL |
