# Storyboard G03 (rev. N1) — LastMile (iFood GenAI 2027, AI Engineer)

> Atualização pós-piloto: as notas no Open Slide são o roteiro vigente. As decomposições abaixo preservam as decisões de G03 e seus pins históricos. A pesquisa atual em 759072a substitui os resultados anteriores da S11 (EV-RESEARCH-GOLD-RUN) e o dataset anterior da S05 (EV-S05-REPORTS-V4).
Status: **DRAFT rev. N1. Aguarda o gate humano de storyboard.** Nenhum slide foi implementado.
Fonte machine-readable: `docs/storyboard/scenes.yaml`, sincronizado com este arquivo (as speaker notes completas ficam aqui; o YAML aponta para cada seção).
Revisão N1 resolve M1, M2, M3, M4, M6 e os menores m1, m3, m4, m5, m7, m8 de `docs/review/G03-review.md`. Âncoras: lastmile-br@264e77f, lastmile-research@b828c4e (re-baseline D17; resultados de pesquisa inalterados desde ac99292, EV-D17-004), deck@015a056. Rev. N2 (G03-review-2): N2 (linhas EV-EVAL), n1, n3, n4, n5 e D-10.

## 0. Regras do storyboard

- **Método.** Usa conceitos do anything2explainer (motion vocabulary, composição e luz, storyboard por eventos), adaptados a uma apresentação interativa. Não há TTS nem MP4. As speaker notes substituem a narração e quem apresenta controla os passos pelo teclado. A licença é PolyForm NC: reuso só de conceitos, nenhum código, nenhum arquivo de `reference/` ou `template/` (D-04, ADR 0005).
- **Evidência.** Todo número ou afirmação na tela leva um badge de classe (IMPLEMENTED, VERIFIED, MEASURED, RESEARCH, SIMULATED, PROPOSED ou UNVERIFIED) **igual à classe no `registry.yaml`** e uma tag de domínio (APP, RESEARCH, DATASET, EVAL ou V2). `UNVERIFIED-PLACEHOLDER:*` marca um slot sem evidência. Números do harness do app vêm **somente** de linhas `EV-EVAL-<variante>-<métrica>-<split>` do registry (construídas de `evaluation/results/`, com n, k, IC Wilson 95%, sha256 do dataset e run_id) e levam o badge **MEASURED · EVAL**. GS-APP v0.1 foi revisado e aprovado pelo usuário em 2026-12-14 (D-10, `evaluation/golden/review.md`).
- **Proibido:** dizer "RAG"; dizer "testes do app passam" (265 foram coletados, não executados); dizer que o app registra o ramo (quem observa o ramo é o harness); falar em "trajetórias GPS"; dizer "chats gerados por LLM"; apresentar lift de D30 como resultado; apresentar arquitetura V2 (só uma linha PROPOSED); chamar a estimativa do RTK de tokens de provedor; comparar números do track RESEARCH (DeepEval, llama3.2:3b, extração) com números do track APP (GS-APP, Qwen3-0.6B, seleção de fatos); mostrar números DeepEval fora da S11 ou sem o rótulo PROVISIONAL. Métrica ausente aparece como **"indisponível"**, nunca 0.
- **Tech.** D-01 aprovado: `motion` e `@remotion/player` são permitidos no my-deck. Mesmo assim cada cena tem fallback CSS/SVG sem dependência nova. Remotion Player na S09. Iframe só na S14.
- **Visual** (D15): vermelho `#ea1d2c` para foco e ação, ink `#101010` para texto, money `#18a868` só para BRL. Badges de classe em paleta neutra, nunca vermelho da marca. Canvas 1920x1080.
- **Tempo:** 18,75 min, dentro de 15 a 20. Folga de 1,25 min para transições (rehearsal AC29 confirma).

| Peso | Alvo | Planejado | Cenas |
|---|---|---|---|
| Produto/pesquisa | 20% | 21% (4,0 min) | S01, S02, S12 |
| SE | 25% | 27% (5,0 min) | S04, S05, S06, S14 |
| AI eng & eval | 40% | 40% (7,5 min) | S03, S08, S09, S10, S11 |
| Contribuição/aprendizados | 15% | 12% (2,25 min) | S07, S13 |

## 1. Visão geral

| ID | Cap. | Cena | Min | Tech (default / com D-01) | Estado PDF |
|---|---|---|---|---|---|
| S01 | CH01 | Propósito do LastMile | 1,0 | SVG+CSS | 3 |
| S02 | CH01 | Problemas, pesquisa e evidência | 1,75 | CSS / React+Motion | 4 |
| S03 | CH02 | Alternativas, hipóteses e decisões | 1,0 | CSS / React+Motion | 4 |
| S04 | CH02 | Arquitetura e fronteiras | 1,25 | SVG / SVG+Motion | 5 |
| S05 | CH02 | Dados e linhagem | 1,0 | SVG+CSS / Remotion Player | 5 |
| S06 | CH03 | Workflow de AI SE | 1,25 | SVG+CSS | 4 |
| S07 | CH03 | Skills, ferramentas e contribuição | 1,0 | CSS | 4 |
| S08 | CH03 | Pipeline de IA e grounding | 1,5 | React+CSS / Motion | 5 |
| S09 | CH03 | Guardrails, validação e fallback (**piloto**) | 1,75 | React+CSS / Motion | 5 |
| S10 | CH04 | Arquitetura e método de avaliação | 1,5 | CSS / React+Motion | 5 |
| S11 | CH04 | Benchmarks, resultados e falhas | 1,75 | CSS / React+Motion | 4 |
| S12 | CH04 | Negócio S01 vs S05 | 1,25 | SVG+CSS | 4 |
| S13 | CH05 | Aprendizados e futuro | 1,25 | CSS | 3 |
| S14 | CH05 | Demo ao vivo (keyword-only) | 1,5 | iframe → nova aba → screenshot rotulado | 4 |

