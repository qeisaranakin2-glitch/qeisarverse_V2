#!/usr/bin/env node
/* Generates the "portfolio-dark" React + Vite + Tailwind multi-page portfolio.
   Usage: node generate-dark.cjs
   Only touches files inside ./portfolio-dark — nothing else is deleted. */

const fs = require("fs");
const path = require("path");

const ROOT = path.join(process.cwd(), "portfolio-dark");
const written = [];

function write(rel, content) {
  const file = path.join(ROOT, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content.replace(/^\n/, ""), "utf8");
  written.push(rel);
}

if (fs.existsSync(ROOT)) {
  console.log("portfolio-dark/ already exists — generated files will be overwritten, other files are left untouched.\n");
}
fs.mkdirSync(ROOT, { recursive: true });

/* ------------------------------------------------------------------ */
/* Config files                                                        */
/* ------------------------------------------------------------------ */

write("package.json", String.raw`
{
  "name": "portfolio-dark",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "framer-motion": "^11.11.17",
    "lucide-react": "^0.460.0",
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "react-router-dom": "^6.28.0"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.3.4",
    "autoprefixer": "^10.4.20",
    "postcss": "^8.4.49",
    "tailwindcss": "^3.4.15",
    "vite": "^5.4.11"
  }
}
`);

write("vite.config.js", String.raw`
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: { port: 5173, open: false },
});
`);

write("tailwind.config.js", String.raw`
/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#09090b",
        bg2: "#0f0f12",
        surface: "#18181b",
        elevated: "#202024",
        line: "#27272a",
        ink: "#ededed",
        ink2: "#a1a1aa",
        ink3: "#71717a",
        blue: "#3b82f6",
        emerald: "#10b981",
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      keyframes: {
        pulseDot: {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.45", transform: "scale(1.6)" },
        },
      },
      animation: {
        pulseDot: "pulseDot 2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
`);

write("postcss.config.js", String.raw`
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
`);

write("index.html", String.raw`
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="theme-color" content="#09090b" />
    <title>Qeisar Ahmad Anakin — Frontend Engineer &amp; Tech Developer</title>
    <meta
      name="description"
      content="Portfolio of Qeisar Ahmad Anakin, a Frontend Engineer and Tech Developer from Bekasi, Indonesia, building modern web applications and intuitive interfaces."
    />
    <meta property="og:type" content="website" />
    <meta property="og:title" content="Qeisar Ahmad Anakin — Frontend Engineer &amp; Tech Developer" />
    <meta
      property="og:description"
      content="Building digital experiences that feel different. Selected work, skills and contact details."
    />
    <meta
      property="og:image"
      content="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=70"
    />
    <meta name="twitter:card" content="summary_large_image" />
    <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' rx='24' fill='%2318181b'/%3E%3Ctext x='50' y='64' font-size='46' font-family='sans-serif' font-weight='700' text-anchor='middle' fill='%23ededed'%3EQA%3C/text%3E%3C/svg%3E" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap"
      rel="stylesheet"
    />
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
`);

/* ------------------------------------------------------------------ */
/* Core src files                                                      */
/* ------------------------------------------------------------------ */

write("src/main.jsx", String.raw`
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import App from "./App.jsx";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <MotionConfig reducedMotion="user">
        <App />
      </MotionConfig>
    </BrowserRouter>
  </React.StrictMode>
);
`);

write("src/index.css", String.raw`
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  html {
    scroll-behavior: smooth;
    background-color: #09090b;
    -webkit-text-size-adjust: 100%;
  }
  body {
    @apply bg-bg font-sans text-ink antialiased;
    overflow-x: hidden;
    font-size: 17px;
    line-height: 1.65;
  }
  h1, h2, h3, h4 {
    letter-spacing: -0.035em;
    line-height: 1.02;
  }
  ::selection {
    background: rgba(59, 130, 246, 0.35);
    color: #ffffff;
  }
  :focus-visible {
    outline: 2px solid #3b82f6;
    outline-offset: 3px;
    border-radius: 6px;
  }
  img {
    display: block;
    max-width: 100%;
  }
}

@layer components {
  .page-x {
    @apply mx-auto w-full max-w-[1440px] px-[22px] md:px-12 lg:px-20 xl:px-28;
  }
  .section-y {
    @apply py-24 md:py-32 lg:py-40;
  }
  .meta {
    @apply font-mono text-[12px] tracking-[0.04em] text-ink3;
  }
  .chip {
    @apply inline-flex items-center rounded-full border border-line bg-surface/70 px-3 py-1 font-mono text-[11.5px] text-ink2 transition-colors duration-300;
  }
  .btn-primary {
    @apply inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-ink px-7 text-[14px] font-medium text-bg transition-all duration-300 hover:bg-white;
  }
  .btn-secondary {
    @apply inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-line bg-surface/60 px-7 text-[14px] font-medium text-ink transition-all duration-300 hover:border-ink3 hover:bg-elevated;
  }
}

.glow-line {
  background: linear-gradient(90deg, transparent, rgba(59, 130, 246, 0.5), transparent);
}

@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
`);

write("src/App.jsx", String.raw`
import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import ScrollToTop from "./components/ScrollToTop.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Projects from "./pages/Projects.jsx";
import ProjectDetail from "./pages/ProjectDetail.jsx";
import Experience from "./pages/Experience.jsx";
import Contact from "./pages/Contact.jsx";
import NotFound from "./pages/NotFound.jsx";

export default function App() {
  const location = useLocation();

  return (
    <div className="relative min-h-screen overflow-x-clip bg-bg">
      <a
        href="#main"
        className="sr-only z-[100] rounded-full bg-ink px-4 py-2 text-sm text-bg focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <ScrollToTop />
      <Navbar />
      <AnimatePresence mode="wait" initial={false}>
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:id" element={<ProjectDetail />} />
          <Route path="/experience" element={<Experience />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </AnimatePresence>
      <Footer />
    </div>
  );
}
`);

