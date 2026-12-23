# Plan 003 — Despliegue en una subruta

Diseño técnico de `spec.md`. Revisado contra `docs/constitution.md`: **sin conflictos**. Sin dependencias nuevas.

## 1. Módulos

| Módulo | Cambio | RF |
| :--- | :--- | :--- |
| `astro.config.mjs` | `base: '/learning-notes'`. Astro añade el prefijo a los recursos que genera. | RF-1 a RF-5 |
| `src/lib/paths.ts` | Nuevo. Direcciones de la portada y de cada nota, con el prefijo. | RF-3 |
| `SiteHeader`, `PostCard`, `404.astro` | Usan `paths.ts`: Astro no añade el prefijo a los enlaces escritos a mano. | RF-3, RF-6 |
| `src/pages/notes/[id].astro` | Antes en `src/pages/notas/`. | RF-2 |
| `src/content/blog/sdd-in-practice.mdx` | Antes `sdd-sobre-tdd-con-claude.mdx`. Su carpeta de imágenes se renombra igual. | RF-2 |

## 2. Decisiones

| # | Decisión | Por qué | Alternativa descartada |
| :--- | :--- | :--- | :--- |
| D1 | Prefijo fijo en `astro.config.mjs` | Forma parte de las direcciones públicas y no cambia entre entornos. | Otra variable en `.env`. |
| D2 | `APP_DOMAIN` sigue siendo solo el dominio | El prefijo ya lo aporta `base`. | Admitir una ruta en la variable. |
| D3 | `dist/` no contiene la carpeta `learning-notes` | Es el comportamiento de Astro; el servidor asigna el prefijo. | Cambiar `outDir`. |

## 3. Despliegue
El servidor entrega el contenido de `dist/` en `/learning-notes/` y responde con `404.html` y código 404 ante direcciones inexistentes. El `README.md` incluye un ejemplo para Nginx, no probado en el servidor real.

## 4. Verificación

| RF | Cómo se verifica |
| :--- | :--- |
| RF-1, RF-2, RF-6 | Tests de build y `astro preview` |
| RF-3 | Test unitario de `paths.ts` y test de build sobre los enlaces y recursos de cada página |
| RF-4 | Test de build |
| RF-5 | Servidor de desarrollo |
