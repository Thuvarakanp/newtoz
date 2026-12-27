import { useEffect, useRef, useState } from 'react';
import { Button } from '../ui/kit';
import { Corners, Words } from '../ui/motion';
import { Tozy } from '../mascot/Tozy';
import { quiz } from '../content';
import type { AuthState } from '../ui/Auth';
export type Auth = (s: AuthState) => void;

/** A playable question, marked at once like the real tests. */
function Quiz() {
  const [i, setI] = useState(0);
  const [pick, setPick] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const head = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);
  const go = (n: number) => { moved.current = true; setI(n); setPick(null); };
  /** The pressed button disappears with each step, so move focus to the new heading. */
  useEffect(() => { if (moved.current) head.current?.focus({ preventScroll: true }); moved.current = false; }, [i]);
  const end = i >= quiz.length;
  const q = quiz[Math.min(i, quiz.length - 1)];
  const right = pick === q.a;
  return (
    <div className="quiz">
      <ol className="quiz-dots" aria-label={end ? 'Finished' : `Question ${i + 1} of ${quiz.length}`}>{quiz.map((x, n) => <li key={x.q} className={n < i ? 'done' : n === i ? 'now' : ''} />)}</ol>
      {end ? (
        <div role="status" className="quiz-end"><Tozy pose="celebrating" /><h3 ref={head} tabIndex={-1}>{score} out of {quiz.length}</h3><p className="quiz-w">{score === quiz.length ? 'Full marks. Tozy is doing a lap of the classroom.' : 'Good going. Each try helps it stick.'}</p>
          <Button look="line" onClick={() => { go(0); setScore(0); }}>Try again</Button></div>
      ) : (<>
        <p className="quiz-s">{q.s}</p><h3 id="quizq" ref={head} tabIndex={-1}>{q.q}</h3>
        <div className="quiz-o" role="group" aria-labelledby="quizq">{q.o.map((o, n) => (
          <button key={o} type="button" aria-disabled={pick !== null || undefined} className={pick === null ? '' : n === q.a ? 'yes' : n === pick ? 'no' : 'rest'} onClick={() => { if (pick !== null) return; setPick(n); if (n === q.a) setScore(score + 1); }}>
            <span>{o}</span>{pick !== null && n === q.a && <b>Correct</b>}{pick === n && n !== q.a && <b>Your answer</b>}</button>))}</div>
        <div className="quiz-foot" aria-live="polite">{pick !== null ? <><p className="quiz-w">{right ? 'Yes! ' : 'Not quite. '}{q.w}</p><Button onClick={() => go(i + 1)}>{i === quiz.length - 1 ? 'See my marks' : 'Next question'}</Button></> : <p className="quiz-w">Pick an answer and it is marked straight away.</p>}</div>
      </>)}
    </div>);
}
export const TryIt = () => (
  <section className="pair pair-try tone-yellow"><div className="panel"><Corners c="#ffc53d" /><div className="panel-in"><h2 className="panel-title"><Words text="Tests on Newtoz are timed, marked in a moment, and explained. Go on, try a question." /></h2><p>Sample questions, written for this page. The test screen inside the portal looks different.</p></div><span className="fleck f1" /><span className="fleck f2" /><span className="fleck f3" /></div><Quiz /></section>);
