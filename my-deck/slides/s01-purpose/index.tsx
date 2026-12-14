// S01 · Propósito do LastMile (Ch01 Contexto). Follows the S09 pilot conventions.
// Visual language: Anything2Explainer concepts (progressive reveal, draw-on, focus-pull, dim others) re-implemented in CSS/SVG.
// Sources: docs/storyboard/scenes.yaml S01 and the research presentation handoff.
import type { DesignSystem, Page, SlideMeta } from '@open-slide/core';
import { useEffect, useRef, useState, type ReactNode } from 'react';

const RED = '#ea1d2c';
const BG = '#0b0c11';
const DIM = '#8a8d98';

export const design: DesignSystem = {
  palette: { bg: BG, text: '#ffffff', accent: RED },
  fonts: {
    display: '"Barlow Condensed", "Arial Narrow", sans-serif',
    body: '-apple-system, "Segoe UI", Roboto, system-ui, sans-serif',
  },
  typeScale: { hero: 120, body: 32 },
  radius: 16,
};

// Delivery line geometry (1920×1080)
const Y = 620;
const X = { rest: 260, route: 680, gate: 1100, client: 1560 };
const R = 78;
const LAST_STRETCH = { x: 1060, y: 418, width: 540, height: 94 };

const on = (k: number) => `.s01:has(.k${k})`;

const css = `
.s01 { background: ${BG}; background-image: radial-gradient(rgba(255,255,255,0.07) 1.5px, transparent 1.6px); background-size: 36px 36px; }
.s01 * { box-sizing: border-box; }
.s01 .hl { position: absolute; left: 120px; top: 150px; transition: transform 800ms cubic-bezier(0.65,0,0.35,1); transform-origin: 0 0; }
${on(1)} .hl { transform: scale(0.8); }
${on(1)} .early { opacity: 0.18; filter: blur(1.5px); }
.s01 .early { transition: opacity 500ms, filter 500ms; }
.s01 .lastlit { opacity: 0; transition: opacity 500ms; }
${on(1)} .lastlit { opacity: 1; }
${on(1)} .cap0 { visibility: hidden; }
${on(2)} .cap1 { visibility: hidden; }

@keyframes s01-draw { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }
@keyframes s01-rise { from { opacity: 0; transform: translateY(40px); } to { opacity: 1; transform: none; } }
@keyframes s01-pop { 0% { opacity: 0; transform: scale(0.4); } 70% { transform: scale(1.08); } 100% { opacity: 1; transform: scale(1); } }
@keyframes s01-travel { 0% { offset-distance: 0%; opacity: 0; } 8% { opacity: 1; } 92% { opacity: 1; } 100% { offset-distance: 100%; opacity: 0; } }
@keyframes s01-breathe { 0%,100% { opacity: 0.45; } 50% { opacity: 1; } }

.s01 .draw { stroke-dasharray: 1; animation: s01-draw 1100ms cubic-bezier(0.16,1,0.3,1) both; }
.s01 .pop { animation: s01-pop 520ms cubic-bezier(0.16,1,0.3,1) both; transform-box: fill-box; transform-origin: center; }
.s01 .rise { animation: s01-rise 600ms cubic-bezier(0.16,1,0.3,1) both; }
.s01 .pulse { offset-path: path('M${X.rest} ${Y} H${X.client}'); animation: s01-travel 4s linear 1200ms infinite; }
.s01 .breathe { animation: s01-breathe 2.4s ease-in-out infinite; }
.s01 .focus-button { border: 1px solid #777c8b; background: #22242c; color: #fff; border-radius: 10px; font: 600 20px system-ui; padding: 10px 16px; cursor: pointer; }
.s01 .focus-button:focus-visible { outline: 3px solid #fff; outline-offset: 4px; }
.s01[data-s01-opening="true"] *, .s01[data-s01-opening="true"] { animation: none !important; transition: none !important; }
.s01[data-s01-opening="true"] .pulse { display: none; }
@media (prefers-reduced-motion: reduce) { .s01 *, .s01 { animation: none !important; transition: none !important; } }
`;

const Svg = ({ children }: { children: ReactNode }) => (
  <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0, overflow: 'visible' }} aria-hidden="true">
    {children}
  </svg>
);

const Node = ({ x, label, hot, delay, children }: { x: number; label: string; hot?: boolean; delay: number; children: ReactNode }) => (
  <g className="pop" style={{ animationDelay: `${delay}ms` }}>
    <circle cx={x} cy={Y} r={R} fill={BG} stroke="#fff" strokeWidth={3} />
    {hot && (
      <g className="lastlit">
        <circle className="breathe" cx={x} cy={Y} r={R + 12} fill="none" stroke={RED} strokeWidth={6} />
      </g>
    )}
    {children}
    <text x={x} y={Y + R + 60} textAnchor="middle" fill="#fff" fontSize={32} fontWeight={700}>
      {label}
    </text>
  </g>
);

