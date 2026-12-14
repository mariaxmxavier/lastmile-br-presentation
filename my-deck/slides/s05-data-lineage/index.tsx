import { type DesignSystem, type Page, type SlideMeta, Step, Steps } from '@open-slide/core';

const BACKGROUND = '#0b0c11';
const RED = '#ea1d2c';

export const design: DesignSystem = {
  palette: { bg: BACKGROUND, text: '#fff', accent: RED },
  fonts: {
    display: '"Barlow Condensed", "Arial Narrow", sans-serif',
    body: '-apple-system, "Segoe UI", Roboto, system-ui, sans-serif',
  },
  typeScale: { hero: 90, body: 25 },
  radius: 16,
};

const css = `
.s05 {
  display: flex;
  flex-direction: column;
  gap: 28px;
  padding: 56px 80px 92px;
  width: 100%;
  height: 100%;
  color: #fff;
  background: ${BACKGROUND} radial-gradient(#ffffff12 1.5px, transparent 1.6px) 0 0 / 36px 36px;
  font-family: var(--osd-font-body);
}
.s05, .s05 * { box-sizing: border-box; }
.s05 [data-osd-step] { flex-shrink: 0; }
.s05 .chapter, .s05 .lane-label {
  margin: 0;
  color: #c2c5cf;
  font-size: 22px;
  letter-spacing: .11em;
  text-transform: uppercase;
}
.s05 h1 {
  margin: 10px 0 0;
  font: 800 76px/1.05 var(--osd-font-display);
  text-transform: uppercase;
}
.s05 h1 strong { color: ${RED}; }
.s05 .lane-header {
  display: flex;
  align-items: baseline;
  gap: 22px;
  margin-bottom: 12px;
}
.s05 .lane-header h2 { margin: 0; font-size: 32px; }
.s05 .lane-flow {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 58px minmax(0, 1fr) 58px minmax(0, 1fr);
  align-items: center;
}
.s05 .flow-card {
  align-self: stretch;
  padding: 19px 23px;
  min-height: 156px;
  border: 2px solid #717681;
  border-radius: 16px;
  background: #15161d;
}
.s05 .lane[data-synthetic="true"] .flow-card { border-style: dashed; border-color: #aeb2bd; }
.s05 .flow-card h3 { margin: 0 0 8px; font-size: 31px; line-height: 1.05; }
.s05 .flow-card p { margin: 0; font-size: 27px; line-height: 1.25; color: #eeeef1; }
.s05 .flow-arrow { justify-self: center; display: block; width: 34px; height: 24px; color: #b1b7c5; }
.s05 .limit {
  padding: 15px 21px;
  border-left: 5px solid ${RED};
  background: #171820;
  font-size: 28px;
  line-height: 1.3;
}
.s05 [data-osd-step="revealed"] .enter { animation: s05-enter 420ms cubic-bezier(.2,.75,.25,1) both; }
@keyframes s05-enter { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: none; } }
@media (prefers-reduced-motion: reduce) {
  .s05 [data-osd-step="revealed"] .enter { animation: none; }
}
`;

const Arrow = () => (
  <svg aria-hidden="true" className="flow-arrow" viewBox="0 0 34 24">
    <path d="M2 12h29m-9-8 9 8-9 8" fill="none" stroke="currentColor" strokeWidth="2.5" />
  </svg>
);

const Card = ({ title, text }: { title: string; text: string }) => (
  <article className="flow-card">
    <h3>{title}</h3>
    <p>{text}</p>
  </article>
);

