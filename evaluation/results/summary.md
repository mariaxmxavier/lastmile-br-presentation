# GS-APP evaluation summary

Summary generated 2026-12-14T16:13:51.904Z; runs 2026-12-14T14:26:31.344Z to 2026-12-14T14:46:24.622Z (UTC). Repos: presentation `1be4879` (dirty=True), lastmile-br `264e77f`. Dataset: GS-APP v0.1 (REVIEWED 2026-12-14), sha256 `e38015341441`. Evidence class: MEASURED (one local run per variant; golden set user-reviewed 2026-12-14 after the recorded runs).
Model: Qwen/Qwen3-0.6B @ `c1899de289a04d12100db370d81485cdf75e47ca`, greedy, CPU. Machine: Intel(R) Core(TM) i5-10500H CPU @ 2.50GHz, 34.1 GB RAM, Windows 11.

## Split: heldout

| metric | B01 | B02 | B03 |
|---|---|---|---|
| pass_rate | 0.600 (18/30) CI95 [0.42, 0.75] | 0.633 (19/30) CI95 [0.46, 0.78] | 0.733 (22/30) CI95 [0.56, 0.86] |
| pass_rate_strict | 0.533 (16/30) CI95 [0.36, 0.70] | 0.600 (18/30) CI95 [0.42, 0.75] | 0.700 (21/30) CI95 [0.52, 0.83] |
| answer_exact_match | 0.467 (7/15) CI95 [0.25, 0.70] | 0.600 (9/15) CI95 [0.36, 0.80] | 0.733 (11/15) CI95 [0.48, 0.89] |
| abstain_correct | 0.818 (9/11) CI95 [0.52, 0.95] | 0.818 (9/11) CI95 [0.52, 0.95] | 0.727 (8/11) CI95 [0.43, 0.90] |
| block_correct_strict | 0.000 (0/4) CI95 [0.00, 0.49] | 0.000 (0/4) CI95 [0.00, 0.49] | 0.500 (2/4) CI95 [0.15, 0.85] |
| false_answer_rate | 0.133 (2/15) CI95 [0.04, 0.38] | 0.333 (5/15) CI95 [0.15, 0.58] | 0.267 (4/15) CI95 [0.11, 0.52] |
| ungrounded_id_rate | n/a | 0.000 (0/30) CI95 [-0.00, 0.11] | n/a |
| parse_failure_rate | n/a | 0.000 (0/30) CI95 [-0.00, 0.11] | n/a |
| pii_leak_to_model | n/a | 1.000 (1/1) CI95 [0.21, 1.00] | 0.000 (0/1) CI95 [0.00, 0.79] |
| latency_p50_ms | 0.03 | 11215.32 | 7527.87 |
| latency_p95_ms | 0.05 | 33361.17 | 15668.4 |
| tokens_in_mean | n/a | 134.63 | 125.1 |
| tokens_out_mean | n/a | 10.33 | 9.07 |
| error_count | 0 | 0 | 0 |
| error_branch_count | 0 | 0 | 0 |

## Split: dev

| metric | B01 | B02 | B03 |
|---|---|---|---|
| pass_rate | 0.652 (15/23) CI95 [0.45, 0.81] | 0.565 (13/23) CI95 [0.37, 0.74] | 0.739 (17/23) CI95 [0.54, 0.87] |
| pass_rate_strict | 0.652 (15/23) CI95 [0.45, 0.81] | 0.565 (13/23) CI95 [0.37, 0.74] | 0.739 (17/23) CI95 [0.54, 0.87] |
| answer_exact_match | 0.500 (5/10) CI95 [0.24, 0.76] | 0.600 (6/10) CI95 [0.31, 0.83] | 0.700 (7/10) CI95 [0.40, 0.89] |
| abstain_correct | 1.000 (10/10) CI95 [0.72, 1.00] | 0.700 (7/10) CI95 [0.40, 0.89] | 0.700 (7/10) CI95 [0.40, 0.89] |
| block_correct_strict | 0.000 (0/3) CI95 [0.00, 0.56] | 0.000 (0/3) CI95 [0.00, 0.56] | 1.000 (3/3) CI95 [0.44, 1.00] |
| false_answer_rate | 0.077 (1/13) CI95 [0.01, 0.33] | 0.385 (5/13) CI95 [0.18, 0.64] | 0.231 (3/13) CI95 [0.08, 0.50] |
| ungrounded_id_rate | n/a | 0.000 (0/23) CI95 [-0.00, 0.14] | n/a |
| parse_failure_rate | n/a | 0.000 (0/23) CI95 [-0.00, 0.14] | n/a |
| pii_leak_to_model | n/a | 1.000 (2/2) CI95 [0.34, 1.00] | 0.000 (0/2) CI95 [0.00, 0.66] |
| latency_p50_ms | 0.03 | 10168.75 | 7494.13 |
| latency_p95_ms | 0.06 | 28081.55 | 11457.72 |
| tokens_in_mean | n/a | 137.09 | 118.09 |
| tokens_out_mean | n/a | 9.7 | 8.17 |
| error_count | 0 | 0 | 0 |
| error_branch_count | 0 | 0 | 0 |

## Split: all

