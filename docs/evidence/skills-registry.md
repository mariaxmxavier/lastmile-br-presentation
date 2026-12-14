# Skills and tooling registry (S06)

Scope: every skill or tool named in discovery reports D09 (Oxide, RTK, Caveman, context-mode), D10 (presentation stack and licences) and D14 (contribution and agent tooling footprint). Split into two groups: tools used to build LastMile (the app and research repos) and tools used for the presentation.

Evidence sources: `lastmile-br@264e77f`, `lastmile-research@85c5840` (HEAD now `ac99292`; D16 re-check: no existing file changed since 85c5840, so the 85c5840 records still hold), `lastmile-br-presentation@4f82f03` (deck repo committed at `015a056`, D-08), `anything2explainer@3bb0679f`, `mariaxmxavier/oxide@b3ba24160f2a` (remote, read via gh API only). Evidence IDs refer to the discovery reports in `docs/discovery/` (D01-D16); records are in `registry.yaml`.

Mapping check (M6, D16): Caveman = EV-D09-012 (spec mandate) and EV-D09-013 (OpenSpec rules and config). context-mode = EV-D09-014 (absence). Verified against `registry.yaml`; no change needed for these rows.

Status key (one per row):
- INSTALLED: present in a repo or on the local machine. Not proof of use.
- EXECUTED: a run is evidenced (commit trailer, run artifact, or ledger entry). Says nothing about correctness.
- ARTIFACT_GENERATED: outputs exist in a repo.
- VERIFIED: a check was re-run in this audit with a recorded result.
- MEASURED: a number was computed from a stated source.
- PLANNED: documented or required, not installed or not run.
- UNVERIFIED: no evidence either way, or a claim the evidence does not settle.

Rule for slides: installed is not executed; executed is not verified; RTK numbers are byte estimates, not provider tokens.

---

## A. Used to build LastMile

### A1. Claude Code (agent)
- Name / source: Claude Code, Anthropic.
- Problem: agent-assisted implementation of lastmile-br and lastmile-research.
- Why chosen: not recorded in repo; trailers show it was used.
- Execution method: commit trailers `Co-Authored-By: Claude` and `Claude-Session` on 9 lastmile-br commits; `.claude/` config tracked.
- Artifact: 9 commits in lastmile-br (for example b9f1fa5, 327e319, e1984ba, f0e8da3, 1e2ab74, 236efb1, a9143e8, bae936c, 94e09c5). Session URLs deliberately not reproduced.
- Verification: none run for this tool itself.
- Observed result: 9 of 22 lastmile-br commits carry the trailer. lastmile-research: 0 of 15 commits carry any AI trailer.
- Limitations: a trailer does not show the share of code written by the agent. Commits 740c486 (+45727) and a22b8d4 (+17030) have no trailer; attribution unknown.
- Evidence IDs: EV-D14-003, EV-D14-004, EV-D14-006.
- Status: EXECUTED (lastmile-br); UNVERIFIED (lastmile-research).

### A2. Copilot coding agent
- Name / source: copilot-swe-agent, GitHub.
- Problem: an agent-driven PR branch merged into lastmile-br.
- Why chosen: not recorded in repo.
- Execution method: co-author trailer on d3c27f3; merge commit 93ff741 ("Merge pull request #1" from a copilot branch).
- Artifact: commit d3c27f3, merge 93ff741.
- Verification: none.
- Observed result: one commit with a bot co-author trailer; initial commit a637faa is titled "Initial plan".
- Limitations: "Initial plan" as an agent-branch pattern is an inference (UNVERIFIED).
- Evidence IDs: EV-D14-005.
- Status: EXECUTED (trailer evidence).

### A3. Codex CLI
- Name / source: Codex CLI, OpenAI.
- Problem: second coding agent option.
- Why chosen: not recorded.
- Execution method: none evidenced. `.codex/config.toml` (sets approvals_reviewer = "user") and `.codex/hooks.json` are tracked.
- Artifact: 2 tracked config files only.
- Verification: none.
- Observed result: no Codex-attributed commit.
- Limitations: the Codex run is not shown. The Oxide README says Codex is configured via `rtk init -g --codex`.
- Evidence IDs: EV-D14-022, EV-D09-005.
- Status: INSTALLED (config only); UNVERIFIED as executed.