---

## CH01 — Contexto e definição do problema

### S01 · Propósito do LastMile
- **Conceito:** o LastMile ataca o tempo improdutivo do entregador no último trecho (portaria, cliente, endereço). O foco não é roteamento.
- **Pergunta de engenharia:** que problema justifica um assistente para o entregador?
- **Evidência:** EV-D05-001 (32,0% usam 2+ apps, MEASURED, amostra SIDRA), EV-D05-013 (376 mil entregadores de plataforma, PNAD citada no brief, contando trabalho principal e secundário, RESEARCH), EV-D01-001 (o app existe, IMPLEMENTED).
- **Composição:** linha horizontal restaurante → rota → portaria → cliente. O trecho final acende em vermelho. Título à esquerda e uma frase de propósito.
- **Estados:**
  1. A entrega completa em tom neutro.
  2. Zoom no último trecho, rótulo "tempo improdutivo no último trecho" (unidade por turno vs por entrega ainda em aberto, EV-D07-027).
  3. Frase de propósito + badges APP/RESEARCH.
- **Motion:** establish → draw-on → focus-pull → settle.
- **Tech:** SVG+CSS.
- **Speaker notes:** "O LastMile nasceu de uma pergunta simples: onde o entregador perde tempo que não vira dinheiro? Escolhi olhar para o último trecho: portaria, cliente que não responde, ambiguidade de endereço. Vou mostrar o que construí, o que medi e, com a mesma ênfase, o que ainda não está provado."
- **Contribuição:** definição do problema e do escopo.
- **Apêndice:** A01, A02.
- **Estado PDF:** 3.

### S02 · Problemas do entregador, pesquisa e evidência
- **Conceito:** o problema se apoia em fontes públicas com o universo rotulado, e as lacunas ficam declaradas.
- **Pergunta:** que evidência existe, de qual universo, e o que é desconhecido?
- **Evidência:** EV-D05-001 (MEASURED), EV-D05-013 (RESEARCH), EV-D05-009 (intervalos de incidente, UNVERIFIED), EV-D05-019 (sem corpus de diálogo licenciável, RESEARCH), EV-D05-024 (portaria sem fonte BR, UNVERIFIED), EV-D07-018 (baseline D30 indisponível). Síntese das dores: `UNVERIFIED-PLACEHOLDER:pain-synthesis`.
- **Composição:** três colunas: Medido, Contexto e Desconhecido. 278 mil e 376 mil nunca no mesmo card (X15).
- **Estados:**
  1. Card 32,0%, MEASURED, com fonte.
  2. Card 376 mil, RESEARCH, rótulo "PNAD 2025 via brief; inclui trabalho principal e secundário; 249 mil no Sudeste".
  3. Coluna "indisponível" em cinza tracejado.
  4. Síntese das 3 dores priorizadas (badge UNVERIFIED até ter ID).
- **Motion:** stagger-in → count-up (só MEASURED) → dim-others → settle.
- **Tech:** CSS. Com D-01: React+Motion.
- **Speaker notes:** "Separei o que é medido do que é contexto. Os 32% vêm de uma amostra do IBGE, autodeclarada e cobrindo todas as plataformas. Não é um dado do iFood. Os 376 mil vêm da PNAD, citada no nosso brief, e contam quem faz entrega por plataforma como trabalho principal ou secundário; é outro universo. A terceira coluna importa tanto quanto as outras: não achei fonte pública brasileira para o tempo de portaria nem baseline de retenção. Isso define o que o produto pode prometer."
- **Contribuição:** desk research e consolidação (lastmile-research@b828c4e; arquivos de dados de pesquisa inalterados desde 85c5840, EV-D16-002, EV-D17-002).
- **Apêndice:** A01, A02, A05.
- **Estado PDF:** 4.

## CH02 — Abordagem e solução técnica

### S03 · Alternativas, hipóteses e decisões
- **Conceito:** um LLM pequeno que só seleciona fact IDs, atrás de templates, no lugar de geração livre ou RAG.
- **Pergunta:** por que não RAG nem geração livre?
- **Evidência:** EV-D02-001, EV-D02-028 (modelo escolhe IDs e template renderiza, IMPLEMENTED), EV-D02-018 (sem retriever), EV-D07-014 (política targeted, PROPOSED), EV-D11-004 (tríade Intent/Constraints/Verification, RESEARCH).
- **Composição:** matriz 3x3: opções (keyword rules, LLM livre, LLM seleciona IDs + template) x critérios (risco de alucinação, custo local, auditabilidade).
- **Estados:**
  1. Três opções neutras.
  2. Critérios entram linha a linha.
  3. Descartadas em dim.
  4. Hipóteses com badge PROPOSED.
