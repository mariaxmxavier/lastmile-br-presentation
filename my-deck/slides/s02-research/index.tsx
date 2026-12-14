// S02 · Problemas do entregador, pesquisa e evidência (Ch01 Contexto).
// Follows the S09 pilot conventions: dark dot canvas, step classes k1..k4, CSS/SVG only, offline.
// Research findings are pinned to lastmile-research@759072a in the speaker notes.
import { type DesignSystem, type Page, type SlideMeta, Step, Steps } from '@open-slide/core';
import type { CSSProperties, ReactNode } from 'react';

const RED = '#ea1d2c';
const BG = '#0b0c11';
const DIM = '#b0b3be';
const RESEARCH_URL = 'https://github.com/mariaxmxavier/lastmile-research/blob/759072a564799d4e7b32d1eea5854ab2c9c7f974/docs/presentation/research-summary.md';

export const design: DesignSystem = {
  palette: { bg: BG, text: '#ffffff', accent: RED },
  fonts: {
    display: '"Barlow Condensed", "Arial Narrow", sans-serif',
    body: '-apple-system, "Segoe UI", Roboto, system-ui, sans-serif',
  },
  typeScale: { hero: 120, body: 32 },
  radius: 16,
};

const on = (k: number) => `.s02:has([data-osd-step="revealed"] > .k${k})`;

const css = `
.s02 { background: ${BG}; background-image: radial-gradient(rgba(255,255,255,0.07) 1.5px, transparent 1.6px); background-size: 36px 36px; }
.s02 * { box-sizing: border-box; }
@keyframes s02-rise { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: none; } }
@keyframes s02-bar { from { transform: scaleX(0); } to { transform: scaleX(1); } }
.s02 .col { transition: border-color 450ms; }
.s02 .source-link { color: #fff; text-decoration: underline; text-underline-offset: 5px; }
.s02 .source-link:focus-visible { outline: 3px solid #fff; outline-offset: 6px; border-radius: 4px; }
${on(1)} .c1, ${on(2)} .c2, ${on(3)} .c3 { border-color: #9a9da9 !important; }
${on(2)} .c1, ${on(3)} .c2 { border-color: #555967 !important; }
.s02 [data-osd-step="revealed"] .rise { animation: s02-rise 550ms cubic-bezier(0.16,1,0.3,1) both; }
.s02 [data-osd-step="revealed"] .bar { transform-origin: left; animation: s02-bar 800ms cubic-bezier(0.16,1,0.3,1) 220ms both; }
@media (prefers-reduced-motion: reduce) { .s02 *, .s02 { animation: none !important; transition: none !important; } }
`;

type Kind = 'MEASURED' | 'RESEARCH';
const badgeStyle: Record<Kind, CSSProperties> = {
  MEASURED: { background: '#fff', color: BG, border: '3px solid #fff' },
  RESEARCH: { background: 'transparent', color: '#fff', border: '3px solid #fff' },
};
const Badge = ({ kind, id }: { kind: Kind; id: string }) => (
  <span style={{ display: 'inline-flex', gap: 12, alignItems: 'center', whiteSpace: 'nowrap' }}>
    <span style={{ display: 'inline-block', padding: '3px 12px', borderRadius: 999, fontSize: 19, fontWeight: 800, letterSpacing: '0.1em', ...badgeStyle[kind] }}>{kind}</span>
    <span style={{ fontFamily: 'ui-monospace, Consolas, monospace', fontSize: 18, color: DIM }}>{id}</span>
  </span>
);

const COL_W = 540;
const COLX = [80, 690, 1300];
const COL_TOP = 232;
const COL_H = 440;
const metric: CSSProperties = {
  fontFamily: 'var(--osd-font-display)',
  fontWeight: 800,
  fontSize: 112,
  lineHeight: 1.12,
  marginTop: 8,
  fontVariantNumeric: 'tabular-nums',
};

