import type { Config } from "tailwindcss";
export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: { extend: {
    colors: { ink: "#0B1F33", mist: "#F3F6FB", blue: "#2255E8", mint: "#12B886", sun: "#FFC53D" },
    fontFamily: { display: ["var(--font-display)"], body: ["var(--font-body)"] } } },
  plugins: [],
} satisfies Config;