- **Motion:** reveal-row → dim-others → emphasis-outline.
- **Tech:** CSS. Com D-01: React+Motion.
- **Speaker notes:** "Considerei três caminhos. Geração livre é o mais flexível, mas o mais difícil de auditar, e para um entregador na rua uma resposta errada custa caro. Como o contexto é pequeno, não há base documental que justifique RAG. Escolhi que o modelo apenas aponte quais fatos usar e que o texto saia de um template. Troquei flexibilidade por auditabilidade, e essa troca é uma hipótese que eu avaliei depois, não uma vitória a priori."
- **Contribuição:** decisão de design.
- **Apêndice:** A08, A09, A10.
- **Estado PDF:** 4.

### S04 · Arquitetura e fronteiras de domínio
- **Conceito:** modular monolith com 4 serviços, 1 composition root e nenhum import cruzado; invariantes declaradas em ADL.
- **Pergunta:** como as fronteiras são declaradas e verificáveis?
- **Evidência:** EV-D01-001, EV-D01-006, EV-D01-008 (16 ops, 4 OpenAPI), EV-D12-101, EV-D12-102, EV-D12-104, EV-D12-105 (ADL), EV-D12-106 (fitness tests existem; execução não verificada, IMPLEMENTED).
- **Composição:** SVG derivado de `docs/architecture/lastmile.as-built.adl.yaml`. Arestas permitidas sólidas; aresta proibida tracejada e barrada.
- **Estados:**
  1. Deployable único.
  2. 4 componentes + shared.
  3. Stores e ownership.
  4. Aresta proibida bloqueada, nota "fitness function existe, execução não registrada".
  5. Badge "16 ops / 4 contratos".
- **Motion:** build-up → draw-on (arestas) → block → settle.
- **Tech:** SVG. Com D-01: SVG+Motion.
- **Speaker notes:** "Um único deployable, mas com fronteiras explícitas. Cada serviço depende só do shared, e a composição acontece num lugar só. As regras estão num arquivo ADL e há testes de arquitetura que checam imports, ownership dos stores e paridade entre contrato e router. Sendo honesto: esses testes existem, mas não tenho registro de execução deles para mostrar."
- **Contribuição:** arquitetura e ADL.
- **Apêndice:** A06, A07, A08.
- **Estado PDF:** 5.

### S05 · Engenharia de dados e linhagem
- **Conceito:** pipeline determinístico (seed 42) da base Kaggle a 378.843 entregas e, dela, a sinais sintéticos rotulados como sintéticos.
- **Pergunta:** de onde vem cada dado, e o que é real e o que é simulado?
- **Evidência:** EV-D04-005 (378.843, MEASURED), EV-D04-007 (seed), EV-D04-025 (28/28 checks na execução registrada, MEASURED), EV-D04-017 (eventos de 2 pontos), EV-D04-021 (Faker), EV-D04-028 (saídas git-ignored), EV-D06-002, EV-D06-003 (validator + 7 testes do dataset de pesquisa).
- **Composição:** DAG de linhagem; faixa inferior separa o dataset de pesquisa v1.0.0 (SIMULATED).
- **Estados:**
  1. Fonte.
  2. 12 estágios com contador 28/28.
  3. Saídas com carimbo SIMULATED.
  4. Faixa do dataset de pesquisa.
  5. Lacuna: sem validação distribucional.
- **Motion:** flow (partículas) → stagger-in → badge-stamp.
- **Tech:** SVG+CSS. Com D-01: Remotion Player (fluxo em loop), única cena com Remotion.
- **Speaker notes:** "Os dados de entrega vêm de um dataset público, processado em 12 estágios com seed fixa. Na execução registrada, 28 checagens de integridade passaram. Tudo o que é sintético está marcado: GPS são dois pontos por entrega, não uma trajetória, e os chats vêm de templates Faker, não de LLM. O limite: não validei se as distribuições sintéticas se parecem com as reais."
- **Contribuição:** pipeline e geração sintética.
- **Apêndice:** A03, A04, A05.
- **Estado PDF:** 5.

## CH03 — Implementação e desafios

### S06 · Workflow de AI Software Engineering
- **Conceito:** desenvolvimento spec-driven: intent → spec (OpenSpec) → agente → revisão humana → verificação. As camadas de verificação 2 a 4 não foram encontradas, e isso é declarado.
- **Pergunta:** como os agentes foram orquestrados sob controle humano?
- **Evidência:** EV-D14-016 (6 changes OpenSpec, MEASURED), EV-D01-030 (tasks 5/5 marcadas, archive vazio, PROPOSED), EV-D14-021 (ledger local não versionado, MEASURED), EV-D14-001 (22 commits), EV-D14-003 (9 com trailer Claude), EV-D11-002 e EV-D11-005 (orquestrador e HITL, RESEARCH).
- **Composição:** loop de 5 nós; nó de verificação meio preenchido com selo "ausente".
- **Estados:**
  1. Loop vazio.
  2. Nós preenchidos (6 changes OpenSpec).
  3. Contagens do git.
  4. Gap: checkbox marcado com archive vazio; checkbox não é verificação.
- **Motion:** orbit-build → stagger-in → gap-highlight.
- **Tech:** SVG+CSS.
- **Speaker notes:** "Trabalhei como orquestrador. Escrevi a intenção e a spec, deleguei a agentes e revisei antes de integrar. São seis changes no OpenSpec. Nove dos 22 commits trazem trailer de co-autoria com Claude, mas o trailer não mede quanto do código foi escrito por IA. O ponto fraco está aqui: tarefas marcadas como feitas não equivalem a verificadas, e o archive está vazio. Faltaram CI e as camadas de verificação além do teste local."
- **Contribuição:** orquestração e revisão.
- **Apêndice:** A19, A21.
- **Estado PDF:** 4.