const Caption = ({ i, children }: { i: number; children: ReactNode }) => (
  <div className={`cap${i} rise`} style={{ position: 'absolute', left: 120, right: 120, top: 900, textAlign: 'center', fontSize: 40, lineHeight: 1.3 }}>
    {children}
  </div>
);

const Badge = ({ tag, evidence, children, tone }: { tag: string; evidence: string; children: ReactNode; tone: 'app' | 'research' }) => {
  const c = tone === 'app' ? '#fff' : DIM;
  return (
    <div className="rise" style={{ display: 'grid', gap: 5, border: `2px solid ${c}`, borderRadius: 16, padding: '12px 22px', fontSize: 25 }}>
      <span style={{ fontFamily: 'ui-monospace, Consolas, monospace', fontWeight: 800, fontSize: 18, color: c, letterSpacing: '0.03em' }}>
        {tag} · {evidence}
      </span>
      <span>{children}</span>
    </div>
  );
};

const S01: Page = () => {
  const printOpening = typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('pdf') === '1';
  const [phase, setPhase] = useState(0);
  const canvas = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (printOpening) return;

    const handleRevealKey = (event: KeyboardEvent) => {
      const node = canvas.current;
      if (!node?.closest('[data-osd-current-page]') || !node.checkVisibility()) return;
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      if (document.querySelector('dialog[open]')) return;
      if (event.target instanceof HTMLElement && event.target.closest('input, textarea, select, [contenteditable]')) return;

      const next = event.key === 'ArrowRight' ? phase + 1 : event.key === 'ArrowLeft' ? phase - 1 : phase;
      if (next === phase || next < 0 || next > 2) return;

      event.preventDefault();
      event.stopPropagation();
      setPhase(next);
    };

    window.addEventListener('keydown', handleRevealKey, true);
    return () => window.removeEventListener('keydown', handleRevealKey, true);
  }, [phase, printOpening]);

  return (
  <div ref={canvas} className="s01" data-s01-opening={printOpening} data-s01-phase={phase} style={{ width: '100%', height: '100%', position: 'relative', color: '#fff', fontFamily: 'var(--osd-font-body)', overflow: 'hidden' }}>
    <style>{css}</style>

    <div style={{ position: 'absolute', left: 80, top: 48, fontSize: 22, letterSpacing: '0.12em', color: DIM, textTransform: 'uppercase' }}>
      01 · Contexto · Propósito
    </div>
    <div style={{ position: 'absolute', right: 80, top: 48, fontSize: 22, letterSpacing: '0.08em', color: DIM, textTransform: 'uppercase' }}>
      LastMile BR · Caso técnico independente
    </div>

    {/* Thesis */}
    <div className="hl" style={{ fontFamily: 'var(--osd-font-display)', fontWeight: 800, fontSize: 124, lineHeight: 1.05, textTransform: 'uppercase' }}>
      <div>Onde o entregador</div>
      <div style={{ color: RED, textShadow: `0 0 40px rgba(234,29,44,0.55), 6px 6px 0 #5a0b12` }}>perde tempo?</div>
    </div>

    {/* The delivery line — always visible (state 1, neutral) */}
    <Svg>
      <g className="early">
        <path className="draw" pathLength={1} d={`M${X.rest} ${Y} H${X.gate}`} stroke="rgba(255,255,255,0.4)" strokeWidth={3} fill="none" />
      </g>
      <path className="draw" pathLength={1} d={`M${X.gate} ${Y} H${X.client}`} stroke="rgba(255,255,255,0.4)" strokeWidth={3} fill="none" style={{ animationDelay: '500ms' }} />
      {/* Lit last stretch */}
      <path className="lastlit" d={`M${X.gate + R} ${Y} H${X.client - R}`} stroke={RED} strokeWidth={10} strokeLinecap="round" fill="none" />

      <g className="early">
        <Node x={X.rest} label="Restaurante" delay={0}>
          <path d={`M${X.rest - 30} ${Y - 6} h60 M${X.rest - 24} ${Y - 6} v34 h48 v-34 M${X.rest - 34} ${Y - 6} l8 -26 h52 l8 26`} fill="none" stroke="#fff" strokeWidth={4} strokeLinejoin="round" />
        </Node>
        <Node x={X.route} label="Rota" delay={200}>
          <path d={`M${X.route - 34} ${Y + 24} q20 -60 34 -24 t34 -30`} fill="none" stroke="#fff" strokeWidth={4} strokeLinecap="round" />
          <circle cx={X.route + 34} cy={Y - 30} r={7} fill="#fff" />
        </Node>
      </g>
      <Node x={X.gate} label="Portaria" hot delay={400}>
        <path d={`M${X.gate - 28} ${Y + 30} V${Y - 30} h56 V${Y + 30} M${X.gate - 28} ${Y + 30} h56 M${X.gate + 12} ${Y + 4} h4`} fill="none" stroke="#fff" strokeWidth={4} strokeLinecap="round" />
      </Node>
      <Node x={X.client} label="Cliente" hot delay={600}>
        <circle cx={X.client} cy={Y - 14} r={16} fill="none" stroke="#fff" strokeWidth={4} />
        <path d={`M${X.client - 30} ${Y + 32} q0 -34 30 -34 q30 0 30 34`} fill="none" stroke="#fff" strokeWidth={4} strokeLinecap="round" />
      </Node>
    </Svg>
    <div className="early" style={{ position: 'absolute', inset: 0 }}>
      <div className="pulse" style={{ position: 'absolute', left: 0, top: 0, width: 18, height: 18, marginLeft: -9, marginTop: -9, borderRadius: 999, background: '#fff', boxShadow: '0 0 18px 6px rgba(255,255,255,0.6)' }} />
    </div>

    <Caption i={0}>
      A jornada vai da coleta ao repasse. <b>O que atrasa a entrega na chegada?</b>
    </Caption>

    {/* 1 · Focus-pull on the last stretch */}
    {!printOpening && phase >= 1 && (
        <div className="k1" style={{ position: 'absolute', inset: 0 }}>
          <Svg>
            <g className="pop" style={{ animationDelay: '300ms' }} data-s01-region="callout">
              <rect {...LAST_STRETCH} rx={30} fill={BG} stroke={RED} strokeWidth={4} />
              <text x={(X.gate + X.client) / 2} y={LAST_STRETCH.y + 39} textAnchor="middle" fill="#fff" fontSize={31} fontWeight={800}>
                tempo improdutivo no último trecho
              </text>
              <text x={(X.gate + X.client) / 2} y={LAST_STRETCH.y + 72} textAnchor="middle" fill={DIM} fontSize={24} fontWeight={600}>
                turno no produto, entrega na simulação
              </text>
              <path d={`M${(X.gate + X.client) / 2} ${LAST_STRETCH.y + LAST_STRETCH.height} V${Y - R - 8}`} stroke={RED} strokeWidth={4} fill="none" />
            </g>
          </Svg>
          <Caption i={1}>
            <b style={{ color: RED }}>Acesso ao destino e cliente não localizado</b> são os dois fluxos de piloto propostos na pesquisa.
          </Caption>
        </div>
    )}

    {/* 2 · Purpose + badges */}
    {!printOpening && phase >= 2 && (
        <div className="k2" data-s01-region="purpose" style={{ position: 'absolute', left: 120, right: 120, top: 808 }}>
          <div className="rise" style={{ textAlign: 'center', fontSize: 39, lineHeight: 1.2, marginBottom: 24 }}>
            Orientar o próximo passo pode <b style={{ color: RED }}>reduzir o tempo improdutivo</b> na chegada.
          </div>
          <div style={{ display: 'flex', gap: 16, columnGap: 24, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Badge tag="PROPOSED · RESEARCH" evidence="EV-D07-006" tone="research">Hipótese a testar em piloto</Badge>
            <Badge tag="IMPLEMENTED · APP" evidence="EV-D01-002" tone="app">API do assistente</Badge>
            <Badge tag="RESEARCH" evidence="EV-D05-013" tone="research">376 mil entregadores de plataforma · PNAD 2025</Badge>
          </div>
        </div>
    )}

    {!printOpening && phase < 2 && (
      <button type="button" className="focus-button" onClick={() => setPhase(phase + 1)} style={{ position: 'absolute', left: 120, bottom: 30 }}>
        {phase === 0 ? 'Ver o último trecho' : 'Ver o propósito'}
      </button>
    )}
  </div>
  );
};

export const meta: SlideMeta = {
  title: 'S01 · Propósito do LastMile',
  theme: 'lastmile-ifood',
  createdAt: '2026-12-14T15:00:00.000Z',
};

export default [S01] satisfies Page[];

export const notes: (string | undefined)[] = [
  `[0 · a linha da entrega] O LastMile é um caso técnico independente. Comecei pela pergunta: onde o entregador perde tempo que não vira dinheiro? Vamos olhar da coleta ao repasse, com foco na chegada.

[1 · último trecho] Escolhi a chegada como recorte. A pesquisa propõe testar acesso ao destino e cliente não localizado (lastmile-research@759072a, docs/presentation/research-summary.md e brief Q08). Eu usaria minutos improdutivos por turno no piloto, conforme a métrica proposta. A simulação Q11.2 trata a entrega como unidade. A pesquisa ainda não encontrou duração validada para portaria. (EV-D07-006, EV-D07-027)

[2 · propósito] Minha hipótese é que orientar o próximo passo reduz esse tempo improdutivo. Ainda falta medir o efeito em operação. O app existente tem rotas de assistente (APP, IMPLEMENTED, EV-D01-002, lastmile-br@264e77f, leitura estática). Os 376 mil entregadores de plataforma vêm da PNAD 2025, citada pelo brief, com trabalho principal e secundário (EV-D05-013). A próxima cena explica o recorte sobre alternância de apps.`,
];
