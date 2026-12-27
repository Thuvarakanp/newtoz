import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { routes } from './src/routes.ts';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
/** Copies the built index.html to student.html, tutor.html and so on, each with its own title and description. */
const pageFiles = (): Plugin => ({
  name: 'page-files', apply: 'build', enforce: 'post',
  generateBundle(_, bundle) {
    const index = bundle['index.html'];
    if (index?.type !== 'asset') throw new Error('index.html is missing from the build');
    const html = String(index.source);
    for (const { path, title, description } of Object.values(routes)) {
      const page = html
        .replace(/<title>.*?<\/title>/, () => `<title>${esc(title)}</title>`)
        .replace(/(<meta (?:name="description"|property="og:description") content=")[^"]*/g, (_m, a) => a + esc(description))
        .replace(/(<meta property="og:title" content=")[^"]*/, (_m, a) => a + esc(title));
      if (path === '/') index.source = page;
      else this.emitFile({ type: 'asset', fileName: `${path.slice(1)}.html`, source: page });
    }
  },
});
export default defineConfig({ plugins: [react(), pageFiles()], build: { assetsInlineLimit: 0 } });
