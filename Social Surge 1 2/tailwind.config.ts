import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#0B0E14",
          900: "#0B0E14",
          800: "#141925",
          700: "#1E2533",
          600: "#2A3344",
        },
        paper: {
          DEFAULT: "#FCFBF7",
          100: "#FCFBF7",
          200: "#F4F1E8",
          300: "#EAE5D6",
        },
        volt: {
          DEFAULT: "#C8F73A",
          400: "#C8F73A",
          500: "#B4E62A",
          600: "#9FCE1C",
        },
        magma: {
          DEFAULT: "#FF5A3C",
          500: "#FF5A3C",
          600: "#F0421F",
          700: "#CE3414",
        },
        azure: {
          DEFAULT: "#2D6BFF",
          500: "#2D6BFF",
          600: "#1F55D8",
        },
        mist: "#7A8194",
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
      },
      borderRadius: {
        xl: "14px",
        "2xl": "22px",
        "3xl": "30px",
      },
      boxShadow: {
        soft: "0 1px 2px rgba(11,14,20,0.04), 0 8px 24px rgba(11,14,20,0.06)",
        lift: "0 12px 40px rgba(11,14,20,0.12)",
        glow: "0 0 0 1px rgba(200,247,58,0.4), 0 10px 40px rgba(200,247,58,0.18)",
      },
      backgroundImage: {
        "grid-ink":
          "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
        "radial-volt":
          "radial-gradient(60% 60% at 50% 0%, rgba(200,247,58,0.18) 0%, rgba(200,247,58,0) 70%)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "pulse-ring": {
          "0%": { transform: "scale(0.9)", opacity: "0.7" },
          "100%": { transform: "scale(1.4)", opacity: "0" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        shimmer: {
          "100%": { transform: "translateX(100%)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s ease both",
        "pulse-ring": "pulse-ring 1.8s ease-out infinite",
        marquee: "marquee 28s linear infinite",
        shimmer: "shimmer 1.6s infinite",
      },
      maxWidth: {
        container: "1180px",
      },
    },
  },
  plugins: [],
};

export default config;
