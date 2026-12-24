import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Publications from './components/Publications';
import BlogPost from './components/BlogPost';
import Footer from './components/Footer';
import BackgroundEffects from './components/BackgroundEffects';
import posts from './data/posts';

// The address decides what shows: /blog/<name>/ is a post, #publications is its own page,
// and everything else is a section of the home page.
const readHash = () => decodeURIComponent(window.location.hash.slice(1));
const viewFor = (hash: string) => (hash === 'publications' ? 'publications' : 'home');

const App: React.FC<{ path: string }> = ({ path }) => {
  const post = posts.find((p) => path.replace(/\/$/, '') === `/blog/${p.slug}`);
  const [hash, setHash] = useState('');
  const [isDark, setIsDark] = useState(false);
  const view = post ? 'blog' : viewFor(hash);
  const shownView = useRef(view);

  useLayoutEffect(() => {
    setHash(readHash());
    setIsDark(document.documentElement.classList.contains('dark'));
    // Coming from another page, open straight at the section in the address.
    const [visit] = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[];
    if (visit?.type === 'navigate') document.getElementById(readHash())?.scrollIntoView({ behavior: 'instant' });
  }, []);

  useEffect(() => {
    const update = () => setHash(readHash());
    window.addEventListener('hashchange', update);
    return () => window.removeEventListener('hashchange', update);
  }, []);

  // After switching pages, go to the section in the address, or to the top.
  useLayoutEffect(() => {
    if (view === shownView.current) return;
    shownView.current = view;
    const target = view === 'home' && hash ? document.getElementById(hash) : null;
    if (target) target.scrollIntoView({ behavior: 'instant' });
    else window.scrollTo({ top: 0, behavior: 'instant' });
    document.title =
      view === 'publications' ? 'Publications - Mrinal Devnath' : 'Mrinal Devnath - Research Portfolio';
    document.documentElement.style.visibility = '';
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
        <main className="flex-grow">
          {post ? <BlogPost post={post} /> : view === 'home' ? <Home /> : <Publications />}
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default App;
