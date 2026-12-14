# THIRD_PARTY_LICENSES (draft)

Status: DRAFT. Written from discovery reports D10 and D09 (presentation repo HEAD 4f82f03; nested clones anything2explainer 3bb0679f and visual-explainer 916b2121). Nothing installed. Licence texts for packages not installed are UNVERIFIED and must be read from the upstream source before the deck is shared.

Scope: components the presentation uses or plans to use, and components cloned into the workspace for reference. This file does not cover lastmile-br or lastmile-research, which have their own licence files (not inspected here).

## Summary table

| Component | Version / source | Licence | Use in this project | Status |
|---|---|---|---|---|
| @open-slide/core | ^2.6.0 (my-deck/package.json:12-16) | UNVERIFIED (read LICENSE after install) | Slide host (planned) | Not installed |
| react, react-dom | ^19.2.8 (my-deck); 19.3.1 (my-video) | UNVERIFIED here (confirm from installed LICENSE) | Rendering | Not installed |
| remotion, @remotion/cli | 4.0.549 (my-video/package.json) | Remotion licence (company terms), UNVERIFIED here | Scaffold only, internal | Not installed |
| @remotion/player | not in any package.json | Remotion licence (company terms), UNVERIFIED here | Allowed by D-01 (approved 2026-12-14); read terms before install | Not installed |
| motion (motiondivision) | not in any package.json | UNVERIFIED | Allowed by D-01 (approved 2026-12-14); read licence before install | Not installed |
| anything2explainer | clone 3bb0679f (local folder, git-ignored) | PolyForm Noncommercial 1.0.0 + Required Notice | Concepts only (D-04 approved), no code, template or asset reuse | Local reference clone, not redistributed |
| anything2explainer fonts | `template/public/fonts/*.ttf` + `fonts/LICENSE.md` in the local clone | SIL OFL 1.1 | Not bundled, not used from the clone | Present locally, git-ignored |
| visual-explainer | v0.16.0, clone 916b2121 | MIT (Copyright 2025 Nico Bailon) | Authoring-time tool (planned) | Reference clone |
| visual-explainer kit/vendor/pele.mjs | vendored in visual-explainer | separate PELE-LICENSE, UNVERIFIED | Not used | Not reviewed |
| Geist (font in Open Slide example page) | per my-deck/slides/getting-started/index.tsx | UNVERIFIED | Placeholder font in example | Not reviewed |
| playwright / playwright-core | not in any package.json; optional peer in visual-explainer | UNVERIFIED | Planned QA tool (spec AC24) | Not installed |
| my-video (project) | private scaffold | UNLICENSED (package.json) | Internal render harness; not redistributable | Scaffold |

## Notes per component

### Open Slide (@open-slide/core)
- Declared as ^2.6.0 in my-deck/package.json. No node_modules and no lockfile in the repo at HEAD 4f82f03.
- Licence: UNVERIFIED. Read the installed LICENSE after `pnpm install` (not run) and replace this line with the exact licence name and copyright.
- Rule in my-deck CLAUDE.md: do not add dependencies beyond react and @open-slide/core.

### React
- React 19 is declared as ^19.2.8 in my-deck and 19.3.1 in my-video. No shared lockfile. Confirm the licence from the installed package before release.

### Remotion (remotion, @remotion/cli, @remotion/player)
- my-video declares remotion and @remotion/cli 4.0.549 and is marked UNLICENSED and private (my-video/package.json:2-24).
- Remotion uses its own licence terms for company use. These were NOT read in this audit. Before any use by a company or in a commercial setting, check the official Remotion licence page (or the `remotion-license` skill) and record the applicable terms and version here.
- @remotion/player is not installed. D-01 (approved 2026-12-14) allows it as an exception to the my-deck no-new-deps rule, because spec v1.1.0 §07.1 and §15.3 require it. The licence terms must be read and recorded here before install.

### motion (motiondivision)
- Not installed or referenced in any package.json. Spec requires it for component transitions; the recommended default is CSS keyframes, SVG and Open Slide native transitions.
- Licence: UNVERIFIED. Check the upstream LICENSE before adding.

### anything2explainer (PolyForm Noncommercial 1.0.0)
- Source: anything2explainer clone at 3bb0679f. LICENSE is the PolyForm Noncommercial License 1.0.0 with a Required Notice naming the author (copyright year 2026).
- Terms that matter here: noncommercial use only; commercial use of the toolkit needs prior authorization from the author; videos made with it belong to their creators.
- Policy for this project (D-04, approved 2026-12-14): concept-only reuse. No code, template, reference material or asset is copied. Motion vocabulary and QC thresholds are re-implemented from the concepts described in SKILL.md, with attribution to the documented method.
- Correction (review M7): the `reference/` and `template/` folders DO exist in the local clone (73 tracked files at 3bb0679f). The earlier statement that they were absent (EV-D10-017) is refuted. The anything2explainer folders are git-ignored in this repo and are not redistributed.
- Whether an interview submission counts as noncommercial is not legally assessed. Concept-only reuse avoids depending on that answer.
- Fonts under `template/public/fonts` are SIL OFL 1.1 per `fonts/LICENSE.md`, and they are present locally. No font file from the clone is bundled. If an OFL font is bundled later, take it from upstream and include the OFL text.

### visual-explainer (MIT)
- Copyright 2025 Nico Bailon, MIT, version 0.16.0 (visual-explainer/LICENSE, package.json). Keep the copyright and permission notice with any copied or vendored part.
- Vendored file plugins/visual-explainer/kit/vendor/pele.mjs carries a separate PELE-LICENSE file. That licence was NOT reviewed. Review it before redistributing kit/vendor/.
- The clone is shallow; upstream history is not available here.

### Geist font (example page only)
- Used in the Open Slide example page for placeholder design. Licence not read in this audit. If the final deck uses Geist, check its licence and record it here. The LastMile identity (DESIGN.md) is not yet defined in the presentation repo.

### Playwright
- Required by spec for visual QA (§07.1, §21 AC24). Not installed. When added, record its licence only after reading the installed LICENSE (UNVERIFIED here).

## Items to verify before release
1. Read the installed LICENSE for @open-slide/core, react, react-dom.
2. Read the Remotion licence for the company-use case and the exact version used.
3. Read the motion LICENSE if motion is added.
4. Review PELE-LICENSE in visual-explainer.
5. anything2explainer: concept-only (D-04 decided). Keep its folders git-ignored; AC27 similarity grep must cover `reference/` and `template/`.
6. Confirm the Geist licence if the font is used.

Evidence: F:/repos/ifood/lastmile-br-presentation/docs/discovery/D10.md (EV-D10-010 to EV-D10-029); F:/repos/ifood/lastmile-br-presentation/docs/discovery/D09.md (no licence content).
