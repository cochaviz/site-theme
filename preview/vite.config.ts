import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { ssgOptions } from "../ssg-options";

// The preview site documents the library from source: the package name points at the repo
// root, so examples import it exactly as the sites do.
export default defineConfig({
  server: { host: "::", port: 8081 },
  plugins: [react()],
  resolve: {
    alias: {
      "@preview": path.resolve(__dirname, "./src"),
      "@cochaviz/site-theme": path.resolve(__dirname, ".."),
    },
  },
  ssgOptions,
});
