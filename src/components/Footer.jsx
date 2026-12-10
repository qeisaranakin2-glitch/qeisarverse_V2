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
