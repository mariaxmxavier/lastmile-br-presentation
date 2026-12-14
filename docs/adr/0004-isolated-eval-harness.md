# ADR 0004: Isolated eval harness

Status: Proposed (needs D-02, D-07) · Date: 2026-12-14

## Context

- No model-quality metric anywhere: latency, accuracy, fallback rate unavailable (EV-D02-044, EV-D03-015).
- Documented Qwen run has no log (EV-D02-033, EV-D03-011). Keyword rules give same answers as model; attribution not provable (EV-D02-013).
- lastmile-research: 20 golden cases approved 2026-12-14, behaviour only (EV-D06-009, EV-D07-031); 60-case requirement in prompt doc (EV-D13-022). `.deepeval/` empty (EV-D06-012); DeepEval numbers UNVERIFIED (EV-D06-013); G-Eval judge failed (EV-D13-024).
- REF-03 method: Analyze-Measure-Improve, judge TPR/TNR, kappa, Rogan-Gladen, bootstrap CI (EV-D13-004, -007, -012, -013, -014).
- Hard rule: do not modify lastmile-br or lastmile-research.

## Decision

Harness under `eval/` in the presentation repo, owned by G08. Reads source repos read-only at pinned commits. Writes only `eval/results/<run-id>/` with: timestamp, source SHAs, model ID + revision, dataset version + split, seed, raw outputs, branch used (model vs keyword), metrics. Held-out cases never used for tuning. Judge-based metrics shown only with TPR/TNR on a labelled set; otherwise code-based checks only.

If not run before the interview: eval scene shows the method and "indisponível".

## Consequences

+ Any number on stage is reproducible and separate from the app.
- Time cost; 20 cases give wide CIs, which must be shown.

## Verification

AC21-AC24.
