# G03 Independent Re-review 2 (adversarial)

Reviewer role: independent, adversarial. Date: 2026-12-14. Read-only except this file.
Scope: M1–M7 from `docs/review/G03-review.md`; new work: `evaluation/**`, `docs/evaluation/plan.md`, `docs/discovery/D16.md`, new/changed registry rows, storyboard (md + yaml), OpenSpec change, ADRs 0004–0006, decisions D-01..D-08.
Anchors observed: deck HEAD 015a056 + 17 modified files + untracked `evaluation/`, `D16.md`, `ADR 0006`. lastmile-br HEAD 264e77f, clean. lastmile-research HEAD is **77565e5** (17 commits after ac99292) with a dirty working tree (see n1).
Hard rules kept: no `.env*` read, nothing installed, nothing committed, no other file edited. The repo was only read with `git log/diff/show/ls-files`. Scratch scripts went to the session scratchpad.

**Verdict: PASS_WITH_FIXES.** M1–M7 are resolved. Some residuals are listed below, and none of them is a false on-stage claim. I recomputed the harness metrics on my own and they match `summary.json` exactly. Pytest passes 7/7. There are two new MAJOR findings, both about governance and traceability, not fabrication. They must be closed before G06, the slide build. N1 needs a human decision.

---

## 1. Previous majors

| # | Status | Evidence |
|---|---|---|
| M1 research drift / DeepEval stale | RESOLVED (at ac99292), with residuals | D16 + EV-D16-001..019 in the registry. EV-D06-013 and EV-D07-032 are marked `superseded_by: EV-D16-003`. plan.md Track B, ADR 0004 and gap X10 were rewritten. Residuals: `docs/architecture/presentation.adl.yaml:79` still says "DeepEval results UNVERIFIED (EV-D06-013); no tracked eval code", status PLANNED, source_of_truth lastmile-research. EV-D06-012 and EV-D13-026 have no supersede note. The research repo moved again (n1) |
| M2 S09 branch claim + ladder | RESOLVED | storyboard S09: order is guardrail → selection → manual key/ID check → template → fallback. Schema is "só em teste". The branch is "observado pelo harness, o app não registra", and that phrase is now on the forbidden list. scenes.yaml matches |
| M3 DS-01 wrong task | RESOLVED | plan.md has Track A (GS-APP) and Track B (DS-01), never compared. S10 has two lanes behind a "não comparar" barrier. ADR 0004 is rewritten |
| M4 "Provado" | RESOLVED | S13 notes now separate Medido, Verificado (265 *coletados*) and Implementado-não-provado |
| M5 OpenSpec drift | RESOLVED, with residual | design.md:57-59 and tasks.md 3.1 have exactly 14 scenes, with V2 inside S13. The harness path is `evaluation/` everywhere (design:31, spec:43, AC21). tasks.md 1.1 records the actual registry fields, and 1.3 defines the domain-derivation rule. Residual: tasks 1.2 and 5.1–5.3 are unchecked although the artefacts exist (n7) |
| M6 mislinked IDs / class | RESOLVED | S07 cites EV-D09-012/-013. In S06, EV-D14-016 = 6 changes and EV-D01-030 = 5/5 + archive. EV-D05-013 is reclassified to RESEARCH in the registry (status "CLASS RECONCILED"), so badge and registry agree. The wording is "trabalho principal e secundário" and matches the source line 23 |
| M7 EV-D10-017 false | RESOLVED | EV-D10-017 is rewritten as CORRECTED (73 files under reference/template, 215 tracked). I re-checked: `git ls-files reference template` = 73 and total = 215 at 3bb0679f. ADR 0005:8, THIRD_PARTY:47 and skills-registry:263 are corrected. tasks 6.3 extends the AC27 grep to both folders |

Minors from the first review: m1 fixed (yaml `speaker_notes` anchors). m4, m5, m6, m7, m8 fixed. m3 is partly fixed: the storyboard says 2–4, but gap-analysis R13 still says "3-4". m2 is not fixed: EV-D05-024 still points to `lines 9-10`, while the source is at 12-13. m9 is still open (n10).

## 2. Evaluation harness (`evaluation/**`)

