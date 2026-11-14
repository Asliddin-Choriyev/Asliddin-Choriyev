import React, { useEffect } from 'react';
import { Navbar } from './components/common/Navbar';
import { HeroSection } from './components/sections/HeroSection';
import { AboutSection } from './components/sections/AboutSection';
import { EducationSection } from './components/sections/EducationSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { SkillsSection } from './components/sections/SkillsSection';
import { ActivitiesSection } from './components/sections/ActivitiesSection';
import { InsightsSection } from './components/sections/InsightsSection';
import { ContactSection } from './components/sections/ContactSection';
import { Footer } from './components/common/Footer';

const App: React.FC = () => {
  useEffect(() => {
    // Only scroll to element if hash is a standard anchor (not a deep-link route like #/projects/:slug)
    if (window.location.hash && !window.location.hash.startsWith('#/projects/')) {
      const el = document.querySelector(window.location.hash);
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 100);
      }
    }
  }, []);

  return (
    <div className="min-h-screen bg-canvas text-content-primary flex flex-col selection:bg-accent/20 selection:text-white">
      <Navbar />
      
      <main className="flex-grow">
        <HeroSection />
        <AboutSection />
        <EducationSection />
        <ProjectsSection />
        <SkillsSection />
        <ActivitiesSection />
        <InsightsSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
};

export default App;
