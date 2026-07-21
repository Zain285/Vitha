import type { Config } from "tailwindcss";
const config: Config = { content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"], theme: { extend: { colors: { ink: "#07111F", cobalt: "#2563EB", cyan: "#06B6D4", violet: "#8B5CF6" }, boxShadow: { glow: "0 0 55px rgba(37,99,235,.35)" } } }, plugins: [] };
export default config;
