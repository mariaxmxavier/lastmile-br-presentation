// S04 · Arquitetura e fronteiras de domínio (visual v1, follows S09 pilot conventions).
// The diagram data is checked against lastmile-br@264e77f:openspec/courier-runtime.adl.yaml and its OpenAPI contracts.
import { type DesignSystem, type Page, type SlideMeta, Step, Steps } from '@open-slide/core';
import type { ReactNode } from 'react';

const RED = '#ea1d2c';
const BG = '#0b0c11';
const DIM = '#8a8d98';
const MONO = 'ui-monospace, Consolas, monospace';

export const design: DesignSystem = {
  palette: { bg: BG, text: '#ffffff', accent: RED },
  fonts: {
    display: '"Barlow Condensed", "Arial Narrow", sans-serif',
    body: '-apple-system, "Segoe UI", Roboto, system-ui, sans-serif',
  },
  typeScale: { hero: 120, body: 32 },
  radius: 16,
};

// Keep this projection JSON-compatible so a fitness check can compare it with the ADL.
const diagramArchitecture = {
  "deployables": ["courier_api"],
  "compositionRoot": "services/mock_api/src/mock_api/app.py",
  "shared": "shared",
  "components": [
    { "id": "users", "outbound": ["shared"], "operations": 1, "stores": [{ "kind": "sqlite", "filename": "users.db" }] },
    { "id": "delivery", "outbound": ["shared"], "operations": 7, "stores": [{ "kind": "sqlite", "filename": "delivery.db" }, { "kind": "tinydb", "filename": "delivery_docs.json" }] },
    { "id": "gamification", "outbound": ["shared"], "operations": 5, "stores": [{ "kind": "sqlite", "filename": "gamification.db" }] },
    { "id": "assistant", "outbound": ["shared"], "operations": 3, "stores": [{ "kind": "tinydb", "filename": "assistant_docs.json" }] }
  ],
  "exampleBlockedImport": { "from": "delivery", "to": "gamification" }
};

// Geometry (1920×1080).
const BOX = { x: 100, y: 220, w: 1720, h: 620 };
const CW = 340;
const CY = 330;
const CH = 170;
const COMP = diagramArchitecture.components.map((component, index) => ({ ...component, x: 130 + index * 440 }));
const TOTAL_OPERATIONS = COMP.reduce((sum, component) => sum + component.operations, 0);
const STORE_KIND: Record<string, string> = { sqlite: 'SQLite', tinydb: 'TinyDB' };
const SH = { y: 730, h: 66 };
const BLOCKED_IMPORT = diagramArchitecture.exampleBlockedImport;
const componentCenter = (id: string) => COMP.find((component) => component.id === id)!.x + CW / 2;
const ARC = `M${componentCenter(BLOCKED_IMPORT.from)} ${CY} Q960 240 ${componentCenter(BLOCKED_IMPORT.to)} ${CY}`;
const BEATS = 5;

const on = (k: number) => `.s04:has([data-osd-step="revealed"] > .k${k})`;
const capRules = Array.from({ length: BEATS }, (_, i) => `${on(i + 1)} .cap${i} { visibility: hidden; }`).join('\n');

