"""Sync the offline appendix with evidence cited in the fourteen scene modules."""
import json
import re
from pathlib import Path

import yaml

ROOT = Path(__file__).resolve().parents[1]
SLIDES = ROOT / "my-deck/slides"
TARGET = SLIDES / "lastmile/assets/evidence.json"


def main():
    registry = yaml.safe_load((ROOT / "docs/evidence/registry.yaml").read_text(encoding="utf-8"))
    records = {row["id"]: row for row in registry["records"]}
    if len(records) != len(registry["records"]):
        raise SystemExit("Duplicate evidence IDs")
    scene_ids = {}
    for slide in sorted(SLIDES.glob("s[0-9][0-9]-*/index.tsx")):
        scene = slide.parent.name[:3].upper()
        text = slide.read_text(encoding="utf-8")
        for identifier in set(re.findall(r"\bEV-[A-Za-z0-9]+(?:-[A-Za-z0-9]+)+\b", text)):
            if identifier in records:
                scene_ids.setdefault(identifier, []).append(scene)
    if set.union(*(set(scenes) for scenes in scene_ids.values())) != {f"S{i:02}" for i in range(1, 15)}:
        raise SystemExit("All 14 scenes must have a registered evidence ID")
    public_fields = ("id", "claim", "class", "repo", "commit", "locator", "limitations")
    evidence = [
        {**{field: row[field] for field in public_fields}, "scenes": scene_ids[identifier]}
        for identifier in sorted(scene_ids)
        for row in [records[identifier]]
    ]
    TARGET.write_text(json.dumps({"evidence": evidence}, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


if __name__ == "__main__":
    main()
