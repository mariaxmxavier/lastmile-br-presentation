import { type DesignSystem, type Page, type SlideMeta, Step, Steps } from '@open-slide/core';

export const design: DesignSystem = {
  palette: { bg: '#0b0c11', text: '#ffffff', accent: '#ea1d2c' },
  fonts: {
    display: '"Barlow Condensed", "Arial Narrow", sans-serif',
    body: '-apple-system, "Segoe UI", Roboto, system-ui, sans-serif',
  },
  typeScale: { hero: 88, body: 32 },
  radius: 16,
};

const css = `
.s08 {
  width: 100%; height: 100%; position: relative; overflow: hidden;
  background: var(--osd-bg); color: var(--osd-text); font-family: var(--osd-font-body);
  background-image: radial-gradient(rgba(255,255,255,.06) 1px, transparent 1.5px);
  background-size: 36px 36px;
}
.s08 * { box-sizing: border-box; }
.s08 .opening { margin: 82px 116px 0; }
.s08 .opening h1 {
  margin: 0; font: 800 83px/1.05 var(--osd-font-display); letter-spacing: -.022em;
}
.s08 .opening p { margin: 20px 0 0; font-size: 35px; color: #c1c3cc; }
.s08 .accent { color: #ff5d67; }
.s08 .stage {
  position: absolute; top: 314px; width: 510px; min-height: 373px;
  padding: 35px 36px; background: #151821;
  border: 2px solid #444852; border-radius: 22px;
}
.s08 .route { left: 116px; }
.s08 .choices { left: 705px; }
.s08 .answer { left: 1294px; border-color: #f44957; }
.s08 .stage h2 { margin: 0 0 22px; font-size: 39px; line-height: 1.13; }
.s08 .stage p { font-size: 31px; line-height: 1.3; margin: 22px 0 0; }
.s08 .stage dl { margin: 0; font-size: 31px; }
.s08 .stage dl div {
  display: flex; align-items: center; justify-content: space-between;
  gap: 18px; border-top: 1px solid #444852; padding: 17px 0;
}
.s08 .stage dd { margin: 0; font-weight: 700; }
.s08 .stage .selected { color: #ff7880; }
.s08 .step-arrow { position: absolute; top: 465px; font-size: 58px; color: #ff6772; }
.s08 .step-arrow.a { left: 642px; }
.s08 .step-arrow.b { left: 1231px; }
.s08 .stage code {
  display: block; font: 28px/1.35 ui-monospace, Consolas, monospace;
  padding: 13px 18px; background: #0d1017; border-radius: 10px; overflow-wrap: anywhere;
}
.s08 .stage blockquote {
  font-size: 44px; line-height: 1.18; font-weight: 750; margin: 0; color: #ff7880;
}
.s08 .fallback {
  position: absolute; top: 743px; left: 116px; right: 116px;
  display: grid; grid-template-columns: 1fr 1.4fr; align-items: center; gap: 32px;
  border-top: 2px solid #4b4f59; padding: 28px 0 0;
}
.s08 .fallback h2 { font-size: 32px; margin: 0 0 8px; }
.s08 .fallback p, .s08 .fallback blockquote { font-size: 30px; line-height: 1.28; margin: 0; }
.s08 .fallback blockquote { padding: 12px 24px; border-left: 4px solid #fa4e5a; color: #f0f0f4; }
.s08 [data-osd-step="revealed"] .appear { animation: s08-v2-reveal 420ms ease-out both; }
@keyframes s08-v2-reveal { from { opacity: 0; translate: 0 16px; } to { opacity: 1; translate: 0 0; } }
@media (prefers-reduced-motion: reduce) { .s08 [data-osd-step="revealed"] .appear { animation: none; } }
`;

const S08: Page = () => (
  <div className="s08">
    <style>{css}</style>
    <header className="opening">
      <h1>“Qual é a <span className="accent">cor do portão</span>?”</h1>
      <p>O entregador pergunta sobre a rota atual. Veja como o app chega à resposta.</p>
    </header>

    <Steps>
      <Step>
        <section className="stage route appear" aria-label="Dados da rota">
          <h2>O que o app sabe</h2>
          <dl>
            <div><dt>Tem porteiro?</dt><dd>Sim</dd></div>
            <div><dt>Entrada</dt><dd>Rua lateral</dd></div>
            <div className="selected"><dt>Cor do portão</dt><dd>Azul</dd></div>
          </dl>
        </section>
      </Step>
      <Step>
        <span className="step-arrow a appear" aria-hidden="true">→</span>
        <section className="stage choices appear">
          <h2>O modelo aponta</h2>
          <code>{'{ "fact_ids": ["gate_color"] }'}</code>
          <p><strong>gate_color</strong> é o ID da cor. O código verifica se esse ID existe nos dados da rota.</p>
        </section>
      </Step>
      <Step>
        <span className="step-arrow b appear" aria-hidden="true">→</span>
        <section className="stage answer appear">
          <h2>O app responde</h2>
          <blockquote>“O portão é azul.”</blockquote>
          <p>O código preenche uma frase pronta com a cor registrada na rota.</p>
        </section>
      </Step>
      <Step>
        <section className="fallback appear">
          <div>
            <h2>“Dá para entrar pela garagem?”</h2>
            <p>Sem confirmação na rota, o app orienta a checar no local.</p>
          </div>
          <blockquote>“Não tenho confirmação desse caminho. Confirme a entrada ao chegar.”</blockquote>
        </section>
      </Step>
    </Steps>
  </div>
);

export const meta: SlideMeta = {
  title: 'S08 · Da pergunta à resposta',
  theme: 'lastmile-ifood',
  createdAt: '2026-12-14T15:10:00.000Z',
};

export default [S08] satisfies Page[];

export const notes: (string | undefined)[] = [
  `[Abertura] Pergunte à audiência o que é necessário para responder à pergunta sobre o portão. A rota do exemplo é sintética, com os três valores da fixture de demonstração do app. O JSON representa uma seleção ilustrativa, e a frase visível abrevia a formatação do template real. (lastmile-br@264e77f, services/assistant/adapters/demo/fixture.py, EV-D02-016, EV-D02-017, EV-D02-019)

[1 · contexto] A pergunta sanitizada e os fatos da rota compõem o contexto. O valor azul está na rota antes de o modelo receber a pergunta. (EV-D02-016, EV-D02-019)

[2 · seleção] O Qwen3-0.6B local é opcional. Recebe a pergunta com os fatos e propõe IDs, como gate_color. O código rejeita a seleção se houver ID fora do conjunto. Quando o modelo está ausente ou falha, a regra por palavras-chave reconhece “cor” mais “portão” e pode selecionar gate_color. Uma regra específica para certas perguntas de acesso retorna entry_street. (EV-D02-001, EV-D02-010, EV-D02-012, EV-D02-013, EV-D01-028)

[3 · resposta] O template busca o valor vinculado ao ID e monta a resposta em português. Grounding restringe a fonte do dado. No caso GSAPP-013, o harness registrou sobre-seleção; IDs válidos também podem ser irrelevantes. (EV-D02-018, EV-D02-028, EV-EVAL-B03-GSAPP-013)

[4 · fallback] Se nenhum ID for selecionado pelo modelo nem pela regra, o app responde com o template fixo de confirmação no local, como no segundo exemplo ilustrativo. O app carrega o modelo sem pin explícito de revisão; a avaliação B03 registra sua revisão em evaluation/results/B03.meta.json. (EV-D02-013, EV-D02-031, EV-EVAL-B03-pass-all)`,
];
