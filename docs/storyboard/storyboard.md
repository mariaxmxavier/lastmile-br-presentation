# Storyboard G03 — LastMile (iFood GenAI 2027, AI Engineer)

Status: **DRAFT. Aguarda o gate humano de storyboard.** Nenhum slide foi implementado.
Fonte machine-readable: `docs/storyboard/scenes.yaml`, que deve ficar sincronizado com este arquivo.

## 0. Regras do storyboard

- **Método.** Usa conceitos do anything2explainer (motion vocabulary, composição e luz, storyboard por eventos), adaptados a uma apresentação interativa. Não há TTS nem MP4. As speaker notes substituem a narração e quem apresenta controla os passos pelo teclado. A licença é PolyForm NC, então reusamos só conceitos e nenhum código é copiado (ADR 0005).
- **Evidência.** Todo número ou afirmação na tela leva um badge de classe (IMPLEMENTED, VERIFIED, MEASURED, RESEARCH, SIMULATED, PROPOSED ou UNVERIFIED) e uma tag de domínio (APP, RESEARCH, DATASET, EVAL ou V2). Os IDs vêm de `docs/evidence/registry.yaml`. `UNVERIFIED-PLACEHOLDER:*` marca um slot que ainda não tem evidência.
- **Proibido** (gap-analysis §4): dizer "RAG", mostrar os números do DeepEval (F1 0.550, 3/10, 13/20), dizer "testes passam", falar em "trajetórias GPS", dizer "chats/relatórios gerados por LLM", apresentar um lift de D30 como resultado, apresentar a arquitetura V2 e chamar a estimativa do RTK de tokens de provedor. Uma métrica que falta aparece como **"indisponível"**, nunca como 0.
- **Tech.** O default é CSS + SVG + steps nativos do Open Slide (ADR 0001, X25). Motion e Remotion Player só entram se D-01 aprovar a exceção, e nenhuma cena depende deles. O Remotion só faria sentido na S05 (fluxo em loop). Iframe só na S14.
- **Visual** (D15): o vermelho `#ea1d2c` fica para foco e ação, o ink `#101010` para texto e o money `#18a868` só para valores em BRL. Os badges de classe usam paleta neutra própria, nunca o vermelho da marca. Canvas de 1920x1080.
- **Tempo:** 18,75 min no total, dentro da faixa de 15 a 20.

| Peso | Alvo | Planejado | Cenas |
|---|---|---|---|
| Produto/pesquisa | 20% | 21% (4,0 min) | S01, S02, S12 |
| SE | 25% | 28% (5,25 min) | S04, S05, S06, S14 |
| AI eng & eval | 40% | 39% (7,25 min) | S03, S08, S09, S10, S11 |
| Contribuição/aprendizados | 15% | 12% (2,25 min) | S07, S13 |

## 1. Visão geral

| ID | Cap. | Cena | Min | Tech (default) | Estado PDF |
|---|---|---|---|---|---|
| S01 | CH01 | Propósito do LastMile | 1,0 | SVG+CSS | 3 |
| S02 | CH01 | Problemas, pesquisa e evidência | 1,75 | CSS | 4 |
| S03 | CH02 | Alternativas, hipóteses e decisões | 1,0 | CSS | 4 |
| S04 | CH02 | Arquitetura e fronteiras | 1,25 | SVG | 5 |
| S05 | CH02 | Dados e linhagem | 1,25 | SVG+CSS | 5 |
| S06 | CH03 | Workflow de AI SE | 1,25 | SVG+CSS | 4 |
| S07 | CH03 | Skills, ferramentas e contribuição | 1,0 | CSS | 4 |
| S08 | CH03 | Pipeline de IA e grounding | 1,5 | React+CSS | 5 |
| S09 | CH03 | Structured outputs, guardrails e fallback (**piloto**) | 1,75 | React+CSS | 5 |
| S10 | CH04 | Arquitetura de avaliação | 1,5 | CSS | 5 |
| S11 | CH04 | Benchmarks e falhas | 1,5 | CSS | 3 |
| S12 | CH04 | Negócio S01 vs S05 | 1,25 | SVG+CSS | 4 |
| S13 | CH05 | Aprendizados e futuro | 1,25 | CSS | 3 |
| S14 | CH05 | Demo ao vivo | 1,5 | iframe, com fallback para nova aba e depois screenshot | 4 |