const Col = ({ i, title, dashed, children, cls }: { i: number; title: string; dashed?: boolean; children: ReactNode; cls: string }) => (
  <div className={`col ${cls} rise`} style={{ position: 'absolute', left: COLX[i], top: COL_TOP, width: COL_W, height: COL_H, padding: 30, border: dashed ? `3px dashed ${DIM}` : '3px solid rgba(255,255,255,0.8)', borderRadius: 16, background: 'rgba(11,12,17,0.85)' }}>
    <div style={{ fontSize: 22, letterSpacing: '0.14em', lineHeight: 1.25, color: DIM, textTransform: 'uppercase', marginBottom: 17 }}>{title}</div>
    {children}
  </div>
);

const Src = ({ children }: { children: ReactNode }) => <div className="card-source" style={{ fontSize: 24, color: DIM, lineHeight: 1.35, marginTop: 14 }}>{children}</div>;

const Case = ({ stage, children, delay }: { stage: string; children: ReactNode; delay: number }) => (
  <div className="rise" style={{ flex: 1, minWidth: 0, padding: '20px 24px', border: '2px solid #555967', borderTop: `4px solid ${RED}`, borderRadius: 12, background: BG, animationDelay: `${delay}ms` }}>
    <div style={{ color: DIM, fontSize: 22, fontWeight: 700 }}>{stage}</div>
    <div style={{ fontSize: 29, lineHeight: 1.2, marginTop: 8 }}>{children}</div>
  </div>
);

const S02: Page = () => (
  <div className="s02" style={{ width: '100%', height: '100%', position: 'relative', color: '#fff', fontFamily: 'var(--osd-font-body)', overflow: 'hidden' }}>
    <style>{css}</style>

    <header style={{ position: 'absolute', left: 80, right: 80, top: 48 }}>
      <div style={{ fontSize: 22, lineHeight: 1.25, letterSpacing: '0.12em', color: DIM, textTransform: 'uppercase' }}>
        01 · Contexto · Problema e evidência
      </div>
      <h1 style={{ margin: '18px 0 0', fontFamily: 'var(--osd-font-display)', fontWeight: 800, fontSize: 72, lineHeight: 1.12 }}>
        A <span style={{ color: RED }}>última etapa</span> da entrega
      </h1>
    </header>

    <Steps>
      {/* 1 · MEASURED */}
      <Step>
        <div className="k1" style={{ position: 'absolute', inset: 0 }}>
          <Col i={0} title="Uso de múltiplos apps" cls="c1">
            <Badge kind="MEASURED" id="EV-D05-001" />
            <div className="metric" style={metric}>32,0%</div>
            <div className="bar-track" aria-hidden="true" style={{ height: 16, marginTop: 12, background: 'rgba(255,255,255,0.15)', borderRadius: 8 }}>
              <div className="bar" style={{ width: '32%', height: '100%', background: '#fff', borderRadius: 11 }} />
            </div>
            <div style={{ fontSize: 30, lineHeight: 1.22, marginTop: 17 }}>declararam usar <b>dois ou mais apps</b> no trabalho principal</div>
            <Src>Brasil · SIDRA 10070 · 3º tri de 2025</Src>
          </Col>
        </div>
      </Step>

      {/* 2 · RESEARCH context */}
      <Step>
        <div className="k2" style={{ position: 'absolute', inset: 0 }}>
          <Col i={1} title="Universo mais amplo" cls="c2">
            <Badge kind="RESEARCH" id="EV-D05-013" />
            <div className="metric" style={metric}>
              376<span style={{ fontSize: 60 }}> mil</span>
            </div>
            <div style={{ fontSize: 30, lineHeight: 1.22, marginTop: 20 }}>entregadores de plataforma, incluindo o <b>trabalho secundário</b></div>
            <Src>Brasil · PNAD 2025</Src>
          </Col>
        </div>
      </Step>

      {/* 3 · Unknown */}
      <Step>
        <div className="k3" style={{ position: 'absolute', inset: 0 }}>
          <Col i={2} title="Lacuna de dados" dashed cls="c3">
            <Badge kind="RESEARCH" id="EV-S02-RESEARCH-GAP" />
            <div style={{ fontSize: 43, fontWeight: 750, lineHeight: 1.13, marginTop: 30 }}>Qual a frequência por tentativa?</div>
            <Src>A pesquisa não encontrou base aberta brasileira que ligasse chegada, acesso, contato e desfecho da mesma tentativa.</Src>
          </Col>
        </div>
      </Step>

      {/* 4 · Mechanisms described in public reports */}
      <Step>
        <div className="k4" style={{ position: 'absolute', left: 80, right: 80, top: 713 }}>
          <div className="rise" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 20, marginBottom: 20, fontSize: 29 }}>
            <strong>Onde a entrega trava segundo relatos individuais</strong>
            <Badge kind="RESEARCH" id="EV-S02-RESEARCH-CASES" />
          </div>
          <div style={{ display: 'flex', gap: 22 }}>
            <Case stage="Portaria" delay={100}>O ponto de entrega diverge do local aceito pelo app.</Case>
            <Case stage="Comunicação" delay={230}>O app recusa o código pela distância do ponto marcado.</Case>
            <Case stage="Suporte" delay={360}>Uma resposta pública encaminha o caso, sem resolução registrada.</Case>
          </div>
        </div>
      </Step>
    </Steps>
    <footer style={{ position: 'absolute', left: 80, bottom: 39, display: 'flex', alignItems: 'baseline', gap: 18, fontSize: 23, lineHeight: 1.25 }}>
      <a className="source-link" href={RESEARCH_URL} target="_blank" rel="noopener noreferrer">
        Síntese da pesquisa ↗
      </a>
      <span style={{ color: DIM }}>GitHub · link online · apêndice com fontes no deck</span>
    </footer>
  </div>
);