const css = `
.s04 { background: ${BG}; background-image: radial-gradient(rgba(255,255,255,0.07) 1.5px, transparent 1.6px); background-size: 36px 36px; }
.s04 * { box-sizing: border-box; }
.hl { position: absolute; left: 0; right: 0; top: 380px; text-align: center; transition: transform 800ms cubic-bezier(0.65,0,0.35,1); transform-origin: 50% 0; }
${on(1)} .hl { transform: translateY(-310px) scale(0.46); }
.cap { transition: opacity 300ms, transform 300ms; }
${capRules}
.compdim, .storedim { transition: opacity 500ms; }
${on(4)} .compdim { opacity: 0.3; }
${on(4)} .storedim { opacity: 0.3; }
${on(5)} .compdim, ${on(5)} .storedim { opacity: 1; }
${on(5)} .import-example { visibility: hidden; }

@keyframes draw { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }
@keyframes rise { from { opacity: 0; transform: translateY(40px); } to { opacity: 1; transform: none; } }
@keyframes pop { 0% { opacity: 0; transform: scale(0.4); } 70% { transform: scale(1.08); } 100% { opacity: 1; transform: scale(1); } }
@keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
@keyframes tryEdge { 0% { offset-distance: 0%; opacity: 0; } 10% { opacity: 1; } 100% { offset-distance: 47%; opacity: 1; } }
@keyframes blocked { 0% { transform: scale(0.3); opacity: 0; } 60% { transform: scale(1.25); opacity: 1; } 100% { transform: scale(1); opacity: 1; } }

[data-osd-step="revealed"] .draw { stroke-dasharray: 1; animation: draw 900ms cubic-bezier(0.16,1,0.3,1) both; }
[data-osd-step="revealed"] .rise { animation: rise 600ms cubic-bezier(0.16,1,0.3,1) both; }
[data-osd-step="revealed"] .pop { animation: pop 520ms cubic-bezier(0.16,1,0.3,1) both; transform-box: fill-box; transform-origin: center; }
[data-osd-step="revealed"] .fade { animation: fadeIn 600ms ease both; }
[data-osd-step="revealed"] .try { offset-path: path('${ARC}'); animation: tryEdge 1.6s cubic-bezier(0.45,0,0.2,1) 500ms both; }
[data-osd-step="revealed"] .blocked { animation: blocked 520ms cubic-bezier(0.16,1,0.3,1) 2100ms both; transform-box: fill-box; transform-origin: center; }
@media (prefers-reduced-motion: reduce) { .s04 *, .s04 { animation: none !important; transition: none !important; } }
`;

const Svg = ({ children }: { children: ReactNode }) => (
  <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0, overflow: 'visible' }} aria-hidden="true">
    {children}
  </svg>
);

const Caption = ({ i, children }: { i: number; children: ReactNode }) => (
  <div className={`cap cap${i} rise`} style={{ position: 'absolute', left: 0, right: 0, top: 920, textAlign: 'center', fontSize: 40, lineHeight: 1.3, color: '#fff' }}>
    {children}
  </div>
);

const R_ = ({ children }: { children: ReactNode }) => <span style={{ color: RED, fontWeight: 800 }}>{children}</span>;

