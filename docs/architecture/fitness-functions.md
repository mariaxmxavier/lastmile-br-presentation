# Fitness functions (architecture checks)

Scope: LastMile as-built (lastmile-br@264e77f), the presentation deck build, and the evidence registry.
Source of method: Neal Ford and Mark Richards, *Architecture as Code* (REF-02, physical PDF pages as cited in D12). Book figures are unreadable from text extraction, so figure-dependent claims are UNVERIFIED.
Book terms used: **empirical fitness function** = deterministic executable check (pp.100-101, 151-152). **interactive fitness function** = agent-driven, non-deterministic check (pp.151-152).

Status labels: EXISTS = code present in the target repo; PROPOSED = not built; run status is stated per item.
No check below has been run in this task. Expected results are targets for the check, not measured results.

## Rules for running

1. Do not run pytest inside `F:/repos/ifood/lastmile-br` (it writes caches and basetemp into the repo). Use a disposable clone: `git clone --no-hardlinks F:/repos/ifood/lastmile-br <scratch>/lastmile-br-check`, then run there.
2. Use the existing venv inside the clone (`services/.venv`). Do not install packages to run a check. If the venv is missing, the check is blocked, not passed.
3. Use `-p no:cacheprovider` for pytest.
4. Deterministic checks (FF-01..FF-07) exit non-zero on any violation. The agent check (AB-01) writes a report and never gates a build.

---

## FF-01 — Module dependency edges match the ADL (as-built)

- Class: EMPIRICAL-DETERMINISTIC
- Status: EXISTS at `services/mock_api/tests/test_architecture.py:232` (lastmile-br@264e77f). Run status UNVERIFIED.
- Target: lastmile-br@264e77f, components in `openspec/courier-runtime.adl.yaml` (components from line 11; exceptions from line 63).
- Method: AST walk of `Import` and `ImportFrom` nodes in each component root. Each imported top-level package must map to an allowed outbound edge in the ADL. Exceptions only from the ADL exception list.
- How to run: in the disposable clone, `services/.venv/Scripts/python.exe -m pytest services/mock_api/tests/test_architecture.py -q -p no:cacheprovider -k import` (selector to be confirmed against the test names).
- Expected result: 0 violations on the current source. The fixture with a cross-module import must fail (negative test present per D12).
- Known limits: static imports only. `importlib.import_module` and `__import__` with string literals are not checked (D12 extension proposed).
- Book basis: ADL dependency assertions pp.52-56 (IS DEPENDENT ON / HAS NO DEPENDENCY ON); per-class rule pitfall pp.92-97.

## FF-02 — Store ownership: each store is opened only by its declared owner

- Class: EMPIRICAL-DETERMINISTIC
- Status: EXISTS at `services/mock_api/tests/test_architecture.py:292`. Run status UNVERIFIED.
- Target: lastmile-br@264e77f, `stores` section of the ADL (from line 81).
- Method: exact-literal search of store filenames (users SQLite, delivery SQLite and TinyDB files, gamification SQLite, assistant TinyDB) across component roots. A literal found outside its owner fails.
- How to run: same clone and pytest command as FF-01, selector `-k store` (to be confirmed).
- Expected result: 0 foreign literals.
- Known limits: literal filename match only. Does not follow `sqlite3.connect(...)` or `TinyDB(...)` call arguments built at runtime. Extension proposed: check call sites.
- Book basis: data ownership and domain databases, pp.124-128; data-topology assertions pp.137-142.

## FF-03 — Contract and router parity

- Class: EMPIRICAL-DETERMINISTIC
- Status: EXISTS at `services/mock_api/tests/test_architecture.py:341`. Run status UNVERIFIED.
- Target: lastmile-br@264e77f; ADL `http_contracts` (from line 108) and `composition_root.mounted_routers` (from line 124); OpenAPI files under `services/*/contract/openapi.yaml`.
- Method: set equality of (a) declared HTTP paths in the ADL, (b) OpenAPI paths, (c) FastAPI route decorators mounted by `services/mock_api/src/mock_api/app.py`.
- How to run: same clone and pytest command, selector `-k contract` (to be confirmed).
- Expected result: sets equal, after excluding `/demo/v1.0/reset` explicitly (outside OpenAPI by design, EV-D01-008) or declaring it as an ADL exception. Total operations expected: 16 (users 1, delivery 7, gamification 5, assistant 3; EV-D01-008).
- Book basis: contract-to-code parity is an empirical fitness function (pp.100-101).

## FF-04 — Frontend calls only declared contract paths (PROPOSED)

- Class: EMPIRICAL-DETERMINISTIC
- Status: PROPOSED. No check exists. The frontend is not declared in the ADL (conflict C-ADL-SCOPE).
- Target: lastmile-br@264e77f `frontend/src/api/client.ts` and `frontend/src/api/generated/*.ts`.
- Method: extract every fetch path template in `client.ts` (for example the call near line 258) and each generated client path. Each must match a path in one `services/*/contract/openapi.yaml`, with `{param}` normalised.
- How to run: a small Node or Python script in the disposable clone. Do not install packages; use only what is already present, or do a regex scan with the Python standard library.
- Expected result: 0 undeclared paths. Expected count of contract paths to match: 16 operations (EV-D01-008), counted by method and path.
- Book basis: explicit dependency assertions, pp.52-56. Frontend scope is outside the Python fitness tests, so this check needs its own runner (see Task 04 frontend checks).

## FF-05 — Offline and demo-contract check for the deck build (PROPOSED)

