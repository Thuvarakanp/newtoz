/** Illustrated scenes that fill a rounded frame, the way a photograph would.
 *  To use a real photo instead, pass `photo` and `alt`. */
import { Tozy } from '../mascot/Tozy';
import type { PoseName } from '../mascot/poses';

const books = (x: number, y: number, list: [number, number, string][]) => {
  let cx = x;
  return list.map(([w, h, c], i) => { const r = <g key={i}><rect x={cx} y={y - h} width={w} height={h} rx="5" fill={c} /><rect x={cx} y={y - h + 16} width={w} height="7" fill="#04383d" opacity=".16" /></g>; cx += w + 4; return r; });
};
const T = '#2fdaba', A = '#94e7df', M = '#c7f4f2', D = '#075e63', N = '#04383d', C = '#fff9ee', Y = '#ffd66b', R = '#ff7f66';
const cloud = (x: number, y: number, s: number, f = '#fff') => <path transform={`translate(${x} ${y}) scale(${s})`} fill={f} d="M52 130a42 42 0 0 1-4-84 62 62 0 0 1 112-22 50 50 0 0 1 82 26 41 41 0 0 1 28 80z" />;
const row = (y: number, seed: number) => {
  const cs = [R, Y, T, C, A, '#17b89a', '#eeb63a']; const out: [number, number, string][] = [];
  for (let i = 0, w = 0; w < 790; i++) { const n = (i * 7 + seed * 5) % 11; const bw = 26 + (n % 4) * 9; out.push([bw, 92 + (n % 5) * 13, cs[(i * 3 + seed) % 7]]); w += bw + 4; }
  return <>{books(8, y, out)}<rect x="0" y={y} width="800" height="18" fill="#04454a" /></>;
};

