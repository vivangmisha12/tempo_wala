import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        midnight: "#0A1628",
        navy: "#0F2044",
        highway: "#FF6B35",
        burnt: "#C1272D",
        bone: "#F5F0E8",
        amber: "#D4923A",
      },
      fontFamily: {
        devanagari: ["var(--font-devanagari)", "sans-serif"],
        sans: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "drift": {
          "0%, 100%": { transform: "translate3d(0,0,0) scale(1.02)" },
          "50%": { transform: "translate3d(-1%, 0, 0) scale(1.045)" },
        },
        "pulse-dot": {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.4", transform: "scale(0.85)" },
        },
        "grain": {
          "0%, 100%": { transform: "translate(0,0)" },
          "10%": { transform: "translate(-1%,-2%)" },
          "30%": { transform: "translate(2%,1%)" },
          "50%": { transform: "translate(-1%,2%)" },
          "70%": { transform: "translate(1%,-1%)" },
          "90%": { transform: "translate(-2%,1%)" },
        },
        "vinyl-spin": {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.9s cubic-bezier(0.16,1,0.3,1) forwards",
        "fade-in": "fade-in 1.2s ease forwards",
        "drift": "drift 18s ease-in-out infinite",
        "pulse-dot": "pulse-dot 2s ease-in-out infinite",
        "grain": "grain 1.2s steps(8) infinite",
        "vinyl-spin": "vinyl-spin 6s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
