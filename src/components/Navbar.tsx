import React, { useEffect, useState } from 'react';
import { Menu, X, Sun, Moon, FileText } from 'lucide-react';
import { profile } from '../data/profile';

interface NavbarProps {
  view: 'home' | 'publications' | 'blog';
  isDark: boolean;
  toggleTheme: () => void;
}

const navItems = [
  { name: 'Home', id: 'home' },
  { name: 'About', id: 'about' },
  { name: 'Publications', id: 'publications' },
  { name: 'Experience', id: 'experience' },
  { name: 'Education', id: 'education' },
  { name: 'Projects', id: 'projects' },
  { name: 'Blog', id: 'blog' },
  { name: 'Leadership', id: 'leadership' },
  { name: 'Skills', id: 'skills' },
];

const Navbar: React.FC<NavbarProps> = ({ view, isDark, toggleTheme }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [section, setSection] = useState('home');

  // Shades the bar once the page moves, and marks the section being read.
  useEffect(() => {
    const update = () => {
      setScrolled(window.scrollY > 20);
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      let current = 'home';
      for (const { id } of navItems) {
        const el = document.getElementById(id === 'publications' ? 'recent-publications' : id);
        if (el && (atEnd || el.getBoundingClientRect().top <= window.innerHeight * 0.35)) current = id;
      }
      setSection(current);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [view]);

  useEffect(() => {
    if (!isOpen) return;
    const close = (e: KeyboardEvent) => e.key === 'Escape' && setIsOpen(false);
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [isOpen]);

  const active = view === 'home' ? section : view;
  const themeButton = (
    <button
      onClick={toggleTheme}
      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-slate-500 transition-colors hover:bg-slate-100 hover:text-indigo-600 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-indigo-400"
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      {isDark ? <Sun size={20} /> : <Moon size={20} />}
    </button>
  );

  return (
    <nav
      aria-label="Main"
      className={`fixed left-0 top-0 z-50 w-full border-b transition-all duration-300 ${
        scrolled || isOpen
          ? 'border-slate-200/70 bg-white/90 shadow-sm backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/90'
          : 'border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a
          href="/#home"
          onClick={() => setIsOpen(false)}
          className={`mr-4 shrink-0 text-xl font-bold tracking-tight transition-colors ${
            scrolled ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-900 dark:text-white'
          }`}
        >
          Mrinal<span className="font-light text-slate-500 dark:text-slate-400">Devnath</span>
        </a>

        {/* Desktop */}
        <div className="hidden items-center lg:flex">
          {navItems.slice(1).map((item) => (
            <a
              key={item.id}
              href={`/#${item.id}`}
              aria-current={active === item.id ? 'true' : undefined}
              className={`whitespace-nowrap rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${
                active === item.id
                  ? 'bg-indigo-50 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-300'
                  : 'text-slate-600 hover:text-indigo-600 dark:text-slate-300 dark:hover:text-indigo-400'
              }`}
            >
              {item.name}
            </a>
          ))}
          <div className="mx-3 h-5 w-px bg-slate-200 dark:bg-slate-700"></div>
          <a
            href={profile.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="mr-2 flex items-center gap-1.5 whitespace-nowrap text-sm font-medium text-slate-600 transition-colors hover:text-indigo-600 dark:text-slate-300 dark:hover:text-indigo-400"
          >
            <FileText size={15} />
            Resume
          </a>
          {themeButton}
        </div>

        {/* Mobile */}
        <div className="-mr-2 flex items-center gap-1 lg:hidden">
          {themeButton}
          <button
            className="flex h-10 w-10 items-center justify-center text-slate-700 dark:text-slate-200"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Menu"
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="absolute left-0 top-16 max-h-[80vh] w-full overflow-y-auto border-t border-slate-100 bg-white px-5 py-3 shadow-xl dark:border-slate-800 dark:bg-slate-900 sm:px-8 lg:hidden">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`/#${item.id}`}
              onClick={() => setIsOpen(false)}
              className={`block border-b border-slate-100 py-3 text-base font-medium dark:border-slate-800 ${
                active === item.id ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              {item.name}
            </a>
          ))}
          <a
            href={profile.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 py-3 text-base font-medium text-slate-600 dark:text-slate-300"
          >
            <FileText size={18} />
            Resume
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
