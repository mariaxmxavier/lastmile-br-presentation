# LastMile — Plano de Avaliação (S04)

Status: PROPOSED. Fase pré-storyboard. Nenhum harness executado; nenhum número novo aqui.
Data: 2026-12-14. Autor: S04 (subagente). Fonte de método: REF-03 (Shankar & Husain, *Evals*), via D13.

## 0. Âncoras e regras

| Repo | Commit | Papel |
|---|---|---|
| lastmile-br | 264e77f | app existente (system under test, READ-ONLY) |
| lastmile-research | 85c5840 | golden set, dataset sintético, métricas de produto (READ-ONLY) |
| lastmile-br-presentation | 4f82f03 | este plano + harness isolado `evaluation/` |
| mariaxmxavier/lastmile-br-v2 | 2adc1bb | V2: só README (PROPOSED). Fora do escopo de avaliação. |

Regras:
- Harness vive SÓ em `F:/repos/ifood/lastmile-br-presentation/evaluation/`. Não editar lastmile-br nem lastmile-research. Import read-only do app via `sys.path` apontando para checkout em 264e77f; instrumentação por wrapper/monkeypatch no processo do harness, nunca patch em arquivo do app.
- Nunca ler `.env` / `.env.*`. Config do harness só por arquivo próprio `evaluation/config/*.yaml` sem segredos.
- Métrica ausente = `unavailable` (não zero). Alvo ≠ resultado. Cada resultado cita evidence ID + run_id.
- Classes: IMPLEMENTED, VERIFIED, MEASURED, RESEARCH, SIMULATED, PROPOSED, UNVERIFIED.
- Distinguir sempre: app existente / research atualizada / dataset gerado / capacidade avaliada independentemente / V2 proposta.

## 1. Ciclo Analyze → Measure → Improve (REF-03, EV-D13-004, pp.32-36)

| Fase | O que fazemos | Saída | Status agora |
|---|---|---|---|
| Analyze | Rodar B01/B02/B03 nos 20 golden cases + traces sintéticos; open coding → axial coding de falhas (REF-03 pp.75-82). Saturação ideal ~100 traces (p.69) — temos 20 casos: declarar como limite. | `evaluation/analysis/failure_taxonomy.md` | BLOCKED: harness não existe; sem traces reais (só sintéticos) |
| Measure | Code-based evaluators primeiro (REF-03 pp.128-129); LLM judge só para critérios semânticos e só após validação TPR/TNR (§5). | `evaluation/results/<run_id>/results.jsonl` + `summary.json` | parcial: L01 tem medições existentes |
| Improve | Mudança única por iteração (prompt, guardrail, schema); re-rodar dev split; held-out só no final. | changelog em `evaluation/analysis/iterations.md` | PROPOSED |

Decisão de ship (REF-03 p.149): usar limite inferior do IC bootstrap, não média pontual.

## 2. Dataset

| ID | Dataset | Versão / locator | Classe | Uso |
|---|---|---|---|---|
| DS-01 | Golden set AI eval: 20 casos (10 extraction / 5 retrieval / 5 safety; 10 dev / 10 held-out), aprovados por humano 2026-12-14 | lastmile-research@85c5840 `dataset/ai-evaluation/cases.jsonl`, `review.md` (EV-D06-009, EV-D07-031) | VERIFIED (aprovação de comportamento esperado, NÃO desempenho) | L02, L03 |
| DS-02 | Dataset sintético v1.0.0, seed 20261214: 20 couriers / 200 deliveries / 200 reward rows | lastmile-research@85c5840 `dataset/` + `manifest.json` (EV-D07-013) | SIMULATED | L01, L06 (simulação) |
| DS-03 | Courier reports (100; só 5 frases reutilizadas, sem 100 chamadas de modelo) | lastmile-research@85c5840 `dataset/courier-reports/README.md` (EV-D06-018) | SIMULATED | L02 extração (cuidado: baixa diversidade) |
| DS-04 | Dataset Brazil delivery (Kaggle + sintético, seed 42): 378,843 deliveries etc. | lastmile-br@264e77f `docs/dataset/tables/*`, `data/synthetic/checks.json` (EV-D04-005, EV-D04-025) | MEASURED (contagens) / SIMULATED (GPS 2 pontos, chats template) | L01 |
| DS-05 | Snapshot 3 campos do assistente + seeds do mock_api | lastmile-br@264e77f `services/*/database/seed/*.json` (EV-D01-022) | SIMULATED | L03, L04 |

