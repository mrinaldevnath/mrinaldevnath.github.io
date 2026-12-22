import React from 'react';
import Section from './Section';
import { Users, Music, Palette, Book, Instagram } from 'lucide-react';
import { profile } from '../data/profile';

const roles = [
  { title: 'Vice President', place: 'Rotaract Club of Youth, IIITM Gwalior' },
  { title: 'Cultural Member', place: 'SAC Cultural, IIITM Gwalior' },
  { title: 'Dramatics', place: 'Member of Manchtantra (Dramatics Club)' },
];

const hobbies = [
  { label: 'Art & Craft', icon: Palette, color: 'text-indigo-500' },
  { label: 'Music', icon: Music, color: 'text-pink-500' },
  { label: 'Reading Novels', icon: Book, color: 'text-emerald-500' },
];

const Leadership: React.FC = () => {
  return (
    <Section id="leadership" title="Leadership & Community">
      <div className="grid gap-6 md:grid-cols-2">
        <div className="card p-6 md:p-8">
          <h3 className="mb-6 flex items-center gap-3 text-lg font-bold text-slate-900 dark:text-slate-100">
            <span className="icon-tile">
              <Users size={20} />
            </span>
            Positions of Responsibility
          </h3>
          <ul className="space-y-5">
            {roles.map((role) => (
              <li
                key={role.title}
                className="border-l-2 border-indigo-100 pl-4 transition-colors hover:border-indigo-500 dark:border-slate-700 dark:hover:border-indigo-500"
              >
                <p className="font-semibold text-slate-800 dark:text-slate-200">{role.title}</p>
                <p className="text-slate-600 dark:text-slate-400">{role.place}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col rounded-2xl border border-indigo-100 bg-gradient-to-br from-indigo-50 to-purple-50 p-6 dark:border-indigo-900/40 dark:from-indigo-950/60 dark:to-purple-950/40 md:p-8">
          <h3 className="mb-6 flex items-center gap-3 text-lg font-bold text-slate-900 dark:text-slate-100">
            <span className="icon-tile bg-indigo-100 dark:bg-indigo-800/50">
              <Palette size={20} />
            </span>
            Hobbies & Creative Portfolio
          </h3>
          <ul className="mb-8 flex flex-wrap gap-3">
            {hobbies.map(({ label, icon: Icon, color }) => (
              <li
                key={label}
                className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 font-semibold text-slate-700 shadow-sm dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                <Icon size={16} className={color} />
                {label}
              </li>
            ))}
          </ul>
          <a
            href={profile.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-auto flex w-full items-center justify-center gap-2 rounded-xl border border-indigo-200 bg-white/70 px-4 py-3 font-semibold text-indigo-700 transition-all hover:-translate-y-0.5 hover:bg-white hover:shadow-md dark:border-indigo-800/50 dark:bg-slate-800/50 dark:text-indigo-300 dark:hover:bg-slate-800"
          >
            <Instagram size={20} />
            Check out my art & sketches
          </a>
        </div>
      </div>
    </Section>
  );
};

export default Leadership;
