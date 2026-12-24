# Personal website

Source of [mrinaldevnath.github.io](https://mrinaldevnath.github.io), built with React, Vite and Tailwind CSS.

```bash
npm install
npm run dev
```

**Add a paper:** paste its BibTeX into `src/data/publications.bib`. Optional extra fields are listed at the top of that file.

**Add a blog post:** copy a file in `src/blog` and change its text. The file name becomes the address, so `cods-2026.md` shows at `/blog/cods-2026/`. Put its photos in `public/blog/<same name>/`, with a 1200 x 630 `cover.jpg` for the home page and shared links, and add each one with `![What it shows](photo.jpg "Caption")`.

**Edit text:** each section is a file in `src/components`. Links and email are in `src/data/profile.ts`.

Every push to `main` publishes the site.