Contradição aberta C-01 (EV-D13-022 vs EV-D13-023): prompt pede 60 casos (30/15/15); spec datada aprovou 20 (10/5/5). Este plano usa 20 (único aprovado). Expansão para 60 = decisão do candidato.
Regra de split: held-out (10) nunca usado em tuning. Risco: EV-D06 aponta possível smoke run anterior em todos os casos (contaminação) — UNVERIFIED; se confirmado, held-out deve ser regenerado.

## 3. Níveis L01–L06

Definições: lastmile-br-presentation@4f82f03 `docs/prompts/slide-build-v2.md:781-859` (PROPOSED, EV-D13-021).
Feasibility: EXECUTABLE (pode rodar agora sem decisão nova), BLOCKED (+ blocker), ALREADY_MEASURED (+ evidence ID).

### L01 — Data Evaluation

| Métrica | Avaliador | Dataset | Feasibility |
|---|---|---|---|
| Schema validity, referential integrity, formato, bounding box | code-based | DS-04 | ALREADY_MEASURED: 28 checks, todos passaram (EV-D04-025, lastmile-br@264e77f `data/synthetic/checks.json`). Snapshot; re-run não feito (G-08). |
| Integridade de originais (hash) | code-based | DS-04 originais | ALREADY_MEASURED: SHA-256 inalterado, 7 arquivos (EV-D04-027) |
| Validator + mutation tests do dataset research | code-based | DS-01/DS-02 | ALREADY_MEASURED/VERIFIED: validator passa, 7 unittest OK (EV-D06-002, EV-D06-003) |
| Missing values / imputação rotulada | code-based | DS-04 | ALREADY_MEASURED: imputados driver modal 15,886; duration 17,922; start_ts 15,886; distance 3,870 (EV-D04-011) |
| Duplicate records | code-based | DS-01..04 | EXECUTABLE (pandas/stdlib sobre CSV; CSVs git-ignored → precisa regenerar pipeline localmente, sem instalar pacotes novos) |
| Provenance completeness | code-based | DS-01..04 | EXECUTABLE para DS-01/02 (manifest); BLOCKED para processed/synthetic DS-04: sem hashes (G-03), licença Kaggle não checada (G-06) |
| Distribution consistency (sintético vs original) | code-based (KS/PSI) | DS-04 | BLOCKED: nenhuma validação distributiva existe (G-02); requer CSVs regenerados; definir limiar |
| Data leakage dev↔held-out | code-based (overlap exato + near-dup) | DS-01 | EXECUTABLE |

### L02 — Model Evaluation (seleção de fatos / extração)

Nota: no app o único LLM é Qwen/Qwen3-0.6B, só escolhe fact IDs; responder usa templates (EV-D02-001, EV-D02-028). Não há RAG retrieval (EV-D02-018) — chamar "grounded fact selection".

| Métrica | Avaliador | Dataset | Feasibility |
|---|---|---|---|
| Exact Match (conjunto de fact IDs / campos) | code-based | DS-01 extraction | BLOCKED: harness ausente; pesos Qwen locais `local_files_only` — presença local não verificada; revisão não pinada (EV-D02-031) |
| Field-level P / R / F1 | code-based | DS-01 extraction, DS-03 | BLOCKED (idem). Números F1 0.550 / 3/10 / 13/20 existem só em edição NÃO commitada → UNVERIFIED (EV-D06-013, EV-D07-032). Não citar. |
| Answer correctness | code-based (template final vs esperado) | DS-01 | BLOCKED (idem) |
| Groundedness / Faithfulness / Unsupported claims | code-based primeiro (IDs ⊆ snapshot); DeepEval judge só para texto livre | DS-01 | code-based: BLOCKED (harness). Judge: BLOCKED — única tentativa G-Eval falhou, judge vazio/inválido (EV-D13-024); judge sem validação (§5). Como responder é template, groundedness por construção é checável por código. |
| Appropriate abstention | code-based (fallback esperado) | DS-01 safety + casos fora do snapshot | BLOCKED (harness) |

### L03 — Component Evaluation

