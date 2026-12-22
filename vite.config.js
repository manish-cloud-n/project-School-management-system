import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "node:path";

export default defineConfig({
  plugins: [react()],
  define: {
    "process.env.NODE_ENV": '"production"',
    "process.env": '{"NODE_ENV":"production"}',
    "process": '{"env":{"NODE_ENV":"production"}}'
  },
  build: {
    outDir: "portal/static/recovery-enhancement",
    emptyOutDir: true,
    lib: {
      entry: resolve(__dirname, "frontend/recovery/main.jsx"),
      name: "DaybookRecovery",
      formats: ["es"],
      fileName: () => "recovery.js",
      cssFileName: "recovery"
    },
    rollupOptions: {
      output: {
        assetFileNames: "assets/[name][extname]",
        chunkFileNames: "assets/[name]-[hash].js"
      }
    }
  }
});
