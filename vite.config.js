import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Proxies /api during local `vite dev` to a locally running `vercel dev`
// (port 3000), so the frontend can hit the real serverless function without
// a separate CORS setup. Run `vercel dev` in one terminal and `npm run dev`
// in another.
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/api": "http://localhost:3000",
    },
  },
});
