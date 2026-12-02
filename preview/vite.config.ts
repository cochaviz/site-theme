import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { ssgOptions } from "../ssg-options";

// The preview site documents the library from source: `@theme` is the repo root, exactly
// as it is for the sites (where it's the `theme/` submodule).
export default defineConfig({
  // Served from a subpath on GitHub Pages; the deploy workflow sets BASE_PATH.
  base: `${process.env.BASE_PATH ?? ""}/`,
  server: { host: "::", port: 8081 },
  plugins: [react()],
  resolve: {
    alias: {
      "@preview": path.resolve(__dirname, "./src"),
      "@theme": path.resolve(__dirname, ".."),
    },
  },
  ssgOptions,
});
