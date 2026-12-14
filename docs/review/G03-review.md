# G03 Independent Review (adversarial): G01–G03 outputs

Reviewer role: independent, adversarial. Date: 2026-12-14. Read-only for everything except this file.
Scope: `docs/**`, `openspec/**`, `GLOSSARY.md`, `THIRD_PARTY_LICENSES.md` in lastmile-br-presentation (HEAD 4f82f03; all reviewed files are untracked).
Anchors: lastmile-br@264e77f (still HEAD, matches). lastmile-research pinned at 85c5840, but **the local HEAD is now 78f3d85**, four commits later (see M1).
Hard rules kept: no `.env`/`.env.*` read, nothing installed, nothing committed, no other file modified.

**Verdict: FAIL for the storyboard gate as written.** No BLOCKER was found. Seven MAJOR findings must be fixed or explicitly accepted by the human before G03 approval. The structure (5 chapters, 14 scenes, 18,75 min, demo only in S14) is sound.

---

## 1. Check matrix

| # | Check | Result | Severity if failing | Notes |
|---|---|---|---|---|
| C01 | Exactly 5 chapters / 14 scenes in storyboard | PASS | — | storyboard.md §1 and scenes.yaml `chapters` match spec §08.1 (`docs/prompts/slide-build-v2.md:473-502`) |
| C02 | Storyboard and OpenSpec agree on scenes | **FAIL** | MAJOR | M5: design.md has 16 scenes, tasks.md says S01-S16 |
| C03 | Fits 15–20 min | PASS (UNVERIFIED until rehearsal) | MINOR | Sum recomputed = 18,75 min. Headroom is 1,25 min. Demo is 1,5 min including header check and fallback (m10) |
| C04 | Weight allocation | PASS, with a deviation | MINOR | Recomputed 4,0/5,25/7,25/2,25 min = 21/28/39/12%. Contribution is 12% against a 15% target (spec says the weights are priorities, not rigid) |
| C05 | Every scene has the full §08.3 contract | PASS (md) / PARTIAL (yaml) | MINOR | All 13 fields are present in storyboard.md for S01–S14. scenes.yaml has no `speaker_notes` field (m1) |
| C06 | Demo / iframe only in S14 | PASS | — | Only S14 uses iframe or the live app. S08 uses an illustrative, non-live example. spec AC17 matches |
| C07 | No fabricated or unsupported claims | **FAIL** | MAJOR | M2 (branch "registrado"), M4 ("Provado"), m4–m8 |
| C08 | Installed vs executed skills | PASS (registry) / PARTIAL (storyboard) | MINOR | skills-registry.md keeps INSTALLED and EXECUTED apart. S07 says "uma executada de fato", which asserts that 71 were not executed; the evidence only shows 1 with evidence of execution (m5) |
| C09 | Targets not shown as results | PASS | — | kappa ≥0,6 and TPR/TNR ≥0,8 are labelled target/protocol (plan.md §5). D30 is PROPOSED. S12 is framed as an experiment design |
| C10 | Research not shown as implemented | **FAIL** | MAJOR | M2: S09 presents proposed harness instrumentation as app behaviour. m6: GLOSSARY "Guardrail … PIIMiddleware" |
| C11 | Evidence records match sources (≥15 spot-checks) | **FAIL** (2 of 27 wrong) | MAJOR | §3: EV-D10-017 refuted; EV-D05-024 has a wrong locator. Storyboard has 3 mislinked IDs (M6) |
| C12 | Evidence currency (pinned commits still valid) | **FAIL** | MAJOR | M1: research HEAD moved and now contains committed DeepEval artefacts |
| C13 | Eval plan validity | **FAIL** | MAJOR | M3: the golden set (DS-01) task does not match the app's fact-ID task |
| C14 | Licensing: anything2explainer noncommercial | PASS (policy) / **FAIL** (facts) | MAJOR | PolyForm NC 1.0.0 is confirmed in `anything2explainer/LICENSE`. ADR 0005 and THIRD_PARTY say template/ and fonts are absent, which is false (M7) |
| C15 | Licensing: Remotion | UNVERIFIED | MINOR | THIRD_PARTY_LICENSES.md honestly marks the Remotion terms UNVERIFIED. They must be resolved before D-01 (m9) |
| C16 | No secrets / .env content | PASS | — | Pattern scan of the scope found no token, key or .env value. D03 truncates the fixture `sk_live_...`. `.env` is only mentioned as "exists, not read" (EV-D14-027) |
| C17 | No long book excerpts | PASS | — | D11–D13 and literature-map have 0 blockquotes and no quote over 120 chars from books. The only long quotes in D11 are repo paths and a repo commit message |
| C18 | No PII | PASS | — | Only the repo owner's GitHub handle appears (repo path). No personal data seen |
| C19 | Forbidden-phrase discipline in storyboard | PASS | — | "RAG" appears only in a negating form ("não é RAG"). DeepEval numbers appear only in the ban list |

