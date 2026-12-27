import { useState } from 'react';
import { Button, Logo, Sheet } from './kit';
import { Tozy } from '../mascot/Tozy';
import { Words } from './motion';
import { Star, Cloud } from '../art/Art';
import { roleInfo, roles } from '../content';
import type { AuthState } from './Auth';

const links = [...roles.map(r => [`#${r}`, `${roleInfo[r].name}s`]), ['#how', 'How it works'], ['#questions', 'Questions']];
type Auth = (s: AuthState) => void;

export function Nav({ view, auth, dark, setDark }: { view: string; auth: Auth; dark: boolean; setDark: (d: boolean) => void }) {
  const [menu, setMenu] = useState(false);
  const role = roles.find(r => r === view) ?? 'student';
  const items = links.map(([h, t]) => <a key={h} href={h} aria-current={h === `#${view}` ? 'page' : undefined} onClick={() => setMenu(false)}>{t}</a>);
  const theme = <button type="button" className="round" aria-label={dark ? 'Use the light theme' : 'Use the dark theme'} onClick={() => setDark(!dark)}><svg viewBox="0 0 24 24" aria-hidden="true">{dark ? <path d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zM12 1v2M12 21v2M1 12h2M21 12h2M4.200 4.200l1.400 1.400M18.400 18.400l1.400 1.400M4.200 19.800l1.400-1.400M18.400 5.600l1.400-1.400" /> : <path d="M20 14A8.500 8.500 0 0 1 10 4a8.500 8.500 0 1 0 10 10z" />}</svg></button>;
  return (
    <header className="nav">
      <a href="#top" className="nav-home" aria-label="Newtoz home"><Logo /></a>
      <nav aria-label="Main" className="nav-links">
        <div className="nav-portals">{items.slice(0, roles.length)}</div>
        {items.slice(roles.length)}
      </nav>
      <div className="nav-end">{theme}
        <Button onClick={() => auth({ role, signup: false })}>Sign in<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16m-7-7 7 7-7 7" /></svg></Button>
        <button type="button" className="round nav-burger" aria-label="Open the menu" aria-expanded={menu} aria-haspopup="dialog" onClick={() => setMenu(true)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18" /></svg></button>
      </div>
      <Sheet open={menu} onClose={() => setMenu(false)} label="Menu" className="sheet-menu">
        <div className="auth-top"><Logo /><button type="button" className="round" aria-label="Close the menu" onClick={() => setMenu(false)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6 18 18M18 6 6 18" /></svg></button></div>
        <nav aria-label="Mobile">{items}</nav>
        <Button onClick={() => { setMenu(false); auth({ role, signup: true }); }}>{roleInfo[role].join}</Button>
        <Tozy pose="pointing" />
      </Sheet>
    </header>);
}

const closing = { student: 'Ready when you are', tutor: 'Your classroom is open', parent: 'Be part of the journey' };

/** The sheet that ends every page. It lifts away to show Tozy waiting underneath. */
export const FootLinks = ({ auth }: { auth: Auth }) => (
  <div className="foot wrap">
    <div className="foot-brand"><Logo /><p>Sri Lanka’s digital tuition and learning platform for students, tutors and parents.</p></div>
    <nav aria-label="Portals"><h2>Portals</h2>{roles.map(r => <a key={r} href={`#${r}`}>{roleInfo[r].name}s</a>)}</nav>
    <nav aria-label="Sign in"><h2>Sign in</h2>{roles.map(r => <button key={r} type="button" onClick={() => auth({ role: r, signup: false })}>{roleInfo[r].name}</button>)}</nav>
    <div><h2>Say hello</h2><a href="mailto:support@newtoz.com">support@newtoz.com</a><a href="https://www.instagram.com/newtozapp/" target="_blank" rel="noreferrer">Instagram</a><a href="#design-system">Design system</a></div>
  </div>);

export function Reveal({ view, auth }: { view: string; auth: Auth }) {
  const role = roles.find(r => r === view) ?? 'student';
  return (
    <section className="reveal">
      <Cloud className="rc rc1" /><Cloud className="rc rc2" /><Star className="rc rc3" /><Star className="rc rc4" c="#fff9ee" />
      <h2><Words text={closing[view as keyof typeof closing] ?? 'Together for a smarter tomorrow'} /></h2>
      <Button onClick={() => auth({ role, signup: true })}>{roleInfo[role].join}</Button>
      <Tozy pose="flying" />
      <p>© 2026 Newtoz. All rights reserved.</p>
    </section>);
}
