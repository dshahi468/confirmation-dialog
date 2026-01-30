import { defineConfig } from "vite"; // Fix: Must be "vite", not "vue"
import vue from "@vitejs/plugin-vue";
import dts from "vite-plugin-dts";
import { libInjectCss } from "vite-plugin-lib-inject-css";
import path from "path";
import { fileURLToPath } from "url";

// This replaces __dirname in ESM (Node.js modern modules)
const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  plugins: [vue(), libInjectCss(), dts({ insertTypesEntry: true })],
  build: {
    lib: {
      entry: path.resolve(__dirname, "src/index.ts"),
      name: "NDConfirmationDialog",
      fileName: "index",
    },
    rollupOptions: {
      external: ["vue"],
      output: {
        // This ensures both default and named exports work smoothly
        exports: "named",
        globals: { vue: "Vue" },
      },
    },
  },
});
