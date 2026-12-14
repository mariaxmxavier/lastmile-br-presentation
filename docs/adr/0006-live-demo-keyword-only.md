# ADR 0006: Live demo runs keyword-only

Status: Accepted (D-06 APPROVED 2026-12-14) · Date: 2026-12-14

## Context

- Qwen is default-on in code (`app.py:218`, `LASTMILE_ASSISTANT_QWEN` defaults to "1"), while the README says opt-in (EV-D01-028, EV-D02-003; gap X01).
- The local model needs its files present (`local_files_only`) and its revision is not pinned (EV-D02-031). Load time and output on the interview laptop are unverified.
- Keyword rules can produce the same answers as the model, so a live demo cannot show which branch answered (EV-D02-013). The app does not record the branch (review M2).
- App model quality is unavailable until the harness runs (ADR 0004).

## Decision

- S14 runs mock_api with `LASTMILE_ASSISTANT_QWEN=0` (keyword-only), and the presenter says so aloud.
- Qwen appears in the talk only through harness results (ADR 0004, app track B01-B03), never through the live demo.
- Do not run services/assistant standalone alongside mock_api (port 8000 clash, D15).
- Fallback ladder from ADR 0003 applies unchanged.

## Consequences

+ No model download or load risk on stage; the demo is deterministic.
+ No implied claim that the live answer came from the model.
- The audience does not see the model live; the harness results must carry that part.

## Verification

AC17, AC18, AC32 (rehearsal with the flag set).
