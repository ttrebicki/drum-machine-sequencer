import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
  // The path of the GitHub Pages site.
  base: "/drum-machine-sequencer/",
  plugins: [react()],
  test: {
    environment: "jsdom",
    globals: true,
    restoreMocks: true,
    setupFiles: "./src/setupTests.ts",
  },
});