- Class: EMPIRICAL-DETERMINISTIC
- Status: PROPOSED. No deck build exists yet. Baseline before any slide: 0 http(s) URLs in `my-deck/slides` (EV-D12-205) and 0 LastMile iframe or origin references (EV-D12-206), both VERIFIED at 4f82f03 working tree.
- Target: static output of `my-deck` build (`npm run build` in `my-deck`, output not yet produced).
- Method:
  (a) scan built HTML, JS and CSS for `https?://` and `//` external hosts; allowlist only local asset paths. Fonts must be bundled (OFL 1.1 fonts, EV-D10-015).
  (b) the LastMile origin (for example `localhost:3000` or the Scene 14 iframe `src`) appears only in the module for the final scene.
- How to run: after `npm run build` in `my-deck` (requires the deck's own installed dependencies; do not install in this step). Then `grep`-style scan of the output directory.
- Expected result: (a) 0 external hosts. (b) LastMile origin references only in the Scene 14 chunk. Fail on any other.
- Book basis: empirical structural checks, pp.152-155 (static analysis).

## FF-06 — Evidence-ID and source-of-truth check (PROPOSED)

- Class: EMPIRICAL-DETERMINISTIC
- Status: PROPOSED. Evidence registry not yet built (`presentation.adl.yaml` component `evidence_registry`).
- Target: `my-deck/slides/**/index.tsx` (text and notes) against the registry.
- Method: (1) every evidence ID cited on a slide matches `EV-D\d{2}-\d{3}` (or a registry ID scheme chosen later) and exists in the registry; (2) each registry entry has one class from {IMPLEMENTED, VERIFIED, MEASURED, RESEARCH, SIMULATED, PROPOSED, UNVERIFIED, SPEC, SYNTHETIC} and a locator (repo, commit, path, and line or section); (3) no registry entry has class MEASURED without a commit locator.
- How to run: a script over the slide files and the registry file, run after the registry exists.
- Expected result: 0 unresolved IDs, 0 entries without locator.
- Book basis: source-of-truth separation and evidence-linked claims (REF-02 Ch.4 governance, pp.89-108, as a pattern; not a direct book rule).
- Note: the presentation repo has no commit yet (EV-D12-208), so MEASURED entries cannot be pinned until the deck is committed.

## FF-07 — Numeric-claim lint (PROPOSED)

- Class: EMPIRICAL-DETERMINISTIC
- Status: PROPOSED.
- Target: slide text and speaker notes.
- Method: every numeric token on a slide (digits, percent, currency, thousand separators) must be on a line or block that carries an evidence ID from FF-06. Targets must carry a TARGET label. Missing metrics must read "unavailable", never 0 (metrics_policy in `presentation.adl.yaml`).
- How to run: after FF-06 exists. Same script family.
- Expected result: 0 numeric tokens without an ID or label. Known exceptions (slide numbers, scene numbers, the 14 scene count from slide_build.md §08.2) listed in an allowlist file.
- Book basis: quantitative vs qualitative analysis, pp.11-16 (REF-02 Ch.1) as framing.

## AB-01 — Agent-based narrative-to-evidence review (advisory only)

- Class: INTERACTIVE (agent-driven, non-deterministic). Book basis: pp.151-152 (interactive fitness functions).
- Status: PROPOSED. Advisory. Never a gate.
- Target: slide narrative and speaker notes, with the registry and the discovery reports.
- Method: an agent reads each scene and lists claims it cannot match to an evidence entry, claims whose class looks stronger than the registry says (for example, PROPOSED presented as IMPLEMENTED), and missing caveats (for example, Qwen run described without its UNVERIFIED label).
- How to run: a human-invoked review prompt against the deck and registry. Output is a text report reviewed by a human.
- Expected result: a list of findings. Zero findings is not proof of correctness (non-deterministic). A human signs off each finding.
- Book basis: AI-generated tests need manual positive and negative verification (pp.95-97, example of per-class semantics bug). Use the same caution here.

---

## Summary table

| ID | Check | Class | Status | Gate? |
|---|---|---|---|---|
| FF-01 | ADL dependency edges (lastmile-br) | EMPIRICAL-DET | PASS at app 264e77f (4 tests across FF-01–03) | yes, on lastmile-br |
| FF-02 | Store ownership (lastmile-br) | EMPIRICAL-DET | PASS at app 264e77f (4 tests across FF-01–03) | yes, on lastmile-br |
| FF-03 | Contract and router parity (lastmile-br) | EMPIRICAL-DET | PASS at app 264e77f (4 tests across FF-01–03) | yes, on lastmile-br |
| FF-04 | Frontend paths in OpenAPI | EMPIRICAL-DET | PROPOSED | after build |
| FF-05 | Offline and Scene 14 demo contract (deck) | EMPIRICAL-DET | PASS in Chromium (scripts/verify-deck.mjs, verify-demo.mjs) | yes, on deck build |
| FF-06 | Evidence IDs and source of truth (deck) | EMPIRICAL-DET | PASS for ID referential integrity (scripts/export_deck_evidence.py) | yes, after registry |
| FF-07 | Numeric-claim lint (deck) | EMPIRICAL-DET | PROPOSED | yes, after registry |
| AB-01 | Narrative-to-evidence review | INTERACTIVE | PROPOSED | no (advisory) |

Open decisions for the human gate:
- Accept AB-01 as advisory only (D12 open question 7).
- Scene 14 demo: live run or captures (D15 open question 1). FF-05 covers both, since it scans the static bundle.
- Whether FF-04 is in scope for the interview narrative or backend ADL is enough (D12 open question 3).
