# Evidence registry (S02)

`registry.yaml` consolidates every `EV-*` record from the discovery reports `docs/discovery/D01.md` to `D15.md` (presentation repo, HEAD 4f82f03) and the research re-baseline `D16.md` (lastmile-research 85c5840..ac99292). It also holds the research re-baseline `D17.md` (lastmile-research ac99292..b828c4e) and the app-harness result rows `EV-EVAL-*` built from `evaluation/results/`. It holds 575 records (475 from D01-D15, 19 from D16, 12 from D17, 69 EV-EVAL) and 575 unique IDs. Each ID is kept as written by its report, so the report references still resolve. The registry adds no new measurement and no new claim beyond the D16 rows, which are provisional research results with their own labels. See the CHANGELOG at the bottom of this file for the in-place corrections.

## Record format

Each line is one YAML flow mapping with these keys, in this order:

| Key | Meaning |
|---|---|
| `id` | Stable ID from the discovery report (`EV-Dxx-nnn`; `-1xx`/`-2xx` blocks for D12 are kept as written) |
| `claim` | One-sentence statement of what the record asserts (English paraphrase) |
| `class` | One of the seven classes below |
| `repo` | Source repo key (see table) or `external-book-pdf`, `local-machine`, `analyst-machine` |
| `commit` | Commit SHA (short) that the evidence was read from; `n/a` when none applies |
| `locator` | File path plus line or section, or the command/query used |
| `method` | How the record was obtained (static read, grep, git log, recorded artefact read, pytest collect-only, PDF text read, ...) |
| `status` | Verification status and key caveat as recorded at discovery time |
| `metric` | Value, or `unavailable` when the metric is missing; `n/a` when the record has no metric |
| `unit` | Unit of `metric` |
| `limitations` | Known limits and contradictions |
| `license` | Licence of the underlying source when one is stated or checked; `n/a` for repo code claims |
| `dup_of` | Optional. Present only when the same claim is restated in another record (see Dedupe) |
| `superseded_by` | Optional (added D16). The ID of the record that now replaces this one. The old record is kept, never deleted; its `status` keeps the original text |
| `supersedes` | Optional (added D16). Present on the newer record; lists what it replaces or corrects |
| `note` | Optional (added G03-review-2). Free-text supersede or correction note on an older record that is only partly superseded |
| `domain` | Optional (added task 1.3). Explicit domain tag (APP, RESEARCH, DATASET, EVAL, V2). Present only where the derivation rule below is ambiguous; all EV-EVAL rows carry `domain: EVAL` |

Rule for metrics: a missing measurement is `unavailable`, never `0`. `0` appears only where a recorded count or absence search produced zero matches, and the `status` field says so.

## Source repo keys

| Key in `repo` | Commit used | Notes |
|---|---|---|
| `lastmile-br` | `264e77f` | Existing app. Ancestor `327e319` is cited in D12 |
| `lastmile-research` | `b828c4e` (HEAD, D17; 19 commits after ac99292; dataset files and provisional results blob-identical, evaluator/validator code moved, EV-D17-007). D16 rows pin `ac99292`; their line locators into moved files carry a `[D17 re-anchor ...]` note. Before D17: `ac99292` (HEAD, D16). Records from D05-D07 were read at `85c5840`; D16 re-check shows no existing file changed since then (4 files added), so they still hold | Research, data and metrics. Working-tree uncommitted edits are called out per record (`docs/superpowers/*`). The committed provisional DeepEval artefacts are from commit `7de7a40` onward (EV-D16-*) |
| `lastmile-br-presentation` | `4f82f03` (records D01-D15); `015a056` (deck repo committed, D-08); EV-EVAL rows pin the deck commit recorded in each run's `B0x.meta.json` (`1be4879` for B01/B02, `a8e67d7` for B03; tree dirty at run time) | This repo. Records D01-D15 pin to `4f82f03`; D16 records pin to the research repo, not to a deck commit |
| `lastmile-br-v2` | `2adc1bb` | Remote-only planned repo, read via `gh api` |
| `oxide` | `b3ba24160f2a` / `11da733470bc` / `660eabaeaeea` | Remote-only dev tooling, read via `gh api` |
| `anything2explainer` | `3bb0679f` | Local clone, PolyForm Noncommercial. Folders reference/ and template/ are present (corrected in D16, EV-D10-017); git-ignored in the deck repo, not redistributed (D-04) |
| `visual-explainer` | `916b2121` | Local shallow clone, MIT |
| `external-book-pdf` | n/a | Three draft books read as PDF text: AI-Native SE (D11), Architecture as Code (D12), AI evaluation book (D13) |
| `local-machine` | n/a | Local tool output (`rtk gain`, `rtk --version`) |
| `analyst-machine` | n/a | Local HF cache outside the repo |