### A4. Oxide (Windows Bash distribution, mariaxmxavier/oxide)
- Name / source: Oxide, personal repo; built on Brush (`brush-shell` 0.5.0, MIT, upstream).
- Problem: a Windows Bash shell layer with RTK integration for the developer environment.
- Why chosen: not known from the repos. The README says it is not an agent orchestrator and does not provision Claude Code or Codex.
- Execution method: installer (per README). Not run in this audit. `oxide status` not inspected.
- Artifact: none in LastMile repos. Not referenced by lastmile-br, lastmile-research or the presentation repo.
- Verification: none.
- Observed result: README status is "pre-release"; TODO.md lists verification before activation, rollback and recovery as open.
- Limitations: pre-release. Not a LastMile dependency. Should not appear on slides as a LastMile component; the name suggests orchestration, which the README denies.
- Evidence IDs: EV-D09-001, EV-D09-002, EV-D09-006, EV-D09-021.
- Status: UNVERIFIED on this host; IMPLEMENTED (documentation) upstream.

### A5. RTK 1.3.0 (token-output filter)
- Name / source: RTK, pinned 1.3.0 with sha256 in Oxide `dependencies/rtk/dependency.toml`.
- Problem: reduce command-output size that enters the agent context.
- Why chosen: mandated by the LastMile spec contract (section 5.2, "MUST use RTK").
- Execution method: local binary `rtk 1.3.0`; `.claude/settings.json` Stop hook runs `rtk gain -p -f json` into `.logs/token-savings.jsonl`; project filter `.rtk/filters.toml` (one no-op filter).
- Artifact: `.logs/token-savings.jsonl` (1 line in lastmile-br, gitignored, content not reviewed); `.rtk/filters.toml`; `scripts/token-report.sh` (not executed).
- Verification: `rtk --version` = 1.3.0, matches the Oxide pin (checksum of local binary not checked).
- Observed result (MEASURED, local, estimate only): global scope 3551 commands, saved 297.1K (23.8%); lastmile-br project scope 2085 commands, saved 140.8K (18.2%). Both printed "No hook installed" warning.
- Limitations: values are byte-derived (bytes/4), not provider-billed tokens. Provider tokens: UNAVAILABLE. The "No hook installed" warning contradicts AGENTS.md and the Oxide README. Savings figures must be labelled "RTK estimate (bytes/4)".
- Evidence IDs: EV-D09-003, EV-D09-007, EV-D09-008, EV-D09-009, EV-D09-017, EV-D09-018, EV-D09-019, EV-D09-020, EV-D14-023, EV-D14-024, EV-D14-031.
- Status: MEASURED (byte estimate) for the local numbers; INSTALLED and EXECUTED (minimal) for the repo hook.

### A6. Caveman (concise writing style)
- Name / source: JuliusBrussee/caveman, upstream; cited by URL only.
- Problem: short agent-to-agent and orchestrator output style.
- Why chosen: mandated by spec contract section 6.1 ("MUST use Caveman" for orchestrators and subagents); repeated in openspec/rules.md and openspec/config.yaml.
- Execution method: style rule in prompts only. No code, skill or config vendored. Oxide does not mention it.
- Artifact: none.
- Verification: none. Upstream not fetched.
- Observed result: no evidence it was applied in practice.
- Limitations: the mandate cannot be checked from the repos. Do not claim it was used.
- Evidence IDs: EV-D09-012, EV-D09-013.
- Status: UNVERIFIED (mandate only).

### A7. context-mode
- Name / source: unknown.
- Problem: not stated.
- Why chosen: not evidenced.
- Execution method: none found.
- Artifact: none.
- Verification: `git grep -i context-mode` returned nothing in 3 local repos; GitHub code search (oxide, lastmile-br-v2) total_count 0.
- Observed result: absent everywhere checked.
- Limitations: code search may be incomplete. Exclude from the deck unless the candidate confirms use.
- Evidence IDs: EV-D09-014.
- Status: UNVERIFIED (no evidence).

