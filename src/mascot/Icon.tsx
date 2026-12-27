/** Flat brand icon. `mono` paints the whole mark in currentColor for one-colour use. */
export function Icon({ mono = false, className, title }: { mono?: boolean; className?: string; title?: string }) {
  const c = mono
    ? { body: 'currentColor', wing: 'currentColor', cap: 'currentColor', cut: 'var(--icon-cut,#fff)', eye: 'var(--icon-cut,#fff)', tassel: 'currentColor' }
    : { body: '#2fdaba', wing: '#ffd66b', cap: 'var(--ic-cap,#075e63)', cut: '#c7f4f2', eye: '#172f32', tassel: '#ffd66b' };
  const side = (
    <>
      <path d="M60 84 C74 68 86 60 101 60 C110 60 112 69 106 73 C112 77 110 86 103 87 C100 98 80 102 62 94Z" fill={c.wing} />
      <circle cx="86" cy="45" r="18" fill={c.body} stroke={mono ? c.cut : 'none'} strokeWidth={mono ? 3 : 0} />
      {!mono && <circle cx="89" cy="46" r="10" fill={c.cut} />}
    </>);
  return (
    <svg viewBox="0 0 112 112" className={className} role={title ? 'img' : undefined} aria-label={title} aria-hidden={title ? undefined : true}>
      {side}<g transform="translate(112 0) scale(-1 1)">{side}</g>
      <path d="M36 82C36 66 76 66 76 82V97a7 7 0 0 1-7 7h-5a6 6 0 0 1-6-6h-4a6 6 0 0 1-6 6h-5a7 7 0 0 1-7-7z" fill={mono ? c.body : '#17b89a'} />
      <rect x="25" y="26" width="62" height="54" rx="27" fill={c.body} stroke={mono ? c.cut : 'none'} strokeWidth={mono ? 3 : 0} />
      <path d="M56 58 V80 Q56 88 65 87" fill="none" stroke={mono ? c.cut : '#17b89a'} strokeWidth="13" strokeLinecap="round" />
      <path d="M56 56 V79 Q56 86 64 85" fill="none" stroke={c.body} strokeWidth={mono ? 6 : 10} strokeLinecap="round" />
      <circle cx="40" cy="55" r="4.8" fill={c.eye} /><circle cx="72" cy="55" r="4.8" fill={c.eye} />
      <path d="M56 9 L83 21 L56 33 L29 21Z" fill={c.cap} stroke={mono ? c.cut : c.cap} strokeWidth="3" strokeLinejoin="round" />
      <path d="M81 22 V35" stroke={c.tassel} strokeWidth="4.5" strokeLinecap="round" />
    </svg>
  );
}
