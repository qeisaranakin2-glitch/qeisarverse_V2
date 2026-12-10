import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { profile } from "../data/projects.js";

export default function HeroSection() {
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  // ANIMASI SAAT SCROLL
  const introOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);
  const introY = useTransform(scrollYProgress, [0, 0.3], [0, -80]);

  // Jarak pergerakan laptop sedikit dikurangi untuk mobile
  const laptopY = useTransform(scrollYProgress, [0.1, 0.5], [150, 0]);
  const laptopScale = useTransform(scrollYProgress, [0.1, 0.5], [0.7, 1]);
  const laptopRotateX = useTransform(scrollYProgress, [0.1, 0.5], [35, 0]);
  const laptopOpacity = useTransform(scrollYProgress, [0.1, 0.25], [0, 1]);

  const screenOpacity = useTransform(scrollYProgress, [0.4, 0.65], [0, 1]);
  const screenY = useTransform(scrollYProgress, [0.4, 0.65], [20, 0]);

  const infoOpacity = useTransform(scrollYProgress, [0.7, 0.9], [0, 1]);

  return (
    // Tinggi scroll dikurangi di mobile (200vh), full di desktop (300vh)
    <section ref={ref} className="relative h-[200vh] md:h-[300vh] bg-bg">
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">

        {/* ==========================================
            1. TEKS INTRO
        ========================================== */}
        <motion.div
          style={{ opacity: introOpacity, y: introY }}
          className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
        >
          <div className="flex flex-col items-center">
            
            <motion.p
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
              className="text-[10px] md:text-[11px] font-mono uppercase tracking-[0.3em] text-ink3"
            >
              {profile.availability}
            </motion.p>

            <h1 className="mt-6 md:mt-8 max-w-4xl text-[clamp(1.8rem,7vw,4.5rem)] font-semibold tracking-[-0.03em] leading-[1.05] text-ink">
              <span className="block overflow-hidden pb-[0.1em]">
                <motion.span 
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1, delay: 0.3, ease: [0.33, 1, 0.68, 1] }}
                  className="block"
                >
                  Building digital experiences
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-[0.1em]">
                <motion.span 
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1, delay: 0.45, ease: [0.33, 1, 0.68, 1] }}
                  className="block"
                >
                  that feel <span className="text-ink3">different.</span>
                </motion.span>
              </span>
            </h1>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.9 }}
              className="mt-12 md:mt-16 flex items-center gap-2 text-[10px] md:text-[11px] font-mono uppercase tracking-[0.25em] text-ink3"
            >
              <span>Scroll to explore</span>
              <motion.span
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
              >
                ↓
              </motion.span>
            </motion.div>

          </div>
        </motion.div>

        {/* ==========================================
            2. LAPTOP MOCKUP 3D
        ========================================== */}
        <motion.div
          style={{
            y: laptopY,
            scale: laptopScale,
            rotateX: laptopRotateX,
            opacity: laptopOpacity,
            transformPerspective: 1200,
            transformStyle: "preserve-3d",
          }}
          // Di mobile rasio dibuat 4/3 (lebih kotak) agar teks muat. Di desktop 16/10.
          className="relative w-[90vw] max-w-[960px] aspect-[4/3] sm:aspect-[16/10] rounded-xl bg-zinc-900 border border-zinc-700/50 shadow-[0_40px_100px_-20px_rgba(0,0,0,1)]"
        >
          <div className="absolute inset-[1.2%] rounded-lg bg-black overflow-hidden border border-zinc-800">
            
            <motion.div
              style={{ opacity: screenOpacity, y: screenY }}
              className="w-full h-full flex flex-col items-center justify-center px-4 md:px-12 text-center relative"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent pointer-events-none" />

              <p className="text-[8px] md:text-[11px] font-mono uppercase tracking-[0.35em] text-zinc-500">
                {profile.name}
              </p>
              <h2 className="mt-2 md:mt-6 text-[1.1rem] sm:text-[1.5rem] md:text-[clamp(1.4rem,3.5vw,3rem)] font-semibold leading-tight tracking-tight text-white">
                {profile.title}
              </h2>
              <p className="mt-2 md:mt-4 max-w-md text-[10px] md:text-[14px] text-zinc-400 leading-relaxed hidden sm:block">
                Building end-to-end systems with precision, motion, and applied AI.
              </p>
              
              {/* Tombol disembunyikan di mobile (hidden sm:flex) biar gak kepotong */}
              <div className="mt-4 md:mt-8 hidden sm:flex gap-3 md:gap-4">
                <Link
                  to="/projects"
                  className="rounded-full bg-white text-black px-5 md:px-6 py-2 md:py-2.5 text-[12px] md:text-[13px] font-medium hover:bg-zinc-200 transition-colors"
                >
                  View Work
                </Link>
                <Link
                  to="/contact"
                  className="rounded-full border border-zinc-600 text-white px-5 md:px-6 py-2 md:py-2.5 text-[12px] md:text-[13px] font-medium hover:border-white transition-colors"
                >
                  Contact Me
                </Link>
              </div>
            </motion.div>

            <div className="absolute top-1.5 md:top-2 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-zinc-800 z-10" />
          </div>

          <div className="absolute -bottom-2 left-[10%] right-[10%] h-1.5 md:h-2 bg-gradient-to-b from-zinc-700 to-zinc-900 rounded-b-lg shadow-inner" />
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-16 md:w-24 h-1.5 bg-zinc-800 rounded-b-md" />
        </motion.div>

        {/* ==========================================
            3. INFO BAWAH
        ========================================== */}
        <motion.div
          style={{ opacity: infoOpacity }}
          className="absolute bottom-6 md:bottom-8 left-0 right-0 px-6 md:px-12 flex items-end justify-between max-w-[1400px] mx-auto z-10"
        >
          <div>
            <p className="text-[9px] md:text-[11px] font-mono uppercase tracking-[0.2em] text-ink3">
              Fullstack AI Engineer
            </p>
            <p className="mt-1 text-[12px] md:text-[14px] text-ink font-medium">
              {profile.location}
            </p>
          </div>
          <Link
            to="/projects"
            className="group flex items-center gap-2 md:gap-3 text-[11px] md:text-[13px] font-medium text-ink hover:text-ink2 transition-colors bg-white/5 px-4 py-2 rounded-full backdrop-blur-sm border border-white/10"
          >
            Continue
            <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>

        <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-24 md:h-32 bg-gradient-to-t from-bg to-transparent z-0" />
      </div>
    </section>
  );
}