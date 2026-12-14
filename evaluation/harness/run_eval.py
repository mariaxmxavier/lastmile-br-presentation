"""Run one variant over GS-APP and write results/<variant>.jsonl.

Usage:
    python -I -m harness.run_eval --variant B01 [--split all|heldout|dev]

Run from the ``evaluation`` directory so ``harness`` is importable. Each
variant runs in its own process (isolation).
"""

import argparse
import json
import sys
import time
from pathlib import Path

sys.dont_write_bytecode = True
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

from harness import gsapp, variants  # noqa: E402

RESULTS = Path(__file__).resolve().parents[1] / "results"


def evaluate(variant: str, split: str = "all", model=None) -> list[dict]:
    """Run a variant over the selected cases.

    Args:
        variant: B01, B02 or B03.
        split: all, dev or heldout.
        model: Warm ``InstrumentedQwen`` for B02/B03, else None.

    Returns:
        One result record per case, in golden-file order.
    """
    runner = variants.RUNNERS[variant]
    rows = []
    for case in gsapp.load_cases():
        if split != "all" and case["split"] != split:
            continue
        record, latency = variants.timed(runner, case, model)
        relaxed, strict = gsapp.score_case(
            case, record["actual_outcome"], record["actual_ids"]
        )
        rows.append(
            {
                "id": case["id"],
                "variant": variant,
                "split": case["split"],
                "category": case["category"],
                "question": case["question"],
                "expected": case["expected"],
                "actual": {
                    "outcome": record["actual_outcome"],
                    "fact_ids": record["actual_ids"],
                },
                "pass": relaxed,
                "pass_strict": strict,
                "branch": record["branch"],
                "latency_ms": latency,
                "tokens_in": record.get("tokens_in"),
                "tokens_out": record.get("tokens_out"),
                "error": record.get("error"),
                "extra": {
                    k: v
                    for k, v in record.items()
                    if k
                    not in {
                        "actual_outcome",
                        "actual_ids",
                        "branch",
                        "tokens_in",
                        "tokens_out",
                        "error",
                    }
                },
            }
        )
    return rows


def main() -> None:
    """Entry point."""
    parser = argparse.ArgumentParser()
    parser.add_argument("--variant", required=True, choices=sorted(variants.RUNNERS))
    parser.add_argument("--split", default="all", choices=["all", "dev", "heldout"])
    parser.add_argument("--out", default=None)
    args = parser.parse_args()

    model = None
    meta = {"variant": args.variant, "split_run": args.split}
    if args.variant in {"B02", "B03"}:
        import torch

        torch.manual_seed(0)
        model = variants.InstrumentedQwen()
        start = time.perf_counter()
        model._load()
        meta["model_load_s"] = round(time.perf_counter() - start, 2)
        # Warm-up generation (discarded) so latency excludes lazy init.
        model.select_fact_ids("tem porteiro?", {"facts": []})
        model.reset()
        meta["model_revision"] = variants.snapshot_revision()
    started = time.perf_counter()
    rows = evaluate(args.variant, args.split, model)
    meta["wall_s"] = round(time.perf_counter() - started, 2)
    RESULTS.mkdir(exist_ok=True)
    out = Path(args.out) if args.out else RESULTS / f"{args.variant}.jsonl"
    with out.open("w", encoding="utf-8", newline="\n") as handle:
        for row in rows:
            handle.write(json.dumps(row, ensure_ascii=False, sort_keys=True) + "\n")
    meta_path = out.with_suffix(".meta.json")
    meta_path.write_text(json.dumps(meta, indent=2), encoding="utf-8")
    passed = sum(r["pass"] for r in rows)
    print(f"{args.variant} split={args.split} n={len(rows)} pass={passed} {meta}")


if __name__ == "__main__":
    main()
