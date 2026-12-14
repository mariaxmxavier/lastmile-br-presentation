import { type DesignSystem, type Page, type SlideMeta, Step, Steps } from '@open-slide/core';
import { Player, type PlayerRef } from '@remotion/player';
import { interpolate, useCurrentFrame } from 'remotion';
import { useRef, type ReactNode } from 'react';

const RED = '#ea1d2c';
const BG = '#0b0c11';

export const design: DesignSystem = {
  palette: { bg: BG, text: '#ffffff', accent: RED },
  fonts: {
    display: '"Barlow Condensed", "Arial Narrow", sans-serif',
    body: '-apple-system, "Segoe UI", Roboto, system-ui, sans-serif',
  },
  typeScale: { hero: 100, body: 36 },
  radius: 16,
};

const css = `
.s09 {
  position: relative; width: 100%; height: 100%; overflow: hidden;
  color: #fff; background-color: ${BG};
  background-image: radial-gradient(rgba(255,255,255,.07) 1.5px, transparent 1.6px);
  background-size: 36px 36px; font-family: var(--osd-font-body);
}
.s09 * { box-sizing: border-box; }
.s09 h1, .s09 h2, .s09 h3, .s09 p, .s09 blockquote { margin: 0; }
.s09 header { position: absolute; top: 72px; left: 96px; right: 96px; }
.s09 h1 { font: 800 80px/1.1 var(--osd-font-display); }
.s09 h1 strong { color: #ff5662; }
.s09 .opening, .s09 .panel {
  position: absolute; top: 300px; left: 96px; right: 96px; min-height: 600px;
}
.s09 .opening { display: grid; justify-items: center; align-content: center; gap: 25px; }
.s09 .opening blockquote { font-size: 84px; font-weight: 800; text-align: center; color: #fff; }
.s09 .opening p { font-size: 37px; text-align: center; color: #bcc0cd; }
.s09 .panel h2 { margin-bottom: 34px; font-size: 51px; line-height: 1.15; }
.s09 .panel p { font-size: 35px; line-height: 1.28; }
.s09 .flow { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 32px; }
.s09 .summary { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 24px; }
.s09 .card {
  min-height: 208px; background: #151821; border: 2px solid #4b505e;
  border-radius: 18px; padding: 30px; display: grid; align-content: start; gap: 18px;
}
.s09 .card.focus { border-color: #ff5662; }
.s09 .card h3 { color: #ff8c94; font-size: 30px; line-height: 1.15; }
.s09 .card code { font-size: 30px; overflow-wrap: anywhere; padding: 0; color: #fff; }
.s09 .under { margin-top: 34px; color: #d1d4df; }
.s09 .trace { display: flex; align-items: center; gap: 26px; margin-top: 32px; }
.s09 .trace button {
  color: #fff; background: #22242f; border: 1px solid #9094a5; border-radius: 12px;
  padding: 12px 18px; font: inherit; font-size: 25px; cursor: pointer;
}
.s09 .trace button:focus-visible { outline: 3px solid #fff; outline-offset: 5px; }
.s09:has([data-osd-step="revealed"] > .s09-guard) .opening,
.s09:has([data-osd-step="revealed"] > .s09-select) .s09-guard,
.s09:has([data-osd-step="revealed"] > .s09-recover) .s09-select,
.s09:has([data-osd-step="revealed"] > .s09-summary) .s09-recover { display: none; }
@media (prefers-reduced-motion: reduce) { .s09 .trace { display: none; } }
`;

const Trace = () => {
  const frame = useCurrentFrame();
  const progressX = interpolate(frame, [0, 47], [20, 150]);
  return (
    <svg width="280" height="40" viewBox="0 0 280 40">
      <path d="M20 20H150" stroke="#9094a5" strokeWidth="3" />
      <path d="M150 20H266" stroke="#9094a5" strokeWidth="3" strokeDasharray="8 8" opacity={0.45} />
      <path d="M150 6V34" stroke={RED} strokeWidth="5" />
      <circle cx={progressX} cy={20} r={9} fill={RED} />
    </svg>
  );
};

const GuardTrace = () => {
  const player = useRef<PlayerRef>(null);
  return (
    <div className="trace">
      <div aria-hidden="true">
        <Player ref={player} component={Trace} durationInFrames={48} compositionWidth={280} compositionHeight={40} fps={30} clickToPlay={false} spaceKeyToPlayOrPause={false} />
      </div>
      <button type="button" onKeyDown={(event) => {
        if (event.key === ' ') event.stopPropagation();
      }} onClick={() => {
        if (player.current) {
          player.current.pause();
          player.current.seekTo(0);
          player.current.play();
        }
      }}>
        Animar a pergunta parando no filtro
      </button>
    </div>
  );
};

function Card({ title, children, focus = false }: { title: string; children: ReactNode; focus?: boolean }) {
  return (
    <article className={['card', focus && 'focus'].filter(Boolean).join(' ')}>
      <h3>{title}</h3>
      <p>{children}</p>
    </article>
  );
}

