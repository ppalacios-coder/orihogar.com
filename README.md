# orihogar.com

Sitio web de ORI Hogar. Sitio estático hecho con [Astro](https://astro.build), publicado en GitHub Pages.

## Cambiar contenido

Casi todo lo editable está en **`src/content.ts`**: precios, planes de Casa Segura, WhatsApp, correo, zonas, servicios y preguntas frecuentes. Editá ese archivo en GitHub (ícono del lápiz) y guardá: el sitio se vuelve a publicar solo en uno o dos minutos.

Fotos: subilas a `public/img/` y poné la ruta en `src/content.ts` (por ejemplo `hero.imagen: "/img/hero.jpg"`).

## Trabajar en local

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # genera dist/
```

## Publicación

`.github/workflows/deploy.yml` construye y publica en cada push a `main`.

- Dominio: https://www.orihogar.com (Settings → Pages → Custom domain, con Enforce HTTPS).
- DNS en Bluehost: `www` CNAME → `ppalacios-coder.github.io`; registros A del dominio raíz → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`.
- No tocar los registros MX ni TXT: el correo corre en Google.

## Origen

Portado del componente `ORIHome.tsx` de la versión /v2 en Framer (diciembre 2026).
