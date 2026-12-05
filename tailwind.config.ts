import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    // Content-data files carry Tailwind class strings (e.g. card gradients in
    // violenceTypes.ts); scan them too so those classes are not purged.
    "./src/lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Neutral "budget app" palette (camouflage) + calm safe-space accents.
        budget: {
          bg: "#f1f5f4",
          card: "#ffffff",
          ink: "#14302b",
          accent: "#0f766e", // emerald/teal — trustworthy finance app
          accentDark: "#115e59",
          soft: "#ccfbf1",
        },
        safe: {
          bg: "#faf8f5", // soft warm cream
          card: "#ffffff",
          accent: "#5b21b6", // deep plum/indigo primary
          accentDark: "#4c1d95",
          soft: "#ede9fe", // light plum tint for badges/active states
          ink: "#2b2435",
          danger: "#b42318",
          warn: "#b54708",
          calm: "#0f766e",
        },
      },
      boxShadow: {
        card: "0 1px 2px rgba(43, 36, 53, 0.04), 0 4px 16px rgba(43, 36, 53, 0.06)",
        "card-hover": "0 2px 4px rgba(43, 36, 53, 0.06), 0 8px 24px rgba(43, 36, 53, 0.10)",
      },
      fontFamily: {
        ethiopic: [
          "Noto Sans Ethiopic",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "sans-serif",
        ],
      },
    },
  },
  plugins: [],
};

export default config;