const scenes = {
  desk: { pose: 'studying', w: 62, x: 19, y: 0, back: <>
    <rect width="800" height="600" fill={D} /><rect x="70" y="60" width="250" height="280" rx="125" fill={N} /><circle cx="235" cy="150" r="34" fill={Y} /><circle cx="250" cy="140" r="30" fill={N} /><g fill={C}><circle cx="130" cy="180" r="4" /><circle cx="170" cy="110" r="5" /><circle cx="205" cy="250" r="4" /><circle cx="120" cy="260" r="5" /></g><path d="M195 60v280M70 210h250" stroke={T} strokeWidth="10" /><rect x="70" y="60" width="250" height="280" rx="125" fill="none" stroke={T} strokeWidth="12" />
    <path d="M590 500 L520 210 H770 L800 500Z" fill={Y} opacity=".2" /><path d="M560 210h180l-34-96H594z" fill={R} /><path d="M650 114V60" stroke={R} strokeWidth="10" strokeLinecap="round" /><rect y="500" width="800" height="100" fill={R} /><rect y="500" width="800" height="16" fill="#db5b43" />{books(50, 500, [[34, 120, Y], [42, 96, A], [30, 132, C]])}</>, front: null },
  class: { pose: 'pointing', w: 56, x: 6, y: -1, back: <>
    <rect width="800" height="600" fill={Y} /><rect x="300" y="70" width="450" height="300" rx="18" fill="#eeb63a" /><rect x="300" y="60" width="450" height="296" rx="18" fill={D} stroke={C} strokeWidth="14" /><path d="M360 290 L450 140 L540 290Z" fill="none" stroke={A} strokeWidth="10" strokeLinejoin="round" /><circle cx="640" cy="200" r="52" fill="none" stroke={Y} strokeWidth="10" /><path d="M640 200h52M590 300h110" stroke={C} strokeWidth="10" strokeLinecap="round" /><rect y="520" width="800" height="80" fill={R} /><g fill="#fff9ee"><rect x="560" y="440" width="180" height="22" rx="8" /><path d="M580 462h14v90h-14zM706 462h14v90h-14z" /></g>{books(600, 440, [[26, 74, T], [32, 58, R], [24, 82, N]])}</>, front: null },
  sky: { pose: 'flying', w: 66, x: 17, y: 5, back: <>
    <rect width="800" height="600" fill={T} /><circle cx="400" cy="300" r="235" fill={C} />{cloud(-60, 90, 1)}{cloud(590, 330, .95)}<path d="M0 600V500C160 420 320 440 460 500s240 40 340-20v120z" fill={D} /><path d="M80 110l24 6-16 16z" fill={R} /></>, front: null },
  library: { pose: 'reading', w: 60, x: 20, y: 0, back: <><rect width="800" height="600" fill={D} />{row(150, 1)}{row(320, 4)}{row(490, 2)}<rect y="508" width="800" height="92" fill={A} /><ellipse cx="400" cy="552" rx="330" ry="34" fill={T} /></>, front: null },
  papers: { pose: 'holding', w: 58, x: 4, y: -1, back: <>
    <rect width="800" height="600" fill={R} /><g transform="rotate(8 600 280)"><rect x="470" y="90" width="260" height="350" rx="14" fill="#db5b43" /><rect x="456" y="76" width="260" height="350" rx="14" fill={C} /><g stroke={A} strokeWidth="14" strokeLinecap="round"><path d="M500 130h110M500 190h170M500 240h150M500 290h170M500 340h90" /></g><path d="M610 350l24 24 46-60" fill="none" stroke={T} strokeWidth="18" strokeLinecap="round" strokeLinejoin="round" /></g><rect y="530" width="800" height="70" fill={N} /><g><rect x="500" y="500" width="250" height="30" rx="6" fill={Y} /><rect x="520" y="472" width="210" height="28" rx="6" fill={M} /></g></>, front: null },
  video: { pose: 'waving', w: 46, x: 27, y: 12, back: <>
    <rect width="800" height="600" fill={Y} /><path d="M60 600h680l-60-60H120z" fill="#eeb63a" /><rect x="110" y="60" width="580" height="440" rx="30" fill={N} /><rect x="136" y="86" width="528" height="370" rx="14" fill={A} /><path d="M136 456V360c90-50 180-40 270 0s180 30 258-20v116z" fill={T} /><rect x="110" y="500" width="580" height="34" rx="8" fill={D} /></>,
    front: <><rect x="166" y="424" width="468" height="12" rx="6" fill={C} /><rect x="166" y="424" width="190" height="12" rx="6" fill={R} /><circle cx="356" cy="430" r="15" fill={R} /><circle cx="600" cy="150" r="42" fill={C} /><path d="M588 128v44l36-22z" fill={R} /></> },
  help: { pose: 'thinking', w: 58, x: 5, y: -1, back: <>
    <rect width="800" height="600" fill={A} /><path d="M430 70h270a40 40 0 0 1 40 40v100a40 40 0 0 1-40 40H520l-60 50v-50h-30a40 40 0 0 1-40-40V110a40 40 0 0 1 40-40z" fill={C} /><g fill={T}><circle cx="490" cy="160" r="17" /><circle cx="565" cy="160" r="17" /><circle cx="640" cy="160" r="17" /></g><path d="M560 320h160a34 34 0 0 1 34 34v66a34 34 0 0 1-34 34v40l-50-40H560a34 34 0 0 1-34-34v-66a34 34 0 0 1 34-34z" fill={D} /><path d="M570 370h140M570 406h90" stroke={A} strokeWidth="13" strokeLinecap="round" /><rect y="536" width="800" height="64" fill={T} /></>, front: null },
  sports: { pose: 'celebrating', w: 60, x: 20, y: 0, back: <>
    <rect width="800" height="600" fill={T} />{cloud(30, 50, .7)}{cloud(560, 30, .8)}<g><path d="M0 330h800v70H0z" fill={D} />{Array.from({ length: 20 }, (_, i) => <circle key={i} cx={20 + i * 41} cy={332 + (i % 3) * 5} r="17" fill={[Y, R, C, A][i % 4]} />)}</g><rect y="392" width="800" height="208" fill={R} /><path d="M0 440h800M0 500h800M0 566h800" stroke={C} strokeWidth="7" /><g><path d="M640 330h90v30c0 40-18 62-45 62s-45-22-45-62z" fill={Y} /><path d="M642 344h-26c0 34 12 48 32 50M728 344h26c0 34-12 48-32 50" fill="none" stroke={Y} strokeWidth="11" /><rect x="674" y="418" width="22" height="26" fill="#eeb63a" /><rect x="646" y="442" width="78" height="18" rx="6" fill={N} /></g></>, front: null },
  home: { pose: 'welcoming', w: 60, x: 20, y: 0, back: <>
    <rect width="800" height="600" fill={M} /><path d="M120 600V250L400 60l280 190v350z" fill={R} /><path d="M80 270 400 50l320 220" fill="none" stroke={D} strokeWidth="34" strokeLinecap="round" strokeLinejoin="round" /><path d="M250 600V390a150 150 0 0 1 300 0v210z" fill={Y} /><g fill={C}><circle cx="400" cy="172" r="34" /></g><path d="M400 150v22l16 12" stroke={D} strokeWidth="8" fill="none" strokeLinecap="round" /><rect y="546" width="800" height="54" fill={T} /><g fill="#17b89a"><circle cx="70" cy="520" r="54" /><circle cx="740" cy="526" r="46" /></g></>, front: null },
  chat: { pose: 'pointing', w: 56, x: 4, y: -1, back: <>
    <rect width="800" height="600" fill={D} /><rect x="430" y="60" width="300" height="480" rx="40" fill={N} /><rect x="448" y="80" width="264" height="440" rx="24" fill={C} /><g><rect x="470" y="110" width="160" height="56" rx="20" fill={A} /><rect x="530" y="184" width="160" height="56" rx="20" fill={Y} /><rect x="470" y="258" width="190" height="84" rx="20" fill={A} /><rect x="560" y="360" width="130" height="56" rx="20" fill={R} /></g><path d="M490 138h110M550 212h110M490 288h140M490 314h90M582 388h80" stroke={N} strokeWidth="9" strokeLinecap="round" opacity=".5" /><rect y="540" width="800" height="60" fill={T} /></>, front: null },
} satisfies Record<string, { pose: PoseName; w: number; x: number; y: number; back: React.ReactNode; front: React.ReactNode }>;
export type SceneName = keyof typeof scenes;
export const sceneNames = Object.keys(scenes) as SceneName[];

