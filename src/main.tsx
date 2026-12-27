import { StrictMode, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/gabarito'; import '@fontsource-variable/dm-sans';
import '@fontsource/noto-sans-sinhala/sinhala-700.css'; import '@fontsource/noto-sans-tamil/tamil-700.css';
import './tokens.css'; import './css/base.css'; import './css/site.css'; import './css/kit.css';
import { FootLinks, Nav, Reveal } from './ui/Frame';
import { AuthSheet, type AuthState } from './ui/Auth';
import { Home } from './pages/Home'; import { Parent, Student, Tutor } from './pages/Roles'; import { Kit } from './pages/Kit';

const pages = { student: Student, tutor: Tutor, parent: Parent, 'design-system': Kit } as const;
type View = keyof typeof pages | 'home';
/** Old newtoz.com links such as ?landing=staff still land on the right page. */
const legacy: Record<string, View> = { student: 'student', staff: 'tutor', parent: 'parent' };
const viewOf = (): View => {
  const h = location.hash.slice(1);
  if (h in pages) return h as View;
  return (!h && legacy[new URLSearchParams(location.search).get('landing') ?? '']) || 'home';
};
const titles: Record<View, string> = { home: 'Newtoz', student: 'Newtoz for students', tutor: 'Newtoz for tutors', parent: 'Newtoz for parents', 'design-system': 'Newtoz design system' };
const saved = () => { try { return localStorage.getItem('lms_theme') === 'dark'; } catch { return false; } };

function App() {
  const [view, setView] = useState<View>(viewOf);
  const [auth, setAuth] = useState<AuthState | null>(null);
  const [dark, setDark] = useState(saved);
  useEffect(() => {
    const go = (e?: Event) => {
      const v = viewOf(); setView(v);
      requestAnimationFrame(() => requestAnimationFrame(() => {
        const el = v === 'home' && location.hash.length > 1 ? document.getElementById(location.hash.slice(1)) : null;
        if (el && el.id !== 'top') el.scrollIntoView({ behavior: e ? 'smooth' : 'instant' }); else scrollTo({ top: 0, behavior: 'instant' });
      }));
    };
    addEventListener('hashchange', go);
    if (location.hash) go();
    return () => removeEventListener('hashchange', go);
  }, []);
  useEffect(() => { document.title = titles[view]; }, [view]);
  useEffect(() => { document.documentElement.dataset.mode = dark ? 'dark' : 'light'; try { localStorage.setItem('lms_theme', dark ? 'dark' : 'light'); } catch { /* storage is optional */ } }, [dark]);
  const Page = view === 'home' ? Home : pages[view];
  return (<>
    <button type="button" className="skip" onClick={() => document.getElementById('main')?.focus()}>Skip to content</button>
    <div className="page"><Nav view={view} auth={setAuth} dark={dark} setDark={setDark} />
      <main id="main" tabIndex={-1} key={view}><Page auth={setAuth} /></main></div>
    <footer key={`f${view}`}><div className="page-end"><FootLinks auth={setAuth} /></div><Reveal view={view} auth={setAuth} /></footer>
    <AuthSheet state={auth} set={setAuth} />
  </>);
}
createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>);
