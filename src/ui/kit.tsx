import { useEffect, useId, useRef, useState, type AnchorHTMLAttributes, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Icon } from '../mascot/Icon';

type Look = 'solid' | 'line' | 'sun';
type BtnProps = { look?: Look; busy?: boolean } & ButtonHTMLAttributes<HTMLButtonElement>;
export const Button = ({ look = 'solid', busy, children, className = '', ...p }: BtnProps) => (
  <button type="button" className={`btn btn-${look} ${className}`} aria-busy={busy || undefined} {...p}><span>{busy ? 'One moment…' : children}</span></button>);
export const LinkButton = ({ look = 'solid', children, className = '', ...p }: { look?: Look } & AnchorHTMLAttributes<HTMLAnchorElement>) => (
  <a className={`btn btn-${look} ${className}`} {...p}><span>{children}</span></a>);

export const Logo = ({ mono }: { mono?: boolean }) => (
  <span className="logo"><Icon mono={mono} /><span>Newtoz</span></span>);

/** Moves content up a little as it arrives. Text is never hidden, so it reads without motion or script. */
export function Rise({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const still = useReducedMotion();
  return <motion.div className={className} initial={still ? false : { y: 36 }} whileInView={{ y: 0 }} viewport={{ once: true, margin: '0px 0px -8% 0px' }} transition={{ duration: 0.7, delay, ease: [0.22, 0.8, 0.3, 1] }}>{children}</motion.div>;
}

export function Accordion({ items }: { items: string[][] }) {
  const [open, setOpen] = useState(0);
  const id = useId();
  return (
    <div className="acc">{items.map(([q, a], i) => (
      <div key={q} className={open === i ? 'acc-item is-open' : 'acc-item'}>
        <h3><button type="button" id={`${id}q${i}`} aria-expanded={open === i} aria-controls={`${id}a${i}`} onClick={() => setOpen(open === i ? -1 : i)}>
          <span>{q}</span>
          <svg viewBox="0 0 40 40" aria-hidden="true"><path d="M8 14 Q20 34 32 14" /></svg>
        </button></h3>
        <div id={`${id}a${i}`} role="region" aria-labelledby={`${id}q${i}`} className="acc-body" inert={open !== i}><div><p>{a}</p></div></div>
      </div>))}
    </div>);
}

/** Tabs drawn as one track with a sliding marker. Arrow keys move between them. */
export function Switch<T extends string>({ label, value, options, onChange }: { label: string; value: T; options: { v: T; t: string }[]; onChange: (v: T) => void }) {
  const id = useId();
  const ref = useRef<HTMLDivElement>(null);
  const move = (d: number) => {
    const i = (options.findIndex(o => o.v === value) + d + options.length) % options.length;
    onChange(options[i].v);
    (ref.current?.children[i] as HTMLElement | undefined)?.focus();
  };
  return (
    <div className="switch" role="radiogroup" aria-label={label} ref={ref} onKeyDown={e => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); move(1); }
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); move(-1); }
    }}>{options.map(o => (
      <button key={o.v} type="button" role="radio" aria-checked={o.v === value} tabIndex={o.v === value ? 0 : -1} onClick={() => onChange(o.v)}>
        {o.v === value && <motion.i layoutId={id} transition={{ duration: 0.35, ease: [0.22, 0.8, 0.3, 1] }} />}<span>{o.t}</span>
      </button>))}
    </div>);
}

export interface FieldProps { name: string; label: string; type?: string; hint?: string; options?: string[]; optional?: boolean; error?: string; autoComplete?: string; wide?: boolean; defaultValue?: string }
export function Field({ name, label, type = 'text', hint, options, optional, error, autoComplete, wide, defaultValue }: FieldProps) {
  const id = useId();
  const [show, setShow] = useState(false);
  const desc = error ? `${id}e` : hint ? `${id}h` : undefined;
  const shared = { id, name, 'aria-invalid': error ? true : undefined, 'aria-describedby': desc, defaultValue } as const;
  return (
    <div className={`field ${error ? 'has-error' : ''} ${wide ? 'is-wide' : ''}`}>
      <label htmlFor={id}>{label}{optional && <small> (optional)</small>}</label>
      <div className="field-box">
        {options
          ? <select {...shared}><option value="">Choose one</option>{options.map(o => <option key={o}>{o}</option>)}</select>
          : <input {...shared} type={type === 'password' && show ? 'text' : type} autoComplete={autoComplete} />}
        {type === 'password' && <button type="button" className="field-eye" aria-pressed={show} onClick={() => setShow(!show)}>{show ? 'Hide' : 'Show'}</button>}
      </div>
      {error ? <p id={`${id}e`} className="field-error">{error}</p> : hint ? <p id={`${id}h`} className="field-hint">{hint}</p> : null}
    </div>);
}

/** A native modal dialog: the browser traps focus and handles Escape. Only a press that starts on the backdrop closes it. */
export function Sheet({ open, onClose, label, className, children }: { open: boolean; onClose: () => void; label: string; className: string; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
    document.documentElement.style.overflow = open ? 'hidden' : '';
    return () => { document.documentElement.style.overflow = ''; };
  }, [open]);
  return <dialog ref={ref} aria-label={label} className={`sheet ${className}`} onClose={onClose} onPointerDown={e => { const r = e.currentTarget.getBoundingClientRect(); if (e.target === ref.current && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)) onClose(); }}>{open && children}</dialog>;
}
