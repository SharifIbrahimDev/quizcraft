import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  base: "/quizcraft/",
  test: {
    environment: "jsdom",
    setupFiles: "./src/setup.js",
  },
});
