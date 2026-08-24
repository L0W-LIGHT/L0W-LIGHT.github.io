import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  base: "./",
  /* esbuild target "baseline-widely-available" covers modern browsers */
  build: {
    outDir: "dist",
    minify: true,
  },
});