### A8. OpenSpec CLI 2.3.0 and its skills (propose, explore, apply, archive, sync, update)
- Name / source: OpenSpec. Skills copied into `lastmile-br/.claude/skills` and `.agents/skills`.
- Problem: spec-driven change workflow for lastmile-br.
- Why chosen: documented in openspec/operations.md and AGENTS.md (CLI pinned 2.3.0; operations.md not opened in this audit).
- Execution method: propose and apply used; six change folders exist.
- Artifact: `openspec/changes/` with 6 folders (add-delivery-assistant-chatbot, integrate-courier-runtime, frontend-courier-mockup, mock-backend-api, add-simulation-console, add-rag-explainer). `openspec/changes/archive/` is empty; `openspec/specs/` is empty (`.gitkeep` only).
- Verification: none. `openspec validate` not run.
- Observed result: task checkboxes 6/6, 5/5, 12/12, 5/5, 7/7 done; add-rag-explainer 2/3.
- Limitations: checkboxes are self-reported; nothing archived or synced to main specs; the 2.3.0 pin not verified.
- Evidence IDs: EV-D14-016, EV-D14-017, EV-D14-018; EV-D11-011, EV-D11-012, EV-D11-013, EV-D11-014 (from D11).
- Status: EXECUTED (propose, apply); INSTALLED (archive, sync, explore, update); VERIFIED not reached.

### A9. Superpowers subagent-driven development (SDD)
- Name / source: superpowers SDD workflow (source not recorded in repo).
- Problem: orchestrated implementation through briefs, reports and review diffs.
- Why chosen: not recorded.
- Execution method: ledger at `.superpowers/sdd/integrate-courier-runtime/progress.md`, with briefs, reports and diffs.
- Artifact: local only. `.superpowers/sdd/` is gitignored (nested `.gitignore` contains `*`), 0 tracked files.
- Verification: none in git.
- Observed result: ledger lists tasks 1-3 complete, one deferred minor test gap, and a recorded user ruling ("User explicitly authorizes implementation while on main").
- Limitations: cannot be verified from git; cannot be cited to an audience that cannot access the local folder.
- Evidence IDs: EV-D14-019, EV-D14-020, EV-D14-021.
- Status: EXECUTED (local only).

### A10. impeccable (design skill) and its 5 subagents
- Name / source: impeccable, source not recorded (no lock entry in lastmile-br).
- Problem: frontend design review and audit for the courier mockup.
- Why chosen: not recorded.
- Execution method: review and screenshot runs; subagents defined in `.claude/agents/impeccable-*.md` with model `inherit`.
- Artifact: `.impeccable/review/` (6 PNG, dated 2026-12-10); `.impeccable/shots/` (48 PNG, incl. rag-blocked and rag-answered finals); `.impeccable/design.json` (status "built", sourceOfTruth `frontend/src/ui/tokens.css`); `.impeccable/hook.cache.json`; `DESIGN.md`; `PRODUCT.md`.
- Verification: none beyond artifact presence.
- Observed result: screenshot sets exist. No per-agent run log.
- Limitations: subagents INSTALLED only; no run evidence per agent. Dates are file mtimes, not commit-linked.
- Evidence IDs: EV-D14-013, EV-D14-014, EV-D14-015.
- Status: EXECUTED and ARTIFACT_GENERATED (skill); INSTALLED (subagents).

### A11. last30days (research skill)
- Name / source: mvanhorn/last30days-skill, commit 2f6d2437a734eb96b99efe5e6f6ae3c86ac461f7, recorded in `skills-lock.json` (the only lock entry in lastmile-research).
- Problem: 30-day research sweep feeding the market and courier briefs.
- Why chosen: not recorded beyond the lock entry.
- Execution method: run via commit 6c39169 "add(): 30days research" (85 files).
- Artifact: `docs/last30days/briefs/*` (raw.md, report.md, research.db, CSVs; e.g. `01-mercado-brasileiro-de-delivery/report.md`); `.config/last30days/last-run.json` (topic recorded, timestamp 2026-12-14T09:36:48Z).
- Verification: none for report accuracy. Content of report.md and research.db not checked for accuracy.
- Observed result: run artifacts exist. doctor-cache and reddit-health files also exist.
- Limitations: runtime state and lock files are committed under `.config/last30days/` (hygiene issue). Source claims in the briefs need their own evidence checks (see D05).
- Evidence IDs: EV-D14-011, EV-D14-025, EV-D14-026, EV-D14-027 (`.env` present, ignored, content not read).
- Status: EXECUTED and ARTIFACT_GENERATED.

