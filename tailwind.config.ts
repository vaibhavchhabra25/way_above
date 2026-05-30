import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#FAFAF9",
        surface: "#F5F5F0",
        "text-primary": "#1C1917",
        "text-muted": "#78716C",
        "accent-green": "#5C8A5E",
        "accent-blue": "#7C9CB8",
        "accent-terra": "#C4785A",
        border: "#E7E5E4",
      },
      fontFamily: {
        heading: ["var(--font-jakarta)", "Outfit", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
