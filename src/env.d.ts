/// <reference types="vite/client" />

declare module '*.bib' {
  const publications: import('./data/bibtex').Publication[];
  export default publications;
}
