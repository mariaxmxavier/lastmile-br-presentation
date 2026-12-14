# LastMile BR · Caso técnico interativo v2

Apresentação independente em português para a entrevista iFood GenAI 2027. O deck reúne cinco capítulos, 14 cenas em 15 páginas, notas no Presenter View e um apêndice técnico que mantém a cena e o passo ao voltar.

## Apresentar

```powershell
cd my-deck
npm ci
npm run build
npm run preview -- --host 127.0.0.1 --port 4176
```

Abra http://127.0.0.1:4176/s/lastmile. Clique em **Present**. A S01 abre na primeira composição. Avance com **→** para revelar o último trecho e o propósito. Clique em **Apêndice técnico** para consultar referências da cena. Fechar ou apertar **Esc** volta ao mesmo ponto.

Roteiro estimado em **18 min 45 s**, com demo incluída. As notas faladas ficam no Open Slide. Consulte o [storyboard](docs/storyboard/storyboard.md), o [relatório de verificação v2](docs/qa/report-v2.md) e o [PDF v2](release/LastMile-BR-v2.pdf).

## Demo local

Em outro terminal, use o repositório irmão `lastmile-br` e o ambiente já instalado da aplicação.

```powershell
cd ../lastmile-br
$env:LASTMILE_ASSISTANT_QWEN = '0'
$env:LASTMILE_DATA_DIR = Join-Path $env:TEMP ('lastmile-demo-' + [guid]::NewGuid())
python main.py --skip-install
```

Na S14, clique em **AO VIVO**, siga **Entrega com assistente de IA** e apresente a resposta por regras e template. Se o iframe falhar, use **NOVA ABA**. Se o app continuar indisponível, use **CAPTURA ESTÁTICA**. A captura registra a interface do app real em um estado de exemplo.

## Verificar e exportar

Com o build local servido na porta 4176 e o Chromium do Playwright instalado, rode os comandos em `my-deck`.

```powershell
npx playwright install chromium
node scripts/verify-deck.mjs
node scripts/verify-demo.mjs
```

O primeiro teste bloqueia requisições externas e gera `release/LastMile-BR-v2.pdf`. O segundo exige o app nas portas 3000 e 8000. Para atualizar o registro de evidências que acompanha o build, use `python scripts/export_deck_evidence.py` na raiz com PyYAML instalado. A reprodução das métricas está em [evaluation/README.md](evaluation/README.md).
