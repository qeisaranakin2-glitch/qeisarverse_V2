import { motion } from "framer-motion";
import { profile, projects } from "../data/projects.js";
import SectionHeading from "../components/SectionHeading.jsx";
import { fadeUp, stagger } from "../components/PageTransition.jsx";

const techCount = new Set(projects.flatMap((p) => p.techStack)).size;

const stats = [
  { value: String(projects.length).padStart(2, "0"), label: "Featured Projects" },
  { value: String(techCount).padStart(2, "0"), label: "Core Technologies" },
  { value: "Fullstack AI", label: "Primary Focus" }, // Diubah dari Frontend
];

export default function AboutSection({ headingAs = "h2" }) {
  return (
    <section aria-labelledby="about-heading" className="section-y border-t border-line bg-bg">
      <div className="page-x">
        <SectionHeading
          as={headingAs}
          eyebrow="About"
          title={<span id="about-heading">Interfaces that stay out of the way.</span>}
        />

        <div className="mt-16 grid gap-14 lg:grid-cols-12 lg:gap-16">
          
          {/* ==========================================
              KIRI: Teks Utama (Gaya Essay Majalah)
          ========================================== */}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            className="lg:col-span-7"
          >
            {/* Kalimat Pembuka Besar (Pull Quote) */}
            <motion.p variants={fadeUp} className="text-[clamp(1.6rem,3vw,2.2rem)] leading-[1.3] tracking-tight text-ink">
              {profile.summary}
            </motion.p>
            
            <motion.div variants={fadeUp} className="mt-10 space-y-6">
              <p className="text-[16px] leading-relaxed text-ink2 md:text-[17px]">
                I'm {profile.name}, a Fullstack AI Engineer based in {profile.location}. I build end-to-end 
                applications — from scalable backend APIs and database architecture to responsive frontends 
                and AI-powered features. I care about systems that are quiet, fast and precise.
              </p>
              <p className="text-[16px] leading-relaxed text-ink2 md:text-[17px]">
                My approach is simple: understand the problem first, design the data flow, then build with 
                clean and reusable components. Alongside fullstack development, I integrate machine learning 
                models into products — making intelligent features feel natural and useful, not gimmicky.
              </p>
            </motion.div>
          </motion.div>

          {/* ==========================================
              KANAN: Detail Info (Tanpa Kotak, Tanpa Ikon)
          ========================================== */}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            className="lg:col-span-4 lg:col-start-9 flex flex-col gap-10 mt-2"
          >
            {/* Location */}
            <motion.div variants={fadeUp}>
              <p className="text-[11px] font-mono uppercase tracking-[0.15em] text-ink3 mb-2">Based in</p>
              <p className="text-[15px] text-ink font-medium">{profile.location}</p>
            </motion.div>

            {/* Status */}
            <motion.div variants={fadeUp}>
              <p className="text-[11px] font-mono uppercase tracking-[0.15em] text-ink3 mb-2">Status</p>
              <p className="text-[15px] text-ink font-medium">{profile.availability}</p>
            </motion.div>

            {/* Focus */}
            <motion.div variants={fadeUp}>
              <p className="text-[11px] font-mono uppercase tracking-[0.15em] text-ink3 mb-2">Current Focus</p>
              <p className="text-[15px] text-ink2 leading-relaxed">
                Building fullstack applications with Node.js / Python, and integrating LLMs & ML models 
                into production-ready products.
              </p>
            </motion.div>

            {/* Interests */}
            <motion.div variants={fadeUp}>
              <p className="text-[11px] font-mono uppercase tracking-[0.15em] text-ink3 mb-2">Interests</p>
              <p className="text-[15px] text-ink2 leading-relaxed">
                AI engineering, scalable system design, interface engineering, motion design, and 
                developer experience.
              </p>
            </motion.div>
          </motion.div>
        </div>

        {/* ==========================================
            BAWAH: Statistik (Tipografi Bersih)
        ========================================== */}
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="mt-24 md:mt-32 pt-10 border-t border-line grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8"
        >
          {stats.map((s) => (
            <motion.div variants={fadeUp} key={s.label} className="flex flex-col gap-3">
              <p className="text-[clamp(2.5rem,5vw,4rem)] font-semibold tracking-tighter text-ink leading-none">
                {s.value}
              </p>
              <p className="text-[11px] font-mono uppercase tracking-[0.15em] text-ink3">
                {s.label}
              </p>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}