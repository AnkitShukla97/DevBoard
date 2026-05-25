/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        dev: {
          bg: "#0b0f14",
          surface: "#121820",
          border: "#1e2a3a",
          accent: "#22d3ee",
          accentDim: "#0891b2",
          success: "#34d399",
          warning: "#fbbf24",
          danger: "#f87171",
          muted: "#64748b",
          text: "#e2e8f0",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "Fira Code", "monospace"],
      },
    },
  },
  plugins: [],
};
