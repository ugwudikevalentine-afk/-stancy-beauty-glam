import type { Config } from "tailwindcss"

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
    "./hooks/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        stancy: {
          purple: "#3D1F5E",
          nude: "#E8D5C4",
          gold: "#C9A84C",
          ivory: "#FAF6F1",
          charcoal: "#2C2C2C",
          blush: "#F2E8E1",
          cream: "#FFFDF9",
          mist: "#9B8EA0",
        },
      },
      fontFamily: {
        display: ["var(--font-display)"],
        body: ["var(--font-body)"],
      },
      borderRadius: {
        card: "16px",
        btn: "8px",
        modal: "24px",
      },
      boxShadow: {
        stancySm: "0 2px 8px rgba(61,31,94,0.06)",
        stancyMd: "0 4px 20px rgba(61,31,94,0.10)",
        stancyLg: "0 8px 40px rgba(61,31,94,0.14)",
        stancyGold: "0 4px 20px rgba(201,168,76,0.20)",
      },
    },
  },
  plugins: [],
}

export default config