const S09: Page = () => (
  <div className="s09">
    <style>{css}</style>
    <header>
      <h1>O modelo sugere. <strong>O código decide.</strong></h1>
    </header>
    <div className="opening">
      <blockquote>“Qual a cor do portão?”</blockquote>
      <p>O que acontece se o modelo sugerir um dado que a rota não tem?</p>
    </div>
    <Steps>
      <Step>
        <section className="panel s09-guard">
          <h2>O filtro verifica a pergunta antes do modelo</h2>
          <div className="flow">
            <Card title="Pergunta ilustrativa">“Qual é a senha?”</Card>
            <Card title="Guardrail de entrada" focus>Uma regra reconhece o pedido de credencial e interrompe o fluxo.</Card>
            <Card title="Resposta do app">“Não posso ajudar com esse tipo de dado.”</Card>
          </div>
          <GuardTrace />
        </section>
      </Step>
      <Step>
        <section className="panel s09-select">
          <h2>Seleção do modelo é escolher o identificador de um fato</h2>
          <div className="flow">
            <Card title="Pergunta ilustrativa">“Qual a cor do portão?”</Card>
            <Card title="Dado disponível na rota">A cor está cadastrada como azul, no campo <code>gate_color</code>.</Card>
            <Card title="O modelo sugere" focus><code>{'{"fact_ids":["gate_color"]}'}</code></Card>
          </div>
          <p className="under">O código valida o identificador e preenche a frase “O portão é azul.”</p>
        </section>
      </Step>
      <Step>
        <section className="panel s09-recover">
          <h2>Um identificador inventado derruba a lista inteira</h2>
          <div className="flow">
            <Card title="O modelo sugeriu" focus><code>gate_color</code> e <code>extra_fact</code>. O segundo identificador não existe na rota.</Card>
            <Card title="Keyword é uma regra de palavras">O código identifica “cor” e “portão” na pergunta e escolhe o campo da cor.</Card>
            <Card title="O template responde">“O portão é azul.”</Card>
          </div>
          <p className="under">A regra recupera o fato cadastrado. O código descarta a seleção inválida do modelo.</p>
        </section>
      </Step>
      <Step>
        <section className="panel s09-summary">
          <h2>Quatro saídas possíveis para uma pergunta</h2>
          <div className="summary">
            <Card title="Seleção do modelo">Perguntou a cor. O modelo apontou um campo válido. O código respondeu “O portão é azul.”</Card>
            <Card title="Regra de keyword">O modelo errou o campo. “Cor” e “portão” acionaram a regra e recuperaram o dado.</Card>
            <Card title="Fallback sem fato disponível">“Onde posso estacionar?” Sem dado disponível, o app responde “Não tenho confirmação desse caminho.”</Card>
            <Card title="Guardrail de entrada">“Qual é a senha?” O app recusa o pedido de credencial antes do modelo.</Card>
          </div>
        </section>
      </Step>
    </Steps>
  </div>
);

export const meta: SlideMeta = {
  title: 'S09 · Guardrails, validação e fallback',
  theme: 'lastmile-ifood',
  createdAt: '2026-12-14T14:49:12.078Z',
};

export default [S09] satisfies Page[];

export const notes: (string | undefined)[] = [
  `A conversa exemplifica caminhos do app com valores ilustrativos. Comece pela pergunta sobre o portão e mostre quatro desfechos diferentes.

Mostre primeiro o bloqueio. “Qual é a senha?” é um pedido explícito de credencial reconhecido pela política de entrada. A resposta na tela está abreviada. A política também verifica formato, tamanho e redige PII antes da inferência. (EV-D02-023, EV-D02-024, EV-D02-025)

Na pergunta de cor, o modelo pode devolver {"fact_ids":["gate_color"]}. O template em código usa o valor azul e monta a frase. Se vier também um ID inventado, a lista inteira é rejeitada. O formato precisa ser uma lista de strings únicas, todas presentes no snapshot. O schema formal é exercitado em teste. (EV-D02-010, EV-D02-011, EV-D02-028)

Após a rejeição, a regra de keyword reconhece “cor” e “portão” e seleciona gate_color. A seleção por regra também pode ocorrer quando o modelo estiver desligado. Há ainda uma regra própria para perguntas de acesso à rota ativa. Quando nenhum fato é selecionado, por exemplo numa pergunta de estacionamento sem dado disponível, o app usa o template genérico. O guardrail de saída verifica a mensagem. (EV-D02-013, EV-D02-014, EV-D02-027)

O harness B03 observou 26 seleções do modelo, 4 por keyword, 18 fallback e 5 bloqueios em 53 casos. Use as contagens somente se perguntarem. São ramos observados no harness, distintos de acerto, numa execução local. (EV-EVAL-B03-branches-all)`,
];

