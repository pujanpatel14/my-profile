import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // If deploying to GitHub Pages under a repo subpath (e.g. username.github.io/repo/),
  // set base to "/repo-name/". For Vercel/Netlify or a custom domain, keep it as "/".
  base: "/",
});
