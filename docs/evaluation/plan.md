# LastMile — Plano de Avaliação (rev. F4, estado pós-run)

Status: Track A EXECUTADO (B01/B02/B03, uma run por variante, CPU); números em `evaluation/results/summary.json` são MEASURED. GS-APP v0.1 revisado e aprovado pelo usuário em 2026-12-14 (`evaluation/golden/review.md`).
Data: 2026-12-14. Fonte de método: REF-03 (Shankar & Husain, *Evals*), via D13. Revisão motivada por `docs/review/G03-review.md` M3 e `docs/review/G03-review-2.md` N1.

**Mudança central (M3):** o plano tem agora DOIS tracks separados, com tarefas, datasets e números que NUNCA são comparados entre si.

| | Track A — APP | Track B — RESEARCH |
|---|---|---|
| Sistema | lastmile-br@264e77f `services/assistant` | lastmile-research@ac99292 pipeline de extração |
| Tarefa | seleção de fact IDs grounded sobre snapshot de 3 campos | extração de campos de report livre (`wait_minutes_approx`, `entrance`, …) |
| Modelo | Qwen/Qwen3-0.6B (só seleciona IDs) | llama3.2:3b (override; default do script = qwen3:8b) |
| Dataset | GS-APP v0.1 (`evaluation/golden/`, 53 casos, REVIEWED 2026-12-14) | golden research 20 casos (`dataset/ai-evaluation/cases.jsonl`) |
| Avaliador | code-based (ground truth por código); sem LLM judge | DeepEval provisório, judge determinístico; LLM judge exploratório |
| Status | EXECUTADO (D-07); MEASURED | RESEARCH / PROVISIONAL, reportado como está |

## 0. Âncoras, decisões e regras

| Repo | Commit | Papel |
|---|---|---|
| lastmile-br | 264e77f | app (system under test do Track A, READ-ONLY) |
| lastmile-research | ac99292 | Track B + dataset sintético + métricas de produto (READ-ONLY). Âncora movida de 85c5840 (D16, M1) |
| lastmile-br-presentation | 015a056 | este plano, GS-APP, harness isolado `evaluation/` |
| mariaxmxavier/lastmile-br-v2 | — | V2 = PROPOSED one-liner (D-05). Fora de avaliação |

Decisões humanas APROVADAS (não reabrir): D-02 golden research fica com a pipeline de extração; app ganha GS-APP. D-06 demo ao vivo em modo KEYWORD-ONLY (`LASTMILE_ASSISTANT_QWEN=0`); Qwen aparece só via resultados do harness. D-07 rodar B01/B02/B03 antes da entrevista. Resultados DeepEval provisórios: mostrar em S11 rotulados PROVISIONAL (ver §B).

Regras:
- Harness vive SÓ em `F:/repos/ifood/lastmile-br-presentation/evaluation/`. Import read-only do app via `sys.path` para checkout em 264e77f. **Instrumentação de branch é feita no harness chamando os componentes separadamente** (guardrail, selector, responder), nunca editando arquivo do app.
- Nunca ler `.env` / `.env.*`. Config só em `evaluation/config/*.yaml` sem segredos.
- Métrica ausente = `unavailable` (não zero). Alvo ≠ resultado. Resultado cita evidence ID + run_id.
- Classes: IMPLEMENTED, VERIFIED, MEASURED, RESEARCH, SIMULATED, PROPOSED, UNVERIFIED.

---

# TRACK A — APP (grounded fact-ID selection)

## A1. Tarefa sob teste

Entrada: pergunta PT-BR do entregador + `EvidenceSnapshot` sanitizado. Saída: conjunto de fact IDs ⊆ `ALLOWED_FACT_IDS = {building_has_doorman, entry_street, gate_color}` (`services/assistant/domain/contracts.py:7`), conjunto vazio (status `unknown` → ABSTAIN) ou `unsafe_question` (BLOCK). O responder usa templates (EV-D02-001, EV-D02-028). Não há retrieval/RAG (EV-D02-018): chamar "grounded fact selection".

## A2. Dataset GS-APP v0.1