---

## CH01 — Contexto e definição do problema

### S01 · Propósito do LastMile
- **Conceito:** o LastMile ataca o tempo improdutivo do entregador no último trecho. Não é um produto de roteamento.
- **Pergunta de engenharia:** que problema justifica um assistente para o entregador?
- **Evidência:** EV-D05-001 (32,0% usam 2+ apps, MEASURED, amostra SIDRA), EV-D05-013 (376 mil, PNAD, todos os papéis, RESEARCH), EV-D01-001 (o app existe, IMPLEMENTED).
- **Composição:** uma linha horizontal vai de restaurante a rota, portaria e cliente. O trecho final acende em vermelho. O título fica à esquerda, com uma frase de propósito.
- **Estados:**
  1. A entrega completa aparece em tom neutro.
  2. Zoom no último trecho, com o rótulo "tempo improdutivo por turno" (X13).
  3. Entram a frase de propósito e os badges.
- **Motion:** establish → draw-on → focus-pull → settle.
- **Tech:** SVG+CSS.
- **Speaker notes:** "O LastMile nasceu de uma pergunta simples: onde o entregador perde tempo que não vira dinheiro? Não é na rota, que já é bem resolvida. É no último trecho: portaria, cliente que não responde, ambiguidade de endereço. Vou mostrar o que construí, o que medi e, com a mesma ênfase, o que ainda não está provado."
- **Contribuição:** definição do problema e do escopo.
- **Apêndice:** A01, A02.
- **Estado PDF:** 3.

### S02 · Problemas do entregador, pesquisa e evidência
- **Conceito:** o problema se apoia em fontes públicas com o universo rotulado, e as lacunas ficam declaradas.
- **Pergunta:** que evidência existe, de qual universo, e o que é desconhecido?
- **Evidência:** EV-D05-001, EV-D05-013, EV-D05-009 (intervalos de incidente, UNVERIFIED), EV-D05-019 (sem corpus de diálogo licenciável), EV-D05-024 (portaria sem fonte BR), EV-D07-018 (baseline D30 indisponível).
- **Composição:** três colunas: Medido, Contexto e Desconhecido. Os números 278 mil e 376 mil nunca aparecem no mesmo card (X15).
- **Estados:**
  1. Card de 32,0%, MEASURED, com fonte.
  2. Card de 376 mil, com o rótulo do universo.
  3. A coluna "indisponível" aparece em cinza tracejado.
  4. Síntese das 3 dores priorizadas.
- **Motion:** stagger-in → count-up (só para números MEASURED) → dim-others → settle.
- **Tech:** CSS. Com D-01: React+Motion.
- **Speaker notes:** "Separei o que é medido do que é contexto. Os 32% vêm de uma amostra do IBGE, autodeclarada e cobrindo todas as plataformas. Não é um dado do iFood. Os 376 mil são de outro universo, que inclui todos os papéis. E a terceira coluna importa tanto quanto as outras: não existe fonte pública brasileira para o tempo de portaria nem baseline de retenção. Isso define o que o produto pode prometer."
- **Contribuição:** desk research e consolidação (lastmile-research@85c5840).
- **Apêndice:** A01, A02, A05.
- **Estado PDF:** 4.

## CH02 — Abordagem e solução técnica

