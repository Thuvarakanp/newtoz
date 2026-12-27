import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Accordion, Button, LinkButton, Switch } from '../ui/kit';
import { Bloom, Drift, Rows, Stack, Words, type Panel, type Tile } from '../ui/motion';
import { Tozy } from '../mascot/Tozy';
import { Shape, type SceneName, type ShapeName } from '../art/Scene';
import { Book, Cloud, Pencil, Plane, Star } from '../art/Art';
import { faqs, journeys, roleInfo, roles, shelf, type Role } from '../content';
import type { PoseName } from '../mascot/poses';
import { TryIt, type Auth } from './parts';

/** Tozy's face in a round window; the pose changes every few seconds. */
const faces: [PoseName, string][] = [['welcoming', '#ffd66b'], ['waving', '#ff7f66'], ['thinking', '#c7f4f2']];
export function Face() {
  const [i, setI] = useState(0);
  const still = useReducedMotion();
  useEffect(() => { if (still) return; const t = setInterval(() => { if (document.documentElement.dataset.still !== 'on') setI(n => (n + 1) % faces.length); }, 2600); return () => clearInterval(t); }, [still]);
  return <span className="ink ink-face" aria-hidden="true" style={{ background: faces[i][1] }}><Tozy pose={faces[i][0]} /></span>;
}
export const Ink = ({ k, c, spin }: { k: ShapeName; c: string; spin?: boolean }) => <span className={`ink ${spin ? 'ink-spin' : 'ink-tilt'}`} aria-hidden="true"><Shape k={k} c={c} /></span>;

const facts: Panel[] = [
  { tone: 'turquoise', big: '15 minutes', text: 'is all a lesson takes. Every chapter comes in small pieces, with a summary at the end.', scene: 'desk' },
  { tone: 'yellow', big: '1 to 13', text: 'Every school grade is covered, following the national curriculum.', scene: 'class' },
  { tone: 'mint', big: '3 languages', text: 'Learn in English, Sinhala or Tamil, whichever one you think in.', scene: 'sky' },
  { tone: 'night', title: 'Because tuition shouldn’t live in group chats and paper receipts', text: 'Newtoz keeps students, tutors and parents in one place.', scene: 'chat' },
];
const look: [SceneName, ShapeName, string][] = [['papers', 'book', '#ff7f66'], ['video', 'ear', '#ffc53d'], ['library', 'wing', '#2fdaba'], ['help', 'cloud', '#35c4d2'], ['sports', 'cap', '#ff7f66']];
export const tiles: Tile[] = shelf.map((s, i) => ({ tag: s.k, title: s.t, text: s.d, scene: look[i][0], shape: look[i][1], c: look[i][2] }));
const stepLook: Record<Role, SceneName[]> = { student: ['home', 'desk', 'help', 'sports'], tutor: ['home', 'papers', 'class', 'library'], parent: ['home', 'chat', 'library', 'help'] };
const stepShape: [ShapeName, string][] = [['book', '#2fdaba'], ['wing', '#ffd66b'], ['ear', '#94e7df'], ['cap', '#ff7f66']];
const cards: Record<Role, { pose: PoseName; c: string }> = { student: { pose: 'studying', c: '#c7f4f2' }, tutor: { pose: 'pointing', c: '#ffe7a6' }, parent: { pose: 'welcoming', c: '#ffd9d0' } };

