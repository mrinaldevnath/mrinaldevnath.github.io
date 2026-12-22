import React from 'react';
import type { Publication } from '../data/bibtex';

// Author list with your own name picked out.
export const Authors: React.FC<{ paper: Publication }> = ({ paper }) => (
  <>
    {paper.authors.map((a, i) => {
      const name = [a.first, a.last].filter(Boolean).join(' ');
      const isMe = a.last.toLowerCase() === 'devnath' && /^m/i.test(a.first);
      return (
        <React.Fragment key={i}>
          {i > 0 && ', '}
          {isMe ? <span className="whitespace-nowrap font-semibold text-slate-900 dark:text-slate-100">{name}</span> : name}
        </React.Fragment>
      );
    })}
  </>
);

// The short name in brackets, such as CICN, or the whole venue when it has none.
export const shortVenue = (paper: Publication) => /\(([^()]{2,20})\)\s*$/.exec(paper.venue)?.[1] ?? paper.venue;
