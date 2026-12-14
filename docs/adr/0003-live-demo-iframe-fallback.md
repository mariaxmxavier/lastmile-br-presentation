# ADR 0003: Live demo, iframe and fallback

Status: Proposed (needs D-03, D-06) · Date: 2026-12-14

## Context

- `python main.py` starts mock_api :8000 + Next :3000 (EV-D15-001). Unset `NEXT_PUBLIC_API_BASE_URL` = fixture mode (D15).
- No X-Frame-Options / frame-ancestors set in repo (EV-D15-010); served headers not observed; iframe embedding UNVERIFIED (EV-D15-038).
- CORS single origin, default localhost:3000 (EV-D15-012). services/assistant also wants :8000 (D15 contradiction).
- Qwen default-on in mock_api (EV-D02-003); README says opt-in. Local model needs files present (local_files_only).
- Spec: real app only in Scene 14 (EV-D12-203). Deck has 0 http URLs today (EV-D12-205).

## Decision

1. Real app only in Scene 14.
2. Primary: separate browser tab (no iframe), simulation console as main surface. iframe only after a recorded header check on the interview laptop.
3. Fallback ladder, one keypress each: live (API) -> fixture mode -> recorded captures inside the deck (local files).
4. Demo shows the Qwen mode explicitly chosen in D-06, stated aloud; do not run services/assistant standalone alongside mock_api.

## Consequences

+ Interview never depends on network or model load.
- Captures must be re-recorded if app changes; iframe convenience lost unless verified.

## Verification

AC17, AC18, AC19 (rehearsal offline), AC25 (FF-05).