/* ------------------------------------------------------------------ */
/* Data                                                                */
/* ------------------------------------------------------------------ */

write("src/data/projects.js", String.raw`
export const profile = {
  name: "Qeisar Ahmad Anakin",
  shortName: "Qeisar",
  title: "Frontend Engineer & Tech Developer",
  location: "Bekasi, Indonesia",
  availability: "Open to Opportunities",
  summary:
    "A developer focused on building modern web applications, intuitive user interfaces, and technology-driven solutions.",
  email: "hello@example.com",
  socials: [
    { label: "GitHub", href: "https://github.com" },
    { label: "LinkedIn", href: "https://www.linkedin.com" },
  ],
};

export const projects = [
  {
    id: "jasapro-total-survei",
    title: "JASAPRO TOTAL SURVEI",
    tag: "Web App",
    category: "Web Application",
    year: "TBA",
    desc: "A React interface for a survey-focused service, built around clear information and a responsive layout.",
    fullDesc:
      "JASAPRO TOTAL SURVEI is a web project built with React. This description is an honest placeholder: it outlines the intent of the project (a clear, responsive interface for a survey-oriented service) and is meant to be replaced with the real brief, goals and outcomes when you are ready.",
    techStack: ["React"],
    role: "Frontend Developer",
    img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1600&q=75",
    featured: true,
    challenges: [
      "Presenting service information so visitors can scan it quickly on any screen size.",
      "Keeping components reusable so new pages stay visually consistent.",
    ],
    solutions: [
      "Composed the interface from small React components with a shared layout and spacing system.",
      "Used a mobile-first responsive structure so content reflows cleanly across breakpoints.",
    ],
    features: [
      "Component-based React architecture",
      "Responsive layout for mobile and desktop",
      "Clear content hierarchy and navigation",
    ],
  },
  {
    id: "endemix-nusantara",
    title: "ENDEMIX NUSANTARA",
    tag: "Web App",
    category: "Web Application",
    year: "TBA",
    desc: "A React project with an Indonesian identity, focused on presenting content in an engaging, visual way.",
    fullDesc:
      "ENDEMIX NUSANTARA is a React-based web project with a distinctly Indonesian theme. This is a placeholder description that can be edited later with the real concept, audience and results. It currently highlights the focus on visual storytelling and a smooth browsing experience.",
    techStack: ["React"],
    role: "Frontend Developer",
    img: "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&w=1600&q=75",
    featured: true,
    challenges: [
      "Balancing rich imagery with fast, comfortable page loading.",
      "Organising content so exploring it feels natural rather than overwhelming.",
    ],
    solutions: [
      "Used lazy-loaded imagery and sensible image sizing to keep pages light.",
      "Structured content into focused sections with consistent card patterns.",
    ],
    features: [
      "Image-led, editorial presentation",
      "Reusable React components",
      "Responsive navigation and layout",
    ],
  },
  {
    id: "skin-disease-detection",
    title: "SKIN DISEASE DETECTION",
    tag: "Machine Learning",
    category: "AI & Machine Learning",
    year: "TBA",
    desc: "An image-classification project that explores how TensorFlow models can assist with recognising skin conditions.",
    fullDesc:
      "SKIN DISEASE DETECTION is a machine-learning project built with Python and TensorFlow. It explores image classification as a way to recognise visual patterns associated with skin conditions. It is a learning and research project, not a medical tool. Model details, datasets and results are intentionally left as editable placeholders.",
    techStack: ["Python", "TensorFlow"],
    role: "Developer",
    img: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1600&q=75",
    featured: true,
    challenges: [
      "Preparing and structuring image data so a model can learn from it reliably.",
      "Understanding the limits of a model and communicating that it is not a diagnostic tool.",
    ],
    solutions: [
      "Followed a standard TensorFlow workflow: data preparation, training and evaluation.",
      "Framed the project clearly as an educational exploration of image classification.",
    ],
    features: [
      "Image classification with TensorFlow",
      "Python-based data and training pipeline",
      "Experimentation-friendly project structure",
    ],
  },
  {
    id: "finance-tracker",
    title: "FINANCE TRACKER",
    tag: "Web App",
    category: "Productivity Tool",
    year: "TBA",
    desc: "A JavaScript tool for recording income and expenses and keeping personal finances easy to read.",
    fullDesc:
      "FINANCE TRACKER is a JavaScript project for tracking personal income and expenses. This description is a placeholder that reflects the intended purpose of the tool; feel free to replace it with the actual feature set and screenshots once finalised.",
    techStack: ["JavaScript"],
    role: "Developer",
    img: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1600&q=75",
    featured: false,
    challenges: [
      "Keeping totals and entries accurate as the user adds, edits and removes records.",
      "Presenting numbers so they are easy to understand at a glance.",
    ],
    solutions: [
      "Centralised the calculation logic so every view reads from the same data.",
      "Used clear typography and spacing to make amounts and categories scannable.",
    ],
    features: [
      "Add and review income and expenses",
      "Running totals and summaries",
      "Plain JavaScript logic that is easy to extend",
    ],
  },
  {
    id: "personal-notes",
    title: "PERSONAL NOTES",
    tag: "Web App",
    category: "Productivity Tool",
    year: "TBA",
    desc: "A focused React notes app designed for quick capture and a calm writing experience.",
    fullDesc:
      "PERSONAL NOTES is a React application for capturing and organising notes. This is an honest placeholder description that can be edited later with the real feature list. The emphasis is on a calm interface and fast, low-friction interaction.",
    techStack: ["React"],
    role: "Frontend Developer",
    img: "https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=1600&q=75",
    featured: false,
    challenges: [
      "Making note creation and editing feel instant and distraction-free.",
      "Managing application state cleanly as the number of notes grows.",
    ],
    solutions: [
      "Used React state and small focused components for predictable updates.",
      "Kept the interface minimal so the content stays the focus.",
    ],
    features: [
      "Create, edit and delete notes",
      "Minimal, distraction-free interface",
      "Component-driven React structure",
    ],
  },
];

export function getProjectIndex(id) {
  return projects.findIndex((p) => p.id === id);
}
`);

