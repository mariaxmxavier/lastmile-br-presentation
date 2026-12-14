---
name: LastMile iFood
description: Light iFood-brand deck theme copied from the lastmile-br design system, with a neutral evidence-badge vocabulary.
mode: light
---

# LastMile iFood

Token source (values copied, not invented): `lastmile-br/frontend/src/ui/tokens.css` (code source of truth) and `lastmile-br/DESIGN.md` (anchor lastmile-br@264e77f). Change the app tokens first; then re-copy here.

## Palette

| Role | Token (tokens.css) | Value | Notes |
| --- | --- | --- | --- |
| bg | `--surface-0` | `#ffffff` | page background |
| field | `--surface-50` | `#f8f8f8` | panels, number discs |
| text | `--ink-900` | `#101010` | primary copy, lane strokes |
| muted | `--ink-600` | `#5c5c5c` | secondary copy, evidence ids (6.6:1 on white) |
| hairline | `--line-200` | `#e8e8e8` | card borders, bar tracks; never carries text |
| accent | `--red-500` | `#ea1d2c` | focus / block / action: fills, strokes, text ≥ 20px bold only |
| accent text | `--red-600-text` | `#d41927` | any red text below 20px bold (AC13) |
| money | `--money-500` / `--money-700` | `#18a868` / `#0f7a4a` | BRL only (Green Is Money rule) |

Class badges and domain tags use **only** ink / graphite / hairline / white. Never brand red, never money green.

## Typography

- Display: `"Barlow Condensed", "Arial Narrow", sans-serif`, 800, uppercase (DESIGN.md display). Barlow is **not bundled**; offline it falls back to Arial Narrow. No network font import (AC19).
- Body: `-apple-system, "Segoe UI", Roboto, system-ui, sans-serif` (tokens.css `--font-ui`).
- Mono (data: ids, paths, metrics names): `ui-monospace, "Cascadia Mono", Consolas, "Liberation Mono", monospace` (`--font-mono`).
- Scale on 1920×1080: page title 64 px display; lead 28 px; body 24–32 px; caption / badge 20–22 px (floor). Tabular numerals for every count.

## Layout

- Canvas 1920 × 1080, content padding 100 px left/right, title at top 64 px, footer 40 px from bottom with a 1 px hairline.
- Cards: white, 2 px hairline, 16 px radius (`--radius-card`), no shadow (Flat Card rule). Pills 999 px.
- Diagrams: inline SVG only, no external assets (AC14).

## Fixed components

### Title

```tsx
const Title = ({ children }: { children: React.ReactNode }) => (
  <h1 style={{ margin: 0, fontFamily: '"Barlow Condensed", "Arial Narrow", sans-serif', fontSize: 64, fontWeight: 800, lineHeight: 1.1, textTransform: 'uppercase', color: '#101010' }}>
    {children}
  </h1>
);
```

### Footer

```tsx
import { useSlidePageNumber } from '@open-slide/core';

const Footer = () => {
  const { current, total } = useSlidePageNumber();
  return (
    <div style={{ position: 'absolute', left: 100, right: 100, bottom: 40, display: 'flex', justifyContent: 'space-between', fontSize: 22, color: '#5c5c5c', borderTop: '1px solid #e8e8e8', paddingTop: 12 }}>
      <span>LastMile · lastmile-br@264e77f</span>
      <span style={{ fontVariantNumeric: 'tabular-nums' }}>{current} / {total}</span>
    </div>
  );
};
```

### Evidence badges (ClassBadge, DomainTag, EvidenceRef)

Every number or claim carries one ClassBadge (exactly one of the 7 classes, equal to `registry.yaml`), one DomainTag, and the EvidenceRef id. App-harness numbers use ids `EV-EVAL-<B01|B02|B03>-<pass|exact|abstain|block|falseanswer|pii|p50|branches>-<all|dev|heldout>`, class MEASURED (GS-APP reviewed 2026-12-14; no "provisório"), values copied exactly from `evaluation/results/summary.json`.

```tsx
type EvidenceClass = 'IMPLEMENTED' | 'VERIFIED' | 'MEASURED' | 'RESEARCH' | 'SIMULATED' | 'PROPOSED' | 'UNVERIFIED';
type Domain = 'APP' | 'RESEARCH' | 'DATASET' | 'EVAL' | 'V2';
const mono = 'ui-monospace, "Cascadia Mono", Consolas, "Liberation Mono", monospace';

const CLASS_STYLE: Record<EvidenceClass, React.CSSProperties> = {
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
```

Classes are told apart by fill and border style (solid / outline / dashed / dotted), not hue, so they survive grayscale print. The `data-*` attributes let AC05/AC06 scripts grep rendered output.

## Motion

- Philosophy: **subtle** — reveal order carries meaning (presenter-controlled `<Steps>`), motion only confirms it. Ease `cubic-bezier(0.16, 1, 0.3, 1)` (`--ease-out`), 200–600 ms. Gate keyframes on `[data-osd-step="revealed"]` and zero them under `prefers-reduced-motion` (AC15).

```css
@keyframes draw { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } } /* path with pathLength=1, dasharray 1 */
@keyframes pop  { from { opacity: 0; transform: scale(0.6); } to { opacity: 1; transform: scale(1); } }
@keyframes bar  { from { transform: scaleX(0); } to { transform: scaleX(1); } }
```

## Aesthetic

Operate register of the iFood Entregador app moved onto a projector: white field, ink type, hairline flat cards, one red thing at a time (a block, a focus). Editorial and restrained. No gradients, no shadows, no dark mode, no emoji, no red or green on evidence badges, no eyebrow labels above titles.

## Example usage

See `themes/lastmile-ifood.demo.tsx` and the pilot `slides/s09-guardrails/index.tsx`.