## Domain derivation rule (task 1.3)

Every record maps to one slide domain tag. The tag is derived from `repo` unless the record has an explicit `domain` field, which wins.

| `repo` (or ID) | Domain |
|---|---|
| `lastmile-br` | APP |
| `lastmile-research`, `external-book-pdf` | RESEARCH, except rows about generated data files under `dataset/` (synthetic reports, scenarios, golden cases as data), which are DATASET |
| `lastmile-br` rows about the synthetic data pipeline or seed files | DATASET |
| `lastmile-br-presentation` with ID `EV-EVAL-*` | EVAL |
| `lastmile-br-v2` | V2 |
| `lastmile-br-presentation` (other), `oxide`, `anything2explainer`, `visual-explainer`, `local-machine`, `analyst-machine` | tooling or method; no product domain. Use the scene's domain or set `domain` explicitly |

Ambiguous rows (research rows about `dataset/` files, app rows about synthetic data) must carry an explicit `domain` field before a slide uses them. All EV-EVAL rows carry `domain: EVAL`.

## EV-EVAL rows (app harness results, N2)

ID scheme: `EV-EVAL-<B01|B02|B03>-<metric>-<all|dev|heldout>`. Metrics: `pass` (pass_rate, relaxed), `exact` (answer_exact_match), `abstain` (abstain_correct), `block` (block_correct_strict), `falseanswer` (false_answer_rate), `pii` (pii_leak_to_model; B02/B03 only), `p50` (latency_p50_ms), `branches` (branch counts). Each row: class MEASURED, repo `lastmile-br-presentation`, commit from `B0x.meta.json`, locator = `summary.json` key + per-case `B0x.jsonl` + `B0x.meta.json`, `method` holds n, k, Wilson 95% CI (recomputed, matches `summary.json`), dataset sha256 `e3801534…89cd` and `run_id`; `metric` is `k/n`. GS-APP v0.1 was reviewed and approved by the user on 2026-12-14 (D-10, `evaluation/golden/review.md`); the file sha256 is unchanged from the run. Metrics whose value is null (B01 PII: no model) have no row. `block` for B01/B02 is a structural zero (no guardrail).

## Classes

Seven classes, in the order the task defines them. A record carries exactly one class.

- **IMPLEMENTED**: code, config or a declaration exists at the stated commit and locator. It has not been executed unless the status says so. Absence findings also use this class when they come from a stated search (grep, glob, `git ls-files`), with `status` saying "absence".
- **VERIFIED**: discovery itself ran the check at the time of discovery (collect-only, validator, unittest, `git merge-base`, `gh api`, recorded check file read, or a grep with a stated result). Records of human approvals and contradictions confirmed by reading code are also VERIFIED. A cache, artefact or ledger that only proves a past run is VERIFIED for existence, and the `status` says it proves no pass or fail.
- **MEASURED**: a numeric value taken from a recorded artefact, dataset snapshot, published survey table, or a local count. Not re-run by discovery unless the status says so. The source of the number is in `locator`.
- **RESEARCH**: a claim from research material, an external book, a brief, or a repo research document. It is evidence of what the source says, not of the product or the data.
- **SIMULATED**: a value or output that comes from synthetic or simulated data, including invented scenario rules and fictional observations. It must never be presented as an observed fact.
- **PROPOSED**: a plan, spec, PRD, target, requirement or recommendation that is not implemented, or a spec requirement whose target is unmet.
- **UNVERIFIED**: a claim with no checkable artefact at the stated commit, a documentary claim that conflicts with other evidence, a claim tied to an uncommitted working tree, or a metric that does not exist (`metric: unavailable`).

Any claim that is not a registry record must not be shown on a slide as evidence.

## Normalisation applied to discovery labels

The discovery reports used some labels outside the seven classes. Each was mapped as follows. The original wording is kept in `status`.

