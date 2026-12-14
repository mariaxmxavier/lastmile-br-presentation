# S01 — Gap analysis (implementation vs research)

Sources: discovery reports D01-D15 (docs/discovery/). Repos: lastmile-br@264e77f (app), lastmile-research@85c5840 (research), lastmile-br-presentation@4f82f03 (deck), mariaxmxavier/lastmile-br-v2@2adc1bb (V2), mariaxmxavier/oxide (tooling). No repo was re-scanned. Every claim points to an EV-ID from the discovery reports. All locators are in the D-reports.

Update 2026-12-14 (F2): research re-baselined to lastmile-research@ac99292 by D16 (EV-D16-001). Rows 5, 8 and 9, X09, X10, X31, R3 and section 3 now reflect D16 and the approved human decisions D-01..D-08. Presentation repo committed at 015a056 (D-08).

Update 2026-12-14 (G03-review-2 fixes): research re-baselined again to lastmile-research@b828c4e by D17 (19 commits after ac99292; datasets and provisional results unchanged, evaluator code moved; EV-D17-001..012). X31 resolved by EV-D17-003; X32 added (EV-D17-008). App harness results now have registry rows EV-EVAL-* (N2). R13 wording aligned to "2-4".

Precedence rule: research docs > research data > product specs > evaluation artifacts > executable code > recorded test runs > V2 specs. A research update does not prove that the app implements it.

Classes: IMPLEMENTED, VERIFIED, MEASURED, RESEARCH, SIMULATED, PROPOSED, UNVERIFIED. "unavailable" means no evidence exists. It does not mean zero.

---

## 1. Capability matrix

Columns: Existing app (lastmile-br@264e77f) | Updated research (lastmile-research@85c5840, re-baselined to @ac99292 for rows 5, 8, 9) | New datasets | Independently evaluated | V2 proposed (lastmile-br-v2@2adc1bb).

