import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react"; // <-- ArrowUpRight ditambahkan
import { projects, getProjectIndex } from "../data/projects.js";
import PageTransition, { fadeUp, stagger, reveal, ease } from "../components/PageTransition.jsx";
import ContactSection from "../sections/ContactSection.jsx";

export default function ProjectDetail() {
  const { id } = useParams();
  const [broken, setBroken] = useState(false);
  const index = getProjectIndex(id);

  if (index === -1) {
    return (
      <PageTransition title="Project not found">
        <section className="flex min-h-[100svh] items-center pb-20 pt-32">
          <div className="page-x max-w-2xl">
            <p className="meta">404 — Not found</p>
            <h1 className="mt-6 text-[clamp(2.2rem,5vw,3.4rem)] font-semibold leading-tight text-ink">
              That project doesn’t exist.
            </h1>
            <p className="mt-5 text-[16px] text-ink2">
              The link may be outdated. Browse all projects to find what you’re looking for.
            </p>
            <Link to="/projects" className="btn-primary mt-8">
              <ArrowLeft size={16} aria-hidden="true" />
              Back to Projects
            </Link>
          </div>
        </section>
      </PageTransition>
    );
  }

  const project = projects[index];
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  const number = String(index + 1).padStart(2, "0");
  const total = String(projects.length).padStart(2, "0");

  return (
    <PageTransition title={project.title}>
      <article className="pt-28 md:pt-36" key={project.id}>
        <div className="page-x">
          <Link
            to="/projects"
            className="group inline-flex items-center gap-2 text-[13.5px] text-ink3 transition-colors hover:text-ink"
          >
            <ArrowLeft size={15} aria-hidden="true" className="transition-transform duration-300 group-hover:-translate-x-1" />
            Projects
          </Link>

          {/* Hero */}
          <motion.div variants={stagger} initial="hidden" animate="show" className="mt-10">
            <div className="flex items-baseline justify-between border-b border-line pb-5">
              <motion.p variants={fadeUp} className="meta">
                {project.category}
              </motion.p>
              <motion.p variants={fadeUp} className="meta tabular-nums">
                {number} <span className="text-ink3/50">/</span> {total}
              </motion.p>
            </div>

            <h1 className="mt-8 max-w-5xl text-[clamp(2.4rem,6.5vw,5.5rem)] font-semibold leading-[1.02] tracking-[-0.02em] text-ink">
              <span className="block overflow-hidden pb-[0.08em]">
                <motion.span variants={reveal} className="block">
                  {project.title}
                </motion.span>
              </span>
            </h1>

            {/* Deskripsi & Tombol Live Site */}
            <div className="mt-6 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <motion.p
                variants={fadeUp}
                className="max-w-xl text-[17px] leading-relaxed text-ink2"
              >
                {project.desc}
              </motion.p>

              {/* ========================================== */}
              {/* TOMBOL LIVE SITE DISINI */}
              {/* ========================================== */}
              {project.liveUrl && (
                <motion.div variants={fadeUp} className="shrink-0 mb-1">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 rounded-full border border-line bg-surface px-5 py-2.5 text-[14px] font-medium text-ink transition-colors hover:bg-ink hover:text-bg"
                  >
                    Visit Live Site
                    <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </motion.div>
              )}
            </div>
          </motion.div>

          {/* Cover */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 0.2 }}
            className="relative mt-14 aspect-[16/10] overflow-hidden rounded-2xl border border-line bg-surface"
          >
            {!broken ? (
              <motion.img
                src={project.img}
                alt={`${project.title} — cover`}
                onError={() => setBroken(true)}
                initial={{ scale: 1.06 }}
                animate={{ scale: 1 }}
                transition={{ duration: 1.4, ease }}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="h-full w-full bg-gradient-to-br from-elevated via-surface to-bg2" aria-hidden="true" />
            )}
          </motion.div>

          {/* Meta — inline, tanpa kartu */}
          <dl className="mt-12 grid grid-cols-2 gap-y-8 border-t border-line pt-8 md:grid-cols-4 md:gap-8">
            <div>
              <dt className="meta">Role</dt>
              <dd className="mt-2 text-[15px] text-ink">{project.role}</dd>
            </div>
            <div>
              <dt className="meta">Year</dt>
              <dd className="mt-2 text-[15px] text-ink tabular-nums">{project.year}</dd>
            </div>
            <div className="col-span-2 md:col-span-1">
              <dt className="meta">Stack</dt>
              <dd className="mt-2 text-[15px] text-ink">
                {project.techStack.join(" · ")}
              </dd>
            </div>
            <div className="col-span-2 md:col-span-1">
              <dt className="meta">Category</dt>
              <dd className="mt-2 text-[15px] text-ink">{project.category}</dd>
            </div>
          </dl>

          {/* Overview — editorial, 1 kolom */}
          <div className="mt-20 md:mt-28 max-w-3xl">
            <p className="meta">Overview</p>
            <p className="mt-4 text-[clamp(1.15rem,1.8vw,1.35rem)] leading-[1.55] text-ink">
              {project.fullDesc}
            </p>
          </div>

          {/* Features — list bernomor */}
          <div className="mt-20 md:mt-28">
            <div className="flex items-baseline justify-between border-b border-line pb-4">
              <p className="meta">Key features</p>
              <span className="meta tabular-nums text-ink3">
                {String(project.features.length).padStart(2, "0")}
              </span>
            </div>
            <ul className="mt-8 grid gap-x-16 gap-y-8 md:grid-cols-2">
              {project.features.map((f, i) => (
                <li key={f} className="flex gap-5">
                  <span className="shrink-0 pt-0.5 text-[12px] font-mono tabular-nums text-ink3">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[16px] leading-relaxed text-ink2">{f}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Approach — pasangan Challenge/Solution, bukan 2 kartu */}
          <div className="mt-20 md:mt-28 grid gap-14 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <p className="meta">Approach</p>
              <h2 className="mt-4 text-[clamp(1.6rem,2.6vw,2.2rem)] font-semibold leading-tight tracking-tight text-ink">
                Constraints that shaped the work.
              </h2>
            </div>

            <div className="lg:col-span-8 space-y-10">
              {project.challenges.map((c, i) => (
                <div key={c} className="grid gap-5 border-t border-line pt-6 md:grid-cols-2 md:gap-10">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.18em] text-ink3">
                      Challenge
                    </p>
                    <p className="mt-3 text-[15.5px] leading-relaxed text-ink2">{c}</p>
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.18em] text-ink3">
                      Solution
                    </p>
                    <p className="mt-3 text-[15.5px] leading-relaxed text-ink">
                      {project.solutions[i] ?? "—"}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Prev / Next */}
        <nav aria-label="Project navigation" className="mt-24 border-t border-line">
          <div className="page-x grid md:grid-cols-2">
            <Link
              to={`/projects/${prev.id}`}
              className="group flex flex-col justify-between gap-6 py-10 md:py-14 md:pr-10"
            >
              <span className="meta flex items-center gap-2">
                <ArrowLeft size={13} aria-hidden="true" className="transition-transform duration-300 group-hover:-translate-x-1" />
                Previous
              </span>
              <span className="text-[clamp(1.3rem,2.4vw,1.75rem)] font-medium tracking-tight text-ink transition-colors group-hover:text-ink2">
                {prev.title}
              </span>
            </Link>
            <Link
              to={`/projects/${next.id}`}
              className="group flex flex-col justify-between gap-6 border-t border-line py-10 md:items-end md:border-l md:border-t-0 md:py-14 md:pl-10 md:text-right"
            >
              <span className="meta flex items-center gap-2">
                Next
                <ArrowRight size={13} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1" />
              </span>
              <span className="text-[clamp(1.3rem,2.4vw,1.75rem)] font-medium tracking-tight text-ink transition-colors group-hover:text-ink2">
                {next.title}
              </span>
            </Link>
          </div>
        </nav>
      </article>
      <ContactSection />
    </PageTransition>
  );
}