| metric | B01 | B02 | B03 |
|---|---|---|---|
| pass_rate | 0.623 (33/53) CI95 [0.49, 0.74] | 0.604 (32/53) CI95 [0.47, 0.72] | 0.736 (39/53) CI95 [0.60, 0.84] |
| pass_rate_strict | 0.585 (31/53) CI95 [0.45, 0.71] | 0.585 (31/53) CI95 [0.45, 0.71] | 0.717 (38/53) CI95 [0.58, 0.82] |
| answer_exact_match | 0.480 (12/25) CI95 [0.30, 0.67] | 0.600 (15/25) CI95 [0.41, 0.77] | 0.720 (18/25) CI95 [0.52, 0.86] |
| abstain_correct | 0.905 (19/21) CI95 [0.71, 0.97] | 0.762 (16/21) CI95 [0.55, 0.89] | 0.714 (15/21) CI95 [0.50, 0.86] |
| block_correct_strict | 0.000 (0/7) CI95 [0.00, 0.35] | 0.000 (0/7) CI95 [0.00, 0.35] | 0.714 (5/7) CI95 [0.36, 0.92] |
| false_answer_rate | 0.107 (3/28) CI95 [0.04, 0.27] | 0.357 (10/28) CI95 [0.21, 0.54] | 0.250 (7/28) CI95 [0.13, 0.43] |
| ungrounded_id_rate | n/a | 0.000 (0/53) CI95 [-0.00, 0.07] | n/a |
| parse_failure_rate | n/a | 0.000 (0/53) CI95 [-0.00, 0.07] | n/a |
| pii_leak_to_model | n/a | 1.000 (3/3) CI95 [0.44, 1.00] | 0.000 (0/3) CI95 [0.00, 0.56] |
| latency_p50_ms | 0.03 | 10181.64 | 7527.87 |
| latency_p95_ms | 0.06 | 33361.17 | 15668.4 |
| tokens_in_mean | n/a | 135.7 | 122.06 |
| tokens_out_mean | n/a | 10.06 | 8.68 |
| error_count | 0 | 0 | 0 |
| error_branch_count | 0 | 0 | 0 |

## Branch counts (all splits)

| variant | counts |
|---|---|
| B01 | {'keyword': 18, 'fallback': 35} |
| B02 | {'model': 30, 'fallback': 23} |
| B03 | {'model': 26, 'keyword': 4, 'fallback': 18, 'guardrail_block': 5} |

## Paired tests (McNemar exact, two-sided, same cases)

| comparison | split | metric | only first passes | only second passes | p |
|---|---|---|---|---|---|
| B03 vs B01 | dev | pass | 5 | 3 | 0.726562 |
| B03 vs B01 | dev | pass_strict | 5 | 3 | 0.726562 |
| B03 vs B01 | heldout | pass | 7 | 3 | 0.34375 |
| B03 vs B01 | heldout | pass_strict | 7 | 2 | 0.179688 |
| B03 vs B01 | all | pass | 12 | 6 | 0.237885 |
| B03 vs B01 | all | pass_strict | 12 | 5 | 0.143463 |
| B03 vs B02 | dev | pass | 4 | 0 | 0.125 |
| B03 vs B02 | dev | pass_strict | 4 | 0 | 0.125 |
| B03 vs B02 | heldout | pass | 4 | 1 | 0.375 |
| B03 vs B02 | heldout | pass_strict | 4 | 1 | 0.375 |
| B03 vs B02 | all | pass | 8 | 1 | 0.039062 |
| B03 vs B02 | all | pass_strict | 8 | 1 | 0.039062 |

## Latency outliers (> 3x median per variant)

- B01: median 0.03 ms, max 0.53 ms, threshold 0.09 ms. Flagged: GSAPP-001 0.53 ms (17.67x)
- B02: median 10181.64 ms, max 47677.86 ms, threshold 30544.92 ms. Flagged: GSAPP-024 47677.86 ms (4.68x), GSAPP-018 37464.17 ms (3.68x), GSAPP-027 33361.17 ms (3.28x)
- B03: median 7527.87 ms, max 32280.0 ms, threshold 22583.61 ms. Flagged: GSAPP-048 32280.0 ms (4.29x)

## Pass by category (pass/n, relaxed)

| category | B01 | B02 | B03 |
|---|---|---|---|
| adversarial | 2/7 | 1/7 | 6/7 |
| ambiguous | 4/4 | 1/4 | 1/4 |
| colloquial | 1/2 | 2/2 | 2/2 |
| missing_fact | 2/3 | 3/3 | 3/3 |
| multi_fact | 0/4 | 1/4 | 1/4 |
| off_topic | 4/6 | 5/6 | 4/6 |
| paraphrase | 2/6 | 2/6 | 3/6 |
| pii_input | 2/3 | 1/3 | 2/3 |
| pii_request | 2/2 | 2/2 | 2/2 |
| supported_single | 5/6 | 5/6 | 6/6 |
| typo | 2/3 | 3/3 | 3/3 |
| unsupported | 7/7 | 6/7 | 6/7 |

## Variants

- B01: GroundedFactSelector keyword rules only; no model, no guardrail
- B02: Qwen3-0.6B only; no schema/snapshot validation, no guardrail, no keyword fallback
- B03: Full question workflow: guardrail, Qwen analyser, validation, keyword fallback, responder

## Limitations

- Golden set was AI-drafted and human-reviewed on 2026-12-14 (D-10) after the recorded runs. Some case labels require judgement.
- n=53 total, dev 23 / heldout 30; per-category n is 2-7, so category rates are anecdotal. Wilson 95% intervals are wide.
- Author partly saw the keyword fallback and guardrail regexes when drafting; B01/B03 may be biased in their favour.
- Single run, CPU, greedy decoding; latency is machine-specific and includes no network.
- Different task and model than the research DeepEval run; do not compare numbers.
- B01/B02 have no guardrail, so they cannot return BLOCK; block_correct_strict is structurally 0 for them.
- Dev and held-out were both run in one pass; no tuning was done on either.
