import React from 'react';

interface SectionProps {
  id: string;
  title: string;
  children: React.ReactNode;
}

const Section: React.FC<SectionProps> = ({ id, title, children }) => {
  return (
    <section id={id} className="mx-auto max-w-6xl px-5 py-10 sm:px-8 md:py-14">
      <h2 className="relative mb-9 inline-block text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 md:mb-11 md:text-3xl">
        {title}
        <span className="absolute -bottom-2.5 left-0 h-1 w-12 rounded-full bg-gradient-to-r from-indigo-600 to-purple-500"></span>
      </h2>
      {children}
    </section>
  );
};

export default Section;
