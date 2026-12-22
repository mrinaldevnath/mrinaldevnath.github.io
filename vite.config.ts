import react from '@vitejs/plugin-react';
import autoprefixer from 'autoprefixer';
import tailwindcss from 'tailwindcss';
import { defineConfig, type Plugin } from 'vite';
import { parsePublications } from './src/data/bibtex';

// Turns src/data/publications.bib into the list of papers when the site is built.
// A broken entry stops the build and names the line, so it never reaches the live site.
const publications = (): Plugin => ({
  name: 'publications',
  transform(code, id) {
    if (!id.endsWith('.bib')) return;
    return { code: `export default ${JSON.stringify(parsePublications(code))}`, map: null };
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
  base: './',
  server: { port: 3000 },
  plugins: [publications(), react()],
  css: { postcss: { plugins: [tailwind, autoprefixer()] } },
});