function Hero({ auth }: { auth: Auth }) {
  const still = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 700], [0, still ? 0 : -170]);
  const x = useTransform(scrollY, [0, 700], [0, still ? 0 : 60]);
  const r = useTransform(scrollY, [0, 700], [0, still ? 0 : 9]);
  const back = useTransform(scrollY, [0, 700], [0, still ? 0 : 70]);
  return (
    <section className="hero"><div className="hero-in">
      <svg className="hero-arc" viewBox="0 0 1280 620" aria-hidden="true"><path d="M70 150C250 170 200 470 300 520S420 60 760 40s400 150 390 300" /></svg>
      <span className="hero-word w1" aria-hidden="true">Read</span><span className="hero-word w2" aria-hidden="true">Practise</span><span className="hero-word w3" aria-hidden="true">Fly</span>
      <motion.div className="hero-bits" style={{ y: back }} aria-hidden="true"><Book className="hb hb1" /><Pencil className="hb hb2" /><Star className="hb hb3" /><Plane className="hb hb4" c="#94e7df" d="#2fdaba" /></motion.div>
      <h1>Shape <span className="nb">your <Face /></span> bright <span className="nb">future, <Ink k="wing" c="#ffd66b" spin /></span> one small <span className="nb"><Ink k="book" c="#ff7f66" /> lesson</span> at a time</h1>
      <p className="lead">Lessons, past papers, tests and tuition in one place, for students, tutors and parents across Sri Lanka.</p>
      <div className="row"><Button onClick={() => auth({ role: 'student', signup: true })}>Join as a student</Button><LinkButton look="line" href="/#how">See how it works</LinkButton></div>
      <motion.div className="hero-tozy" style={{ y, x, rotate: r }}><div className="float"><Tozy pose="flying" title="Tozy, a flying baby elephant in a graduation cap" /></div><Cloud className="hero-cloud" tone="#c7f4f2" shade="#94e7df" /></motion.div>
    </div></section>);
}

export function Home({ auth }: { auth: Auth }) {
  const [role, setRole] = useState<Role>('student');
  const [paused, setPaused] = useState(false);
  useEffect(() => { document.documentElement.dataset.still = paused ? 'on' : 'off'; return () => { delete document.documentElement.dataset.still; }; }, [paused]);
  return (<>
    <Hero auth={auth} />
    <section className="doors3"><div className="center"><h2><Words text="Which one are you?" /></h2></div>
      <ul className="wrap">{roles.map(r => <li key={r}><a href={`/${r}`} style={{ background: cards[r].c }}><Tozy pose={cards[r].pose} /><strong>{roleInfo[r].name}s</strong><span>{roleInfo[r].line}</span></a></li>)}</ul></section>
    <Stack items={facts} label="Newtoz at a glance" />
    <section className="center say"><h2><Words text="Every student learns in their own way. Newtoz gives them room to do it." /></h2><LinkButton href="/student">See the student portal</LinkButton></section>
    <Drift names={['class', 'library', 'sports', 'desk', 'home', 'video', 'papers', 'sky']} paused={paused} onPause={() => setPaused(!paused)} />
    <Bloom title="Everything you need, waiting in one portal" items={tiles}><Button look="sun" onClick={() => auth({ role: 'student', signup: true })}>Join as a student</Button></Bloom>
    <section className="how" id="how"><div className="center"><h2><Words text="Four steps, whoever you are" /></h2><p className="lead">From signing up to seeing results.</p><Switch label="Show the steps for" value={role} options={roles.map(r => ({ v: r, t: roleInfo[r].name }))} onChange={setRole} /></div>
      <div className="wrap"><Rows key={role} items={journeys[role].map((j, i) => ({ t: j.t, d: j.d, scene: stepLook[role][i], shape: stepShape[i][0], c: stepShape[i][1] }))} /></div></section>
    <section className="langs"><div className="center"><h2><Words text="Learn in the language you think in" /></h2><p className="lead">Newtoz is made for Sri Lankan classrooms, homes and playing fields.</p></div>
      <ul><li className="lf lf1">English</li><li className="lf lf2" lang="si">සිංහල</li><li className="lf lf3" lang="ta">தமிழ்</li></ul></section>
    <TryIt />
    <section className="ask" id="questions"><div className="center"><h2>Questions, answered</h2><p className="lead">Still wondering? Write to <a className="link" href="mailto:support@newtoz.com">support@newtoz.com</a></p></div><Accordion items={faqs} /></section>
  </>);
}
