"""Run provenance: git SHAs, library versions and hardware (no host or user names)."""

import platform
import subprocess
import sys
from datetime import datetime, timezone
from pathlib import Path

sys.dont_write_bytecode = True

PRESENTATION_ROOT = Path(__file__).resolve().parents[2]
APP_ROOT = Path("F:/repos/ifood/lastmile-br")


def utc_now() -> str:
    """Return the current UTC time as an ISO-8601 string with a Z suffix."""
    return datetime.now(timezone.utc).isoformat(timespec="milliseconds").replace(
        "+00:00", "Z"
    )


def git_state(repo: Path, subpath: str | None = None) -> dict:
    """Read HEAD SHA and dirty flag from git (never hard-coded).

    Args:
        repo: Repository root.
        subpath: Optional path limiting the dirty check.

    Returns:
        ``{"sha": ..., "dirty": ...}``; values are None when git fails.
    """

    def run(*args: str) -> str | None:
        try:
            done = subprocess.run(
                ["git", "-C", str(repo), *args],
                capture_output=True,
                text=True,
                timeout=30,
            )
            return done.stdout.strip() if done.returncode == 0 else None
        except Exception:
            return None

    status_args = ["status", "--porcelain"] + (["--", subpath] if subpath else [])
    status = run(*status_args)
    return {
        "sha": run("rev-parse", "HEAD"),
        "dirty": None if status is None else bool(status),
    }


def _cim(cls: str, prop: str) -> str | None:
    try:
        out = subprocess.run(
            ["powershell", "-NoProfile", "-Command", f"(Get-CimInstance {cls}).{prop}"],
            capture_output=True,
            text=True,
            timeout=30,
        ).stdout.strip()
        return out.replace("\r", "").replace("\n", "; ") or None
    except Exception:
        return None


def machine_info() -> dict:
    """Describe the hardware without hostnames or usernames."""
    ram = _cim("Win32_ComputerSystem", "TotalPhysicalMemory")
    info = {
        "cpu": _cim("Win32_Processor", "Name"),
        "gpu_present": _cim("Win32_VideoController", "Name"),
        "gpu_used": "none",
        "ram_gb": round(int(ram) / 1e9, 1) if ram and ram.isdigit() else None,
        "os": f"{platform.system()} {platform.release()}",
    }
    try:
        import torch

        info["gpu_used"] = (
            torch.cuda.get_device_name(0)
            if torch.cuda.is_available()
            else "none (CUDA unavailable)"
        )
    except Exception:
        pass
    return info


def lib_versions() -> dict:
    """Return python and library versions (None when a library is missing)."""
    out = {"python": platform.python_version()}
    for name in ("torch", "transformers", "langchain", "langgraph"):
        try:
            out[name] = __import__(name).__version__
        except Exception:
            out[name] = None
    return out