| Discovery label | Mapped to | Records |
|---|---|---|
| `SYNTHETIC` | SIMULATED | EV-D04-021 (chat generation) |
| `DERIVED`, `DERIVED_SPEED`, `ARTIFACT`, `ARTIFACT (IMPLEMENTED)`, `ARTIFACT (EXECUTED)`, `ARTIFACT (human decision)` | IMPLEMENTED (file or derivation exists) | EV-D04-014, -048, -049, -050; EV-D14-019, -020, -025, -028 |
| `SPEC`, `SPEC (requirement)`, `IMPLEMENTED (spec)`, `SPEC + IMPLEMENTED (absence)` | PROPOSED (requirement not met or spec only) | EV-D10-026, -027, -028, -029; EV-D12-201 to -204 |
| `PLANNED-CHECKED (not evidence)` | UNVERIFIED (checkbox is not evidence) | EV-D06-015 |
| `CONTRADICTED by code` | VERIFIED (the contradiction was checked by reading the code) | EV-D06-026 |
| `UNAVAILABLE` | UNVERIFIED with `metric: unavailable` | EV-D07-007 |
| `MEASURED (ANP) com calculo`, `MEASURED (operator source)`, `MEASURED (amostral)` | MEASURED | EV-D05-012, -022 |
| `IMPLEMENTED (metadata)`, `IMPLEMENTED (concordance)`, `IMPLEMENTED (declaration)` | IMPLEMENTED | EV-D01-021, EV-D06-017 etc. |
| `RESEARCH/IMPLEMENTED (config doc)` | RESEARCH | EV-D09-007 |
| `RESEARCH (absence)` | RESEARCH | EV-D11-023 |
| `unavailable` (discovery D01-036) | UNVERIFIED with `metric: unavailable` | EV-D01-036 |

One reclassification beyond labels: **EV-D01-022** (seed counts) was labelled SIMULATED in D01. It is kept as IMPLEMENTED because the counts are facts about seed files, not simulated outputs. The `status` field records the original label.

## Dedupe policy

- No record was deleted. Discovery reports cite their own IDs, so removing one would break those references.
- Where two records restate the same claim, the later one carries `dup_of` pointing at the canonical ID. The canonical record is the one with the primary source or the stronger class.
- Restatements carrying `dup_of`:

| Record | `dup_of` | Claim |
|---|---|---|
| EV-D02-003 | EV-D01-028 | Qwen enabled by default in mock_api |
| EV-D03-011 | EV-D02-033 | Documented real Qwen run |
| EV-D04-052 | EV-D02-040 | Pipeline has no LLM |
| EV-D07-024 | EV-D05-001 | 32.0% multi-app couriers |
| EV-D07-031 | EV-D06-009 | Golden cases approved 2026-12-14 |
| EV-D07-032 | EV-D06-013 | Uncommitted DeepEval numbers |
| EV-D12-101 | EV-D01-001 | ADL declares modular_monolith |
| EV-D13-023 | EV-D06-009 | 20 golden cases approved |
| EV-D13-024 | EV-D06-014 | G-Eval blocked |
| EV-D14-028 | EV-D06-009 | Approval commits |
| EV-D14-031 | EV-D09-007 | AGENTS.md says rtk is global (contradiction, related record) |
| EV-D15-017 | EV-D01-004 | Demo reset gated by env |
| EV-D15-019 | EV-D01-010 | Mock bearer auth |
| EV-D15-023 | EV-D01-027 | Mock assistant keyword rules |

- Near-duplicates kept without `dup_of` because they carry different detail: EV-D01-028 vs EV-D02-004 (code vs README); EV-D05-002 vs EV-D05-013 (different universes); EV-D06-013 vs EV-D06-014; EV-D15-010 vs EV-D15-011; EV-D04-021 vs EV-D02-040 (same topic, more detail on the chat generator).

## Conflicts that affect the deck

These contradictions are recorded in the referenced records and must be resolved before a slide uses the claim.

