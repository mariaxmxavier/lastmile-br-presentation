// S12 · Avaliação de negócio S01 vs S05 e exemplo hipotético de limites D30.
// Visual language follows the S09 pilot (dark canvas, one hero per beat, progressive reveal), re-implemented in CSS/SVG.
// Protocol and capability definitions follow lastmile-research@759072a.
import { type DesignSystem, type Page, type SlideMeta, Step, Steps } from '@open-slide/core';
import type { ReactNode } from 'react';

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

const BEATS = 4;
const on = (k: number) => `.s12:has([data-osd-step="revealed"] > .k${k})`;
const capRules = Array.from({ length: BEATS }, (_, i) => `${on(i + 1)} .cap${i} { visibility: hidden; }`).join('\n');

const css = `
.s12 { background: ${BG}; background-image: radial-gradient(rgba(255,255,255,0.07) 1.5px, transparent 1.6px); background-size: 36px 36px; }
.s12 * { box-sizing: border-box; }
.s12 .hl { position: absolute; left: 0; right: 0; top: 380px; text-align: center; transition: transform 800ms cubic-bezier(0.65,0,0.35,1); transform-origin: 50% 0; }
${on(1)} .hl { transform: translateY(-320px) scale(0.42); }
.s12 .cap { transition: opacity 300ms; }
${capRules}
${on(3)} .scen { opacity: 0.55; transition: opacity 500ms; }
${on(4)} .k1, ${on(4)} .k2, ${on(4)} .k3 { opacity: 0; transition: opacity 400ms; }

@keyframes s12-rise { from { opacity: 0; transform: translateY(40px); } to { opacity: 1; transform: none; } }
@keyframes s12-from-left { from { opacity: 0; transform: translateX(-120px); } to { opacity: 1; transform: none; } }
@keyframes s12-from-right { from { opacity: 0; transform: translateX(120px); } to { opacity: 1; transform: none; } }
@keyframes s12-pop { 0% { opacity: 0; transform: scale(0.4); } 70% { transform: scale(1.08); } 100% { opacity: 1; transform: scale(1); } }
@keyframes s12-pulse { 0%,100% { transform: scale(1); opacity: 0.8; } 50% { transform: scale(1.14); opacity: 1; } }
@keyframes s12-draw { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }
.s12 [data-osd-step="revealed"] .fromL { animation: s12-from-left 700ms cubic-bezier(0.16,1,0.3,1) both; }
.s12 [data-osd-step="revealed"] .fromR { animation: s12-from-right 700ms cubic-bezier(0.16,1,0.3,1) 150ms both; }
.s12 [data-osd-step="revealed"] .rise { animation: s12-rise 600ms cubic-bezier(0.16,1,0.3,1) both; }
.s12 [data-osd-step="revealed"] .pop { animation: s12-pop 520ms cubic-bezier(0.16,1,0.3,1) both; transform-box: fill-box; transform-origin: center; }
.s12 [data-osd-step="revealed"] .draw { stroke-dasharray: 1; animation: s12-draw 900ms cubic-bezier(0.16,1,0.3,1) both; }
.s12 [data-osd-step="revealed"] .qp { animation: s12-pulse 1.8s ease-in-out 700ms infinite; transform-box: fill-box; transform-origin: center; }
@media (prefers-reduced-motion: reduce) { .s12 *, .s12 { animation: none !important; transition: none !important; } }
`;

const MONO = 'ui-monospace, Consolas, monospace';

const badgeLabels = { SIMULATED: 'Na simulação', PROPOSED: 'No piloto proposto', RESEARCH: 'Pesquisa' };

const Badge = ({ kind }: { kind: keyof typeof badgeLabels }) => (
  <span
    style={{
      display: 'inline-block', padding: '4px 16px', borderRadius: 999, fontSize: 22, fontWeight: 800, letterSpacing: '0.1em',
      fontFamily: MONO, color: kind === 'SIMULATED' ? '#fff' : kind === 'PROPOSED' ? RED : DIM,
      border: `2px ${kind === 'SIMULATED' ? 'solid' : 'dashed'} ${kind === 'PROPOSED' ? RED : kind === 'RESEARCH' ? DIM : '#fff'}`,
    }}
  >
    {badgeLabels[kind]}
  </span>
);

