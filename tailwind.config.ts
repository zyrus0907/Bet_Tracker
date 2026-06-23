import type { Config } from "tailwindcss";

// Tailwind v4 is configured primarily in src/app/globals.css via @theme.
// This file is optional; kept for tooling that expects a config path.
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
};

export default config;