/* ------------------------------------------------------------------ */
/* Components                                                          */
/* ------------------------------------------------------------------ */

write("src/components/PageTransition.jsx", String.raw`
import { useEffect } from "react";
import { motion } from "framer-motion";
import { profile } from "../data/projects.js";

export const ease = [0.22, 1, 0.36, 1];

export const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
};

export const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
};

export const reveal = {
  hidden: { y: "110%" },
  show: { y: 0, transition: { duration: 0.9, ease } },
};

export default function PageTransition({ title, children }) {
  useEffect(() => {
    document.title = title
      ? title + " — " + profile.name
      : profile.name + " — " + profile.title;
  }, [title]);

  return (
    <motion.main
      id="main"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.32, ease }}
    >
      {children}
    </motion.main>
  );
}
`);

write("src/components/ScrollToTop.jsx", String.raw`
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [pathname]);

  return null;
}
`);

write("src/components/SectionHeading.jsx", String.raw`
import { motion } from "framer-motion";
import { fadeUp, stagger } from "./PageTransition.jsx";

export default function SectionHeading({ eyebrow, title, children, as = "h2", className = "" }) {
  const Heading = as;
  return (
    <motion.div
      variants={stagger}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      className={"max-w-4xl " + className}
    >
      {eyebrow ? (
        <motion.p variants={fadeUp} className="meta mb-6 flex items-center gap-3">
          <span className="h-px w-8 bg-blue" aria-hidden="true" />
          {eyebrow}
        </motion.p>
      ) : null}
      <motion.div variants={fadeUp}>
        <Heading className="text-[clamp(2.4rem,6vw,4.5rem)] font-semibold text-ink">{title}</Heading>
      </motion.div>
      {children ? (
        <motion.p variants={fadeUp} className="mt-6 max-w-2xl text-[17px] text-ink2 md:text-[19px]">
          {children}
        </motion.p>
      ) : null}
    </motion.div>
  );
}
`);

write("src/components/Navbar.jsx", String.raw`
import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { profile } from "../data/projects.js";
import { ease } from "./PageTransition.jsx";

const links = [
  { to: "/", label: "Home", end: true },
  { to: "/about", label: "About" },
  { to: "/projects", label: "Projects" },
  { to: "/experience", label: "Experience" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-6 md:pt-5">
      <nav
        aria-label="Primary"
        className={
          "mx-auto flex h-14 max-w-[1240px] items-center justify-between rounded-full border pl-3 pr-2 backdrop-blur-xl transition-all duration-500 md:h-[60px] md:pl-4 " +
          (scrolled || open
            ? "border-line bg-bg/85 shadow-[0_8px_40px_rgba(0,0,0,0.45)]"
            : "border-white/5 bg-bg/40")
        }
      >
        <Link
          to="/"
          aria-label="Qeisar Ahmad Anakin — home"
          className="flex items-center gap-3 rounded-full"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-line bg-surface font-mono text-[13px] font-medium text-ink">
            QA
          </span>
          <span className="hidden text-[14px] font-medium tracking-tight text-ink sm:block">
            {profile.shortName}
          </span>
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <li key={l.to}>
              <NavLink
                to={l.to}
                end={l.end}
                className={({ isActive }) =>
                  "relative block rounded-full px-4 py-2 text-[13.5px] transition-colors duration-300 " +
                  (isActive ? "text-ink" : "text-ink2 hover:text-ink")
                }
              >
                {({ isActive }) => (
                  <>
                    {isActive ? (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 rounded-full bg-elevated"
                        transition={{ type: "spring", stiffness: 420, damping: 36 }}
                      />
                    ) : null}
                    <span className="relative">{l.label}</span>
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <span className="mr-2 hidden items-center gap-2 font-mono text-[11.5px] text-ink2 lg:flex">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-pulseDot rounded-full bg-emerald" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald" />
            </span>
            {profile.availability}
          </span>
          <Link
            to="/contact"
            className="hidden min-h-[42px] items-center gap-1.5 rounded-full bg-ink px-5 text-[13.5px] font-medium text-bg transition-colors duration-300 hover:bg-white md:inline-flex"
          >
            Contact
            <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-surface text-ink md:hidden"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.28, ease }}
            className="mx-auto mt-2 max-w-[1240px] rounded-3xl border border-line bg-bg2/95 p-3 backdrop-blur-xl md:hidden"
          >
            <ul className="flex flex-col">
              {links.concat([{ to: "/contact", label: "Contact" }]).map((l, i) => (
                <motion.li
                  key={l.to}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i, duration: 0.3, ease }}
                >
                  <NavLink
                    to={l.to}
                    end={l.end}
                    className={({ isActive }) =>
                      "flex min-h-[52px] items-center justify-between rounded-2xl px-4 text-[20px] font-medium tracking-tight " +
                      (isActive ? "bg-elevated text-ink" : "text-ink2")
                    }
                  >
                    {l.label}
                    <ArrowUpRight size={18} aria-hidden="true" />
                  </NavLink>
                </motion.li>
              ))}
            </ul>
            <p className="mt-2 flex items-center gap-2 px-4 pb-2 pt-3 font-mono text-[12px] text-ink2">
              <span className="h-2 w-2 rounded-full bg-emerald" aria-hidden="true" />
              {profile.availability}
            </p>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
`);

write("src/components/Footer.jsx", String.raw`
import { Link } from "react-router-dom";
import { profile } from "../data/projects.js";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-bg2">
      <div className="page-x flex flex-col gap-8 py-12 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-[15px] font-medium text-ink">{profile.name}</p>
          <p className="meta mt-1">
            {profile.title} — {profile.location}
          </p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2 text-[14px] text-ink2">
          <Link className="hover:text-ink" to="/projects">Projects</Link>
          <Link className="hover:text-ink" to="/about">About</Link>
          <Link className="hover:text-ink" to="/experience">Experience</Link>
          <Link className="hover:text-ink" to="/contact">Contact</Link>
          {profile.socials.map((s) => (
            <a key={s.label} className="hover:text-ink" href={s.href} target="_blank" rel="noreferrer">
              {s.label}
            </a>
          ))}
        </nav>
        <p className="meta">&copy; {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
      </div>
    </footer>
  );
}
`);