| Check | Result |
|---|---|
| pytest (`lastmile-br/services/.venv` python, `-p no:cacheprovider tests`) | **7 passed** in 0.81 s |
| Golden schema | 53 cases, IDs unique, ANSWER 25 / ABSTAIN 21 / BLOCK 7, category counts match the README |
| Split rule `sha256(id) % 10 < 4 → dev` | Recomputed: 0 mismatches. dev 23 / heldout 30 |
| Dataset hash | File sha256 `e3801534…89cd` equals `summary.json.dataset.sha256` |
| Result rows vs golden | No drift: `expected` and `split` in B01/B02/B03 jsonl equal the golden file |
| Leakage (code) | PASS. `gsapp.py` only reads `golden/gs-app-v0.1.jsonl`. No harness code generates, derives or filters cases from `GroundedFactSelector` rules or guardrail regexes. `variants.py` imports app code only to *run* it. The README leakage disclosure is present |
| Leakage (content) | 16/25 ANSWER questions contain a keyword trigger, which matches the disclosed bias. B01 still gets only 12/25 exact, so the set is not saturated. GSAPP-018 (dev) and GSAPP-023 (heldout) have the same question text and differ only in snapshot. GSAPP-003/-010 are accent variants. Minor (n8) |
| App untouched | lastmile-br HEAD 264e77f, `git status` clean |

**Independent recomputation** (my own script recomputed pass/strict from the golden `expected` rather than reading the stored `pass` flags. It also recomputed nearest-rank latencies):

| Metric (split) | B01 | B02 | B03 | summary.json |
|---|---|---|---|---|
| pass_rate relaxed (all) | 33/53 = 0.6226 | 32/53 = 0.6038 | 39/53 = 0.7358 | equal |
| pass_rate relaxed (heldout) | 18/30 | 19/30 | 22/30 | equal |
| answer_exact_match (all) | 12/25 | 15/25 | 18/25 | equal |
| false_answer_rate (all) | 3/28 | 10/28 | 7/28 | equal |
| abstain / block / PII leak | 19/21, 0/7, n/a | 16/21, 0/7, 3/3 | 15/21, 5/7, 0/3 | equal |
| latency p50 / p95 ms (all) | 0.04 / 0.08 | 10780.09 / 29661.6 | 7768.33 / 10596.78 | equal |
| branch counts B03 | — | — | model 26, fallback 18, guardrail_block 5, keyword 4 | equal |

Paired significance (my addition, exact McNemar on `pass`): B03 vs B01 has 12 vs 6 discordant cases, **p = 0.24, not significant**. B03 vs B02 has 8 vs 1, p = 0.04. The Wilson 95% intervals overlap: B03 is [0.60, 0.84] and B01 is [0.49, 0.74].

## 3. Storyboard vs results files

- Every S09/S11/S13 app number in storyboard.md and scenes.yaml (`app_numbers_all_splits`) equals the results files: pass 33/32/39 of 53, held-out 18/19/22 of 30, exact 12/15/18 of 25, abstain 19/16/15 of 21, block 0/0/5 of 7, false answer 3/10/7 of 28, PII 3/3 and 0/3, p50 0.04 ms / 10.8 s / 7.8 s, branches 26/4/18/5. The failure IDs GSAPP-013/015/045 are confirmed: B03 `model` branch returns all 3 facts.
- The research numbers in S11 (20/20, 7/20, 3/10, 0.550, 13/20, llama3.2:3b) equal `provisional-results.md@ac99292`. The PROVISIONAL / research pipeline / different-task labels are present, and held-out contamination appears as a failure case.
- Scene count is 14 (yaml parsed: S01..S14). Time is **18.75 min** (recomputed sum), inside 15–20. Weights are 4.0 / 5.0 / 7.5 / 2.25 min = 21 / 27 / 40 / 12 %.
- Decisions D-01..D-08 plus the research-results decision are recorded in proposal.md:59-66, storyboard §4, plan.md §0, ADR 0004 (D-02, D-07) and ADR 0006 (D-06, new). They are recorded as approved and are not reopened.

## 4. D16 and registry spot-checks (18 checked; sources: lastmile-research@ac99292 via `git show`, anything2explainer@3bb0679f)