### S03 · Alternativas, hipóteses e decisões
- **Conceito:** um LLM pequeno que só seleciona fact IDs, atrás de templates, no lugar de geração livre ou RAG.
- **Pergunta:** por que não RAG nem geração livre?
- **Evidência:** EV-D02-001, EV-D02-028 (o modelo escolhe IDs e o template renderiza, IMPLEMENTED), EV-D02-018 (sem retriever), EV-D07-014 (política targeted, PROPOSED), EV-D11-004 (tríade Intent/Constraints/Verification, RESEARCH).
- **Composição:** matriz 3x3. As linhas são as opções (keyword rules, LLM livre, LLM seleciona IDs + template). As colunas são os critérios (risco de alucinação, custo local, auditabilidade).
- **Estados:**
  1. As três opções aparecem neutras.
  2. Os critérios entram linha a linha.
  3. As opções descartadas ficam em dim.
  4. As hipóteses aparecem com badge PROPOSED.
- **Motion:** reveal-row → dim-others → emphasis-outline.
- **Tech:** CSS. Com D-01: React+Motion.
- **Speaker notes:** "Considerei três caminhos. Geração livre é o mais flexível, mas também o mais difícil de auditar. Para um entregador na rua, uma resposta errada custa caro. Como o contexto é pequeno, não há base documental que justifique RAG. Escolhi que o modelo apenas aponte quais fatos usar e que o texto final saia de um template. Troquei flexibilidade por auditabilidade, e essa troca é uma hipótese a avaliar, não uma vitória."
- **Contribuição:** decisão de design.
- **Apêndice:** A08, A09, A10.
- **Estado PDF:** 4.

### S04 · Arquitetura e fronteiras de domínio
- **Conceito:** modular monolith com 4 serviços, 1 composition root e nenhum import cruzado, com as invariantes declaradas em ADL.
- **Pergunta:** como as fronteiras são declaradas e verificáveis?
- **Evidência:** EV-D01-001, EV-D01-006, EV-D01-008 (16 ops, 4 OpenAPI), EV-D12-101..105 (ADL), EV-D12-106 (fitness tests existem; execução UNVERIFIED).
- **Composição:** o SVG é derivado de `docs/architecture/lastmile.as-built.adl.yaml`. Arestas permitidas aparecem sólidas. A aresta proibida aparece tracejada e barrada.
- **Estados:**
  1. O deployable único.
  2. Os 4 componentes e o shared.
  3. Os stores e o ownership de cada um.
  4. A aresta proibida aparece e é bloqueada, com nota "fitness function existe, execução não registrada".
  5. Badge "16 ops / 4 contratos".
- **Motion:** build-up → draw-on (arestas) → block → settle.
- **Tech:** SVG. Com D-01: SVG+Motion.
- **Speaker notes:** "Um único deployable, mas com fronteiras explícitas. Cada serviço depende só do shared, e a composição acontece num lugar só. As regras estão num arquivo ADL e há testes de arquitetura que checam imports, ownership dos stores e paridade entre contrato e router. Sendo honesto: esses testes existem, mas não tenho um registro de execução deles para mostrar."
- **Contribuição:** arquitetura e ADL.
- **Apêndice:** A06, A07, A08.
- **Estado PDF:** 5.

### S05 · Engenharia de dados e linhagem
- **Conceito:** um pipeline determinístico (seed 42) leva da base Kaggle a 378.843 entregas e, dela, a sinais sintéticos rotulados como sintéticos.
- **Pergunta:** de onde vem cada dado, e o que é real e o que é simulado?
- **Evidência:** EV-D04-005 (378.843, MEASURED), EV-D04-007 (seed), EV-D04-025 (28/28 checks), EV-D04-017 (eventos de 2 pontos), EV-D04-021 (Faker), EV-D04-028 (saídas git-ignored), EV-D06-002 e EV-D06-003 (validator + 7 testes do dataset de pesquisa, VERIFIED).
- **Composição:** um DAG de linhagem. Uma faixa inferior separa o dataset de pesquisa v1.0.0, que é SIMULATED.
- **Estados:**
  1. A fonte.
  2. Os 12 estágios, com o contador 28/28.
  3. As saídas recebem o carimbo SIMULATED.
  4. A faixa do dataset de pesquisa.
  5. A lacuna: não há validação distribucional.
