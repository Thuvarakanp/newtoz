import { StrictMode, useEffect, useState, type ComponentType } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/gabarito'; import '@fontsource-variable/dm-sans';
import '@fontsource/noto-sans-sinhala/sinhala-700.css'; import '@fontsource/noto-sans-tamil/tamil-700.css';
import './tokens.css'; import './css/base.css'; import './css/site.css'; import './css/kit.css';
import { FootLinks, Nav, Reveal } from './ui/Frame';
import { AuthSheet, type AuthState } from './ui/Auth';
import { Home } from './pages/Home'; import { Parent, Student, Tutor } from './pages/Roles'; import { Kit } from './pages/Kit'; import { Missing } from './pages/Missing';
import type { View } from './routes'; import { useRoute } from './ui/router';

const pages: Record<View, ComponentType<{ auth: (s: AuthState) => void }>> = { home: Home, student: Student, tutor: Tutor, parent: Parent, 'design-system': Kit, missing: Missing };
const saved = () => { try { return localStorage.getItem('lms_theme') === 'dark'; } catch { return false; } };

function App() {
  const view = useRoute();
  const [auth, setAuth] = useState<AuthState | null>(null);
  const [dark, setDark] = useState(saved);
  useEffect(() => { document.documentElement.dataset.mode = dark ? 'dark' : 'light'; try { localStorage.setItem('lms_theme', dark ? 'dark' : 'light'); } catch { /* storage is optional */ } }, [dark]);
  const Page = pages[view];
  return (<>
    <button type="button" className="skip" onClick={() => document.getElementById('main')?.focus()}>Skip to content</button>
    <div className="page"><Nav view={view} auth={setAuth} dark={dark} setDark={setDark} />
      <main id="main" tabIndex={-1} key={view}><Page auth={setAuth} /></main></div>
    <footer key={`f${view}`}><div className="page-end"><FootLinks auth={setAuth} /></div><Reveal view={view} auth={setAuth} /></footer>
    <AuthSheet state={auth} set={setAuth} />
  </>);
}
createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>);