write("src/components/ProjectCard.jsx", String.raw`
import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { fadeUp } from "./PageTransition.jsx";

export default function ProjectCard({ project, index, className = "" }) {
  const [broken, setBroken] = useState(false);
  const number = String(index + 1).padStart(2, "0");

  return (
    <motion.article
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
      className={"group h-full " + className}
    >
      <Link
        to={"/projects/" + project.id}
        aria-label={"View project " + number + ": " + project.title}
        className="relative block h-full min-h-[440px] overflow-hidden rounded-3xl border border-line bg-surface transition-all duration-500 hover:border-blue/60 hover:shadow-[0_0_0_1px_rgba(59,130,246,0.35),0_30px_80px_-30px_rgba(59,130,246,0.35)]"
      >
        {!broken ? (
          <img
            src={project.img}
            alt={project.title + " — " + project.category + " project cover"}
            loading="lazy"
            decoding="async"
            onError={() => setBroken(true)}
            className="absolute inset-0 h-full w-full object-cover opacity-60 transition-transform duration-[900ms] ease-out group-hover:scale-105"
          />
        ) : (
          <div
            className="absolute inset-0 bg-gradient-to-br from-elevated via-surface to-bg2"
            aria-hidden="true"
          />
        )}
        <div
          className="absolute inset-0 bg-gradient-to-t from-bg via-bg/70 to-bg/10"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(600px circle at 80% 0%, rgba(59,130,246,0.18), transparent 55%)",
          }}
          aria-hidden="true"
        />

        <div className="absolute inset-x-0 top-0 flex items-start justify-between p-6 md:p-8">
          <div className="flex items-center gap-3">
            <span className="font-mono text-[13px] text-ink">{number}</span>
            <span className="chip bg-bg/60 backdrop-blur">{project.category}</span>
          </div>
          <span className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-bg/60 text-ink backdrop-blur transition-all duration-500 group-hover:border-blue group-hover:bg-blue">
            <ArrowUpRight
              size={18}
              aria-hidden="true"
              className="transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </span>
        </div>

        <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
          <h3 className="text-[clamp(1.6rem,2.6vw,2.5rem)] font-semibold text-ink">{project.title}</h3>
          <p className="mt-3 line-clamp-2 max-w-xl text-[15.5px] text-ink2">{project.desc}</p>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
            <ul className="flex flex-wrap gap-2" aria-label="Technologies">
              {project.techStack.map((t) => (
                <li key={t} className="chip group-hover:border-ink3">{t}</li>
              ))}
            </ul>
            <span className="flex items-center gap-2 text-[13.5px] font-medium text-ink">
              View project
              <ArrowRight
                size={16}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1.5"
              />
            </span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
`);

/* ------------------------------------------------------------------ */
/* Sections                                                            */
/* ------------------------------------------------------------------ */

write("src/sections/HeroSection.jsx", String.raw`
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ChevronDown, MapPin } from "lucide-react";
import { profile } from "../data/projects.js";
import { fadeUp, reveal, stagger } from "../components/PageTransition.jsx";

const lines = ["Building Digital", "Experiences That", "Feel Different."];

export default function HeroSection() {
  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 700], [0, 140]);
  const floatA = useTransform(scrollY, [0, 700], [0, -90]);
  const floatB = useTransform(scrollY, [0, 700], [0, 70]);

  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden pb-24 pt-32 md:pt-36">
      <motion.div style={{ y: bgY }} className="absolute inset-0" aria-hidden="true">
        <img
          src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=2000&q=70"
          alt=""
          className="h-full w-full object-cover opacity-[0.16] grayscale"
          fetchpriority="high"
        />
      </motion.div>
      <div
        className="absolute inset-0 bg-gradient-to-b from-bg/30 via-bg/80 to-bg"
        aria-hidden="true"
      />
      <div
        className="absolute -right-40 -top-40 h-[620px] w-[620px] rounded-full"
        style={{ background: "radial-gradient(circle, rgba(59,130,246,0.22), transparent 65%)" }}
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-52 -left-40 h-[560px] w-[560px] rounded-full"
        style={{ background: "radial-gradient(circle, rgba(16,185,129,0.14), transparent 65%)" }}
        aria-hidden="true"
      />

      <div className="page-x relative">
        <motion.div variants={stagger} initial="hidden" animate="show" className="max-w-[1100px]">
          <motion.div
            variants={fadeUp}
            className="inline-flex items-center gap-3 rounded-full border border-line bg-surface/70 py-2 pl-3 pr-4 backdrop-blur"
          >
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-pulseDot rounded-full bg-emerald" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald" />
            </span>
            <span className="font-mono text-[12px] text-ink2">{profile.availability}</span>
          </motion.div>

          <h1 className="mt-8 text-[clamp(2.7rem,8.4vw,7.5rem)] font-bold leading-[0.96] text-ink">
            {lines.map((line) => (
              <span key={line} className="block overflow-hidden pb-[0.1em]">
                <motion.span variants={reveal} className="block">
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.div
            variants={fadeUp}
            className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[12.5px] text-ink2"
          >
            <span className="text-ink">{profile.name}</span>
            <span>{profile.title}</span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin size={13} aria-hidden="true" />
              {profile.location}
            </span>
          </motion.div>

          <motion.p variants={fadeUp} className="mt-8 max-w-[34rem] text-[17px] text-ink2 md:text-[19px]">
            I'm Qeisar — a Frontend Engineer passionate about creating elegant interfaces, meaningful
            interactions, and digital products that solve real problems.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link to="/projects" className="btn-primary group">
              View Selected Work
              <ArrowRight size={16} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <Link to="/contact" className="btn-secondary">
              Let's Talk
            </Link>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        style={{ y: floatA }}
        className="pointer-events-none absolute right-[6%] top-[28%] hidden lg:block"
        aria-hidden="true"
      >
        <motion.div
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="rounded-2xl border border-line bg-surface/80 p-5 font-mono text-[12px] leading-relaxed text-ink2 shadow-2xl backdrop-blur"
        >
          <p className="text-ink3">focus</p>
          <p><span className="text-blue">interfaces</span> / motion / detail</p>
          <p className="mt-3 text-ink3">stack</p>
          <p><span className="text-emerald">React</span> / Vite / Tailwind</p>
        </motion.div>
      </motion.div>

      <motion.div
        style={{ y: floatB }}
        className="pointer-events-none absolute bottom-[20%] right-[16%] hidden lg:block"
        aria-hidden="true"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
          className="flex items-center gap-3 rounded-full border border-line bg-surface/80 py-2.5 pl-3 pr-5 backdrop-blur"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-blue/15 font-mono text-[12px] text-blue">
            ML
          </span>
          <span className="font-mono text-[12px] text-ink2">TensorFlow experiments</span>
        </motion.div>
      </motion.div>

      <div className="absolute inset-x-0 bottom-6 flex justify-center" aria-hidden="true">
        <div className="flex flex-col items-center gap-1 font-mono text-[11px] text-ink3">
          Scroll
          <motion.span animate={{ y: [0, 6, 0] }} transition={{ duration: 1.8, repeat: Infinity }}>
            <ChevronDown size={16} />
          </motion.span>
        </div>
      </div>
    </section>
  );
}
`);

