import react from "@vitejs/plugin-react";
import { defineConfig, transformWithOxc } from "vite";

const jsxInJs = {
  name: "jsx-in-js",
  enforce: "pre",
  transform: {
    filter: { id: { include: /\/src\/.*\.js$/, exclude: /\/node_modules\// } },
    handler(code, id) {
      return transformWithOxc(code, id, {
        lang: "jsx",
        jsx: { runtime: "automatic" },
      });
    },
  },
};

export default defineConfig({
  plugins: [jsxInJs, react()],
  envPrefix: ["VITE_", "REACT_APP_"],
  server: { port: 3000 },
  build: { outDir: "build" },
  optimizeDeps: {
    rolldownOptions: { moduleTypes: { ".js": "jsx" } },
  },
  test: {
    environment: "jsdom",
    setupFiles: "./src/setupTests.js",
    globals: true,
  },
});