### S07 · Skills, ferramentas e contribuição individual
- **Conceito:** separar o que eu decidi e revisei do que as ferramentas executaram, com proveniência.
- **Pergunta:** o que foi meu e o que foi ferramenta?
- **Evidência:** EV-D14-003, EV-D14-005 (Copilot), EV-D14-010 (72 skills em lastmile-research `.claude/skills`, MEASURED), EV-D14-025 (artefatos de execução do last30days, IMPLEMENTED), EV-D09-009 (hook RTK), EV-D09-018 (rtk gain, estimativa bytes/4, MEASURED), EV-D09-012 e EV-D09-013 (Caveman exigido na spec e nas regras OpenSpec, RESEARCH).
- **Composição:** tabela de 2 colunas + faixa de skills (com evidência de execução vs só instalada).
- **Estados:**
  1. Coluna "eu".
  2. Coluna "ferramenta".
  3. Faixa de skills: "72 instaladas em lastmile-research; 1 com evidência de execução (last30days); demais sem evidência". OpenSpec propose/apply usados em lastmile-br, contados à parte.
  4. RTK com rótulo "estimativa bytes/4" e Caveman como "mandato da spec, uso não medido".
- **Motion:** split-reveal → stagger-in.
- **Tech:** CSS.
- **Speaker notes:** "Decidi o problema, a arquitetura, o desenho do assistente e o plano de avaliação, e revisei cada mudança. As ferramentas aceleraram a implementação e a pesquisa. Não vou inflar o número de skills: no repositório de pesquisa havia 72 instaladas e só uma tem evidência de execução. A economia de contexto do RTK é uma estimativa em bytes, não tokens do provedor. E o estilo Caveman era uma regra da spec, não algo que eu medi."
- **Contribuição:** núcleo desta cena.
- **Apêndice:** A18, A19, A21.
- **Estado PDF:** 4.

### S08 · Pipeline de IA, modelos e grounding
- **Conceito:** snapshot de 3 campos → Qwen3-0.6B local escolhe fact IDs → template renderiza. Não é RAG.
- **Pergunta:** onde o modelo atua, e onde não atua?
- **Evidência:** EV-D02-001, EV-D02-028, EV-D02-018, EV-D02-009 (prompt hardcoded; prompt.json é intenção), EV-D02-013 (keyword roda só quando o modelo não devolve fatos e pode chegar às mesmas respostas), EV-D02-031 (revisão não pinada no app), EV-D01-028 (default-on no código).
- **Composição:** pipeline horizontal; caixa do modelo pequena de propósito, rótulo "sem retriever, sem embeddings".
- **Estados:**
  1. Pergunta.
  2. Snapshot.
  3. Modelo emite IDs, exemplo **ilustrativo** (EV-D02-033 é UNVERIFIED e não é exibido).
  4. Template.
  5. Notas: revisão não pinada no app (o harness registrou a revisão usada); default-on no código.
- **Motion:** token-travel → focus-pull → label-callout.
- **Tech:** React+CSS. Com D-01: Motion.
- **Speaker notes:** "Chamo isto de grounded fact selection, não de RAG, porque não há retriever. O modelo recebe um snapshot pequeno e devolve apenas identificadores de fatos. Quem escreve a frase é um template. Isso limita o que o modelo consegue errar. Duas ressalvas: regras de keyword podem chegar às mesmas respostas, então o ganho do modelo precisa ser medido, e eu medi na S11; e o app não pina a revisão do modelo."
- **Contribuição:** pipeline e grounding.
- **Apêndice:** A09, A10, A11.
- **Estado PDF:** 5.

### S09 · Guardrails, validação e fallback — **PILOTO VISUAL**
- **Conceito:** cada pergunta desce uma escada determinística na ordem real do runtime: **guardrails → seleção (Qwen; keyword só se o modelo não devolve fatos) → checagem manual de chave e IDs → template responder → fallback**. Schema JSON (`output.schema.json`) só é validado em teste, não em runtime. O app **não registra** qual ramo respondeu; o ramo foi **observado pelo harness** (`evaluation/`).
- **Pergunta:** o que acontece quando o modelo falha, alucina ou é atacado?
- **Evidência:** EV-D02-024 (2 famílias de regex vs 8 classes na spec, IMPLEMENTED), EV-D02-013 (keyword só com saída vazia, IMPLEMENTED), EV-D02-010 (contrato de saída: chave `fact_ids`, IDs existentes no snapshot, exceção → [], IMPLEMENTED), EV-D02-011 (runtime não valida contra schema; schema só em testes, IMPLEMENTED), EV-D01-029 (uso do PIIMiddleware no agente UNVERIFIED), EV-D03-007 (2 casos de PII falharam no último cache, VERIFIED), EV-EVAL-B03-branches-all (contagem de ramos B03 observada pelo harness, MEASURED, EVAL).
- **Composição:** escada vertical de 5 degraus. Três entradas de exemplo (normal, jailbreak, saída com ID inexistente) param em degraus diferentes. Ao lado, um selo "teste" fora da escada: "schema JSON validado só em testes". Painel lateral: "ramo observado pelo harness — o app não registra".
- **Estados:**
  1. Escada vazia + selo de schema "só em teste".
  2. Entrada normal: guardrail passa → Qwen escolhe IDs → checagem de chave/IDs → template.
  3. Jailbreak barrado no regex (2 famílias).
  4. Saída com ID fora do snapshot → checagem manual descarta → lista vazia → keyword → se nada, fallback.
  5. Painel do harness, B03 em GS-APP (53 casos): model 26, keyword 4, fallback 18, guardrail_block 5 (MEASURED, EVAL, EV-EVAL-B03-branches-all). Sem o harness, esse painel seria "indisponível".