const S04: Page = () => (
  <div className="s04" style={{ width: '100%', height: '100%', position: 'relative', color: '#fff', fontFamily: 'var(--osd-font-body)', overflow: 'hidden' }}>
    <style>{css}</style>

    <div style={{ position: 'absolute', left: 80, top: 48, fontSize: 22, letterSpacing: '0.12em', color: DIM, textTransform: 'uppercase' }}>
      02 · Abordagem · Arquitetura
    </div>

    {/* Thesis: hero of beat 0, then docks at the top */}
    <div className="hl" style={{ fontFamily: 'var(--osd-font-display)', fontWeight: 800, fontSize: 132, lineHeight: 1.05, textTransform: 'uppercase' }}>
      <div>Um deploy.</div>
      <div style={{ color: RED, fontSize: 108, textShadow: `0 0 40px rgba(234,29,44,0.55), 6px 6px 0 #5a0b12` }}>Fronteiras verificáveis.</div>
    </div>

    <Steps>
      {/* 1 · One deployable */}
      <Step>
        <div className="k1" style={{ position: 'absolute', inset: 0 }}>
          <Svg>
            <rect className="draw" pathLength={1} x={BOX.x} y={BOX.y} width={BOX.w} height={BOX.h} rx={28} fill="rgba(255,255,255,0.03)" stroke="#fff" strokeWidth={4} />
            <g className="fade">
              <text x={BOX.x + 30} y={BOX.y + 52} fill="#fff" fontSize={32} fontWeight={800} fontFamily={MONO}>{diagramArchitecture.deployables[0]}</text>
              <text x={BOX.x + 30} y={BOX.y + 86} fill={DIM} fontSize={24} fontFamily={MONO}>composition root · {diagramArchitecture.compositionRoot.split('/').at(-2)}</text>
            </g>
          </Svg>
          <Caption i={1}>
            O backend roda em <b>um único processo</b>, como modular monolith.
          </Caption>
        </div>
      </Step>

      {/* 2 · Four components + shared */}
      <Step>
        <div className="k2" style={{ position: 'absolute', inset: 0 }}>
          <Svg>
            {COMP.map((c, i) => (
              <g key={c.id} className="compdim">
                <g className="pop" style={{ animationDelay: `${i * 150}ms` }}>
                  <rect x={c.x} y={CY} width={CW} height={CH} rx={20} fill={BG} stroke="#fff" strokeWidth={3} />
                  <text x={c.x + CW / 2} y={CY + 84} textAnchor="middle" fill="#fff" fontSize={36} fontWeight={800} fontFamily={MONO}>{c.id}</text>
                </g>
                {c.outbound.includes(diagramArchitecture.shared) && (
                  <>
                    <path className="draw" pathLength={1} d={`M${c.x + 40} ${CY + CH} V${SH.y - 6}`} stroke="rgba(255,255,255,0.55)" strokeWidth={3} fill="none" style={{ animationDelay: `${700 + i * 120}ms` }} />
                    <path className="fade" d={`M${c.x + 30} ${SH.y - 18} l10 14 l10 -14`} stroke="rgba(255,255,255,0.7)" strokeWidth={3} fill="none" style={{ animationDelay: `${1300 + i * 80}ms` }} />
                  </>
                )}
              </g>
            ))}
            <g className="pop" style={{ animationDelay: '500ms' }}>
              <rect x={COMP[0].x} y={SH.y} width={COMP[3].x + CW - COMP[0].x} height={SH.h} rx={16} fill="rgba(255,255,255,0.08)" stroke={DIM} strokeWidth={3} />
              <text x={960} y={SH.y + 44} textAnchor="middle" fill="#fff" fontSize={30} fontWeight={700} fontFamily={MONO}>{diagramArchitecture.shared} · helpers</text>
            </g>
          </Svg>
          <Caption i={2}>
            Os <b>{COMP.length} módulos de domínio</b> podem importar apenas o <b>{diagramArchitecture.shared}</b> entre os pacotes declarados.
          </Caption>
        </div>
      </Step>

      {/* 3 · Stores and ownership */}
      <Step>
        <div className="k3" style={{ position: 'absolute', inset: 0 }}>
          <Svg>
            {COMP.map((c, i) =>
              c.stores.map((s, j) => {
                const y = 548 + j * 56;
                const cx = c.x + 60 + (CW - 70) / 2;
                return (
                  <g key={`${c.id}${j}`} className="storedim">
                    <g className="pop" style={{ animationDelay: `${i * 160 + j * 200}ms` }}>
                      <path d={`M${cx} ${j === 0 ? CY + CH : y - 10} V${y}`} stroke="rgba(255,255,255,0.35)" strokeWidth={2} fill="none" />
                      <rect x={c.x + 60} y={y} width={CW - 70} height={46} rx={23} fill={BG} stroke="#fff" strokeWidth={2.5} />
                      <text x={cx} textAnchor="middle" fill="#fff" fontFamily={MONO}>
                        <tspan x={cx} y={y + 18} fontSize={16} fill={DIM}>{STORE_KIND[s.kind]}</tspan>
                        <tspan x={cx} y={y + 36} fontSize={19}>{s.filename}</tspan>
                      </text>
                    </g>
                  </g>
                );
              }),
            )}
          </Svg>
          <Caption i={3}>
            Cada store tem <b>um dono</b>, declarado no ADL.
          </Caption>
        </div>
      </Step>

      {/* 4 · Forbidden edge, blocked by fitness function */}
      <Step>
        <div className="k4" style={{ position: 'absolute', inset: 0 }}>
          <Svg>
            <g className="import-example">
              <path className="fade" d={ARC} stroke={RED} strokeWidth={5} strokeDasharray="14 12" fill="none" style={{ animationDelay: '200ms' }} />
              <g className="blocked">
                <circle cx={960} cy={285} r={26} fill={BG} stroke={RED} strokeWidth={5} />
                <path d="M948 273 l24 24 M972 273 l-24 24" stroke={RED} strokeWidth={6} strokeLinecap="round" />
              </g>
              <text className="fade" x={918} y={268} textAnchor="end" fill={RED} fontSize={26} fontWeight={800} fontFamily={MONO} style={{ animationDelay: '2300ms' }}>
                FF-01 · aresta ilustrativa
              </text>
            </g>
            <text x={BOX.x} y={BOX.y + BOX.h + 42} fill={DIM} fontSize={22} fontFamily={MONO}>
              VERIFIED · APP · 4/4 testes estáticos em 264e77f · EV-G05-S04-FITNESS
            </text>
          </Svg>
          <div
            className="try import-example"
            style={{ position: 'absolute', left: 0, top: 0, width: 20, height: 20, marginLeft: -10, marginTop: -10, borderRadius: 999, background: RED, boxShadow: '0 0 18px 6px rgba(234,29,44,0.6)' }}
          />
          <Caption i={4}>
            <R_>{BLOCKED_IMPORT.from} → {BLOCKED_IMPORT.to}</R_> seria uma violação. O teste detecta imports estáticos fora da lista.
          </Caption>
        </div>
      </Step>

      {/* 5 · Contracts badge */}
      <Step>
        <div className="k5" style={{ position: 'absolute', inset: 0 }}>
          <Svg>
            {COMP.map((c, i) => (
              <g key={c.id} className="pop" style={{ animationDelay: `${i * 140}ms` }}>
                <text x={c.x + CW / 2} y={CY + 136} textAnchor="middle" fill={DIM} fontSize={28} fontFamily={MONO}>
                  {c.operations} {c.operations === 1 ? 'op' : 'ops'}
                </text>
              </g>
            ))}
            <g className="pop" style={{ animationDelay: '700ms' }}>
              <rect x={BOX.x + BOX.w - 380} y={BOX.y + 22} width={350} height={64} rx={32} fill={BG} stroke="#fff" strokeWidth={3} />
              <text x={BOX.x + BOX.w - 205} y={BOX.y + 65} textAnchor="middle" fill="#fff" fontSize={30} fontWeight={800} fontFamily={MONO}>{TOTAL_OPERATIONS} ops · {COMP.length} OpenAPI</text>
            </g>
          </Svg>
          <Caption i={5}>
            <b>{TOTAL_OPERATIONS} operações em {COMP.length} contratos OpenAPI.</b> O frontend fica fora do escopo deste ADL.
          </Caption>
        </div>
      </Step>
    </Steps>
  </div>
);

