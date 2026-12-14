# ADR 0002: Evidence registry

Status: Proposed · Date: 2026-12-14

## Context

Discovery (D01-D15) found many overclaim risks: "RAG" without retrieval (EV-D02-018), "GPS trajectories" vs 2 events (EV-D04-017), DeepEval numbers only in uncommitted docs (EV-D06-013), checkbox-done tasks (EV-D01-030), test counts that disagree (EV-D03-004 vs EV-D03-005). Presentation repo has no committed deck files (EV-D12-208).

## Decision

One YAML file `docs/evidence/registry.yaml`, owned by the Evidence curator (G04). Entry fields:

```yaml
- id: EV-D04-017
  claim: Exactly two GPS events per delivery; no route generated
  class: IMPLEMENTED   # IMPLEMENTED|VERIFIED|MEASURED|RESEARCH|SIMULATED|PROPOSED|UNVERIFIED
  domain: DATASET      # APP|RESEARCH|DATASET|EVAL|V2
  repo: lastmile-br
  commit: 264e77f
  path: pipelines/brazil_delivery/geo.py
  line: 146-165
  verification: file inspection (D04)
  value: null          # numeric value if any; null = indisponível
```

Rules: source precedence as in design.md; slides cite IDs only; missing values null -> "indisponível"; targets class PROPOSED; contradictions kept as separate entries, never averaged.

## Consequences

+ Single source; FF-06 can check slides mechanically.
- Upkeep cost; values must be re-anchored if source repos move past 264e77f/85c5840.

## Verification

AC03, AC04, AC05, AC08, AC26 (FF-06 script).