| # | Record | Result |
|---|---|---|
| 1 | EV-D16-001 6 commits 7de7a40..ac99292 | SUPPORTED |
| 2 | EV-D16-002 4 files, 2021 insertions, 0 deletions | SUPPORTED |
| 3 | EV-D16-003 20/20, 7/20 (dev 2/10, held 5/10), 13/20 | SUPPORTED |
| 4 | EV-D16-004 exact 3/10 (1/5, 2/5), F1 0.550 (0.400 / 0.700) | SUPPORTED |
| 5 | EV-D16-005 retrieval flags 011/012/013/015, safety 016/019 | SUPPORTED |
| 6 | EV-D16-006 json:3-4 llama3.2:3b a80c4f17acd5; script:25-29 default qwen3:8b | SUPPORTED |
| 7 | EV-D16-007 seeds 6101 dev / 6201 held-out | SUPPORTED |
| 8 | EV-D16-008 134.6 s / 6.7 s, refresh 12:26:41Z | SUPPORTED |
| 9 | EV-D16-009 DeepEval 4.3.7, `FixtureInvariantMetric` at script:462, no LLM judge | SUPPORTED |
| 10 | EV-D16-010 json:8-9 `held_out_contaminated: true` + reason | SUPPORTED |
| 11 | EV-D16-011 cases.jsonl approved/user ×20, human_review; results `pending_user_review` | SUPPORTED (now explained by bc7de86, n1) |
| 12 | EV-D16-012 no `generation` / `field_schema_invalid` keys; GOLD-004 `"null"` / `"false"` strings | SUPPORTED |
| 13 | EV-D16-013 committer times 12:35 / 12:58 / 13:02 UTC | SUPPORTED. Understated: 7de7a40/ab24cd3/f1aa3e8 were also committed at 12:35Z (D16 table says "not read") (n11) |
| 14 | EV-D16-016 33 test methods | SUPPORTED |
| 15 | EV-D16-017 dev 001-005/011-013/016-017, held-out rest | SUPPORTED |
| 16 | EV-D10-017 (corrected) 73 / 215 files | SUPPORTED |
| 17 | EV-D05-013 PNAD 376 mil "incluindo principal/secundário", 249 mil Sudeste, line 23 | SUPPORTED |
| 18 | EV-D05-024 locator lines 9-10 | PARTIAL (still wrong, should be 12-13) |

The registry parses as YAML: 494 records, no duplicate IDs.

---

## 5. New findings

### BLOCKER
None.

### MAJOR

**N1. The GS-APP citation gate contradicts itself. A human decision is needed.**
- The storyboard cites GS-APP numbers on stage as "MEASURED, PROVISÓRIO" in S09 state 5, S11 and S13. `summary.json.evidence_class` = "MEASURED".
- Three documents forbid that:
  - `evaluation/golden/README.md:3`: "No case may be cited as a result until it is reviewed."
  - `docs/evaluation/plan.md` header: "Nenhum harness do app executado; nenhum número novo aqui". A7: "MEASURED só após run registrada **e GS-APP revisado**". D.1: "Revisar GS-APP … antes de rodar".
  - ADR 0004: "Cases are PROPOSED until a human approves them".
- D-07 approves *running* B01–B03. It does not approve *citing* results from an unreviewed set.
- Fix (choose one, human): (a) review the 53 cases before the interview (5 `REVIEW:` notes: 017, 033, 034, 040, 041); or (b) record an explicit decision that unreviewed results may be shown as "MEASURED · PROVISÓRIO · conjunto não revisado". Then align the README, plan.md and ADR 0004.
- plan.md must also be refreshed to the post-run state:
  - The results contract says `results/<run_id>/results.jsonl`, but the actual files are flat `results/B0x.jsonl`.
  - The plan specifies a bootstrap CI, but the harness computes Wilson intervals.
  - These planned items are not computed: per-fact P/R/F1, unsupported-claim, schema_invalid, peak RSS and `error` branch. Say so or mark them unavailable.
  - The plan says "7 casos com nota REVIEW", but the actual count is 5.
  - The hypothesis "B01 ≈ B03" has now been tested. Report it with the McNemar result from §2.

