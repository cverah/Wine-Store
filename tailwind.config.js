/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        wine: {
          DEFAULT: "#5E1B2A",
          dark: "#46121F",
          deep: "#34101A",
          light: "#7A2638",
        },
        cream: {
          DEFAULT: "#FAF6EE",
          soft: "#FFFDF8",
          dark: "#F2E8D8",
        },
        sand: {
          DEFAULT: "#E6D8C3",
          light: "#EFE6D8",
        },
        gold: {
          DEFAULT: "#B08D57",
          soft: "#D2B98F",
        },
        earth: "#7B6553",
        ink: "#2B1A1C",
        mist: "#6F605C",
      },
      fontFamily: {
        display: ['"Playfair Display"', "Georgia", "serif"],
        sans: ["Inter", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
      },
      boxShadow: {
        card: "0 18px 40px -28px rgba(52, 16, 26, 0.45)",
        soft: "0 1px 2px rgba(43, 26, 28, 0.05), 0 10px 30px -22px rgba(52, 16, 26, 0.35)",
        float: "0 14px 32px -12px rgba(52, 16, 26, 0.55)",
      },
    },
  },
  plugins: [],
};