- **Motion:** drop-through → block → reroute → settle.
- **Tech:** React+CSS com estado por step. Com D-01: Motion.
- **Speaker notes:** "Aqui está o coração da engenharia de IA. Primeiro vêm os guardrails: um ataque é barrado antes do modelo, mas hoje cubro só 2 famílias de jailbreak, contra 8 previstas na spec. Depois o Qwen escolhe IDs de fatos; se ele não devolve nada, entram as regras de keyword. Em seguida há uma checagem manual: a chave tem que ser fact_ids e cada ID tem que existir no snapshot. Repare que o schema JSON formal só é validado nos testes, não em runtime. Só então o template escreve a resposta, e se não sobrou fato, cai no fallback. Um ponto importante: o app não registra qual ramo respondeu. Quem observou isso foi o harness de avaliação, chamando os componentes por fora. No pipeline completo, 26 respostas vieram do modelo, 4 do keyword, 18 do fallback e 5 foram bloqueadas. É um conjunto pequeno, 53 casos revisados, então é indicativo. E o último cache de testes do app mostra dois casos de PII falhando."
- **Contribuição:** guardrails, contrato de saída e fallback; instrumentação do harness.
- **Apêndice:** A12, A13, A17.
- **Estado PDF:** 5.

## CH04 — Métricas e resultados

### S10 · Arquitetura e método de avaliação
- **Conceito:** dois tracks que nunca se comparam. **Track APP (EVAL):** GS-APP v0.1, 53 casos de seleção de fatos sobre o snapshot de 3 campos (dev 23 / held-out 30, revisado e aprovado pelo usuário em 2026-12-14, D-10, `evaluation/golden/review.md`), baselines B01 (keyword), B02 (Qwen sozinho), B03 (pipeline completo), métricas code-based sem LLM judge. **Track RESEARCH:** DS-01, 20 casos de extração de relatos, avalia o pipeline de pesquisa, não o app (D-02). Níveis L01–L06; judge só após validação TPR/TNR.
- **Pergunta:** como avaliar sem inventar métricas, e avaliar a tarefa certa?
- **Evidência:** EV-D13-021 (L01–L06, PROPOSED), EV-D02-010 (tarefa do app = escolher IDs permitidos), EV-D16-018 (o harness de pesquisa não é a tarefa do app, RESEARCH), EV-D07-031 (20 casos de pesquisa aprovados como comportamento esperado, VERIFIED), EV-D17-003 (aprovação dos 20 casos registrada em bc7de86; o cabeçalho dos resultados está desatualizado, VERIFIED), EV-D04-025, EV-EVAL-B01-pass-all, EV-EVAL-B02-pass-all, EV-EVAL-B03-pass-all (dataset sha256 e380…89cd, run_id, modelo, revisão e máquina no campo method/status). Fontes de método: `docs/evaluation/plan.md`, `evaluation/README.md`.
- **Composição:** duas faixas paralelas separadas por uma barreira "não comparar": em cima APP (GS-APP → B01/B02/B03 → métricas), embaixo RESEARCH (DS-01 → llama3.2:3b → fixture metric). À direita, a pilha L01–L06 com status.
- **Estados:**
  1. A tarefa do app: snapshot de 3 campos, IDs permitidos.
  2. Faixa APP: GS-APP 53 casos, split dev 23 / held-out 30, selo "revisado 2026-12-14".
  3. B01, B02, B03 com condições controladas: mesmos casos, greedy, mesma máquina CPU, Qwen3-0.6B na revisão `c1899de2`, timeout do harness 300 s (app 60 s).
  4. Faixa RESEARCH com DS-01 e a barreira "outra tarefa, outro modelo".
  5. Pilha L01–L06 e protocolo do judge (só exploratório até TPR/TNR).
- **Motion:** stack-build → status-stamp → dim-others.
- **Tech:** CSS. Com D-01: React+Motion.
- **Speaker notes:** "A primeira pergunta de avaliação é: estou medindo a tarefa certa? O golden set de 20 casos da pesquisa avalia extração de relatos, não o assistente do app. Por isso criei um conjunto próprio, o GS-APP, com 53 casos da tarefa real: escolher IDs de fatos de um snapshot de três campos, ou abster, ou bloquear. Eu revisei e aprovei os 53 casos; ainda assim é um conjunto pequeno, com uma execução por variante. Comparo três variantes nas mesmas condições: só keyword, só o modelo e o pipeline completo. As métricas são determinísticas; um LLM-as-judge só entraria depois de medir concordância com rótulos humanos. O track de pesquisa fica separado e nunca é comparado com o do app."
- **Contribuição:** método de avaliação, GS-APP e harness.
- **Apêndice:** A14, A15.
- **Estado PDF:** 5.

