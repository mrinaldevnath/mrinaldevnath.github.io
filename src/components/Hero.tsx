import React from 'react';
import { ArrowDown, FileText, Github, Linkedin, Mail } from 'lucide-react';
import { profile } from '../data/profile';

const Hero: React.FC = () => {
  const blob = 'rounded-[30%_70%_70%_30%_/_30%_30%_70%_70%] group-hover:rounded-[50%]';
  const iconLink =
    'rounded-xl border border-slate-200 bg-white/80 p-3 text-slate-600 shadow-sm backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-indigo-200 hover:text-indigo-600 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-400 dark:hover:border-indigo-500 dark:hover:text-indigo-400';

  return (
    <div id="home" className="relative flex min-h-[92vh] items-center pb-16 pt-24 md:min-h-screen md:pb-24">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-9 px-5 text-center sm:px-8 md:flex-row md:gap-14 md:text-left lg:gap-20">
        <div className="group relative shrink-0">
          <div
            className={`absolute -inset-3 bg-gradient-to-tr from-indigo-500 via-purple-500 to-blue-500 opacity-25 blur-xl transition-all duration-500 group-hover:opacity-45 ${blob}`}
          ></div>
          <div
            className={`relative h-52 w-52 overflow-hidden border-4 border-white bg-gradient-to-br from-purple-100 via-indigo-100 to-blue-100 shadow-2xl shadow-indigo-900/20 transition-all duration-500 dark:border-slate-800 dark:from-purple-900/60 dark:via-indigo-900/60 dark:to-blue-900/60 md:h-72 md:w-72 lg:h-[22rem] lg:w-[22rem] ${blob}`}
          >
            <img
              src={profile.photo}
              alt={profile.name}
              width={460}
              height={460}
              className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
            />
          </div>
        </div>

        <div className="flex w-full flex-col items-center md:items-start">
          <div className="mb-6 inline-flex items-center rounded-full border border-slate-200 bg-white/60 px-4 py-2 shadow-sm backdrop-blur-sm dark:border-slate-700 dark:bg-slate-800/50">
            <span className="mr-2.5 h-2 w-2 animate-pulse rounded-full bg-indigo-500"></span>
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-200 md:text-sm">
              PhD Scholar @ IIT Kanpur
            </span>
          </div>

          <h1 className="mb-6 text-[2.6rem] font-bold leading-[1.05] tracking-tight text-slate-900 dark:text-white sm:text-6xl lg:text-7xl">
            {profile.name}
          </h1>

          <p className="mb-9 max-w-2xl text-balance text-lg font-light leading-relaxed text-slate-600 dark:text-slate-300 sm:text-xl xl:text-2xl xl:leading-normal">
            Exploring the internal mechanics and understanding the capabilities of{' '}
            <strong className="font-medium text-slate-800 dark:text-slate-100">Large Language Models</strong>.
          </p>

          <div className="flex w-full flex-wrap items-center justify-center gap-3 md:justify-start">
            <a
              href={`mailto:${profile.email}`}
              className="flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-slate-900 px-6 py-3 font-medium text-white shadow-lg transition-all hover:-translate-y-0.5 hover:bg-slate-800 hover:shadow-xl dark:bg-indigo-600 dark:hover:bg-indigo-500 sm:flex-none"
            >
              <Mail size={18} />
              Contact Me
            </a>
            <a
              href={profile.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white/80 px-6 py-3 font-medium text-slate-700 shadow-sm backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-indigo-300 hover:text-indigo-600 hover:shadow-md dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:border-indigo-500 dark:hover:text-indigo-400 sm:flex-none"
            >
              <FileText size={18} />
              Resume
            </a>
            <div className="flex w-full items-center justify-center gap-3 sm:ml-1 sm:w-auto">
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className={iconLink} aria-label="GitHub">
                <Github size={20} />
              </a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className={iconLink} aria-label="LinkedIn">
                <Linkedin size={20} />
              </a>
            </div>
          </div>
        </div>
      </div>

      <a
        href="#about"
        aria-label="Go to About Me"
        className="absolute bottom-6 left-1/2 -ml-5 hidden h-10 w-10 animate-bounce items-center justify-center text-slate-400 transition-colors hover:text-indigo-600 dark:text-slate-500 dark:hover:text-indigo-400 md:flex"
      >
        <ArrowDown size={24} />
      </a>
    </div>
  );
};

export default Hero;
