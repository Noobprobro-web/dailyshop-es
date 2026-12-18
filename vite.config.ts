import react from "@vitejs/plugin-react";
import tailwind from "@tailwindcss/vite";
import { defineConfig } from "vite";
export default defineConfig({
  plugins: [react(), tailwind()],
  base:
    process.env.BASE_PATH ||
    (process.env.GITHUB_REPOSITORY
      ? "/" + process.env.GITHUB_REPOSITORY.split("/")[1] + "/"
      : "/"),
});