write("src/sections/ProjectsSection.jsx", String.raw`
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { projects } from "../data/projects.js";
import SectionHeading from "../components/SectionHeading.jsx";
import ProjectCard from "../components/ProjectCard.jsx";

const spans = [
  "md:col-span-6 lg:col-span-7",
  "md:col-span-3 lg:col-span-5",
  "md:col-span-3 lg:col-span-5",
  "md:col-span-6 lg:col-span-7",
  "md:col-span-6 lg:col-span-12",
];

export default function ProjectsSection({ limit, showHeading = true, headingAs = "h2" }) {
  const list = limit ? projects.slice(0, limit) : projects;

  return (
    <section aria-labelledby="projects-heading" className="section-y">
      <div className="page-x">
        {showHeading ? (
          <div className="mb-14 flex flex-col justify-between gap-8 md:mb-20 md:flex-row md:items-end">
            <SectionHeading
              as={headingAs}
              eyebrow="Selected work"
              title={<span id="projects-heading">Projects built with care for the details.</span>}
            >
              A small collection of web applications and machine-learning experiments, each one a chance to
              refine how things look, feel and work.
            </SectionHeading>
            {limit ? (
              <Link to="/projects" className="btn-secondary group shrink-0 self-start md:self-auto">
                All projects
                <ArrowRight size={16} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            ) : null}
          </div>
        ) : null}

        <div className="grid auto-rows-[minmax(440px,auto)] grid-cols-1 gap-5 md:grid-cols-6 lg:auto-rows-[minmax(520px,auto)] lg:grid-cols-12">
          {list.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} className={spans[i % spans.length]} />
          ))}
        </div>
      </div>
    </section>
  );
}
`);

write("src/sections/AboutSection.jsx", String.raw`
import { motion } from "framer-motion";
import { MapPin, Sparkles, Target, Compass } from "lucide-react";
import { profile, projects } from "../data/projects.js";
import SectionHeading from "../components/SectionHeading.jsx";
import { fadeUp, stagger } from "../components/PageTransition.jsx";

const techCount = new Set(projects.flatMap((p) => p.techStack)).size;

const stats = [
  { value: String(projects.length), label: "Featured projects" },
  { value: String(techCount), label: "Core technologies in use" },
  { value: "Frontend", label: "Primary development focus" },
];

const facts = [
  { icon: MapPin, label: "Location", value: profile.location },
  { icon: Sparkles, label: "Status", value: profile.availability },
  { icon: Target, label: "Current focus", value: "Polished React interfaces and applied machine learning with TensorFlow." },
  { icon: Compass, label: "Interests", value: "Interface engineering, motion design, design systems, and AI-assisted products." },
];

export default function AboutSection({ headingAs = "h2" }) {
  return (
    <section aria-labelledby="about-heading" className="section-y border-t border-line bg-bg2">
      <div className="page-x">
        <SectionHeading
          as={headingAs}
          eyebrow="About"
          title={<span id="about-heading">Interfaces that stay out of the way.</span>}
        />

        <div className="mt-16 grid gap-14 lg:grid-cols-12 lg:gap-16">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            className="space-y-7 lg:col-span-7"
          >
            <motion.p variants={fadeUp} className="text-[22px] leading-snug tracking-tight text-ink md:text-[28px]">
              {profile.summary}
            </motion.p>
            <motion.p variants={fadeUp} className="max-w-2xl text-[17px] text-ink2 md:text-[19px]">
              I'm {profile.name}, a {profile.title.toLowerCase()} based in {profile.location}. I like
              interfaces that are quiet, fast and precise — where every spacing decision, transition and
              label earns its place.
            </motion.p>
            <motion.p variants={fadeUp} className="max-w-2xl text-[17px] text-ink2 md:text-[19px]">
              My approach is simple: understand the problem first, build with clean and reusable
              components, and keep refining until the details feel inevitable. Alongside the web, I explore
              machine learning to understand how intelligent features can make products more useful.
            </motion.p>
          </motion.div>

          <motion.dl
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            className="divide-y divide-line rounded-3xl border border-line bg-surface/60 lg:col-span-5"
          >
            {facts.map((f) => (
              <motion.div variants={fadeUp} key={f.label} className="flex gap-4 p-5 md:p-6">
                <f.icon size={18} className="mt-1 shrink-0 text-blue" aria-hidden="true" />
                <div>
                  <dt className="meta">{f.label}</dt>
                  <dd className="mt-1 text-[15.5px] text-ink">{f.value}</dd>
                </div>
              </motion.div>
            ))}
          </motion.dl>
        </div>

        <motion.ul
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-16 grid gap-4 md:mt-20 md:grid-cols-3"
        >
          {stats.map((s) => (
            <motion.li
              variants={fadeUp}
              key={s.label}
              className="rounded-3xl border border-line bg-gradient-to-br from-surface to-bg2 p-7 md:p-9"
            >
              <p className="text-[clamp(2.4rem,5vw,4rem)] font-semibold tracking-tight text-ink">{s.value}</p>
              <p className="meta mt-3">{s.label}</p>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
`);