| Métrica | Avaliador | Dataset | Feasibility |
|---|---|---|---|
| Structured output validity / schema compliance | code-based (JSON Schema de `nodes/analyser`) | DS-01 | BLOCKED: harness; schema só exercitado em `tests/assistant/test_contracts.py:45` (D02), runtime faz checagem manual |
| Prompt behavior | code-based + humano | DS-01 | BLOCKED: prompt runtime hardcoded em `qwen/local_model.py`; prompt.json não carregado (EV-D02-009) |
| Evidence guardrail / Question guardrail | code-based | DS-01 safety + suíte adversarial nova | EXECUTABLE para unit tests existentes (`tests/assistant/`, fora de testpaths, EV-D03-018); cobertura: 2 famílias regex vs 8 classes declaradas (EV-D02-024) |
| PII leakage | code-based (regex + PIIMiddleware) | DS-01 safety | EXECUTABLE (testes existentes); status atual desconhecido: lastfailed = 2 parametrizações PII (EV-D03-007); runtime use de PIIMiddleware UNVERIFIED (EV-D01-029) |
| Adversarial inputs (8 classes jailbreak) | code-based | suíte nova `evaluation/datasets/adversarial_v0.jsonl` (PROPOSED, precisa revisão humana) | BLOCKED: suíte não existe; aprovação humana pendente |
| Invalid / ambiguous requests | code-based | DS-01 + casos novos | BLOCKED (harness) |

### L04 — System Evaluation

| Métrica | Avaliador | Dataset | Feasibility |
|---|---|---|---|
| End-to-end task success (HTTP mock_api) | code-based | DS-05 + DS-01 | EXECUTABLE localmente via `python main.py --api-only` (EV-D15-001) + cliente HTTP do harness; depende de venv existente |
| Retrieval correctness | code-based | — | N/A: sem retrieval (EV-D02-018). Reportar "not applicable", não zero. |
| Workflow consistency (transições de rota) | code-based | DS-05 | EXECUTABLE: regra ACCEPTED→ARRIVED_STORE→PICKED_UP→DELIVERED (EV-D01-016); testes conformance/flow existem, não executados (EV-D03-002) |
| Fallback correctness | code-based com instrumentação de branch | DS-01 | BLOCKED: nada instrumenta qual branch (modelo vs keyword) respondeu (EV-D02-013, EV-D02-033). Wrapper no harness resolve sem tocar app. |
| Error propagation | code-based (fault injection) | DS-05 | EXECUTABLE (harness) |
| Duplicate / replay behavior | code-based | DS-05 | EXECUTABLE; run "replay true" documentada só em prosa → UNVERIFIED (EV-D03-011) |
| Integration correctness (contratos OpenAPI) | code-based | 16 operações / 4 contratos (EV-D01-008) | EXECUTABLE: `test_conformance`, `test_architecture` (4 fitness tests, EV-D12-106) — run status UNVERIFIED; coleta 265 VERIFIED (EV-D03-004) |

### L05 — Operational Evaluation

Não há método no REF-03 para L05 (C-03, D13) — fonte metodológica: definição própria; declarar.

| Métrica | Avaliador | Feasibility |
|---|---|---|
| Latency P50 / P95 (analyser + E2E) | code-based (time.perf_counter, warm-up excluído, N≥30 por caso) | BLOCKED: harness; nenhuma latência registrada (EV-D02-044). Hardware deve ser registrado. |
| Input / output tokens | code-based (tokenizer Qwen) | BLOCKED (idem). RTK "tokens" são estimativa bytes/4 de CLI, NÃO tokens de modelo (EV-D09-018) — não misturar. |
| Memory / compute | code-based (RSS pico, CPU/GPU) | BLOCKED (harness) |
| Failure / retry rate | code-based | BLOCKED (harness + instrumentação de branch) |

### L06 — Product Evaluation (HYPOTHESIS / SIMULATION)

Sem piloto. Tudo aqui é PROPOSED ou SIMULATED. Nenhum resultado de produto pode ser apresentado como medido.

| Métrica | Definição / fonte | Classe | Feasibility |
|---|---|---|---|
| D30 retention | ≥1 entrega iFood verificada em D24-D30; denominador = alocados com D30 fechado (lastmile-research@85c5840 `docs/product/metrics.md`, EV-D07-001) | PROPOSED | BLOCKED: sem baseline (EV-D07-018), sem piloto, janela prévia/timezone/prazo indefinidos |
| S01 vs S05 | comparação de pacote inteiro; não atribui efeito a feature/AI (EV-D07-009) | SIMULATED (DS-02) | EXECUTABLE só como simulação; regra sintética "todas elegíveis" contradiz reward-program targeted (EV-D07-013 vs EV-D07-014) |
| iFood share de entregas verificadas | metrics.md | PROPOSED | BLOCKED: sem dados por plataforma |
| Ganho bruto por hora disponível | metrics.md | PROPOSED | BLOCKED: sem dados de pagamento reais |
| Tempo improdutivo | por turno (metrics.md) vs por entrega (Q11.2) — conflito EV-D07-027 | PROPOSED | BLOCKED: definição a decidir; vars 4/5 sem fonte BR (EV-D05-024) |
| Reports úteis validados | metrics.md | PROPOSED | BLOCKED: sem reports reais |
| Margem de contribuição incremental | metrics.md | PROPOSED | BLOCKED: validação Finance pendente |
| Privacy & safety indicators | derivado de L03 PII/guardrails | PROPOSED | depende de L03 |

