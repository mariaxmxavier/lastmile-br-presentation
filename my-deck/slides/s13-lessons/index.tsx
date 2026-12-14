// S13 · Aprendizados, limitações, contribuição e futuro (Ch05).
// Follows the S09 pilot conventions (dark canvas, red accent, :has() step-driven CSS, stagger-in + settle).
// Facts: verified runs and open risks; evidence IDs in speaker notes.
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
.s13 { background: ${BG}; background-image: radial-gradient(rgba(255,255,255,0.07) 1.5px, transparent 1.6px); background-size: 36px 36px; }
.s13 * { box-sizing: border-box; }
@keyframes s13-rise { from { opacity: 0; transform: translateY(36px); } to { opacity: 1; transform: none; } }
.s13 [data-osd-step="revealed"] :is(.rise,.item,.head) { animation: s13-rise 600ms cubic-bezier(0.16,1,0.3,1) both; }
@media (prefers-reduced-motion: reduce) { .s13 *, .s13 { animation: none !important; transition: none !important; } }
`;

type Kind = 'measured' | 'gap' | 'proposed';

const KIND: Record<Kind, { color: string; dashed: boolean }> = {
  measured: { color: '#ffffff', dashed: false },
  gap: { color: '#a9adba', dashed: false },
  proposed: { color: '#f9a2a7', dashed: true },
};

const Badge = ({ kind, children }: { kind: Kind; children: ReactNode }) => (
  <span
    style={{
      fontSize: 20,
      fontWeight: 800,
      letterSpacing: '0.1em',
      padding: '3px 12px',
      borderRadius: 999,
      color: KIND[kind].color,
      border: `2px ${KIND[kind].dashed ? 'dashed' : 'solid'} ${KIND[kind].color}`,
      whiteSpace: 'nowrap',
    }}
  >
    {children}
  </span>
);

const Item = ({ kind, tag, delay, children }: { kind: Kind; tag: string; delay: number; children: ReactNode }) => (
  <div
    className="item"
    style={{
      animationDelay: `${delay}ms`,
      padding: '12px 20px',
      marginBottom: 12,
      borderRadius: 16,
      border: `3px ${KIND[kind].dashed ? 'dashed' : 'solid'} ${KIND[kind].color === '#ffffff' ? 'rgba(255,255,255,0.8)' : KIND[kind].color}`,
      background: 'rgba(11,12,17,0.85)',
    }}
  >
    <div style={{ marginBottom: 6, lineHeight: 1.4 }}>
      <Badge kind={kind}>{tag}</Badge>
    </div>
    <div style={{ fontSize: 28, lineHeight: 1.2, color: '#fff' }}>{children}</div>
  </div>
);

const Col = ({ n, x, title, kind, children }: { n: number; x: number; title: string; kind: Kind; children: ReactNode }) => (
  <div className={`col col${n}`} style={{ position: 'absolute', left: x, top: 292, width: 560 }}>
    <div
      className="head"
      style={{
        fontFamily: 'var(--osd-font-display)',
        fontWeight: 800,
        fontSize: 39,
        lineHeight: 1.2,
        whiteSpace: 'nowrap',
        textTransform: 'uppercase',
        color: KIND[kind].color,
        paddingBottom: 10,
        marginBottom: 16,
        borderBottom: `4px ${KIND[kind].dashed ? 'dashed' : 'solid'} ${KIND[kind].color}`,
      }}
    >
      {title}
    </div>
    {children}
  </div>
);

const S13: Page = () => (
  <div className="s13" style={{ width: '100%', height: '100%', position: 'relative', color: '#fff', fontFamily: 'var(--osd-font-body)', overflow: 'hidden' }}>
    <style>{css}</style>

    <div style={{ position: 'absolute', left: 80, top: 48, fontSize: 22, letterSpacing: '0.12em', color: DIM, textTransform: 'uppercase' }}>
      05 · Aprendizados · Limitações e próximos passos
    </div>

    <div style={{ position: 'absolute', top: 100, left: 80, right: 80 }}>
      <h1 style={{ margin: 0, fontFamily: 'var(--osd-font-display)', fontWeight: 800, fontSize: 82, lineHeight: 1.05 }}>O que eu <span style={{ color: '#ff5d69' }}>testaria primeiro</span></h1>
      <p style={{ marginTop: 24, color: '#d9dbe2', fontSize: 34 }}>Três decisões que eu tomaria a partir dos resultados.</p>
    </div>

    <Steps>
      <Step>
        <div className="k1" style={{ position: 'absolute', inset: 0 }}>
          <Col n={1} x={80} title="01 · Relevância" kind="measured">
            <Item kind="measured" tag="O QUE OCORREU NO TESTE" delay={150}>O entregador perguntou por onde entrar. O assistente selecionou a rua, a presença de porteiro e a cor do portão.</Item>
            <Item kind="proposed" tag="O QUE EU TESTARIA" delay={350}>Variar a pergunta e exigir a seleção exata do fato sobre a entrada.</Item>
          </Col>
        </div>
      </Step>

      <Step>
        <div className="k2" style={{ position: 'absolute', inset: 0 }}>
          <Col n={2} x={680} title="02 · Privacidade" kind="gap">
            <Item kind="gap" tag="O QUE O HISTÓRICO MOSTROU" delay={150}>Uma execução antiga registrou duas falhas em testes de dados pessoais. Falta confirmar o estado atual.</Item>
            <Item kind="proposed" tag="O QUE EU TESTARIA" delay={350}>Reexecutar a suíte e automatizar em CI o teste com CPF sintético.</Item>
          </Col>
        </div>
      </Step>

      <Step>
        <div className="k3" style={{ position: 'absolute', inset: 0 }}>
          <Col n={3} x={1280} title="03 · Produto" kind="proposed">
            <Item kind="gap" tag="O QUE FALTA MEDIR" delay={150}>A avaliação mede respostas do assistente. Retenção, pedidos e margem exigem observação em piloto.</Item>
            <Item kind="proposed" tag="O QUE EU TESTARIA" delay={350}>Definir antes quem entra na coorte D30 e medir a cobertura da coleta.</Item>
          </Col>
        </div>
      </Step>

      <Step>
        <div className="k4" style={{ position: 'absolute', left: 80, right: 80, top: 756 }}>
          <div
            className="rise"
            style={{
              display: 'grid',
              gap: 16,
              padding: '20px 28px',
              borderRadius: 16,
              border: `3px dashed ${RED}`,
              background: 'rgba(11,12,17,0.9)',
              fontSize: 26,
            }}
          >
            <div><b>Minha contribuição</b> · defini o problema, escolhi limitar as respostas aos dados da rota e revisei os 53 casos de avaliação.</div>
            <div><b>Execução assistida</b> · agentes implementaram e revisaram as cenas. Testes checaram o resultado integrado.</div>
            <div><b>Próximo passo nesta apresentação</b> · rodar o app V1. A evolução do app está documentada na trilha V2.</div>
          </div>
        </div>
      </Step>
    </Steps>
  </div>
);

export const meta: SlideMeta = {
  title: 'S13 · Aprendizados, limitações, contribuição e futuro',
  theme: 'lastmile-ifood',
  createdAt: '2026-12-14T15:30:00.000Z',
};

export default [S13] satisfies Page[];

export const notes: (string | undefined)[] = [
  `[0 · tese] Eu anteciparia três verificações: se o assistente responde ao que foi perguntado, se protege dados pessoais e se melhora o trabalho em campo.

