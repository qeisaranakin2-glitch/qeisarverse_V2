import { motion } from "framer-motion";
import SectionHeading from "../components/SectionHeading.jsx";
import { FiCode, FiLink, FiTerminal, FiServer, FiDatabase } from "react-icons/fi"; 
import { 
  SiReact, SiVite, SiTailwindcss, SiFramer, SiNextdotjs, SiTypescript,
  SiNodedotjs, SiExpress, SiFastapi,
  SiMysql, SiPostgresql, SiMongodb, SiSupabase, SiFirebase,
  SiJavascript, SiPython, SiHtml5, SiCss,
  SiGit, SiGithub, SiNpm, SiDocker, SiPostman, SiVercel,
  SiTensorflow, SiPytorch, SiPandas, SiNumpy, SiScikitlearn
} from "react-icons/si"; 

// Mapping data skill lengkap dengan logo dan link dokumentasi resmi
const categories = [
  {
    title: "Frontend Development",
    skills: [
      { name: "React", icon: SiReact, url: "https://react.dev" },
      { name: "Next.js", icon: SiNextdotjs, url: "https://nextjs.org" },
      { name: "TypeScript", icon: SiTypescript, url: "https://www.typescriptlang.org" },
      { name: "Tailwind CSS", icon: SiTailwindcss, url: "https://tailwindcss.com" },
      { name: "Vite", icon: SiVite, url: "https://vitejs.dev" },
      { name: "Framer Motion", icon: SiFramer, url: "https://www.framer.com/motion/" },
      { name: "Responsive UI", icon: FiCode, url: null },
    ],
  },
  {
    title: "Backend & API",
    skills: [
      { name: "Node.js", icon: SiNodedotjs, url: "https://nodejs.org" },
      { name: "Express.js", icon: SiExpress, url: "https://expressjs.com" },
      { name: "Python", icon: SiPython, url: "https://www.python.org" },
      { name: "FastAPI", icon: SiFastapi, url: "https://fastapi.tiangolo.com" },
      { name: "RESTful APIs", icon: FiLink, url: "https://restfulapi.net" },
      { name: "XAMPP (Apache)", icon: FiServer, url: "https://www.apachefriends.org" },
    ],
  },
  {
    title: "Databases & Cloud",
    skills: [
      { name: "PostgreSQL", icon: SiPostgresql, url: "https://www.postgresql.org" },
      { name: "MySQL", icon: SiMysql, url: "https://www.mysql.com" },
      { name: "MongoDB", icon: SiMongodb, url: "https://www.mongodb.com" },
      { name: "Supabase", icon: SiSupabase, url: "https://supabase.com" },
      { name: "Firebase", icon: SiFirebase, url: "https://firebase.google.com" },
      { name: "SQL / NoSQL", icon: FiDatabase, url: null },
    ],
  },
  {
    title: "AI & Data Science",
    skills: [
      { name: "TensorFlow", icon: SiTensorflow, url: "https://tensorflow.org" },
      { name: "PyTorch", icon: SiPytorch, url: "https://pytorch.org" },
      { name: "Scikit-Learn", icon: SiScikitlearn, url: "https://scikit-learn.org" },
      { name: "Pandas", icon: SiPandas, url: "https://pandas.pydata.org" },
      { name: "NumPy", icon: SiNumpy, url: "https://numpy.org" },
      { name: "Model Training", icon: FiCode, url: null },
    ],
  },
  {
    title: "DevOps & Tools",
    skills: [
      { name: "Git", icon: SiGit, url: "https://git-scm.com" },
      { name: "GitHub", icon: SiGithub, url: "https://github.com" },
      { name: "Docker", icon: SiDocker, url: "https://www.docker.com" },
      { name: "Vercel", icon: SiVercel, url: "https://vercel.com" },
      { name: "Postman", icon: SiPostman, url: "https://www.postman.com" },
      { name: "npm", icon: SiNpm, url: "https://www.npmjs.com" },
      { name: "VS Code", icon: FiTerminal, url: "https://code.visualstudio.com" },
    ],
  },
  {
    title: "Core Languages",
    skills: [
      { name: "JavaScript", icon: SiJavascript, url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" },
      { name: "TypeScript", icon: SiTypescript, url: "https://www.typescriptlang.org" },
      { name: "Python", icon: SiPython, url: "https://www.python.org" },
      { name: "HTML5", icon: SiHtml5, url: "https://developer.mozilla.org/en-US/docs/Web/HTML" },
      { name: "CSS3", icon: SiCss, url: "https://developer.mozilla.org/en-US/docs/Web/CSS" },
    ],
  },
];

export default function SkillsSection({ headingAs = "h2" }) {
  return (
    <section aria-labelledby="skills-heading" className="section-y border-t border-line bg-bg">
      <div className="page-x">
        <SectionHeading
          as={headingAs}
          eyebrow="Skills & Tech Stack"
          title={<span id="skills-heading">A toolkit shaped by building real products.</span>}
        >
          An end-to-end technology stack I use to design, build, and deploy scalable web applications and AI-driven features.
        </SectionHeading>

        <div className="mt-16 md:mt-24 max-w-5xl">
          {categories.map((c, index) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-8 border-b border-line py-8 md:py-12 items-start"
            >
              
              {/* KIRI: Judul Kategori */}
              <div className="md:col-span-4">
                <h3 className="text-[1.25rem] font-semibold tracking-tight text-ink">
                  {c.title}
                </h3>
              </div>

              {/* KANAN: List Skill dengan Logo & Link */}
              <div className="md:col-span-8">
                <ul className="flex flex-wrap gap-x-6 gap-y-4">
                  {c.skills.map((s) => {
                    const Icon = s.icon;
                    const content = (
                      <div className="flex items-center gap-2.5 text-[15px] md:text-[16px] text-ink2 transition-colors duration-300 group-hover/skill:text-ink">
                        {Icon && <Icon className="text-ink3 transition-colors duration-300 group-hover/skill:text-ink" size={16} />}
                        <span className="border-b border-transparent transition-colors duration-300 group-hover/skill:border-ink pb-0.5">
                          {s.name}
                        </span>
                      </div>
                    );

                    return (
                      <li key={s.name} className="group/skill">
                        {s.url ? (
                          <a 
                            href={s.url} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="block focus:outline-none"
                            title={`Kunjungi website ${s.name}`}
                          >
                            {content}
                          </a>
                        ) : (
                          // Jika tidak ada URL, render sebagai teks biasa (tidak bisa diklik)
                          <div className="cursor-default opacity-70">
                            {content}
                          </div>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>

            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}