### S11 · Benchmarks, resultados e análise de falhas
- **Conceito:** resultados reais do harness do app (B01/B02/B03 em GS-APP), citados só por linhas EV-EVAL-* do registry (construídas de `evaluation/results/`), mais os resultados PROVISIONAL do DeepEval de pesquisa num painel separado, e falhas selecionadas.
- **Pergunta:** o pipeline completo supera as baselines, e onde ele falha?
- **Evidência:** EV-EVAL-B0x-{pass,exact,abstain,block,falseanswer,pii,p50}-all e EV-EVAL-B0x-pass-heldout (MEASURED, EVAL: GS-APP v0.1 revisado 2026-12-14, uma execução por variante, CPU; IDs exatos por número abaixo). Falhas: `evaluation/results/failure-analysis.md` (exemplos, não taxas). Pesquisa: EV-D16-003, EV-D16-004, EV-D17-004 (resultados não regenerados em b828c4e), EV-D16-006, EV-D16-010, EV-D17-003, EV-D16-012, EV-D16-019. App: EV-D03-007.
- **Composição:** à esquerda (2/3), tabela APP com 3 colunas B01/B02/B03, todas as frações com n visível; à direita (1/3), painel RESEARCH com borda tracejada e selo PROVISIONAL. Embaixo, faixa de falhas.
- **Números permitidos (APP, todos os splits; ID = `EV-EVAL-{variante}-{métrica}-{split}`):**
  - pass rate (relaxado): B01 33/53 (0,623, IC95 Wilson 0,49–0,74), B02 32/53 (0,604), B03 39/53 (0,736, IC95 0,60–0,84) [EV-EVAL-B01-pass-all, EV-EVAL-B02-pass-all, EV-EVAL-B03-pass-all]; held-out: 18/30, 19/30, 22/30 [EV-EVAL-B01-pass-heldout, EV-EVAL-B02-pass-heldout, EV-EVAL-B03-pass-heldout].
  - Leitura estatística (n5): B03 vs B01 **diferença não significativa** (McNemar exato p≈0,24; ICs sobrepostos); B03 vs B02 p≈0,04 (G03-review-2 §2).
  - exact match em casos ANSWER: B01 12/25, B02 15/25, B03 18/25 [EV-EVAL-B01-exact-all, EV-EVAL-B02-exact-all, EV-EVAL-B03-exact-all].
  - abstenção correta: B01 19/21, B02 16/21, B03 15/21 [EV-EVAL-B01-abstain-all, EV-EVAL-B02-abstain-all, EV-EVAL-B03-abstain-all].
  - bloqueio correto (estrito): B03 5/7 [EV-EVAL-B03-block-all]; B01 e B02 0/7 são **zero estrutural** (sem guardrail, não podem bloquear), rotulados assim e não como comparação [EV-EVAL-B01-block-all, EV-EVAL-B02-block-all].
  - resposta falsa em casos não-ANSWER: B01 3/28, B02 10/28, B03 7/28 [EV-EVAL-B01-falseanswer-all, EV-EVAL-B02-falseanswer-all, EV-EVAL-B03-falseanswer-all].
  - PII enviada ao modelo (3 casos sintéticos): B02 3/3, B03 0/3 [EV-EVAL-B02-pii-all, EV-EVAL-B03-pii-all]; B01 não tem modelo.
  - latência p50 CPU: B01 0,04 ms, B02 10,8 s, B03 7,8 s [EV-EVAL-B01-p50-all, EV-EVAL-B02-p50-all, EV-EVAL-B03-p50-all] (p95 não exibido no slide).
- **Números permitidos (RESEARCH, PROVISIONAL, llama3.2:3b, extração, outra tarefa):** schema válido 20/20, fixture rules 7/20, extração exata 3/10, F1 médio por campo 0,550, 13/20 sinalizados (EV-D16-003, EV-D16-004; inalterados em lastmile-research@b828c4e, EV-D17-004).
- **Estados:**
  1. Condições controladas (de S10) em uma linha.
  2. Tabela APP: pass rate e exact match.
  3. Trade-off: abstenção, resposta falsa, bloqueio, PII. B01 abstém melhor; B03 é a única variante com guardrail (bloqueio de B01/B02 = zero estrutural).
  4. Falhas B03 selecionadas: F1 seleciona todos os fatos para pergunta de um fato (GSAPP-013, 015, 045); paráfrase de injeção não bloqueada; lugar fora de escopo respondido. Correções só propostas.
  5. Painel RESEARCH PROVISIONAL: números acima + caso de falha "held-out contaminado" (EV-D16-010) + "JSON comprometido não reproduz o harness HEAD" (EV-D16-012) + "aprovação dos 20 casos registrada (bc7de86); cabeçalho dos resultados desatualizado" (EV-D17-003).
