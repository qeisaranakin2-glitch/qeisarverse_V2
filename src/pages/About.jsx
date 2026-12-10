import PageTransition from "../components/PageTransition.jsx";
import AboutSection from "../sections/AboutSection.jsx";
import SkillsSection from "../sections/SkillsSection.jsx";
import ContactSection from "../sections/ContactSection.jsx";

export default function About() {
  return (
    <PageTransition title="About">
      <div className="pt-24 md:pt-28">
        <AboutSection headingAs="h1" />
      </div>
      <SkillsSection />
      <ContactSection />
    </PageTransition>
  );
}
