import { type DesignSystem, type Page, type SlideMeta, Step, Steps } from '@open-slide/core';
import type { ReactNode } from 'react';

const RED = '#ea1d2c';
const BG = '#0b0c11';
const DIM = '#a6a9b3';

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
.s06 {
  position: relative;
  width: 100%;
  height: 100%;
  color: #fff;
  background: radial-gradient(rgba(255,255,255,.065) 1.5px, transparent 1.6px) 0 0 / 36px 36px, var(--osd-bg);
  font-family: var(--osd-font-body);
}
.s06 * { box-sizing: border-box; }
.s06 .s06-header { position: absolute; inset: 62px 110px auto; }
.s06 .s06-kicker { color: ${DIM}; font-size: 22px; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; }
.s06 h1 { margin: 22px 0 17px; font: 800 71px/1.05 var(--osd-font-display); }
.s06 .s06-accent { color: #ff5562; }
.s06 .s06-case { margin: 0; max-width: 1540px; font-size: 37px; line-height: 1.3; }
.s06 .s06-grid { position: absolute; inset: 352px 110px auto; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 30px; }
.s06 .s06-card { display: flex; flex-direction: column; gap: 18px; height: 437px; padding: 34px; border-radius: var(--osd-radius); border: 2px solid #40434c; background: #151720; }
.s06 .s06-card-final { border-color: #aa3846; }
.s06 .s06-number { color: #ff7b86; font-size: 23px; font-weight: 800; letter-spacing: .08em; text-transform: uppercase; }
.s06 h2 { margin: 0; font: 800 45px/1.08 var(--osd-font-display); }
.s06 .s06-card p { margin: 0; font-size: 32px; line-height: 1.32; }
.s06 .s06-card footer { margin-top: auto; padding-top: 15px; border-top: 1px solid #444754; color: #c7c9d2; font-size: 23px; line-height: 1.3; }
.s06 .s06-outcome { position: absolute; top: 850px; left: 110px; right: 110px; display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, .95fr); gap: 36px; padding: 23px 32px; border-left: 5px solid ${RED}; background: #17121a; font-size: 25px; line-height: 1.36; }
.s06 .s06-outcome p { margin: 0; }
.s06 .s06-outcome strong { display: block; margin-bottom: 5px; }
`;

type WorkCardProps = {
  phase: string;
  title: string;
  children: ReactNode;
  evidence: ReactNode;
  final?: boolean;
};

function WorkCard({ phase, title, children, evidence, final }: WorkCardProps) {
  return (
    <article className={final ? 's06-card s06-card-final' : 's06-card'}>
      <span className="s06-number">{phase}</span>
      <h2>{title}</h2>
      <p>{children}</p>
      <footer>{evidence}</footer>
    </article>
  );
}

const S06: Page = () => (
  <section className="s06" aria-label="Como o trabalho com agentes foi organizado">
    <style>{css}</style>
    <header className="s06-header">
      <div className="s06-kicker">03 · Implementação</div>
      <h1>Da <span className="s06-accent">decisão de produto</span> ao teste</h1>
      <p className="s06-case">Caso do LastMile: o entregador precisa consultar a rota atual mesmo com o modelo desligado.</p>
    </header>

    <div className="s06-grid">
      <WorkCard phase="01 · Decidir" title="Qual é a regra?" evidence={<>Matt Pocock · <b>grill-with-docs</b><br />Método de decisão</>}>
        Se o modelo falhar, o app responde com os dados disponíveis da rota.
      </WorkCard>

      <Steps>
        <Step>
          <WorkCard phase="02 · Especificar" title="Qual é o aceite?" evidence={<>OpenSpec · change do app<br />Spec Kit · fluxo de referência</>}>
            Limitar o contexto à rota ativa, manter o Qwen opcional e definir o fallback por regra e template.
          </WorkCard>
        </Step>
        <Step>
          <WorkCard phase="03 · Entregar" title="Passou no teste?" evidence={<>Superpowers · divisão e revisão<br />Testes de arquitetura · 4 passaram</>} final>
            Cada tarefa teve arquivos próprios. A revisão e os testes checaram os limites entre os serviços.
          </WorkCard>
        </Step>
      </Steps>
    </div>

    <Steps>
      <Step>
        <aside className="s06-outcome">
          <p><strong>Valor para o entregador</strong> O acesso aos dados da rota tem um caminho por regras quando a IA local está indisponível.</p>
          <p><strong>De onde vem a evidência</strong> OpenSpec e o registro local do Superpowers documentam o trabalho. Spec Kit ajuda a explicar o fluxo.</p>
        </aside>
      </Step>
    </Steps>
  </section>
);

export const meta: SlideMeta = {
  title: 'S06 · Da decisão de produto ao teste',
  theme: 'lastmile-ifood',
  createdAt: '2026-12-14T15:10:00.000Z',
};

export default [S06] satisfies Page[];

export const notes: (string | undefined)[] = [
  `[Abertura · decisão de produto] Imagine o entregador na rua sem conseguir carregar o modelo local. A pergunta de produto é se ainda consegue consultar dados da rota. Usei o método de esclarecimento na apresentação para discutir decisões, evidências e seus limites. Na prática, grill-with-docs, de Matt Pocock, ajuda o agente a levantar ambiguidades e a pessoa a decidir. O exemplo de pergunta do slide demonstra como o método se aplica ao caso. O repositório do app registra a decisão técnica; a autoria histórica da pergunta ilustrativa não foi verificada. Referência: https://github.com/mattpocock/skills/blob/main/skills/engineering/ask-matt/SKILL.md

[Primeiro avanço · OpenSpec e Spec Kit] A mudança integrate-courier-runtime registrou o recorte de rota e entregador, o Qwen opcional e o fallback determinístico. Em termos de Spec Kit, a sequência seria especificar comportamento, planejar a integração e dividir tarefas. Os arquivos comprovados no app são do OpenSpec; Spec Kit está aqui como referência de processo, sem evidência de execução histórica. Para explicar a regra, uso EV-D02-013. A tarefa de governança e o aceite estático estão em EV-D12-109. Referência: https://github.github.com/spec-kit/quickstart.html

[Segundo avanço · Superpowers] Na divisão por subagentes, o registro local guarda tarefas, revisões e ajustes. A spec de arquitetura delega o YAML de fronteiras e os testes a arquivos definidos. Artefatos locais não substituem a execução: quatro testes estruturais passaram no pin 264e77f, incluindo controles negativos. Eles verificam importações, propriedade dos dados e contratos; não medem qualidade da resposta (EV-D11-016, EV-D14-020, EV-G05-S04-FITNESS). Referência: https://github.com/obra/superpowers/blob/main/skills/subagent-driven-development/SKILL.md

[Terceiro avanço · resultado] Relembre a decisão: no modo por regras, usamos os fatos reconhecidos na rota para preencher um template; ausência de confirmação leva a um fallback. A metodologia Intent → Constraints → Verification está em REF-01 pp. 23–25 (EV-D11-004). Passe para a próxima cena para separar a contribuição humana e o trabalho delegado.`,
];
