/** Scroll-led building blocks shared by every page. All of them settle into a plain layout when motion is reduced. */
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { motion, useAnimationFrame, useReducedMotion, useScroll, useTransform, type MotionStyle, type MotionValue } from 'framer-motion';
import { Scene, Shape, type SceneName, type ShapeName } from '../art/Scene';

/** Words settle into place one after another, once. */
export function Words({ text }: { text: string }) {
  const still = useReducedMotion();
  const w = text.split(' ');
  if (still) return <>{text}</>;
  return <motion.span initial="a" whileInView="b" viewport={{ once: true, margin: '0px 0px -12% 0px' }} transition={{ staggerChildren: 0.045 }}>{w.map((x, i) => (
    <span key={i}><motion.span className="word" variants={{ a: { opacity: 0.18, y: 16 }, b: { opacity: 1, y: 0 } }} transition={{ duration: 0.55, ease: [0.22, 0.8, 0.3, 1] }}>{x}</motion.span>{i < w.length - 1 ? ' ' : ''}</span>))}</motion.span>;
}

export interface Panel { tone: 'turquoise' | 'yellow' | 'mint' | 'night' | 'coral'; big?: string; title?: string; text: string; scene: SceneName }
function PanelRow({ p, i, n, prog }: { p: Panel; i: number; n: number; prog: MotionValue<number> }) {
  const still = useReducedMotion();
  const scale = useTransform(prog, [i / n, Math.min(1, (i + 1.6) / n)], [1, i === n - 1 || still ? 1 : 0.9]);
  return (
    <motion.article className={`pair tone-${p.tone}`} style={{ scale, zIndex: i }}>
      <div className="panel">{p.tone === 'night' && <Corners />}<div className="panel-in">{p.big && <h3 className="panel-big">{p.big}</h3>}{p.title && <h3 className="panel-title"><Words text={p.title} /></h3>}<p>{p.text}</p></div><span className="fleck f1" /><span className="fleck f2" /><span className="fleck f3" /></div>
      <Scene name={p.scene} />
    </motion.article>);
}
export const Corners = ({ c = 'var(--teal)' }: { c?: string }) => <svg className="corners" viewBox="0 0 600 600" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0H210L0 170ZM600 600H390L600 430ZM600 0V110C600 200 520 170 540 90 548 50 556 20 560 0ZM0 600V490C0 400 80 430 60 510 52 550 44 580 40 600Z" fill={c} /></svg>;

/** Pairs of panels that pin and stack over each other as you scroll. */
export function Stack({ items, label }: { items: Panel[]; label: string }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  return <section ref={ref} className="stack-pin" aria-label={label}>{items.map((p, i) => <PanelRow key={i} p={p} i={i} n={items.length} prog={scrollYProgress} />)}</section>;
}

/** A row of pictures drifting along a shallow curve. */
export function Drift({ names, paused, onPause }: { names: SceneName[]; paused: boolean; onPause: () => void }) {
  const box = useRef<HTMLDivElement>(null);
  const x = useRef(0);
  const hover = useRef(false);
  const still = useReducedMotion();
  const place = () => {
    const el = box.current; if (!el) return;
    const kids = [...el.children] as HTMLElement[]; const w = kids[0].offsetWidth + 28, total = w * kids.length, W = el.offsetWidth;
    kids.forEach((k, i) => { const px = ((i * w - x.current) % total + total) % total - w; const t = (px + w / 2 - W / 2) / (W / 2); k.style.transform = `translate(${px}px,${(1 - t * t) * 56}px) rotate(${t * -4}deg)`; });
  };
  useAnimationFrame((_, d) => { if (still || paused || hover.current) return; x.current += Math.min(d, 50) * 0.045; place(); });
  useEffect(() => { place(); addEventListener('resize', place); return () => removeEventListener('resize', place); }, []);
  return (<div className="drift-wrap"><div className="drift" ref={box} aria-hidden="true" onPointerEnter={() => { hover.current = true; }} onPointerLeave={() => { hover.current = false; }}>{[...names, ...names].map((n, i) => <Scene key={i} name={n} />)}</div>
    {!still && <button type="button" className="drift-stop" onClick={onPause}>{paused ? 'Play motion' : 'Pause motion'}</button>}</div>);
}

export interface Tile { tag: string; title: string; text: string; scene: SceneName; shape: ShapeName; c: string }
/** A shape grows to fill the screen, then picture cards rise past a pinned headline. */
export function Bloom({ title, items, tone = 'teal', children }: { title: string; items: Tile[]; tone?: 'teal' | 'night'; children?: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 95%', 'start -5%'] });
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.16, 0.8, 3.1]);
  const rotate = useTransform(scrollYProgress, [0, 1], [-40, 20]);
  const y = useTransform(scrollYProgress, [0, 1], ['-30%', '0%']);
  const op = useTransform(scrollYProgress, [0.45, 0.8], [0, 1]);
  /** Narrow screens have no room beside the headline, so CSS uses this to fade it before the cards cover it. */
  const cards = useRef<HTMLUListElement>(null);
  const { scrollYProgress: rise } = useScroll({ target: cards, offset: ['start 85%', 'start 45%'] });
  const away = useTransform(rise, [0, 1], [1, 0]);
  return (
    <section className={`bloom bloom-${tone} ${still ? 'bloom-still' : ''}`} ref={ref}>
      <div className="bloom-stage">
        {!still && <motion.svg className="bloom-blob" viewBox="0 0 100 100" style={{ scale, rotate, y }} aria-hidden="true"><path d="M52 3C76 0 97 22 96 50 97 78 74 99 47 96 20 97 2 74 5 46 6 20 28 4 52 3Z" /></motion.svg>}
        <motion.div className="bloom-say" style={still ? undefined : { opacity: op, '--away': away } as MotionStyle}><div className="bloom-fade"><h2>{title}</h2>{children}</div></motion.div>
      </div>
      <ul className="bloom-cards" ref={cards}>{items.map(t => <li key={t.title}><BloomCard t={t} /></li>)}</ul>
    </section>);
}
function BloomCard({ t }: { t: Tile }) {
  const [on, setOn] = useState(false);
  return (
    <div className={`tile ${on ? 'is-open' : ''}`}>
      <Scene name={t.scene} /><span className="tag">{t.tag}</span>
      <div className="tile-label"><h3><button type="button" aria-expanded={on} onClick={() => setOn(!on)}><Shape k={t.shape} c={t.c} /><span>{t.title}</span><i aria-hidden="true" /></button></h3><div className="tile-more" inert={!on}><p>{t.text}</p></div></div>
    </div>);
}

/** A ruled list where the active row opens a picture between its title and its text. */
export function Rows({ items }: { items: { t: string; d: string; scene: SceneName; shape: ShapeName; c: string }[] }) {
  const [on, setOn] = useState(0);
  return <ol className="rows">{items.map((r, i) => (
    <li key={i} className={on === i ? 'is-on' : ''} onPointerEnter={() => setOn(i)}>
      <Shape k={r.shape} c={r.c} className="rows-shape" /><h3>{r.t}</h3><div className="rows-pic"><Scene name={r.scene} /></div><p>{r.d}</p></li>))}</ol>;
}
export const vars = (o: Record<string, string>) => o as CSSProperties;
