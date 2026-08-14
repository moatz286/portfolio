import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base: "./" makes all asset paths relative, so the build works
// whether it's served at moatz286.github.io/ (user site) or
// moatz286.github.io/<repo-name>/ (project site) — no config changes needed.
export default defineConfig({
  plugins: [react()],
  base: "./",
});
