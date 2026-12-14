import { type DesignSystem, type Page, type SlideMeta, Step, Steps } from '@open-slide/core';
import type { ReactNode } from 'react';

export const design: DesignSystem = {
  palette: { bg: '#0b0c11', text: '#ffffff', accent: '#ea1d2c' },
  fonts: {
    display: '"Barlow Condensed", "Arial Narrow", sans-serif',
    body: '-apple-system, "Segoe UI", Roboto, system-ui, sans-serif',
  },
  typeScale: { hero: 120, body: 32 },
  radius: 16,
};

const css = `
.s03v2 {
  width: 100%; height: 100%; box-sizing: border-box; padding: 62px 90px 0;
  color: var(--osd-text); font-family: var(--osd-font-body);
  background: radial-gradient(rgba(255,255,255,.07) 1px, transparent 1.5px) 0 0 / 34px 34px, var(--osd-bg);
}
.s03v2 *, .s03v2 *::before, .s03v2 *::after { box-sizing: border-box; }
.s03v2 .eyebrow { margin: 0 0 14px; color: #b3b5be; font-size: 23px; letter-spacing: .08em; }
.s03v2 h1 { margin: 0; font: 800 76px/1.05 var(--osd-font-display); }
.s03v2 .lead { font-size: 32px; color: #d1d3dc; margin: 26px 0 0; }
.s03v2 .question {
  margin: 28px 0 0; display: flex; align-items: baseline; justify-content: space-between; gap: 30px;
  padding: 22px 28px; border-left: 5px solid var(--osd-accent); background: #181a22;
}
.s03v2 .question strong { font-size: 36px; }
.s03v2 .question span { font-size: 29px; color: #d1d3dc; }
.s03v2 .alternatives { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 24px; margin-top: 28px; }
.s03v2 .answer { padding: 25px 27px; border: 2px solid #414653; border-radius: 16px; min-height: 428px; background: #13151e; }
.s03v2 .answer--chosen { border-color: #f65b66; background: #21161d; }
.s03v2 .answer h2 { margin: 0 0 14px; font-size: 38px; line-height: 1.15; }
.s03v2 .answer p { margin: 0; font-size: 29px; line-height: 1.3; }
.s03v2 .answer .mechanism { min-height: 122px; color: #d1d3dc; }
.s03v2 .answer .example { font-size: 31px; font-weight: 750; min-height: 82px; padding: 17px 0 0; border-top: 1px solid #555865; }
.s03v2 .answer .takeaway { margin-top: 18px; font-size: 25px; color: #d1d3dc; }
.s03v2 .accent { color: #ff626c; }
.s03v2 .source { margin-top: 24px; font-size: 24px; color: #bfc2cc; }
.s03v2 .hypotheses { display: grid; gap: 18px; margin-top: 42px; }
.s03v2 .hypothesis { display: grid; grid-template-columns: 265px 1fr; gap: 28px; padding: 22px 27px; background: #151720; border: 2px solid #3b3f4b; border-radius: 16px; min-height: 152px; }
.s03v2 .hypothesis h2 { margin: 0; font-size: 34px; line-height: 1.15; }
.s03v2 .hypothesis p { margin: 0; font-size: 31px; line-height: 1.2; }
.s03v2 .hypothesis .method { margin-top: 12px; font-size: 25px; color: #c2c5d0; }
`;

const Frame = ({ label, title, children }: { label: string; title: ReactNode; children: ReactNode }) => (
  <section className="s03v2">
    <style>{css}</style>
    <header>
      <p className="eyebrow">{label}</p>
      <h1>{title}</h1>
    </header>
    {children}
  </section>
);

const examples = [
  {
    title: 'Regras por palavra-chave',
    mechanism: 'O código procura “cor” e “portão” e lê o campo da rota.',
    answer: <>“O portão é azul.”</>,
    takeaway: 'Funciona quando a pergunta coincide com a regra.',
  },
  {
    title: 'LLM com texto livre',
    mechanism: 'O modelo recebe o contexto e escreve a resposta inteira.',
    answer: <>“O portão é azul, <span className="accent">ao lado da garagem</span>.”</>,
    takeaway: 'A localização extra seria um detalhe sem apoio nos dados.',
  },
  {
    title: 'LLM + template',
    mechanism: <>O modelo indica <code>gate_color</code>. O código valida o ID e monta a frase.</>,
    answer: <>“O portão é azul.”</>,
    takeaway: 'Escolha do LastMile. A resposta fica vinculada ao campo da rota.',
    chosen: true,
  },
];

