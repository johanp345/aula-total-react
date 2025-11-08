import type { Config } from "tailwindcss";

export default {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        "blue-primary":"#5964AC",
        "blue-secondary":"#3CBFF0",
      },
      fontFamily: {
        oswald: ["Oswald", "serif"],
        openSans:["Open Sans","serif"]
      },
    },
  },
  plugins: [],
} satisfies Config;
