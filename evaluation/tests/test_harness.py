"""Golden-set schema, B01 determinism and results-file schema checks."""

import json
import re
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
    "pass", "pass_strict", "branch", "latency_ms", "started_utc", "tokens_in", "tokens_out",
    "error", "extra",
}  # fmt: skip
BRANCHES = {"model", "keyword", "guardrail_block", "fallback", "error"}
SHA = re.compile(r"^[0-9a-f]{40}$")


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
    run_metadata = {"latency_ms", "started_utc"}
    return [{key: value for key, value in row.items() if key not in run_metadata} for row in rows]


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
        assert r["actual"]["outcome"] in gsapp.OUTCOMES + ("ERROR",)
        assert r["branch"] in BRANCHES
        assert (r["branch"] == "error") == (r["actual"]["outcome"] == "ERROR") or r["error"]
        if r["actual"]["outcome"] == "ERROR":
            assert r["error"] and r["pass"] is False
        assert r["started_utc"].endswith("Z")
        if variant != "B01" and not r["error"] and r["actual"]["outcome"] != "BLOCK":
            assert "model_raw" in r["extra"]
        assert isinstance(r["latency_ms"], (int, float)) and r["latency_ms"] >= 0
        assert isinstance(r["pass"], bool)
        assert r["split"] == cases[r["id"]]["split"]


@pytest.mark.parametrize("variant", ["B01", "B02", "B03"])
def test_meta_provenance(variant):
    path = RESULTS / f"{variant}.meta.json"
    if not path.exists():
        pytest.skip(f"{path.name} not generated yet")
    meta = json.loads(path.read_text(encoding="utf-8"))
    for key in (
        "run_id", "started_utc", "ended_utc", "presentation_repo", "lastmile_br",
        "dataset", "model", "decoding", "libs", "machine", "n_cases", "n_errors",
    ):  # fmt: skip
        assert key in meta, key
    assert meta["started_utc"] <= meta["ended_utc"]
    assert SHA.match(meta["presentation_repo"]["sha"])
    assert SHA.match(meta["lastmile_br"]["sha"])
    assert re.match(r"^[0-9a-f]{64}$", meta["dataset"]["sha256"])
    assert meta["dataset"]["sha256"] == gsapp.file_sha256()
    for lib in ("python", "torch", "transformers"):
        assert meta["libs"][lib]
    assert meta["machine"]["cpu"] and "gpu_present" in meta["machine"]
    blob = json.dumps(meta).lower()
    assert "hostname" not in blob and "c:\\users" not in blob
    if variant == "B01":
        assert meta["model"] is None
    else:
        assert meta["model"]["id"] == "Qwen/Qwen3-0.6B"
        assert SHA.match(meta["model"]["resolved_revision"])
        assert meta["decoding"]["do_sample"] is False
        assert meta["decoding"]["max_new_tokens"] == 64


def test_app_sha_is_read_from_git():
    from harness import provenance

    state = provenance.git_state(provenance.APP_ROOT)
    assert SHA.match(state["sha"])


def test_mcnemar_exact():
    from harness import summarize

    mk = lambda flags: [{"id": str(i), "pass": f, "pass_strict": f} for i, f in enumerate(flags)]
    same = summarize.mcnemar_exact(mk([True, False]), mk([True, False]))
    assert same["p_exact_two_sided"] == 1.0
    ten_zero = summarize.mcnemar_exact(mk([True] * 10), mk([False] * 10))
    assert ten_zero["only_first_passes"] == 10
    assert ten_zero["p_exact_two_sided"] == pytest.approx(2 / 1024, abs=1e-6)
    tie = summarize.mcnemar_exact(mk([True, False]), mk([False, True]))
    assert tie["p_exact_two_sided"] == 1.0


def test_wilson_and_outliers():
    from harness import summarize

    low, high = summarize.wilson(0, 10)
    assert low == 0.0 and 0.25 < high < 0.31
    rows = [{"id": str(i), "latency_ms": 100.0} for i in range(9)]
    rows.append({"id": "slow", "latency_ms": 301.0})
    out = summarize.latency_outliers(rows)
    assert [f["id"] for f in out["flagged"]] == ["slow"]
    assert summarize.latency_outliers(rows[:9])["flagged"] == []


def test_exception_is_error_not_fallback():
    from harness import variants

    def boom(case, model=None):
        raise ValueError("x")

    record, _ = variants.timed(boom, {}, None)
    assert record["branch"] == "error" and record["actual_outcome"] == "ERROR"
    assert record["error"].startswith("ValueError")
    relaxed, strict = gsapp.score_case(
        {"expected": {"outcome": "ABSTAIN", "fact_ids": []}, "category": "x", "rationale": ""},
        "ERROR",
        [],
    )
    assert not relaxed and not strict


def test_summary_schema():
    path = RESULTS / "summary.json"
    if not path.exists():
        pytest.skip("summary.json not generated yet")
    doc = json.loads(path.read_text(encoding="utf-8"))
    for key in (
        "generated_utc",
        "run_window_utc",
        "run_ids",
        "dataset",
        "model_config",
        "machine",
        "metrics",
        "paired_tests_mcnemar_exact",
        "latency_outliers_gt_3x_median",
        "limitations",
    ):
        assert key in doc
    needed = {"metric", "definition", "unit", "split", "variant", "n", "value"}
    for m in doc["metrics"]:
        assert needed <= set(m)
        if m["value"] is None:
            assert m["reason_if_null"]
        if m["metric"] == "pass_rate":
            assert m["ci95_wilson"] and len(m["ci95_wilson"]) == 2
    assert {m["split"] for m in doc["metrics"]} == {"dev", "heldout", "all"}
    assert {"error_count", "error_branch_count"} <= {m["metric"] for m in doc["metrics"]}
    assert "B03_vs_B01_all" in doc["paired_tests_mcnemar_exact"]
    assert "B03_vs_B02_all" in doc["paired_tests_mcnemar_exact"]
    assert "hostname" not in json.dumps(doc).lower()