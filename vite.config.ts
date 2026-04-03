import { copyFileSync } from "node:fs";
import { join } from "node:path";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { imagetools } from "vite-imagetools";

/** GitHub Pages serves 404.html for unknown paths; copy SPA shell so deep links work. */
function spa404Html(): Plugin {
  return {
    name: "spa-404-html",
    closeBundle() {
      const out = join(process.cwd(), "dist");
      copyFileSync(join(out, "index.html"), join(out, "404.html"));
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig({
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  plugins: [react(), imagetools(), spa404Html()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