const Alternatives: Page = () => (
  <Frame label="Abordagem · Alternativas" title={<>Uma pergunta, <span className="accent">três caminhos</span></>}>
    <div className="question">
      <strong>“Qual é a cor do portão?”</strong>
      <span>Dado disponível nesta rota de exemplo · portão azul</span>
    </div>
    <div className="alternatives">
      <Steps>
        {examples.map(({ title, mechanism, answer, takeaway, chosen }) => (
          <Step key={title}>
            <article className={chosen ? 'answer answer--chosen' : 'answer'}>
              <h2>{title}</h2>
              <p className="mechanism">{mechanism}</p>
              <p className="example">{answer}</p>
              <p className="takeaway">{takeaway}</p>
            </article>
          </Step>
        ))}
      </Steps>
    </div>
    <p className="source">Respostas ilustrativas. A S11 mostra o benchmark executado.</p>
  </Frame>
);

const hypotheses = [
  {
    title: 'H1 · Cobertura',
    claim: 'O pipeline com modelo seleciona o fato certo em mais perguntas que as regras.',
    method: 'Como testar · comparar as duas abordagens com as mesmas perguntas, incluindo paráfrases. Ver métricas na S11.',
  },
  {
    title: 'H2 · Confiabilidade',
    claim: 'A resposta com fatos validados e template inclui menos detalhes sem fonte que o texto livre.',
    method: 'Como testar · conferir cada afirmação contra os dados da rota. Essa taxa ainda precisa ser medida.',
  },
  {
    title: 'H3 · Produto',
    claim: 'Uma recompensa direcionada pode gerar mais valor que um bônus fixo.',
    method: 'Hipótese para piloto · o desenho avalia o pacote inteiro. O efeito isolado da recompensa exige outro teste.',
  },
];

const Hypotheses: Page = () => (
  <Frame label="Abordagem · Hipóteses" title={<>O que <span className="accent">queremos testar</span></>}>
    <p className="lead">A decisão de arquitetura define o que precisamos medir.</p>
    <div className="hypotheses">
      <Steps>
        {hypotheses.map(({ title, claim, method }) => (
          <Step key={title}>
            <article className="hypothesis">
              <h2>{title}</h2>
              <div>
                <p>{claim}</p>
                <p className="method">{method}</p>
              </div>
            </article>
          </Step>
        ))}
      </Steps>
    </div>
  </Frame>
);

export const meta: SlideMeta = {
  title: 'S03 · Alternativas e hipóteses',
  theme: 'lastmile-ifood',
  createdAt: '2026-12-14T15:10:00.000Z',
};

export default [Alternatives, Hypotheses] satisfies Page[];

export const notes: (string | undefined)[] = [
  `A pergunta sobre a cor do portão vem de um caso do GS-APP. Uso o exemplo para mostrar três contratos diferentes. As três respostas são ilustrações. A frase sobre a garagem foi construída para mostrar o que um texto livre poderia inventar; não é uma saída observada de um modelo.

[1 · Regras] Com “cor” e “portão”, uma regra seleciona gate_color. A mesma regra pode perder outra formulação (EV-D02-013).
[2 · Texto livre] A coluna descreve uma alternativa de arquitetura. B02 na S11 é um seletor de fatos sem o restante do pipeline e não mede geração livre.
[3 · LLM + template] No app, um Qwen leve propõe IDs do contexto da rota. O código exige IDs únicos e presentes no contexto. A frase sai de um template. A existência de um ID não prova que ele é relevante nem que o dado está atualizado (EV-D02-001, EV-D02-010, EV-D02-028). Preferi usar os dados já estruturados da rota sem introduzir outro índice (EV-D02-018). Fui responsável por essa escolha e pela direção da implementação assistida, detalhadas na S07. Apêndice A08, A09 e A10.`,
  `[1 · Cobertura] Comparei B03, pipeline completo, com B01, baseline por regras, sobre as mesmas perguntas. A S11 mostra o que foi medido e os casos em que a seleção devolveu fatos em excesso (EV-EVAL-B03-pass-all, EV-EVAL-B01-pass-all).
[2 · Confiabilidade] Um contrato limita o que aparece na resposta por construção. Para confirmar a hipótese com números, seria necessário comparar com geração livre, contar afirmações sem apoio e registrar o denominador (EV-D02-010, EV-D02-028).
[3 · Produto] A pesquisa propõe recompensa direcionada (EV-D07-014). O piloto da S12 compara um pacote de mudanças e por isso não permite estimar isoladamente o efeito da recompensa. A tríade Intent / Constraints / Verification orienta a separação entre decisão, restrição e evidência (EV-D11-004).`,
];
