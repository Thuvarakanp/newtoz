/** Every page and its address. The build writes one HTML file per entry, so search engines and link previews see the right title. */
export const routes = {
  home: { path: '/', title: 'Newtoz', description: 'Lessons, past papers, tests and tuition in one place, for students, tutors and parents across Sri Lanka.' },
  student: { path: '/student', title: 'Newtoz for students', description: 'Study your syllabus, practise with 12,000+ past papers and their official marking schemes, and sit timed tests online.' },
  tutor: { path: '/tutor', title: 'Newtoz for tutors', description: 'Publish courses, post notices to every student, set timed quizzes, check fee slips and watch attendance as it happens.' },
  parent: { path: '/parent', title: 'Newtoz for parents', description: 'Follow attendance, test rankings and homework, talk to tutors, and send the monthly tuition slip, all from one place.' },
  'design-system': { path: '/design-system', title: 'Newtoz design system', description: 'One elephant, a small set of colours, and the parts every page is built from.' },
  /** Hosts serve 404.html, with a 404 status, for any address that does not exist. */
  missing: { path: '/404', title: 'Page not found | Newtoz', description: 'This page does not exist.' },
} as const;
export type View = keyof typeof routes;

/** Old newtoz.com links such as /?landing=staff, and this site's earlier /#student links, still reach the right page. */
const landing: Record<string, View> = { student: 'student', staff: 'tutor', parent: 'parent' };
export function modernUrl({ pathname, search, hash }: Location): string | null {
  if (pathname !== '/') return null;
  const h = hash.slice(1);
  if (h !== 'home' && h !== 'missing' && Object.keys(routes).includes(h)) return routes[h as View].path + search;
  if (h === 'top') return `/${search}`;
  const q = new URLSearchParams(search);
  const v = landing[q.get('landing') ?? ''];
  if (h || !v) return null;
  q.delete('landing');
  return routes[v].path + (q.size ? `?${q}` : '');
}

export function viewOf(pathname: string): View {
  const p = pathname.replace(/\/+$/, '') || '/';
  return (Object.keys(routes) as View[]).find(v => routes[v].path === p) ?? 'missing';
}