const Scenario = ({ x, id, title, children, hero }: { x: number; id: string; title: string; children: ReactNode; hero?: boolean }) => (
  <div
    className={`scen ${hero ? 'fromR' : 'fromL'}`}
    style={{ position: 'absolute', left: x, top: 205, width: 640, minHeight: 366, border: `3px solid ${hero ? RED : '#fff'}`, borderRadius: 16, background: BG, padding: '26px 34px' }}
  >
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 84, fontWeight: 800, lineHeight: 1, color: hero ? RED : '#fff' }}>{id}</div>
      <Badge kind="PROPOSED" />
    </div>
    <div style={{ fontSize: 38, fontWeight: 700, marginTop: 14 }}>{title}</div>
    <div style={{ marginTop: 14, fontSize: 27, lineHeight: 1.4, color: '#c1c4cf' }}>
      {children}
    </div>
  </div>
);

const Caption = ({ i, children }: { i: number; children: ReactNode }) => (
  <div className={`cap cap${i} rise`} style={{ position: 'absolute', left: 120, right: 120, top: 950, textAlign: 'center', fontSize: 38, lineHeight: 1.3, color: '#fff' }}>
    {children}
  </div>
);

const R_ = ({ children }: { children: ReactNode }) => <span style={{ color: RED, fontWeight: 800 }}>{children}</span>;

const S05_FEATURES = [
  'Adicional por entrega elegível',
  'Progressão Silver, Gold e Platinum',
  'Comparação de ganhos entre plataformas',
  'Relatos colaborativos',
  'Extração por IA com confirmação humana',
];

const COHORT_RULES = [
  ['Quem entra no D0?', 'Cada elegível entra uma vez após ter uma entrega iFood concluída e verificada na janela prévia.'],
  ['Quem fica na conta?', 'Todos os alocados no braço cujo D30 já terminou, mesmo quem abandonou o produto.'],
  ['O que conta como retorno?', 'Pelo menos uma entrega iFood concluída entre D24 e D30, inclusive, pelo horário local de conclusão.'],
  ['Como verificar?', 'Registro operacional ou extrato verificável, com uma entrada por ID de entrega e uma por pessoa no numerador.'],
];