### A12. 71 other research skills (ab-test-analysis ... wwas)
- Name / source: not recorded (no lock entry). Mirrored in `.claude/skills` and `.agents/skills` (72 directories each, 0 name differences), commit 8ae7ce8 "skill() :mvp skills" (246 files).
- Problem: product, strategy, and research templates.
- Why chosen: not recorded.
- Execution method: none evidenced.
- Artifact: none tied to a named skill. Research docs d1d6c9d and aa755f6 have no AI trailer; skill use not shown.
- Verification: none.
- Observed result: installed only.
- Limitations: absence of an artifact is not proof of non-use. The deck should say "available", not "used", unless the candidate confirms.
- Evidence IDs: EV-D14-010, EV-D14-029, EV-D14-030.
- Status: INSTALLED; UNVERIFIED as used.

---

## B. Used for the presentation (lastmile-br-presentation)

Note: at discovery HEAD 4f82f03 the presentation repo tracked only `.gitignore` and `README.md` (EV-D12-208). The repo is now committed at `015a056` (human decision D-08), so deck-side records can pin to that commit.

### B1. Open Slide (@open-slide/core ^2.6.0) and React 19
- Name / source: `@open-slide/core`, npm; React ^19.2.8 (my-deck).
- Problem: slide host, 1920x1080 canvas, navigation, presenter notes, fullscreen.
- Why chosen: the spec host choice; README documents navigation (arrows, PageUp/PageDown, F for fullscreen, notes export).
- Execution method: none. No node_modules, no lockfile.
- Artifact: `my-deck/package.json:12-16`; `my-deck/open-slide.config.ts` (empty config).
- Verification: none. Installed version and licence not inspected.
- Observed result: example page `slides/getting-started/index.tsx` (5563 lines; only lines 1-3428 read) uses MorphElement, Steps, Step, useIsActivePage, useSlidePageNumber, with hand-written CSS keyframes.
- Limitations: licence UNVERIFIED (read LICENSE after install). Rule in my-deck CLAUDE.md: no new dependencies beyond react and @open-slide/core.
- Evidence IDs: EV-D10-001, EV-D10-002, EV-D10-003, EV-D10-004, EV-D10-007, EV-D10-008.
- Status: PLANNED (declared, not installed).

### B2. Open Slide skills (create-slide, apply-comments, create-theme, current-slide, slide-authoring)
- Name / source: shipped with @open-slide/core; duplicated in `my-deck/.claude/skills/` and `my-deck/.agents/skills/` (12 files each).
- Problem: authoring rules for slide pages (file contract, canvas, speaker notes, transitions).
- Why chosen: bundled with the framework.
- Execution method: refresh via `pnpm up @open-slide/core` then `pnpm sync:skills` (per CLAUDE.md; not run).
- Artifact: skill files (presence only).
- Verification: file lists compared by name only, not content.
- Observed result: identical file sets; drift possible.
- Limitations: must not be edited in place. Hard rules forbid sibling files in slide folders and prose files.
- Evidence IDs: EV-D10-003, EV-D10-005, EV-D10-006.
- Status: INSTALLED (file presence).

### B3. Remotion 4.0.549 (my-video scaffold) and Remotion company licence terms
- Name / source: `remotion` and `@remotion/cli` 4.0.549, Remotion (company, with its own licence terms).
- Problem: frame-accurate choreography and video rendering, if the spec's Remotion Player is approved.
- Why chosen: spec §07.1, §15.3 require the Remotion Player; my-video is a scaffold only.
- Execution method: none. No node_modules.
- Artifact: `my-video/package.json:2-24` (UNLICENSED, private); `my-video/src/Composition.tsx` (unmodified template: MyComp, 1280x720, 30 fps, 60 frames, renders null).
- Verification: none.
- Observed result: scaffold only.
- Limitations: Remotion licence terms for company use are UNVERIFIED here; check the official page or `remotion-license` before any use in a commercial or company context. my-video is UNLICENSED and internal only; do not import it into my-deck.
- Evidence IDs: EV-D10-010, EV-D10-011, EV-D10-026.
- Status: PLANNED (scaffold present, not installed).

