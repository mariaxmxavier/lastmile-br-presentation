# Piloto visual S09

Status G04: **aprovado** pelo usuário nesta sessão, após disponibilização do piloto e da captura. O OpenSpec registra o resultado da revisão G03.

Abra S09 em modo **Present** no Open Slide. Se o modo abrir com todos os passos visíveis, volte com ← até a abertura. Avance duas vezes com → e acione **Animar bloqueio no guardrail**. A [captura do piloto](G04-pilot.png) mostra esse passo. A animação ilustra um padrão reconhecido pelo guardrail. O exemplo é ilustrativo. As contagens do último passo vêm do harness B03 em 53 casos (`EV-EVAL-B03-branches-all`). Um ID inválido invalida toda a seleção candidata do modelo (`EV-D02-010`, `EV-D02-013`).

Playwright Chromium verificou dois avanços de teclado e execução do Remotion até o quadro final com o build servido em loopback. O teste bloqueou requisições externas e não observou dependência delas. O build e a checagem de tipos passaram. Esta verificação cobre a S09 e não encerra a QA do deck.

## Revisão paralela por cena

Três subagentes revisaram as cenas abaixo. Cada linha identifica uma unidade independente de implementação para G05. O registro e os dados compartilhados precisam ser atualizados antes dos consumidores afetados. A integração do deck, o retorno do apêndice, o PDF e a QA dependem dessas unidades.

| Cena | Trabalho identificado pela revisão |
| --- | --- |
| S01 | Exibir a identidade de caso independente e o objetivo ainda por testar. |
| S02 | Atualizar síntese de mecanismos de perda e explicitar a falta de denominador por tentativa. |
| S03 | Rotular matriz qualitativa e vincular a comparação pareada à evidência. |
| S04 | Vincular diagrama ao ADL e registrar os quatro testes de arquitetura que passaram em clone de `264e77f`, com os limites da análise AST. |
| S05 | Atualizar a linhagem da pesquisa para `759072a`, com os 100 relatos sintéticos gerados e revisados e a trilha Kaggle/Faker histórica do app. |
| S06 | Fixar contagens ao commit auditado e identificar REF-01 como referência de método. |
| S07 | Atualizar a base da contagem de commits e limitar atribuição de execução ao que tem evidência. |
| S08 | Mostrar regra de acesso, fallback e seleção de fatos irrelevantes ou em excesso. |
| S09 | Validar o piloto com o apresentador e integrar os vínculos ao apêndice. |
| S10 | Mostrar Analyze → Measure → Improve, os seis níveis e um caso do harness. Atualizar a trilha de pesquisa. |
| S11 | Usar o relatório provisório de `dbd1d01` com `qwen3:8b`, 9/10 extrações exatas e F1 de 0,950. Manter a ressalva de contaminação do held-out e a independência em relação ao benchmark do app. |
| S12 | Expor as regras da coorte D30, dados faltantes e os cinco componentes da intervenção S05. |
| S13 | Atualizar descrição da V2, contextualizar falhas históricas e separar contribuição individual de execução assistida. |
| S14 | Validar iframe e abertura em nova aba com app local e gerar a captura real rotulada para fallback. |

Heads consultados: app `264e77f`, pesquisa `759072a`, apresentação `a8e67d7` e V2 `origin/main` `2adc1bb`. A V2 também tem histórico em `v2-integration`. As edições PDF metodológicas não foram localizadas durante esta revisão. O mapa anterior registra as seções efetivamente lidas, mas falta conferência direta com os PDFs para AC26.