const S12: Page = () => (
  <div className="s12" style={{ width: '100%', height: '100%', position: 'relative', color: '#fff', fontFamily: 'var(--osd-font-body)', overflow: 'hidden' }}>
    <style>{css}</style>

    <div style={{ position: 'absolute', left: 80, top: 48, fontSize: 22, letterSpacing: '0.12em', color: DIM, textTransform: 'uppercase' }}>
      04 · Métricas · Avaliação de negócio
    </div>

    {/* Thesis */}
    <div className="hl" style={{ fontFamily: 'var(--osd-font-display)', fontWeight: 800, fontSize: 132, lineHeight: 1.05, textTransform: 'uppercase' }}>
      <div>O entregador</div>
      <div style={{ color: RED, textShadow: `0 0 40px rgba(234,29,44,0.55), 6px 6px 0 #5a0b12` }}>volta ao iFood?</div>
    </div>

    <Steps>
      {/* 1 · Two scenarios */}
      <Step>
        <div className="k1" style={{ position: 'absolute', inset: 0 }}>
          <Scenario x={140} id="S01" title="Operação convencional">
            Pagamento convencional do iFood, sem adicional ou recursos LastMile.
          </Scenario>
          <Scenario x={1140} id="S05" title="Pacote completo" hero>
            <ul style={{ margin: 0, paddingLeft: 28 }}>
              {S05_FEATURES.map((feature) => <li key={feature}>{feature}</li>)}
            </ul>
          </Scenario>
          <div className="rise" style={{ position: 'absolute', left: 0, right: 0, top: 590, textAlign: 'center', fontSize: 28, color: DIM }}>
            Mesma base sintética para verificar as regras dos dois cenários.
          </div>
          <Caption i={1}>
            A hipótese é que o pacote favoreça o retorno do entregador ao iFood.
          </Caption>
        </div>
      </Step>

      {/* 2 · Rule divergence */}
      <Step>
        <div className="k2" style={{ position: 'absolute', inset: 0 }}>
          <div className="divg rise" style={{ position: 'absolute', left: 1140, top: 650, width: 640, border: '3px solid #fff', borderRadius: 14, padding: '14px 24px', fontSize: 30 }}>
            <Badge kind="SIMULATED" /> <span style={{ marginLeft: 8 }}>adicional para toda entrega elegível</span>
          </div>
          <div className="divg rise" style={{ position: 'absolute', left: 1140, top: 770, width: 640, border: `3px dashed ${RED}`, borderRadius: 14, padding: '14px 24px', fontSize: 30, animationDelay: '300ms' }}>
            <Badge kind="PROPOSED" /> <span style={{ marginLeft: 8 }}>adicional por praça e horário</span>
          </div>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }} aria-hidden="true">
            <g className="pop" style={{ animationDelay: '200ms' }}>
              <text x={1070} y={760} textAnchor="middle" fill={RED} fontSize={120} fontWeight={800} fontFamily="var(--osd-font-display)">≠</text>
            </g>
          </svg>
          <Caption i={2}>
            O piloto propõe direcionar o adicional por praça e faixa horária anunciadas.
          </Caption>
        </div>
      </Step>

      {/* 3 · The question mark */}
      <Step>
        <div className="k3" style={{ position: 'absolute', inset: 0 }}>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }} aria-hidden="true">
            <path className="draw" pathLength={1} d="M800 365 H1120" stroke="#fff" strokeWidth={5} strokeDasharray="14 12" fill="none" />
            <path d="M1100 345 L1128 365 L1100 385" stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <g className="pop" style={{ animationDelay: '500ms' }}>
              <g className="qp">
                <circle cx={960} cy={365} r={62} fill={BG} stroke={RED} strokeWidth={5} />
                <text x={960} y={394} textAnchor="middle" fill={RED} fontSize={88} fontWeight={800} fontFamily="var(--osd-font-display)">?</text>
              </g>
            </g>
          </svg>
          <div className="rise" style={{ position: 'absolute', left: 0, right: 0, top: 870, textAlign: 'center', fontSize: 28, color: DIM, animationDelay: '600ms' }}>
            <Badge kind="RESEARCH" /> <span style={{ marginLeft: 10 }}>Retenção do piloto indisponível · EV-D07-009 · EV-D07-018</span>
          </div>
          <Caption i={3}>
            Com sorteio, a comparação estima o <R_>efeito do pacote inteiro</R_>.
          </Caption>
        </div>
      </Step>

      {/* 4 · Pilot design */}
      <Step>
        <div className="k4" style={{ position: 'absolute', inset: 0 }}>
          <div className="rise" style={{ position: 'absolute', left: 140, top: 208, width: 1640, border: `3px dashed ${RED}`, borderRadius: 20, padding: '28px 36px', background: BG }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 56, fontWeight: 800 }}>Conte retornos verificáveis</div>
              <span style={{ fontSize: 23, color: '#c1c4cf' }}>Mesmo protocolo em S01 e S05</span>
            </div>
            <dl style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', columnGap: 52, rowGap: 18, margin: '20px 0 24px', fontSize: 26, lineHeight: 1.25 }}>
              {COHORT_RULES.map(([label, rule]) => (
                <div key={label}>
                  <dt style={{ color: '#fff', fontWeight: 800 }}>{label}</dt>
                  <dd style={{ margin: '6px 0 0', color: '#c1c4cf' }}>{rule}</dd>
                </div>
              ))}
            </dl>
            <section aria-label="Exemplo hipotético de retenção" style={{ borderTop: '1px solid #585b66', paddingTop: 20, lineHeight: 1.3 }}>
              <div style={{ fontSize: 20, fontWeight: 800, color: '#ff8390', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Exemplo inventado para explicar a conta</div>
              <p style={{ margin: '8px 0 16px', fontSize: 28 }}>Em um cenário, <b>10 pessoas chegaram ao corte do D30</b>.</p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 28, fontSize: 25 }}>
                <div><b>6 retornos confirmados</b><br />Pelo menos uma entrega válida.</div>
                <div><b>2 sem retorno</b><br />Nenhuma entrega, cobertura integral.</div>
                <div><b>2 desconhecidos</b><br />Nenhuma confirmação, cobertura incompleta.</div>
              </div>
              <p style={{ margin: '22px 0 0', fontSize: 29 }}><b style={{ color: '#ff8390' }}>60% a 80%</b> é o intervalo possível: <b>6 ÷ 10</b> se nenhum desconhecido voltou, <b>8 ÷ 10</b> se os dois voltaram.</p>
            </section>
          </div>
        </div>
      </Step>
    </Steps>
  </div>
);

