import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        primary: "#00f2ff",
        navy: "#030712",
        "navy-light": "#0f172a",
      },
      fontFamily: {
        heading: ["var(--font-outfit)", "sans-serif"],
        main: ["var(--font-inter)", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 20px rgba(0, 242, 255, 0.4)",
        "glow-hover": "0 0 30px rgba(0, 242, 255, 0.6)",
      },
    },
  },
  plugins: [],
};
export default config;
