import React, { useEffect, useLayoutEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Publications from './components/Publications';
import Footer from './components/Footer';
import BackgroundEffects from './components/BackgroundEffects';

// The address decides what shows: #publications is its own page, everything else is a section of the home page.
const readHash = () => decodeURIComponent(window.location.hash.slice(1));
const viewFor = (hash: string) => (hash === 'publications' ? 'publications' : 'home');

const App: React.FC = () => {
  const [hash, setHash] = useState(readHash);
  const [isDark, setIsDark] = useState(() => document.documentElement.classList.contains('dark'));
  const view = viewFor(hash);

  useEffect(() => {
    const update = () => setHash(readHash());
    window.addEventListener('hashchange', update);
    return () => window.removeEventListener('hashchange', update);
  }, []);

  // After switching pages, go to the section in the address, or to the top.
  useLayoutEffect(() => {
    const target = view === 'home' && hash ? document.getElementById(hash) : null;
    if (target) target.scrollIntoView({ behavior: 'instant' });
    else window.scrollTo({ top: 0, behavior: 'instant' });
    document.title =
      view === 'publications' ? 'Publications - Mrinal Devnath' : 'Mrinal Devnath - Research Portfolio';
  }, [view]);

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle('dark', next);
    try {
      localStorage.setItem('theme', next ? 'dark' : 'light');
    } catch {
      // Private browsing: the choice just isn't remembered.
    }
  };

  return (
    <div className="relative flex min-h-screen flex-col overflow-x-clip bg-slate-50 font-sans transition-colors duration-300 dark:bg-slate-950">
      <BackgroundEffects />
      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar view={view} isDark={isDark} toggleTheme={toggleTheme} />
        <main className="flex-grow">{view === 'home' ? <Home /> : <Publications />}</main>
        <Footer />
      </div>
    </div>
  );
};

export default App;
