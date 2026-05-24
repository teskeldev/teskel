import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Devin-inspired pink palette + Teskel brand
        brand: {
          50: "#fff5f5",
          100: "#fde8e8",
          200: "#fbd5d5",
          300: "#f8b4b4",
          400: "#f48a8a",
          500: "#e25c5c",
          600: "#c53030",
          700: "#9b2222",
        },
        primary: {
          DEFAULT: "#317CFF",
          hover: "#1f63d8",
          soft: "#e8f0ff",
        },
        ink: {
          900: "#0b0b0c",
          800: "#1a1a1d",
          700: "#2b2b30",
          600: "#4b4b53",
          500: "#6b6b73",
          400: "#9a9aa3",
          300: "#c6c6cc",
          200: "#e5e5e9",
          100: "#f3f3f5",
          50: "#fafafa",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "ui-sans-serif", "system-ui", "-apple-system", "Segoe UI", "Roboto"],
        display: ["var(--font-inter)", "ui-sans-serif", "system-ui"],
        mono: ["var(--font-jetbrains)", "ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
      },
      boxShadow: {
        soft: "0 1px 2px rgba(0,0,0,.04), 0 8px 24px -8px rgba(0,0,0,.12)",
        ring: "0 0 0 1px rgba(0,0,0,.06), 0 12px 36px -10px rgba(0,0,0,.15)",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
      backgroundImage: {
        "brand-canvas":
          "radial-gradient(800px 500px at 50% -20%, rgba(49, 124, 255, 0.15) 0%, transparent 80%), radial-gradient(800px 500px at 20% -20%, rgba(147, 51, 234, 0.1) 0%, transparent 80%), radial-gradient(800px 500px at 80% -20%, rgba(56, 189, 248, 0.1) 0%, transparent 80%)",
      },
    },
  },
  plugins: [],
};

export default config;
