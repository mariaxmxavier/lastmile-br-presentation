import { type DesignSystem, type Page, type SlideMeta, Step, Steps } from '@open-slide/core';

const RED = '#ea1d2c';
const BG = '#0b0c11';

export const design: DesignSystem = {
  palette: { bg: BG, text: '#fff', accent: RED },
  fonts: {
    display: '"Barlow Condensed", "Arial Narrow", sans-serif',
    body: '-apple-system, "Segoe UI", Roboto, system-ui, sans-serif',
  },
  typeScale: { hero: 100, body: 30 },
  radius: 16,
};

const css = `
.s10 {
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 26px;
  height: 100%;
  padding: 54px 88px 42px;
  color: #fff;
  background: ${BG} radial-gradient(#ffffff13 1.5px, transparent 1.6px) 0 0 / 36px 36px;
  font-family: var(--osd-font-body);
}
.s10 * { box-sizing: border-box; }
.s10 p, .s10 h1, .s10 h2, .s10 h3 { margin: 0; }
.s10 .chapter { color: #adb0bc; font-size: 22px; letter-spacing: .12em; text-transform: uppercase; }
.s10 h1 { font: 800 75px/1.12 var(--osd-font-display); margin: 12px 0 7px; }
.s10 h1 strong { color: #ff565f; }
.s10 .lead { color: #d5d6df; font-size: 32px; }
.s10 .content { display: grid; grid-template-columns: minmax(0, 1.52fr) minmax(0, 1fr); gap: 38px; }
.s10 .examples, .s10 .levels { display: flex; flex-direction: column; gap: 15px; min-width: 0; }
.s10 h2 { font-size: 34px; }
.s10 .snapshot { background: #161923; border: 1px solid #5c6170; border-radius: 16px; padding: 15px 20px; }
.s10 .snapshot p { margin-top: 6px; font-size: 25px; line-height: 1.3; color: #d9dbe5; }
.s10 .snapshot strong { font-size: 25px; }
.s10 .cases { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 17px; }
.s10 .case { min-width: 0; border: 2px solid #73798a; border-radius: 16px; padding: 17px 18px 18px; background: #12151d; }
.s10 .case[data-match="false"] { border-color: #ff565f; }
.s10 .result { color: #e1e6f5; font-weight: 750; font-size: 21px; text-transform: uppercase; letter-spacing: .04em; }
.s10 .case[data-match="false"] .result { color: #ff7a82; }
.s10 .case h3 { font-size: 30px; line-height: 1.17; margin: 9px 0 10px; min-height: 72px; }
.s10 .case p { font-size: 25px; line-height: 1.25; }
.s10 .case .analysis { margin-top: 10px; color: #d0d4df; }
.s10 .cycle { padding: 13px 17px; border-left: 4px solid #ea1d2c; background: #0d0f17; }
.s10 .cycle p { font-size: 25px; line-height: 1.25; }
.s10 .cycle p + p { margin-top: 5px; }
.s10 .level { display: grid; grid-template-columns: 240px minmax(0, 1fr); gap: 12px; padding: 10px 15px; border: 1px solid #555b69; border-radius: 9px; background: #141721; align-items: center; }
.s10 .level strong { font-size: 25px; white-space: nowrap; }
.s10 .level span { color: #dbdde5; font-size: 23px; line-height: 1.18; }
.s10 .levels-list { display: grid; gap: 8px; margin: 0; padding: 0; list-style: none; }
.s10 .tracks { display: grid; grid-template-columns: 1fr 1fr; gap: 19px; }
.s10 .track { border-top: 1px solid #777c89; padding: 12px 0 0; }
.s10 .track h3 { color: #fff; font-size: 27px; }
.s10 .track p { color: #d3d6e0; font-size: 23px; line-height: 1.25; margin-top: 4px; }
`;

const cases = [
  {
    id: 'GSAPP-004',
    question: 'Por qual rua eu entro?',
    selected: 'Rua da entrada.',
    match: true,
    explanation: 'Selecionou exatamente o campo esperado.',
  },
  {
    id: 'GSAPP-013',
    question: 'Como faço pra chegar na entrada?',
    selected: 'Rua da entrada, portaria e cor do portão.',
    match: false,
    explanation: 'Os três campos existiam. Dois eram irrelevantes para essa pergunta.',
  },
];

const levels = [
  ['Dados', 'A ficha tem os campos exigidos?'],
  ['Modelo', 'Selecionou o campo esperado?'],
  ['Componente', 'O filtro rejeita um ID inválido?'],
  ['Sistema', 'A API entrega a resposta esperada?'],
  ['Operação', 'Quanto tempo a resposta demora?'],
  ['Produto', 'O uso reduz tempo perdido? Hipótese.'],
];

