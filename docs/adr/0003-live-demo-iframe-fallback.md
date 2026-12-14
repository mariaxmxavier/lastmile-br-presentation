# ADR 0003: Live demo, iframe and fallback

Status: Accepted (D-03, D-06 APPROVED 2026-12-14) · Date: 2026-12-14

## Context

- `python main.py` starts mock_api :8000 + Next :3000 (EV-D15-001). Unset `NEXT_PUBLIC_API_BASE_URL` = fixture mode (D15).
- No X-Frame-Options / frame-ancestors set in repo (EV-D15-010); served headers not observed; iframe embedding UNVERIFIED (EV-D15-038).
- CORS single origin, default localhost:3000 (EV-D15-012). services/assistant also wants :8000 (D15 contradiction).
- Qwen default-on in mock_api (EV-D02-003); README says opt-in. Local model needs files present (local_files_only).
- Spec: real app only in Scene 14 (EV-D12-203). Deck has 0 http URLs today (EV-D12-205).

## Decision

1. Real app only in Scene 14.
2. Primary (D-03): iframe in S14, after a recorded header check on the interview laptop.
3. Fallback ladder, one keypress each: iframe -> new browser tab -> labelled static screenshot inside the deck (local file, labelled as a capture, not live).
4. Demo runs keyword-only (`LASTMILE_ASSISTANT_QWEN=0`, D-06, ADR 0006), stated aloud; do not run services/assistant standalone alongside mock_api.

## Consequences

+ Interview never depends on network or model load.
- Captures must be re-recorded if app changes; iframe convenience lost unless verified.

## Verification

AC17, AC18, AC19 (rehearsal offline), AC25 (FF-05).
