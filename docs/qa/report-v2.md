# Verificação · LastMile BR v2

Esta revisão mantém cinco capítulos e 14 cenas. A S03 foi dividida em duas páginas, então o Open Slide tem 15 páginas de apresentação. A S04 foi preservada. Cada cena revisada foi atribuída a um subagente com um arquivo próprio. Doze começaram juntos. A S14 entrou quando o limite de concorrência liberou uma vaga.

| Cena | Revisão |
| --- | --- |
| S01 | Composição inicial ao entrar no editor ou em Present. Dois avanços locais e posições distintas para o gargalo e o propósito. PDF usa a abertura. |
| S02 | Contexto, título, 32%, barra e fontes com espaço reservado. Síntese da pesquisa com link de commit fixo. |
| S03a/S03b | Três respostas ilustrativas à mesma pergunta e hipóteses com seus testes. A alternativa de geração livre não é a variante B02. |
| S05 | Exemplo de distância imputada e exemplo de relato sintético, em trilhas distintas. |
| S06 | Exemplo de decisão, aceite e verificação. Spec Kit e Matt Pocock aparecem como referências de método. O OpenSpec documenta o histórico da implementação. |
| S07 | RTK como CLI Rust para compactar saídas do terminal. Caveman para comunicação concisa. Atribuição preservada. |
| S08/S09 | Perguntas de rota, fatos disponíveis e exemplos de seleção de IDs, keyword, template e fallback. Metadados nas notas e no apêndice. |
| S10/S11 | Pares de exemplos reais do benchmark em dados sintéticos, com relevância e falhas observáveis. A avaliação exploratória da pesquisa permanece separada. |
| S12/S13 | D30 hipotético com denominador e limites. Aprendizados ancorados em exemplos e próximos testes. |
| S14 | Percurso da demo com ações reproduzíveis e perguntas. Iframe, nova aba e captura real preservados. |

Os arquivos da v1 em `release/` foram preservados. O build local em `my-deck/dist` e os arquivos com sufixo `-v2` contêm esta revisão. Instruções de execução no [README](../../README.md). Para histórico de avaliação, bibliografia e QA da v1, consulte [o relatório anterior](report.md).

## Build e testes finais

- Build de produção e TypeScript passaram.
- Playwright percorreu 15 páginas com requisições externas bloqueadas. Testou a abertura da S01 em Present, dois avanços de revelação e o terceiro avanço para S02. Testou o apêndice e a volta ao mesmo passo.
- A S02 abriu o link da pesquisa no teste de desenvolvimento. O PDF contém uma anotação clicável com a mesma URL fixada ao commit. Conferi a composição de todas as páginas principais no PDF renderizado. São 27 páginas no total, 15 de apresentação e 12 de apêndice.
- O build de produção passou na verificação da S14 com o app local, incluindo iframe, abertura em nova aba e captura. Um teste via servidor de desenvolvimento excedeu o tempo de carregamento do iframe; o teste final usou a porta 4176.
- O ZIP v2 foi conferido e contém o build de produção. Os servidores temporários de desenvolvimento e HTTP estático foram encerrados. A porta 4176 serve a v2, e as portas 3000/8000 servem a demo local.
- O ensaio falado cronometrado segue pendente.
