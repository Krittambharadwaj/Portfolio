import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-space)", "Space Grotesk", "sans-serif"],
        body: ["var(--font-inter)", "Inter", "sans-serif"]
      },
      colors: {
        night: "#0A0E12",
        neon: {
          purple: "#a855f7",
          cyan: "#22d3ee",
          blue: "#60a5fa"
        }
      },
      boxShadow: {
        neon: "0 0 30px rgba(132, 94, 247, 0.45)",
        card: "0 10px 50px rgba(0, 0, 0, 0.35)"
      },
      backdropBlur: {
        xs: "2px"
      },
      animation: {
        float: "float 8s ease-in-out infinite",
        glow: "glow 2s ease-in-out infinite",
        pulseGrid: "pulseGrid 16s ease infinite"
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(-4px)" },
          "50%": { transform: "translateY(6px)" }
        },
        glow: {
          "0%, 100%": { filter: "drop-shadow(0 0 12px rgba(96,165,250,0.5))" },
          "50%": { filter: "drop-shadow(0 0 20px rgba(34,211,238,0.75))" }
        },
        pulseGrid: {
          "0%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
          "100%": { backgroundPosition: "0% 50%" }
        }
      }
    }
  },
  plugins: []
};

export default config;


