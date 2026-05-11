import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        champagne: {
          50: "#faf6ee",
          100: "#f6f1e8",
          200: "#efe7da",
          300: "#e3d6bf",
        },
        gold: {
          DEFAULT: "#d4b06a",
          light: "#e6c98a",
          dark: "#b8924d",
        },
        ink: {
          400: "#8a7559",
          500: "#6d5b43",
          700: "#54472f",
          900: "#3f3528",
        },
      },
      fontFamily: {
        script: ["var(--font-great-vibes)", "cursive"],
        serif: ["var(--font-cormorant)", "serif"],
        sans: ["var(--font-poppins)", "ui-sans-serif", "system-ui"],
      },
      boxShadow: {
        envelope: "0 30px 60px -20px rgba(63, 53, 40, 0.45), 0 18px 40px -25px rgba(63, 53, 40, 0.35)",
        seal: "0 14px 30px -10px rgba(63, 53, 40, 0.55), 0 4px 8px -4px rgba(0,0,0,0.25)",
        paper: "0 25px 80px -25px rgba(63, 53, 40, 0.5)",
        glow: "0 0 35px rgba(212, 176, 106, 0.45)",
      },
      backgroundImage: {
        "grain": "url('/assets/grain.svg')",
        "vignette": "radial-gradient(ellipse at center, transparent 40%, rgba(63,53,40,0.35) 100%)",
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "-200% center" },
          "100%": { backgroundPosition: "200% center" },
        },
        floatY: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        flicker: {
          "0%, 100%": { opacity: "0.85" },
          "50%": { opacity: "1" },
        },
      },
      animation: {
        shimmer: "shimmer 3s linear infinite",
        floatY: "floatY 6s ease-in-out infinite",
        flicker: "flicker 4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
