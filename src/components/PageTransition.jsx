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
