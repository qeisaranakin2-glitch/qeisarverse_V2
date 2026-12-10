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