### B4. @remotion/player (requires approved dependency exception)
- Name / source: Remotion Player, Remotion (same licence terms as B3).
- Problem: frame-accurate composition inside an Open Slide page.
- Why chosen: required by spec §07.1 and §15.3. Conflicts with my-deck CLAUDE.md "do not add dependencies".
- Execution method: none. Not in any package.json.
- Artifact: none.
- Verification: React compatibility with my-deck and my-video not verified; no docs fetched.
- Observed result: absent from all package.json files.
- Limitations: needs a human decision before storyboard gate. If approved, pin the same React major and minor as my-deck.
- Evidence IDs: EV-D10-012, EV-D10-014, EV-D10-026.
- Status: PLANNED (human decision pending).

### B5. Motion (motiondivision)
- Name / source: `motion`, motiondivision. Licence UNVERIFIED.
- Problem: component transitions the spec requires.
- Why chosen: spec requires it; D10 recommends skipping it unless CSS/SVG cannot do the interaction.
- Execution method: none. Absent from all package.json files.
- Artifact: none.
- Verification: none.
- Observed result: not installed.
- Limitations: conflicts with the no-new-dependencies rule; licence to check before any addition.
- Evidence IDs: EV-D10-013, EV-D10-026 (spec requirement). Recommendation that native Open Slide transitions cover page-level motion is in D10 section 2 (not an evidence row).
- Status: PLANNED (not recommended by default).

### B6. CSS keyframes, SVG, and Open Slide native transitions (SlideTransition, MorphElement)
- Name / source: web standards plus @open-slide/core primitives.
- Problem: in-page motion and page transitions without new dependencies.
- Why chosen: D10 recommended default; matches CLAUDE.md dependency rule.
- Execution method: the getting-started example uses this pattern (`gs-rise`, `gs-type`, `ve-cursor` keyframes; `data-still`; reduced-motion guard).
- Artifact: example page (lines 1-1000 read).
- Verification: none run.
- Observed result: pattern present only in the example.
- Limitations: the example palette and "Q2 Launch" content are placeholders, not LastMile identity.
- Evidence IDs: EV-D10-008, EV-D10-009.
- Status: PLANNED (default recommendation).

### B7. visual-explainer v0.16.0 (nico bailon, MIT)
- Name / source: visual-explainer, MIT, Copyright 2025 Nico Bailon. Nested clone in the presentation workspace (shallow).
- Problem: authoring-time HTML diagram and metric drafts; optional PPTX and MP4 export.
- Why chosen: D10 recommends it as an authoring-time tool; MIT permits reuse with attribution.
- Execution method: clone present; no code run (templates, pptx, video, eval harness not executed).
- Artifact: `plugins/visual-explainer/templates/*.html`, `pptx/export.mjs`, `video/render.mjs`, `mcp/server.mjs`.
- Verification: none.
- Observed result: documented outputs; references include slides.md (heading scan only).
- Limitations: `kit/vendor/pele.mjs` is under a separate PELE-LICENSE, not reviewed; clone is shallow. Output is standalone HTML, so SVG must be ported manually (no runtime dependency).
- Evidence IDs: EV-D10-018, EV-D10-019, EV-D10-020, EV-D10-021, EV-D10-022.
- Status: INSTALLED (clone); PLANNED for use; UNVERIFIED for output.

