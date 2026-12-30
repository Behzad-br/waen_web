import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    target: "es2022",
    cssCodeSplit: true,
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks(id: string) {
          // React gets its own chunk; otherwise the bundler hoists it into "three" (a React dependency
          // of @react-three) and every page would download three.js before it can render.
          if (/node_modules\/(react|react-dom|scheduler)\//.test(id)) return "react";
          // Only three.js core and the React renderer are shared by both 3D pages. drei and the
          // HDR loaders it pulls in (three-stdlib, fflate, gainmap-js) are used only by the home
          // page 3D section, so they stay in that section's chunk instead of loading on /for-schools.
          if (id.includes("node_modules/three/") || id.includes("node_modules/@react-three/fiber/")) return "three";
          if (id.includes("node_modules/gsap")) return "gsap";
        },
      },
    },
  },
});
