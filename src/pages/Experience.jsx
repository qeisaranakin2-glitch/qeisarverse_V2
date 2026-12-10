import PageTransition from "../components/PageTransition.jsx";
import ExperienceSection from "../sections/ExperienceSection.jsx";
import ContactSection from "../sections/ContactSection.jsx";

export default function Experience() {
  return (
    <PageTransition title="Experience">
      <div className="pt-24 md:pt-28">
        <ExperienceSection headingAs="h1" />
      </div>
      <ContactSection />
    </PageTransition>
  );
}
