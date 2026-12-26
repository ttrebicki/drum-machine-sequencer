import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
  // The path of the GitHub Pages site.
  base: "/drum-machine-sequencer/",
  plugins: [react()],
  // Keeps the shortest sample a file like the others, not a data URI.
  build: { assetsInlineLimit: 0 },
  test: {
    environment: "jsdom",
    globals: true,
    restoreMocks: true,
    setupFiles: "./src/setupTests.ts",
  },
});
