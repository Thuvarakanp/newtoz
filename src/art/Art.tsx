/** Newtoz illustration kit: flat fields, one shade plane, round joins, no outlines. */
import type { SVGProps } from 'react';
type P = SVGProps<SVGSVGElement>;
const S = ({ vb, children, ...p }: P & { vb: string }) => <svg viewBox={vb} aria-hidden="true" focusable="false" {...p}>{children}</svg>;

export const Cloud = ({ tone = '#fff', shade = '#e3faf4', ...p }: P & { tone?: string; shade?: string }) => (
  <S vb="0 0 320 130" {...p}>
    <path fill={tone} d="M52 130a42 42 0 0 1-4-84 62 62 0 0 1 112-22 50 50 0 0 1 82 26 41 41 0 0 1 28 80z" />
    <path fill={shade} d="M52 130a42 42 0 0 1-40-54c30 30 80 26 104 10 30 26 84 20 104-2 24 18 54 22 76 8a42 42 0 0 1-26 38z" />
  </S>);
export const Plane = ({ c = '#fff', d = '#8beae0', ...p }: P & { c?: string; d?: string }) => (
  <S vb="0 0 120 96" {...p}><path d="M4 40 116 4 74 92 52 60z" fill={c} stroke={c} strokeWidth="6" strokeLinejoin="round" /><path d="M116 4 52 60l-4 28 14-14z" fill={d} stroke={d} strokeWidth="4" strokeLinejoin="round" /></S>);
export const Star = ({ c = 'var(--yellow)', ...p }: P & { c?: string }) => (
  <S vb="0 0 60 60" {...p}><path d="M30 6l7 15 17 2-12 12 3 17-15-8-15 8 3-17L6 23l17-2z" fill={c} stroke={c} strokeWidth="7" strokeLinejoin="round" /></S>);
export const Book = ({ c = 'var(--coral)', d = '#db5b43', ...p }: P & { c?: string; d?: string }) => (
  <S vb="0 0 170 130" {...p}>
    <path d="M8 34 104 8l54 66-96 34z" fill={c} stroke={c} strokeWidth="10" strokeLinejoin="round" />
    <path d="M10 44 62 108l96-32v14l-96 34L8 58z" fill="#fff9ee" /><path d="M8 34 62 108v16L4 54c-4-8 0-16 4-20z" fill={d} stroke={d} strokeWidth="6" strokeLinejoin="round" />
    <path d="M70 34l32-9" stroke="#fff9ee" strokeWidth="8" strokeLinecap="round" /></S>);
export const OpenBook = ({ c = 'var(--coral)', ...p }: P & { c?: string }) => (
  <S vb="0 0 220 130" {...p}><path d="M110 122C80 104 40 102 8 110V28c36-8 76-4 102 14 26-18 66-22 102-14v82c-32-8-72-6-102 12z" fill={c} stroke={c} strokeWidth="10" strokeLinejoin="round" />
    <path d="M110 106C82 90 50 88 22 94V20c30-6 64-2 88 16 24-18 58-22 88-16v74c-28-6-60-4-88 12z" fill="#fff9ee" /><path d="M110 38v64M42 42q28-2 50 10M42 62q28-2 50 10M178 42q-28-2-50 10M178 62q-28-2-50 10" fill="none" stroke="#8beae0" strokeWidth="6" strokeLinecap="round" /></S>);
export const Bulb = ({ c = 'var(--yellow)', d = '#eeb63a', ...p }: P & { c?: string; d?: string }) => (
  <S vb="0 0 90 120" {...p}><path d="M45 6a37 37 0 0 1 21 67c-6 5-7 9-7 15H31c0-6-1-10-7-15A37 37 0 0 1 45 6z" fill={c} /><path d="M35 58l10-12 10 12M45 48v36" fill="none" stroke={d} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /><rect x="29" y="92" width="32" height="9" rx="4.5" fill="var(--teal)" /><rect x="34" y="105" width="22" height="9" rx="4.5" fill="var(--teal)" /></S>);
export const Pencil = ({ c = 'var(--yellow)', d = '#eeb63a', ...p }: P & { c?: string; d?: string }) => (
  <S vb="0 0 200 60" {...p}><path d="M24 10h26v40H24a14 14 0 0 1-14-14V24a14 14 0 0 1 14-14z" fill="var(--coral)" /><path d="M46 10h100v40H46z" fill={c} /><path d="M46 36h100v14H46z" fill={d} /><path d="M146 10l44 20-44 20z" fill="#fff1d6" /><path d="M174 22.700l16 7.300-16 7.300z" fill="var(--ink)" /></S>);
export const Planet = (p: P) => (
  <S vb="0 0 180 140" {...p}><circle cx="90" cy="70" r="50" fill="var(--coral)" /><path d="M54 105a50 50 0 0 0 84-50c-10 34-44 56-84 50z" fill="#db5b43" /><path d="M46 52C4 66-2 88 22 94c34 8 104-10 136-34 22-18 10-32-22-26" fill="none" stroke="var(--yellow)" strokeWidth="10" strokeLinecap="round" /></S>);
export const Swirl = ({ c = 'var(--turquoise)', ...p }: P & { c?: string }) => (
  <S vb="0 0 120 120" {...p}><path d="M14 14v42c0 34 26 50 50 46s34-34 14-44-32 12-20 22" fill="none" stroke={c} strokeWidth="18" strokeLinecap="round" /></S>);
/** Section edges cut from the three-lobed wing and from soft hills. */
export const Edge = ({ kind = 'cloud', c, ...p }: P & { kind?: 'cloud' | 'hill' | 'dip'; c: string }) => (
  <svg viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true" className={`edge edge-${kind}`} {...p}><path fill={c} d={{
    cloud: 'M0 120V78c40-46 128-46 170-6 34-66 172-70 214 0 44-44 126-38 156 4 48-72 194-72 232 2 38-40 118-44 156 0 46-62 176-62 214 4 44-46 122-42 158 0 32-34 92-40 140-10v48z',
    hill: 'M0 120V70C240 4 470 0 720 44s500 52 720-20v96z',
    dip: 'M0 120V20c300 80 560 96 820 60s440-60 620-30v70z' }[kind]} /></svg>);
