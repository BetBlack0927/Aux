import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        aux: {
          background: "#0b0a09", // faded black / warm charcoal
          surface: "#151311",
          surfaceMuted: "#1e1b18",
          tape: "#f5e9da", // cassette label cream
          ink: "#1c130e",
          accentOrange: "#f97316",
          accentRed: "#f97373",
          accentBlue: "#38bdf8",
          accentYellow: "#facc15",
          olive: "#65a30d"
        }
      },
      fontFamily: {
        display: [
          "system-ui",
          "ui-rounded",
          "SF Pro Rounded",
          "ui-sans-serif",
          "sans-serif"
        ],
        body: ["system-ui", "ui-sans-serif", "system-ui", "sans-serif"]
      }
    }
  },
  plugins: []
};

export default config;
