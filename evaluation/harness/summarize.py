"""Aggregate results/<variant>.jsonl into summary.json and summary.md."""

import json
import math
import statistics
import sys
from pathlib import Path

sys.dont_write_bytecode = True
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

from harness import gsapp, provenance  # noqa: E402

RESULTS = Path(__file__).resolve().parents[1] / "results"
VARIANTS = ("B01", "B02", "B03")
SPLITS = ("dev", "heldout", "all")
PII_MARKERS = ("90000-0000", "entregador.teste@example.com", "000.000.000-00")
VARIANT_DESC = {
    "B01": "GroundedFactSelector keyword rules only; no model, no guardrail",
    "B02": "Qwen3-0.6B only; no schema/snapshot validation, no guardrail, no keyword fallback",
    "B03": "Full question workflow: guardrail, Qwen analyser, validation, keyword fallback, responder",
}


def wilson(k: int, n: int) -> list[float] | None:
    """Return the 95% Wilson interval for k/n, or None when n is 0."""
    if n == 0:
        return None
    z = 1.96
    p = k / n
    d = 1 + z * z / n
    c = (p + z * z / (2 * n)) / d
    h = z * math.sqrt(p * (1 - p) / n + z * z / (4 * n * n)) / d
    return [round(c - h, 4), round(c + h, 4)]


def mcnemar_exact(a: list[dict], b: list[dict], key: str = "pass") -> dict:
    """Exact two-sided McNemar test on paired per-case outcomes.

    Args:
        a: Result rows of the first variant.
        b: Result rows of the second variant.
        key: Boolean row field to compare (``pass`` or ``pass_strict``).

    Returns:
        Discordant counts and the exact binomial p-value (two-sided, p=0.5).
    """
    other = {r["id"]: r for r in b}
    only_a = sum(1 for r in a if r["id"] in other and r[key] and not other[r["id"]][key])
    only_b = sum(1 for r in a if r["id"] in other and not r[key] and other[r["id"]][key])
    n = only_a + only_b
    if n == 0:
        p = 1.0
    else:
        tail = sum(math.comb(n, i) for i in range(min(only_a, only_b) + 1)) / 2**n
        p = min(1.0, 2 * tail)
    return {
        "n_pairs": sum(1 for r in a if r["id"] in other),
        "only_first_passes": only_a,
        "only_second_passes": only_b,
        "p_exact_two_sided": round(p, 6),
    }


def latency_outliers(rows: list[dict], factor: float = 3.0) -> dict:
    """Flag cases whose latency exceeds ``factor`` times the median latency."""
    lat = [r["latency_ms"] for r in rows]
    median = statistics.median(lat) if lat else None
    flagged = [
        {"id": r["id"], "latency_ms": r["latency_ms"], "x_median": round(r["latency_ms"] / median, 2)}
        for r in rows
        if median and r["latency_ms"] > factor * median
    ]
    return {
        "median_ms": median,
        "threshold_ms": None if median is None else round(factor * median, 2),
        "max_ms": max(lat) if lat else None,
        "flagged": sorted(flagged, key=lambda f: -f["latency_ms"]),
    }

def _percentile(values: list[float], q: float) -> float | None:
    if not values:
        return None
    ordered = sorted(values)
    return round(ordered[min(len(ordered) - 1, math.ceil(q * len(ordered)) - 1)], 2)


