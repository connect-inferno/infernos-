import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { seo } from "./scripts/seo/plugin";

export default defineConfig({
  plugins: [react(), seo()],
});
