import type { Page, SlideMeta } from '@open-slide/core';
import { motion, useReducedMotion } from 'motion/react';
import { useRef, useState, type CSSProperties } from 'react';
import { appendix } from './assets/appendix.json';
import { evidence } from './assets/evidence.json';
import * as s01 from '../s01-purpose';
import * as s02 from '../s02-research';
import * as s03 from '../s03-decisions';
import * as s04 from '../s04-architecture';
import * as s05 from '../s05-data-lineage';
import * as s06 from '../s06-ai-swe-workflow';
import * as s07 from '../s07-skills-contribution';
import * as s08 from '../s08-ai-pipeline';
import * as s09 from '../s09-guardrails';
import * as s10 from '../s10-eval-architecture';
import * as s11 from '../s11-benchmarks';
import * as s12 from '../s12-business-eval';
import * as s13 from '../s13-lessons';
import * as s14 from '../s14-live-demo';

const scenes = [
  { module: s01, chapter: "Contexto e definição do problema", topics: ["A01", "A02"] },
  { module: s02, chapter: "Contexto e definição do problema", topics: ["A01", "A02", "A05"] },
  { module: s03, chapter: "Abordagem e solução técnica", topics: ["A08", "A09", "A10"] },
  { module: s04, chapter: "Abordagem e solução técnica", topics: ["A06", "A07", "A08"] },
  { module: s05, chapter: "Abordagem e solução técnica", topics: ["A03", "A04", "A05"] },
  { module: s06, chapter: "Implementação e desafios", topics: ["A19", "A21"] },
  { module: s07, chapter: "Implementação e desafios", topics: ["A18", "A19", "A21"] },
  { module: s08, chapter: "Implementação e desafios", topics: ["A09", "A10", "A11"] },
  { module: s09, chapter: "Implementação e desafios", topics: ["A12", "A13", "A17"] },
  { module: s10, chapter: "Métricas e resultados", topics: ["A14", "A15"] },
  { module: s11, chapter: "Métricas e resultados", topics: ["A15", "A16", "A17"] },
  { module: s12, chapter: "Métricas e resultados", topics: ["A05", "A15"] },
  { module: s13, chapter: "Aprendizados e próximos passos", topics: ["A21", "A22"] },
  { module: s14, chapter: "Aprendizados e próximos passos", topics: ["A07"] },
];

const dialogCss = `
.lastmile-tools {
  position: absolute; right: 52px; bottom: 30px; z-index: 8; font: 600 20px system-ui;
}
.lastmile-tools button, .lastmile-appendix button {
  font: inherit; cursor: pointer; color: #fff; background: #22242c;
  border: 1px solid #777c8b; border-radius: 10px; padding: 10px 16px;
}
.lastmile-tools button:focus-visible, .lastmile-appendix button:focus-visible {
  outline: 3px solid #fff; outline-offset: 4px;
}
.lastmile-appendix {
  width: min(1550px, 88vw); max-height: 85vh; box-sizing: border-box; overflow: auto;
  border-radius: 22px; border: 2px solid #727780; background: #11131b; color: #fff;
  padding: clamp(22px, 4vw, 58px); font: clamp(16px, 1.7vw, 28px)/1.55 system-ui;
}
.lastmile-appendix::backdrop { background: rgba(0,0,0,.78); }
.lastmile-appendix header { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; }
.lastmile-appendix h1 { margin: 0 0 .5em; font-size: 1.65em; }
.lastmile-appendix h2 { margin: 1em 0 .35em; font-size: 1.3em; }
.lastmile-appendix nav { display: flex; flex-wrap: wrap; gap: 8px; }
.lastmile-appendix button[aria-pressed="true"] { border-color: #ff5b68; }
.lastmile-appendix ul { padding-left: 1.2em; }
.lastmile-appendix li { margin-bottom: .4em; }
.lastmile-appendix code { overflow-wrap: anywhere; }
`;

function withAppendix(scene: (typeof scenes)[number], Scene: Page, sceneId: string): Page {
  const topics = [...scene.topics, 'A20', 'A23'];
  return function LastMilePage() {
    const dialog = useRef<HTMLDialogElement>(null);
    const trigger = useRef<HTMLButtonElement>(null);
    const [section, setSection] = useState(topics[0]);
    const [showAll, setShowAll] = useState(false);
    const reduced = useReducedMotion();
    const current = appendix.find(entry => entry.id === section);
    const tokens = scene.module.design;
    const style = {
      position: 'relative', width: '100%', height: '100%',
      '--osd-bg': tokens.palette.bg, '--osd-text': tokens.palette.text,
      '--osd-accent': tokens.palette.accent, '--osd-font-display': tokens.fonts.display,
      '--osd-font-body': tokens.fonts.body, '--osd-size-hero': `${tokens.typeScale.hero}px`,
      '--osd-size-body': `${tokens.typeScale.body}px`, '--osd-radius': `${tokens.radius}px`,
    } as CSSProperties;
    return (
      <div style={style} data-lastmile-scene={sceneId}>
        <Scene />
        <style>{dialogCss}</style>
        <div className="lastmile-tools">
          <button type="button" ref={trigger} aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>
            Apêndice técnico
          </button>
        </div>
        <dialog className="lastmile-appendix" aria-label="Apêndice técnico" ref={dialog}
          onClose={() => trigger.current?.focus()} onKeyDown={event => event.stopPropagation()}>
          <header>
            <h1>Apêndice técnico</h1>
            <button type="button" onClick={() => dialog.current?.close()}>Voltar à cena {sceneId}</button>
          </header>
          <p>{scene.chapter} · {sceneId}</p>
          <nav aria-label="Seções do apêndice">
            {appendix.filter(item => showAll || topics.includes(item.id)).map(item => (
              <button type="button" key={item.id} aria-pressed={section === item.id} onClick={() => setSection(item.id)}>
                {item.title}
              </button>
            ))}
            <button type="button" aria-expanded={showAll} onClick={() => setShowAll(!showAll)}>
              {showAll ? 'Seções da cena' : 'Todas as seções'}
            </button>
          </nav>
          {current && (
            <motion.section key={current.id} initial={reduced ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduced ? 0 : 0.22 }}>
              <h2>{current.title}</h2>
              <ul>{current.points.map(point => <li key={point}>{point}</li>)}</ul>
              {current.id === 'A20' && (
                <ul>
                  {evidence.filter(entry => entry.scenes.includes(sceneId)).map(entry => (
                    <li key={entry.id}><code>{entry.id}</code> · {entry.class} · {entry.claim}
                      <br /><small><code>{entry.repo}@{entry.commit} · {entry.locator}</code></small></li>
                  ))}
                </ul>
              )}
            </motion.section>
          )}
        </dialog>
      </div>
    );
  };
}

export const meta: SlideMeta = {
  title: 'LastMile BR · Caso técnico interativo v2',
  createdAt: '2026-12-14T16:00:07.745Z',
};

export const notes = scenes.flatMap(scene => scene.module.default.map((_, page) => scene.module.notes[page]));
export default scenes.flatMap((scene, index) => {
  const sceneId = `S${String(index + 1).padStart(2, '0')}`;
  return scene.module.default.map(Page => withAppendix(scene, Page, sceneId));
});
