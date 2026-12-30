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
          hover: "#18a300",
          soft: "#dff6d4",
          contrast: "#ffffff",
        },
        secondary: "#0f2a0b",
        ink: "#122016",
        muted: {
          DEFAULT: "#5b675c",
          soft: "#879188",
          faint: "#7a847b",
        },
        line: {
          DEFAULT: "#dfe7db",
          input: "#c4cdc0",
          soft: "#edf2ea",
        },
        surface: {
          DEFAULT: "#ffffff",
          soft: "#f2f6ef",
          faint: "#f8fbf6",
        },
        footer: "#081806",
      },
      fontFamily: {
        readex: ["var(--font-readex)", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 0 rgba(15,42,11,0.04), 0 10px 30px rgba(15,42,11,0.05)",
        brand: "0 24px 60px rgba(8, 24, 6, 0.22)",
        lift: "0 18px 40px rgba(15,42,11,0.12)",
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.25rem",
      },
    },
  },
  plugins: [],
} satisfies Config;