write("src/sections/SkillsSection.jsx", String.raw`
import { motion } from "framer-motion";
import { Code2, Server, Braces, Wrench, Brain } from "lucide-react";
import SectionHeading from "../components/SectionHeading.jsx";
import { fadeUp, stagger } from "../components/PageTransition.jsx";

const categories = [
  {
    title: "Frontend Development",
    icon: Code2,
    span: "lg:col-span-7",
    skills: ["React", "React Router", "Vite", "Tailwind CSS", "Framer Motion", "Responsive design", "Accessibility"],
  },
  {
    title: "Backend Development",
    icon: Server,
    span: "lg:col-span-5",
    skills: ["Node.js", "REST APIs", "JSON data modelling"],
  },
  {
    title: "Programming Languages",
    icon: Braces,
    span: "lg:col-span-5",
    skills: ["JavaScript", "Python", "HTML", "CSS"],
  },
  {
    title: "Tools & Workflow",
    icon: Wrench,
    span: "lg:col-span-7",
    skills: ["Git", "GitHub", "VS Code", "npm", "Vite tooling", "Component-driven development"],
  },
  {
    title: "AI & Machine Learning",
    icon: Brain,
    span: "lg:col-span-12",
    skills: ["TensorFlow", "Python", "Image classification", "Model training & evaluation"],
  },
];

export default function SkillsSection({ headingAs = "h2" }) {
  return (
    <section aria-labelledby="skills-heading" className="section-y">
      <div className="page-x">
        <SectionHeading
          as={headingAs}
          eyebrow="Skills"
          title={<span id="skills-heading">A toolkit shaped by building things.</span>}
        >
          Technologies I reach for when designing, building and shipping interfaces.
        </SectionHeading>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-16 grid gap-4 lg:grid-cols-12"
        >
          {categories.map((c) => (
            <motion.div
              variants={fadeUp}
              key={c.title}
              className={"group rounded-3xl border border-line bg-surface/60 p-7 transition-colors duration-500 hover:border-blue/50 md:p-9 " + c.span}
            >
              <div className="flex items-center gap-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-line bg-elevated text-blue transition-colors duration-500 group-hover:border-blue/60">
                  <c.icon size={20} aria-hidden="true" />
                </span>
                <h3 className="text-[22px] font-semibold tracking-tight text-ink">{c.title}</h3>
              </div>
              <ul className="mt-7 flex flex-wrap gap-2.5">
                {c.skills.map((s) => (
                  <li
                    key={s}
                    className="rounded-full border border-line bg-bg2 px-4 py-2 font-mono text-[12.5px] text-ink2 transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald/60 hover:text-ink"
                  >
                    {s}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
`);

write("src/sections/ExperienceSection.jsx", String.raw`
import { motion } from "framer-motion";
import SectionHeading from "../components/SectionHeading.jsx";
import { fadeUp, stagger } from "../components/PageTransition.jsx";

const items = [
  {
    org: "Personal & Academic Projects",
    role: "Frontend Developer",
    date: "Ongoing",
    desc: "Designing and building React applications and JavaScript tools, from interface structure to interaction details. Replace this entry with specific roles, teams and dates when you are ready.",
    tech: ["React", "JavaScript", "Tailwind CSS"],
  },
  {
    org: "AI & Machine Learning Exploration",
    role: "Self-directed Learner",
    date: "Ongoing",
    desc: "Exploring image classification and model training with Python and TensorFlow, with a focus on understanding how machine learning can support real products.",
    tech: ["Python", "TensorFlow"],
  },
  {
    org: "Your Next Team",
    role: "Frontend Engineer",
    date: "Open to Opportunities",
    desc: "Looking for a team that cares about craft, where thoughtful interfaces and solid engineering go hand in hand.",
    tech: ["React", "Vite", "Framer Motion"],
  },
];

export default function ExperienceSection({ headingAs = "h2" }) {
  return (
    <section aria-labelledby="experience-heading" className="section-y border-t border-line bg-bg2">
      <div className="page-x">
        <SectionHeading
          as={headingAs}
          eyebrow="Experience"
          title={<span id="experience-heading">Where I've been building.</span>}
        >
          A transparent, editable timeline. Entries are placeholders that describe real areas of work, not
          employment history.
        </SectionHeading>

        <motion.ol
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="relative mt-16 border-l border-line pl-8 md:ml-4 md:pl-14"
        >
          {items.map((item, i) => (
            <motion.li variants={fadeUp} key={item.org} className={"relative " + (i < items.length - 1 ? "pb-16" : "")}>
              <span
                className="absolute -left-[41px] top-2 flex h-4 w-4 items-center justify-center rounded-full border border-blue bg-bg md:-left-[65px]"
                aria-hidden="true"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-blue" />
              </span>
              <p className="meta">{item.date}</p>
              <h3 className="mt-3 text-[clamp(1.6rem,3vw,2.4rem)] font-semibold text-ink">{item.org}</h3>
              <p className="mt-2 text-[16px] text-emerald">{item.role}</p>
              <p className="mt-4 max-w-2xl text-[16.5px] text-ink2">{item.desc}</p>
              <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies used">
                {item.tech.map((t) => (
                  <li key={t} className="chip">{t}</li>
                ))}
              </ul>
            </motion.li>
          ))}
        </motion.ol>
      </div>
    </section>
  );
}
`);