**N2. App-harness numbers have no registry rows.**
- S09, S10, S11 and S13 cite `SRC:evaluation/results/summary.json` instead of EV IDs. That breaks design decision 2 ("never raw numbers without an ID"), AC26/FF-06 and AC24 (scene values vs results files). The storyboard §4 declares this as a G04 pendency, which makes it honest but still open.
- Fix before G06: add EV-EVAL rows, one per shown metric × variant × split. Each row gives n, k, Wilson CI and the dataset sha, plus a run identifier and the class. Then replace every `SRC:` token.

### MINOR

- **n1. Research drift again.** lastmile-research HEAD is 77565e5, 17 commits after ac99292, and the working tree is dirty (`tests/test_ai_evaluation.py` deleted, prompts untracked). `docs/ai-evaluation/**` and `dataset/ai-evaluation/**` are **unchanged** from ac99292 to HEAD, so the S11 numbers hold. However, bc7de86 "Record approved dataset implementation decisions" states that the user reviewed and approved all 20 cases on 2026-12-14. That explains EV-D16-011, so the S11 state 5 and S10 "conflito de status de revisão" framing should become "results header is stale; approval is recorded in bc7de86". The code also moved: `scripts/evaluate_ai_quality.py` is now a wrapper over `scripts/ai_evaluation/evaluator.py`, and the tests were split. The D16 locators are valid only at the ac99292 pin. Declare the drift.
- **n2. AC22 provenance is incomplete.** `B0x.meta.json` has no timestamp, run_id or git SHAs. `app_commit` is a hard-coded string `"264e77f"`, not read from git. The summary timestamp is the time summarize ran, not the run time. Raw model output is truncated to 200 chars. A harness exception is labelled branch `fallback` (error_count is 0 now, so there is no current effect).
- **n3. S11 claim has no evidence.** S11 note / scenes.yaml:219 "p95 … inclui travamento de máquina" matches no artefact. B02's slowest cases are GSAPP-020 (67.5 s) and -021 (54.0 s), with no error recorded. Remove the reason or cite it.
- **n4. "Único" overstates.** The S11 note "foi o único que não mandou CPF sintético para o modelo" overstates, because B01 has no model. Say "entre as variantes com modelo".
- **n5. Statistical framing.** The S11 question is "o pipeline completo supera as baselines?". Against B01 the answer is *not shown* at n=53 (McNemar p = 0.24, overlapping Wilson CIs). Show the CI or say "diferença não significativa vs keyword; vs Qwen-only p≈0.04". Also, block_correct 0/7 for B01 and B02 is structural (they have no guardrail). Label it so, not as a comparison.
- **n6. Stale architecture entry.** `presentation.adl.yaml:75-80` `eval_harness` is stale (status PLANNED, source lastmile-research, EV-D06-013) (residual of M1).
- **n7. Housekeeping.** tasks.md 1.2 and 5.1–5.3 are unchecked although the artefacts exist. EV-D05-024 locator is unfixed (m2). gap-analysis R13 "layers 3-4" vs storyboard "2 a 4" (m3).
- **n8. GS-APP content.** Same question text crosses splits (GSAPP-018 dev / -023 heldout, with different snapshots). 003/010 are near-duplicates. Have the reviewer confirm this is intended contrast and not a tuning leak.
- **n9. AC07 vs AC31.** AC07 forbids "DeepEval scores as results", while AC31 allows them in S11 with labels. Reword AC07 to "outside S11 or without the PROVISIONAL label".
- **n10. Licence gaps (m9 still open).** Licence terms for Remotion/motion, Qwen3-0.6B and the Kaggle dataset are still not recorded in THIRD_PARTY_LICENSES. They are needed before the D-01 install and before the deck shows the model and dataset.
- **n11. D16 timing.** D16 §2 says 7de7a40's committer time is "not read". It is 09:35:19-03. The results refresh (12:26:41Z) also falls 13 s before ab24cd3's author time. The "predates last two commits" statement understates the gap.

## 6. Required before G06 (slide build)

1. Human decision on N1 (review GS-APP or explicitly allow unreviewed citation). Then align the golden README, plan.md and ADR 0004, and refresh plan.md to the post-run state.
2. G04: add EV rows for the harness results (N2) and replace `SRC:` tokens.
3. Fix the S11 wording: n3, n4, n5 (CI / McNemar), and n1 (approval recorded in bc7de86, research drift declared).
4. Optional cleanups n2, n6–n11.