- **Motion:** flow (partículas CSS) → stagger-in → badge-stamp.
- **Tech:** SVG+CSS. É a única candidata a Remotion Player, se D-01 aprovar.
- **Speaker notes:** "Os dados de entrega vêm de um dataset público, processado em 12 estágios com seed fixa. Na execução registrada, 28 checagens de integridade passaram. Tudo o que é sintético está marcado como sintético: GPS são dois pontos por entrega, não uma trajetória, e os chats vêm de templates Faker, não de LLM. O limite é que não validei se as distribuições sintéticas se parecem com as reais."
- **Contribuição:** pipeline e geração sintética.
- **Apêndice:** A03, A04, A05.
- **Estado PDF:** 5.

## CH03 — Implementação e desafios

### S06 · Workflow de AI Software Engineering
- **Conceito:** desenvolvimento spec-driven: intent, spec (OpenSpec), agente, revisão humana e verificação. As camadas de verificação 3 e 4 estão ausentes, e isso é declarado.
- **Pergunta:** como os agentes foram orquestrados sob controle humano?
- **Evidência:** EV-D01-030 (6 changes OpenSpec), EV-D14-016 (archive vazio), EV-D14-021 (ledger local), EV-D14-001 (22 commits), EV-D14-003 (9 com trailer Claude), EV-D11-002 e EV-D11-005 (orquestrador e HITL, RESEARCH).
- **Composição:** um loop de 5 nós. O nó de verificação fica meio preenchido e leva o selo "ausente".
- **Estados:**
  1. O loop vazio.
  2. Os nós são preenchidos.
  3. As contagens do git.
  4. O gap: um checkbox não é verificação.
- **Motion:** orbit-build → stagger-in → gap-highlight.
- **Tech:** SVG+CSS.
- **Speaker notes:** "Trabalhei como orquestrador. Escrevi a intenção e a spec, deleguei a agentes e revisei antes de integrar. Nove dos 22 commits trazem trailer de co-autoria com Claude, mas o trailer não mede quanto do código foi escrito por IA. O ponto fraco está aqui: tarefas marcadas como feitas não equivalem a verificadas. Faltou CI e faltou arquivar as specs."
- **Contribuição:** orquestração e revisão.
- **Apêndice:** A19, A21.
- **Estado PDF:** 4.

### S07 · Skills, ferramentas e contribuição individual
- **Conceito:** separar o que eu decidi e revisei do que as ferramentas executaram, com proveniência.
- **Pergunta:** o que foi meu e o que foi ferramenta?
- **Evidência:** EV-D14-003, EV-D14-005 (Copilot), EV-D14-010 e EV-D14-025 (72 skills instaladas, só last30days executada), EV-D09-009 (hook RTK), EV-D09-018 (estimativa bytes/4), EV-D09-014 (Caveman sem evidência).
- **Composição:** uma tabela de 2 colunas e uma faixa de skills (usada ou só instalada).
- **Estados:**
  1. A coluna "eu".
  2. A coluna "ferramenta".
  3. A faixa de skills.
  4. O RTK com o rótulo "estimativa bytes/4".
- **Motion:** split-reveal → stagger-in.
- **Tech:** CSS.
- **Speaker notes:** "Decidi o problema, a arquitetura, o desenho do assistente e o plano de avaliação, e revisei cada mudança. As ferramentas aceleraram a implementação e a pesquisa. Não vou inflar o número de skills: havia 72 instaladas e uma executada de fato. A economia de contexto do RTK é uma estimativa em bytes, não em tokens do provedor."
- **Contribuição:** é o núcleo desta cena.
- **Apêndice:** A18, A19, A21.
- **Estado PDF:** 4.

### S08 · Pipeline de IA, modelos e grounding
- **Conceito:** um snapshot de 3 campos vai para o Qwen3-0.6B local, que escolhe fact IDs, e um template renderiza a resposta. Não é RAG.
- **Pergunta:** onde o modelo atua, e onde não atua?
- **Evidência:** EV-D02-001, EV-D02-028, EV-D02-018, EV-D02-009 (prompt hardcoded; prompt.json é intenção), EV-D02-013 (keyword produz as mesmas respostas), EV-D02-031 (revisão não pinada), EV-D01-028 (default-on no código).
- **Composição:** um pipeline horizontal em que a caixa do modelo é pequena de propósito, com o rótulo "sem retriever, sem embeddings".
- **Estados:**
  1. A pergunta.
  2. O snapshot.
  3. O modelo emite IDs, num exemplo **ilustrativo** (o run real, EV-D02-033, é UNVERIFIED e não é exibido).
  4. O template.
  5. Notas de pinning e de modo.
