import './App.css';
import './ResponsiveOverrides.css';
import './Accessibility.css';

import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';

import HeroSection from './components/sections/HeroSection';
import AboutSection from './components/sections/AboutSection';
import ProjectsSection from './components/sections/ProjectsSection';
import JourneySection from './components/sections/JourneySection';
import SkillsSection from './components/sections/SkillsSection';
import ExperienceSection from './components/sections/ExperienceSection';
import ResumeSection from './components/sections/ResumeSection';
import CertificationsSection from './components/sections/CertificationsSection';
import ExperimentLabSection from './components/sections/ExperimentLabSection';
import KnowledgeArchiveSection from './components/sections/KnowledgeArchiveSection';
import GitHubSection from './components/sections/GitHubSection';
import ContactSection from './components/sections/ContactSection';

function App() {
  return (
    <div className="app">
      <a className="skip-to-content" href="#main-content">
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content" tabIndex={-1}>
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <JourneySection />
        <SkillsSection />
        <ExperienceSection />
        <ResumeSection />
        <CertificationsSection />
        <ExperimentLabSection />
        <KnowledgeArchiveSection />
        <GitHubSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}

export default App;