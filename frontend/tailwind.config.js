/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          50: "#eef2f9",
          100: "#d8e1f0",
          200: "#b3c3e0",
          300: "#8aa1cb",
          400: "#5f7db4",
          500: "#3f5f99",
          600: "#2f4b7d",
          700: "#1F3864",
          800: "#192d50",
          900: "#12203a",
        },
        surface: "#F8FAFC",
      },
      fontFamily: {
        sans: [
          "Inter",
          "Segoe UI",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "sans-serif",
        ],
      },
      boxShadow: {
        card: "0 1px 2px 0 rgba(15, 23, 42, 0.04), 0 8px 24px -12px rgba(15, 23, 42, 0.12)",
        sidebar: "12px 0 40px -24px rgba(15, 23, 42, 0.45)",
      },
      backgroundImage: {
        "navy-grid":
          "radial-gradient(circle at 20% 20%, rgba(96, 126, 180, 0.28), transparent 42%), radial-gradient(circle at 80% 75%, rgba(47, 75, 125, 0.35), transparent 45%)",
      },
    },
  },
  plugins: [],
};