- Qwen default-on (EV-D01-028, EV-D02-003) vs opt-in in README (EV-D02-004). Also the mock_api keyword-only statement (EV-D01-027, EV-D15-023).
- Documented real Qwen run with no log (EV-D02-033, EV-D03-011). Keyword rules give the same answer, so model attribution is not shown.
- Synthetic GPS is two events per delivery, not a trajectory (EV-D04-017).
- Dataset versioning: "published v2" is prose only (EV-D04-029).
- Golden-set size: 60 (EV-D13-022, prompt) vs 20 approved (EV-D13-023, EV-D06-009).
- Golden-set review status: RESOLVED by D17. Approval of the 20 research cases is recorded in the case files and commit bc7de86 (EV-D17-003); the "0 approved, 20 pending" header of provisional-results.md is stale. EV-D16-011 is `superseded_by: EV-D17-003`.
- Courier-report provenance: spec/plan text says Qwen3 8B, `reports.jsonl` says 100/100 llama3.2:3b (EV-D17-008, UNVERIFIED). Do not claim Qwen3 for any report until the user confirms.
- DeepEval numbers (EV-D06-013, EV-D07-032) were uncommitted at 85c5840 and are now superseded by committed PROVISIONAL artefacts at ac99292 (EV-D16-003/-004). The committed run does not reproduce the HEAD harness (EV-D16-012: predates 15379cb and ac99292; generation metadata missing; GOLD-004 would fail the HEAD schema). Use only with the PROVISIONAL label, research pipeline, llama3.2:3b, held-out contaminated.
- Model override: the script default is qwen3:8b; the reported run used llama3.2:3b through an env override that is not recorded (EV-D16-006).
- LLM judge: none. The metric is deterministic. The installed judge glm-4.7-flash returned empty or invalid JSON (EV-D16-009). Never say "LLM judge" on a slide.
- Research anchor: HEAD is b828c4e (D17). Data and provisional results are unchanged since ac99292/85c5840, but evaluator, validator and test files moved; line locators into those files are valid only at their pinned commit (see `[D17 re-anchor]` notes).
- PNAD 376 thousand: the source wording is "incluindo principal/secundario" (main and secondary job, 249 thousand in Sudeste). EV-D05-013 is now RESEARCH (secondary citation from a brief; M6). Do not write "todos os papeis".
- Reward rule: synthetic S05 makes all deliveries eligible (EV-D07-013), contrary to the targeted rule recommended in the reward program (EV-D07-014).
- Unproductive time per shift (EV-D07-027) vs per delivery in Q11.2.
- Motion/Frontend model: Haiku vs sonnet (EV-D10-024). Remotion and motion dependency rules conflict with the spec (EV-D10-004 vs EV-D10-026).
- Architecture diagram scope (EV-D12-113) vs ADL (EV-D12-101).
- LaDe licence: Apache-2.0 card vs CC BY-NC 4.0 paper (EV-D05-018). Meituan CC BY-NC (EV-D05-017). Delivery Center licence pending (EV-D05-015, EV-D07-026).
- Port 8000 shared by two APIs (EV-D15-020, EV-D15-016), uvicorn pin conflict (EV-D15-025), fastapi pin conflict (EV-D02-036).

## Gaps (no record exists)

- No measured assistant quality inside the app repos (EV-D02-044, EV-D03-015, EV-D01-036). The deck's own harness now measures it on GS-APP (EV-EVAL-*), one run per variant; token counts and peak RSS remain `unavailable`.
- Committed research results exist only as PROVISIONAL research-pipeline artefacts (EV-D16-003 to -019). No app-level evaluation exists; the research set is not the app's fact-ID task (EV-D16-018). No semantic judge result (EV-D16-009). No judge TPR/TNR, kappa or bootstrap CI for LastMile (EV-D13-024, -026, -027).
- No re-run of the provisional harness at HEAD ac99292 and no passing unit-test record (EV-D16-012, EV-D16-016).
- No courier retention or D30 baseline in any repo (EV-D07-018). D30 is PROPOSED protocol only (EV-D07-001).
- No contribution margin estimate (EV-D07-007).
- No test pass/fail record at HEAD 264e77f. Collection counts only (EV-D03-004). Architecture tests and conformance tests are UNVERIFIED for pass status (EV-D12-106).
- No V2 design material. V2 is PROPOSED at most (EV-D08-004 to -010).
- No context-mode evidence anywhere (EV-D09-014).
- Full Qwen run log, latency and token counts are absent (EV-D02-033, EV-D02-044).
- Frame embedding of the running Next app is not tested (EV-D15-038). Served headers were not observed.
- Licences for Kaggle dataset (EV-D04-002/-003), Cebrap, UserSim, iFood portal, Weni, Foxy Burger, Google Open Buildings and Remotion/motion are not confirmed (EV-D05-021, EV-D07-026, EV-D10-010/-020).

## How to use

- Cite a record by ID in the deck's speaker notes or appendix. The ID must match a line in `registry.yaml`.
- Show `class` next to any figure on a slide. A `SIMULATED`, `PROPOSED` or `UNVERIFIED` record must not appear as a result.
- For a `MEASURED` figure, cite the locator (file path) and the commit. Do not restate the number without the snapshot date.
- For `metric: unavailable`, show "unavailable". Do not show `0` or a blank.
- Do not add records by hand. A new finding needs a new discovery pass with its own ID.

## CHANGELOG

### 2026-12-14 - D16 re-baseline and G03 fixes M1, M6, M7 (evidence registry task F1)

