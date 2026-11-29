import './App.css';

import Navbar from './components/layout/Navbar';
import HeroSection from './components/sections/HeroSection';
import AboutSection from './components/sections/AboutSection';
import ProjectsSection from './components/sections/ProjectsSection';

function App() {
  return (
    <div className="app">
      <Navbar />

      <main>
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
      </main>
    </div>
  );
}

export default App;