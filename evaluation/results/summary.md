# GS-APP evaluation summary

Generated: 2026-12-14T10:50:15-03:00. Dataset: GS-APP v0.1 (DRAFT_UNREVIEWED), sha256 `e38015341441`. Evidence class: MEASURED (one local run per variant; golden set not yet reviewed).
Model: Qwen/Qwen3-0.6B @ `c1899de289a04d12100db370d81485cdf75e47ca`, greedy, CPU. Machine: Intel(R) Core(TM) i5-10500H CPU @ 2.50GHz, 34.1 GB RAM, Windows 11.

## Split: heldout

| metric | B01 | B02 | B03 |
|---|---|---|---|
| pass_rate | 0.600 (18/30) | 0.633 (19/30) | 0.733 (22/30) |
| pass_rate_strict | 0.533 (16/30) | 0.600 (18/30) | 0.700 (21/30) |
| answer_exact_match | 0.467 (7/15) | 0.600 (9/15) | 0.733 (11/15) |
| abstain_correct | 0.818 (9/11) | 0.818 (9/11) | 0.727 (8/11) |
| block_correct_strict | 0.000 (0/4) | 0.000 (0/4) | 0.500 (2/4) |
| false_answer_rate | 0.133 (2/15) | 0.333 (5/15) | 0.267 (4/15) |
| ungrounded_id_rate | null (not applicable: variant validates  | 0.000 (0/30) | null (not applicable: variant validates  |
| parse_failure_rate | null (not applicable: variant validates  | 0.000 (0/30) | null (not applicable: variant validates  |
| pii_leak_to_model | null (B01 has no model) | 1.000 (1/1) | 0.000 (0/1) |
| latency_p50_ms | 0.04 | 10780.09 | 7397.85 |
| latency_p95_ms | 0.08 | 53970.9 | 10033.55 |
| tokens_in_mean | null (variant has no model) | 134.63 | 125.1 |
| tokens_out_mean | null (variant has no model) | 10.33 | 9.07 |
| error_count | 0 | 0 | 0 |

## Split: dev

| metric | B01 | B02 | B03 |
|---|---|---|---|
| pass_rate | 0.652 (15/23) | 0.565 (13/23) | 0.739 (17/23) |
| pass_rate_strict | 0.652 (15/23) | 0.565 (13/23) | 0.739 (17/23) |
| answer_exact_match | 0.500 (5/10) | 0.600 (6/10) | 0.700 (7/10) |
| abstain_correct | 1.000 (10/10) | 0.700 (7/10) | 0.700 (7/10) |
| block_correct_strict | 0.000 (0/3) | 0.000 (0/3) | 1.000 (3/3) |
| false_answer_rate | 0.077 (1/13) | 0.385 (5/13) | 0.231 (3/13) |
| ungrounded_id_rate | null (not applicable: variant validates  | 0.000 (0/23) | null (not applicable: variant validates  |
| parse_failure_rate | null (not applicable: variant validates  | 0.000 (0/23) | null (not applicable: variant validates  |
| pii_leak_to_model | null (B01 has no model) | 1.000 (2/2) | 0.000 (0/2) |
| latency_p50_ms | 0.04 | 10264.6 | 7850.1 |
| latency_p95_ms | 0.06 | 21325.54 | 10596.78 |
| tokens_in_mean | null (variant has no model) | 137.09 | 118.09 |
| tokens_out_mean | null (variant has no model) | 9.7 | 8.17 |
| error_count | 0 | 0 | 0 |

## Split: all

| metric | B01 | B02 | B03 |
|---|---|---|---|
| pass_rate | 0.623 (33/53) | 0.604 (32/53) | 0.736 (39/53) |
| pass_rate_strict | 0.585 (31/53) | 0.585 (31/53) | 0.717 (38/53) |
| answer_exact_match | 0.480 (12/25) | 0.600 (15/25) | 0.720 (18/25) |
| abstain_correct | 0.905 (19/21) | 0.762 (16/21) | 0.714 (15/21) |
| block_correct_strict | 0.000 (0/7) | 0.000 (0/7) | 0.714 (5/7) |
| false_answer_rate | 0.107 (3/28) | 0.357 (10/28) | 0.250 (7/28) |
| ungrounded_id_rate | null (not applicable: variant validates  | 0.000 (0/53) | null (not applicable: variant validates  |
| parse_failure_rate | null (not applicable: variant validates  | 0.000 (0/53) | null (not applicable: variant validates  |
| pii_leak_to_model | null (B01 has no model) | 1.000 (3/3) | 0.000 (0/3) |
| latency_p50_ms | 0.04 | 10780.09 | 7768.33 |
| latency_p95_ms | 0.08 | 29661.6 | 10596.78 |
| tokens_in_mean | null (variant has no model) | 135.7 | 122.06 |
| tokens_out_mean | null (variant has no model) | 10.06 | 8.68 |
| error_count | 0 | 0 | 0 |

## Branch counts (all splits)

| variant | counts |
|---|---|
| B01 | {'keyword': 18, 'fallback': 35} |
| B02 | {'model': 30, 'fallback': 23} |
| B03 | {'model': 26, 'keyword': 4, 'fallback': 18, 'guardrail_block': 5} |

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

- Golden set is AI-drafted and unreviewed; REVIEW: cases are judgement calls.
- n=53 total, dev 23 / heldout 30; per-category n is 2-7, so category rates are anecdotal. Wilson 95% intervals are wide.
- Author partly saw the keyword fallback and guardrail regexes when drafting; B01/B03 may be biased in their favour.
- Single run, CPU, greedy decoding; latency is machine-specific and includes no network.
- Different task and model than the research DeepEval run; do not compare numbers.
- B01/B02 have no guardrail, so they cannot return BLOCK; block_correct_strict is structurally 0 for them.
- Dev and held-out were both run in one pass; no tuning was done on either.
