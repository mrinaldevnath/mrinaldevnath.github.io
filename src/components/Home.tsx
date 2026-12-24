import React from 'react';
import Hero from './Hero';
import About from './About';
import RecentPublications from './RecentPublications';
import Experience from './Experience';
import Education from './Education';
import Projects from './Projects';
import Blog from './Blog';
import Leadership from './Leadership';
import Skills from './Skills';

const Home: React.FC = () => {
  return (
    <>
      <Hero />
      <About />
      <RecentPublications />
      <Experience />
      <Education />
      <Projects />
      <Blog />
      <Leadership />
      <Skills />
    </>
  );
};

export default Home;
