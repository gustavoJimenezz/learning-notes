# Tareas 003 — Despliegue en una subruta

**Verificación común:** `npx astro check`, `npx vitest run`, `npx prettier --check .` y `npx astro build` terminan sin errores.

- [x] **T1. Prefijo y rutas**
  - Incluye: `base`, `paths.ts`, enlaces internos, `src/pages/notes/` y tests.
  - RF: RF-1 a RF-6.
  - Hecho cuando: ninguna página generada enlaza ni carga recursos internos fuera de `/learning-notes/`.
- [x] **T2. Nota actual**
  - Incluye: renombrar el `.mdx` y su carpeta de imágenes a `sdd-in-practice`.
  - RF: RF-2.
  - Hecho cuando: la nota se genera con sus imágenes y sin cambios en el texto.
- [x] **T3. Documentación**
  - Incluye: `README.md` y `AGENTS.md`.
  - Hecho cuando: explican las direcciones nuevas y la publicación en la subruta.
- [ ] **T4. Publicación (autor)**
  - Incluye: definir `APP_DOMAIN`, configurar el servidor y revisar el sitio en móvil y escritorio.