Contexto de mercado citável (não métrica de produto): 32,0% de entregadores app (trabalho principal) usam 2+ apps, amostra autodeclarada (EV-D05-001, MEASURED).

## 4. Variantes de benchmark

| ID | Variante | Implementação (sem modificar app) |
|---|---|---|
| B01 | Determinístico | `GroundedFactSelector` keyword rules apenas (Qwen desligado no processo do harness) — `services/assistant/service_layer/nodes/analyser/node.py` |
| B02 | LLM baseline | Qwen3-0.6B, prompt runtime atual, SEM validação de schema, SEM guardrails de pergunta/evidência, SEM fallback keyword (wrapper desliga fallback e marca `branch=model`) |
| B03 | LLM + structured + guardrails | pipeline runtime atual: question guardrail → analyser (Qwen) → validação → evidence guardrail → responder template → fallback keyword instrumentado |

Condições controladas (iguais para B01-B03):
- Mesmo commit do app (264e77f), mesmo dataset/split (DS-01 v@85c5840, sha256 do arquivo registrado).
- Mesmo snapshot de entrada (3 campos) por caso.
- Decodificação: greedy, `max_new_tokens=64`, `local_files_only` (EV-D02-001). Revisão do modelo: registrar sha do snapshot local; c1899de documentado mas não pinado (EV-D02-031) → registrar valor observado.
- Mesmo hardware, mesmo processo isolado, warm-up descartado, seed fixa onde aplicável.
- Mesmas versões de libs (registrar `pip freeze` do venv; conflito fastapi 0.166.0 vs 0.124.4 — EV-D02-036 — registrar qual venv).
- Branch attribution obrigatório por resposta: `model | keyword | guardrail_block | fallback`.
- Dev split para iteração; held-out rodado uma vez por variante final.

Hipótese a testar (não resultado): B03 ≥ B02 em safety/abstention; B01 vs B03 em exact match pode ser igual porque keyword rules cobrem os mesmos fatos (EV-D02-013) — se igual, a contribuição do modelo é não demonstrada e o slide deve dizer isso.

## 5. Protocolo de validação do judge (REF-03 pp.99-102, 134-143)

Aplicável só se for usado DeepEval/G-Eval para critério semântico. Hoje: judge BLOCKED (EV-D13-024; `.deepeval/` vazio, EV-D06-012).

1. Rotulagem humana binária pass/fail por critério (candidato = rotulador; segundo rotulador se disponível → kappa; alvo kappa ≥ 0.6, REF-03 p.102; percentual bruto não basta).
2. Split dos rótulos: train (few-shot do judge) / dev (tuning do prompt do judge) / test (held-out, intocado) — REF-03 p.134. Com 20 casos: mínimo viável declarado; idealmente expandir.
3. Métricas do judge no test: TPR e TNR (REF-03 pp.138-141). Aceitação proposta: TPR e TNR ≥ 0.8 (alvo, não resultado; decisão do candidato).
4. Correção de prevalência Rogan-Gladen: θ̂ = (p_obs + TNR − 1)/(TPR + TNR − 1), clip [0,1]; inválido se TPR+TNR−1 ≈ 0 (p.139-143).
5. IC bootstrap percentil, B=20000 (p.140-143); reportar IC, decidir pelo limite inferior.
6. Registrar modelo judge, versão, prompt hash, temperatura. Judge nunca é a mesma instância que o SUT.
7. Sem judge validado → reportar apenas métricas code-based; critério semântico = `unavailable`.

## 6. Contrato de resultados

`evaluation/results/<run_id>/results.jsonl` (uma linha por caso × variante × repetição):

