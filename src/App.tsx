import React, { useEffect } from 'react';
import { Navbar } from './components/common/Navbar';
import { HeroSection } from './components/sections/HeroSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { SkillsSection } from './components/sections/SkillsSection';
import { AboutSection } from './components/sections/AboutSection';
import { EducationSection } from './components/sections/EducationSection';
import { ActivitiesSection } from './components/sections/ActivitiesSection';
import { ContactSection } from './components/sections/ContactSection';
import { Footer } from './components/common/Footer';

const App: React.FC = () => {
  useEffect(() => {
    if (window.location.hash && !window.location.hash.startsWith('#/projects/')) {
      const el = document.querySelector(window.location.hash);
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 100);
      }
    }
  }, []);

  return (
    <div className="studio-rails min-h-screen bg-canvas text-content-primary flex flex-col selection:bg-brandCobalt/35 selection:text-white">
      <Navbar />

      <main id="main-content" className="flex-grow">
        <HeroSection />
        <ProjectsSection />
        <SkillsSection />
        <AboutSection />
        <EducationSection />
        <ActivitiesSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
};

export default App;