| # | Capability | Existing app | Updated research | New datasets | Independently evaluated | V2 proposed |
|---|---|---|---|---|---|---|
| 1 | Modular monolith, 4 services, composition root | IMPLEMENTED (EV-D01-001, EV-D12-101); no cross-service imports (EV-D01-006) | n/a | n/a | Architecture fitness tests exist (EV-D12-106), run status UNVERIFIED | unavailable (EV-D08-005) |
| 2 | API contracts (16 ops, 4 OpenAPI 3.1) | IMPLEMENTED (EV-D01-008) | n/a | n/a | Contract/router parity test exists, not run (EV-D12-106) | unavailable |
| 3 | Route state machine | IMPLEMENTED (EV-D01-016) | n/a | n/a | Unit tests exist, not run (EV-D03-002) | unavailable |
| 4 | Gamification: fidelidade 8/13, OURO 400 / DIAMANTE 850, ranking 1.0/1.2/1.5 | IMPLEMENTED (EV-D01-017, EV-D01-019) | Research proposes targeted add-on, not fixed (EV-D07-014, PROPOSED) | Synthetic S05 reward rule makes all deliveries eligible, 0.50/1.00/1.50 BRL (EV-D07-013, SIMULATED) | none | Named in V2 README only (EV-D08-004, PROPOSED) |
| 5 | Courier assistant (LLM) | Qwen3-0.6B in-process; it selects fact IDs and fixed templates render the reply (EV-D02-001, EV-D02-028). Default-on (EV-D01-028) | Golden cases: 10 extraction, 5 retrieval, 5 safety (EV-D06-009) | 20 research golden cases (DS-01, report extraction task, not the app's fact-ID task). Approval recorded 2026-12-14 (EV-D07-031), recorded again in bc7de86; the provisional results header listing them as pending is stale (EV-D16-011 superseded by EV-D17-003). App set GS-APP: 53 cases reviewed by the user 2026-12-14 (D-10) | App: one "real run" in prose only, UNVERIFIED (EV-D02-033, EV-D03-011). Keyword rules can give the same answers as the model (EV-D02-013). App quality metrics unavailable (EV-D02-044) until B01-B03 run on GS-APP (D-07) | "AI-powered courier assistance" one-liner (EV-D08-004) |
| 6 | "RAG" | No retrieval: no embeddings, no vector index, no retriever (EV-D02-018). It is grounded fact selection | Retrieval cases in golden set (EV-D06-009) | 5 retrieval golden cases | none | unavailable |
| 7 | Guardrails / PII | Deterministic regex: 2 jailbreak families vs 8 classes in prompt.json (EV-D02-024). PIIMiddleware runtime use UNVERIFIED (EV-D01-029). Last cache shows 2 PII cases failed (EV-D03-007) | Safety golden cases (5) | 5 safety cases | none | unavailable |
| 8 | AI evaluation (DeepEval, G-Eval, judge) | No eval metrics in repo (EV-D03-015) | Provisional DeepEval harness and results now committed (7de7a40..ac99292, EV-D16-001, EV-D16-002). Research pipeline, `llama3.2:3b`, PROVISIONAL: schema 20/20, fixture rules 7/20, extraction exact 3/10, mean field F1 0.550 (n=10), flagged 13/20 (EV-D16-003, EV-D16-004). Deterministic metric, no LLM judge; G-Eval blocked (EV-D16-009). Held-out contaminated (EV-D16-010). Results predate HEAD harness, no generation metadata (EV-D16-012, EV-D16-013) | n/a | App: none yet. Research run is RESEARCH/PROVISIONAL, not EVAL. No TPR/TNR, kappa or CI (D13) | "AI evaluation" one-liner |
| 9 | Eval framework L01-L06 | none | Research harness covers only the extraction/retrieval/safety fixtures (EV-D16-003) | GS-APP PROPOSED (D-02) | none; harness `evaluation/` planned with B01-B03 (ADR 0004) | PROPOSED in deck spec (EV-D13-021); L05/L06 have no book method |
| 10 | Delivery dataset (Kaggle-derived) | Pipeline IMPLEMENTED, 12 stages. 378,843 deliveries etc. (EV-D04-005, MEASURED). 28 checks passed (EV-D04-025). Seed 42 (EV-D04-007) | n/a | Processed and synthetic CSVs are git-ignored (EV-D04-028) | Integrity checks only. No distributional validation (D04 G-02) | unavailable |
| 11 | Synthetic GPS | 2 events per delivery, no trajectory (EV-D04-017) | n/a | 757,686 events (D04) | none | unavailable |
| 12 | Synthetic chats | Faker pt_BR templates, no LLM (EV-D04-021) | Research: no real dialogue corpus with a usable licence (EV-D05-019) | 378,843 chats (D04) | none | unavailable |
| 13 | Scenario labels | SUCCESS/AMBIGUOUS/ANOMALOUS/FAILED counts (EV-D04-015, MEASURED, but heuristic labels) | n/a | n/a | none | unavailable |
| 14 | Research dataset v1.0.0 (seed 20261214) | not in app | Product docs | 20 couriers / 200 deliveries / 200 reward rows (SIMULATED, D07). Validator passes and 7 tests OK (EV-D06-002, EV-D06-003, VERIFIED) | Validator re-run by D06 | unavailable |
| 15 | Courier reports (llama3.2:3b) | none | Metadata recorded | 100 reports built from 5 reused sentences, not from 100 model calls (EV-D06-018) | none | unavailable |
| 16 | Market and problem evidence | n/a | 32,0% multi-app, SIDRA 10070 (EV-D05-001, MEASURED sample). 376 mil couriers PNAD, all roles (EV-D05-013). Incident intervals UNVERIFIED (EV-D05-009) | n/a | n/a | n/a |
| 17 | D30 retention metric / pilot S01 vs S05 | none | Metric defined, PROPOSED (EV-D07-001). Baseline unavailable (EV-D07-018). Effect cannot be attributed (EV-D07-009) | Simulated scenarios S01/S05 | none | unavailable |
| 18 | Frontend (Next 16, 7 screens, console, RAG explainer) | IMPLEMENTED (D15). Fixture and live modes (D01) | n/a | n/a | Vitest: only money.test.ts recorded as passed (EV-D03-009) | unavailable |
| 19 | Test suite | 224 static Python test defs; 265 collected (EV-D03-004, VERIFIED); about 153 Vitest calls | n/a | n/a | No full run and no CI (EV-D03-017). The cache shows 327 node IDs (EV-D03-005) | unavailable |
| 20 | Spec-driven development / AI-native workflow | 6 OpenSpec changes, checkbox-done, archive empty (EV-D01-030, EV-D14-016). SDD ledger is local-only (EV-D14-021). 9 commits carry a Claude trailer (EV-D14-003) | 72 skills installed; only last30days was executed (EV-D14-010, EV-D14-025) | n/a | none | unavailable |
| 21 | Token tooling (RTK / Oxide / Caveman) | RTK Stop hook tracked (EV-D09-009) | n/a | n/a | rtk gain 18.2% / 23.8%, byte/4 estimates (EV-D09-018, EV-D09-019). Caveman and context-mode: no evidence (EV-D09-014) | n/a |

Summary: the app implements architecture, rules and a minimal LLM path. The research adds problem evidence, a proposed metric and a small approved golden set. Nothing independently measures assistant quality. V2 is a one-line README.

---

## 2. Contradictions and their resolution

R = resolution applied under the precedence rule, or a decision escalated to the candidate.

| ID | Contradiction | Sources | Resolution |
|---|---|---|---|
| X01 | Qwen is opt-in per the README but default-on in code | lastmile-br README:74-76 vs app.py:218 (EV-D01-028) | Both sources are in the app repo. Code is executable evidence and the README is a stale doc. Say "default-on in code at 264e77f". Candidate decides the demo mode |
| X02 | Assistant described as keyword-only vs instantiates Qwen | mock_api README vs app.py | Describe as hybrid: keyword rules plus Qwen. Model attribution is unprovable (EV-D02-013) |
| X03 | "RAG" label vs no retriever | commit 264e77f / explainer vs code (EV-D02-018) | Call it "grounded fact selection". Do not say RAG |
| X04 | prompt.json described as the structured prompt, but no code loads it; prompt is hardcoded | design.md:43-45 vs local_model.py (EV-D02-009) | Code wins on runtime behaviour. Present prompt.json as design intent (PROPOSED) |
| X05 | 8 jailbreak classes in spec vs 2 regex families in code | EV-D02-024 | Claim 2 families only |
| X06 | Qwen revision c1899de pinned in eval README vs not pinned in code or THIRD_PARTY_LICENSES | EV-D02-031 | Revision is not pinned |
| X07 | fastapi 0.166.0 vs 0.124.4; uvicorn 0.38.0 vs 0.56.0 | EV-D02-036; D15 | Unresolved dependency drift. Do not cite versions on slides |
| X08 | README says 5 seed records; seeds have 7/10/3/37 | EV-D01-022 | Data files win. Cite actual counts or omit |
| X09 | Golden set of 60 cases (prompt doc) vs 20 cases (dated spec, approved) | EV-D13-022 vs EV-D13-023, EV-D06-009 | Decided (D-02, 2026-12-14): the 20-case set stays with the research extraction pipeline; the app gets a new set GS-APP. Present 60 as the original plan only if asked |
| X10 | DeepEval numbers were uncommitted at 85c5840; now committed at ac99292 as provisional | EV-D06-013, EV-D07-032 vs EV-D16-003, EV-D16-004 | Superseded: artefacts now exist. Decided 2026-12-14: show in S11 only as PROVISIONAL, research pipeline, `llama3.2:3b`, different task than the app; held-out contamination as a failure-analysis case. Never app quality or EVAL |
| X11 | Synthetic reward rule makes all deliveries eligible vs reward-program recommending targeted eligibility | EV-D07-013 vs EV-D07-014 | Research doc outranks research data. Policy = targeted (PROPOSED). The dataset is a simulation artifact that diverges from policy |
| X12 | 12 MVP variables (variables.md) vs 7 core variables (dataset README) | EV-D07-015 | variables.md (research doc) is authoritative. The dataset implements a subset |
| X13 | Unproductive time per shift vs per delivery | EV-D07-027 | metrics.md (product spec) wins over the Q11.2 data file. Use "per shift" |
| X14 | Scenario IDs S01/S05 vs S1-S4; D30 also used as a source ID | D07 | Use product IDs S01/S05 and add a glossary note |
| X15 | 278 mil (SIDRA, main job) vs 376 mil (PNAD, all roles) | D05 C1 | Different universes, not a contradiction. Never mix them on one slide. Label the universe |
| X16 | LaDe licence: Apache-2.0 card vs CC BY-NC article | EV-D05-018 | Treat as non-commercial. Methodology reference only |
| X17 | "Synthetic GPS trajectories" vs 2 points per delivery | EV-D04-017 | Code wins. Say "2-point simulated events" |
| X18 | Imputation draws from the category distribution (README) vs P5-P95 donor band (code) | EV-D04-012 | Code wins. Say "P5-P95 donor band" |
| X19 | "Published v2 dataset" vs no tag or version field | D04 C-04 | Cite commit 94e09c5, not "v2" |
| X20 | dataset README says "pending" golden status; validator requires "approved" | EV-D06-026 | Code wins. The README is stale |
| X21 | Ollama "report generation" vs 5 sentences reused, no 100 calls | EV-D06-018 | Say reports are templated. Do not claim LLM-generated reports |
| X22 | OpenSpec tasks checked vs archive/specs empty | EV-D01-030, EV-D14-016 | A checkbox is not verification. Say "implemented per task list, not archived or verified". add-rag-explainer is 2/3 |
| X23 | `pytest services -q` omits tests/assistant; 327 cached node IDs vs 265 collected | EV-D03-018, EV-D03-005 | Cite 265 collected (VERIFIED). Pass/fail unavailable |
| X24 | RTK hook described as global vs repo tracks a Stop hook; local gain shows no hook | EV-D14-031, D09 | Present RTK numbers as "byte/4 estimate", or omit |
| X25 | Deck rule "no new deps" vs spec requiring Remotion Player and Motion | EV-D10-004 vs EV-D10-026 | Blocker. Candidate decides. Default: CSS/SVG plus native Open Slide transitions |
| X26 | Motion model Haiku vs sonnet vs Sonnet across prompt docs | EV-D10-024 | Process only. Candidate picks one |
| X27 | Spec root components/ vs Open Slide rule against sibling files | D10 | Candidate decides |
| X28 | ADL scope (backend) vs architecture.mmd (includes frontend) | EV-D12-113 | The ADL governs and the diagram is illustrative. Frontend is ungoverned |
| X29 | Port 8000 used by both mock_api and the standalone assistant | D15 | Demo uses mock_api only |
| X30 | SDD ledger BASE 12045c39 ≠ HEAD 264e77f | D11 | The ledger predates HEAD. Do not cite it as HEAD state |
| X31 | cases.jsonl shows approved x20 vs provisional results "0 approved, 20 pending" | EV-D16-011, EV-D17-003 | Resolved (D17): approval recorded in bc7de86 and the case files; the results header is stale. Say "approval recorded; results header stale" |
| X32 | Spec/plan say Qwen3 8B generated the remaining courier reports vs reports.jsonl 100/100 llama3.2:3b | EV-D17-008 | Unresolved. Do not claim Qwen3 provenance for any report until the user confirms |

---

## 3. Missing evidence (all "unavailable")

- **Assistant quality:** accuracy, groundedness, fallback rate, latency, tokens, refusal rate (EV-D02-044, EV-D03-015). No fact-selection eval set for the app itself.
- **Qwen run:** no log, timestamp or raw output for the documented run (EV-D02-033).
- **Judge validation:** no TPR/TNR, kappa or bootstrap CI (D13). Research DeepEval results exist but are provisional with a deterministic metric; no LLM judge ran (EV-D16-009). No per-run generation metadata (EV-D16-012).
- **Test results:** no full pytest or Vitest pass/fail at HEAD. No CI. No coverage. PII failures last seen in cache, current status unknown.
- **Architecture fitness tests:** never run (EV-D12-106).
- **Retention:** no D30 or churn baseline. No sample size, thresholds or budget (EV-D07-018).
- **Business case:** no incremental-orders or margin estimate. No adoption, retention or hourly-earnings data.
- **Research variables:** customer response time and portaria wait have no Brazilian public source (EV-D05-024).
- **Synthetic data realism:** no distributional validation vs originals. No hashes for outputs. No lockfile.
- **Licences:** licences unresolved for Kaggle dataset, UserSim, Cebrap, Delivery Center, iFood portal, Weni, Foxy Burger; Meituan NC; LaDe conflict; anything2explainer PolyForm NC; pele.mjs.
- **V2:** no architecture, spec, eval plan or relation to v1 (EV-D08-005).
- **Runtime of the deck stack:** no install, no lockfile. iframe and header behaviour UNVERIFIED (EV-D15-038). Deck files were untracked at 4f82f03 (EV-D12-208); now committed at 015a056 (D-08).
- **Provenance:** coding-agent models not pinned. Two large commits (740c486, a22b8d4) have no trailer. Share of AI-assisted work is not measured.

---

## 4. Risks to claims in the talk

| Risk | Claim at risk | Severity | Mitigation |
|---|---|---|---|
| R1 | "We use RAG" | High | Say "grounded fact selection over a 3-field snapshot". No retriever exists |
| R2 | "The LLM answers couriers" | High | Templates render every reply. The model only picks IDs, and keyword rules can produce the same output. Show it as a safety-by-design choice, not as model capability |
| R3 | Showing research DeepEval scores (F1 0.550 etc.) as app quality | High | Show only in S11 with labels PROVISIONAL / research pipeline / llama3.2:3b / different task, EV-D16 IDs, contaminated held-out as failure case. Results predate HEAD harness: re-run at ac99292 recommended |
| R4 | "Tests pass" / test counts as quality | High | Say "265 tests collected; full run not recorded". Run the suite before the interview if allowed |
| R5 | "Model chose gate_color in a real run" | Medium | Label UNVERIFIED or drop. Commit a log first |
| R6 | Retention / impact claims (D30 lift) | High | Metric is PROPOSED, baseline unavailable, effect not attributable. Present as experiment design only |
| R7 | GPS "trajectories", LLM-generated chats or reports | Medium | Say 2-point simulated events, Faker templates, templated reports |
| R8 | Mixing 278 mil and 376 mil, or 32,0% as an iFood fact | Medium | Label universe and source (SIDRA sample, self-reported, all platforms) |
| R9 | Gamification rules as real iFood policy | Medium | State the origin (team decision vs public iFood info). Open question from D01 |
| R10 | Synthetic reward rule shown as product policy | Medium | Policy = targeted (PROPOSED). The simulation diverges |
| R11 | Licence exposure (LaDe, Meituan, UserSim, anything2explainer, Kaggle) | Medium | Methodology mentions only. No data on slides. Reimplement concepts, do not copy code |
| R12 | V2 shown as a planned architecture | Medium | One labelled PROPOSED line, or omit |
| R13 | "Spec-driven, verified workflow" | Medium | Checkboxes and a local ledger are not verification. Say "spec-driven; verification layers 2-4 absent" |
| R14 | Token-savings numbers presented as provider tokens | Low | Label "RTK estimate (bytes/4)" or omit |
| R15 | Live demo failure (iframe headers, port 8000 clash, Qwen download, local_files_only) | High | Use captures plus fixture mode as fallback. Live app only in Scene 14. Verify headers beforehand |
| R16 | Deck deps (Remotion Player / Motion) breaking the Open Slide rules | Medium | Get the candidate's decision. Default to no new deps |
| R17 | iFood branding in an interview deck | Low | Candidate confirms (DESIGN.md calls it an internal mockup) |
| R18 | Overclaiming AI eval framework L01-L06 | Medium | PROPOSED. L05/L06 have no method |

---

## 5. Safe claim set (usable now)

- Modular monolith with 4 services and 16 operations in 4 OpenAPI contracts; no cross-service imports (IMPLEMENTED).
- Domain rules for route states, fidelidade, tiers and ranking are coded (IMPLEMENTED).
- Kaggle-derived pipeline: 378,843 deliveries; 28/28 integrity checks passed in the recorded run; seed 42 (MEASURED / IMPLEMENTED).
- Small LLM (Qwen3-0.6B, local) used only to select facts, behind template output and deterministic guardrails (IMPLEMENTED; quality unavailable).
- Research validator and 7 unit tests pass (VERIFIED). The 20 research golden cases exist; user approval is recorded (bc7de86, EV-D17-003); the provisional results header is stale.
- App harness B01-B03 on GS-APP v0.1 (53 cases, reviewed by the user 2026-12-14, D-10): MEASURED, cited via EV-EVAL-* rows (e.g. pass 33/32/39 of 53; B03 vs B01 not significant).
- Research provisional run (llama3.2:3b, research pipeline): extraction exact 3/10, mean field F1 0.550, held-out contaminated (RESEARCH, PROVISIONAL, EV-D16-003, EV-D16-004, EV-D16-010).
- 32,0% of app couriers (main job) used 2+ apps (SIDRA 10070, MEASURED sample).
- D30 retention metric is defined as a proposal with explicit unknown-bounds handling (PROPOSED).