---

## 2. Findings

### BLOCKER
None.

### MAJOR

**M1. Research repo moved past the pinned commit, and the "DeepEval uncommitted / no artefacts" conclusion is stale.**
- Evidence: `lastmile-research` HEAD = `78f3d85`. Commits after `85c5840`: `7de7a40` "Add provisional DeepEval harness for LastMile" (2026-12-14 09:18), `ab24cd3`, `f1aa3e8`, `78f3d85`. Now tracked: `docs/ai-evaluation/provisional-results.{md,json}`, `scripts/evaluate_ai_quality.py`, `tests/test_ai_evaluation.py`.
- `provisional-results.md` (at 78f3d85) reports schema 20/20, exact 3/10, mean field F1 0.550 and 13/20 flagged. Candidate model: `llama3.2:3b` via Ollama (not Qwen3-0.6B, not the app). Deterministic fixture metric with no LLM judge, and the held-out split is declared contaminated. Its header says "0 approved, 20 pending", while `cases.jsonl@85c5840` has `review_status: approved` ×20.
- Affected: registry EV-D06-012/-013, EV-D07-032, EV-D13-026; gap-analysis X10/R3; plan.md L02 row and §5; ADR 0004; presentation.adl.yaml:79; S10 notes ("níveis de modelo … bloqueados"); S11 notes.
- Fix: the human must decide on a re-baseline (keep 85c5840 and declare the drift, or move to 78f3d85). Either way, add new EV records. The numbers may only appear as **RESEARCH-domain, provisional, a different model (llama3.2:3b) on the research extraction task, held-out contaminated**. They are never app quality and never EVAL. The rationale "uncommitted, no artefacts" must be replaced.

**M2. S09 (the pilot scene) claims that the app records which branch answered. It does not.**
- storyboard.md S09 concept: "o ramo que respondeu fica registrado". Notes: "Cada resposta registra o ramo que a produziu, o que permite medir a taxa de fallback". scenes.yaml S09 has the same text.
- Contradicted by `docs/evaluation/plan.md:93` ("nada instrumenta qual branch … respondeu"), D02 open question 6, and code: `git grep -i -E "branch|fallback_used|answer_source|used_model|selected_by"` over `services/assistant` @264e77f returns no branch recording.
- This shows PROPOSED harness instrumentation as IMPLEMENTED app behaviour. Fix: label the branch panel "instrumentação proposta (harness), não existe no app" and rewrite the notes.
- Related in the same scene: the ladder "guardrail → schema → modelo → fallback" puts schema before the model. The runtime also does **not** validate against `output.schema.json`. It does a manual check of key and IDs (EV-D02-010, EV-D02-011). Rename the step to "validação do contrato (manual)" and order it after the model.

