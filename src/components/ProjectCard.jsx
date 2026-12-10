import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { fadeUp } from "./PageTransition.jsx";

export default function ProjectCard({ project, index }) {
  const [broken, setBroken] = useState(false);
  const number = String(index + 1).padStart(2, "0");

  return (
    <motion.article
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-50px" }}
      className="group relative flex flex-col w-full"
    >
      <Link to={"/projects/" + project.id} className="block w-full">
        
        {/* Gambar dibuat lebih pendek (aspect 16/10) supaya hemat tempat */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface">
          {!broken ? (
            <img
              src={project.img}
              alt={project.title}
              loading="lazy"
              onError={() => setBroken(true)}
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          ) : (
            <div className="h-full w-full bg-gradient-to-br from-elevated to-surface" aria-hidden="true" />
          )}
        </div>

        {/* Teks di bawah gambar */}
        <div className="mt-4 flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-3 mb-1.5">
              <span className="font-mono text-[11px] text-ink3">{number}</span>
              <span className="text-[10px] font-medium uppercase tracking-[0.15em] text-ink3">
                {project.category}
              </span>
            </div>
            
            <h3 className="text-[1.35rem] font-semibold tracking-tight text-ink transition-colors group-hover:text-ink2">
              {project.title}
            </h3>
            
            <p className="mt-1.5 line-clamp-2 max-w-md text-[14px] leading-relaxed text-ink2">
              {project.desc}
            </p>
          </div>

          <span className="mt-1 flex shrink-0 h-9 w-9 items-center justify-center rounded-full text-ink transition-all duration-300 group-hover:bg-ink group-hover:text-bg">
            <ArrowUpRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </span>
        </div>
      </Link>
    </motion.article>
  );
}