- **Motion:** token-travel → focus-pull → label-callout.
- **Tech:** React+CSS. Com D-01: Motion.
- **Speaker notes:** "Chamo isto de grounded fact selection, não de RAG, porque não há retriever. O modelo recebe um snapshot pequeno e devolve apenas identificadores de fatos. Quem escreve a frase é um template. Isso limita o que o modelo consegue errar. Duas ressalvas: regras de keyword chegam às mesmas respostas nos casos que vi, então não posso atribuir ganho ao modelo, e a revisão do modelo não está pinada."
- **Contribuição:** pipeline e grounding.
- **Apêndice:** A09, A10, A11.
- **Estado PDF:** 5.

### S09 · Structured outputs, guardrails e fallback — **PILOTO VISUAL**
- **Conceito:** cada resposta desce uma escada determinística (guardrail, schema, modelo, fallback keyword), e o ramo que respondeu fica registrado.
- **Pergunta:** o que acontece quando o modelo falha, alucina ou é atacado?
- **Evidência:** EV-D02-024 (2 famílias de regex contra 8 classes na spec), EV-D01-029 (uso do PIIMiddleware UNVERIFIED), EV-D03-007 (2 casos de PII falharam no último cache), EV-D02-013, EV-D02-044 (qualidade indisponível).
- **Composição:** uma escada vertical de 4 degraus. Três entradas de exemplo param em degraus diferentes, e um painel lateral mostra "ramo = …".
- **Estados:**
  1. A escada vazia.
  2. Uma entrada normal chega ao template.
  3. Um jailbreak é barrado no regex.
  4. Uma saída inválida cai no fallback.
  5. O painel mostra as métricas como "indisponível".
- **Motion:** drop-through → block → reroute → settle.
- **Tech:** React+CSS, com estado por step. Com D-01: Motion.
- **Speaker notes:** "Aqui está o coração da engenharia de IA. Nenhuma saída do modelo chega ao entregador sem passar por validação. Um ataque é barrado antes do modelo, mas hoje só cubro 2 famílias de jailbreak, contra 8 previstas na spec. Uma saída fora do schema cai no fallback por keyword. Cada resposta registra o ramo que a produziu, o que permite medir a taxa de fallback, só que essa medição ainda não foi feita. E o último cache de testes mostra dois casos de PII falhando."
- **Contribuição:** guardrails e fallback.
- **Apêndice:** A12, A13, A17.
- **Estado PDF:** 5.

## CH04 — Métricas e resultados

### S10 · Arquitetura e metodologia de avaliação
- **Conceito:** os níveis L01 a L06 usam evaluator code-based primeiro. Um judge só entra depois de validado (kappa ≥0,6, TPR/TNR), e a decisão usa o limite inferior do CI do bootstrap.
- **Pergunta:** como avaliar sem inventar métricas?
- **Evidência:** EV-D13-021 (L01-L06, PROPOSED), EV-D06-009 e EV-D07-031 (20 casos aprovados, VERIFIED como comportamento esperado), EV-D04-025, EV-D06-002, EV-D06-003. Plano em `docs/evaluation/plan.md`.
- **Composição:** uma pilha de 6 níveis, cada um com carimbo de status, ao lado do ciclo Analyze → Measure → Improve.
- **Estados:**
  1. A pilha.
  2. L01 aparece parcialmente medido.
  3. Os níveis BLOCKED.
  4. O protocolo do judge.
  5. O golden set de 20 casos (10 dev e 10 held-out). D-02 decide se 20 ou 60.
