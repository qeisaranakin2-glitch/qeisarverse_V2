import { useRef } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import SectionHeading from "../components/SectionHeading.jsx";

const items = [
  {
    org: "Jasapro Total Survei",
    role: "Full Stack Web Developer",
    date: "Apr 2024 — Nov 2024",
    type: "Freelance",
    desc: "Developed the company website using React.js and Tailwind CSS. Built both frontend and backend capabilities utilizing Supabase, and integrated an image classification machine learning model to detect and classify skin disease types.",
    tech: ["React.js", "Tailwind CSS", "Supabase", "Machine Learning"],
    highlight: "Shipped an AI-powered feature to production.",
  },
  {
    org: "Endemix Nusantara",
    role: "Web Developer",
    date: "Sep 2024 — Nov 2024",
    type: "Freelance",
    desc: "Built the Endemix Nusantara website to showcase company information and product catalogs. Designed and implemented the interface to be fully responsive and user-friendly using React.js and Tailwind CSS.",
    tech: ["React.js", "JavaScript", "Tailwind CSS"],
    highlight: "Delivered a product-ready brand site end-to-end.",
  },
  {
    org: "PT Melindo Perkasa Utama",
    role: "Frontend Developer",
    date: "Jan 2022 — Mar 2022",
    type: "Internship",
    desc: "Assisted in the development and maintenance of the company website. Improved visual appearance, fixed page structures, and resolved UI issues to ensure a smoother cross-browser user experience.",
    tech: ["HTML", "CSS", "JavaScript"],
    highlight: "Modernized legacy UI across the corporate site.",
  },
];

const spring = { stiffness: 200, damping: 20, mass: 0.6 };

function ExperienceCard({ item, index, reduce }) {
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);

  const rotateY = useSpring(useTransform(px, [0, 1], [-6, 6]), spring);
  const rotateX = useSpring(useTransform(py, [0, 1], [5, -5]), spring);
  const glareX = useTransform(px, (v) => `${v * 100}%`);
  const glareY = useTransform(py, (v) => `${v * 100}%`);
  const glare = useMotionTemplate`radial-gradient(500px circle at ${glareX} ${glareY}, rgba(59, 130, 246, 0.14), transparent 60%)`;

  const onMove = (e) => {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
  };
  const onLeave = () => {
    px.set(0.5);
    py.set(0.5);
  };

  const layer = (z) => (reduce ? undefined : { transform: `translateZ(${z}px)` });

  return (
    <motion.div
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={{
        rotateX: reduce ? 0 : rotateX,
        rotateY: reduce ? 0 : rotateY,
        transformPerspective: 1200,
        transformStyle: "preserve-3d",
      }}
      className="group relative rounded-2xl p-[1px] bg-gradient-to-br from-white/10 via-white/[0.03] to-transparent"
    >
      {/* Inner Card */}
      <div className="relative rounded-2xl bg-bg2/80 backdrop-blur-xl p-6 md:p-9 overflow-hidden">
        
        {/* Glare overlay */}
        {!reduce && (
          <motion.span
            aria-hidden="true"
            style={{ background: glare }}
            className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          />
        )}

        {/* Top Row: Number + Type + Date */}
        <div
          className="relative flex items-start justify-between gap-4 mb-6"
          style={layer(24)}
        >
          <div className="flex items-baseline gap-4">
            <span className="text-[2.5rem] md:text-[3.5rem] font-semibold leading-none tracking-tighter text-ink3/40 select-none">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-ink3">
              {item.type}
            </span>
          </div>
          <p className="text-[12px] md:text-[13px] font-mono text-ink3 whitespace-nowrap mt-2">
            {item.date}
          </p>
        </div>

        {/* Role + Org */}
        <div style={layer(40)}>
          <h3 className="text-[clamp(1.5rem,2.8vw,2.2rem)] font-semibold leading-tight tracking-tight text-ink">
            {item.org}
          </h3>
          <p className="mt-1.5 text-[15px] font-medium text-blue">
            {item.role}
          </p>
        </div>

        {/* Description */}
        <p
          className="mt-4 text-[15px] leading-relaxed text-ink2 max-w-2xl"
          style={layer(16)}
        >
          {item.desc}
        </p>

        {/* Highlight Quote */}
        <p
          className="mt-4 pl-4 border-l-2 border-emerald/40 text-[14px] italic text-ink2/90"
          style={layer(20)}
        >
          {item.highlight}
        </p>

        {/* Tech Stack - as text */}
        <p className="mt-6 text-[12.5px] font-mono text-ink3" style={layer(24)}>
          {item.tech.join("  ·  ")}
        </p>
      </div>
    </motion.div>
  );
}

export default function ExperienceSection({ headingAs = "h2" }) {
  const reduce = useReducedMotion();
  const listRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 70%", "end 60%"],
  });
  const lineScale = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 25,
    mass: 0.4,
  });

  return (
    <section
      aria-labelledby="experience-heading"
      className="section-y border-t border-line bg-bg relative overflow-hidden"
    >
      {/* Subtle background grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
          backgroundSize: "80px 80px",
          maskImage:
            "radial-gradient(ellipse 80% 60% at 50% 0%, black 40%, transparent 100%)",
        }}
      />

      <div className="page-x relative">
        <SectionHeading
          as={headingAs}
          eyebrow="Experience"
          title={
            <span id="experience-heading">Where I've been building.</span>
          }
        >
          A timeline of my professional journey — from frontend web development
          to full-stack engineering, integrating modern tools and AI-driven
          features.
        </SectionHeading>

        <div
          ref={listRef}
          className="relative mt-16 md:mt-24 max-w-4xl"
          style={{ perspective: 1400 }}
        >
          {/* Vertical timeline track (static) */}
          <div className="absolute left-[11px] md:left-[15px] top-2 bottom-2 w-[2px] bg-line" />

          {/* Animated glowing line */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: reduce ? 1 : lineScale, transformOrigin: "top" }}
            className="absolute left-[11px] md:left-[15px] top-2 bottom-2 w-[2px] bg-gradient-to-b from-blue via-blue to-blue/30"
          />

          <div className="space-y-8 md:space-y-10">
            {items.map((item, i) => (
              <motion.div
                key={item.org}
                initial={reduce ? false : { opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{
                  type: "spring",
                  stiffness: 80,
                  damping: 20,
                  mass: 0.9,
                  delay: i * 0.08,
                }}
                className="relative pl-10 md:pl-16"
              >
                {/* Timeline Node */}
                <motion.span
                  aria-hidden="true"
                  initial={reduce ? false : { scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 14,
                    delay: 0.2 + i * 0.08,
                  }}
                  className="absolute left-0 top-8 flex h-[22px] w-[22px] md:h-[30px] md:w-[30px] items-center justify-center"
                >
                  <span className="absolute inset-0 rounded-full bg-blue/20 animate-ping" />
                  <span className="relative flex h-3 w-3 md:h-4 md:w-4 rounded-full bg-blue ring-4 ring-bg2" />
                </motion.span>

                <ExperienceCard item={item} index={i} reduce={reduce} />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}