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

  const introOpacity = useTransform(scrollYProgress, [0, 0.25], [1, 0]);
  const introY = useTransform(scrollYProgress, [0, 0.25], [0, -50]);

  const laptopY = useTransform(scrollYProgress, [0.1, 0.4], [100, 0]);
  const laptopScale = useTransform(scrollYProgress, [0.1, 0.4], [0.85, 1]);
  const laptopRotateX = useTransform(scrollYProgress, [0.1, 0.4], [20, 0]);
  const laptopOpacity = useTransform(scrollYProgress, [0.1, 0.2], [0, 1]);

  const screenOpacity = useTransform(scrollYProgress, [0.35, 0.6], [0, 1]);

  return (
    <section ref={ref} className="relative h-[200vh] md:h-[250vh] bg-[#050505]">
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center border-b border-white/[0.05]">
        
        {/* BACKGROUND: Gambar Kode */}
        <div className="absolute inset-0 pointer-events-none">
          <div 
            className="absolute inset-0 opacity-35"
            style={{
              backgroundImage: "url('/image/background.jpeg')", 
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />
          <div 
            className="absolute inset-0"
            style={{
              background: "radial-gradient(ellipse at center, rgba(5,5,5,0.4) 0%, rgba(5,5,5,0.9) 70%, #050505 100%)"
            }}
          />
        </div>

        {/* TEKS INTRO */}
        <motion.div
          style={{ opacity: introOpacity, y: introY }}
          className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center z-20 pointer-events-none"
        >
          <div className="flex flex-col items-center max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="flex items-center gap-2 mb-8 border border-white/10 bg-white/5 px-3 py-1.5 rounded-full backdrop-blur-md"
            >
              {/* FIX 2: Menghapus animate-pulse */}
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              <span className="text-[10px] font-mono tracking-widest text-white/60 uppercase">
                {profile.availability}
              </span>
            </motion.div>

            {/* FIX 3: Menambahkan font-display untuk judul */}
            <h1 className="text-[clamp(2.5rem,7vw,5.5rem)] font-display font-medium tracking-[-0.04em] leading-[1.05] text-white drop-shadow-xl">
              <span className="block overflow-hidden pb-[0.1em]">
                <motion.span 
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="block"
                >
                  Fullstack Engineering.
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-[0.1em]">
                <motion.span 
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="block text-white/40"
                >
                  Applied AI Systems.
                </motion.span>
              </span>
            </h1>

            {/* FIX 3: Mengubah font-light menjadi font-normal font-sans (400) */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.6 }}
              className="mt-6 max-w-xl text-[14px] md:text-[16px] text-white/60 leading-relaxed font-sans font-normal drop-shadow-md"
            >
              I design robust web architectures and integrate machine learning models into production environments.
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.9 }}
              className="mt-12 text-[10px] font-mono tracking-[0.2em] text-white/40 uppercase flex items-center gap-3"
            >
              <span className="h-px w-8 bg-white/20" />
              Scroll to explore
              <span className="h-px w-8 bg-white/20" />
            </motion.div>
          </div>
        </motion.div>

        {/* LAPTOP 3D MOCKUP */}
        <motion.div
          style={{
            y: laptopY,
            scale: laptopScale,
            rotateX: laptopRotateX,
            opacity: laptopOpacity,
            transformPerspective: 1500,
            transformStyle: "preserve-3d",
          }}
          className="relative w-[92vw] md:w-[90vw] max-w-[1000px] aspect-[4/3] sm:aspect-[16/10] rounded-xl bg-[#111] border border-white/10 shadow-[0_30px_80px_-20px_rgba(0,0,0,1),inset_0_1px_0_rgba(255,255,255,0.1)] z-10"
        >
          <div className="absolute inset-[1%] rounded-lg bg-[#000] overflow-hidden border border-white/5">
            
            <motion.div
              style={{ opacity: screenOpacity }}
              className="w-full h-full flex flex-col p-4 sm:p-8 md:p-12 relative bg-[#050505]"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/[0.04] to-transparent pointer-events-none" />

              <div className="flex items-center justify-between border-b border-white/10 pb-2 md:pb-4 mb-auto relative z-10">
                <div className="flex gap-1.5 md:gap-2">
                  <div className="w-2 h-2 md:w-2.5 md:h-2.5 rounded-full bg-white/10" />
                  <div className="w-2 h-2 md:w-2.5 md:h-2.5 rounded-full bg-white/10" />
                  <div className="w-2 h-2 md:w-2.5 md:h-2.5 rounded-full bg-white/10" />
                </div>
                <div className="text-[8px] md:text-[9px] font-mono text-white/30 uppercase tracking-widest">
                  System Active
                </div>
              </div>

              <div className="mt-auto relative z-10">
                <p className="text-[8px] md:text-[10px] font-mono text-white/40 uppercase tracking-widest mb-1 md:mb-2">
                  {profile.name}
                </p>
                {/* FIX 3: Menambahkan font-display untuk judul di laptop */}
                <h2 className="text-[1rem] sm:text-[1.5rem] md:text-[clamp(1.5rem,3vw,2.5rem)] font-display font-medium text-white leading-tight">
                  {profile.title}
                </h2>
                
                {/* FIX 3: Mengubah font-light menjadi font-normal font-sans (400) */}
                <p className="mt-2 max-w-md text-[10px] sm:text-[12px] md:text-[14px] text-white/40 leading-relaxed font-sans font-normal hidden sm:block">
                  Building scalable backend infrastructure and deploying intelligent AI models to production.
                </p>
                
                <div className="mt-3 md:mt-6 flex flex-wrap gap-2 md:gap-4">
                  {/* FIX 3: Mengubah font-medium menjadi font-normal agar hanya ada 2 weight (500 & 400) */}
                  <Link
                    to="/projects"
                    className="text-[9px] sm:text-[11px] font-normal text-black bg-white px-3 py-1.5 md:px-5 md:py-2.5 rounded-sm hover:bg-gray-200 transition-colors"
                  >
                    View Projects
                  </Link>
                  <Link
                    to="/contact"
                    className="text-[9px] sm:text-[11px] font-normal text-white border border-white/20 px-3 py-1.5 md:px-5 md:py-2.5 rounded-sm hover:bg-white/5 transition-colors"
                  >
                    Contact
                  </Link>
                </div>
              </div>
            </motion.div>

            <div className="absolute top-1.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-white/10 z-10" />
          </div>

          <div className="absolute -bottom-1.5 md:-bottom-2 left-[10%] right-[10%] h-1.5 md:h-2 bg-[#0a0a0a] rounded-b-lg border-b border-white/5 shadow-2xl" />
        </motion.div>

        {/* INFO BAWAH */}
        <motion.div
          style={{ opacity: useTransform(scrollYProgress, [0.5, 0.7, 0.8, 0.9], [0, 1, 1, 0]) }}
          className="absolute bottom-6 md:bottom-10 left-0 right-0 px-4 md:px-12 flex items-end justify-between max-w-[1400px] mx-auto z-20 pointer-events-none"
        >
          <div className="flex items-center gap-2 md:gap-3">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            <p className="text-[8px] md:text-[10px] font-mono uppercase tracking-widest text-white/50">
              {profile.location}
            </p>
          </div>
          <Link
            to="/projects"
            className="group flex items-center gap-2 md:gap-3 text-[8px] md:text-[10px] font-mono uppercase tracking-widest text-white hover:text-white/70 transition-colors border border-white/10 bg-white/5 px-3 py-1.5 md:px-4 md:py-2 rounded-full backdrop-blur-md pointer-events-auto"
          >
            Continue
            {/* FIX 1: Ukuran ikon diseragamkan jadi 16px, menghapus override lebar/tinggi, dan set stroke 1.5 */}
            <ArrowRight size={16} strokeWidth={1.5} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>

      </div>
    </section>
  );
}