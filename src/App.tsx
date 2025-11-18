import { useState, useEffect } from 'react';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Portfolio } from './components/Portfolio';
import { ProjectDetail } from './components/ProjectDetail';
import { Vision } from './components/Vision';
import { Testimonials } from './components/Testimonials';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Toaster } from './components/ui/sonner';
import { getProjectById } from './data/projects';

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);

  useEffect(() => {
    // Check for user's preferred color scheme
    const isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    setDarkMode(isDark);
  }, []);

  useEffect(() => {
    // Apply dark mode class to document
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  useEffect(() => {
    // Scroll to top when project is selected or deselected
    if (selectedProjectId !== null) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [selectedProjectId]);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  const handleProjectClick = (projectId: string) => {
    setSelectedProjectId(projectId);
  };

  const handleBackToPortfolio = () => {
    setSelectedProjectId(null);
    // Scroll to portfolio section after a brief delay
    setTimeout(() => {
      const portfolioSection = document.getElementById('portfolio');
      if (portfolioSection) {
        portfolioSection.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  // If a project is selected, show the project detail page
  if (selectedProjectId) {
    const project = getProjectById(selectedProjectId);
    if (project) {
      return (
        <div className="min-h-screen">
          <Navigation darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
          <ProjectDetail project={project} onBack={handleBackToPortfolio} />
          <Footer />
          <Toaster />
        </div>
      );
    }
  }

  // Otherwise, show the main portfolio page
  return (
    <div className="min-h-screen">
      <Navigation darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
      <main>
        <Hero />
        <About />
        <Skills />
        <Portfolio onProjectClick={handleProjectClick} />
        <Vision />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <Toaster />
    </div>
  );
}