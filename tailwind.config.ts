import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Neutral "budget app" palette (camouflage) + calm safe-space accents.
        budget: {
          bg: "#f6f7f9",
          card: "#ffffff",
          ink: "#1f2933",
          accent: "#2f6f4f", // muted financial green
        },
        safe: {
          bg: "#fbf7f4",
          accent: "#7a3b8f", // BRUH-Enat purple
          danger: "#b42318",
          warn: "#b54708",
          calm: "#0f766e",
        },
      },
    },
  },
  plugins: [],
};

export default config;