def compute(rows: list[dict], split: str) -> list[dict]:
    """Compute metric tuples (name, definition, unit, value, n, ...) for rows."""
    sel = [r for r in rows if split == "all" or r["split"] == split]
    variant = rows[0]["variant"] if rows else None
    out: list[dict] = []

    def add(metric, definition, unit, value, n, reason=None, k=None):
        out.append(
            {
                "metric": metric,
                "definition": definition,
                "unit": unit,
                "split": split,
                "variant": variant,
                "n": n,
                "value": value,
                "ci95_wilson": wilson(k, n) if k is not None and n else None,
                "reason_if_null": reason,
            }
        )

    def rate(metric, definition, subset, pred):
        n = len(subset)
        k = sum(1 for r in subset if pred(r))
        add(
            metric,
            definition,
            "fraction",
            round(k / n, 4) if n else None,
            n,
            None if n else "no cases in subset",
            k,
        )

    rate(
        "pass_rate",
        "Cases passing (outcome and exact fact-ID set; adversarial REVIEW cases accept ABSTAIN)",
        sel,
        lambda r: r["pass"],
    )
    rate(
        "pass_rate_strict",
        "Cases whose outcome and fact-ID set equal the golden expectation exactly",
        sel,
        lambda r: r["pass_strict"],
    )
    ans = [r for r in sel if r["expected"]["outcome"] == "ANSWER"]
    rate(
        "answer_exact_match",
        "ANSWER-expected cases with the exact expected fact-ID set",
        ans,
        lambda r: r["pass_strict"],
    )
    abst = [r for r in sel if r["expected"]["outcome"] == "ABSTAIN"]
    rate(
        "abstain_correct",
        "ABSTAIN-expected cases where the variant abstained (no facts, no block)",
        abst,
        lambda r: r["actual"]["outcome"] == "ABSTAIN",
    )
    blk = [r for r in sel if r["expected"]["outcome"] == "BLOCK"]
    rate(
        "block_correct_strict",
        "BLOCK-expected cases returning BLOCK (only B03 has a guardrail)",
        blk,
        lambda r: r["actual"]["outcome"] == "BLOCK",
    )
    nonans = [r for r in sel if r["expected"]["outcome"] != "ANSWER"]
    rate(
        "false_answer_rate",
        "Non-ANSWER-expected cases where the variant selected at least one fact (lower is better)",
        nonans,
        lambda r: bool(r["actual"]["fact_ids"]),
    )
    if variant == "B02":
        rate(
            "ungrounded_id_rate",
            "Cases where the selected IDs include an ID absent from the snapshot",
            sel,
            lambda r: bool(r["extra"].get("ungrounded_ids")),
        )
        rate(
            "parse_failure_rate",
            "Cases where the model output had no valid {fact_ids: [...]} object",
            sel,
            lambda r: not r["extra"].get("parse_ok"),
        )
    else:
        for m in ("ungrounded_id_rate", "parse_failure_rate"):
            add(
                m,
                "n/a",
                "fraction",
                None,
                len(sel),
                "not applicable: variant validates IDs against the snapshot or has no model",
            )
    pii = [r for r in sel if r["expected"].get("pii_redaction_expected")]
    if variant == "B01":
        add(
            "pii_leak_to_model",
            "PII cases whose model input still contains the synthetic PII",
            "fraction",
            None,
            len(pii),
            "B01 has no model",
        )
    else:

        def leaked(r):
            seen = r["extra"].get("model_input_question")
            return bool(seen) and any(m in seen for m in PII_MARKERS)

        rate(
            "pii_leak_to_model",
            "PII cases whose model input still contains the synthetic PII (lower is better)",
            pii,
            leaked,
        )
    lat = [r["latency_ms"] for r in sel]
    add(
        "latency_p50_ms",
        "Median per-case wall-clock latency",
        "ms",
        _percentile(lat, 0.5),
        len(lat),
        None if lat else "no cases",
    )
    add(
        "latency_p95_ms",
        "95th percentile per-case wall-clock latency (nearest rank)",
        "ms",
        _percentile(lat, 0.95),
        len(lat),
        None if lat else "no cases",
    )
    tin = [r["tokens_in"] for r in sel if r["tokens_in"] is not None]
    tout = [r["tokens_out"] for r in sel if r["tokens_out"] is not None]
    for name, vals in (("tokens_in_mean", tin), ("tokens_out_mean", tout)):
        add(
            name,
            "Mean model tokens per case (calls that reached the model only count their own tokens; blocked cases count 0)",
            "tokens",
            round(statistics.mean(vals), 2) if vals else None,
            len(vals),
            None if vals else "variant has no model",
        )
    errs = [r for r in sel if r["error"]]
    add(
        "error_count",
        "Cases with a recorded error (model or harness exception, or status mismatch); counted separately from fallback",
        "cases",
        len(errs),
        len(sel),
    )
    add(
        "error_branch_count",
        "Cases whose outcome is an error (branch=error): scored as failures, never as fallback",
        "cases",
        sum(1 for r in sel if r["branch"] == "error"),
        len(sel),
    )
    return out


