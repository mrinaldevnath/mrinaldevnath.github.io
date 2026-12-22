import React from 'react';
import { ArrowRight, ExternalLink } from 'lucide-react';
import Section from './Section';
import { Authors, shortVenue } from './PublicationText';
import publications from '../data/publications.bib';

// Papers marked selected = {yes}, or the three newest if none are marked.
const pinned = publications.filter((p) => p.selected);
const recent = pinned.length ? pinned : publications.slice(0, 3);

const RecentPublications: React.FC = () => {
  if (!recent.length) return null;

  return (
    <Section id="recent-publications" title="Recent Publications">
      <ul className="card divide-y divide-slate-200 dark:divide-slate-800">
        {recent.map((paper) => (
          <li key={paper.key} className="flex flex-col gap-3 p-6 md:flex-row md:gap-8 md:px-9 md:py-7">
            <div className="flex shrink-0 md:w-36">
              <span className="pill pill-accent h-fit">
                {shortVenue(paper)} {paper.year}
              </span>
            </div>
            <div>
              <h3 className="text-balance text-lg font-bold leading-snug text-slate-900 dark:text-slate-100">
                {paper.url ? (
                  <a
                    href={paper.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-indigo-600 dark:hover:text-indigo-400"
                  >
                    {paper.title}
                    <ExternalLink size={16} className="mb-1 ml-2 inline text-slate-400 dark:text-slate-500" />
                  </a>
                ) : (
                  paper.title
                )}
              </h3>
              <p className="mt-1.5 text-slate-600 dark:text-slate-400">
                <Authors paper={paper} />
              </p>
            </div>
          </li>
        ))}
      </ul>
      <a href="#publications" className="link group mt-6 inline-flex items-center gap-2">
        {publications.length > recent.length ? `View all ${publications.length} publications` : 'View publications'}
        <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
      </a>
    </Section>
  );
};

export default RecentPublications;