const S10: Page = () => (
  <section className="s10">
    <style>{css}</style>
    <header>
      <p className="chapter">04 · Métricas e resultados</p>
      <h1>A resposta usou <strong>o fato certo?</strong></h1>
      <p className="lead">O avaliador compara exatamente os campos selecionados com os esperados.</p>
    </header>
    <div className="content">
      <section className="examples" aria-label="Dois casos observados de avaliação">
        <h2>Mesma entrega. Duas perguntas de acesso.</h2>
        <div className="snapshot">
          <strong>Ficha de teste sintética</strong>
          <p>Rua da entrada: Rua das Acácias · Portaria: sim · Portão: azul</p>
        </div>
        <Steps>
          <Step>
            <div className="cases">
              {cases.map(result => (
                <article className="case" key={result.id} data-match={result.match}>
                  <div className="result">{result.match ? 'Passou · caso de desenvolvimento' : 'Falhou · caso reservado'}</div>
                  <h3>“{result.question}”</h3>
                  <p><b>O modelo selecionou:</b> {result.selected}</p>
                  <p className="analysis">{result.explanation}</p>
                </article>
              ))}
            </div>
          </Step>
          <Step>
            <div className="cycle">
              <p><b>Analyze</b> · A seleção trouxe campos extras.</p>
              <p><b>Measure</b> · Esperado nos dois casos: só a rua da entrada.</p>
              <p><b>Improve</b> · Testar seleção mais restrita com novas paráfrases.</p>
            </div>
          </Step>
        </Steps>
      </section>
      <section className="levels" aria-label="Seis níveis de avaliação">
        <h2>Seis níveis de avaliação</h2>
        <Steps>
          <Step>
            <ol className="levels-list">
              {levels.map(([name, question], index) => (
                <li className="level" key={name}>
                  <strong>{index + 1}. {name}</strong><span>{question}</span>
                </li>
              ))}
            </ol>
          </Step>
        </Steps>
      </section>
    </div>
    <Steps>
      <Step>
        <div className="tracks">
          <div className="track">
            <h3>APP · Selecionar fatos para o entregador</h3>
            <p>GS-APP: as três variantes usam os mesmos 53 casos e a mesma regra de correção.</p>
          </div>
          <div className="track">
            <h3>PESQUISA · Extrair e recuperar informação</h3>
            <p>DS-01: 20 casos de outra tarefa. Resultado exploratório após exposição dos casos.</p>
          </div>
        </div>
      </Step>
    </Steps>
  </section>
);

export const meta: SlideMeta = {
  title: 'S10 · Arquitetura e método de avaliação',
  theme: 'lastmile-ifood',
  createdAt: '2026-12-14T15:10:00.000Z',
};

export default [S10] satisfies Page[];

export const notes: (string | undefined)[] = [
  `[0 · pergunta] Antes de apresentar métricas, mostre ao público o que significa acertar. Aqui o código compara o desfecho e, quando há resposta, confere o conjunto exato dos IDs previstos no caso de teste. O conteúdo veio de uma ficha sintética com três fatos. (EV-D02-010)

[1 · duas perguntas] GSAPP-004 (dev) e GSAPP-013 (held-out) usam o mesmo snapshot FULL_A e o mesmo gabarito ANSWER com [entry_street]. Na execução congelada de B03, por “por qual rua eu entro?”, o seletor devolveu só [entry_street] e passou. Por “como faço pra chegar na entrada?”, devolveu [building_has_doorman, entry_street, gate_color] e falhou. Os dois registros vieram do ramo model. O rótulo na tela traduz os IDs para o público, sem atribuir ao harness um texto final que ele não avaliou. Consulte evaluation/results/B03.jsonl e evaluation/golden/gs-app-v0.1.jsonl, GSAPP-004 e GSAPP-013. (EV-EVAL-B03-exact-all, EV-EVAL-B03-GSAPP-013)

[2 · primeira divergência] Os três IDs passaram no filtro de pertencimento do snapshot. O seletor foi a primeira etapa cuja saída divergiu do gabarito. A pergunta personalizada precisa de relevância além de campos permitidos. Para Improve, proponho validar seleção mais restrita em dev e reservar paráfrases novas para avaliação depois de congelar a mudança. Esse é o ciclo Analyze → Measure → Improve como referência de método (REF-03, seção do ciclo de avaliação, pp. 32–36, EV-D13-004). A correção permanece proposta.

[3 · os seis níveis] As perguntas da direita ilustram a taxonomia proposta (EV-D13-021). L01: schema e lacunas de representatividade. L02: seleção de fatos medida no harness. L03 e L04: contrato, guardrail e fluxo com escopo parcial. L05: latência do benchmark local com lacunas de recursos. L06: o efeito no entregador exige piloto. Julgamento semântico exigiria rótulos humanos independentes para medir sensibilidade e especificidade. Nenhuma das duas avaliações apresentadas usou LLM judge.

[4 · duas trilhas] GS-APP v0.1: 53 casos sintéticos, 23 dev e 30 held-out. Eu revisei os rótulos após a execução registrada, com o mesmo hash (evaluation/golden/review.md). O harness usa os mesmos casos em B01 (regras), B02 (Qwen) e B03 (pipeline), com uma execução por variante. As execuções do modelo usam Qwen3-0.6B c1899de2 em CPU, greedy e timeout do harness de 300 s. (EV-EVAL-B01-pass-all, EV-EVAL-B02-pass-all, EV-EVAL-B03-pass-all.) O DS-01 avalia pesquisa: 10 casos de extração, cinco de recuperação e cinco de segurança. Qwen3 8B com DeepEval usa regras de fixture. A exposição dos casos antes de ajustes torna o resultado exploratório. Os números das duas trilhas têm tarefas e denominadores próprios. (EV-RESEARCH-GOLD-RUN) Consulte A14 e A15.`,
];
