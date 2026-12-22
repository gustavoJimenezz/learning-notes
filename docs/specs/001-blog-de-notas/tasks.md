# Tareas 001 — Blog de notas

Son 5 tareas, en orden de dependencia. Los 30 minutos de límite cuentan la implementación por el agente, no tu revisión.

**Verificación común ("en verde"):** `npx astro check`, `npx vitest run`, `npx prettier --check .` y `npx astro build` terminan sin errores. Toda tarea la exige, además de su "Hecho cuando".

- [x] **T1. Base del proyecto y dominio**
  - Depende de: nada.
  - Incluye: dependencias del plan con TypeScript 6, configuración de Astro con la integración de MDX (`@astrojs/mdx`), Tailwind, Vitest y Prettier, `.gitignore`, `.env.example`, `app-domain.ts`, tokens de ambos temas, fuentes y una portada mínima. Revisar `npm audit`.
  - RF: RF-14 (URL pública).
  - Hecho cuando: con `APP_DOMAIN` definida, el build genera `dist/` y la URL pública usa ese dominio; sin ella o con un valor inválido, falla indicando la variable. Prettier no modifica `elements/` ni `docs/`.

- [x] **T2. Reglas de contenido**
  - Depende de: T1.
  - Incluye: `site.ts` con datos provisionales identificados como tales, esquema y colección de archivos `.mdx` en `src/content/blog/`, `posts.ts`, `reading-time.ts`, `format-date.ts`, `sections.ts`, `hero-image.ts`, `check-captures.ts` y notas de prueba `.mdx` en `tests/fixtures/`.
  - RF: RF-2, RF-5, RF-6, RF-20, RF-21, RF-22, RF-23, RF-24 (la lógica, sin interfaz).
  - Hecho cuando: los tests demuestran que un dato inválido, una captura sin texto alternativo y una dirección duplicada detienen el build indicando el archivo; que una captura inexistente solo avisa; y que los borradores se excluyen y el orden es estable.

- [x] **T3. Estructura común, tema, portada y 404**
  - Depende de: T2.
  - Incluye: `BaseLayout`, `SiteHeader`, `SiteFooter`, `ThemeToggle`, `AuthorIntro`, `PostCard`, `PostMeta`, `index.astro` y `404.astro`.
  - RF: RF-1, RF-2, RF-4, RF-14, RF-15, RF-16, RF-17, RF-18, RF-19.
  - Hecho cuando: los tests cubren la portada con notas y vacía, los metadatos para compartir, el tema inicial, su cambio y el almacenamiento bloqueado; y el build genera `404.html` con enlace a la portada.

- [x] **T4. Página de lectura**
  - Depende de: T3.
  - Incluye: `notas/[id].astro`, `TableOfContents`, `Summary`, `Callout`, `Figure`, `Comparison`, `CodeBlock` y `AuthorCard`. `Summary`, `Callout`, `Figure` y `Comparison` se pueden usar en cualquier `.mdx` sin importarlos.
  - RF: RF-3, RF-5, RF-6, RF-7, RF-8, RF-9, RF-10, RF-11, RF-12, RF-13, RF-14, RF-22, RF-23.
  - Hecho cuando: el build de las notas de prueba enlaza la portada con cada nota, no genera página para el borrador y muestra la nota completa y la breve sin huecos; los tests cubren la copia correcta y la fallida; y el índice fijo señala la sección actual en un navegador de escritorio.

- [ ] **T5. Primera nota y cierre**
  - Depende de: T4 y de los datos del autor (abajo).
  - Incluye: "SDD sobre TDD con Claude" en `src/content/blog/sdd-sobre-tdd-con-claude.mdx`, con el contenido de `elements/content_draft.md` según "Origen del contenido de la primera nota" del plan, sin capturas por ahora, los datos reales en `site.ts` y el test de orden de secciones sobre las notas reales.
  - RF: RF-1, RF-6, RF-8, RF-10, RF-13, RF-14, RF-16, RF-17 (verificación final con contenido real).
  - Hecho cuando: el texto publicado coincide con el del borrador salvo los cambios aprobados, no quedan datos provisionales, el build no avisa de capturas ausentes, apruebas el contenido y se completa el recorrido manual portada → nota → portada en 360 px y escritorio, en ambos temas, solo con teclado y sin JavaScript.

## Datos que debe aportar el autor antes de T5
- Nombre del blog y frase de presentación.
- Nombre, rol, presentación, perfiles y, si quiere, foto.
- Categorías iniciales, y la categoría y la descripción de la primera nota.
- Imagen general para compartir. Las capturas de la nota quedan para más adelante.
- Valor de `APP_DOMAIN` para publicar.

T1 a T4 se pueden hacer sin estos datos.

## Cobertura de requisitos
| RF | Tareas | RF | Tareas | RF | Tareas |
| :--- | :--- | :--- | :--- | :--- | :--- |
| RF-1 | T3, T5 | RF-9 | T4 | RF-17 | T3, T5 |
| RF-2 | T2, T3 | RF-10 | T4, T5 | RF-18 | T3 |
| RF-3 | T4 | RF-11 | T4 | RF-19 | T3 |
| RF-4 | T3 | RF-12 | T4 | RF-20 | T2 |
| RF-5 | T2, T4 | RF-13 | T4, T5 | RF-21 | T2 |
| RF-6 | T2, T4, T5 | RF-14 | T1, T3, T4, T5 | RF-22 | T2, T4 |
| RF-7 | T4 | RF-15 | T3 | RF-23 | T2, T4 |
| RF-8 | T4, T5 | RF-16 | T3, T5 | RF-24 | T2 |
