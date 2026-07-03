import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-display)"],
        body: ["var(--font-body)"],
        mono: ["var(--font-mono)"],
      },
      colors: {
        accent: "var(--accent)",
        "accent-dark": "var(--accent-dark)",
        ink: "var(--ink)",
        paper: "var(--paper)",
      },
    },
  },
  plugins: [],
};
export default config;
