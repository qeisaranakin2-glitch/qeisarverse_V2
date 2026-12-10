import ProjectsSection from "../sections/ProjectsSection.jsx";
import PageTransition from "../components/PageTransition.jsx";

export default function Projects() {
  return (
    <PageTransition title="Projects">
      <div className="pt-32 pb-24">
        <ProjectsSection />
      </div>
    </PageTransition>
  );
}