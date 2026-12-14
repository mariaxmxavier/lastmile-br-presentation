# LastMile Presentation Glossary

Terms 1-6 reused verbatim from `lastmile-research@85c5840 GLOSSARY.md`. Others added for the deck; source cited.

## Language (from lastmile-research)

**Market evidence**: A sourced observation or aggregate describing delivery operations, with its scope and limitations preserved.

**Courier report**: A courier's account of an episode or payment; its claims remain reported until independently verified.

**Verified payment**: A payment independently reconciled with authorized evidence for the same delivery.

**Destination knowledge**: A dated, reviewable observation about a destination or entrance; it does not itself grant access or permission.

**Golden case**: An evaluation example with an expected result reviewed independently of its generation.

**Experimental distribution**: A configured distribution used to exercise functionality without claiming population prevalence.

## Evidence classes (deck)

**IMPLEMENTED**: Present in code/config at the cited commit. Not proof it runs or works.
**VERIFIED**: Checked by an execution or inspection recorded in this project (e.g. validator re-run, EV-D06-002).
**MEASURED**: A number produced by a recorded run or count with a locator.
**RESEARCH**: Finding from sources or books; not a property of the app.
**SIMULATED**: Produced by synthetic generation; no population claim.
**PROPOSED**: Plan, target, spec or design not yet built or run.
**UNVERIFIED**: Claimed somewhere without artefact, or not checked.

## Domains (deck)

**APP**: lastmile-br@264e77f, the existing application.
**RESEARCH**: lastmile-research@85c5840 docs and data.
**DATASET**: Newly generated data (Kaggle-derived synthetic in lastmile-br; synthetic v1.0.0 in lastmile-research).
**EVAL**: Capability evaluated by an isolated, recorded run.
**V2**: mariaxmxavier/lastmile-br-v2, proposed; README only (EV-D08-002).

## Product and engineering terms

**D30 retention**: Share of eligible couriers allocated at local D0 whose D30 window closed and who completed at least one verified iFood delivery on local days D24–D30 inclusive. The denominator includes dropouts. Incomplete data without a verified return yields an unknown classification, with confirmed-only and upper-bound estimates. Proposed protocol (EV-D07-001); baseline unavailable.
**Cohort (D0)**: Couriers allocated on day 0 of the experiment (EV-D07-001).
**S01 / S05**: Product scenarios compared as whole packages; effect not attributable to one feature (EV-D07-009). Not the same as Q11.2 S1-S4.
**Grounded fact selection**: Model picks fact IDs from a prepared snapshot; templates render the answer. Not RAG (EV-D02-018, EV-D02-028).
**Guardrail**: Deterministic regex check that fails closed (D02, EV-D02-024). Runtime use of PIIMiddleware is UNVERIFIED (EV-D01-029).
**Modular monolith**: One deployable (`courier_api`) with service modules separated by ports (EV-D12-101).
**ADL**: Architecture Definition Language file `openspec/courier-runtime.adl.yaml` (EV-D12-101).
**Fitness function**: Automated architecture check; empirical = deterministic, interactive = agent-driven (EV-D12-007).
**OpenSpec change**: Folder with proposal/design/specs/tasks; checkbox done is not verification (EV-D01-030).
**SDD**: Spec-driven development (REF-01, D11).
**Evidence registry**: `docs/evidence/registry.yaml`, single source of truth for deck claims (ADR 0002).
**Demo fallback**: Ladder used when the S14 live demo fails: iframe -> new tab -> labelled static screenshot (ADR 0003, D-03).
**Keyword fallback**: App assistant path that answers by keyword rules instead of the model (EV-D02-013). The S14 demo runs keyword-only, `LASTMILE_ASSISTANT_QWEN=0` (ADR 0006, D-06).
**Evaluation harness**: Isolated code under `evaluation/` in this repo; reads source repos read-only; writes `evaluation/results/<run-id>/` (ADR 0004).
**GS-APP**: New app fact-selection golden set for the harness (D-02). PROPOSED until cases are human-approved.
**DS-01**: The lastmile-research 20-case golden set (extraction/retrieval/safety). Evaluates the research extraction pipeline, not the app.
**B01 / B02 / B03**: Harness baselines run on GS-APP before the interview (D-07, ADR 0004; definitions in docs/evaluation/plan.md).
**PROVISIONAL (research)**: Label for the lastmile-research DeepEval results at ac99292: research pipeline, `llama3.2:3b`, different task than the app, held-out contaminated (EV-D16-003, EV-D16-010).
**Fixture mode**: Frontend without `NEXT_PUBLIC_API_BASE_URL`; serves local fixtures (D15).
**Fidelidade**: Score 3 in >=8 of 13 weeks; OURO 400, DIAMANTE 850 (EV-D01-017).
**RTK estimate**: Byte/4 savings estimate from `rtk gain`; not provider tokens (EV-D09-018).
**Held-out**: Golden cases reserved for final evaluation, not tuning (EV-D06-009, 10 dev / 10 held-out).