export function Scene({ name, className = '', photo, alt = '' }: { name: SceneName; className?: string; photo?: string; alt?: string }) {
  if (photo) return <div className={`scene ${className}`}><img src={photo} alt={alt} loading="lazy" /></div>;
  const s = scenes[name];
  const vb = { viewBox: '0 0 800 600', preserveAspectRatio: 'xMidYMax slice', 'aria-hidden': true } as const;
  return (
    <div className={`scene scene-${name} ${className}`}>
      <div className="scene-in"><svg {...vb}>{s.back}</svg><div className="scene-tozy" style={{ width: `${s.w}%`, left: `${s.x}%`, bottom: `${s.y}%` }}><Tozy pose={s.pose} /></div>{s.front && <svg {...vb} className="scene-front">{s.front}</svg>}</div>
    </div>);
}

/** The shape family: every form is a piece of Tozy. */
export const shapes = {
  wing: 'M50 50C30 50 6 42 6 26S30 2 50 22C70 2 94 10 94 26S70 50 50 50C70 50 94 58 94 74S70 98 50 78C30 98 6 90 6 74S30 50 50 50Z',
  ear: 'M50 4C78 4 96 22 96 50S78 96 50 96 4 78 4 50 22 4 50 4Z',
  cap: 'M50 6Q56 6 62 10L92 40Q100 50 92 60L62 90Q50 100 38 90L8 60Q0 50 8 40L38 10Q44 6 50 6Z',
  book: 'M16 8H84Q96 8 96 20V34Q96 46 84 46 96 50 96 62V80Q96 92 84 92H16Q4 92 4 80V62Q4 50 16 46 4 46 4 34V20Q4 8 16 8Z',
  cloud: 'M28 88A24 24 0 0 1 16 44 26 26 0 0 1 52 18 28 28 0 0 1 86 44 24 24 0 0 1 76 88Z',
} as const;
export type ShapeName = keyof typeof shapes;
export const Shape = ({ k, c, className }: { k: ShapeName; c: string; className?: string }) => <svg viewBox="0 0 100 100" aria-hidden="true" className={className}><path d={shapes[k]} fill={c} /></svg>;
