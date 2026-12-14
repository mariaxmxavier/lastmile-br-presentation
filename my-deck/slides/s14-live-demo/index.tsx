// S14 · Demo ao vivo da aplicação (keyword-only). Contract: docs/storyboard/scenes.yaml S14, ADR 0003/0006.
// Motion: cut only — nothing animates over the app. The iframe is the ONLY one in the deck and is mounted
// only after the presenter picks AO VIVO (never on thumbnails / overview). No simulated app: if the frame
// is not usable, the ladder is iframe -> new tab -> static capture labelled "captura, não ao vivo".
import { type DesignSystem, type Page, type SlideMeta, Step, Steps } from '@open-slide/core';
import { useState, type ReactNode } from 'react';

const RED = '#ea1d2c';
const BG = '#0b0c11';
const DIM = '#8a8d98';
const APP_URL = 'http://localhost:3000'; // Next frontend; mock_api on :8000 (README / EV-D01-001)

export const design: DesignSystem = {
  palette: { bg: BG, text: '#ffffff', accent: RED },
  fonts: {
    display: '"Barlow Condensed", "Arial Narrow", sans-serif',
    body: '-apple-system, "Segoe UI", Roboto, system-ui, sans-serif',
  },
  typeScale: { hero: 120, body: 32 },
  radius: 16,
};

const CAPTURE_URL = new URL('./assets/capture.png', import.meta.url).href;


const css = `
.s14 { background: ${BG}; background-image: radial-gradient(rgba(255,255,255,0.07) 1.5px, transparent 1.6px); background-size: 36px 36px; }
.s14 * { box-sizing: border-box; }
.s14 button { font-family: inherit; cursor: pointer; }
.s14 .modebtn { transition: background 120ms, border-color 120ms; }
.s14 .modebtn:hover { border-color: #fff; }
.s14 .demo-flow > [data-osd-step]:last-child { grid-column: 1 / -1; }
@keyframes s14-rise { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: none; } }
.s14 [data-osd-step="revealed"] .demo-card { animation: s14-rise 350ms ease-out both; }
@media (prefers-reduced-motion: reduce) { .s14 *, .s14 { animation: none !important; transition: none !important; } }
`;

type Mode = 'idle' | 'live' | 'tab' | 'capture';

const Tag = ({ children, color = DIM }: { children: ReactNode; color?: string }) => (
  <span style={{ fontSize: 22, fontWeight: 800, letterSpacing: '0.1em', textTransform: 'uppercase', color, border: `2px solid ${color}`, borderRadius: 8, padding: '4px 12px' }}>{children}</span>
);

const DemoCard = ({ number, title, children }: { number: string; title: string; children: ReactNode }) => (
  <div className="demo-card" style={{ padding: '26px 28px', background: '#15171e', border: '2px solid #42454e', borderRadius: 16, minHeight: 255 }}>
    <span aria-hidden="true" style={{ color: '#ff606b', fontSize: 25, fontWeight: 850 }}>{number}</span>
    <h3 style={{ margin: '9px 0 12px', fontSize: 37, lineHeight: 1.15 }}>{title}</h3>
    <div style={{ fontSize: 27, lineHeight: 1.38, color: '#e5e6eb' }}>{children}</div>
  </div>
);

