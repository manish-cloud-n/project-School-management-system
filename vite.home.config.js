import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "node:path";

export default defineConfig({
  plugins: [react()],
  assetsInclude: ["**/*.riv"],
  publicDir: "frontend/home/public",
  define: {
    "process.env.NODE_ENV": '"production"',
    "process.env": '{"NODE_ENV":"production"}',
    "process": '{"env":{"NODE_ENV":"production"}}'
  },
  build: {
    outDir: "portal/static/home-enhancement",
    emptyOutDir: true,
    lib: {
      entry: resolve(__dirname, "frontend/home/main.jsx"),
      name: "DaybookHome",
      formats: ["es"],
      fileName: () => "home.js",
      cssFileName: "home"
    },
    rollupOptions: {
      output: {
        assetFileNames: "assets/[name][extname]",
        chunkFileNames: "assets/[name]-[hash].js"
      }
    }
  }
});
