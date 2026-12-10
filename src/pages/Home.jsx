import PageTransition from "../components/PageTransition.jsx";
import HeroSection from "../sections/HeroSection.jsx";
import ProjectsSection from "../sections/ProjectsSection.jsx";
import AboutSection from "../sections/AboutSection.jsx";
import SkillsSection from "../sections/SkillsSection.jsx";
import ExperienceSection from "../sections/ExperienceSection.jsx";
import ContactSection from "../sections/ContactSection.jsx";

export default function Home() {
  return (
    <PageTransition>
      <HeroSection />
      <ProjectsSection limit={6} />
      <AboutSection />
      <SkillsSection />
      <ExperienceSection />
      <ContactSection />
    </PageTransition>
  );
}
