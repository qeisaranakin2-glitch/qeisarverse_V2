export const profile = {
  name: "Qeisar Ahmad Anakin",
  shortName: "Qeisar",
  title: "Fullstack AI Engineer",
  location: "Jakarta, Indonesia",
  availability: "Open to Opportunities",
  summary:
    "A Fullstack Developer and Informatics Engineering student focused on building end-to-end web applications and integrating artificial intelligence into real-world products.",
  email: "qeisaranakin2@gmail.com", // Ganti dengan email aslimu
  socials: [
    { label: "GitHub", href: "https://github.com/qeisaranakin2-glitch" }, // Ganti dengan link GitHub aslimu
    { label: "LinkedIn", href: "https://www.linkedin.com/in/qeisar-ahmad-anakin-76b391380/" },
  ],
};

export const projects = [
  {
    id: "qeisarverse-portfolio",
    title: "QEISARVERSE PORTFOLIO WITH MINIGAMES",
    tag: "Web App & Games",
    category: "Personal Portfolio",
    year: "2024",
    desc: "A bespoke developer portfolio featuring scroll-driven 3D animations, a clean editorial layout, and embedded interactive minigames.",
    fullDesc:
      "QEISARVERSE is a highly interactive personal portfolio designed to showcase my skills in frontend engineering and motion design. Built from scratch using React, Vite, and Tailwind CSS, it features a custom 3D scroll-driven hero section and smooth page transitions with Framer Motion. To make the experience more engaging, I integrated playable minigames that allow visitors to interact with my code in a fun, gamified way.",
    techStack: ["React.js", "Vite", "Tailwind CSS", "Framer Motion"],
    role: "Designer & Developer",
    img: "/image/qeisarverse.jpeg",
    liveUrl: "https://portfolio-qeiv2.vercel.app/", // <-- LINK BARU
    featured: true,
    challenges: [
      "Balancing complex 3D animations and minigame logic without sacrificing page load performance.",
      "Maintaining a minimal, editorial aesthetic while incorporating interactive game elements.",
    ],
    solutions: [
      "Leveraged Framer Motion's optimized rendering for scroll effects and modularized game components to load on demand.",
      "Used a disciplined typography scale and monochromatic palette to keep the visual hierarchy clean.",
    ],
    features: [
      "Scroll-driven 3D laptop hero section",
      "Embedded interactive React minigames",
      "Fully responsive editorial layout",
      "Smooth page transitions with Framer Motion",
    ],
  },
  {
    id: "jasapro-total-survei",
    title: "JASAPRO TOTAL SURVEI",
    tag: "Web App & Live Chat",
    category: "Fullstack Application",
    year: "2024",
    desc: "A professional company profile website for an engineering consultant firm, featuring an integrated real-time live chat for direct client communication.",
    fullDesc:
      "JASAPRO TOTAL SURVEI is a comprehensive web application built to showcase the company's professional engineering consultant services. I developed the frontend using React.js and Tailwind CSS, and managed the backend infrastructure using Supabase. A key highlight of this project was implementing a real-time live chat feature, allowing website visitors to instantly connect and communicate with company admins for consultations and inquiries.",
    techStack: ["React.js", "Tailwind CSS", "Supabase", "Realtime Chat"],
    role: "Fullstack Web Developer",
    img: "/image/jasapro.jpeg",
    liveUrl: "https://jasaprototalsurvei.co.id/",
    featured: true,
    challenges: [
      "Building a real-time chat system that feels responsive and maintains a seamless connection between users and admins.",
      "Managing secure user sessions and message histories without compromising performance.",
    ],
    solutions: [
      "Utilized Supabase Realtime subscriptions to instantly push new messages between the client and the admin dashboard.",
      "Implemented Supabase authentication and structured database tables to securely store chat histories and user data.",
    ],
    features: [
      "Professional corporate profile and service showcase",
      "Real-time live chat with company admins",
      "Fully responsive and accessible user interface",
    ],
  },
  {
    id: "endemix-nusantara",
    title: "ENDEMIX NUSANTARA",
    tag: "Web App",
    category: "Company Profile",
    year: "2024",
    desc: "A modern company profile and product catalog website for an Indonesian coffee brand.",
    fullDesc:
      "ENDEMIX NUSANTARA is a freelance web development project aimed at establishing a strong digital presence for a local coffee brand. The goal was to create a visually engaging platform to display company information and showcase their product catalog. Built entirely with React.js and Tailwind CSS, the website ensures a smooth browsing experience and a responsive layout across all devices.",
    techStack: ["React.js", "Tailwind CSS", "JavaScript"],
    role: "Freelance Web Developer",
    img: "/image/endemix.jpeg",
    liveUrl: "https://endemix.co.id/", // <-- LINK BARU
    featured: true,
    challenges: [
      "Presenting a rich visual product catalog without sacrificing page load speed.",
      "Designing a layout that feels local and authentic while remaining modern.",
    ],
    solutions: [
      "Optimized image assets and utilized lazy loading to keep the website fast.",
      "Implemented a clean grid system in Tailwind to highlight product imagery effectively.",
    ],
    features: [
      "Interactive product showcase",
      "Fully responsive design for mobile and desktop",
      "Smooth scrolling and modern typographic layout",
    ],
  },
  {
    id: "nusacode-mini-compiler",
    title: "NUSACODE COMPILER",
    tag: "Compiler & Web Tool",
    category: "Developer Tool",
    year: "2026",
    desc: "An interactive web-based compiler environment that allows users to write and execute NusaLang, a custom mini programming language.",
    fullDesc:
      "NUSACODE is a sophisticated web-based compiler studio built to demystify how programming languages work. It features 'NusaLang', a custom mini-language whose compiler engine is built entirely with Python. The application visualizes the entire compilation pipeline in real-time: starting from Lexical Analysis (tokenization), Syntax Analysis (AST parsing), Semantic Analysis (type checking), Intermediate Code generation, and finally Runtime Execution. It serves as both an educational tool and a powerful demonstration of compiler design and language processing.",
    techStack: ["React.js", "Python", "Tailwind CSS", "Compiler Design", "Vercel"],
    role: "Creator & Fullstack Engineer",
    img: "/image/nusacode.jpeg", // Ganti dengan screenshot Nusacode
    liveUrl: "https://nusacode12.vercel.app/",
    featured: true,
    challenges: [
      "Designing a robust abstract syntax tree (AST) and ensuring the parser correctly handles nested expressions.",
      "Visualizing the step-by-step compiler pipeline in the UI without overwhelming the user.",
    ],
    solutions: [
      "Implemented a recursive descent parser in Python to accurately build and traverse the AST.",
      "Created an interactive, step-by-step console UI that clearly logs each phase of the compilation process.",
    ],
    features: [
      "Custom programming language (NusaLang)",
      "Full compiler pipeline (Lexical to Execution)",
      "Interactive code editor and real-time console",
      "Built with a Python-based compiler engine",
    ],
  },
  {
    id: "movie-review-platform",
    title: "MOVIE REVIEW PLATFORM",
    tag: "Web App & API",
    category: "Entertainment Platform",
    year: "2025",
    desc: "A dynamic web application for discovering movies, searching titles, and exploring film details powered by a real-time external API.",
    fullDesc:
      "The Movie Review Platform is a modern frontend application built to provide a seamless cinematic discovery experience. It consumes a third-party RESTful API to fetch real-time data, allowing users to search for movies, view detailed synopses, and explore trending titles. The application focuses heavily on UI/UX, implementing smooth transitions, dynamic loading states (skeletons), and a fully responsive layout to ensure a native-like feel across all devices.",
    techStack: ["React.js", "Vite", "Tailwind CSS", "REST API", "React Router"],
    role: "Frontend Developer",
    img: "/image/movie-review.jpeg",
    liveUrl: "https://project-movie-review-tau.vercel.app/",
    featured: true,
    challenges: [
      "Handling asynchronous API requests and managing complex loading states without causing layout shifts.",
      "Implementing efficient search and filtering to prevent performance lag when querying large datasets.",
    ],
    solutions: [
      "Utilized React state management to gracefully handle loading skeletons and error boundaries.",
      "Implemented debouncing on the search input to minimize redundant API calls and improve performance.",
    ],
    features: [
      "Real-time movie search and filtering",
      "Detailed movie information and synopsis",
      "Fully responsive and interactive UI",
      "Integrated with external Movie Database API",
    ],
  },
  {
    id: "dino-photography",
    title: "DINO PHOTOGRAPHY",
    tag: "Web App",
    category: "Portfolio Website",
    year: "2024",
    desc: "A visually striking portfolio website designed for a professional photographer and videographer, focusing on high-quality image display.",
    fullDesc:
      "DINO PHOTOGRAPHY is a frontend web application built to showcase photography and videography work in a clean, immersive gallery. The application prioritizes visual hierarchy, utilizing custom typography, smooth page transitions via Framer Motion, and responsive grid layouts to ensure the photographs remain the center of attention. It demonstrates strong UI/UX principles and modern CSS styling, deployed and optimized for production.",
    techStack: ["React.js", "Tailwind CSS", "Framer Motion", "Vercel"],
    role: "Frontend Developer",
    img: "/image/dino-photography.jpeg",
    liveUrl: "https://web-photographer.vercel.app/",
    featured: true,
    challenges: [
      "Optimizing large image assets to load quickly without sacrificing visual quality.",
      "Fixing complex layout overlaps to ensure a seamless responsive experience across all screen sizes.",
    ],
    solutions: [
      "Implemented responsive CSS grid and flexbox layouts to adapt the gallery to any device.",
      "Resolved deployment issues by properly configuring the Create React App build settings on Vercel.",
    ],
    features: [
      "Immersive, responsive image gallery",
      "Smooth page transitions with Framer Motion",
      "Clean and minimal editorial typography",
    ],
  },
  {
    id: "qeisarverse-3d",
    title: "3D INTERACTIVE WORKSPACE",
    tag: "3D & WebGL",
    category: "Creative Development",
    year: "2023",
    desc: "An immersive 3D web experience built with React Three Fiber, featuring interactive 3D models and smooth GSAP animations.",
    fullDesc:
      "This project is a deep dive into creative web development. Built using React Three Fiber (R3F) and Three.js, it renders complex 3D scenes directly in the browser without sacrificing performance. The application features an interactive desk setup (Hacker Room), animated floating objects, and dynamic camera controls. I also integrated GSAP for smooth, timeline-based micro-interactions, proving that 3D web design can be both visually stunning and highly performant.",
    techStack: ["React.js", "Three.js", "React Three Fiber", "GSAP", "Tailwind CSS"],
    role: "3D Web Developer",
    img: "/image/project-3d.jpeg",
    liveUrl: "https://qeisarverse-3d.vercel.app",
    featured: true,
    challenges: [
      "Optimizing heavy 3D models and textures to load quickly on low-end devices and mobile phones.",
      "Ensuring the UI text remains readable and accessible while floating over a dynamic 3D canvas.",
    ],
    solutions: [
      "Implemented React Suspense and lazy loading for 3D assets, reducing initial load time.",
      "Used precise z-index layering and pointer-events management to allow users to rotate the 3D scene without blocking text interactions.",
    ],
    features: [
      "Real-time 3D rendering with React Three Fiber",
      "Interactive camera controls and floating animations",
      "GSAP timeline animations",
      "Fully responsive 3D scene scaling",
    ],
  },
  {
    id: "soto-ayam-sulthan",
    title: "SOTO AYAM SULTHAN — FINANCIAL & INVENTORY SYSTEM",
    tag: "Fullstack Web App & AI Integration",
    category: "UMKM Digitalization (Asah 2026 Capstone)",
    year: "2026",
    desc: "An end-to-end financial reporting, inventory management, and AI-powered business analytics platform built for a local culinary UMKM.",
    fullDesc:
      "Soto Ayam Sulthan is a fullstack web application developed as a Capstone Project (Team A26-CS088, Asah 2026 led by Dicoding & supported by GoTo) to digitalize manual note-taking at a local Soto restaurant. Acting as an AI Full-Stack Developer, I engineered the REST API backend, structured relational database schema, inventory synchronization logic, and frontend integration. The system allows the owner to record daily sales, operational expenses, raw material purchases, and stock usage. It automatically computes profit/loss reports by date range, tracks low-stock alerts, allows deleting depleted stock items, and integrates a Python-based Machine Learning & Generative AI service to generate automated financial insights and recommendations. The application is deployed across Vercel (frontend & AI service) and Railway (backend), secured with Google OAuth via Supabase, strict CORS policies, and custom HTTP security headers.",
    techStack: [
      "React.js",
      "Vite",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "Supabase (PostgreSQL)",
      "Google OAuth",
      "Gemini API",
      "Python AI API",
      "Railway",
      "Vercel",
    ],
    role: "AI Full-Stack Developer (Backend, Database & Integration)",
    img: "/image/soto-sulthan.jpeg", // Simpan screenshot di public/image/soto-sulthan.jpeg
    featured: true,
    challenges: [
      "Integrating a decoupled architecture: React frontend on Vercel, Node/Express backend on Railway, Supabase database, and a separate Python AI service.",
      "Handling cross-origin requests (CORS) and security headers between production frontend, backend, and Google OAuth redirects.",
      "Maintaining consistent inventory stock levels when recording purchases, daily usage deductions, and deleting depleted materials while preserving historical transaction reports.",
    ],
    solutions: [
      "Built modular Express REST endpoints connected to Supabase with proper CORS allowlisting, dynamic OAuth redirects (`window.location.origin`), and URL token cleanup after login.",
      "Configured custom `vercel.json` rewrites for SPA routing and security headers (CSP, HSTS, X-Frame-Options, Referrer-Policy) to protect production routes.",
      "Designed synchronized inventory workflows: purchases increment stock, usage deductions cap at zero, and depleted items can be safely removed via dedicated DELETE endpoints with foreign-key handling.",
    ],
    features: [
      "Daily sales & operational expense recording with automatic profit/loss calculation",
      "Relational inventory & raw material stock management (purchase, usage deduction, delete empty stock)",
      "Interactive financial report dashboard filtered by date range",
      "Automated AI financial conclusions & recommendations (ML + Generative AI integration)",
      "Secure Google OAuth authentication via Supabase",
      "Production-hardened deployment (CORS allowlist, SPA rewrites, HTTP security headers)",
    ],
  },
];

export function getProjectIndex(id) {
  return projects.findIndex((p) => p.id === id);
}