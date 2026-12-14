# ADR 0001: Presentation stack

Status: Accepted (D-01 APPROVED 2026-12-14) · Date: 2026-12-14

## Context

- my-deck = Open Slide (`@open-slide/core ^2.6.0`, `react ^19.2.8`), no node_modules, no lockfile (EV-D10-001).
- my-deck CLAUDE.md + slide-authoring skill: no new dependencies (EV-D10-004).
- Spec `docs/prompts/slide_build.md` §07.1/§15.3 requires Remotion Player and Motion (EV-D10-026).
- `@remotion/player` absent everywhere (EV-D10-012). my-video uses react 19.3.1 vs my-deck ^19.2.8 (EV-D10-014).
- Remotion/motion licences and React compatibility: UNVERIFIED.

## Decision

Base: Open Slide + React + inline SVG + CSS keyframes + native SlideTransition/MorphElement.

Dependency exception (D-01, approved because the spec mandates it): `@remotion/player` and `motion` are allowed in my-deck. Conditions before install: React version pinned to match, Remotion company-use terms and the motion licence read and recorded in THIRD_PARTY_LICENSES.md. Do not import my-video into my-deck. No other new dependency.

## Consequences

+ Spec §07.1/§15.3 can be met.
- Larger dependency surface; licence check is a precondition; deck must still run offline.

## Verification

AC16 (package.json diff limited to the exception), AC15 (reduced motion), BUILD.
