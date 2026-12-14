# Verificação e entrega · LastMile BR

Escopo: apresentação de cinco capítulos em Open Slide, 14 cenas e apêndice contextual. O app foi consultado em `264e77f` e a pesquisa em `759072a`. G04 aprovado pelo usuário. A execução usou um subagente por cena, em duas ondas por limite de concorrência. A integração e as verificações finais ficaram com o orquestrador após os limites de execução dos agentes de S09/S14 e da revisão final.

## Verificação executada

- `npm run build` e `tsc --noEmit` passaram. O build avisou sobre tamanho de chunks e a externalização de `node:path` no código opcional do Open Slide. A navegação verificada no build não precisou desse módulo.
- `node scripts/verify-deck.mjs` exercitou as 14 cenas no Chromium, as proporções do canvas, a ausência de iframe em estado inativo, o apêndice com registro de evidências, navegação de tópicos e retorno com Escape ao passo preservado. Requisições externas foram bloqueadas, sem tentativa observada durante esse percurso.
- `node scripts/verify-demo.mjs` verificou headers em loopback, HTTP 200 de health, iframe com o frontend real, abertura em nova aba e captura estática depois de bloquear a origem do app. Frontend na porta 3000, mock_api na 8000. Captura em `/rotas`, com valores de exemplo exibidos pelo app. O repositório original ficou limpo.
- `python scripts/export_deck_evidence.py` verifica os IDs das cenas, detecta registros duplicados e verifica que não há iframe declarado em outra cena. O registro completo fica em `docs/evidence/registry.yaml`.
- Pytest passou em 14/14 testes do harness. A primeira execução expôs uma falha no teste de determinismo: ele comparava os horários de início. O teste agora exclui timestamp e latência da comparação, mantendo essas colunas nos traces.
- As métricas B01, B02 e B03 foram reagrupadas a partir das linhas congeladas. O golden set foi revisado depois da execução. A nova agregação recalcula os testes pareados e não roda os modelos. O histórico de revisão fica em `evaluation/golden/review.md`.
- Os quatro testes de arquitetura do app passaram em clone descartável. O diagrama da S04 foi conferido contra o ADL e os contratos OpenAPI do pin. Os testes de imports e ownership são estruturais. O repositório da pesquisa passou no validador e em 71 testes no ambiente documentado.
- Playwright gerou o backup de 26 páginas. As 14 cenas usam estados estáticos da apresentação, incluindo a captura da S14. As 12 páginas seguintes contêm os tópicos do apêndice, com texto selecionável. As páginas principais usam imagens da composição.

## Critérios da especificação v1.1.0

| Critério | Estado | Método e alcance |
| --- | --- | --- |
| AC01–AC02 | PASS | Inspeção do storyboard e das 14 páginas no deck unificado. |
| AC03 | UNVERIFIED | Storyboard soma 18 min 45 s com a demo. Ensaio falado cronometrado pendente. |
| AC04–AC05 | PASS | Inspeção da pesquisa revisada e locators de app, dados sintéticos e V2. |
| AC06–AC07 | PASS | S10 exibe os seis níveis e S11/12 identificam resultados, alvos e experimento ainda sem piloto. |
| AC08–AC09 | PASS | S06/S07/S13 e registro rastreiam execução assistida e contribuição. |
| AC10–AC13 | PASS | Revisão por cena e navegação Playwright em Open Slide. |
| AC14–AC15 | PASS | Teste do apêndice com estado preservado e deck servido localmente com bloqueio de requisições externas. |
| AC16–AC18 | PASS | `git status --short` limpo na origem e teste dedicado de demo e fallback. |
| AC19 | PASS no viewport verificado | Composição 16:9, teste de overflow dos canvases e inspeção visual do PDF; não há cobertura exaustiva para proporções de tela arbitrárias. |
| AC20 | PASS para artefatos congelados | Reagregação reproduzível a partir de JSONL; sem novo benchmark de modelos. |
| AC21 | PASS na amostra revisada | Checagem de IDs, recomputação de métricas e atribuição com limitações. |
| AC22 | PASS para dependências diretas | Inventário e licenças em `THIRD_PARTY_LICENSES.md`. |
| AC23 | PASS na revisão de entrega | Captura em cenário com dados de exemplo; nenhuma credencial entrou nos artefatos. |
| AC24–AC25 | PASS | Playwright, inspeção do PDF e checagem de páginas. |
| AC26 | UNVERIFIED | As três referências estão mapeadas, mas as edições PDF não foram localizadas para conferência direta. |
| AC27 | PASS com limites | ADLs parseáveis, paridade do diagrama com a origem e testes estruturais no pin. |
| AC28 | PASS para as tarefas cobertas | Walkthrough de erro GSAPP-013, taxonomia em `failure-analysis.md` e checks objetivos. |
| AC29 | NOT_APPLICABLE | O harness e a métrica de fixture reportada não usam LLM judge. |
| AC30 | PASS | Comparação B01–B03 com casos congelados; ajustes posteriores permanecem propostas. |

## Ensaio e limites

- Abrir o deck consolidado e o PDF. Usar Presenter View e ensaiar a transição para a S14. Reservar o tempo da demo dentro dos 18 min 45 s estimados.
- Confirmar modo keyword-only, rodar o cenário de entrega com assistente e praticar a transição para nova aba e captura. As duas portas precisam estar livres antes de iniciar o app.
- Reproduzir a leitura da S11 sem extrapolar a amostra. O held-out do track de pesquisa é contaminado. Não há D30 observado.
- RTK reportava estimativa global de 22,6% e não forneceu medição pareada isolada da implementação do deck. Os números do painel medem saída de terminal, sem estimativa causal de ganho nesta sessão e sem contagem de tokens do provedor.
- Não houve publicação do material. O mapa de literatura mantém páginas e limites da leitura anterior. A checagem final das edições depende dos PDFs originais.
