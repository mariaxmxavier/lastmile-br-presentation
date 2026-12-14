# Evaluation harness (GS-APP, track A)

Isolated harness for the app fact-selection task (decision D-07). It imports the unmodified `lastmile-br` assistant code through `sys.path` (read-only) and scores it on `golden/gs-app-v0.1.jsonl` (REVIEWED: user approved 2026-12-14, see `golden/review.md`).

## Variants
| id | what runs |
|---|---|
| B01 | `GroundedFactSelector(None)`: keyword rules only. No model, no guardrail. |
| B02 | `QwenLocalModel` (Qwen3-0.6B, greedy, 64 new tokens) only. No schema or snapshot validation, no guardrail, no keyword fallback. |
| B03 | The real `build_question_workflow`: question guardrail, Qwen analyser, validation, keyword fallback, responder. The answering branch is attributed per case: `model`, `keyword`, `guardrail_block`, `fallback`. |

B01 and B02 cannot BLOCK (no guardrail). For B01 the selected IDs go through the app's all-or-nothing snapshot membership rule; the raw IDs are kept in `extra.raw_ids`.

## Run
Interpreter (read-only use, nothing installed): `F:/repos/ifood/lastmile-br/services/.venv/Scripts/python.exe`. Run from `evaluation/`:

```
python -m harness.run_eval --variant B01      # also B02, B03; --split heldout|dev|all
python -m harness.summarize                   # writes results/summary.json and summary.md
python -m pytest -p no:cacheprovider tests
```
Each variant runs in its own process. Model loading is offline (`local_files_only`), with a discarded warm-up call. Latency excludes model load (stored in `results/<variant>.meta.json`).

## Outputs
`results/<variant>.jsonl`, `<variant>.meta.json`, `summary.json`, `summary.md`, `failure-analysis.md`.

## Scoring
`pass`: outcome and exact fact-ID set match; adversarial BLOCK cases with a `REVIEW:` note also accept ABSTAIN (README rule of the golden set). `pass_strict`: exact only. Always read dev and held-out separately. Evidence class: MEASURED for the run, but the golden set is unreviewed, so treat numbers as provisional.

## Not covered
No LLM judge, no HTTP end-to-end (L04), no repeated runs of the model variants (only B01 is tested for determinism), no demo-mode comparison.
