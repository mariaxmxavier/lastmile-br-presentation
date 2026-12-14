"""Golden-set schema, B01 determinism and results-file schema checks."""

import json
import sys
from pathlib import Path

import pytest

sys.dont_write_bytecode = True
EVAL = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(EVAL))

from harness import gsapp  # noqa: E402
from harness.run_eval import evaluate  # noqa: E402

RESULTS = EVAL / "results"
ALLOWED = {"building_has_doorman", "entry_street", "gate_color"}
ROW_KEYS = {
    "id", "variant", "split", "category", "question", "expected", "actual",
    "pass", "pass_strict", "branch", "latency_ms", "tokens_in", "tokens_out",
    "error", "extra",
}  # fmt: skip
BRANCHES = {"model", "keyword", "guardrail_block", "fallback"}


def test_golden_schema():
    cases = gsapp.load_cases()
    assert len(cases) == 53
    ids = [c["id"] for c in cases]
    assert len(ids) == len(set(ids))
    for c in cases:
        assert gsapp.REQUIRED_KEYS <= set(c), c["id"]
        assert c["expected"]["outcome"] in gsapp.OUTCOMES
        assert set(c["expected"]["fact_ids"]) <= ALLOWED
        if c["expected"]["outcome"] != "ANSWER":
            assert c["expected"]["fact_ids"] == []
        assert c["split"] in {"dev", "heldout"}
        assert c["split"] == gsapp.split_of(c["id"]), c["id"]
        assert {f["id"] for f in c["snapshot"]["facts"]} <= ALLOWED
        assert c["status"] == "DRAFT_UNREVIEWED"


def test_golden_expected_ids_present_in_snapshot():
    for c in gsapp.load_cases():
        present = {f["id"] for f in c["snapshot"]["facts"]}
        assert set(c["expected"]["fact_ids"]) <= present, c["id"]


def _stable(rows):
    return [{k: v for k, v in r.items() if k != "latency_ms"} for r in rows]


def test_b01_deterministic():
    first = _stable(evaluate("B01"))
    second = _stable(evaluate("B01"))
    assert first == second
    assert len(first) == 53


@pytest.mark.parametrize("variant", ["B01", "B02", "B03"])
def test_results_schema(variant):
    path = RESULTS / f"{variant}.jsonl"
    if not path.exists():
        pytest.skip(f"{path.name} not generated yet")
    cases = {c["id"]: c for c in gsapp.load_cases()}
    rows = [json.loads(line) for line in path.read_text(encoding="utf-8").splitlines()]
    assert {r["id"] for r in rows} <= set(cases)
    for r in rows:
        assert set(r) == ROW_KEYS, r["id"]
        assert r["variant"] == variant
        assert r["actual"]["outcome"] in gsapp.OUTCOMES
        assert r["branch"] in BRANCHES
        assert isinstance(r["latency_ms"], (int, float)) and r["latency_ms"] >= 0
        assert isinstance(r["pass"], bool)
        assert r["split"] == cases[r["id"]]["split"]


def test_summary_schema():
    path = RESULTS / "summary.json"
    if not path.exists():
        pytest.skip("summary.json not generated yet")
    doc = json.loads(path.read_text(encoding="utf-8"))
    for key in (
        "timestamp",
        "dataset",
        "model_config",
        "machine",
        "metrics",
        "limitations",
    ):
        assert key in doc
    needed = {"metric", "definition", "unit", "split", "variant", "n", "value"}
    for m in doc["metrics"]:
        assert needed <= set(m)
        if m["value"] is None:
            assert m["reason_if_null"]
    assert {m["split"] for m in doc["metrics"]} == {"dev", "heldout", "all"}
    assert "hostname" not in json.dumps(doc).lower()
