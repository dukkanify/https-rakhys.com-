import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#2ade00",
          hover: "#1d9b00",
          soft: "#edfee6",
          contrast: "#ffffff",
        },
        secondary: "#1a3d0f",
        ink: "#0d0d0d",
        muted: {
          DEFAULT: "#666666",
          soft: "#999999",
          faint: "#7c7975",
        },
        line: {
          DEFAULT: "#ececec",
          input: "#c3c1bf",
          soft: "#e0e0e0",
        },
        surface: {
          DEFAULT: "#ffffff",
          soft: "#f5f5f5",
          faint: "#fafafa",
        },
        footer: "#1b1b1b",
      },
      fontFamily: {
        readex: ["var(--font-readex)", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(13,13,13,0.03)",
      },
    },
  },
  plugins: [],
} satisfies Config;
