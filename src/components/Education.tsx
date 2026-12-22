import React from 'react';
import Section from './Section';
import { BookOpen, GraduationCap } from 'lucide-react';

const degree = {
  title: 'Integrated B.Tech and M.Tech (5 Years)',
  field: 'Information Technology',
  institution: 'ABV-IIITM Gwalior',
  period: '2020 – 2025',
  thesis: 'Multi-Modal Medical Report Generation',
};

const schools = [
  { title: 'Higher Secondary (Class XII)', institution: 'Sai Vikash Junior College, Guwahati', board: 'AHSEC', period: '2018 – 2020' },
  { title: 'Secondary (Class X)', institution: 'Bongaigaon Higher Secondary School (E.M.)', board: 'SEBA', period: '2018' },
];

const Education: React.FC = () => {
  return (
    <Section id="education" title="Education">
      <div className="card card-hover flex flex-col gap-5 p-6 md:flex-row md:items-start md:gap-7 md:p-9">
        <div className="icon-tile w-fit rounded-2xl p-4">
          <GraduationCap size={32} />
        </div>
        <div className="flex-grow">
          <div className="flex flex-col-reverse items-start gap-3 md:flex-row md:justify-between">
            <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 md:text-2xl">{degree.title}</h3>
            <span className="pill whitespace-nowrap">{degree.period}</span>
          </div>
          <p className="mt-1 text-lg font-medium text-indigo-600 dark:text-indigo-400">{degree.institution}</p>
          <p className="mt-3 text-slate-600 dark:text-slate-400">{degree.field}</p>
          <p className="mt-1 text-slate-600 dark:text-slate-400">
            <span className="font-semibold text-slate-700 dark:text-slate-300">Thesis:</span> {degree.thesis}
          </p>
        </div>
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {schools.map((s) => (
          <div key={s.title} className="card card-hover flex items-start gap-4 p-6">
            <div className="icon-tile">
              <BookOpen size={20} />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 dark:text-slate-100">{s.title}</h3>
              <p className="mt-0.5 font-medium text-indigo-600 dark:text-indigo-400">{s.institution}</p>
              <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
                {s.board}, {s.period}
              </p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default Education;
