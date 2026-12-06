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
          hover: "#19a800",
          soft: "#e8f8df",
          contrast: "#ffffff",
        },
        secondary: "#12310c",
        ink: "#10160f",
        muted: {
          DEFAULT: "#5a6457",
          soft: "#8a9287",
          faint: "#7c8378",
        },
        line: {
          DEFAULT: "#e4ebe0",
          input: "#c5ccc0",
          soft: "#d7ddd3",
        },
        surface: {
          DEFAULT: "#ffffff",
          soft: "#f3f7f0",
          faint: "#f8fbf6",
        },
        footer: "#0c1f0a",
      },
      fontFamily: {
        readex: ["var(--font-readex)", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(16,22,15,0.04)",
        brand: "0 18px 50px rgba(18, 49, 12, 0.18)",
      },
    },
  },
  plugins: [],
} satisfies Config;
