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
    { label: "LinkedIn", href: "https://www.linkedin.com/in/qeisar-ahmad-anakin" },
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
];

export function getProjectIndex(id) {
  return projects.findIndex((p) => p.id === id);
}