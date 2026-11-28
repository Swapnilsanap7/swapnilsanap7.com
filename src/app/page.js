import ScrollTracker from '../components/features/ScrollTracker';
import About from '../components/sections/About/About';
import Contact from '../components/sections/Contact/Contact';
import Experience from '../components/sections/Experience/Experience';
import Hero from '../components/sections/Hero/Hero';
import Project from '../components/sections/Project/Project';
import Skills from '../components/sections/Skills/Skills';

export default function Home() {
  return (
    <>
      <ScrollTracker />
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Project />
      <Contact />
    </>
  );
}