const S14: Page = () => {
  const pdf = new URLSearchParams(window.location.search).get('pdf') === '1';
  const [mode, setMode] = useState<Mode>('idle');
  const activeMode = pdf ? 'capture' : mode;

  const pick = (m: Mode) => {
    if (m === 'tab') window.open(APP_URL, '_blank', 'noopener');
    setMode(m);
  };

  const btn = (m: Mode, label: string) => (
    <button
      type="button"
      className="modebtn"
      onClick={() => pick(m)}
      aria-pressed={mode === m}
      style={{
        fontSize: 24,
        fontWeight: 800,
        letterSpacing: '0.08em',
        color: '#fff',
        background: mode === m ? RED : 'transparent',
        border: `3px solid ${mode === m ? RED : 'rgba(255,255,255,0.4)'}`,
        borderRadius: 999,
        padding: '10px 24px',
        whiteSpace: 'nowrap',
      }}
    >
      {label}
    </button>
  );

  return (
    <div className="s14" style={{ width: '100%', height: '100%', position: 'relative', color: '#fff', fontFamily: 'var(--osd-font-body)', overflow: 'hidden' }}>
      <style>{css}</style>

      <div style={{ position: 'absolute', left: 80, top: 36, fontSize: 22, letterSpacing: '0.12em', color: DIM, textTransform: 'uppercase' }}>
        Demo final
      </div>

      {/* Mode bar: AO VIVO keyword-only | NOVA ABA | CAPTURA */}
      <div style={{ position: 'absolute', left: 80, right: 80, top: 76, height: 72, display: 'flex', alignItems: 'center', gap: 20 }}>
        <div style={{ fontFamily: 'var(--osd-font-display)', fontWeight: 800, fontSize: 48, textTransform: 'uppercase', marginRight: 'auto' }}>
          Uma rota <span style={{ color: "#ff606b" }}>no app real</span>
        </div>
        {pdf ? (
          <Tag color="#fff">Aplicação real · dados de exemplo</Tag>
        ) : (
          <>
            {btn('live', 'AO VIVO')}
            {btn('tab', 'NOVA ABA')}
            {btn('capture', 'CAPTURA ESTÁTICA')}
          </>
        )}
      </div>

      {/* Stage: the app, full width. Nothing overlays it once live. */}
      <div style={{ position: 'absolute', left: 80, right: 80, top: 172, bottom: 56, border: '3px solid rgba(255,255,255,0.35)', borderRadius: 16, overflow: 'hidden', background: '#000' }}>
        {activeMode === 'live' && (
          <iframe title="LastMile BR ao vivo" src={APP_URL} style={{ display: 'block', width: '100%', height: '100%', border: 0, background: '#fff' }} />
        )}
        {activeMode === 'tab' && (
          <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 44, textAlign: 'center', padding: 120, lineHeight: 1.4 }}>
            Continue na nova aba. Se o app ainda estiver indisponível, use CAPTURA ESTÁTICA.
          </div>
        )}
        {activeMode === 'capture' && (
          <div style={{ position: 'relative', height: '100%' }}>
            <img src={CAPTURE_URL} alt="Captura estática do LastMile BR na tela de rotas com dados de exemplo" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
            <div style={{ position: 'absolute', right: 28, bottom: 26, background: BG, borderRadius: 8 }}>
              <Tag color="#fff">Captura estática · dados de exemplo</Tag>
            </div>
          </div>
        )}
        {activeMode === 'idle' && (
          <div style={{ height: '100%', padding: '58px 66px 48px', background: '#101116' }}>
            <h2 style={{ maxWidth: 1150, margin: 0, fontSize: 58, lineHeight: 1.1 }}>Qual é a cor do portão?</h2>
            <p style={{ margin: '20px 0 46px', fontSize: 29, color: '#e5e6eb' }}>
              Abra <b>AO VIVO</b> e acompanhe como a resposta sai dos dados de uma rota de exemplo.
            </p>
            <div className="demo-flow" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 24, marginBottom: 34 }}>
              <Steps>
                <Step>
                  <DemoCard number="01" title="Escolha o cenário">
                    No app, selecione <b>Ao vivo</b>. Em cenários, abra <b>Entrega com assistente de IA</b>.
                  </DemoCard>
                </Step>
                <Step>
                  <DemoCard number="02" title="Abra a orientação">
                    Use <b>Avançar</b> para aceitar a rota. Avance de novo para abrir a orientação da entrega.
                  </DemoCard>
                </Step>
                <Step>
                  <DemoCard number="03" title="Faça as perguntas">
                    Avance para perguntar a cor do portão. Avance mais uma vez para perguntar por onde fica a entrada.
                  </DemoCard>
                </Step>
                <Step>
                  <p className="demo-card" style={{ margin: 0, padding: '20px 26px', fontSize: 28, lineHeight: 1.35, borderLeft: '4px solid #ff606b', background: '#15171e' }}>
                    <b>O que você verá na demo.</b> Regras por palavra-chave escolhem o fato da rota e uma frase pronta apresenta a resposta. A comparação com Qwen está no benchmark.
                  </p>
                </Step>
              </Steps>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export const meta: SlideMeta = {
  title: 'S14 · Demo ao vivo da aplicação',
  theme: 'lastmile-ifood',
  createdAt: '2026-12-14T15:30:00.000Z',
};

export default [S14] satisfies Page[];

export const notes: (string | undefined)[] = [
  `[0 · antes] Pré-requisito: mock_api em :8000 com LASTMILE_ASSISTANT_QWEN=0 e frontend Next em :3000 (python main.py sobe API :8000 e app :3000; EV-D01-035; mock_api é a composition root, EV-D01-001). Não rodar services/assistant junto: choca na porta 8000. O iframe só carrega quando eu clico em AO VIVO, e só existe nesta cena.

[1 · cenário] Clique em AO VIVO no deck e em Ao vivo dentro do app. Em Cenários, escolha Entrega com assistente de IA. A validação em loopback confirmou o carregamento do app no Chromium (EV-S14-DEMO-RUNTIME).

[2 · roteiro] Use Avançar para executar cada ação: aceite a rota, abra a orientação, pergunte “Qual é a cor do portão?” e depois “Por onde fica a entrada?”. Mostre de onde veio o fato usado na resposta.

[3 · assistente] "Vou mostrar uma pergunta ao assistente. A demo roda em modo só keyword, de propósito: é determinístico e não depende de carregar o modelo na hora. O código tem o Qwen ligado por padrão (EV-D01-028), então desligo por variável de ambiente (ADR 0006). As regras de keyword podem dar a mesma resposta que o modelo (EV-D02-013), por isso o comportamento do Qwen vocês viram medido no harness (S11), não aqui. Esta demo não prova qualidade do modelo.

[4 · plano B, D-03] Se o iframe travar, NOVA ABA; se falhar, CAPTURA, sempre rotulada "captura, não ao vivo" (ADR 0003). Isso também é engenharia: demo com plano B. O PDF abre com a captura do app real em Rotas com dados de exemplo. A imagem documenta a interface e o estado de demonstração.

Evidências: EV-S14-DEMO-RUNTIME, EV-D01-028, EV-D01-001, EV-D02-013; portas: EV-D01-035.`,
];
