import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        luxury: {
          black: "#07080A",
          charcoal: "#0F1117",
          card: "#141720",
          surface: "#1A1E29",
          border: "#262C3A",
          muted: "#8A94A6",
          gold: {
            DEFAULT: "#C5A880",
            light: "#DFC7A7",
            dark: "#A3865E",
            metallic: "#D4AF37"
          },
          silver: {
            DEFAULT: "#D0D4DC",
            light: "#F0F2F6",
            dark: "#8C92A0"
          },
          light: {
            bg: "#FBFBFC",
            card: "#FFFFFF",
            surface: "#F4F5F8",
            border: "#E2E5EB",
            text: "#0C0E12",
            muted: "#606775"
          }
        }
      },
      fontFamily: {
        serif: ["var(--font-cinzel)", "Playfair Display", "Georgia", "serif"],
        sans: ["var(--font-inter)", "-apple-system", "BlinkMacSystemFont", "sans-serif"],
        mono: ["var(--font-space-mono)", "monospace"]
      },
      boxShadow: {
        'luxury': '0 20px 45px -15px rgba(0, 0, 0, 0.5)',
        'luxury-gold': '0 12px 35px -10px rgba(197, 168, 128, 0.3)',
        'luxury-subtle': '0 10px 30px -15px rgba(0, 0, 0, 0.08)',
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.37)'
      }
    },
  },
  plugins: [],
};
export default config;
