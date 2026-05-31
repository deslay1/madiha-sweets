/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#F5EFE3",
        soft: "#EDE2CC",
        hairline: "#D7C9AE",
        ink: "#1A1410",
        muted: "#8F8478",
        red: "#C8312B",
        redDark: "#9C2620",
        green: "#3A7D44",
        greenDark: "#2A5C32",
        gold: "#C9A14A",
      },
      fontFamily: {
        sans: ["'Cairo'", "ui-sans-serif", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
