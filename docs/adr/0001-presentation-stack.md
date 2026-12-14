# ADR 0001: Presentation stack

Status: Proposed (needs human decision D-01) · Date: 2026-12-14

## Context

- my-deck = Open Slide (`@open-slide/core ^2.6.0`, `react ^19.2.8`), no node_modules, no lockfile (EV-D10-001).
- my-deck CLAUDE.md + slide-authoring skill: no new dependencies (EV-D10-004).
- Spec `docs/prompts/slide_build.md` §07.1/§15.3 requires Remotion Player and Motion (EV-D10-026).
- `@remotion/player` absent everywhere (EV-D10-012). my-video uses react 19.3.1 vs my-deck ^19.2.8 (EV-D10-014).
- Remotion/motion licences and React compatibility: UNVERIFIED.

## Decision

Default: Open Slide + React + inline SVG + CSS keyframes + native SlideTransition/MorphElement. No new deps.

Exception path: add `@remotion/player` (and optionally `motion`) only if the human approves D-01, with React version pinned to match and Remotion licence checked. Do not import my-video into my-deck.

## Consequences

+ Honors the repo hard rule; offline, small surface.
- Spec §07.1/§15.3 not met unless exception approved; richer timelines must be done in CSS/SVG.

## Verification

AC16 (package.json diff), AC15 (reduced motion), BUILD.
