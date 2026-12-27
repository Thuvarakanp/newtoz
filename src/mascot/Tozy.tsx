import { useId } from 'react';
import { poses, type Pose, type PoseName } from './poses';
import './tozy.css';

interface Props { pose?: PoseName; className?: string; /** omit when the drawing is decorative */ title?: string; still?: boolean; }

const Limb = ({ d, w = 46, c = 'var(--tz-body)' }: { d: string; w?: number; c?: string }) => (
  <path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
);

/** Three round feathers fanned from the shoulder. The left wing mirrors it. */
const Wing = () => (
  <>
    <path fill="var(--tz-wing)" d="M286 322 C300 262 350 206 420 196 C446 192 460 216 446 236 C468 238 474 266 454 278 C468 290 462 314 440 316 C404 344 330 356 286 322Z" />
    <path fill="none" stroke="var(--tz-wing-shade)" strokeWidth="7" strokeLinecap="round" d="M446 236 C420 238 398 246 380 260 M454 278 C428 280 408 284 388 294" />
  </>
);

function Legs({ kind }: { kind: Pose['legs'] }) {
  const Toe = ({ x, y }: { x: number; y: number }) => (
    <g fill="var(--tz-nail)"><ellipse cx={x - 15} cy={y} rx="6" ry="7" /><ellipse cx={x} cy={y + 2} rx="6" ry="7" /><ellipse cx={x + 15} cy={y} rx="6" ry="7" /></g>
  );
  if (kind === 'sit') return (
    <g>{[164, 316].map(x => <g key={x}>
      <ellipse cx={x} cy="436" rx="41" ry="38" fill="var(--tz-body)" />
      <ellipse cx={x} cy="442" rx="20" ry="17" fill="var(--tz-light)" />
      <g fill="var(--tz-light)"><circle cx={x - 21} cy="419" r="6.5" /><circle cx={x} cy="412" r="6.5" /><circle cx={x + 21} cy="419" r="6.5" /></g>
    </g>)}</g>
  );
  const p = {
    stand: [[204, 404, 204, 446], [276, 404, 276, 446]],
    stride: [[206, 402, 188, 444], [276, 402, 300, 438]],
    fly: [[210, 398, 188, 432], [268, 400, 256, 440]],
    jump: [[202, 398, 172, 424], [278, 398, 308, 424]],
  }[kind];
  return <g>{p.map(([a, b, c, d], i) => <g key={i}><Limb w={60} d={`M${a} ${b} L${c} ${d}`} c={i && kind !== 'jump' && kind !== 'stand' ? 'var(--tz-shade)' : 'var(--tz-body)'} /><Toe x={c} y={d + 19} /></g>)}</g>;
}

function Eye({ x, kind }: { x: number; kind: Pose['eyes'] }) {
  if (kind === 'happy') return <path d={`M${x - 15} 186 Q${x} 164 ${x + 15} 186`} fill="none" stroke="var(--tz-ink)" strokeWidth="8" strokeLinecap="round" />;
  if (kind === 'down') return <path d={`M${x - 14} 180 Q${x} 196 ${x + 14} 180`} fill="none" stroke="var(--tz-ink)" strokeWidth="8" strokeLinecap="round" />;
  const [dx, dy] = { open: [4, -6], up: [4, -8], side: [6, -3], wide: [4, -6] }[kind];
  const shift = kind === 'up' ? [3, -4] : kind === 'side' ? [5, 0] : [0, 0];
  return (
    <g className="tz-eye">
      <ellipse cx={x + shift[0]} cy={180 + shift[1]} rx="14.5" ry="18" fill="var(--tz-ink)" />
      <circle cx={x + dx + shift[0]} cy={180 + dy + shift[1]} r="5.5" fill="#fff" />
      <circle cx={x - 5 + shift[0]} cy={188 + shift[1]} r="2.6" fill="#fff" />
    </g>
  );
}

