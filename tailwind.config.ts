import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Design system — see design plan. Terracotta/amber are functional
        // accents only: never used as large-surface fills.
        papier: "#FBFBFA",
        encre: "#121821",
        ardoise: "#5B6472",
        ligne: "#E3E1DC",
        terracotta: "#D97757",
        // Darker variant used wherever terracotta carries actual text
        // (button labels, links) — #D97757 only hits ~3.1:1 against white,
        // below WCAG AA (4.5:1) for small text. This hits ~5:1.
        terracottaDeep: "#AD5636",
        amber: "#F2A93B",
      },
      fontFamily: {
        display: ["var(--font-display)"],
        body: ["var(--font-body)"],
        mono: ["var(--font-mono)"],
      },
      maxWidth: {
        editorial: "1400px",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards",
      },
    },
  },
  plugins: [],
};
export default config;
