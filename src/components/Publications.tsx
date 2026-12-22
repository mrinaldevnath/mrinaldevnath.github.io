import React, { useState } from 'react';
import { ArrowLeft, Calendar, Check, Copy, ExternalLink, FileText, Link as LinkIcon, MapPin, Quote, Search } from 'lucide-react';
import publications from '../data/publications.bib';
import type { Publication } from '../data/bibtex';
import { Authors } from './PublicationText';

const action =
  'inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-1.5 text-sm font-medium text-slate-700 transition-colors hover:border-indigo-300 hover:text-indigo-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-indigo-500 dark:hover:text-indigo-400';

const Paper: React.FC<{ paper: Publication }> = ({ paper }) => {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(paper.bibtex);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Copying is blocked here; the citation is on screen to select by hand.
    }
  };

  return (
    <li className="card group p-6 hover:border-indigo-200 hover:shadow-md dark:hover:border-indigo-500/50 md:p-8">
      <h2 className="text-balance text-xl font-bold leading-snug text-slate-900 dark:text-slate-100">
        {paper.url ? (
          <a
            href={paper.url}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-indigo-600 dark:hover:text-indigo-400"
          >
            {paper.title}
          </a>
        ) : (
          paper.title
        )}
      </h2>
      <p className="mt-2 leading-relaxed text-slate-600 dark:text-slate-400">
        <Authors paper={paper} />
      </p>

      <div className="mt-4 flex flex-wrap items-center gap-2.5">
        {paper.venue && (
          <span className="pill pill-accent items-start rounded-2xl">
            <FileText size={14} className="mt-[3px] shrink-0" />
            {paper.venue}
          </span>
        )}
        <span className="pill">
          <Calendar size={14} />
          {paper.year}
        </span>
        {paper.place && (
          <span className="pill">
            <MapPin size={14} />
            {paper.place}
          </span>
        )}
        {paper.note && <span className="pill">{paper.note}</span>}
      </div>

      <div className="mt-5 flex flex-wrap gap-2.5 border-t border-slate-100 pt-5 dark:border-slate-800">
        {paper.url && (
          <a href={paper.url} target="_blank" rel="noopener noreferrer" className={action}>
            <ExternalLink size={15} />
            Paper
          </a>
        )}
        {paper.resources.map((r) => (
          <a key={r.label} href={r.href} target="_blank" rel="noopener noreferrer" className={action}>
            <LinkIcon size={15} />
            {r.label}
          </a>
        ))}
        <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} className={action}>
          <Quote size={15} />
          Cite
        </button>
      </div>

      {open && (
        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60">
          <button type="button" onClick={copy} className={action}>
            {copied ? <Check size={15} /> : <Copy size={15} />}
            {copied ? 'Copied' : 'Copy BibTeX'}
          </button>
          <pre className="mt-3 whitespace-pre-wrap font-mono text-[13px] leading-relaxed text-slate-700 [overflow-wrap:anywhere] dark:text-slate-300">
            {paper.bibtex}
          </pre>
        </div>
      )}
    </li>
  );
};

const Publications: React.FC = () => {
  const [query, setQuery] = useState('');
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const shown = publications.filter((p) => {
    const text = [p.title, ...p.authors.map((a) => `${a.first} ${a.last}`), p.venue, p.place, p.year].join(' ').toLowerCase();
    return words.every((w) => text.includes(w));
  });

  return (
    <div className="mx-auto min-h-screen max-w-6xl px-5 pb-8 pt-28 sm:px-8">
      <a
        href="#home"
        className="group mb-6 inline-flex items-center rounded-full border border-slate-200 bg-white/70 px-4 py-2 font-medium text-indigo-600 shadow-sm backdrop-blur-sm transition-all hover:text-indigo-800 hover:shadow-md dark:border-slate-800 dark:bg-slate-800/50 dark:text-indigo-400 dark:hover:text-indigo-300"
      >
        <ArrowLeft size={18} className="mr-2 transition-transform group-hover:-translate-x-1" />
        Back to Home
      </a>
      <h1 className="text-4xl font-bold tracking-tight text-slate-900 dark:text-white md:text-5xl">Publications</h1>
      <p className="mt-3 text-lg text-slate-600 dark:text-slate-400">
        A collection of my research papers and conference proceedings.
      </p>

      {/* Only worth showing once the list is long. */}
      {publications.length >= 10 && (
        <label className="relative mt-6 block max-w-md">
          <span className="sr-only">Search by title, author, venue or year</span>
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by title, author, venue or year"
            className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-4 text-slate-800 shadow-sm placeholder:text-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-400"
          />
        </label>
      )}

      <ul className="mt-10 space-y-6">
        {shown.map((paper) => (
          <Paper key={paper.key} paper={paper} />
        ))}
      </ul>
      {!shown.length && <p className="text-slate-600 dark:text-slate-400">No papers match that search.</p>}
    </div>
  );
};

export default Publications;
