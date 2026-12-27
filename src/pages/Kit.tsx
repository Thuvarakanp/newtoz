import { useState } from 'react';
import { Accordion, Button, Field, Logo, Switch } from '../ui/kit';
import { Icon } from '../mascot/Icon';
import { Tozy } from '../mascot/Tozy';
import { poses, type PoseName } from '../mascot/poses';
import { Scene, sceneNames, Shape, shapes, type ShapeName } from '../art/Scene';
import { Book, Bulb, Cloud, OpenBook, Pencil, Plane, Planet, Star } from '../art/Art';

const colours = [['Turquoise', '#2FDABA', 'Brand, sky'], ['Aqua', '#94E7DF', 'Second tone'], ['Mint', '#C7F4F2', 'Washes'], ['Deep teal', '#075E63', 'Headings, ground'], ['Night', '#04383D', 'Buttons, closing scene'], ['Cream', '#FFF9EE', 'Page'], ['Yellow', '#FFD66B', 'Wings, accents'], ['Coral', '#FF7F66', 'Objects, one accent at a time'], ['Ink', '#172F32', 'Text']];
const motionSpec = [['Wings', '2.8 s, eased, 14° sweep', 'Tozy is always gently flying'], ['Blink', 'Every 5.2 s, 0.15 s', 'Keeps still poses alive'], ['Hero flight', 'Tied to scroll', 'Tozy lifts off as you leave the first screen'], ['Words', '0.55 s each, 0.045 s apart', 'Headlines settle word by word, once'], ['Stacked panels', 'Tied to scroll', 'Each pair pins, then shrinks behind the next'], ['Picture row', 'About 45 px a second', 'Drifts along a curve; pauses on hover or with its button'], ['Growing shape', 'Tied to scroll', 'One shape opens into a full-screen colour'], ['Card labels', '0.4 s', 'Open to show more when pressed'], ['Button wings', '0.25 s', 'Two small wings open on hover and focus']];

export function Kit() {
  const [tab, setTab] = useState<'a' | 'b' | 'c'>('a');
  const [busy, setBusy] = useState(false);
  return (
    <div className="kit"><div className="wrap">
      <h1>Newtoz design system</h1>
      <p className="lead">One elephant, a small set of colours, and the parts every page is built from.</p>

      <h2>Mark</h2>
      <div className="kit-logos"><div><Logo /></div><div className="on-teal"><Logo /></div><div className="on-turq"><Logo mono /></div><div className="kit-app"><Icon title="App icon" /></div><div className="kit-sizes">{[64, 40, 24, 16].map(s => <span key={s} style={{ width: s }}><Icon /></span>)}</div></div>

      <h2>Colour</h2>
      <ul className="kit-colours">{colours.map(([n, h, u]) => <li key={n}><i style={{ background: h }} /><strong>{n}</strong><span>{h}</span><span>{u}</span></li>)}</ul>

      <h2>Type</h2>
      <div className="kit-type"><p style={{ fontSize: 'var(--t-hero)' }}>Gabarito</p><p style={{ fontSize: 'var(--t-1)' }}>Section headline</p><p style={{ fontSize: 'var(--t-2)' }}>Feature title</p><p className="lead">DM Sans carries the reading. Lead text sits at 18 to 22 px and stays under 60 characters a line.</p><p>Body text is 17 px on a 1.6 line height.</p></div>

      <h2>Tozy, in ten poses</h2>
      <ul className="kit-poses">{(Object.keys(poses) as PoseName[]).map(p => <li key={p}><Tozy pose={p} /><span>{poses[p].label}</span></li>)}</ul>

      <h2>Scenes</h2>
      <p>Scenes fill rounded frames, as a photo would. Any frame can take a real photo instead.</p>
      <div className="kit-scenes">{sceneNames.map(n => <Scene key={n} name={n} />)}</div>

      <h2>Shapes</h2>
      <div className="kit-art">{(Object.keys(shapes) as ShapeName[]).map((k, i) => <Shape key={k} k={k} c={['#ffd66b', '#94e7df', '#ff7f66', '#2fdaba', '#c7f4f2'][i]} />)}</div>

      <h2>Objects</h2>
      <div className="kit-art"><Book /><OpenBook /><Pencil /><Bulb /><Plane d="#2fdaba" c="#94e7df" /><Planet /><Star /><Cloud tone="#94e7df" shade="#2fdaba" /></div>

      <h2>Buttons and switches</h2>
      <div className="row"><Button>Main action</Button><Button look="sun">On dark scenes</Button><Button look="line">Second action</Button><Button disabled>Not available</Button><Button busy={busy} onClick={() => { setBusy(true); setTimeout(() => setBusy(false), 1600); }}>Show loading</Button><a className="link" href="#design-system">Text link</a></div>
      <Switch label="Example" value={tab} onChange={setTab} options={[{ v: 'a', t: 'Student' }, { v: 'b', t: 'Tutor' }, { v: 'c', t: 'Parent' }]} />

      <h2>Form fields</h2>
      <div className="fields kit-fields"><Field name="k1" label="Full name" hint="As it appears at school" /><Field name="k2" label="Grade" options={['Grade 1', 'Grade 2']} /><Field name="k3" label="Email" defaultValue="nimali@" error="Check the email. It should look like name@example.com." /><Field name="k4" label="Password" type="password" /></div>

      <h2>Page states</h2>
      <div className="kit-states"><div><Tozy pose="flying" /><h3>Fetching your lessons</h3><div className="bar"><i /></div></div><div><Tozy pose="exploring" /><h3>Nothing here yet</h3><p>Lessons you start will show up here.</p></div><div><Tozy pose="thinking" /><h3>That didn’t load</h3><p>Check your connection and try again.</p></div><div><Tozy pose="celebrating" /><h3>Homework sent</h3><p>Your teacher will take it from here.</p></div></div>

      <h2>Accordion</h2>
      <Accordion items={[['What does an open answer look like?', 'The chevron turns, and the answer slides open below it.'], ['Can I use the keyboard?', 'Yes. Tab to a question, then press Enter or Space.']]} />

      <h2>Motion</h2>
      <dl className="kit-motion">{motionSpec.map(([n, t, w]) => <div key={n}><dt>{n}</dt><dd>{t}</dd><dd>{w}</dd></div>)}</dl>
      <p>When a device asks for reduced motion, every loop and scroll effect stops and the page shows its finished state.</p>
    </div></div>);
}
