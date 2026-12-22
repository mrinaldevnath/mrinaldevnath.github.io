import React from 'react';
import Section from './Section';

const groups = [
  { title: 'Language', tools: ['Python'] },
  { title: 'Deep Learning', tools: ['PyTorch', 'TensorFlow', 'Keras', 'Scikit-Learn'] },
  { title: 'NLP & LLMs', tools: ['Transformers', 'Hugging Face'] },
  { title: 'Data & Experiments', tools: ['NumPy', 'Pandas', 'Matplotlib', 'Weights & Biases'] },
];

const Skills: React.FC = () => {
  return (
    <Section id="skills" title="Skills & Tools">
      <dl className="card divide-y divide-slate-200 px-6 dark:divide-slate-800 md:px-9">
        {groups.map((group) => (
          <div key={group.title} className="flex flex-col gap-3 py-5 md:flex-row md:items-center md:gap-8">
            <dt className="shrink-0 font-semibold text-slate-900 dark:text-slate-100 md:w-44">{group.title}</dt>
            <dd className="flex flex-wrap gap-2.5">
              {group.tools.map((tool) => (
                <span
                  key={tool}
                  className="rounded-lg border border-indigo-100 bg-indigo-50/60 px-4 py-1.5 font-medium text-indigo-700 transition-colors duration-300 hover:bg-indigo-100 dark:border-indigo-800/40 dark:bg-indigo-900/20 dark:text-indigo-300 dark:hover:bg-indigo-900/40"
                >
                  {tool}
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
};

export default Skills;
