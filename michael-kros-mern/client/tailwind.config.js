/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        gold: {
          DEFAULT: "#d4af37",
          dim: "#b8962e",
          bright: "#f4d03f",
        },
        surface: "#141414",
        card: "#1a1a1a",
      },
      fontFamily: {
        serif: ["'Playfair Display'", "Georgia", "serif"],
        sans: ["'Montserrat'", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
