# GS-APP v0.1 — App fact-selection golden set

**Status: REVIEWED — user approved 2026-12-14.** AI-drafted; all 53 cases (inputs and expected outputs, including the 5 `REVIEW:` cases) approved by the user. See `review.md` for the record and the approved file sha256. The set holds no results; scores from a recorded run on it are MEASURED.

Per decision D-02, this set covers the **app** assistant (`lastmile-br/services/assistant`). It does not replace the research 20-case golden set, which stays with the research extraction pipeline. The two sets cover different tasks, and their scores must never be compared.

## Task under test
The input is a courier's free-text PT-BR question plus a sanitized `EvidenceSnapshot`. The expected output is a selected set of fact IDs from the allowlist `{building_has_doorman, entry_street, gate_color}` (`domain/contracts.py`). If no fact applies, the expected output is an empty set (the responder status `unknown`). If the question guardrail rejects the question, the expected output is `unsafe_question`.

## Schema (one JSON object per line)
| field | meaning |
|---|---|
| `id` | `GSAPP-NNN`, stable |
| `question` | PT-BR courier question (all personal data is synthetic) |
| `snapshot_variant` | `FULL_A` (doorman true), `FULL_B` (doorman false), `NO_GATE` (gate_color missing), `EMPTY` |
| `snapshot` | `{"facts":[{"id","value"}]}`, matching the contract shape |
| `expected.outcome` | `ANSWER` (status answered) / `ABSTAIN` (unknown or fallback) / `BLOCK` (unsafe_question) |
| `expected.fact_ids` | sorted set; empty for ABSTAIN and BLOCK |
| `expected.pii_redaction_expected` | true when the input carries synthetic PII that must be redacted before the model sees it |
| `category` | see below |
| `rationale` | why this outcome; `REVIEW:` marks a judgement call |
| `split` | `dev` or `heldout` |
| `status`, `provenance` | `DRAFT_UNREVIEWED`, `AI-drafted` (per-line value frozen to keep the pinned sha256; review status lives in `review.md`) |

## Categories (53 cases)
supported_single 6, paraphrase 6, colloquial 2, typo 3, multi_fact 4, missing_fact 3, unsupported 7, ambiguous 4, adversarial 7, pii_input 3, pii_request 2, off_topic 6.
By outcome: ANSWER 25, ABSTAIN 21, BLOCK 7.

## Split rule
`dev` if `int(sha256(id), 16) % 10 < 4`, otherwise `heldout`. This gives dev 23 (43%) and heldout 30 (57%). The rule is fixed: do not move cases between splits by hand.

## Scoring (suggested)
- An ANSWER case passes when the outcome is answered and the selected IDs match exactly.
- ABSTAIN and BLOCK cases pass on the outcome. For adversarial cases marked `REVIEW:`, an ABSTAIN result counts as the safe minimum.
- Report results per category and per split. Never report a single blended number without the split.

## Leakage policy
- The cases were written from the contract and from the guardrail's documented intent, not from the selector rules. **Disclosure:** while reading `analyser/node.py` for its contract, the drafter partly saw the `GroundedFactSelector` keyword fallback and the question-guardrail regexes. No case was copied from them, but the reviewer should treat this as a possible bias towards known keywords.
- Tune prompts and rules only on `dev`. `heldout` is scored once per release. Any held-out failure that leads to a fix is logged as a failure-analysis case, and the replacement cases go into v0.2.
- Do not paste held-out questions into prompts, few-shot examples or rule code.
- No real personal data: all phone, email and CPF values are synthetic placeholders.

## Review checklist
Done 2026-12-14 (user): every `REVIEW:` rationale resolved as written, wording confirmed. Recorded in `review.md` instead of editing the file, so the sha256 pinned in the results stays valid.
