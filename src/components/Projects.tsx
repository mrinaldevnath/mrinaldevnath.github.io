import React from 'react';
import Section from './Section';

const projects = [
  {
    id: '1',
    title: 'Multi-Modal Medical Report Generation',
    description:
      'M.Tech thesis work involving multi-modal deep learning techniques for diagnostic report generation. Trained on MIMIC-CXR and IU-XRay datasets.',
    tags: ['Multi-modal', 'Report Generation', 'MIMIC-CXR', 'IU-XRay'],
  },
  {
    id: '2',
    title: 'VQDPBNet',
    description:
      'Developed EWSKAN, an enhanced KAN variant for symbolic regression on MedMNIST images, outperforming models like EfficientNetB0 and ResNet50.',
    tags: ['MedMNIST', 'Medical Image Classification', 'Deep Learning'],
  },
  {
    id: '3',
    title: 'TwiLens',
    description:
      'Developed a sentiment-aware tweet classification and summarization pipeline using BERT and BART, benchmarked against models like ALBERT, RoBERTa, Pegasus, and T5.',
    tags: ['NLP', 'BERT', 'BART', 'Sentiment Analysis'],
  },
];

const Projects: React.FC = () => {
  return (
    <Section id="projects" title="Selected Projects">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <article key={project.id} className="card card-hover flex h-full flex-col p-6 md:p-7">
            <h3 className="mb-3 text-xl font-bold leading-snug text-slate-900 dark:text-slate-100">{project.title}</h3>
            <p className="mb-6 leading-relaxed text-slate-600 dark:text-slate-300">{project.description}</p>
            <div className="mt-auto flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span key={tag} className="pill text-xs">
                  {tag}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
};

export default Projects;
