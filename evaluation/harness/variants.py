"""B01/B02/B03 variants, built from the unmodified lastmile-br assistant code."""

import os
import sys
import time
from pathlib import Path

sys.dont_write_bytecode = True
os.environ.setdefault("HF_HUB_OFFLINE", "1")
os.environ.setdefault("TRANSFORMERS_OFFLINE", "1")

APP_ROOT = Path("F:/repos/ifood/lastmile-br")
if str(APP_ROOT) not in sys.path:
    sys.path.insert(0, str(APP_ROOT))

from services.assistant.adapters.qwen.local_model import QwenLocalModel  # noqa: E402
from services.assistant.domain.contracts import EvidenceSnapshot  # noqa: E402
from services.assistant.service_layer.nodes.analyser.node import (  # noqa: E402
    GroundedFactSelector,
    _parse_model_output,
    run_analyser,
)
from services.assistant.service_layer.workflows import (  # noqa: E402
    build_question_workflow,
)

MODEL_NAME = "Qwen/Qwen3-0.6B"
MAX_NEW_TOKENS = 64


class InstrumentedQwen(QwenLocalModel):
    """QwenLocalModel that records token counts and the last raw output."""

    def __init__(self) -> None:
        # Harness-only: a 300 s timeout (app default 60 s) so a stalled
        # inference cannot cascade "already in flight" errors onto later cases.
        super().__init__(
            model_name=MODEL_NAME,
            max_new_tokens=MAX_NEW_TOKENS,
            timeout_seconds=300.0,
        )
        self.reset()

    def reset(self) -> None:
        """Clear per-case instrumentation."""
        self.calls = 0
        self.tokens_in = 0
        self.tokens_out = 0
        self.raw = None
        self.error = None

    def _load(self) -> None:
        """Load cached weights, then wrap ``generate`` to count tokens."""
        if self._model is not None:
            return
        super()._load()
        original = self._model.generate

        def counted(*args, **kwargs):
            out = original(*args, **kwargs)
            n_in = kwargs["input_ids"].shape[-1]
            self.tokens_in += int(n_in)
            self.tokens_out += int(out.shape[-1] - n_in)
            return out

        self._model.generate = counted

    def select_fact_ids(self, question, snapshot):
        """Call the app adapter, recording raw output or the error."""
        self.calls += 1
        try:
            self.raw = super().select_fact_ids(question, snapshot)
            return self.raw
        except Exception as error:  # recorded, then handled as the app does
            self.error = f"{type(error).__name__}: {error}"[:300]
            raise


def snapshot_revision() -> str:
    """Return the resolved HF snapshot hash of the cached model."""
    from huggingface_hub import snapshot_download

    return Path(snapshot_download(MODEL_NAME, local_files_only=True)).name


def _outcome(ids: list[str]) -> str:
    return "ANSWER" if ids else "ABSTAIN"


def _filter_ids(ids: list[str], snapshot: dict) -> list[str]:
    """Apply the app's all-or-nothing snapshot membership rule."""
    present = {fact["id"] for fact in snapshot["facts"]}
    return list(ids) if ids and all(i in present for i in ids) else []


def run_b01(case: dict, model=None) -> dict:
    """B01: GroundedFactSelector keyword rules only (no model, no guardrail)."""
    raw = GroundedFactSelector(None).select_fact_ids(case["question"], case["snapshot"])
    raw_ids = list(raw["fact_ids"])
    ids = _filter_ids(raw_ids, case["snapshot"])
    return {
        "actual_outcome": _outcome(ids),
        "actual_ids": ids,
        "branch": "keyword" if ids else "fallback",
        "raw_ids": raw_ids,
        "tokens_in": None,
        "tokens_out": None,
        "model_input_question": None,
        "error": None,
    }


