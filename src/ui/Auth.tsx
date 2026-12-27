import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Button, Field, LinkButton, Logo, Sheet, Switch, type FieldProps } from './kit';
import { Tozy } from '../mascot/Tozy';
import { liveUrl, roleInfo, roles, type Role } from '../content';

export interface AuthState { role: Role; signup: boolean }
const districts = ['Ampara', 'Anuradhapura', 'Badulla', 'Batticaloa', 'Colombo', 'Galle', 'Gampaha', 'Hambantota', 'Jaffna', 'Kalutara', 'Kandy', 'Kegalle', 'Kilinochchi', 'Kurunegala', 'Mannar', 'Matale', 'Matara', 'Monaragala', 'Mullaitivu', 'Nuwara Eliya', 'Polonnaruwa', 'Puttalam', 'Ratnapura', 'Trincomalee', 'Vavuniya'];
const email: FieldProps = { name: 'email', label: 'Email', type: 'email', autoComplete: 'email', wide: true };
const phone: FieldProps = { name: 'phone', label: 'Mobile number (WhatsApp)', type: 'tel', hint: 'For example, 077 123 4567', autoComplete: 'tel', wide: true };
const pass: FieldProps[] = [
  { name: 'password', label: 'Create a password', type: 'password', hint: '8 or more characters, with a capital letter, a small letter and a number', autoComplete: 'new-password', wide: true },
  { name: 'confirm', label: 'Repeat the password', type: 'password', autoComplete: 'new-password', wide: true }];
const media = ['Sinhala', 'Tamil', 'English', 'Bilingual'];
const signup: Record<Role, FieldProps[]> = {
  student: [{ name: 'name', label: 'Full name', autoComplete: 'name', wide: true }, { name: 'grade', label: 'Grade', options: Array.from({ length: 13 }, (_, i) => `Grade ${i + 1}`) }, { name: 'gender', label: 'Gender', options: ['Female', 'Male', 'Prefer not to say'] }, { name: 'medium', label: 'Medium of study', options: media.slice(0, 3) }, { name: 'district', label: 'District', options: districts }, email, phone, ...pass],
  tutor: [{ name: 'name', label: 'Full name', autoComplete: 'name', wide: true }, email, { ...phone, label: 'Contact phone', optional: true }, { name: 'subject', label: 'Main subject' }, { name: 'medium', label: 'Teaching medium', options: media }, ...pass],
  parent: [{ name: 'name', label: 'Full name', autoComplete: 'name', wide: true }, { name: 'relationship', label: 'Relationship to the student', options: ['Mother', 'Father', 'Guardian'], wide: true }, phone, email, { name: 'studentId', label: 'Student ID', hint: 'It is on your child’s profile in the student portal, and looks like STU-2026-042', wide: true }, ...pass],
};
const signin: FieldProps[] = [email, { name: 'password', label: 'Password', type: 'password', autoComplete: 'current-password', wide: true }];

export function check(fields: FieldProps[], data: FormData, isSignup: boolean) {
  const e: Record<string, string> = {};
  const get = (n: string) => String(data.get(n) ?? '').trim();
  for (const f of fields) {
    const v = get(f.name);
    if (!v) { if (!f.optional) e[f.name] = f.options ? 'Choose one to continue.' : 'Fill this in to continue.'; continue; }
    if (f.name === 'email' && !/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(v)) e.email = 'Check the email. It should look like name@example.com.';
    if (f.name === 'phone' && !/^(?:0[1-9]\d{8}|\+94[1-9]\d{8})$/.test(v.replace(/[\s-]/g, ''))) e.phone = 'Use a Sri Lankan number, such as 077 123 4567.';
    if (isSignup && f.name === 'password' && !/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/.test(v)) e.password = 'Use 8 or more characters, with a capital letter, a small letter and a number.';
    if (f.name === 'confirm' && v !== get('password')) e.confirm = 'The two passwords don’t match.';
  }
  return e;
}

export function AuthSheet({ state, set }: { state: AuthState | null; set: (s: AuthState | null) => void }) {
  return <Sheet open={!!state} onClose={() => set(null)} label="Sign in or join Newtoz" className="sheet-auth">{state && <AuthForm state={state} set={set} />}</Sheet>;
}

function AuthForm({ state, set }: { state: AuthState; set: (s: AuthState | null) => void }) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const doneRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => { if (done) { doneRef.current?.focus(); doneRef.current?.closest("dialog")?.scrollTo(0, 0); } }, [done]);
  /** The form stays mounted, so focus and answers shared between roles survive a change. */
  const change = (s: AuthState) => { setErrors({}); set(s); if (s.signup !== state.signup) heading.current?.focus(); };
  const fields = state.signup ? signup[state.role] : signin;
  const info = roleInfo[state.role];
  const count = Object.keys(errors).length;
  const submit = (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    const form = ev.currentTarget;
    const e = check(fields, new FormData(form), state.signup);
    setErrors(e);
    const first = fields.find(f => e[f.name]);
    if (first) (form.elements.namedItem(first.name) as HTMLElement | null)?.focus();
    else setDone(true);
  };
  return (
    <div className="auth">
      <div className="auth-top"><Logo /><button type="button" className="round" aria-label="Close" onClick={() => set(null)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6 18 18M18 6 6 18" /></svg></button></div>
      {done ? (
        <div className="auth-done" role="status">
          <Tozy pose="celebrating" />
          <h2 ref={doneRef} tabIndex={-1}>That all checks out.</h2>
          <p>This is a design prototype, so nothing was sent or saved. The working portal is on newtoz.com.</p>
          <LinkButton href={liveUrl(state.role, state.signup)} target="_blank" rel="noreferrer">Open the live {info.name.toLowerCase()} portal</LinkButton>
        </div>
      ) : (
        <>
          <div className="auth-head">
            <div>
              <h2 ref={heading} tabIndex={-1}>{state.signup ? 'Create an account' : 'Welcome back!'}</h2>
              <p>{state.signup ? 'Choose your account type.' : 'Choose your portal to sign in.'}</p>
            </div>
            <Tozy pose={state.signup ? 'welcoming' : 'waving'} />
          </div>
          <Switch label="Who are you?" value={state.role} options={roles.map(r => ({ v: r, t: roleInfo[r].name }))} onChange={role => change({ ...state, role })} />
          <p className="note">Preview only. Use sample details. Nothing is sent or saved.{' '}
            <a className="link" href={liveUrl(state.role, state.signup)} target="_blank" rel="noreferrer">Open the live {info.name.toLowerCase()} portal</a>
          </p>
          <form noValidate onSubmit={submit} autoComplete="off" onChange={ev => {
            if (count) setErrors(check(fields, new FormData(ev.currentTarget), state.signup));
          }}>
            <p className="form-alert" role="alert">{count > 0 && (count === 1 ? 'Check the highlighted field.' : `${count} fields need attention.`)}</p>
            <div className="fields">{fields.map(f => <Field key={f.name === 'password' ? f.autoComplete : f.name} {...f} error={errors[f.name]} />)}</div>
            <Button type="submit">{state.signup ? info.join : info.signIn}</Button>
          </form>
          <p className="auth-swap">{state.signup ? 'Already have an account?' : 'New to Newtoz?'} <button type="button" className="link" onClick={() => change({ ...state, signup: !state.signup })}>{state.signup ? 'Sign in' : 'Create an account'}</button></p>
        </>)}
    </div>);
}
