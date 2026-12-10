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
