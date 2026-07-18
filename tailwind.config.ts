import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        plum: {
          DEFAULT: "#241934",
          50: "#EFEBF5",
          100: "#D9CFE8",
          400: "#544177",
          600: "#2E2044",
          700: "#201730",
          900: "#120C1D",
        },
        paper: "#F5F3FA",
        coral: {
          DEFAULT: "#FF6F4B",
          400: "#FF8F72",
          600: "#E5502C",
        },
        gold: {
          DEFAULT: "#FFC93C",
          400: "#FFD66B",
          600: "#E8AC12",
        },
        ink: "#1B1730",
        mist: "#8B85A3",
      },
      fontFamily: {
        display: ["var(--font-poppins)", "sans-serif"],
        sans: ["var(--font-roboto)", "sans-serif"],
      },
      backgroundImage: {
        "route-dots":
          "radial-gradient(circle, rgba(255,201,60,0.35) 1.5px, transparent 1.5px)",
      },
      keyframes: {
        pulseNode: {
          "0%, 100%": { opacity: "0.35", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.25)" },
        },
        dashFlow: {
          to: { strokeDashoffset: "-24" },
        },
        fadeUp: {
          from: { opacity: "0", transform: "translateY(16px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "pulse-node": "pulseNode 2.2s ease-in-out infinite",
        "dash-flow": "dashFlow 1.4s linear infinite",
        "fade-up": "fadeUp 0.7s ease-out forwards",
      },
    },
  },
  plugins: [],
};

export default config;
