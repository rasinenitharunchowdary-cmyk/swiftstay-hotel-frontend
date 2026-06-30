/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#17201b",
        linen: "#f6f0e7",
        champagne: "#d9b56f",
        emerald: "#2d6a4f",
        sage: "#9aa98f",
        clay: "#b55d42",
        pearl: "#fffaf1",
      },
      boxShadow: {
        luxury: "0 24px 70px rgba(23, 32, 27, 0.16)",
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