### B8. anything2explainer (PolyForm Noncommercial 1.0.0)
- Name / source: anything2explainer, Copyright 2026 (author named in the LICENSE Required Notice; not reproduced here). PolyForm Noncommercial 1.0.0 with Required Notice.
- Problem: motion vocabulary and QC thresholds for explainer videos.
- Why chosen: concepts only (D-04). Spec §23 says review licence before reuse, otherwise reimplement from concepts.
- Execution method: none. Reference only.
- Artifact: local clone at `anything2explainer/` (HEAD 3bb0679f, 215 tracked files, working tree clean) with SKILL.md, LICENSE, README, examples/contrast, examples/rag, CITATION.cff, scripts/, reference/ (11 tracked files) and template/ (62 tracked files, including template/public/fonts/*.ttf and fonts/LICENSE.md). Correction (D16, M7): the earlier 'reference/, template/, scripts/ absent' statement was wrong; all three folders are present. The clone is git-ignored in the deck repo and not redistributed.
- Verification: LICENSE text read; folder presence re-checked in D16 with Glob and `git ls-files` (read-only).
- Observed result: SKILL.md documents QC thresholds (main subject at least 170 px; at most 2 sweep-light moments per deck; 30-45 frame holds; subtitle budget).
- Limitations: no code may be copied. Because template/ and reference/ are present, the AC27 similarity check must cover them. Commercial use needs author authorization; whether an interview submission counts as noncommercial is a human question. Output videos belong to their creators. Fonts under template/public/fonts are OFL 1.1 (present, not redistributed).
- Evidence IDs: EV-D10-015, EV-D10-016, EV-D10-017 (corrected), EV-D10-027.
- Status: VERIFIED (licence text; folder presence after correction); reference only, not a dependency.

### B9. Playwright (QA tool)
- Name / source: Playwright, required by spec §07.1 and §21 AC24.
- Problem: visual QA and possibly PDF backup.
- Why chosen: spec requirement; visual-explainer lists playwright-core as an optional peer.
- Execution method: none. Absent from both package.json files.
- Artifact: none.
- Verification: none.
- Observed result: not installed.
- Limitations: the PDF backup tool is not chosen (spec G08, G09).
- Evidence IDs: EV-D10-029.
- Status: PLANNED.

### B10. Fonts
- Name / source: Geist (used in the getting-started example); anything2explainer fonts (OFL 1.1, not in the clone).
- Problem: typography for the deck.
- Why chosen: example uses Geist; spec identity source DESIGN.md absent in the presentation repo.
- Execution method: none.
- Artifact: example page font references (lines 14-23).
- Verification: none.
- Observed result: placeholder choice only.
- Limitations: Geist licence not read in this audit (UNVERIFIED in this registry). DESIGN.md (spec §15.1) must come from lastmile-br (its DESIGN.md) or be created.
- Evidence IDs: EV-D10-009, EV-D10-028.
- Status: UNVERIFIED (licence); PLANNED (use).

### B11. Model routing for presentation build agents
- Name / source: docs/prompts (slide_build.md, slide-build-v2.md, code-workflow.md).
- Problem: which model runs Motion and Frontend work.
- Why chosen: spec §17.2 (routing preferences).
- Execution method: not run.
- Artifact: the three files.
- Verification: none.
- Observed result: slide_build.md assigns Motion/Frontend to Haiku (lines 1228-1229); slide-build-v2.md assigns sonnet (same lines); code-workflow.md assigns Motion Sonnet, Frontend Sonnet.
- Limitations: unresolved contradiction; authoritative source not chosen.
- Evidence IDs: EV-D10-023, EV-D10-024, EV-D10-025.
- Status: PLANNED (contradictory).

### B12. Claude Code / agent use for the presentation repo
- Name / source: not established.
- Problem: building the deck with agents.
- Why chosen: not recorded.
- Execution method: my-deck has `.claude/skills` and `.agents/skills`; provenance and commit trailers not inspected for the presentation repo.
- Artifact: presentation-side skills (my-deck, my-video) not inspected by D14.
- Verification: none.
- Observed result: no evidence of execution in the repo.
- Limitations: do not state AI use of the deck until the commit history exists.
- Evidence IDs: D14 section 8 (gap: presentation repo's own skills not inspected); EV-D09-016 (no RTK, Caveman or Oxide refs in presentation repo).
- Status: UNVERIFIED.

### B13. RTK and Caveman in the presentation repo
- Name / source: none in the presentation repo.
- Problem: n/a.
- Why chosen: not applied to this repo.
- Execution method: none.
- Artifact: `git grep` for rtk, caveman, context-mode, oxide returned no matches (tracked files only).
- Verification: VERIFIED absence in tracked files.
- Observed result: none.
- Limitations: the RTK figures in section A5 come from lastmile-br and the global machine, not the deck.
- Evidence IDs: EV-D09-016.
- Status: UNVERIFIED for deck use (none found).

---

## C. Open items for the candidate
1. Confirm whether Codex, Oxide, and the global RTK hook were run; the local gain warning says no hook is installed.
2. Confirm whether context-mode is used anywhere. Current status: no evidence.
3. Confirm the 71 research skills in section A12 were used or only installed.
4. Decide on the @remotion/player and motion exception (B4, B5).
5. Resolve the model routing contradiction (B11).
6. Decide whether SDD ledger evidence (A9) may be cited on stage.

## D. Not in scope of this registry
- Presentation-side skills provided by the orchestration environment (for example the my-deck and my-video skill sets) are listed in D10 by name only. Their use, provenance and status are UNVERIFIED here.
- Data and evaluation tooling (dataset validator, DeepEval, NeMo, Pandera) is covered by D06 and is not repeated here.
