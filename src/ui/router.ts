import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { modernUrl, routes, viewOf, type View } from '../routes';

const here = () => {
  const url = modernUrl(location);
  if (url) history.replaceState(history.state, '', url);
  return { view: viewOf(location.pathname), hash: location.hash.slice(1) };
};
const keepScroll = () => history.replaceState({ y: scrollY }, '');

/** Turns clicks on ordinary <a href="/..."> links into page changes without a reload. Back and Forward return to the old scroll position. */
export function useRoute(): View {
  const [at, setAt] = useState(() => ({ ...here(), y: (history.state?.y ?? null) as number | null, smooth: false, first: true }));
  const last = useRef(at.view);
  useEffect(() => {
    history.scrollRestoration = 'manual';
    const click = (e: MouseEvent) => {
      const a = (e.target as Element).closest?.('a');
      if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target || a.hasAttribute('download') || a.origin !== location.origin) return;
      e.preventDefault();
      keepScroll();
      if (a.href !== location.href) history.pushState(null, '', a.href);
      setAt({ ...here(), y: null, smooth: true, first: false });
    };
    const pop = () => setAt({ ...here(), y: history.state?.y ?? null, smooth: false, first: false });
    /* Saved once scrolling settles, because browsers drop changes made while a page is being reloaded. */
    let timer = 0;
    const scrolled = () => { clearTimeout(timer); timer = window.setTimeout(keepScroll, 250); };
    document.addEventListener('click', click); addEventListener('popstate', pop); addEventListener('scroll', scrolled, { passive: true });
    return () => { document.removeEventListener('click', click); removeEventListener('popstate', pop); removeEventListener('scroll', scrolled); clearTimeout(timer); };
  }, []);
  useLayoutEffect(() => {
    const { title, description } = routes[at.view];
    document.title = title;
    document.querySelector('meta[name=description]')?.setAttribute('content', description);
  }, [at.view]);
  useEffect(() => {
    const changed = last.current !== at.view;
    last.current = at.view;
    if (changed) document.getElementById('main')?.focus({ preventScroll: true });
    const behavior = at.smooth && !changed && !matchMedia('(prefers-reduced-motion: reduce)').matches ? 'smooth' : 'instant';
    /* Two frames, so the new page has its full height before we scroll. */
    let id = requestAnimationFrame(() => { id = requestAnimationFrame(() => {
      const el = at.hash ? document.getElementById(at.hash) : null;
      if (at.y !== null) scrollTo({ top: at.y, behavior: 'instant' });
      else if (el) el.scrollIntoView({ behavior });
      else if (!at.first) scrollTo({ top: 0, behavior });
    }); });
    return () => cancelAnimationFrame(id);
  }, [at]);
  return at.view;
}