function Prop({ kind }: { kind?: Pose['prop'] }) {
  switch (kind) {
    case 'openBook': return (
      <g transform="translate(240 384) scale(1.22) translate(-240 -384)" strokeLinejoin="round">
        <path d="M240 422 C210 406 172 402 146 408 L152 338 C184 332 214 338 240 354 C266 338 296 332 328 338 L334 408 C308 402 270 406 240 422Z" fill="var(--tz-prop)" stroke="var(--tz-prop)" strokeWidth="8" />
        <path d="M240 410 C214 396 184 392 158 396 L162 342 C188 338 216 344 240 358 C264 344 292 338 318 342 L322 396 C296 392 266 396 240 410Z" fill="var(--tz-paper)" />
        <path d="M240 358V410 M180 360q22 0 42 9 M179 376q22 0 42 9 M300 360q-22 0-42 9 M301 376q-22 0-42 9" fill="none" stroke="var(--tz-ear)" strokeWidth="5" strokeLinecap="round" />
      </g>);
    case 'closedBook': return (
      <g><rect x="196" y="318" width="88" height="106" rx="10" fill="var(--tz-prop)" /><path d="M210 318v106" stroke="var(--tz-ink)" strokeWidth="5" opacity=".35" /><circle cx="248" cy="358" r="15" fill="var(--tz-wing)" /></g>);
    case 'star': return (
      <path transform="translate(60 -118)" d="M364 178 L376 206 L406 209 L383 229 L390 259 L364 243 L338 259 L345 229 L322 209 L352 206Z" fill="var(--tz-prop)" stroke="var(--tz-prop)" strokeWidth="12" strokeLinejoin="round" />);
    case 'telescope': return (
      <g transform="rotate(-14 330 240)"><rect x="288" y="166" width="60" height="32" rx="8" fill="var(--tz-ink)" /><rect x="340" y="160" width="56" height="44" rx="9" fill="var(--tz-prop)" /><rect x="388" y="154" width="18" height="56" rx="8" fill="var(--tz-wing)" /></g>);
    case 'pencil': return (
      <g>
        <path d="M150 396 H330 L346 438 H134Z" fill="var(--tz-paper)" stroke="var(--tz-cap)" strokeWidth="7" strokeLinejoin="round" />
        <path d="M172 410h64M168 424h48" stroke="var(--tz-shade)" strokeWidth="6" strokeLinecap="round" />
        <g transform="rotate(34 318 392)"><rect x="309" y="318" width="18" height="86" rx="4" fill="var(--tz-prop)" /><path d="M309 402h18l-9 20z" fill="var(--tz-ink)" /></g>
      </g>);
    case 'thought': return (
      <g fill="var(--tz-prop)"><circle cx="352" cy="110" r="8" /><circle cx="374" cy="86" r="12" /><path d="M412 14a30 30 0 0 1 18 54c-6 5-7 9-7 14h-22c0-5-1-9-7-14a30 30 0 0 1 18-54Z" /><rect x="401" y="87" width="22" height="9" rx="4.5" fill="var(--tz-ink)" /></g>);
    default: return null;
  }
}