- **Motion:** stack-build → status-stamp → dim-others.
- **Tech:** CSS.
- **Speaker notes:** "Avalio em seis níveis, de dados até produto. Começo por checagens determinísticas e só aceito um LLM-as-judge depois de medir a concordância dele com rótulos humanos. Hoje o nível de dados tem medições reais, e os níveis de modelo, operação e produto estão bloqueados. Isso aparece no slide como bloqueado, não como número."
- **Contribuição:** o plano de avaliação.
- **Apêndice:** A14, A15.
- **Estado PDF:** 5.

### S11 · Benchmarks, resultados e análise de falhas
- **Conceito:** B01 (keyword), B02 (modelo cru) e B03 (pipeline completo) rodam nas mesmas condições. Só aparece resultado se o harness tiver rodado (D-07).
- **Pergunta:** o pipeline completo supera as baselines, e onde ele falha?
- **Evidência:** EV-D02-044, EV-D03-004 (265 coletados, VERIFIED), EV-D03-017 (sem execução completa, sem CI), EV-D03-007. **UNVERIFIED-PLACEHOLDER:harness-results** fica no lugar dos números até existir um `results.jsonl` com commit.
- **Composição:** 3 colunas de benchmark com células "valor" ou "indisponível", e embaixo a taxonomia de falhas.
- **Estados:**
  1. As condições controladas.
  2. As células.
  3. Uma falha representativa.
  4. A melhoria proposta.
- **Motion:** column-reveal → placeholder-shimmer (só quando indisponível) → focus-pull.
- **Tech:** CSS.
- **Speaker notes (sem harness):** "Este é o desenho do benchmark: mesmo commit, mesmo split, decodificação greedy e o ramo de cada resposta registrado. Os resultados estão como indisponíveis porque não rodei o harness, e não vou mostrar números sem artefato. As falhas que conheço vêm dos testes: PII e cobertura de jailbreak."
- **Speaker notes (com harness, D-07):** substituir pelos valores de `summary.json`, sempre com o CI.
- **Contribuição:** benchmarks e análise de falhas.
- **Apêndice:** A15, A16, A17.
- **Estado PDF:** 3.

### S12 · Avaliação de negócio S01 vs S05
- **Conceito:** D30 é uma métrica PROPOSED. A comparação S01 vs S05 é uma simulação do pacote inteiro, e o efeito não é atribuível. Esta cena apresenta um desenho de experimento, não um resultado.
- **Pergunta:** como provar impacto sem baseline?
- **Evidência:** EV-D07-001, EV-D07-009, EV-D07-013 (regra simulada, SIMULATED), EV-D07-014 (targeted, PROPOSED), EV-D07-016, EV-D07-017, EV-D07-018.
- **Composição:** S01 e S05 lado a lado, uma seta de efeito com "?" e, embaixo, o desenho do piloto.
- **Estados:**
  1. Os dois cenários.
  2. A divergência entre a regra simulada e a política.
  3. O "?".
  4. O piloto PROPOSED.
- **Motion:** split-reveal → question-pulse → settle.
- **Tech:** SVG+CSS.
- **Speaker notes:** "A métrica de negócio que proponho é a retenção D30. Não tenho baseline. Os cenários S01 e S05 são simulações que mudam várias coisas de uma vez, então não dá para atribuir efeito a nenhuma delas. Até a regra de recompensa simulada diverge da política recomendada, que é direcionada. O que entrego aqui é o desenho do experimento, e os critérios de parada ainda precisam ser definidos."
- **Contribuição:** métrica e desenho do experimento.
- **Apêndice:** A05, A15.
- **Estado PDF:** 4.

## CH05 — Aprendizados e próximos passos

### S13 · Aprendizados, limitações, contribuição e futuro
- **Conceito:** o que foi provado, o que não foi, e o próximo passo de maior valor, que é rodar o harness e o CI.
- **Pergunta:** o que eu faria diferente?
- **Evidência:** EV-D03-017, EV-D02-044, EV-D07-018, EV-D08-004 e EV-D08-005 (V2 é uma linha no README).
- **Composição:** três listas: Provado, Não provado e Próximo. A linha V2 PROPOSED aparece ou é omitida conforme D-05.
- **Estados:**
  1. Provado.
  2. Não provado.
  3. Próximo.
  4. A linha V2 (opcional).
