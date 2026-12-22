import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // Paths here are relative to frontend/. Only public files belong in src/.
  publicDir: "../src",
});