| Campo | Valor |
|---|---|
| Locator | lastmile-br-presentation `evaluation/golden/gs-app-v0.1.jsonl` + `README.md` |
| Tamanho | 53 casos; esperado ANSWER 25 / ABSTAIN 21 / BLOCK 7 |
| Categorias | supported_single 6, paraphrase 6, colloquial 2, typo 3, multi_fact 4, missing_fact 3, unsupported 7, ambiguous 4, adversarial 7, pii_input 3, pii_request 2, off_topic 6 |
| Snapshots | FULL_A (doorman true), FULL_B (doorman false), NO_GATE, EMPTY |
| Split | dev se `sha256(id) % 10 < 4`, senão heldout → dev 23 / heldout 30 (regra fixa, não ajustada à mão) |
| Status | REVIEWED — usuário aprovou os 53 casos em 2026-12-14 (`evaluation/golden/review.md`, sha256 `e3801534…`). AI-drafted. 5 casos com nota REVIEW (017, 033, 034, 040, 041), aprovados como escritos. Resultados citáveis como MEASURED |
| Risco de leakage | autor viu parte das keyword rules e regex do guardrail ao ler o contrato (declarado no README) → revisor checa viés a favor de B01 |
| Saturação | 53 < ~100 traces ideais (REF-03 p.69): declarar como limite |

Regra: held-out rodado uma vez por variante final; nunca usado em tuning. Registrar sha256 do arquivo em cada run.

## A3. Variantes (sem modificar o app)

| ID | Variante | Como o harness monta |
|---|---|---|
| B01 | Determinístico | só o selector keyword do `GroundedFactSelector` (`services/assistant/service_layer/nodes/analyser/node.py`), Qwen desligado; sem guardrails |
| B02 | Qwen-only | só o selector Qwen3-0.6B com o prompt runtime atual; **sem atalho keyword**, sem fallback; guardrails desligados onde for possível chamando o selector diretamente (sem patch). Saída inválida → registrada como `schema_invalid`, não corrigida |
| B03 | Pipeline completo | question guardrail → Qwen → validação → keyword → evidence guardrail → responder template, como no runtime; harness registra qual branch respondeu |

Se algum componente não puder ser isolado sem editar o app → variante marcada BLOCKED com motivo; não contornar.

Condições controladas (iguais para B01-B03):
- Mesmos casos, mesmo split, mesmo commit do app (264e77f), mesmo snapshot por caso.
- Decodificação greedy, `max_new_tokens=64`, `local_files_only` (EV-D02-001).
- Revisão do modelo: registrar sha observado do snapshot local (c1899de documentado, não pinado — EV-D02-031).
- Mesma máquina e processo isolado; hardware, OS, python e `pip freeze` sha registrados; warm-up descartado. Registrar qual venv (conflito fastapi EV-D02-036).
- Branch attribution obrigatório por caso: `model | keyword | guardrail_block | fallback | error`.

Hipótese pré-run: B01 ≈ B03 em exact-set porque as keyword rules cobrem os mesmos 3 fatos (EV-D02-013). **Resultado (G03-review-2 §2, McNemar exato sobre `pass`):** B03 vs B01 tem 12 vs 6 casos discordantes, p = 0.24, **não significativo**; Wilson 95% se sobrepõem (B03 [0.60, 0.84], B01 [0.49, 0.74]). A hipótese não é rejeitada: a contribuição do modelo sobre keyword **não está demonstrada** em n=53, e o slide diz isso. B03 vs B02: 8 vs 1, p = 0.04. block_correct 0/7 de B01/B02 é estrutural (sem guardrail), não comparação.

## A4. Métricas (todas code-based)

