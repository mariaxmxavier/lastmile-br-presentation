// Theme demo for themes/lastmile-ifood.md. Tokens copied from lastmile-br/frontend/src/ui/tokens.css.
import { type Page, useSlidePageNumber } from '@open-slide/core';
import type { CSSProperties, ReactNode } from 'react';

type EvidenceClass = 'IMPLEMENTED' | 'VERIFIED' | 'MEASURED' | 'RESEARCH' | 'SIMULATED' | 'PROPOSED' | 'UNVERIFIED';
type Domain = 'APP' | 'RESEARCH' | 'DATASET' | 'EVAL' | 'V2';
const mono = 'ui-monospace, "Cascadia Mono", Consolas, "Liberation Mono", monospace';

const CLASS_STYLE: Record<EvidenceClass, CSSProperties> = {
  IMPLEMENTED: { background: '#101010', color: '#ffffff', border: '2px solid #101010' },
  VERIFIED: { background: '#ffffff', color: '#101010', border: '2px solid #101010' },
  MEASURED: { background: '#5c5c5c', color: '#ffffff', border: '2px solid #5c5c5c' },
  RESEARCH: { background: '#f8f8f8', color: '#101010', border: '2px solid #5c5c5c' },
  SIMULATED: { background: '#ffffff', color: '#5c5c5c', border: '2px dashed #5c5c5c' },
  PROPOSED: { background: '#ffffff', color: '#5c5c5c', border: '2px dotted #5c5c5c' },
  UNVERIFIED: { background: '#e8e8e8', color: '#101010', border: '2px dashed #101010' },
};

const ClassBadge = ({ cls }: { cls: EvidenceClass }) => (
  <span data-evidence-class={cls} style={{ ...CLASS_STYLE[cls], display: 'inline-block', fontFamily: mono, fontSize: 20, fontWeight: 700, lineHeight: '26px', letterSpacing: '0.04em', padding: '0 12px', borderRadius: 999, whiteSpace: 'nowrap' }}>
    {cls}
  </span>
);

const DomainTag = ({ domain }: { domain: Domain }) => (
  <span data-domain={domain} style={{ display: 'inline-block', fontFamily: mono, fontSize: 20, fontWeight: 700, lineHeight: '26px', letterSpacing: '0.08em', padding: '0 10px', borderRadius: 6, color: '#101010', background: '#ffffff', border: '2px solid #5c5c5c', whiteSpace: 'nowrap' }}>
    {domain}
  </span>
);

const EvidenceRef = ({ id }: { id: string }) => (
  <span data-evidence-id={id} style={{ fontFamily: mono, fontSize: 20, lineHeight: '26px', color: '#5c5c5c', whiteSpace: 'nowrap' }}>{id}</span>
);

const Claim = ({ cls, domain, ev }: { cls: EvidenceClass; domain: Domain; ev: string }) => (
  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
    <ClassBadge cls={cls} /><DomainTag domain={domain} /><EvidenceRef id={ev} />
  </span>
);

const Title = ({ children }: { children: ReactNode }) => (
  <h1 style={{ margin: 0, fontFamily: '"Barlow Condensed", "Arial Narrow", sans-serif', fontSize: 64, fontWeight: 800, lineHeight: 1.1, textTransform: 'uppercase', color: '#101010' }}>
    {children}
  </h1>
);

const Footer = () => {
  const { current, total } = useSlidePageNumber();
  return (
    <div style={{ position: 'absolute', left: 100, right: 100, bottom: 40, display: 'flex', justifyContent: 'space-between', fontSize: 22, color: '#5c5c5c', borderTop: '1px solid #e8e8e8', paddingTop: 12 }}>
      <span>LastMile · lastmile-br@264e77f</span>
      <span style={{ fontVariantNumeric: 'tabular-nums' }}>{current} / {total}</span>
    </div>
  );
};

const root: CSSProperties = {
  width: '100%',
  height: '100%',
  position: 'relative',
  background: '#ffffff',
  color: '#101010',
  fontFamily: '-apple-system, "Segoe UI", Roboto, system-ui, sans-serif',
  padding: '64px 100px',
  boxSizing: 'border-box',
};

const Cover: Page = () => (
  <div style={{ ...root, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
    <Title>LastMile · iFood</Title>
    <p style={{ fontSize: 32, color: '#5c5c5c', marginTop: 24 }}>Branco, ink e um único vermelho por vez.</p>
    <div style={{ width: 120, height: 8, background: '#ea1d2c', borderRadius: 999, marginTop: 32 }} />
    <Footer />
  </div>
);

const BadgeRow = ({ cls }: { cls: EvidenceClass }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 24, height: 52 }}>
    <ClassBadge cls={cls} />
  </div>
);

const Badges: Page = () => (
  <div style={root}>
    <Title>Classes de evidência</Title>
    <div style={{ display: 'flex', gap: 120, marginTop: 56 }}>
      <div>
        <BadgeRow cls="IMPLEMENTED" />
        <BadgeRow cls="VERIFIED" />
        <BadgeRow cls="MEASURED" />
        <BadgeRow cls="RESEARCH" />
        <BadgeRow cls="SIMULATED" />
        <BadgeRow cls="PROPOSED" />
        <BadgeRow cls="UNVERIFIED" />
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 26 }}>
        <div style={{ display: 'flex', gap: 12 }}>
          <DomainTag domain="APP" /><DomainTag domain="RESEARCH" /><DomainTag domain="DATASET" /><DomainTag domain="EVAL" /><DomainTag domain="V2" />
        </div>
        <Claim cls="MEASURED" domain="EVAL" ev="EV-EVAL-B03-pass-all" />
        <Claim cls="IMPLEMENTED" domain="APP" ev="EV-D02-024" />
      </div>
    </div>
    <Footer />
  </div>
);

const Closer: Page = () => (
  <div style={{ ...root, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
    <Title>Obrigado</Title>
    <Footer />
  </div>
);

export default [Cover, Badges, Closer];