**M3. The eval plan runs B01–B03 (app fact-ID selector) on the golden set DS-01, which is a different task.**
- `cases.jsonl@85c5840` GOLD-001: `input.report` free text → `expected_behavior.extract {wait_minutes_approx, entrance}` (report extraction, retrieval and safety).
- The app's model selects only from `ALLOWED_FACT_IDS = {building_has_doorman, entry_street, gate_color}` (`services/assistant/domain/contracts.py:7`) over a 3-field route snapshot.
- plan.md §2 (DS-01 → L02, L03), L02 "Exact Match (conjunto de fact IDs) … DS-01" and §4 "mesmo dataset/split (DS-01)" are therefore invalid as written. S10 state 5 and S13 "golden set aprovado" imply the set evaluates the app assistant.
- Fix: state that DS-01 evaluates the research extraction capability, not the app. Define a separate app fact-selection set (PROPOSED, needs human approval), or mark L02 for the app as BLOCKED with no dataset.

**M4. S13 speaker notes overclaim "Provado".**
- "Provado: arquitetura, regras de domínio, pipeline de dados e um golden set aprovado."
- The architecture fitness tests' run status is UNVERIFIED (EV-D12-106). Domain-rule tests were not executed: only 265 collected (EV-D03-004), with 2 cached failures (EV-D03-007). The golden-set approval covers expected behaviour, not performance (EV-D06-009).
- This conflicts with the ban on "testes passam". Fix: "Implementado e declarado: arquitetura (ADL), regras de domínio. Medido: 28/28 checks do pipeline (snapshot). Verificado: golden set aprovado como comportamento esperado."

**M5. OpenSpec change drifts from the storyboard and the spec.**
- `openspec/changes/presentation-v1/design.md:54` lists 16 scenes with a different order (S15 V2, S16 apêndice). `tasks.md:29` says "Scenes S01-S16". The storyboard and spec §08.1 have exactly 14 scenes.
- Harness path: design.md:30/81, spec.md:46 and AC21 say `eval/`. plan.md §8 says `evaluation/`.
- `tasks.md:19` leaves 1.1 "Build registry" unchecked, although the registry exists, and its schema (`domain`, `path`, `line`, `verification`) differs from the actual registry fields (`locator`; no `domain` field, which AC06 needs).
- Fix: sync design and tasks to S01–S14, pick one harness path, and align the registry schema.

**M6. Storyboard evidence IDs are mislinked, and one class label conflicts with the registry.**
- S07 cites `EV-D09-014` as "Caveman sem evidência". The registry EV-D09-014 is "No context-mode references". Caveman is EV-D09-012/-013.
- S06 labels `EV-D01-030` as "6 changes OpenSpec" and `EV-D14-016` as "archive vazio". The registry has these reversed: EV-D14-016 = 6 changes, EV-D01-030 = 5/5 + archive empty.
- S01/S02 label EV-D05-013 (376 mil) as RESEARCH. The registry class is MEASURED. Pick one, since the badge must equal the registry (spec "Traceable claims").
- S01/S02 describe the 376 mil universe as "todos os papéis". The source says "incluindo principal/secundário" (trabalho principal e secundário) (`02-perdas-dos-entregadores/report.md`). Fix the wording.

**M7. A VERIFIED evidence record is false, and the licence docs inherit the error.**
- EV-D10-017 (VERIFIED, "reference/ and template/ absent in the clone"). Refuted: `anything2explainer@3bb0679` tracks 73 files under `reference/` and `template/`, including `template/public/fonts/*.ttf` and `fonts/LICENSE.md`.
- Propagated to ADR 0005:8, THIRD_PARTY_LICENSES.md:17,48 ("folder is absent … no font file is bundled") and skills-registry.md:264.
- Impact: more PolyForm-NC code is locally reachable than assumed, so the AC27 similarity grep must cover `template/` and `reference/`. The OFL fonts are present.
- Fix: reclassify EV-D10-017 as refuted/corrected, update ADR 0005 and THIRD_PARTY_LICENSES. The concept-only policy itself is correct.

### MINOR