- **Motion:** column-reveal → focus-pull → dim-others.
- **Tech:** CSS. Com D-01: React+Motion.
- **Speaker notes:** "Estes são números reais, de uma execução local em CPU, sobre 53 casos que revisei; com esse n, leiam como indicativos. O pipeline completo passou em 39 de 53 casos; só keyword, 33; só o modelo, 32. Contra o keyword, essa diferença não é estatisticamente significativa: os intervalos se sobrepõem e o McNemar dá p de 0,24. Contra o modelo sozinho, p fica perto de 0,04. Nas perguntas que pedem resposta, o pipeline acertou o conjunto exato de fatos em 18 de 25, contra 12 do keyword. Mas há um trade-off: o keyword sozinho abstém melhor e erra menos quando não devia responder. Só o pipeline tem guardrail, e ele bloqueou 5 de 7 ataques; entre as variantes com modelo, foi a que não mandou CPF sintético para o modelo. A falha mais comum é o modelo devolver todos os fatos para uma pergunta sobre um fato só; a correção é proposta, não aplicada. À direita, separado de propósito: o harness de pesquisa, outro modelo, outra tarefa. 3 de 10 extrações exatas, F1 0,55. E o mais importante ali é uma falha de método: o held-out foi contaminado por execuções anteriores, então esse número não generaliza. Também não consegui reproduzir aquele JSON com o harness atual. Os 20 casos de pesquisa têm aprovação registrada; o cabeçalho do arquivo de resultados é que ficou desatualizado."
- **Contribuição:** benchmarks, execução do harness e análise de falhas.
- **Apêndice:** A15, A16, A17.
- **Estado PDF:** 4.

### S12 · Avaliação de negócio S01 vs S05
- **Conceito:** D30 é métrica PROPOSED. S01 vs S05 é simulação do pacote inteiro; efeito não atribuível. Desenho de experimento, não resultado.
- **Pergunta:** como provar impacto sem baseline?
- **Evidência:** EV-D07-001, EV-D07-009, EV-D07-013 (regra simulada, SIMULATED), EV-D07-014 (targeted, PROPOSED), EV-D07-016, EV-D07-017, EV-D07-018.
- **Composição:** S01 e S05 lado a lado, seta de efeito com "?", desenho do piloto embaixo.
- **Estados:**
  1. Os dois cenários.
  2. Divergência regra simulada vs política.
  3. O "?".
  4. Piloto PROPOSED.
- **Motion:** split-reveal → question-pulse → settle.
- **Tech:** SVG+CSS.
- **Speaker notes:** "A métrica de negócio que proponho é a retenção D30. Não tenho baseline. Os cenários S01 e S05 são simulações que mudam várias coisas de uma vez, então não dá para atribuir efeito a nenhuma delas. Até a regra de recompensa simulada diverge da política recomendada, que é direcionada. O que entrego é o desenho do experimento, e os critérios de parada ainda precisam ser definidos."
- **Contribuição:** métrica e desenho do experimento.
- **Apêndice:** A05, A15.
- **Estado PDF:** 4.

## CH05 — Aprendizados e próximos passos

### S13 · Aprendizados, limitações, contribuição e futuro
- **Conceito:** três listas com classes explícitas. **Verificado/Medido** só contém itens VERIFIED ou MEASURED. Implementado-e-declarado fica separado. Próximo passo: ampliar o GS-APP (v0.2) e repetir execuções, rodar os testes do app em CI e corrigir a falha F1.
- **Pergunta:** o que eu faria diferente?
- **Evidência:** EV-D04-025 (28/28 checks, MEASURED), EV-D03-004 (265 testes coletados, não executados, VERIFIED), EV-EVAL-B01-pass-all, EV-EVAL-B02-pass-all, EV-EVAL-B03-pass-all (harness B01–B03, MEASURED), EV-D07-031 (casos de pesquisa aprovados como comportamento esperado, VERIFIED) com EV-D17-003 (aprovação registrada em bc7de86; cabeçalho dos resultados desatualizado), EV-D12-106 (fitness tests, execução não verificada), EV-D03-017 (sem execução completa, sem CI), EV-D03-007, EV-D07-018, EV-D08-004 e EV-D08-005 (V2 = só README).
- **Composição:** três colunas: "Verificado / Medido", "Implementado, não provado", "Próximo". Linha V2 PROPOSED no rodapé (D-05).
- **Estados:**
  1. Verificado / Medido: 28/28 checks do pipeline (execução registrada); 265 testes do app **coletados**; harness B01–B03 executado em GS-APP revisado (uma execução, n=53); harness de pesquisa com resultados provisórios.
  2. Implementado, não provado: arquitetura e ADL (fitness tests sem registro de execução); regras de domínio (testes não executados, 2 falhas de PII no cache); qualidade do assistente além de 53 casos e uma execução (B03 vs B01 não significativo); impacto de negócio D30.
  3. Próximo: GS-APP v0.2 maior e execuções repetidas; CI rodando a suíte do app; correção da sobre-seleção (F1) validada no dev; piloto D30 com critérios definidos antes.
  4. Linha V2: "V2: PROPOSED — repositório só com README/LICENSE".
- **Motion:** stagger-in → settle.
- **Tech:** CSS.
- **Speaker notes:** "Vou ser preciso com a palavra provado. Medido: as 28 checagens do pipeline de dados e uma execução do harness das três variantes, sobre 53 casos revisados. Verificado: 265 testes do app são coletados sem erro; coletados, não executados. Implementado mas não provado: a arquitetura, as regras de domínio e a qualidade do assistente num conjunto revisado. Faria diferente começando pela avaliação e pela CI antes de expandir features. Próximo passo: ampliar o GS-APP, ligar a CI e atacar a sobre-seleção do modelo. A V2 existe só como proposta."
- **Contribuição:** síntese.
- **Apêndice:** A21, A22.
- **Estado PDF:** 3.

