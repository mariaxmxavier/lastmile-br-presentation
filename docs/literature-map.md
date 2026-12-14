# Literature map: REF-01/02/03 -> presentation decisions

Sources: discovery D11 (REF-01), D12 (REF-02), D13 (REF-03). PDF pages are physical pages as reported there (REF-01 +/-1). All book items are class RESEARCH; they describe method, not LastMile outcomes. Book file locations not recorded in repo (D10 gap).

- **REF-01** AI-Native Software Engineering (Early Release draft). Read: pp.6-28, 95-98, 172-175, 296-299 only.
- **REF-02** Architecture as Code. Read: pp.8-180. Body chapter numbering differs from TOC; cite body numbering + page.
- **REF-03** Shankar & Husain, AI evals book (375 pp). Read: partial (see D13 G-01); ch.2 and ch.9 not read.

| Book | Section | PDF pp. | Principle | LastMile application | Evidence IDs | Verification | Limitations |
|---|---|---|---|---|---|---|---|
| REF-01 | ch.1 | 16-18 | Engineer as orchestrator (define, assign, review, integrate/reject) | Agent roles G04-G09 with exclusive files (design.md) | EV-D11-002, EV-D11-011 | REVIEW of tasks ownership | Normative draft; no measured outcome |
| REF-01 | ch.1 | 23-25 | Intent / Constraints / Verification triad | Every task in tasks.md names AC verification | EV-D11-004 | INSPECT tasks.md vs spec ACs | Fig 1-1 is placeholder |
| REF-01 | ch.1 | 6-28 | Spec-first, SDD; silent ambiguity = semantic misalignment | OpenSpec change presentation-v1; lastmile-br has 6 changes | EV-D11-012, EV-D11-013, EV-D11-014 | INSPECT openspec tree | lastmile-br specs/ empty, archive empty; checkboxes not verification (EV-D01-030) |
| REF-01 | ch.8 opening | 296-299 | Five layered verification filters, human review last | Gates: SCRIPT -> BUILD -> REHEARSAL -> human G03/G09 | EV-D11-009, EV-D11-021 | AC30 QA report | Layers 3-4 (canary/runtime) absent in LastMile (UNVERIFIED) |
| REF-01 | ch.1 | 6-28 | HITL at spec review, output review, escalation | Storyboard gate G03; decisions D-01..D-08 human-only | EV-D11-011 | REVIEW | SDD ledger local-only (EV-D14-021) |
| REF-02 | ADL | 43-56 | Explicit IS DEPENDENT ON + HAS NO DEPENDENCY ON | Show ADL of courier_api modular monolith | EV-D12-006, EV-D12-101 | INSPECT adl.yaml | ADL omits frontend (EV-D12-113) |
| REF-02 | AI-generated tests | 95-97 | AI-generated architecture tests need positive and negative verification | test_architecture.py has negative fixtures | EV-D12-009, EV-D12-106 | Run tests (not yet run) | Run status UNVERIFIED; AST-only imports (EV-D12-107) |
| REF-02 | fitness functions | 100-101, 151-152 | Empirical (deterministic) vs interactive (agent) fitness functions | FF-05/FF-06 deterministic gates; AB-01 agent review advisory only | EV-D12-007, EV-D12-205, EV-D12-206 | AC25, AC26 | FF-04..06 PROPOSED |
| REF-02 | data validation | 156-162 | Data consistency via quiescence + hash compare | Analogy: SHA-256 manifest of originals unchanged | EV-D12-017, EV-D04-027 | INSPECT manifest | Hashes only for originals (D04 G-03) |
| REF-03 | lifecycle | 32-36 | Analyze-Measure-Improve; Analyze before metrics | Eval scene: failure modes first, metrics after | EV-D13-004 | REVIEW eval scene | Assumes real traces; only synthetic data exists |
| REF-03 | coding | 69, 75-82 | Open/axial coding; saturation ~100 traces | Plan for trace review in harness | EV-D13-004 | ADR 0004 | No traces collected |
| REF-03 | agreement | 99-102 | Percent agreement misleading; kappa >= 0.6 to validate judge | Do not show judge scores without kappa/TPR/TNR | EV-D13-007, EV-D13-024 | AC24 | Judge run failed; no labels |
| REF-03 | judge validation | 134-143 | Train/dev/test split; TPR/TNR; Rogan-Gladen; bootstrap CI | 20 golden cases 10 dev / 10 held-out; held-out untouched | EV-D13-012, EV-D13-013, EV-D13-014, EV-D06-009 | AC22, AC23 | 20 cases -> wide CI; 20 vs 60 open (EV-D13-022/023) |
| REF-03 | shipping | 149 | Decide on CI lower bound | Any eval claim shows CI, not point only | EV-D13-014 | REVIEW | No run yet |
| REF-03 | code vs judge | 128-131 | Prefer code checks; judges have biases | Grounded fact selection is checkable by expected fact IDs | EV-D02-028 | ADR 0004 | Keyword path confounds model attribution (EV-D02-013) |
| REF-03 | tool use / states | 194-215, 206-208 | Transition failure heatmap | Optional diagnostic for assistant nodes | EV-D13-020 | none yet | No states defined in repo; PROPOSED |
| REF-03 | - | - | L05 operational / L06 product levels | D30 metric as target only | EV-D13-021, EV-D07-001 | REVIEW | Book has no method for L05/L06 (D13 C-03) |

## Not covered / do not cite

- REF-01 pp.29-41, 99-129, 176-295, 300-397 unread.
- REF-02 figures unreadable (UNVERIFIED); pp.181-234 unread.
- REF-03 ch.2, ch.9 unread; Laban et al. 39% figure not verified against original paper.
