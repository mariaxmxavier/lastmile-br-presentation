# ADR 0005: anything2explainer licence adaptation

Status: Accepted (D-04 APPROVED 2026-12-14) · Date: 2026-12-14

## Context

- anything2explainer@3bb0679f: PolyForm Noncommercial 1.0.0 + Required Notice; commercial use needs author authorization; output videos belong to creators; fonts OFL 1.1 (EV-D10-015).
- Correction (review M7): its `reference/` and `template/` folders DO exist in the local clone (73 tracked files, including `template/public/fonts/*.ttf` and `fonts/LICENSE.md`). The earlier record EV-D10-017 ("absent") is refuted. The folders are git-ignored in this repo and not redistributed.
- A job interview for a commercial company may not be clearly "noncommercial"; not legally assessed.
- visual-explainer@916b2121: MIT, v0.16.0 (EV-D10-018); vendored pele.mjs under separate PELE-LICENSE not reviewed (EV-D10-020).

## Decision

- Concept-only reuse (D-04). Do not copy code, templates, reference material or assets from anything2explainer, including its local `reference/` and `template/` folders. Reimplement concepts only (explainer pacing, QC checklist ideas) in our own words and code.
- Keep the anything2explainer folders git-ignored; never commit or redistribute them.
- Its bundled OFL fonts are not used from that clone. If an OFL font is needed, take it from its upstream source and ship the OFL text with it.
- visual-explainer may be referenced or adapted with MIT attribution; exclude pele.mjs until PELE-LICENSE is reviewed.
- Optional: ask the author for written authorization; until then, concept-only.

## Consequences

+ No licence exposure in deck code.
- More implementation work; some patterns rebuilt from scratch.
- More PolyForm-NC material is locally reachable than first assumed, so the similarity check must cover it.

## Verification

AC27 (review + similarity grep against anything2explainer sources, including `reference/` and `template/`).