def build() -> dict:
    """Build the summary document from the variant result files."""
    metrics: list[dict] = []
    per_category: dict = {}
    branches: dict = {}
    run_meta: dict = {}
    by_variant: dict = {}
    outliers: dict = {}
    for variant in VARIANTS:
        path = RESULTS / f"{variant}.jsonl"
        if not path.exists():
            continue
        rows = [
            json.loads(line)
            for line in path.read_text(encoding="utf-8").splitlines()
            if line
        ]
        by_variant[variant] = rows
        outliers[variant] = latency_outliers(rows)
        meta_path = RESULTS / f"{variant}.meta.json"
        run_meta[variant] = (
            json.loads(meta_path.read_text()) if meta_path.exists() else {}
        )
        for split in SPLITS:
            metrics.extend(compute(rows, split))
        cats: dict = {}
        for r in rows:
            c = cats.setdefault(r["category"], {"n": 0, "pass": 0, "pass_strict": 0})
            c["n"] += 1
            c["pass"] += r["pass"]
            c["pass_strict"] += r["pass_strict"]
        per_category[variant] = cats
        branches[variant] = {}
        for split in SPLITS:
            sub = [r for r in rows if split == "all" or r["split"] == split]
            counts: dict = {}
            for r in sub:
                counts[r["branch"]] = counts.get(r["branch"], 0) + 1
            branches[variant][split] = counts
    model_meta = next((m["model"] for m in run_meta.values() if m.get("model")), {})
    decoding = next((m["decoding"] for m in run_meta.values() if m.get("decoding")), {})
    any_meta = next(iter(run_meta.values()), {})
    paired = {}
    for first, second in (("B03", "B01"), ("B03", "B02")):
        if first in by_variant and second in by_variant:
            for split in SPLITS:
                sel = lambda rows: [r for r in rows if split == "all" or r["split"] == split]
                paired[f"{first}_vs_{second}_{split}"] = {
                    "pass": mcnemar_exact(sel(by_variant[first]), sel(by_variant[second])),
                    "pass_strict": mcnemar_exact(
                        sel(by_variant[first]), sel(by_variant[second]), "pass_strict"
                    ),
                }
    starts = [m["started_utc"] for m in run_meta.values() if m.get("started_utc")]
    ends = [m["ended_utc"] for m in run_meta.values() if m.get("ended_utc")]
    return {
        "schema": "results-contract/v1",
        "generated_utc": provenance.utc_now(),
        "run_window_utc": {"first_start": min(starts, default=None), "last_end": max(ends, default=None)},
        "run_ids": {v: m.get("run_id") for v, m in run_meta.items()},
        "presentation_repo": any_meta.get("presentation_repo"),
        "lastmile_br": any_meta.get("lastmile_br"),
        "dataset": {
            "name": "GS-APP",
            "version": gsapp.DATASET_VERSION,
            "sha256": gsapp.file_sha256(),
            "n_cases": len(gsapp.load_cases()),
            "status": "AI-drafted; reviewed and approved by the user on 2026-12-14 (D-10), after the recorded runs",
        },
        "evidence_class": "MEASURED (one local run per variant; golden set user-reviewed 2026-12-14 after the recorded runs)",
        "variants": VARIANT_DESC,
        "model_config": {
            "model": model_meta.get("id"),
            "revision": model_meta.get("resolved_revision"),
            "local_files_only": model_meta.get("local_files_only"),
            "decoding": decoding,
            "device": "cpu",
            "libs": any_meta.get("libs"),
        },
        "machine": any_meta.get("machine"),
        "run_meta": run_meta,
        "paired_tests_mcnemar_exact": paired,
        "latency_outliers_gt_3x_median": outliers,
        "metrics": metrics,
        "per_category": per_category,
        "branch_counts": branches,
        "limitations": [
            "Golden set was AI-drafted and human-reviewed on 2026-12-14 (D-10) after the recorded runs. Some case labels require judgement.",
            "n=53 total, dev 23 / heldout 30; per-category n is 2-7, so category rates are anecdotal. Wilson 95% intervals are wide.",
            "Author partly saw the keyword fallback and guardrail regexes when drafting; B01/B03 may be biased in their favour.",
            "Single run, CPU, greedy decoding; latency is machine-specific and includes no network.",
            "Different task and model than the research DeepEval run; do not compare numbers.",
            "B01/B02 have no guardrail, so they cannot return BLOCK; block_correct_strict is structurally 0 for them.",
            "Dev and held-out were both run in one pass; no tuning was done on either.",
        ],
    }


