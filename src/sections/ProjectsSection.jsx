import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { projects } from "../data/projects.js";
import SectionHeading from "../components/SectionHeading.jsx";
import ProjectCard from "../components/ProjectCard.jsx";

export default function ProjectsSection({ limit, showHeading = true, headingAs = "h2" }) {
  const list = limit ? projects.slice(0, limit) : projects;

  return (
    <section aria-labelledby="projects-heading" className="section-y">
      <div className="page-x">
        {showHeading ? (
          <div className="mb-12 flex flex-col justify-between gap-6 md:mb-16 md:flex-row md:items-end">
            <SectionHeading
              as={headingAs}
              eyebrow="Selected work"
              title={<span id="projects-heading">Projects built with care for the details.</span>}
            >
              {/* Teks diperbarui agar sesuai dengan branding Fullstack AI */}
              A collection of full-stack web applications, corporate platforms, and interactive AI-driven experiments.
            </SectionHeading>
            {limit ? (
              <Link to="/projects" className="btn-secondary group shrink-0 self-start md:self-auto">
                All projects
                <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            ) : null}
          </div>
        ) : null}

        {/* Grid 2 kolom yang padat dan rapi */}
        <div className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:gap-x-12 lg:gap-y-16">
          {list.map((project, i) => (
            <ProjectCard 
              key={project.id} 
              project={project} 
              index={i} 
            />
          ))}
        </div>
      </div>
    </section>
  );
}