- **m1.** scenes.yaml has no `speaker_notes` field. The notes exist only in storyboard.md, which claims the two files are synced. Add the notes or a pointer per scene.
- **m2.** EV-D05-024 locator says gaps.md "lines 9-10". The variables 4 and 5 rows are at **lines 12-13** (`Q11.2-minimal-data/gaps.md@85c5840`). The claim itself is correct.
- **m3.** S06 says verification "camadas 3 e 4 ausentes". D11 (P9 row) says layers **2–4** were not found.
- **m4.** S02 state 4 "Síntese das 3 dores priorizadas" has no evidence ID. Add an ID or `UNVERIFIED-PLACEHOLDER`.
- **m5.** S07 says "72 instaladas, 1 executada" without scope or hedging. The 72 are in lastmile-research `.claude/skills` (verified 72; `.agents/skills` also 72). Say "1 com evidência de execução (last30days); demais sem evidência". skills-registry.md:333 itself leaves this open. Other skills (OpenSpec propose/apply) were executed in lastmile-br, so scope the number.
- **m6.** GLOSSARY "Guardrail: Deterministic check (regex + PIIMiddleware)". Runtime use of PIIMiddleware is UNVERIFIED (EV-D01-029). GLOSSARY "Fallback" means demo captures, which collides with the S09 keyword fallback. Use two terms.
- **m7.** S01 notes "Não é na rota, que já é bem resolvida" has no evidence. S01 also uses "tempo improdutivo por turno" while the per-shift vs per-delivery definition is an open conflict (EV-D07-027, plan.md §10.6).
- **m8.** S08 notes "regras de keyword chegam às mesmas respostas nos casos que vi" implies observed runs. EV-D02-013 is a static read ("can produce"). Say "podem chegar".
- **m9.** Remotion licence terms are UNVERIFIED (THIRD_PARTY_LICENSES.md:13-14,36). Resolve them (company vs individual use) before D-01 approves `@remotion/player`. The Qwen3-0.6B model licence and the Kaggle dataset terms (EV-D04-005 "not checked") are not listed, although the deck shows them.
- **m10.** The time budget has no explicit transition or Q&A buffer. S14 is 1,5 min with a header check plus a possible 2-step fallback. Rehearsal (AC29) must confirm.
- **m11.** Registry class choices: EV-D02-044 (absence of metrics) is IMPLEMENTED, and EV-D01-030 (checkbox state) is PROPOSED. Both are odd. Consider UNVERIFIED for absence-of-metric claims so no "IMPLEMENTED" badge sits next to "indisponível".
- **m12.** `docs/prompts/slide_build.md` and `slide-build-v2.md` are byte-identical in size (57038). If they are duplicates, cite one canonical file. EV-D13-021 cites v2.

---

## 3. Evidence spot-checks (27 records opened at source)

