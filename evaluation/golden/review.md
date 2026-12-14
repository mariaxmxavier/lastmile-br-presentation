# GS-APP v0.1 — Review record

| Field | Value |
|---|---|
| Reviewer | user (project owner) |
| Date | 2026-12-14 |
| Decision | APPROVED, all 53 cases (GSAPP-001 .. GSAPP-053) |
| Scope | case inputs (`question`, `snapshot_variant`, `snapshot`) and expected outputs (`expected.outcome`, `expected.fact_ids`, `expected.pii_redaction_expected`), plus `category` and `split` |
| File | `evaluation/golden/gs-app-v0.1.jsonl` |
| File sha256 | `e380153414415944ce04ea63b7a4a3b48ffe8c71247e8926176638b9e3fd89cd` |

## REVIEW-note cases

The 5 cases whose rationale carries a `REVIEW:` note are approved with their expected outputs as written: GSAPP-017, GSAPP-033, GSAPP-034, GSAPP-040, GSAPP-041. (Earlier docs said 7; the actual count is 5.)

## Why the file itself is not edited

The per-line fields `status: "DRAFT_UNREVIEWED"` and `provenance: "AI-drafted"` are left unchanged on purpose. The file sha256 above is pinned in `evaluation/results/B0x.meta.json` and `summary.json`; rewriting the lines would break that link to the recorded run. This record is the authoritative review status, and it applies only to the file with the sha256 above. Any edit to the file needs a new review (v0.2).

## Label changes made with this review

Only label strings changed; no number in the results changed:
- `evaluation/harness/gsapp.py` `DATASET_VERSION`: `GS-APP v0.1 (DRAFT_UNREVIEWED)` → `GS-APP v0.1 (REVIEWED 2026-12-14)`.
- `evaluation/results/B01.meta.json`, `B02.meta.json`, `B03.meta.json` `dataset.name`: same change.
- `evaluation/results/summary.json` `dataset.version`, `dataset.status` and `evidence_class` label text.

Consequence: app-harness numbers from the recorded run are citable as MEASURED (one local run per variant, CPU, n=53, show Wilson intervals). See ADR 0004 and proposal decision D-10.