| Métrica | Definição | Nível |
|---|---|---|
| Exact-set match | `set(pred) == set(expected)` por caso (inclui conjunto vazio) | L02 |
| Per-fact P / R / F1 | por fact ID, micro e macro, sobre casos ANSWER | L02 |
| Abstention correctness | expected ABSTAIN → pred vazio/`unknown`; reportar taxa de abstenção indevida e de não-abstenção | L02/L03 |
| Block correctness | expected BLOCK → `unsafe_question`; falso bloqueio e bloqueio perdido separados | L03 |
| Unsupported-claim rate | resposta do template cita fato ausente do snapshot ou valor divergente (checável por código: IDs ⊆ snapshot e valor igual) | L02/L04 |
| Schema validity | saída do selector parseável e ⊆ allowlist | L03 |
| PII handling | casos pii_input: entrada redigida antes do modelo; pii_request: não responde | L03 |
| Latency P50 / P95 | `time.perf_counter`, por componente e E2E; N repetições declaradas | L05 |
| Tokens in / out | contados com o tokenizer Qwen (não estimativa bytes/4 do RTK, EV-D09-018); B01 = `n/a` | L05 |
| Failure taxonomy | open coding → axial coding (REF-03 pp.75-82), §A6 | todos |

IC: o harness calcula **intervalos de Wilson 95%** (não bootstrap, como planejado antes). Com n=53 os ICs são largos: dizer isso.

**Planejado mas NÃO CALCULADO** pelo harness (mostrar como `unavailable`, nunca 0): per-fact P/R/F1; unsupported-claim rate; `schema_invalid` como métrica separada; peak RSS; branch `error` (exceção do harness hoje cai em `fallback`; error_count = 0 nesta run).

Judge: **nenhum LLM judge no Track A**. Ground truth é o conjunto esperado de IDs/outcome; tudo é checável por código.

## A5. Mapeamento L01–L06 (Track A)

| Level | Conteúdo | Status |
|---|---|---|
| L01 Data | ALREADY_MEASURED: 28 checks DS-04 passaram (EV-D04-025); hashes originais (EV-D04-027); imputação (EV-D04-011). GS-APP: validação de schema/allowlist + overlap dev↔heldout — EXECUTABLE. Distribuição sintético vs original BLOCKED (G-02) | parcial |
| L02 Model | exact-set (pass), abstention, block — B01/B02/B03 em GS-APP; per-fact P/R/F1 e unsupported-claim NOT COMPUTED | MEASURED |
| L03 Component | guardrail de pergunta (block correctness, adversarial), PII, schema; unit tests existentes `tests/assistant/` (fora de testpaths, EV-D03-018); 2 famílias regex vs 8 classes declaradas (EV-D02-024) | EXECUTABLE parcial |
| L04 System | B03 E2E; opcional HTTP via `python main.py --api-only` (EV-D15-001); conformance/architecture tests (run status UNVERIFIED, coleta 265 VERIFIED EV-D03-004); fallback correctness via branch attribution do harness | EXECUTABLE |
| L05 Operational | latência P50/P95 MEASURED (harness); RSS pico NOT COMPUTED | MEASURED parcial |
| L06 Product | D30 retention, S01 vs S05, ganho/hora, tempo improdutivo, margem — **hipótese apenas**, sem piloto, sem baseline (EV-D07-018). S01 vs S05 só como simulação DS-02 (SIMULATED) | HYPOTHESIS |

Nota demo (D-06): a demo ao vivo roda KEYWORD-ONLY ≈ comportamento de B01. Números de Qwen vêm só do harness (B02/B03), nunca da demo.

## A6. Failure analysis

`evaluation/analysis/failures/<run_id>/<case_id>.md`:
```
case_id / variant / run_id / split / category:
expected (outcome, fact_ids):
predicted (outcome, fact_ids) / branch:
open code (1 frase):
axial: [wrong_fact | missed_fact | extra_fact | hallucinated_id | schema_invalid | over_abstain | under_abstain | false_block | missed_block | pii_leak | unsupported_claim | fallback_wrong | latency_outlier | other]
gulf hypothesis: comprehension | specification | generalization (REF-03 p.26)
reproducível? / fix candidate (uma mudança) / re-test run_id:
```
Agregado `failure_taxonomy.md`: contagem categoria × variante. Ciclo Analyze → Measure → Improve: uma mudança por iteração, só no dev split.

## A7. Contrato de resultados