export const meta: SlideMeta = {
  title: 'S04 · Arquitetura e fronteiras de domínio',
  theme: 'lastmile-ifood',
  createdAt: '2026-12-14T15:10:00.000Z',
};

export default [S04] satisfies Page[];

export const notes: (string | undefined)[] = [
  `[0 · tese] Escolhi mostrar o backend como um deployable com fronteiras explícitas. A pergunta é como verificar essas fronteiras sem duplicar o runtime. Capítulo 02, 1 min 15 s.

[1 · um deployable] O ADL declara modular_monolith com um deployable (courier_api); mock_api é o composition root. Os quatro serviços são componentes lógicos dentro dele, não processos separados. (ADL as-built, lastmile-br@264e77f · EV-D01-001, EV-D12-101)

[2 · componentes] users, delivery, gamification e assistant, mais uma biblioteca shared com helpers. Entre os pacotes declarados, cada módulo de domínio pode importar shared. O composition root monta todos e liga seus ports em processo. (EV-D12-102, EV-D01-006)

[3 · stores] Cinco stores, cada um com um dono: users SQLite, delivery SQLite e TinyDB, gamification SQLite, assistant TinyDB. Esta topologia descreve as fronteiras do backend. O frontend fica fora do escopo do ADL do app. (EV-D12-104, EV-D12-113)

[4 · fitness function] FF-01 compara imports estáticos do AST com a lista de dependências do ADL. A animação ilustra uma aresta rejeitada por essa regra. Em clone limpo de 264e77f, os quatro testes passaram: raízes declaradas, dependências e controle negativo, ownership e controle negativo, e paridade contrato/router. O AST alcança Import e ImportFrom e o teste de ownership encontra nomes de arquivo literais. Imports dinâmicos e caminhos calculados ficam fora dessa verificação. (EV-G05-S04-FITNESS, EV-D12-106, EV-D12-107, EV-D12-108)

[5 · contratos] 16 operações em 4 contratos OpenAPI 3.1.0: users 1, delivery 7, gamification 5, assistant 3. A checagem de paridade cobre a estrutura declarada de rotas. O comportamento de ponta a ponta do frontend exige um teste próprio. (EV-D01-008, EV-D12-105, EV-G05-S04-FITNESS)

Referência de método: REF-02, ADL e dependências, pp. 43–56; fitness functions empíricas, pp. 100–101. Apêndice: A06/A07/A08. Estado PDF: diagrama completo e resultado dos testes após o passo 5.`,
];
