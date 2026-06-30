import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const repositoryName = process.env.GITHUB_REPOSITORY?.split("/")[1];
const isUserSite = repositoryName?.endsWith(".github.io");

export default defineConfig({
  base: repositoryName && !isUserSite ? `/${repositoryName}/` : "/",
  plugins: [react()],
});