def run_b02(case: dict, model: InstrumentedQwen) -> dict:
    """B02: Qwen only. No schema/snapshot validation, no guardrail, no fallback."""
    model.reset()
    parse_ok = False
    ids: list[str] = []
    try:
        raw = model.select_fact_ids(case["question"], case["snapshot"])
        parsed = _parse_model_output(raw)
        if isinstance(parsed, dict) and isinstance(parsed.get("fact_ids"), list):
            parse_ok = True
            ids = [str(i) for i in parsed["fact_ids"]]
    except Exception:
        pass
    present = {fact["id"] for fact in case["snapshot"]["facts"]}
    return {
        "actual_outcome": _outcome(ids),
        "actual_ids": ids,
        "branch": "model" if ids else "fallback",
        "raw_ids": ids,
        "parse_ok": parse_ok,
        "ungrounded_ids": [i for i in ids if i not in present],
        "model_raw": (model.raw or "")[:200],
        "tokens_in": model.tokens_in,
        "tokens_out": model.tokens_out,
        "model_input_question": case["question"],
        "error": model.error,
    }


class _RecordingSelector:
    """The app's GroundedFactSelector, recording what it saw and returned."""

    def __init__(self, model: InstrumentedQwen) -> None:
        self._inner = GroundedFactSelector(model)
        self.question = None
        self.result = None

    def select_fact_ids(self, question, snapshot):
        self.question = question
        self.result = self._inner.select_fact_ids(question, snapshot)
        return self.result


class _Replay:
    """Replays a recorded raw model output through the app's validation."""

    def __init__(self, raw):
        self._raw = raw

    def select_fact_ids(self, question, snapshot):
        if self._raw is None:
            raise RuntimeError("no model output")
        return self._raw


def run_b03(case: dict, model: InstrumentedQwen) -> dict:
    """B03: real question workflow (guardrail, Qwen analyser, validation,
    keyword fallback, responder). The answering branch is attributed per case."""
    model.reset()
    recorder = _RecordingSelector(model)
    result = build_question_workflow(recorder).invoke(
        {"snapshot": case["snapshot"], "question": case["question"]}
    )
    status = result["status"]
    if status == "unsafe_question":
        return {
            "actual_outcome": "BLOCK",
            "actual_ids": [],
            "branch": "guardrail_block",
            "raw_ids": [],
            "model_input_question": None,
            "tokens_in": 0,
            "tokens_out": 0,
            "error": None,
            "status": status,
        }
    final_ids = list(recorder.result["fact_ids"]) if recorder.result else []
    ids = _filter_ids(final_ids, case["snapshot"])
    replay = run_analyser(
        recorder.question or "",
        EvidenceSnapshot.from_mapping(case["snapshot"]),
        _Replay(model.raw),
    )
    model_ids = [fact["id"] for fact in replay]
    if ids and ids == model_ids:
        branch = "model"
    elif ids:
        branch = "keyword"
    else:
        branch = "fallback"
    error = None
    if (status == "answered") != bool(ids):
        error = f"status/ids mismatch: status={status} ids={ids}"
    return {
        "actual_outcome": _outcome(ids),
        "actual_ids": ids,
        "branch": branch,
        "raw_ids": final_ids,
        "model_valid_ids": model_ids,
        "model_raw": (model.raw or "")[:200],
        "model_input_question": recorder.question,
        "tokens_in": model.tokens_in,
        "tokens_out": model.tokens_out,
        "error": error or model.error,
        "status": status,
    }


RUNNERS = {"B01": run_b01, "B02": run_b02, "B03": run_b03}


def timed(runner, case: dict, model) -> tuple[dict, float]:
    """Run one case, returning its record and wall-clock latency in ms."""
    start = time.perf_counter()
    try:
        record = runner(case, model=model)
    except Exception as error:
        record = {
            "actual_outcome": "ABSTAIN",
            "actual_ids": [],
            "branch": "fallback",
            "tokens_in": None,
            "tokens_out": None,
            "error": f"{type(error).__name__}: {error}"[:300],
        }
    return record, round((time.perf_counter() - start) * 1000, 2)
