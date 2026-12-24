import react from '@vitejs/plugin-react';
import autoprefixer from 'autoprefixer';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import tailwindcss from 'tailwindcss';
import { createServer, defineConfig, type Plugin } from 'vite';
import { parsePublications } from './src/data/bibtex';
import { parsePost, type Post } from './src/data/markdown';

// Turns src/data/publications.bib into the list of papers when the site is built.
// A broken entry stops the build and names the line, so it never reaches the live site.
const publications = (): Plugin => ({
  name: 'publications',
  transform(code, id) {
    if (!id.endsWith('.bib')) return;
    return { code: `export default ${JSON.stringify(parsePublications(code))}`, map: null };
  },
});

// Turns each post in src/blog into a page the same way.
const posts = (): Plugin => ({
  name: 'posts',
  async transform(code, id) {
    const slug = /\/src\/blog\/([\w-]+)\.md$/.exec(id)?.[1];
    if (!slug) return;
    return { code: `export default ${JSON.stringify(await parsePost(slug, code))}`, map: null };
  },
});

const site = 'https://mrinaldevnath.github.io';
const attribute = (text: string) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

// Gives a post its own title, summary and photo in browser tabs, search results and shared links.
const describe = (html: string, post: Post) => {
  const url = `${site}/blog/${post.slug}/`;
  const set = (page: string, name: string, value: string) =>
    page.replace(new RegExp(`(="${name}" content=")[^"]*`), (_, start) => start + attribute(value));
  let page = html.replace(/<title>.*<\/title>/, () => `<title>${attribute(post.title)} - Mrinal Devnath</title>`);
  page = set(page, 'description', post.summary);
  page = set(page, 'og:type', 'article');
  page = set(page, 'og:title', post.title);
  page = set(page, 'og:description', post.summary);
  return page.replace(
    '</head>',
    () => `  <meta property="og:url" content="${url}" />
    <meta property="og:image" content="${site}${post.cover}" />
    <meta name="twitter:card" content="summary_large_image" />
    <link rel="canonical" href="${url}" />
  </head>`,
  );
};

// Writes every page as finished HTML when the site is built, so it shows without waiting for the script.
const prerender = (): Plugin => ({
  name: 'prerender',
  apply: 'build',
  enforce: 'post',
  async generateBundle(_, bundle) {
    const home = bundle['index.html'];
    if (home?.type !== 'asset') throw new Error('index.html is missing from the build');
    const shell = String(home.source);

    const server = await createServer({
      configFile: false,
      appType: 'custom',
      server: { middlewareMode: true, hmr: false, ws: false },
      optimizeDeps: { noDiscovery: true },
      plugins: [publications(), posts(), react()],
    });
    const { default: App } = await server.ssrLoadModule('/src/App.tsx');
    const { default: all } = (await server.ssrLoadModule('/src/data/posts.ts')) as { default: Post[] };
    const render = (html: string, path: string) =>
      html.replace('<div id="root"></div>', () => `<div id="root">${renderToString(createElement(App, { path }))}</div>`);

    home.source = render(shell, '/');
    for (const post of all) {
      this.emitFile({
        type: 'asset',
        fileName: `blog/${post.slug}/index.html`,
        source: render(describe(shell, post), `/blog/${post.slug}/`),
      });
    }
    await server.close();
  },
});

const tailwind = tailwindcss({
  darkMode: 'class',
  content: ['./index.html', './src/**/*.tsx'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter Variable', 'Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'float-slow': 'float 8s ease-in-out infinite',
        'float-medium': 'float 6s ease-in-out infinite',
        'spin-slow': 'spin 20s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
      },
    },
  },
});

export default defineConfig({
  server: { port: 3000 },
  plugins: [publications(), posts(), react(), prerender()],
  css: { postcss: { plugins: [tailwind, autoprefixer()] } },
});