export const meta: SlideMeta = {
  title: 'S02 · Problemas, pesquisa e evidência',
  theme: 'lastmile-ifood',
  createdAt: '2026-12-14T15:10:00.000Z',
};

export default [S02] satisfies Page[];

export const notes: (string | undefined)[] = [
  `[0 · 1 min 45 s] O que sabemos da última etapa da entrega, e o que ainda precisaríamos observar em campo? Usei briefs produzidos com assistência do Last30Days e a síntese de lastmile-research@759072a (EV-D14-025; docs/presentation/research-summary.md). O rodapé abre a síntese no GitHub e o apêndice preserva o contexto offline.

[1 · uso de apps] No recorte nacional de entregadores por app no trabalho principal, 32,0% declararam uso de ao menos dois apps. A soma vem de 18,2% com dois e 13,8% com três ou mais na tabela SIDRA 10070. É uma estimativa ponderada experimental do terceiro trimestre de 2025, sem marcas ou simultaneidade (EV-D05-001).

[2 · população] A PNAD 2025 estimou 376 mil pessoas ocupadas na semana de referência que trabalharam por plataforma de entrega no trabalho principal ou secundário. Esse universo é mais amplo que o do percentual anterior. As fontes estão no brief de perdas e na série arquivada sidra-regioes.csv (EV-D05-013).

[3 · medição] A busca por registros de 14/12/2025 a 13/12/2026 não encontrou uma base aberta brasileira que ligue oferta, chegada, acesso, espera, comunicação, desfecho e repasse da mesma tentativa. Para estimar frequência ou comparar esperas, precisaríamos registrar tentativas completas, inclusive as que deram certo, e usar carimbos comparáveis (EV-S02-RESEARCH-GAP).

[4 · relatos] Casos individuais mostram onde o fluxo pode falhar. Na portaria, o ponto de repasse pode divergir do ponto aceito pelo app. Na comunicação, a distância pode impedir que o código conclua a etapa digital. No suporte, uma resposta pública pode encaminhar o caso sem resolução observada. Os relatos ajudam a escolher cenários de teste e a formular hipóteses, com frequência populacional em aberto (EV-S02-RESEARCH-CASES, briefs Q04–Q06). Estado PDF: passo 4. Apêndice: A01, A02, A05.`,
];