- **Motion:** stagger-in → settle.
- **Tech:** CSS.
- **Speaker notes:** "Provado: arquitetura, regras de domínio, pipeline de dados e um golden set aprovado. Não provado: qualidade do assistente, taxa de fallback e impacto de negócio. Faria diferente começando pelo harness de avaliação e pela CI antes de expandir features. O próximo passo é rodar B01 a B03 e o piloto D30 com critérios definidos antes."
- **Contribuição:** síntese.
- **Apêndice:** A21, A22.
- **Estado PDF:** 3.

### S14 · Demo ao vivo
- **Conceito:** o app real (mock_api + frontend) mostra uma pergunta descendo a escada da S09.
- **Pergunta:** funciona fora dos slides?
- **Evidência:** EV-D15-038 (frame embedding UNVERIFIED), EV-D01-028, EV-D01-001.
- **Composição:** um frame em tela cheia, que é o **único iframe** do deck, e uma barra de modo AO VIVO / FIXTURE / CAPTURA.
- **Estados:**
  1. Header check e escolha do modo.
  2. O fluxo de entrega.
  3. A pergunta ao assistente.
  4. O fallback: nova aba e, se ela falhar, um screenshot estático rotulado "captura".
- **Motion:** apenas cut. Nada anima por cima do app.
- **Tech:** iframe, com a escada de fallback (ADR 0003). A porta 8000 fica só para o mock_api (X29). O modo do Qwen é decidido em D-06.
- **Speaker notes:** "Vou mostrar o fluxo de uma entrega e uma pergunta ao assistente. Se algo travar, tenho o modo fixture e as capturas. Isso também é engenharia: demo com plano B."
- **Contribuição:** a aplicação.
- **Apêndice:** A07.
- **Estado PDF:** 4, como screenshot rotulado.

---

## 2. Índice do apêndice (spec §08.4) e retorno contextual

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
| A12 | Schemas de structured output | S09 |
| A13 | Guardrails | S09 |
| A14 | Metodologia de avaliação | S10 |
| A15 | Configurações de benchmark | S10, S11, S12 |
| A16 | Resultados detalhados | S11 |
| A17 | Casos de falha | S09, S11 |
| A18 | Registro de skills e ferramentas | S07 |
| A19 | Orquestração de agentes | S06, S07 |
| A20 | Registro de evidências | todas |
| A21 | Eficiência de desenvolvimento | S06, S07, S13 |
| A22 | Licenças de terceiros | S13 |

**Retorno contextual (AC14):** um link do apêndice grava `{scene_id, step}`. Esc ou "voltar" restaura a cena e o passo exatos. Cada seção do apêndice mostra um breadcrumb "← S09 passo 3".

## 3. Piloto visual: S09

A S09 é a cena que melhor representa o peso de 40% de AI engineering e eval. Ela mostra comportamento (o roteamento entre ramos), não números indisponíveis, e toda a evidência dela é IMPLEMENTED ou está honestamente rotulada. Ela também exercita os padrões que o resto do deck reusa: steps com estado, badges de classe, "indisponível" como estado visual, block e reroute. E roda sem novas dependências, então não depende de D-01. A alternativa seria a S10/S11, mas o conteúdo delas depende de D-02 e D-07.

## 4. Decisões pendentes que afetam o storyboard

- **D-01:** aprovar Motion e Remotion Player. Sem a aprovação, valem os defaults CSS/SVG.
- **D-02:** golden set de 20 ou de 60 casos.
- **D-03:** iframe ou nova aba.
- **D-05:** a linha V2.
- **D-06:** o modo do Qwen na demo.
- **D-07:** rodar o harness. Isso muda S11 e S13.
- **D-08:** fazer commit do deck para ancorar os IDs.
- **Duração:** aprovar 18,75 min.
