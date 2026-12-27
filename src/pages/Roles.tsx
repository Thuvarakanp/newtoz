import type { ReactNode } from 'react';
import { Button } from '../ui/kit';
import { Bloom, Stack, Words, type Panel } from '../ui/motion';
import { Scene, type SceneName, type ShapeName } from '../art/Scene';
import { Tozy } from '../mascot/Tozy';
import { parentFeatures, roleInfo, studentFeatures, tutorFeatures, type Role } from '../content';
import { Face, Ink, tiles } from './Home';
import type { Auth } from './parts';

const Lead = ({ role, title, text, scene, auth }: { role: Role; title: ReactNode; text: string; scene: SceneName; auth: Auth }) => (
  <section className={`rhero rhero-${role}`}><div className="center"><h1>{title}</h1><p className="lead">{text}</p><div className="row"><Button onClick={() => auth({ role, signup: true })}>{roleInfo[role].join}</Button><Button look="line" onClick={() => auth({ role, signup: false })}>{roleInfo[role].signIn}</Button></div></div><Scene name={scene} className="rhero-scene" /></section>);

const tones: Panel['tone'][] = ['turquoise', 'yellow', 'mint', 'coral'];
const sScenes: SceneName[] = ['desk', 'help', 'papers', 'sports'];
const pLook: [string, SceneName, ShapeName, string][] = [['Every day', 'class', 'ear', '#2fdaba'], ['Every term', 'papers', 'book', '#ff7f66'], ['Any time', 'chat', 'cloud', '#35c4d2'], ['Every month', 'library', 'cap', '#ffc53d']];

export const Student = ({ auth }: { auth: Auth }) => (<>
  <Lead role="student" scene="desk" auth={auth} title={<>Learn <span className="nb"><Face /> anytime,</span> <span className="nb">anywhere <Ink k="wing" c="#ffd66b" spin /></span></>} text="Study your syllabus, practise with 12,000+ past papers and their official marking schemes, and sit timed tests online." />
  <section className="center say"><h2><Words text="Everything you need to do well" /></h2></section>
  <Stack label="What students get" items={studentFeatures.map((f, i) => ({ tone: tones[i], title: f.t, text: f.d, scene: sScenes[i] }))} />
  <Bloom title="Your study shelf" items={tiles} />
</>);

export const Tutor = ({ auth }: { auth: Auth }) => (<>
  <Lead role="tutor" scene="class" auth={auth} title={<>Run <span className="nb">your <Ink k="book" c="#ff7f66" /></span> classes <span className="nb"><Face /> your</span> way</>} text="Publish courses, post notices to every student, set timed quizzes, check fee slips and watch attendance as it happens." />
  <section className="center say"><h2><Words text="One noticeboard, instead of ten group chats" /></h2><p className="lead">Swap scattered messages and paper receipts for a proper academy system.</p></section>
  <section className="cork" aria-label="What tutors get">{tutorFeatures.map(([t, d], i) => <article key={t} className={`pin pin${i}`}><div><h3>{t}</h3><p>{d}</p></div></article>)}<div className="cork-tozy"><Tozy pose="holding" /></div></section>
</>);

export const Parent = ({ auth }: { auth: Auth }) => (<>
  <Lead role="parent" scene="home" auth={auth} title={<>Stay <span className="nb">close <Ink k="ear" c="#ff7f66" /></span> to their <span className="nb"><Face /> learning</span></>} text="Follow attendance, test rankings and homework, talk to tutors, and send the monthly tuition slip, all from one place." />
  <Bloom tone="night" title="Made for parents and guardians in Sri Lanka" items={parentFeatures.map(([t, d], i) => ({ tag: pLook[i][0], title: t, text: d, scene: pLook[i][1], shape: pLook[i][2], c: pLook[i][3] }))} />
</>);