[1 · relevância] No caso GSAPP-013, a pergunta era “como faço pra chegar na entrada?”. O gabarito pedia a rua. A variante B03 também selecionou a presença de porteiro e a cor do portão. Os três fatos estavam disponíveis, mas só um respondia à pergunta (EV-EVAL-B03-GSAPP-013). A próxima checagem é exigir a seleção exata em paráfrases. A vantagem de B03 sobre B01 permanece inconclusiva nesta amostra, como mostrei na S11. As três variantes passaram em 33, 32 e 39 dos 53 casos, em uma execução por variante (EV-EVAL-B01-pass-all, EV-EVAL-B02-pass-all, EV-EVAL-B03-pass-all).

[2 · privacidade] Duas parametrizações de PII aparecem como falhas no cache histórico. O estado no HEAD segue sem reexecução nesta revisão (EV-D03-007). Eu rodaria a suíte e passaria a testar em CI que um CPF sintético não sai da fronteira prevista pelo teste.

[3 · produto] Um teste de conversa não acompanha entregadores por um mês. D30, pedidos e margem ainda precisam de piloto. Eu fecharia os critérios da coorte e mediria a cobertura antes de comparar grupos (EV-D07-001, EV-D07-009, EV-D07-018). Na engenharia, a inspeção arquitetural rodou quatro testes com controles negativos em 264e77f (EV-G05-S04-FITNESS). Na pesquisa, passaram 71 testes de dados, avaliação e geração (EV-S05-RESEARCH-TESTS). O registro histórico de 265 casos da suíte geral do app é de coleta (EV-D03-004).

[4 · autoria e V2] Eu defini o recorte e o contrato de grounding e revisei os 53 casos esperados (D-10, evaluation/golden/review.md). Agentes implementaram e revisaram cenas sob ownership, e eu aprovei o piloto. O build e os checks validam aspectos específicos. Na V2, a branch principal mantém a introdução e a trilha de integração documenta specs e ADRs (EV-S13-V2-SPECS). Na demo a seguir, mostro o app V1. Apêndice: A21, A22.`,
];
