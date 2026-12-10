/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#09090b",
        bg2: "#0f0f12",
        surface: "#18181b",
        elevated: "#202024",
        line: "#27272a",
        ink: "#ededed",
        ink2: "#a1a1aa",
        ink3: "#71717a",
        blue: "#3b82f6",
        emerald: "#10b981",
      },
      fontFamily: {
        // Tell 3: Menambahkan display face (Space Grotesk)
        display: ["Space Grotesk", "sans-serif"],
        // Text face tetap Inter
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      // Tell 2: Menghapus keyframes dan animation pulseDot
    },
  },
  plugins: [],
};