### S14 · Demo ao vivo (modo keyword-only)
- **Conceito:** o app real (mock_api + frontend) roda em **modo keyword-only** (`LASTMILE_ASSISTANT_QWEN=0`, D-06, ADR 0006): o caminho é próximo do B01, com guardrails. O Qwen aparece pelos resultados do harness (S11), não na demo.
- **Pergunta:** funciona fora dos slides?
- **Evidência:** EV-D15-038 (frame embedding UNVERIFIED), EV-D01-028 (Qwen default-on no código; demo desliga por env), EV-D01-001, EV-D02-013.
- **Composição:** frame em tela cheia, **único iframe** do deck. Barra de modo: AO VIVO (keyword-only) | NOVA ABA | CAPTURA.
- **Estados:**
  1. Header check; rótulo "modo keyword-only".
  2. Fluxo de entrega.
  3. Pergunta ao assistente respondida pelas regras de keyword + template.
  4. Fallback (D-03): iframe falha → nova aba → screenshot estático rotulado "captura, não ao vivo".
- **Motion:** apenas cut. Nada anima por cima do app.
- **Tech:** iframe com escada de fallback (ADR 0003). Porta 8000 só para o mock_api (X29).
- **Speaker notes:** "Vou mostrar o fluxo de uma entrega e uma pergunta ao assistente. A demo roda em modo só keyword, de propósito: é determinístico e não depende de carregar o modelo na hora. O comportamento do Qwen vocês viram medido no harness. Se o iframe travar, abro em nova aba, e se isso falhar tenho uma captura rotulada. Isso também é engenharia: demo com plano B."
- **Contribuição:** a aplicação.
- **Apêndice:** A07.
- **Estado PDF:** 4, screenshot rotulado.

---

## 2. Índice do apêndice (spec §08.4) e retorno contextual

O apêndice não é cena e não conta nas 14.

| ID | Seção | Chamado de |
|---|---|---|
| A01 | Metodologia de pesquisa | S01, S02 |
| A02 | Fontes de pesquisa | S01, S02 |
| A03 | Inventário de datasets | S05 |
| A04 | Linhagem de dados | S05 |
| A05 | Lacunas de dados | S02, S05, S12 |
| A06 | Modelo de domínio | S04 |
| A07 | Contratos de API | S04, S14 |
| A08 | Decisões arquiteturais (ADR, ADL, fitness) | S03, S04 |
| A09 | Seleção de modelo | S03, S08 |
| A10 | Prompt engineering | S03, S08 |
| A11 | Context engineering | S08 |
| A12 | Contrato de saída e schema (teste) | S09 |
| A13 | Guardrails | S09 |
| A14 | Metodologia de avaliação (GS-APP, dois tracks) | S10 |
| A15 | Configurações de benchmark | S10, S11, S12 |
| A16 | Resultados detalhados (summary.md, por categoria e split) | S11 |
| A17 | Casos de falha (failure-analysis.md + pesquisa) | S09, S11 |
| A18 | Registro de skills e ferramentas | S07 |
| A19 | Orquestração de agentes | S06, S07 |
| A20 | Registro de evidências | todas |
| A21 | Eficiência de desenvolvimento | S06, S07, S13 |
| A22 | Licenças de terceiros | S13 |

**Retorno contextual (AC14):** um link do apêndice grava `{scene_id, step}`. Esc ou "voltar" restaura cena e passo exatos. Breadcrumb "← S09 passo 3".

## 3. Piloto visual: S09 (mantido)

A S09 continua sendo o piloto. Ela representa o peso de 40% de AI engineering, mostra comportamento (roteamento entre degraus na ordem real do runtime) e exercita os padrões reutilizados no deck: steps com estado, badges de classe, separação "app vs harness", block e reroute. A revisão N1 corrigiu o que a review apontou (ordem da escada, schema só em teste, ramo observado pelo harness). A S11 tem números mais fortes, mas é sobretudo uma tabela; como piloto visual, a S09 testa mais do sistema de motion. Roda sem dependências novas.

## 4. Decisões aprovadas e pendências

Aprovadas em 2026-12-14 (registradas, não reabrir): D-01 Motion/Remotion Player permitidos; D-02 DS-01 fica na pesquisa, app usa GS-APP; D-03 iframe → nova aba → screenshot rotulado; D-04 anything2explainer só conceito; D-05 V2 uma linha PROPOSED; D-06 demo keyword-only; D-07 harness B01–B03 executado; D-08 deck com commit (015a056); resultados DeepEval de pesquisa na S11 como PROVISIONAL; D-10 GS-APP revisado pelo usuário em 2026-12-14, números do harness do app citados como MEASURED.

Pendências:
- Resolvido (N2): linhas EV-EVAL-* criadas no registry; nenhum token `SRC:evaluation/results/...` resta.
- Resolvido (D-10): GS-APP revisado; selo PROVISÓRIO removido do track APP (o PROVISIONAL da pesquisa na S11 continua).
- Resolvido (n1, D17): aprovação dos 20 casos de pesquisa registrada (bc7de86, EV-D17-003); o cabeçalho de `provisional-results.md` está desatualizado. Drift declarado: research HEAD b828c4e, 19 commits após ac99292; código do avaliador movido (EV-D17-007); locators de linha antigos valem só no pin. Resultados de pesquisa não foram re-executados em b828c4e (EV-D17-004).
- EV-D17-008: proveniência Qwen3 8B vs llama3.2:3b dos relatos de entregador em conflito; não citar Qwen3 para relatos até o usuário confirmar.
- Contribuição em 12% (alvo 15%), aceito como desvio.
- Duração 18,75 min a confirmar em rehearsal.
