import React from 'react';
import Section from './Section';
import { BrainCircuit, ChartScatter, Languages, Layers, Repeat } from 'lucide-react';

const interests = [
  { label: 'Natural Language Processing', icon: Languages },
  { label: 'Large Language Models', icon: BrainCircuit },
  { label: 'Deep Learning', icon: Layers },
  { label: 'Reinforcement Learning', icon: Repeat },
  { label: 'Machine Learning', icon: ChartScatter },
];

const About: React.FC = () => {
  const strong = 'font-semibold text-indigo-600 dark:text-indigo-400';

  return (
    <Section id="about" title="About Me">
      <div className="grid gap-6 md:grid-cols-3">
        <div className="card flex flex-col justify-center gap-6 p-6 text-lg leading-relaxed text-slate-700 dark:text-slate-300 md:col-span-2 md:p-9">
          <p>
            I am a researcher deeply interested in understanding <span className={strong}>Large Language Models</span> and
            their underlying principles. While my past work briefly touched upon counterspeech generation and medical image
            captioning, my current focus is on what happens inside these models.
          </p>
          <p>
            I am particularly interested in <span className={strong}>Representation Learning</span> and the applications of{' '}
            <span className={strong}>Mechanistic Interpretability</span>.
          </p>
        </div>

        <div className="card p-6 md:p-7">
          <h3 className="mb-5 text-lg font-bold text-slate-900 dark:text-slate-100">Key Interests</h3>
          <ul className="space-y-4">
            {interests.map(({ label, icon: Icon }) => (
              <li key={label} className="flex items-center gap-3 font-medium leading-snug text-slate-700 dark:text-slate-200">
                <span className="icon-tile">
                  <Icon size={18} />
                </span>
                {label}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
};

export default About;
