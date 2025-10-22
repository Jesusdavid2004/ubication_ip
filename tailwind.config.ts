import type { Config } from "tailwindcss";

export default {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#FFB800",
        dark: "#1E1E1E",
      },
      borderRadius: {
        "3xl": "2rem",
      },
      boxShadow: {
        soft: "0 20px 40px rgba(0,0,0,.1)",
      },
    },
  },
  plugins: [],
} satisfies Config;
