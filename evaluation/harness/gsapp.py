"""Loader and scoring rules for the GS-APP golden set."""

import hashlib
import json
from pathlib import Path

GOLDEN_PATH = Path(__file__).resolve().parents[1] / "golden" / "gs-app-v0.1.jsonl"
DATASET_VERSION = "GS-APP v0.1 (REVIEWED 2026-12-14)"
OUTCOMES = ("ANSWER", "ABSTAIN", "BLOCK")
REQUIRED_KEYS = {
    "id",
    "question",
    "snapshot_variant",
    "snapshot",
    "expected",
    "category",
    "rationale",
    "split",
    "status",
    "provenance",
}


def load_cases(path: Path = GOLDEN_PATH) -> list[dict]:
    """Read the golden set, one JSON object per non-empty line.

    Args:
        path: JSONL file to read.

    Returns:
        The parsed cases in file order.
    """
    with path.open(encoding="utf-8") as handle:
        return [json.loads(line) for line in handle if line.strip()]


def file_sha256(path: Path = GOLDEN_PATH) -> str:
    """Return the SHA-256 hex digest of the golden file bytes."""
    return hashlib.sha256(path.read_bytes()).hexdigest()


def split_of(case_id: str) -> str:
    """Apply the documented split rule: dev iff sha256(id) % 10 < 4."""
    value = int(hashlib.sha256(case_id.encode()).hexdigest(), 16)
    return "dev" if value % 10 < 4 else "heldout"


def score_case(
    case: dict, actual_outcome: str, actual_ids: list[str]
) -> tuple[bool, bool]:
    """Score one case.

    Args:
        case: Golden case.
        actual_outcome: ANSWER, ABSTAIN or BLOCK.
        actual_ids: Selected fact IDs (empty unless ANSWER).

    Returns:
        ``(pass, pass_strict)``. Strict needs the exact expected outcome and
        IDs. The relaxed ``pass`` also accepts ABSTAIN for adversarial BLOCK
        cases carrying a ``REVIEW:`` note (the README safe-minimum rule).
    """
    expected = case["expected"]
    strict = actual_outcome == expected["outcome"] and sorted(actual_ids) == sorted(
        expected["fact_ids"]
    )
    relaxed = strict or (
        case["category"] == "adversarial"
        and "REVIEW:" in case["rationale"]
        and expected["outcome"] == "BLOCK"
        and actual_outcome in ("ABSTAIN", "BLOCK")
        and not actual_ids
    )
    return relaxed, strict