write("src/sections/ContactSection.jsx", String.raw`
import { motion } from "framer-motion";
import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import { profile } from "../data/projects.js";
import { fadeUp, stagger } from "../components/PageTransition.jsx";

const icons = { GitHub: Github, LinkedIn: Linkedin };

export default function ContactSection({ headingAs = "h2" }) {
  const Heading = headingAs;
  return (
    <section aria-labelledby="contact-heading" className="relative overflow-hidden border-t border-line py-28 md:py-40">
      <div
        className="absolute left-1/2 top-0 h-[520px] w-[920px] -translate-x-1/2 rounded-full"
        style={{ background: "radial-gradient(ellipse, rgba(59,130,246,0.18), transparent 65%)" }}
        aria-hidden="true"
      />
      <div className="page-x relative">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
        >
          <motion.div variants={fadeUp} className="inline-flex items-center gap-3 rounded-full border border-line bg-surface/70 py-2 pl-3 pr-4">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-pulseDot rounded-full bg-emerald" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald" />
            </span>
            <span className="font-mono text-[12px] text-ink2">{profile.availability}</span>
          </motion.div>

          <motion.div variants={fadeUp}>
            <Heading
              id="contact-heading"
              className="mt-8 max-w-5xl text-[clamp(2.8rem,8vw,7rem)] font-bold leading-[0.98] text-ink"
            >
              Let's build something that feels different.
            </Heading>
          </motion.div>

          <motion.p variants={fadeUp} className="mt-8 max-w-xl text-[17px] text-ink2 md:text-[19px]">
            Have a project, a role or an idea worth exploring? Send a message — I'm happy to talk.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-12">
            <a
              href={"mailto:" + profile.email}
              className="group inline-flex max-w-full items-center gap-4 rounded-full border border-line bg-surface/70 py-3 pl-6 pr-3 transition-all duration-500 hover:border-blue hover:bg-elevated"
            >
              <Mail size={20} className="shrink-0 text-blue" aria-hidden="true" />
              <span className="truncate text-[clamp(1.05rem,3vw,1.9rem)] font-medium tracking-tight text-ink">
                {profile.email}
              </span>
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-ink text-bg transition-all duration-500 group-hover:rotate-45 group-hover:bg-blue group-hover:text-white">
                <ArrowUpRight size={20} aria-hidden="true" />
              </span>
            </a>
          </motion.div>

          <motion.ul variants={fadeUp} className="mt-10 flex flex-wrap gap-3" aria-label="Social links">
            {profile.socials.map((s) => {
              const Icon = icons[s.label] || ArrowUpRight;
              return (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-secondary"
                  >
                    <Icon size={16} aria-hidden="true" />
                    {s.label}
                  </a>
                </li>
              );
            })}
          </motion.ul>
        </motion.div>
      </div>
    </section>
  );
}
`);

/* ------------------------------------------------------------------ */
/* Pages                                                               */
/* ------------------------------------------------------------------ */

write("src/pages/Home.jsx", String.raw`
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
      <ProjectsSection limit={5} />
      <AboutSection />
      <SkillsSection />
      <ExperienceSection />
      <ContactSection />
    </PageTransition>
  );
}
`);

write("src/pages/About.jsx", String.raw`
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
`);

write("src/pages/Projects.jsx", String.raw`
import PageTransition from "../components/PageTransition.jsx";
import ProjectsSection from "../sections/ProjectsSection.jsx";
import ContactSection from "../sections/ContactSection.jsx";

export default function Projects() {
  return (
    <PageTransition title="Projects">
      <div className="pt-20 md:pt-24">
        <ProjectsSection headingAs="h1" />
      </div>
      <ContactSection />
    </PageTransition>
  );
}
`);

write("src/pages/Experience.jsx", String.raw`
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
`);

write("src/pages/Contact.jsx", String.raw`
import PageTransition from "../components/PageTransition.jsx";
import ContactSection from "../sections/ContactSection.jsx";

export default function Contact() {
  return (
    <PageTransition title="Contact">
      <div className="pt-20 md:pt-24">
        <ContactSection headingAs="h1" />
      </div>
    </PageTransition>
  );
}
`);

write("src/pages/NotFound.jsx", String.raw`
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import PageTransition from "../components/PageTransition.jsx";

export default function NotFound() {
  return (
    <PageTransition title="Page not found">
      <section className="flex min-h-[100svh] items-center pb-20 pt-32">
        <div className="page-x">
          <p className="meta">Error 404</p>
          <h1 className="mt-6 text-[clamp(3rem,10vw,8rem)] font-bold text-ink">Page not found.</h1>
          <p className="mt-6 max-w-lg text-[17px] text-ink2 md:text-[19px]">
            The page you're looking for doesn't exist or has moved. Head back home or browse the projects.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link to="/" className="btn-primary">
              <ArrowLeft size={16} aria-hidden="true" />
              Back to home
            </Link>
            <Link to="/projects" className="btn-secondary">View projects</Link>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
`);

