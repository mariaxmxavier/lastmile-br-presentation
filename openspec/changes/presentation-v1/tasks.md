---
type: OpenSpec Tasks
title: Presentation v1 implementation plan
description: Gated tasks with single owners and verification.
resource: /openspec/changes/presentation-v1/tasks.md
---

# Presentation v1 Implementation Plan

Use [design](design.md) and [spec](specs/presentation/spec.md) as the contract. Each task has one owner and exclusive files (see design "Dependency graph"). `[p]` = can run in parallel. Nothing below is done; checkboxes are not verification (EV-D01-030 lesson).

## 0. Planning (this change)

- [x] 0.1 Proposal, design, spec, tasks, GLOSSARY, ADR 0001-0005, literature map written (artefacts only, not verified by build).
- [ ] 0.2 Human storyboard gate G03 approves scene list and decisions D-01..D-08.

## 1. Evidence (G04, Evidence curator)

- [ ] 1.1 Build `docs/evidence/registry.yaml` from D01-D15 key evidence; schema: id, claim, class, domain, repo, commit, path, line, verification. Verify: AC03, AC04.
- [ ] 1.2 Mark corrections table (design.md) as forbidden-phrase list. Verify: AC07.

## 2. Theme (G05, Design-system engineer)

- [ ] 2.1 [p] Theme bundle from lastmile-br tokens (copy values, cite source). Verify: AC12, AC13.
- [ ] 2.2 [p] Class badge + domain badge components spec. Verify: AC05, AC06.

## 3. Scenes (G06, Slide author)

- [ ] 3.1 Scenes S01-S16 per storyboard. Verify: AC01, AC02, AC08-AC11.
- [ ] 3.2 Speaker notes pt-BR per page. Verify: AC20.

## 4. Motion (G07, Motion/diagram engineer)

- [ ] 4.1 SVG architecture and pipeline diagrams; CSS keyframes. Verify: AC14, AC15.
- [ ] 4.2 Remotion Player only if D-01 approved. Verify: AC16.

## 5. Eval (G08, Eval engineer)

- [ ] 5.1 [p] Isolated harness skeleton with run metadata. Verify: AC21-AC23.
- [ ] 5.2 Run only after D-02/D-07; else scene shows method only. Verify: AC24.

## 6. QA (G09, Verifier)

- [ ] 6.1 Fitness scripts FF-05 offline, FF-06 evidence IDs. Verify: AC25, AC26.
- [ ] 6.2 Demo rehearsal incl. fallback. Verify: AC17-AC19.
- [ ] 6.3 Licence and PII audit. Verify: AC27, AC28.
- [ ] 6.4 Final report `docs/qa/report.md`. Verify: AC29, AC30.
