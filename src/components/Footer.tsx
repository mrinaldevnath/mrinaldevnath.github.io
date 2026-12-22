import React from 'react';
import { FileText, Github, Linkedin, Mail } from 'lucide-react';
import { profile } from '../data/profile';

const links = [
  { label: 'GitHub', href: profile.github, icon: Github },
  { label: 'LinkedIn', href: profile.linkedin, icon: Linkedin },
  { label: 'Resume', href: profile.resume, icon: FileText },
];

const Footer: React.FC = () => {
  return (
    <footer className="mt-12 bg-slate-900 py-12 text-slate-400 transition-colors duration-300 dark:bg-black">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-5 text-center sm:px-8 md:flex-row md:justify-between md:text-left">
        <div>
          <p className="font-medium text-slate-200">Research Scholar • IIT Kanpur</p>
          <a href={`mailto:${profile.email}`} className="mt-2 inline-flex items-center gap-2 transition-colors hover:text-white">
            <Mail size={16} />
            {profile.email}
          </a>
          <p className="mt-2 text-sm">
            &copy; {new Date().getFullYear()} {profile.name}.
          </p>
        </div>
        <div className="flex gap-3">
          {links.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              title={label}
              className="rounded-xl border border-slate-700 p-3 transition-all hover:-translate-y-0.5 hover:border-indigo-400 hover:text-white dark:border-slate-800"
            >
              <Icon size={20} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