| # | EV ID | Source checked | Result |
|---|---|---|---|
| 1 | EV-D01-001 | lastmile-br@264e77f `openspec/courier-runtime.adl.yaml:1-9` (modular_monolith, composition_root); `app.py:360-364` | SUPPORTED |
| 2 | EV-D01-008 | 4× `contract/openapi.yaml`: users 1 + delivery 7 + gamification 5 + assistant 3 = 16; all `openapi: 3.1.0` | SUPPORTED |
| 3 | EV-D01-028 | `app.py:218` `os.environ.get("LASTMILE_ASSISTANT_QWEN", "1") == "1"` | SUPPORTED |
| 4 | EV-D02-001 | `adapters/qwen/local_model.py:9-27` `model_name="Qwen/Qwen3-0.6B"` | SUPPORTED |
| 5 | EV-D02-009 | `git grep prompt.json -- *.py` → no loader | SUPPORTED |
| 6 | EV-D02-024 | `question_guardrail/prompt.json` 8 `detected_threats`; `node.py:11,15` 2 regex (`_SECRET_REQUEST_PATTERN`, `_INJECTION_PATTERN`) | SUPPORTED |
| 7 | EV-D02-031 | `local_model.py:99,103` `from_pretrained` with no `revision=` | SUPPORTED |
| 8 | EV-D02-033 | `services/assistant/evaluation/README.md:40-47` text matches; no log artefact (UNVERIFIED correct) | SUPPORTED |
| 9 | EV-D03-007 | `.pytest_cache/v/cache/lastfailed`: 2 `test_pii_middleware` parametrisations | SUPPORTED |
| 10 | EV-D04-005 | `docs/dataset/tables/index.md`: 378,843 / 368,999 / 400,834 / 951 / 4,824 | SUPPORTED |
| 11 | EV-D04-007 | `pipelines/brazil_delivery/run.py:125` default 42; `:629-630` rng + Faker seed | SUPPORTED |
| 12 | EV-D04-017 | `geo.py:146-165` docstring "two simplified GPS events … No route or trajectory" | SUPPORTED |
| 13 | EV-D04-025 | `data/synthetic/checks.json` 28 entries, 28 `passed` | SUPPORTED |
| 14 | EV-D12-106 | `services/mock_api/tests/test_architecture.py:204,232,292,341` 4 test defs | SUPPORTED |
| 15 | EV-D14-001 | `git rev-list --count HEAD` = 22; 21 on 2026-12-10, 1 on 2026-12-11 | SUPPORTED |
| 16 | EV-D14-003 | 9 commit bodies with "Co-Authored-By: Claude" | SUPPORTED |
| 17 | EV-D14-005 | `d3c27f3` + merge `93ff741` (copilot branch) | SUPPORTED |
| 18 | EV-D09-009 | `.claude/settings.json` @264e77f references `token-savings` (hook) | SUPPORTED |
| 19 | EV-D05-001 | lastmile-research@85c5840 `Q03-platform-selection/report.md` ¶1: 32,0%, 278 mil universe, 376 mil "universo mais amplo" | SUPPORTED |
| 20 | EV-D05-013 | `02-perdas-dos-entregadores/report.md`: 376 mil, "incluindo principal/secundário", 249 mil Sudeste | SUPPORTED (storyboard wording wrong, M6) |
| 21 | EV-D05-024 | `Q11.2-minimal-data/gaps.md`: vars 4 and 5 "Sem fonte" at lines 12-13, not 9-10 | PARTIAL (locator wrong, m2) |
| 22 | EV-D06-009 | `dataset/ai-evaluation/review.md` "approved all 20 … 2026-12-14"; `cases.jsonl` review_status approved ×20 | SUPPORTED |
| 23 | EV-D07-001 | `docs/product/metrics.md` D24–D30 numerator, allocated denominator | SUPPORTED |
| 24 | EV-D07-013 | `dataset/manifest.json` `experimental_reward_rules` 0.50 … 1.50 | SUPPORTED |
| 25 | EV-D07-018 | Q11 / Q11.1 / Q11.2 `simulation-parameters.csv` = 1674 + 117 + 36 = 1,827 data rows | SUPPORTED |
| 26 | EV-D14-010 | `git ls-tree 85c5840` `.claude/skills` 72, `.agents/skills` 72 | SUPPORTED |
| 27 | EV-D10-017 | `anything2explainer@3bb0679` `git ls-files reference template` = 73 files, fonts present | **REFUTED** (M7) |

Totals: 27 checked, 25 fully supported, 1 partial (locator), 1 refuted.
Not spot-checked (out of time box): D08 (gh remote), D09 local `rtk gain` values (local-machine, not reproducible from git), and book-page records D11–D13.

## 4. Required before the G03 human gate

1. Decide the research anchor (M1) and add EV records for the 78f3d85 provisional run, labelled as research, a different model and provisional.
2. Rewrite S09 branch and ladder claims (M2) and the S13 "Provado" claim (M4).
3. Re-scope DS-01 in plan.md, S10 and S13 (M3).
4. Sync design.md and tasks.md to 14 scenes and one harness path (M5).
5. Fix the EV links and labels in S01, S02, S06 and S07 (M6).
6. Correct EV-D10-017, ADR 0005 and THIRD_PARTY_LICENSES (M7).
7. Optional MINOR cleanups m1–m12.
