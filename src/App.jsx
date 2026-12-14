import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Education from './components/Education';
import Certifications from './components/Certifications';
import Achievements from './components/Achievements';
import Footer from './components/Footer';
import SpriteCompanion from './components/SpriteCompanion';

export default function App() {
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <>
      <Navbar onOpenContact={() => setContactOpen(true)} />
      <Hero />
      <About />
      <Skills />
      <Certifications />
      <Projects />
      <Experience />
      <Education />
      <Achievements />
      <Footer />
      <SpriteCompanion
        contactOpen={contactOpen}
        setContactOpen={setContactOpen}
      />
    </>
  );
}
