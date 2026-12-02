import type { Config } from "tailwindcss";
import preset from "../tailwind.preset";

export default {
  presets: [preset],
  darkMode: ["class"],
  content: [`${__dirname}/src/**/*.tsx`, `${__dirname}/../components/**/*.tsx`, `${__dirname}/../lib/**/*.ts`],
} satisfies Config;