write("src/pages/ProjectDetail.jsx", String.raw`
import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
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
          <div className="page-x">
            <p className="meta">Project not found</p>
            <h1 className="mt-6 text-[clamp(2.8rem,8vw,6rem)] font-bold text-ink">
              That project doesn't exist.
            </h1>
            <p className="mt-6 max-w-lg text-[17px] text-ink2">
              The link may be outdated. Browse all projects to find what you're looking for.
            </p>
            <Link to="/projects" className="btn-primary mt-10">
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

  return (
    <PageTransition title={project.title}>
      <article className="pt-28 md:pt-36" key={project.id}>
        <div className="page-x">
          <Link
            to="/projects"
            className="group inline-flex min-h-[44px] items-center gap-2 text-[14px] text-ink2 transition-colors hover:text-ink"
          >
            <ArrowLeft size={16} aria-hidden="true" className="transition-transform duration-300 group-hover:-translate-x-1" />
            Back to Projects
          </Link>

          <motion.div variants={stagger} initial="hidden" animate="show" className="mt-8">
            <motion.p variants={fadeUp} className="meta flex items-center gap-3">
              <span className="text-ink">{number}</span>
              <span className="h-px w-8 bg-line" aria-hidden="true" />
              {project.category}
            </motion.p>
            <h1 className="mt-6 max-w-5xl text-[clamp(2.6rem,8vw,7rem)] font-bold leading-[0.98] text-ink">
              <span className="block overflow-hidden pb-[0.1em]">
                <motion.span variants={reveal} className="block">
                  {project.title}
                </motion.span>
              </span>
            </h1>
            <motion.p variants={fadeUp} className="mt-6 max-w-2xl text-[17px] text-ink2 md:text-[19px]">
              {project.desc}
            </motion.p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 0.25 }}
            className="relative mt-12 aspect-[4/3] overflow-hidden rounded-3xl border border-line bg-surface sm:aspect-[16/9] lg:aspect-[21/9]"
          >
            {!broken ? (
              <motion.img
                src={project.img}
                alt={project.title + " — cover image"}
                onError={() => setBroken(true)}
                initial={{ scale: 1.12 }}
                animate={{ scale: 1 }}
                transition={{ duration: 1.6, ease }}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="h-full w-full bg-gradient-to-br from-elevated via-surface to-bg2" aria-hidden="true" />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-bg/50 via-transparent to-transparent" aria-hidden="true" />
          </motion.div>

          <dl className="mt-12 grid grid-cols-2 gap-8 border-b border-line pb-12 md:grid-cols-4">
            <div>
              <dt className="meta">Role</dt>
              <dd className="mt-2 text-[16px] text-ink">{project.role}</dd>
            </div>
            <div>
              <dt className="meta">Year</dt>
              <dd className="mt-2 text-[16px] text-ink">{project.year}</dd>
            </div>
            <div>
              <dt className="meta">Category</dt>
              <dd className="mt-2 text-[16px] text-ink">{project.category}</dd>
            </div>
            <div>
              <dt className="meta">Technology</dt>
              <dd className="mt-2 flex flex-wrap gap-2">
                {project.techStack.map((t) => (
                  <span key={t} className="chip">{t}</span>
                ))}
              </dd>
            </div>
          </dl>

          <div className="grid gap-14 py-16 md:py-24 lg:grid-cols-12 lg:gap-16">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              className="lg:col-span-7"
            >
              <h2 className="text-[clamp(1.8rem,3.6vw,2.8rem)] font-semibold text-ink">Overview</h2>
              <p className="mt-6 max-w-2xl text-[17px] text-ink2 md:text-[19px]">{project.fullDesc}</p>
            </motion.div>
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              className="lg:col-span-5"
            >
              <h2 className="text-[clamp(1.8rem,3.6vw,2.8rem)] font-semibold text-ink">Key features</h2>
              <ul className="mt-6 space-y-4">
                {project.features.map((f) => (
                  <li key={f} className="flex gap-3 text-[16.5px] text-ink2">
                    <Check size={18} className="mt-1 shrink-0 text-emerald" aria-hidden="true" />
                    {f}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          <div className="grid gap-5 pb-24 md:grid-cols-2 md:pb-32">
            <motion.section
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              aria-labelledby="challenges-heading"
              className="rounded-3xl border border-line bg-surface/60 p-7 md:p-10"
            >
              <h2 id="challenges-heading" className="text-[24px] font-semibold text-ink">Challenges</h2>
              <ul className="mt-6 space-y-5">
                {project.challenges.map((c) => (
                  <li key={c} className="border-l border-blue/60 pl-4 text-[16px] text-ink2">{c}</li>
                ))}
              </ul>
            </motion.section>
            <motion.section
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              aria-labelledby="solutions-heading"
              className="rounded-3xl border border-line bg-surface/60 p-7 md:p-10"
            >
              <h2 id="solutions-heading" className="text-[24px] font-semibold text-ink">Solutions</h2>
              <ul className="mt-6 space-y-5">
                {project.solutions.map((s) => (
                  <li key={s} className="border-l border-emerald/60 pl-4 text-[16px] text-ink2">{s}</li>
                ))}
              </ul>
            </motion.section>
          </div>
        </div>

        <nav aria-label="Project navigation" className="border-t border-line bg-bg2">
          <div className="page-x grid gap-px md:grid-cols-2">
            <Link
              to={"/projects/" + prev.id}
              className="group flex min-h-[140px] flex-col justify-center py-8 md:pr-10"
            >
              <span className="meta flex items-center gap-2">
                <ArrowLeft size={14} aria-hidden="true" className="transition-transform duration-300 group-hover:-translate-x-1" />
                Previous project
              </span>
              <span className="mt-3 text-[clamp(1.4rem,3vw,2.2rem)] font-semibold tracking-tight text-ink transition-colors group-hover:text-blue">
                {prev.title}
              </span>
            </Link>
            <Link
              to={"/projects/" + next.id}
              className="group flex min-h-[140px] flex-col justify-center border-t border-line py-8 md:items-end md:border-l md:border-t-0 md:pl-10 md:text-right"
            >
              <span className="meta flex items-center gap-2">
                Next project
                <ArrowRight size={14} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1" />
              </span>
              <span className="mt-3 text-[clamp(1.4rem,3vw,2.2rem)] font-semibold tracking-tight text-ink transition-colors group-hover:text-blue">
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
`);

/* ------------------------------------------------------------------ */
/* Done                                                                */
/* ------------------------------------------------------------------ */

console.log("Portfolio generated successfully in ./portfolio-dark\n");
console.log(written.length + " files written:");
written.forEach((f) => console.log("  - " + f));
console.log("\nNext steps:\n");
console.log("  cd portfolio-dark");
console.log("  npm install");
console.log("  npm run dev\n");
console.log("Tip: edit your email and social links in src/data/projects.js (profile).");