- **Added** EV-D16-001 to EV-D16-019 from `docs/discovery/D16.md`. Research pin moved 85c5840 to ac99292 (6 commits, 4 files added, 2021 insertions, 0 deletions). All provisional DeepEval numbers are PROVISIONAL, research pipeline, llama3.2:3b, held-out contaminated. Never app quality, never an LLM judge.
- **Corrected EV-D10-017 (M7).** The earlier claim "reference/ and template/ are absent in the clone" was wrong. At anything2explainer 3bb0679f both folders exist: 73 tracked files (reference/ 11, template/ 62), 215 tracked files in total, working tree clean. The original text is kept in `status`. Class stays VERIFIED after the re-check. EV-D10-016 limitations corrected to match.
- **Reclassified EV-D05-013 (M6).** MEASURED to RESEARCH. The only source is `02-perdas-dos-entregadores/report.md` line 23, which quotes PNAD; the PNAD table was not opened. Wording fixed to the source: 376 thousand, "incluindo principal/secundario" (main and secondary job), 249 thousand in Sudeste. Deck slides must use the RESEARCH badge and must not write "todos os papeis".
- **Corrected EV-D05-002 limitation.** The 376 thousand figure is not attributed to Q02; it is the PNAD figure in EV-D05-013.
- **Added conflict notes** (class unchanged): EV-D06-009 vs EV-D16-011 (review status).
- **Superseded, kept in place** (`superseded_by`): EV-D06-013 and EV-D07-032 to EV-D16-003 (numbers now committed as provisional artefacts); EV-D06-014 to EV-D16-009 (judge blocked, now with a smoke-run record).
- **Research anchor declared:** lastmile-research HEAD ac99292. Records read at 85c5840 remain valid, because D16 finds no existing file changed. Presentation repo commit anchor 015a056 (D-08).
- **Caveman / context-mode mapping (M6) checked:** Caveman = EV-D09-012 and EV-D09-013; context-mode = EV-D09-014 (absence). Already correct in `skills-registry.md`; no change needed.
- **skills-registry.md:** B8 anything2explainer corrected (folders present, fonts present); header updated with the new anchors.
- **Counts:** 475 to 494 records, 494 unique IDs, no record deleted.

Open items, not changed here:
1. EV-D05-001, -002, -003 and -014 are also MEASURED from a brief quoting a published table (same class question as EV-D05-013). Human decision.
2. EV-D16-011: dataset review status conflict. User must confirm before gold labels are called human-approved.
3. EV-D16-016: unit tests not run. EV-D16-012: committed provisional JSON does not reproduce HEAD. A re-run at ac99292 is needed for any HEAD-consistent number.
4. EV-D16-006: script default model qwen3:8b; the reported run used llama3.2:3b through an unrecorded env override.
5. Propagation of the EV-D10-017 correction to ADR 0005, THIRD_PARTY_LICENSES.md and the storyboard (M6 labels) belongs to the other G03 fix tasks.

### 2026-12-14 - G03-review-2 fixes (N2, n1, n6, n7, tasks 1.3, D17)

- **Added** 69 EV-EVAL rows (app harness B01-B03 on GS-APP v0.1; pass, exact, abstain, block, falseanswer, pii, p50 per all/dev/heldout; branches per split). Values from `evaluation/results/summary.json`, Wilson 95% CI recomputed and matched, run_id from `B0x.meta.json`. GS-APP reviewed by the user 2026-12-14 (D-10).
- **Added** EV-D17-001 to EV-D17-012 from `docs/discovery/D17.md` (research re-baseline to b828c4e), including EV-D17-008 (Qwen3 vs llama3.2 courier-report provenance conflict, UNVERIFIED).
- **Re-anchored** moved research locators (D17 section 4): EV-D16-005/-006/-007/-009/-010/-012/-014/-016/-018, EV-D06-002/-003/-004/-010/-019/-026, em-dash path EV-D06-005/-006, EV-D13-022/-025, bare names EV-D05-020, EV-D07-029, EV-D07-032, EV-D13-023, changed specs EV-D06-013/-014/-015. Original text kept; note appended to `locator`.
- **Superseded** EV-D16-011 by EV-D17-003. Supersede notes on EV-D06-012 and EV-D13-026.
- **Corrected** EV-D05-024 locator to lines 12-13 (G03 m2 / n7).
- **Documented** the domain-derivation rule and the optional `domain` and `note` fields.
- **Counts:** 494 to 575 records, 575 unique IDs, no record deleted.
