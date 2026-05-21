import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        void: "#0B0B0B",
        neon: "#39FF14",
        acid: "#D4FF00",
        static: "#7A7A7A"
      },
      fontFamily: {
        display: ["var(--font-space)", "Arial", "sans-serif"],
        body: ["var(--font-inter)", "Arial", "sans-serif"],
        mono: ["var(--font-jetbrains)", "Consolas", "monospace"]
      },
      boxShadow: {
        neon: "0 0 24px rgba(57, 255, 20, 0.35)",
        island: "0 18px 60px rgba(0, 0, 0, 0.55)"
      }
    }
  },
  plugins: []
};

export default config;
