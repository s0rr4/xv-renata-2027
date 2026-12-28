import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

const repository = process.env.GITHUB_REPOSITORY?.split("/")[1];
const base =
  process.env.GITHUB_ACTIONS === "true" && repository && !repository.endsWith(".github.io")
    ? `/${repository}`
    : "/";

export default defineConfig({
  base,
  vite: {
    plugins: [tailwindcss()],
  },
});
