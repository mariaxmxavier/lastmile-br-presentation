---
type: OpenSpec Tasks
title: Presentation v1 implementation plan
description: Gated tasks with single owners and verification.
resource: /openspec/changes/presentation-v1/tasks.md
---

# Presentation v1 Implementation Plan

Use [design](design.md) and [spec](specs/presentation/spec.md) as the contract. Each task has one owner and exclusive files (see design "Dependency graph"). `[p]` = can run in parallel. Checkboxes are not verification (EV-D01-030 lesson): `[x]` means the artefact exists, not that it passed its AC.

## 0. Planning (this change)

- [x] 0.1 Proposal, design, spec, tasks, GLOSSARY, ADR 0001-0006, literature map written (artefacts only, not verified by build).
- [x] 0.2 Human decisions D-01..D-08 and the research-results decision recorded as APPROVED 2026-12-14 (proposal.md).
- [x] 0.3 Storyboard gate G03 approves the 14-scene list after majors M1-M7 are closed (`docs/review/G03-review.md`). Note: G03 passed with fixes (`docs/review/G03-review-2.md`); N1 closed by GS-APP review 2026-12-14, N2 and minors tracked there.

- [x] 0.4 G04 pilot approved by the user. See [pilot review](../../../docs/review/G04-pilot.md).

## 1. Evidence (G04, Evidence curator)

- [x] 1.1 `docs/evidence/registry.yaml` exists, built from D01-D15. Actual record fields: `id, claim, class, repo, commit, locator, method, status, metric, unit, limitations, license, dup_of` (optional). `locator` holds path plus line or section. Not yet verified against AC03/AC04 by script.
- [x] 1.2 Add EV-D16 records (research re-baseline to `lastmile-research@ac99292`) and correct EV-D10-017 (refuted, M7). Verify: AC03, AC04. Note: EV-D16 rows exist in the registry (e.g. EV-D16-003..-019).
- [x] 1.3 Domain for AC06: there is no `domain` field. Derive it from `repo` (lastmile-br -> APP, lastmile-research -> RESEARCH, generated data -> DATASET, `evaluation/` runs -> EVAL, lastmile-br-v2 -> V2), or add an optional `domain` field for records where the repo is ambiguous. Document the rule in `docs/evidence/README.md`. Verify: AC06.
- [ ] 1.4 Mark corrections table (design.md) as forbidden-phrase list. Verify: AC07.

## 2. Theme (G05, Design-system engineer)

- [x] 2.1 [p] Theme bundle from lastmile-br tokens (copy values, cite source). Verify: AC12, AC13.
- [ ] 2.2 [p] Class badge + domain badge components spec. Verify: AC05, AC06.

## 3. Scenes (G06, Slide author)

- [x] 3.1 Scenes S01-S14 per storyboard (exactly 14; appendix is not a scene; V2 one-liner inside S13). Verify: AC01, AC02, AC08-AC11.
- [x] 3.2 Speaker notes pt-BR per page. Verify: AC20.
- [x] 3.3 S11 research-track panel labelled PROVISIONAL / research pipeline / `llama3.2:3b` / different task; held-out contamination as failure-analysis case. Verify: AC31.

## 4. Motion (G07, Motion/diagram engineer)

- [x] 4.1 SVG architecture and pipeline diagrams; CSS keyframes. Verify: AC14, AC15.
- [x] 4.2 Remotion Player / motion per D-01 (approved), after the licence terms are read and recorded. Verify: AC16.

## 5. Eval (G08, Eval engineer)

- [x] 5.1 [p] Isolated harness skeleton under `evaluation/` with run metadata. Verify: AC21-AC23. Note: `evaluation/harness/` + flat `results/B0x.meta.json` and paired result aggregation.
- [x] 5.2 GS-APP: app fact-selection golden set (PROPOSED until human approval of cases). Verify: AC23. Note: 53 cases approved by user 2026-12-14 (`evaluation/golden/review.md`).
- [x] 5.3 Run B01/B02/B03 on GS-APP before the interview (D-07). Verify: AC24. Note: run recorded in `evaluation/results/` (summary.json); MEASURED, one run per variant.

## 6. QA (G09, Verifier)

- [x] 6.1 Fitness scripts FF-05 offline, FF-06 evidence IDs. Verify: AC25, AC26.
- [x] 6.2 Demo rehearsal: keyword-only mode, iframe -> new tab -> static screenshot. Verify: AC17-AC19, AC32.
- [ ] 6.3 Licence and PII audit (similarity grep includes anything2explainer `reference/` and `template/`). Verify: AC27, AC28.
- [x] 6.4 Final report `docs/qa/report.md`. Verify: AC29, AC30.
