---
type: OpenSpec Design
title: Presentation v1 design
description: Stack, evidence model, scene structure, ownership and verification for the LastMile interview deck.
resource: /openspec/changes/presentation-v1/design.md
---

# Design

## Context

- Presentation repo `lastmile-br-presentation@4f82f03` tracks only `.gitignore` and `README.md` (EV-D12-208). my-deck is an Open Slide scaffold, not installed (EV-D10-001).
- Open Slide contract: `slides/<id>/index.tsx` default-exports `Page[]`, `meta`/`notes` exports, 1920x1080, no sibling files (D10). Hard rule: no new deps (EV-D10-004).
- Spec `docs/prompts/slide_build.md` §07.1/§15.3 asks for Remotion Player + Motion (EV-D10-026). Conflict; see ADR 0001.
- Visual identity source: `lastmile-br@264e77f DESIGN.md`, `frontend/src/ui/tokens.css` (EV-D15-028, EV-D15-032).

## Goals / Non-Goals

Goals: every claim traceable; class visible on slide; deck runs offline; demo has fallback; eval results only if produced by an isolated harness.

Non-goals: new product features; editing source repos; public publishing.

## Decisions

| # | Decision | ADR |
|---|---|---|
| 1 | Default stack = Open Slide + React + CSS keyframes + inline SVG + native SlideTransition/MorphElement. Remotion Player and Motion only behind an approved dependency exception. | 0001 |
| 2 | Evidence registry YAML is the single source of truth; slides reference `EV-*` IDs, never raw numbers without an ID. | 0002 |
| 3 | Live app only in Scene 14; browser tab or iframe after header check; recorded captures + fixture mode as fallback. | 0003 |
| 4 | Eval harness lives in `eval/` of this repo, reads LastMile artefacts read-only, writes `eval/results/` with run metadata. | 0004 |
| 5 | anything2explainer (PolyForm NC 1.0.0) used as concept reference only; reimplement. visual-explainer (MIT) may be referenced with attribution. | 0005 |

## Evidence model

Classes (fixed vocabulary): IMPLEMENTED, VERIFIED, MEASURED, RESEARCH, SIMULATED, PROPOSED, UNVERIFIED.

Source precedence: lastmile-research docs > research data > product specs > evaluation artefacts > executable code > recorded test runs > V2 specs. Research is not proof of implementation.

Domains shown with a fixed badge per slide: `APP` (lastmile-br), `RESEARCH` (lastmile-research), `DATASET` (generated data), `EVAL` (independently evaluated), `V2` (proposed).

Rules: missing metric = "indisponível", never 0. Targets labelled "meta", never "resultado". Discovery-stage wording corrections are binding:

| Avoid | Say | Evidence |
|---|---|---|
| RAG | grounded fact selection | EV-D02-018 |
| GPS trajectories | 2 eventos GPS simulados por entrega | EV-D04-017 |
| DeepEval scores | DeepEval planejado; resultados não verificados | EV-D06-012, EV-D06-013 |
| testes passam | 265 testes coletados; execução não registrada | EV-D03-004 |
| V2 architecture | V2: repositório inicial, só README | EV-D08-002 |
| tokens economizados | estimativa RTK (bytes/4) | EV-D09-018 |

## Scene structure (draft, pending storyboard gate G03)

S01 abertura · S02 problema do entregador (RESEARCH) · S03 público-alvo (PROPOSED) · S04 métrica D30 (PROPOSED) · S05 arquitetura modular monolith (IMPLEMENTED) · S06 contratos OpenAPI · S07 regras de domínio (fidelidade/ranking) · S08 assistant pipeline (guardrails, Qwen, templates) · S09 dados Kaggle -> sintético · S10 dataset de pesquisa + golden set · S11 avaliação: o que existe e o que falta · S12 método de engenharia (OpenSpec/SDD/ADL) · S13 tooling (RTK, skills) · S14 demo ao vivo · S15 V2 e próximos passos · S16 apêndice de evidências.

## Dependency graph and exclusive file ownership (G04-G09)

```mermaid
graph TD
  G03[G03 storyboard gate - human] --> G04
  G04[G04 Evidence registry] --> G05[G05 Theme + primitives]
  G04 --> G06[G06 Scene content]
  G05 --> G06
  G04 --> G08[G08 Eval harness]
  G05 --> G07[G07 Motion / diagrams]
  G06 --> G07
  G08 --> G06b[G06 eval scene update]
  G06 --> G09[G09 QA + fitness]
  G07 --> G09
  G08 --> G09
  D01{{D-01 dep exception}} --> G07
  D03{{D-03 iframe}} --> G06
```

| Gate | Role | Exclusive files (write) | Reads | Blocks on |
|---|---|---|---|---|
| G04 | Evidence curator | `docs/evidence/registry.yaml`, `docs/evidence/README.md` | docs/discovery/D01-D15.md, source repos | G03 |
| G05 | Design-system engineer | `my-deck/themes/lastmile.md`, `my-deck/themes/lastmile.demo.tsx` | lastmile-br DESIGN.md, tokens.css | G04 |
| G06 | Slide author | `my-deck/slides/lastmile/index.tsx` (single file per Open Slide contract) | registry, theme | G04, G05, D-03 |
| G07 | Motion/diagram engineer | `my-deck/slides/lastmile-motion/index.tsx` (separate slide id) or patches proposed to G06 owner; never edits G06 file directly | registry, theme | G05, G06, D-01 |
| G08 | Eval engineer | `eval/**` (harness, `eval/results/**`, `eval/README.md`) | lastmile-br, lastmile-research read-only | G04, D-02, D-07 |
| G09 | QA / verifier | `scripts/fitness/**`, `docs/qa/report.md` | everything | G06, G07, G08 |

Ownership rule: one owner per file. Cross-owner changes go as a request to the owner. If the Open Slide single-file rule makes G06/G07 contention unavoidable, G07 delivers inline components as text for G06 to paste (spec §19 vs CLAUDE.md conflict, D10).

## Risks / Trade-offs

- No deps installed, no lockfile: build unverified until `npm install` approved.
- Presentation repo uncommitted: EV anchors for deck artefacts impossible until D-08.
- Demo runtime unverified (EV-D15-038); port 8000 collision between assistant and mock_api (D15).
- iFood brand tokens are an internal mockup per DESIGN.md; brand use needs confirmation.
