// S07 · Skills, ferramentas e contribuição individual (Ch03).
// Same visual language as the S09 pilot: dark dot canvas, red accent, one hero per beat, presenter-controlled steps.
// Skill execution statuses follow docs/evidence/skills-registry.md.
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

const css = `
.s07 { background: ${BG}; background-image: radial-gradient(rgba(255,255,255,0.07) 1.5px, transparent 1.6px); background-size: 36px 36px; }
.s07 * { box-sizing: border-box; }
@keyframes s07-rise { from { opacity: 0; transform: translateY(36px); } to { opacity: 1; transform: none; } }
@keyframes s07-slideL { from { opacity: 0; transform: translateX(-90px); } to { opacity: 1; transform: none; } }
@keyframes s07-slideR { from { opacity: 0; transform: translateX(90px); } to { opacity: 1; transform: none; } }
@keyframes s07-pop { 0% { opacity: 0; transform: scale(0.4); } 70% { transform: scale(1.08); } 100% { opacity: 1; transform: scale(1); } }
.s07 [data-osd-step="revealed"] .rise { animation: s07-rise 600ms cubic-bezier(0.16,1,0.3,1) both; }
.s07 [data-osd-step="revealed"] .slideL { animation: s07-slideL 600ms cubic-bezier(0.16,1,0.3,1) both; }
.s07 [data-osd-step="revealed"] .slideR { animation: s07-slideR 600ms cubic-bezier(0.16,1,0.3,1) both; }
.s07 [data-osd-step="revealed"] .pop { animation: s07-pop 420ms cubic-bezier(0.16,1,0.3,1) both; }
@media (prefers-reduced-motion: reduce) { .s07 *, .s07 { animation: none !important; transition: none !important; } }
`;

const Chip = ({ label, hot }: { label: string; hot?: boolean }) => (
  <span
    style={{
      fontSize: 20,
      fontWeight: 800,
      letterSpacing: '0.08em',
      padding: '4px 12px',
      borderRadius: 999,
      border: `2px solid ${hot ? RED : DIM}`,
      color: hot ? RED : DIM,
      whiteSpace: 'nowrap',
    }}
  >
    {label}
  </span>
);

const Item = ({ title, sub, chip, hot, delay }: { title: string; sub?: string; chip?: string; hot?: boolean; delay: number }) => (
  <div
    className="pop"
    style={{
      animationDelay: `${delay}ms`,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      height: 78,
      padding: '0 24px',
      marginBottom: 10,
      borderRadius: 16,
      border: '2px solid rgba(255,255,255,0.35)',
      background: 'rgba(11,12,17,0.85)',
    }}
  >
    <div>
      <div style={{ fontSize: 34, fontWeight: 700, lineHeight: 1.08 }}>{title}</div>
      {sub && <div style={{ fontSize: 24, color: DIM, marginTop: 2, lineHeight: 1.25 }}>{sub}</div>}
    </div>
    {chip && <Chip label={chip} hot={hot} />}
  </div>
);

const Head = ({ children, hot }: { children: ReactNode; hot?: boolean }) => (
  <div style={{ fontFamily: 'var(--osd-font-display)', fontWeight: 800, fontSize: 64, textTransform: 'uppercase', color: hot ? RED : '#fff', marginBottom: 6 }}>
    {children}
  </div>
);

const Tool = ({ left, title, description, example }: { left: number; title: string; description: string; example: string }) => (
  <section
    className="rise"
    style={{
      position: 'absolute',
      left,
      top: 775,
      width: 820,
      padding: '22px 28px',
      borderRadius: 16,
      border: '2px solid rgba(255,255,255,0.35)',
      borderLeft: `6px solid ${RED}`,
      background: BG,
    }}
  >
    <h2 style={{ fontSize: 34, margin: '0 0 8px', fontWeight: 800 }}>{title}</h2>
    <p style={{ fontSize: 27, lineHeight: 1.3, margin: 0 }}>{description}</p>
    <p style={{ fontSize: 23, margin: '12px 0 0', color: '#b1b4bf' }}>{example}</p>
  </section>
);

