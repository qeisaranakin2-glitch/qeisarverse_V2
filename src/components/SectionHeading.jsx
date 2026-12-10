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