export function Tozy({ pose = 'welcoming', className = '', title, still }: Props) {
  const p: Pose = poses[pose];
  const id = useId().replace(/:/g, '');
  const w = p.wing ?? 0, ws = p.wingScale ?? 1.04;
  const arms = <><Limb d={p.armL} /><Limb d={p.armR} /></>;
  return (
    <svg viewBox="0 0 480 500" className={`tozy ${still ? 'is-still' : ''} ${className}`} role={title ? 'img' : undefined} aria-label={title} aria-hidden={title ? undefined : true}>
      <defs>
        <clipPath id={`${id}h`}><path d={HEAD} /></clipPath>
        <clipPath id={`${id}b`}><path d={BODY} /></clipPath>
      </defs>
      <g transform={`rotate(${p.tilt ?? 0} 240 300)`}>
        <g transform={`rotate(${-w} 286 322) translate(286 322) scale(${ws}) translate(-286 -322)`}><g className="tz-wing tz-wing-r"><Wing /></g></g>
        <g transform={`translate(480 0) scale(-1 1) rotate(${-w} 286 322) translate(286 322) scale(${ws}) translate(-286 -322)`}><g className="tz-wing tz-wing-l"><Wing /></g></g>
        {p.legs !== 'sit' && <Legs kind={p.legs} />}
        <path d={BODY} fill="var(--tz-body)" />
        <g clipPath={`url(#${id}b)`}>
          <path d="M150 250h180v62c-50 22-130 22-180 0z" fill="var(--tz-shade)" />
          <ellipse cx="240" cy="384" rx="56" ry="58" fill="var(--tz-light)" />
        </g>
        {p.legs === 'sit' && <Legs kind="sit" />}
        {!p.armsOver && arms}
        {p.prop !== 'telescope' && p.prop !== 'thought' && <Prop kind={p.prop} />}
        {p.armsOver && p.prop !== 'telescope' && arms}
        <g transform={`rotate(${p.headTilt ?? 0} 240 260)`}>
          <g className="tz-head">
            <g className="tz-ear tz-ear-l"><path d={EAR} fill="var(--tz-body)" /><path d={EAR_IN} fill="var(--tz-ear)" /></g>
            <g transform="translate(480 0) scale(-1 1)"><g className="tz-ear"><path d={EAR} fill="var(--tz-body)" /><path d={EAR_IN} fill="var(--tz-ear)" /></g></g>
            <path d={HEAD} fill="var(--tz-body)" />
            <g clipPath={`url(#${id}h)`}>
              <g fill="var(--tz-cheek)"><ellipse cx="166" cy="215" rx="17" ry="11" /><ellipse cx="314" cy="215" rx="17" ry="11" /></g>
            </g>
            <path d={p.mouth === 'small' ? 'M198 228 Q206 238 216 239' : 'M190 220 Q198 244 222 244 M290 220 Q282 244 258 244'} fill="none" stroke="var(--tz-ink)" strokeWidth="7" strokeLinecap="round" />
            <Eye x={186} kind={p.eyes} />{p.prop !== 'telescope' && <Eye x={294} kind={p.eyes} />}
            {p.prop === 'telescope' && <Prop kind="telescope" />}
            <g transform="translate(5 6)"><Limb d={p.trunk} w={37} c="var(--tz-shade)" /></g>
            <Limb d={p.trunk} w={37} />
            <path d="M229 220 Q240 226 251 220 M230 237 Q240 243 251 237" fill="none" stroke="var(--tz-shade)" strokeWidth="6" strokeLinecap="round" />
            <Cap />
          </g>
        </g>
        {p.armsOver && p.prop === 'telescope' && arms}
        {p.prop === 'thought' && <Prop kind="thought" />}
      </g>
    </svg>
  );
}

const HEAD = 'M240 84 C308 84 340 126 340 180 C340 234 300 262 240 262 C180 262 140 234 140 180 C140 126 172 84 240 84Z';
const BODY = 'M240 238 C300 238 328 300 328 352 C328 408 292 430 240 430 C188 430 152 408 152 352 C152 300 180 238 240 238Z';
const EAR = 'M168 122 C140 84 76 86 58 132 C42 176 66 232 112 236 C146 238 166 214 172 186Z';
const EAR_IN = 'M150 142 C130 112 92 114 80 144 C70 174 86 210 114 213 C136 214 150 198 154 180Z';

export const Cap = () => (
  <g transform="rotate(-6 240 90)">
    <path d="M190 74 V100 C206 114 274 114 290 100 V74Z" fill="var(--tz-cap-shade)" />
    <path d="M240 34 L326 68 L240 102 L154 68Z" fill="var(--tz-cap)" stroke="var(--tz-cap)" strokeWidth="10" strokeLinejoin="round" />
    <g className="tz-tassel"><path d="M240 67 L316 78 V108" fill="none" stroke="var(--tz-tassel)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" /><path d="M308 106h16l4 24h-24z" fill="var(--tz-tassel)" stroke="var(--tz-tassel)" strokeWidth="4" strokeLinejoin="round" /></g>
    <circle cx="240" cy="67" r="6" fill="var(--tz-tassel)" />
  </g>
);
