import { defineConfig } from "astro/config";

// Hasta conectar el dominio, el sitio vive en https://ppalacios-coder.github.io/orihogar.com/
// Con el dominio conectado: SITE=https://www.orihogar.com y BASE=/ (ver README).
export default defineConfig({
  site: process.env.SITE || "https://www.orihogar.com",
  base: process.env.BASE || "/",
  trailingSlash: "ignore",
  build: { inlineStylesheets: "always" },
});