const S05: Page = () => (
  <section className="s05" aria-label="Engenharia de dados e linhagem">
    <style>{css}</style>
    <header>
      <p className="chapter">02 · ABORDAGEM · DADOS E LINHAGEM</p>
      <h1>De onde vêm <strong>os dados?</strong></h1>
    </header>
    <Steps>
      <Step>
        <section className="lane enter">
          <div className="lane-header">
            <h2>Histórico para o app</h2>
            <p className="lane-label">Exemplo ilustrativo · Delivery Center</p>
          </div>
          <div className="lane-flow">
            <Card title="Registro de origem" text="Uma entrega vem com distância igual a 0 m." />
            <Arrow />
            <Card title="Preenchimento" text="A regra amostra uma distância da faixa da categoria. Exemplo: 2,4 km." />
            <Arrow />
            <Card title="Saída com origem" text="2,4 km · IMPUTADO. O rótulo distingue a estimativa da distância medida." />
          </div>
        </section>
      </Step>
      <Step>
        <section className="lane enter" data-synthetic="true">
          <div className="lane-header">
            <h2>Relatos sintéticos para pesquisa</h2>
            <p className="lane-label">Exemplo ilustrativo · 100 textos no dataset</p>
          </div>
          <div className="lane-flow">
            <Card title="Condição de teste" text="A entrada correta está sem confirmação." />
            <Arrow />
            <Card title="Relato gerado" text="“Cheguei, mas ainda não sei por onde entrar.”" />
            <Arrow />
            <Card title="Revisão e validação" text="A frase deve preservar a dúvida. O validador checa formato e vínculo com a entrega." />
          </div>
        </section>
      </Step>
      <Step>
        <aside className="limit enter">
          <strong>O que os checks cobrem</strong> · Formato, regras e vínculos dos registros. Confirmar as condições reais da entrega exige observação em campo.
        </aside>
      </Step>
    </Steps>
  </section>
);

export const meta: SlideMeta = {
  title: 'S05 · Engenharia de dados e linhagem',
  theme: 'lastmile-ifood',
  createdAt: '2026-12-14T15:00:00.000Z',
};

export default [S05] satisfies Page[];

export const notes: (string | undefined)[] = [
  `[0 · tese, ~1 min] A mesma palavra “dado” cobre coisas diferentes. Eu preservo a origem e marco o que foi derivado, imputado ou sintetizado. Estas trilhas atendem a propósitos diferentes.

[1 · app] Exemplo ilustrativo: se a base contém 0 m, a regra amostra uma distância plausível da faixa da categoria e grava a origem como IMPUTED. O valor de 2,4 km é só didático. O pipeline histórico parte da base Delivery Center. A permissão de reuso segue em aberto, por isso só mostro agregados e a linhagem. Em lastmile-br@264e77f, a cadeia tem 12 estágios e seed 42 para NumPy e Faker. O snapshot registra 28 checks de integridade aprovados e 378.843 linhas de entrega processadas. Parte dos campos foi imputada e mantém o rótulo. O GPS gera dois pontos por entrega e os chats foram gerados com templates Faker pt_BR. As saídas processadas são regeneradas e ficam fora do Git. Os checks têm snapshot sem timestamp e a reprodução exata pode variar entre versões de dependências. (EV-D04-005, EV-D04-007, EV-D04-008, EV-D04-009, EV-D04-011, EV-D04-017, EV-D04-021, EV-D04-025, EV-D04-028)

[2 · pesquisa] Exemplo ilustrativo: a categoria de informação ausente vira “Cheguei, mas ainda não sei por onde entrar”. A revisão verifica se o texto preserva a dúvida, sem confirmar uma entrada. O dataset de pesquisa v1.0.0 em lastmile-research@759072a introduz entradas sintéticas para cobertura funcional. A renovação dos relatos preservou os fatos sintéticos, IDs, categorias e vínculos. O registro descreve cinco agentes geradores e cinco revisores separados por categoria, todos gpt-6-luna, para 100 redações v4 distintas, com dez controles negativos rejeitados. O grafo aplicou validação de schema, filtros textuais e checagem de cópia. O manifesto e as linhas gravadas documentam modelo, versão e SHA-256 do prompt; a validação checa vínculos com fatos e entregas. O README registra 71 testes no último run completo. Revisão por agentes e controles sintéticos dão evidência de cobertura, sem verificar os fatos no mundo real. (EV-S05-REPORTS-V4, EV-S05-RESEARCH-TESTS)

[3 · limite] Esses controles verificam contratos e a coerência dos arquivos. A qualidade do modelo precisa de um conjunto de avaliação próprio. A falta de microdados recentes por tentativa limita qualquer validação das distribuições sintéticas. O apêndice registra as fontes, a linhagem e as lacunas (A03–A05).`,
];
