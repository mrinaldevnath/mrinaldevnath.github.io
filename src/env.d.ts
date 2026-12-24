/// <reference types="vite/client" />

declare module '*.bib' {
  const publications: import('./data/bibtex').Publication[];
  export default publications;
}

declare module '*.md' {
  const post: import('./data/markdown').Post;
  export default post;
}
