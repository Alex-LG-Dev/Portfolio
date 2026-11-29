import { defineConfig } from "astro/config";

// GitHub Pages: https://alex-lg-dev.github.io/Portfolio/
// Si cambias el nombre del repositorio, cambia también "base".
export default defineConfig({
  site: "https://alex-lg-dev.github.io",
  base: "/Portfolio",
  // CSS dentro del HTML: la página pinta sin esperar a otra petición
  build: { inlineStylesheets: "always" },
});