export const meta: SlideMeta = {
  title: 'S12 · Avaliação de negócio S01 vs S05',
  theme: 'lastmile-ifood',
  createdAt: '2026-12-14T15:10:00.000Z',
};

export default [S12] satisfies Page[];

export const notes: (string | undefined)[] = [
  `[0 · tese] Quero medir se o entregador volta a concluir entregas pelo iFood depois de entrar no piloto. Retenção D30 é a métrica principal proposta. Ainda não há baseline observado.

[1 · os dois cenários] S01 mantém o pagamento convencional do iFood. S05 acrescenta adicional por entrega elegível, progressão Silver, Gold e Platinum, comparação de ganhos por faixa horária, relatos colaborativos e extração estruturada por IA com confirmação humana. As configurações de teste compartilham os mesmos fatos sintéticos iniciais. Esses dados permitem verificar regras funcionais. (EV-D07-008, EV-D07-011)

[2 · regra de recompensa] A configuração experimental-v1 aplica adicional às entregas elegíveis e permite exercitar regras com valores cíclicos. A recomendação de produto é direcionar o adicional por praça e faixa horária anunciadas. Regras de progressão, valores e orçamento ficam em aberto para a operação. (EV-D07-013, EV-D07-014, EV-D07-016)

[3 · atribuição] Mesmo com sorteio, o contraste identifica o efeito do pacote inteiro nas condições do experimento. Para isolar um componente, eu precisaria de outro desenho. Com alocação observacional, diferenças prévias entre os grupos podem explicar a diferença. Retenção não demonstra pedidos incrementais nem margem. Acompanhar também ganho bruto por hora disponível, tempo improdutivo, participação do iFood, relatos úteis validados, margem incremental e riscos de privacidade e segurança. (EV-D07-009, EV-D07-010, EV-D07-018)

[4 · piloto proposto] No D0 local entra uma única vez cada elegível com entrega iFood concluída e verificada na janela prévia. A ativação independe de usar o LastMile. Fixo a alocação original, incluo todos cujo D30 fechou até o corte mesmo que tenham abandonado o uso, e apresento as coortes em acompanhamento à parte. O numerador é a quantidade de entregadores distintos nessa coorte com pelo menos uma entrega iFood concluída e verificada em D24–D30 inclusive, pelo horário local de conclusão. Deduplico por ID de entrega e verifico em registro operacional ou extrato verificável. Abertura de app, oferta, cancelamento e pagamento sem comprovante não contam. Uso o mesmo critério independentemente de nível ou pagamento adicional.

Se existe uma entrega qualificada, retorno confirmado. Sem ela, cobertura integral permite registrar ausência de retorno; cobertura incompleta leva a desconhecido. No exemplo inventado, seis de dez retornos estão confirmados, dois não ocorreram e dois são desconhecidos. O limite inferior é 6 ÷ 10 = 60%; o limite superior é (6 + 2) ÷ 10 = 80%. Esses limites descrevem a cobertura incompleta, sem estimativa do efeito do pacote. Reporto por cenário contagens, datas e os dois limites. Com coorte vazia, a taxa fica indisponível. Comparo em pontos percentuais, incluo incerteza e repito com fontes comuns se a cobertura for assimétrica. Antes de rodar, é preciso decidir janela prévia, elegibilidade, fontes aceitas, prazo de conciliação tardia, método de alocação, amostra e limiares de decisão e parada. Fonte: lastmile-research@759072a, docs/product/metrics.md e scenarios.md. (EV-D07-001, EV-D07-009, EV-D07-010, EV-D07-017)`,
];
