# ADR 0004: Isolated eval harness

Status: Accepted (D-02, D-07 and the research-results decision APPROVED 2026-12-14) · Date: 2026-12-14

## Context

- No app model-quality metric exists: latency, accuracy, fallback rate unavailable (EV-D02-044, EV-D03-015).
- Documented Qwen run has no log (EV-D02-033, EV-D03-011). Keyword rules can produce the same answers as the model; attribution not provable (EV-D02-013).
- The app model selects only from 3 fact IDs over a route snapshot. The research golden set DS-01 (20 cases: extraction, retrieval, safety) evaluates a different task, report extraction (review M3).
- lastmile-research moved to `ac99292` and now holds a provisional DeepEval harness and committed results (D16): `llama3.2:3b`, schema 20/20, fixture rules 7/20, extraction exact 3/10, mean field F1 0.550 (n=10), flagged 13/20 (EV-D16-003, EV-D16-004, EV-D16-006). The metric is deterministic, not an LLM judge (EV-D16-009). The held-out split is declared contaminated (EV-D16-010). The committed results predate the last two harness commits and carry no generation metadata (EV-D16-012, EV-D16-013). The gold-label review status conflicts between files (EV-D16-011).
- REF-03 method: Analyze-Measure-Improve, judge TPR/TNR, kappa, Rogan-Gladen, bootstrap CI (EV-D13-004, -007, -012, -013, -014).
- Hard rule: do not modify lastmile-br or lastmile-research.

## Decision

Two separate tracks. They are never merged into one number.

**App track (EVAL).**
- Harness under `evaluation/` in the presentation repo, owned by G08. Reads `lastmile-br@264e77f` read-only; instrumentation by wrapper in the harness process, never by patching app files.
- Dataset: GS-APP, a new app fact-selection golden set (D-02). All 53 cases APPROVED by the user 2026-12-14 (`evaluation/golden/review.md`, file sha256 `e3801534…`); app-harness numbers from the recorded run are citable as MEASURED (one run per variant, Wilson CIs shown). DS-01 is not used for the app.
- Baselines B01/B02/B03 run on GS-APP before the interview (D-07).
- Writes only `evaluation/results/` (flat: `B0x.jsonl`, `B0x.meta.json`, `summary.json`) with timestamp, source SHAs, model ID + revision, dataset version + split, seed, raw outputs, branch used (model vs keyword, harness instrumentation only, not an app feature), metrics.
- Held-out cases never used for tuning. Judge-based metrics shown only with TPR/TNR on a labelled set; otherwise code-based checks only.
- If a run is missing at interview time, that cell shows "indisponível".

**Research track (RESEARCH, PROVISIONAL).**
- The lastmile-research provisional results are shown in S11 as reported, with EV-D16 IDs and the labels: PROVISIONAL, research pipeline, `llama3.2:3b`, different task than the app.
- The contaminated held-out split is presented as a failure-analysis case (what went wrong in the split), not as a benchmark.
- Never labelled app quality, EVAL, or LLM-judge score. Gold labels are not called human-approved until the EV-D16-011 conflict is confirmed by the user.
- A re-run at `ac99292` is recommended before S11 so numbers match HEAD; the harness here does not re-run the research pipeline.

## Consequences

+ Any app number on stage is reproducible and separate from the app and from research.
+ The research run becomes an honest failure-analysis story instead of a hidden number.
- Time cost to build GS-APP and run B01-B03; small n gives wide CIs, which must be shown.
- Two tracks on one scene need clear visual separation (domain badges).

## Verification

AC21-AC24, AC31.