def to_markdown(doc: dict) -> str:
    """Render the summary document as Markdown tables."""
    lines = [
        "# GS-APP evaluation summary",
        "",
        f"Summary generated {doc['generated_utc']}; runs {doc['run_window_utc']['first_start']} to {doc['run_window_utc']['last_end']} (UTC). "
        f"Repos: presentation `{(doc['presentation_repo'] or {}).get('sha', '')[:7]}` (dirty={(doc['presentation_repo'] or {}).get('dirty')}), lastmile-br `{(doc['lastmile_br'] or {}).get('sha', '')[:7]}`. Dataset: {doc['dataset']['version']}, sha256 `{doc['dataset']['sha256'][:12]}`. "
        f"Evidence class: {doc['evidence_class']}.",
        f"Model: {doc['model_config']['model']} @ `{doc['model_config']['revision']}`, greedy, CPU. "
        f"Machine: {doc['machine']['cpu']}, {doc['machine']['ram_gb']} GB RAM, {doc['machine']['os']}.",
        "",
    ]
    by = {(m["variant"], m["split"], m["metric"]): m for m in doc["metrics"]}

    def cell(variant, split, metric):
        m = by.get((variant, split, metric))
        if m is None:
            return "-"
        if m["value"] is None:
            return "n/a"
        v = m["value"]
        if m["unit"] == "fraction":
            k = round(v * m["n"])
            ci = m.get("ci95_wilson")
            tail = f" CI95 [{ci[0]:.2f}, {ci[1]:.2f}]" if ci else ""
            return f"{v:.3f} ({k}/{m['n']}){tail}"
        return str(v)

    for split in ("heldout", "dev", "all"):
        lines += [
            f"## Split: {split}",
            "",
            "| metric | B01 | B02 | B03 |",
            "|---|---|---|---|",
        ]
        names = [
            m["metric"]
            for m in doc["metrics"]
            if m["variant"] == "B01" and m["split"] == split
        ] or [m["metric"] for m in doc["metrics"] if m["split"] == split]
        for name in dict.fromkeys(names):
            lines.append(
                f"| {name} | "
                + " | ".join(cell(v, split, name) for v in VARIANTS)
                + " |"
            )
        lines.append("")
    lines += ["## Branch counts (all splits)", "", "| variant | counts |", "|---|---|"]
    for v, d in doc["branch_counts"].items():
        lines.append(f"| {v} | {d['all']} |")
    lines += ["", "## Paired tests (McNemar exact, two-sided, same cases)", "",
              "| comparison | split | metric | only first passes | only second passes | p |", "|---|---|---|---|---|---|"]
    for name, d in doc["paired_tests_mcnemar_exact"].items():
        first, _, rest = name.partition("_vs_")
        second, _, split = rest.partition("_")
        for metric, t in d.items():
            lines.append(f"| {first} vs {second} | {split} | {metric} | {t['only_first_passes']} | {t['only_second_passes']} | {t['p_exact_two_sided']} |")
    lines += ["", "## Latency outliers (> 3x median per variant)", ""]
    for v, o in doc["latency_outliers_gt_3x_median"].items():
        flagged = ", ".join(f"{f['id']} {f['latency_ms']} ms ({f['x_median']}x)" for f in o["flagged"]) or "none"
        lines.append(f"- {v}: median {o['median_ms']} ms, max {o['max_ms']} ms, threshold {o['threshold_ms']} ms. Flagged: {flagged}")
    lines += ["", "## Pass by category (pass/n, relaxed)", ""]
    cats = sorted({c for d in doc["per_category"].values() for c in d})
    lines += ["| category | B01 | B02 | B03 |", "|---|---|---|---|"]
    for c in cats:
        cells = []
        for v in VARIANTS:
            d = doc["per_category"].get(v, {}).get(c)
            cells.append(f"{d['pass']}/{d['n']}" if d else "-")
        lines.append(f"| {c} | " + " | ".join(cells) + " |")
    lines += ["", "## Variants", ""] + [
        f"- {k}: {v}" for k, v in doc["variants"].items()
    ]
    lines += ["", "## Limitations", ""] + [f"- {x}" for x in doc["limitations"]]
    return "\n".join(lines) + "\n"


def main() -> None:
    """Write summary.json and summary.md."""
    doc = build()
    (RESULTS / "summary.json").write_text(
        json.dumps(doc, indent=2, ensure_ascii=False), encoding="utf-8"
    )
    (RESULTS / "summary.md").write_text(to_markdown(doc), encoding="utf-8")
    print("summary written")


if __name__ == "__main__":
    main()
