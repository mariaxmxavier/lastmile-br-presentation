# ADR 0005: anything2explainer licence adaptation

Status: Proposed (needs D-04) · Date: 2026-12-14

## Context

- anything2explainer@3bb0679f: PolyForm Noncommercial 1.0.0 + Required Notice; commercial use needs author authorization; output videos belong to creators; fonts OFL 1.1 (EV-D10-015).
- Its `reference/` and `template/` folders are absent from the clone (EV-D10-017).
- A job interview for a commercial company may not be clearly "noncommercial"; not legally assessed.
- visual-explainer@916b2121: MIT, v0.16.0 (EV-D10-018); vendored pele.mjs under separate PELE-LICENSE not reviewed (EV-D10-020).

## Decision

- Do not copy code, templates or assets from anything2explainer. Reimplement concepts only (explainer pacing, QC checklist ideas) in our own words and code.
- OFL fonts may be used under OFL terms if needed, with licence file kept.
- visual-explainer may be referenced or adapted with MIT attribution; exclude pele.mjs until PELE-LICENSE reviewed.
- Optional: ask the author for written authorization (D-04); until then, concept-only.

## Consequences

+ No licence exposure in deck code.
- More implementation work; some patterns rebuilt from scratch.

## Verification

AC27 (review + similarity grep against anything2explainer sources).
