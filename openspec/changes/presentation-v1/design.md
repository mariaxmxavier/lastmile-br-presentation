---
type: OpenSpec Design
title: Presentation v1 design
description: Stack, evidence model, scene structure, ownership and verification for the LastMile interview deck.
resource: /openspec/changes/presentation-v1/design.md
---

# Design

## Context

- Presentation repo committed at `lastmile-br-presentation@015a056` (D-08 approved; was 4f82f03 with only `.gitignore` and `README.md`, EV-D12-208). my-deck is an Open Slide scaffold, not installed (EV-D10-001).
- Research anchor re-baselined from `lastmile-research@85c5840` to `@ac99292` (D16, EV-D16-001). App anchor unchanged: `lastmile-br@264e77f`.
- Open Slide contract: `slides/<id>/index.tsx` default-exports `Page[]`, `meta`/`notes` exports, 1920x1080, no sibling files (D10). Hard rule: no new deps (EV-D10-004).
- Spec `docs/prompts/slide_build.md` §07.1/§15.3 asks for Remotion Player + Motion (EV-D10-026). Conflict with the my-deck no-new-deps rule resolved by D-01 (APPROVED 2026-12-14); see ADR 0001.
- Visual identity source: `lastmile-br@264e77f DESIGN.md`, `frontend/src/ui/tokens.css` (EV-D15-028, EV-D15-032).

## Goals / Non-Goals

Goals: every claim traceable; class visible on slide; deck runs offline; demo has fallback; eval results only if produced by an isolated harness.

Non-goals: new product features; editing source repos; public publishing.

## Decisions

| # | Decision | ADR |
|---|---|---|
| 1 | Stack = Open Slide + React + CSS keyframes + inline SVG + native SlideTransition/MorphElement. `@remotion/player` and `motion` allowed by the approved exception D-01 (licence terms read before install). | 0001 |
| 2 | Evidence registry YAML is the single source of truth; slides reference `EV-*` IDs, never raw numbers without an ID. | 0002 |
| 3 | Live app only in Scene 14 (D-03): iframe; fallback new tab; then a labelled static screenshot. | 0003 |
| 4 | Eval harness lives in `evaluation/` of this repo, reads LastMile artefacts read-only, writes `evaluation/results/` with run metadata. App track: GS-APP + B01/B02/B03 (D-02, D-07). Research provisional results are a separate, labelled track (S11). | 0004 |
| 5 | anything2explainer (PolyForm NC 1.0.0) used as concept reference only (D-04); its `reference/` and `template/` folders exist locally, git-ignored, never redistributed. visual-explainer (MIT) may be referenced with attribution. | 0005 |
| 6 | Live demo runs keyword-only (`LASTMILE_ASSISTANT_QWEN=0`, D-06). Qwen is shown only through harness results. | 0006 |

## Evidence model

Classes (fixed vocabulary): IMPLEMENTED, VERIFIED, MEASURED, RESEARCH, SIMULATED, PROPOSED, UNVERIFIED.

Source precedence: lastmile-research docs > research data > product specs > evaluation artefacts > executable code > recorded test runs > V2 specs. Research is not proof of implementation.

Domains shown with a fixed badge per slide: `APP` (lastmile-br), `RESEARCH` (lastmile-research), `DATASET` (generated data), `EVAL` (independently evaluated), `V2` (proposed).

Rules: missing metric = "indisponível", never 0. Targets labelled "meta", never "resultado". Discovery-stage wording corrections are binding.

**Forbidden-phrase list (AC07).** The "Avoid" column below is the canonical forbidden-phrase list checked by AC07: no slide, speaker note or appendix may use an "Avoid" phrase; use the "Say" wording with the cited evidence. DeepEval scores are allowed only in S11 with the PROVISIONAL / research-pipeline label (AC31); outside S11 or without that label they are forbidden (G03-review-2 n9). The storyboard §0 "Proibido" list must stay consistent with this table.

| Avoid | Say | Evidence |
|---|---|---|
| RAG | grounded fact selection | EV-D02-018 |
| GPS trajectories | 2 eventos GPS simulados por entrega | EV-D04-017 |
| DeepEval scores como qualidade do app, fora da S11 ou sem o rótulo PROVISIONAL | resultados PROVISÓRIOS do pipeline de pesquisa (llama3.2:3b, outra tarefa, held-out contaminado), só na S11 | EV-D16-003, EV-D16-006, EV-D16-010, EV-D17-004 |
| "o app registra o ramo" | ramo observado pelo harness; o app não registra | EV-EVAL-B03-branches-all |
| "B03 supera B01" (sem ressalva) | diferença não significativa vs keyword (McNemar p≈0,24); vs Qwen-only p≈0,04 | EV-EVAL-B01-pass-all, EV-EVAL-B03-pass-all |
| relatos de entregador gerados com Qwen3 8B | relatos v1 com llama3.2:3b (conflito de proveniência aberto) | EV-D17-008 |
| LLM judge | métrica determinística por regras de fixture | EV-D16-009 |
| testes passam | 265 testes coletados; execução não registrada | EV-D03-004 |
| V2 architecture | V2: repositório inicial, só README e LICENSE (PROPOSED) | EV-D08-002 |
| tokens economizados | estimativa RTK (bytes/4) | EV-D09-018 |

## Scene structure (synced with `docs/storyboard/storyboard.md` and `scenes.yaml`)

Exactly 14 scenes. The evidence appendix is reference material, not a scene. V2 is a one-liner inside S13 (D-05).

S01 Propósito do LastMile · S02 Problemas do entregador, pesquisa e evidência · S03 Alternativas, hipóteses e decisões · S04 Arquitetura e fronteiras de domínio · S05 Engenharia de dados e linhagem · S06 Workflow de AI Software Engineering · S07 Skills, ferramentas e contribuição individual · S08 Pipeline de IA, modelos e grounding · S09 Structured outputs, guardrails e fallback (piloto visual) · S10 Arquitetura e metodologia de avaliação · S11 Benchmarks, resultados e análise de falhas (app track GS-APP B01-B03 + research track PROVISIONAL) · S12 Avaliação de negócio S01 vs S05 · S13 Aprendizados, limitações, contribuição e futuro (inclui V2 PROPOSED, uma linha) · S14 Demo ao vivo (keyword-only).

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
| G08 | Eval engineer | `evaluation/**` (harness, `evaluation/results/**`, `evaluation/README.md`, GS-APP) | lastmile-br@264e77f, lastmile-research@ac99292 read-only | G04 (D-02, D-07 approved) |
| G09 | QA / verifier | `scripts/fitness/**`, `docs/qa/report.md` | everything | G06, G07, G08 |

Ownership rule: one owner per file. Cross-owner changes go as a request to the owner. If the Open Slide single-file rule makes G06/G07 contention unavoidable, G07 delivers inline components as text for G06 to paste (spec §19 vs CLAUDE.md conflict, D10).

## Risks / Trade-offs

- No deps installed, no lockfile: build unverified until install is run.
- Research provisional results predate HEAD harness commits 15379cb/ac99292 and carry no generation metadata (EV-D16-012, EV-D16-013); a re-run at ac99292 is recommended before S11.
- Research gold-label review status conflicts (EV-D16-011); unresolved.
- Demo runtime unverified (EV-D15-038); port 8000 collision between assistant and mock_api (D15).
- iFood brand tokens are an internal mockup per DESIGN.md; brand use needs confirmation.
