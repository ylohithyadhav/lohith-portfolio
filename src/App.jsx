import { useMemo, useState } from 'react';
import Footer from './components/layout/Footer';
import Navbar from './components/layout/Navbar';
import AboutSection from './components/sections/AboutSection';
import CertificationsSection from './components/sections/CertificationsSection';
import ContactSection from './components/sections/ContactSection';
import EducationSection from './components/sections/EducationSection';
import HeroSection from './components/sections/HeroSection';
import ProjectsSection from './components/sections/ProjectsSection';
import SkillsSection from './components/sections/SkillsSection';
import ResumeModal from './components/ui/ResumeModal';
import { NAV_LINKS } from './data/portfolioData';
import { useActiveSection } from './hooks/useActiveSection';

export default function App() {
  const sectionIds = useMemo(() => NAV_LINKS.map((item) => item.id), []);
  const activeSection = useActiveSection(sectionIds, 'home');
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  const openResume = () => setIsResumeOpen(true);
  const closeResume = () => setIsResumeOpen(false);

  return (
    <div className="portfolio-shell">
      <div className="ambient-backdrop no-print" aria-hidden="true">
        <div className="ambient-grid" />
      </div>

      <Navbar activeSection={activeSection} onOpenResume={openResume} />

      <main className="no-print">
        <HeroSection onOpenResume={openResume} />
        <AboutSection />
        <SkillsSection />
        <EducationSection />
        <ProjectsSection />
        <CertificationsSection />
        <ContactSection onOpenResume={openResume} />
      </main>

      <Footer />

      <ResumeModal isOpen={isResumeOpen} onClose={closeResume} />
    </div>
  );
}