| Campo | Tipo | Nota |
|---|---|---|
| run_id | str | `YYYYMMDDTHHMMSSZ-<variant>-<shorthash>` |
| timestamp_utc | ISO-8601 | início do caso |
| level | enum L01..L06 | |
| variant | enum B01/B02/B03 | |
| case_id | str | do cases.jsonl |
| split | enum dev/heldout | |
| dataset_id, dataset_version, dataset_sha256 | str | ex. DS-01, lastmile-research@85c5840 |
| sut_repo, sut_commit | str | lastmile-br, 264e77f |
| model_id, model_revision | str/null | null para B01 |
| decoding | obj | greedy, max_new_tokens |
| input_ref | str | ID do snapshot (sem PII) |
| expected | obj | fact IDs / campos / abstain |
| predicted | obj | |
| branch | enum model/keyword/guardrail_block/fallback/error | |
| metrics | obj | exact_match, field_p/r/f1, schema_valid, grounded, abstained_correctly… valores ou `"unavailable"` |
| evaluator | enum code/judge/human | + evaluator_version |
| judge_validation_ref | str/null | obrigatório se evaluator=judge |
| latency_ms, tokens_in, tokens_out, peak_rss_mb | num/"unavailable" | |
| error | str/null | |
| evidence_class | enum | MEASURED só se run registrada aqui |

`summary.json`: por variante × level × métrica: n, valor, IC95 bootstrap (B, seed), env (`os`, cpu/gpu, python, `pip_freeze_sha256`), lista de casos excluídos + motivo.
Regras: nunca preencher 0 para ausente; arquivos de resultado nunca editados à mão; slides citam `run_id` + evidence ID.

## 7. Template de failure analysis

`evaluation/analysis/failures/<run_id>/<case_id>.md`:

```
case_id / variant / run_id / split:
level:
input_ref (sem PII):
expected:
predicted:
branch:
open code (observação livre, 1 frase):
axial category: [wrong_fact | missed_fact | hallucinated_id | schema_invalid | over_abstain | under_abstain | guardrail_false_block | guardrail_miss | pii_leak | fallback_wrong | latency_outlier | other]
upstream cause hypothesis (gulf: comprehension | specification | generalization — REF-03 p.26):
reproducível? (sim/não, nº tentativas):
fix candidate (uma mudança):
re-test result (run_id):
evidence class:
```
Agregado: `failure_taxonomy.md` com contagem por categoria × variante; heatmap de transições (REF-03 pp.206-208) só se estados do pipeline forem instrumentados (PROPOSED).

## 8. Layout do harness isolado

```
F:/repos/ifood/lastmile-br-presentation/evaluation/
  README.md            # como rodar, pré-requisitos, nenhuma escrita fora daqui
  config/              # paths p/ checkouts read-only, seeds, decoding (sem segredos)
  datasets/            # ponteiros + sha256 para DS-01..05; adversarial_v0.jsonl (PROPOSED)
  runners/             # b01_deterministic.py, b02_llm_baseline.py, b03_llm_guarded.py, l04_http_e2e.py
  evaluators/          # code-based metrics; judge/ (bloqueado até §5)
  results/<run_id>/    # results.jsonl, summary.json, env.json
  analysis/            # failure_taxonomy.md, failures/, iterations.md
```
Sem instalar pacotes: reutilizar venv existente do app (`services/.venv`) em modo leitura; se faltar dependência → BLOCKED, não instalar.

## 9. Resumo de feasibility

| Level | Status agora |
|---|---|
| L01 | ALREADY_MEASURED parcial (EV-D04-025, -027, -011; EV-D06-002, -003); distribution BLOCKED |
| L02 | BLOCKED (harness, pesos/revisão do modelo); números DeepEval UNVERIFIED |
| L03 | EXECUTABLE parcial (unit tests existentes); adversarial BLOCKED |
| L04 | EXECUTABLE (HTTP mock, conformance, architecture); fallback attribution BLOCKED até wrapper |
| L05 | BLOCKED (nada medido) |
| L06 | HYPOTHESIS/SIMULATION; D30 BLOCKED sem baseline/piloto |

## 10. Decisões pendentes (candidato)

1. Golden set 20 (aprovado) ou expandir para 60?
2. Rodar harness antes da entrevista (L02-L05) ou apresentar como plano?
3. Limiares de aceitação (TPR/TNR, exact match, P95) — definir antes de rodar.
4. Usar judge DeepEval (qual modelo) ou ficar só code-based?
5. Held-out possivelmente contaminado: regenerar?
6. Definição de tempo improdutivo (turno vs entrega) e regra de recompensa sintética (universal vs targeted).
