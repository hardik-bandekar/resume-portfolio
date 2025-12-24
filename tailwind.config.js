/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#8b5cf6", // purple
        secondary: "#22d3ee", // cyan
        accent: "#3b82f6", // blue
        muted: "#020617",
        card: "#020617",
        border: "rgba(148,163,184,0.15)",
      },
    },
  },
  plugins: [],
};