const S07: Page = () => (
  <div className="s07" style={{ width: '100%', height: '100%', position: 'relative', color: '#fff', fontFamily: 'var(--osd-font-body)', overflow: 'hidden' }}>
    <style>{css}</style>

    <div style={{ position: 'absolute', left: 80, top: 48, fontSize: 22, letterSpacing: '0.12em', color: DIM, textTransform: 'uppercase' }}>
      03 · Implementação · Contribuição
    </div>

    <h1 style={{ position: 'absolute', left: 80, right: 80, top: 84, margin: 0, fontFamily: 'var(--osd-font-display)', fontWeight: 800, fontSize: 88, lineHeight: 1.05, textTransform: 'uppercase' }}>
      O que eu decidi. <span style={{ color: RED }}>Onde usei IA.</span>
    </h1>

    <Steps>
      {/* 1 · Left column: what I decided */}
      <Step>
        <div className="k1" style={{ position: 'absolute', left: 80, top: 230, width: 820 }}>
          <div className="slideL">
            <Head>Eu decidi e revisei</Head>
            <div style={{ fontSize: 24, color: DIM, marginBottom: 18 }}>Papel declarado pelo autor</div>
          </div>
          <Item delay={150} title="Priorizei a dúvida em rota" />
          <Item delay={250} title="Delimitei o papel do modelo" />
          <Item delay={350} title="Defini a avaliação do app" />
          <Item delay={450} title="Aprovei o conjunto GS-APP" sub="Registro da revisão em D-10" />
        </div>
      </Step>

      {/* 2 · Right column: what tools executed, with registry statuses */}
      <Step>
        <div className="k2" style={{ position: 'absolute', left: 1020, top: 230, width: 820 }}>
          <div className="slideR">
            <Head hot>Execução assistida</Head>
            <div style={{ fontSize: 24, color: DIM, marginBottom: 18 }}>Trailers de commits e artefatos de desenvolvimento</div>
          </div>
          <Item delay={150} title="Claude Code" sub="9 de 22 commits com trailer · EV-D14-003" chip="EXECUTED" hot />
          <Item delay={250} title="Copilot coding agent" sub="1 commit com trailer · EV-D14-005" chip="EXECUTED" hot />
          <Item delay={350} title="OpenSpec" sub="6 changes versionados · EV-D14-016" chip="ARTIFACT_GENERATED" />
          <Item delay={450} title="last30days" sub="Gerou briefs de pesquisa · EV-D14-025" chip="EXECUTED" hot />
        </div>
      </Step>

      <Step>
        <Tool
          left={80}
          title="RTK · CLI em Rust"
          description="Compacta a saída do terminal para que o agente leia menos texto."
          example="Exemplo: git status vira um resumo das alterações."
        />
      </Step>
      <Step>
        <Tool
          left={1020}
          title="Caveman · skill de comunicação"
          description="Orienta agentes a registrar decisão, resultado e próximo passo em poucas frases."
          example="Exemplo: Validação passou. Revisar erros do fallback."
        />
      </Step>
    </Steps>
  </div>
);

export const meta: SlideMeta = {
  title: 'S07 · Skills, ferramentas e contribuição individual',
  theme: 'lastmile-ifood',
  createdAt: '2026-12-14T15:00:00.000Z',
};

export default [S07] satisfies Page[];

export const notes: (string | undefined)[] = [
  `[0 · tese | 1 min] Vou mostrar uma decisão da qual fui responsável e a evidência da execução assistida.

[1 · eu decidi] Priorizei a dúvida em rota e delimitei a função do modelo à seleção de fatos. Assim, o código pode conferir cada referência contra o contexto disponível. Para testar esse comportamento, escolhi um conjunto específico para o app e revisei os 53 casos e as respostas esperadas do GS-APP v0.1. O conjunto foi rascunhado com IA e a aprovação humana está registrada em evaluation/golden/review.md (D-10). As demais escolhas são meu relato de contribuição.

[2 · execução assistida] Em lastmile-br@264e77f, conto 22 commits no histórico alcançável. Nove têm trailer de Claude e um tem trailer de Copilot, integrado pelo PR #1 (EV-D14-003, EV-D14-005). Os trailers indicam colaboração declarada. A fração do código escrita por agentes continua desconhecida. Os seis changes de OpenSpec demonstram a existência dos artefatos de especificação. As caixas de tarefas permanecem autorrelatadas e o histórico auditado não registra validação do OpenSpec (EV-D14-016, EV-D14-017). Para Codex CLI, a evidência neste commit do app é a configuração rastreada (EV-D14-022). A implementação da apresentação por Codex é outro escopo.

[3 · RTK] RTK é uma CLI em Rust que resume a saída de comandos de desenvolvimento antes de enviá-la ao agente (https://github.com/rtk-ai/rtk). O exemplo de git status ilustra a filtragem. O relatório local do RTK estima economia pela saída de terminal (EV-D09-018, EV-D09-019). O caso não mediu tokens faturados pelo provedor. A pesquisa também registra execução do last30days pelos briefs versionados em docs/last30days/briefs (EV-D14-025).

[4 · Caveman] Caveman é uma skill para comunicação curta entre agentes (https://github.com/JuliusBrussee/caveman). O contrato do projeto prevê esse estilo para instruções e repasses (EV-D09-012, EV-D09-013). O texto do card é um exemplo didático; o registro não atribui economia medida ou execução comprovada da skill ao LastMile.

[Apêndice] A18 registro de skills e ferramentas · A19 orquestração · A21 eficiência de desenvolvimento.`,
];