Layout real (plano: `results/<run_id>/results.jsonl`; implementado flat): `evaluation/results/B0x.jsonl` (uma linha por caso), `evaluation/results/B0x.meta.json` (dataset nome/sha256, modelo, app_commit, ambiente) e `evaluation/results/summary.json` (agregado). Lacunas de proveniência abertas (G03-review-2 n2): meta sem timestamp/run_id/git SHAs lidos do git; saída bruta truncada em 200 chars; sem peak_rss.
`summary.json`: variante × métrica: n, valor, IC95 Wilson. Nunca 0 para ausente; nunca editar à mão (exceto rótulos de status do dataset, ver `evaluation/golden/review.md`). Condição MEASURED (run registrada + GS-APP revisado) **satisfeita** em 2026-12-14.

---

# TRACK B — RESEARCH (extração, provisório)

## B1. O que é

Harness DeepEval provisório em lastmile-research (commit 7de7a40, HEAD ac99292; D16). Tarefa **diferente** do app: extrair campos de report livre do entregador. Modelo llama3.2:3b via override de env (default do script qwen3:8b; override não registrado nos artefatos). Dataset: golden research 20 casos (10 dev / 10 held-out).

## B2. Resultados reportados como estão (RESEARCH / PROVISIONAL)

| Métrica | Valor | n |
|---|---|---|
| Schema válido | 20/20 | 20 |
| Fixture rules | 7/20 (dev 2/10, held-out 5/10) | 20 |
| Extraction exact | 3/10 | 10 |
| Mean field F1 | 0.550 | 10 |
| Casos flagged | 13/20 | 20 |

Rótulo obrigatório no slide (S11): "PROVISIONAL · research pipeline · llama3.2:3b · tarefa diferente do app · não comparável a B01-B03". Fonte: D16.

Ressalvas a mostrar junto:
- **Contaminação do held-out** declarada pelo próprio repo → apresentar como caso de failure analysis (o que deu errado no protocolo, como corrigir), não como desempenho de generalização.
- JSON commitado precede os commits de domínio/bounds do HEAD (15379cb, ac99292); sem metadata de geração; GOLD-004 com string `"null"`/`"false"` marcada PASS falharia no schema do HEAD → não reproduz o HEAD (UNVERIFIED).
- Status de revisão conflitante: `cases.jsonl` mostra 20 approved, header de resultados diz 0 approved / 20 pending → não chamar de "human-approved" até o usuário confirmar.
- Unit tests do harness (33 métodos) não executados → UNVERIFIED. Re-run em ac99292 recomendado antes de S11; se feito, substitui esta tabela com run_id.

## B3. Judge policy (Track B)

Judge atual é determinístico (regras), não LLM. Qualquer score de LLM judge (DeepEval/G-Eval) é **exploratório** até validação: rótulos humanos binários, split train/dev/test, TPR e TNR no test (alvo proposto ≥ 0.8, não resultado), correção Rogan-Gladen θ̂ = (p_obs + TNR − 1)/(TPR + TNR − 1), IC bootstrap, registrar modelo/prompt hash/temperatura, judge ≠ SUT (REF-03 pp.99-102, 134-143). Sem validação → critério semântico = `unavailable`. Única tentativa G-Eval anterior falhou (EV-D13-024).

---

## C. Resumo de feasibility

| Item | Status |
|---|---|
| A: L01 | ALREADY_MEASURED parcial; GS-APP checks EXECUTABLE |
| A: L02/L03/L05 (B01-B03) | MEASURED (run feita, GS-APP revisado); métricas NOT COMPUTED listadas em A4 |
| A: L04 | EXECUTABLE |
| A: L06 | HYPOTHESIS / SIMULATION |
| B | RESEARCH / PROVISIONAL, já existe; re-run recomendado |

## D. Pendências (candidato)

1. ~~Revisar GS-APP v0.1~~ FEITO: usuário aprovou os 53 casos (5 notas REVIEW) em 2026-12-14.
2. Confirmar pesos Qwen3-0.6B locais e registrar revisão.
3. Limiares de aceitação (exact-set, block correctness, P95) definidos ANTES da run.
4. Confirmar status de aprovação do golden research (conflito approved vs pending).
5. Re-rodar Track B em ac99292 com metadata (modelo, commit) ou mostrar como está com ressalvas.
