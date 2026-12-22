import React from 'react';
import Section from './Section';
import { Calendar, MapPin } from 'lucide-react';

const experiences = [
  {
    id: '1',
    role: 'PhD Scholar',
    institution: 'IIT Kanpur',
    period: 'Jan 2026 – Present',
    description: (
      <>
        Researching advanced concepts in NLP and LLMs, advised by Dr. Ashutosh Modi at the{' '}
        <a href="https://exploration-lab.github.io" target="_blank" rel="noopener noreferrer" className="link">
          Exploration Lab
        </a>
        .
      </>
    ),
  },
  {
    id: '2',
    role: 'Research Intern',
    institution: 'LCS2, IIT Delhi',
    period: 'Jan 2025 – Jul 2025',
    description: 'Worked on automated counterspeech generation and dataset curation.',
  },
];

const Experience: React.FC = () => {
  return (
    <Section id="experience" title="Experience">
      <ol className="relative space-y-6 before:absolute before:bottom-6 before:left-[5px] before:top-6 before:w-0.5 before:bg-indigo-100 dark:before:bg-slate-800 md:before:left-[14.7rem]">
        {experiences.map((exp) => (
          <li key={exp.id} className="group relative pl-8 md:grid md:grid-cols-[12.5rem_minmax(0,1fr)] md:gap-x-20 md:pl-0">
            <span className="absolute left-0 top-7 z-10 h-3 w-3 rounded-full border-2 border-indigo-600 bg-white transition-transform duration-300 group-hover:scale-150 dark:border-indigo-500 dark:bg-slate-900 md:left-[14.4rem] md:top-8"></span>
            <div className="hidden pt-6 text-right md:block">
              <span className="pill whitespace-nowrap bg-white dark:bg-slate-900">
                <Calendar size={14} />
                {exp.period}
              </span>
            </div>
            <div className="card card-hover p-6 md:px-8">
              <span className="pill mb-3 md:hidden">
                <Calendar size={14} />
                {exp.period}
              </span>
              <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100">{exp.role}</h3>
              <p className="mb-2 mt-1 flex items-center gap-1.5 font-medium text-indigo-600 dark:text-indigo-400">
                <MapPin size={16} />
                {exp.institution}
              </p>
              <p className="leading-relaxed text-slate-600 dark:text-slate-300">{exp.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
};

export default Experience;
