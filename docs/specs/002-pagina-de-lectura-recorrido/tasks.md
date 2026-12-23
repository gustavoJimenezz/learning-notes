# Tareas 002 — Página de lectura «Recorrido»

Son 5 tareas, en orden de dependencia. El autor aprobó `spec.md` y `plan.md`.

**Verificación común ("en verde"):** `npx astro check`, `npx vitest run`, `npx prettier --check .` y `npx astro build` terminan sin errores. Toda tarea la exige, además de su "Hecho cuando". `astro build` necesita `APP_DOMAIN` en `.env`.

- [x] **T1. Secciones y lógica**
  - Depende de: spec aprobada y `APP_DOMAIN` definida.
  - Incluye: primero, probar `wrap-sections.ts` con una nota `.mdx` real, según "Agrupar las secciones" del plan. Después, registrarlo en `astro.config.mjs` y crear `split-title.ts` y `reading-progress.ts` con sus tests.
  - RF: RF-1, RF-4, RF-8 (la lógica, sin interfaz).
  - Hecho cuando: el build de las notas de prueba agrupa cada `##` en su `<section>`, deja fuera el contenido previo y conserva los identificadores, también con títulos repetidos; y los tests cubren la división del título y el progreso.
  - Detenerse si: el plugin no conserva los enlaces, las capturas o los componentes. Se avisa al autor antes de pasar a la alternativa.

- [x] **T2. Apertura, barra y secciones**
  - Depende de: T1.
  - Incluye: `fullWidth` en `BaseLayout`, apertura nueva, `ReadingBar`, aspecto de `Summary`, cuadrícula, tamaños y fondo invertido en `global.css`. Eliminar `TableOfContents` y actualizar `reading-page.test.ts`.
  - RF: RF-1, RF-2, RF-3, RF-4, RF-5, RF-6, RF-7, RF-8, RF-9, RF-10, RF-22, RF-23.
  - Hecho cuando: la nota actual, sin modificar su archivo, y la nota breve se ven terminadas a 360 px y en escritorio; la barra señala la sección y el progreso correctos, también al final de la página; el contraste del fondo invertido cumple AA en ambos temas, incluido el código; y la portada y la página 404 no cambian.

- [x] **T3. Piezas estáticas**
  - Depende de: T2.
  - Incluye: `Split`, `Columns`, `CaptureStack` y `QuoteSource`, disponibles en cualquier `.mdx` sin importarlos, y su uso en las notas de prueba.
  - RF: RF-11, RF-12, RF-13, RF-14, RF-22.
  - Hecho cuando: los tests de build cubren cada pieza y una captura ausente dentro de `Split` y de `CaptureStack`; en móvil todas pasan a una columna; y una captura más alta que la pantalla se puede ver completa.

- [x] **T4. Pasos**
  - Depende de: T2. No depende de T3.
  - Incluye: `Steps`, con todos los pasos en una cuadrícula fija, y su uso en las notas de prueba. Reemplaza a la fila horizontal que se implementó primero.
  - RF: RF-15.
  - Hecho cuando: los 8 pasos de la primera nota se ven a la vez en escritorio, sin desplazamiento propio, y pasan a dos columnas en tableta y a una en móvil.

- [x] **T5. Primera nota y cierre**
  - Depende de: T3 y T4.
  - Incluye: aplicar las piezas a `src/content/blog/sdd-sobre-tdd-con-claude.mdx` según la tabla de abajo, sin cambiar palabras, y agregar las piezas nuevas a la guía de escritura del `README.md`.
  - RF: todos (verificación final con contenido real).
  - Hecho cuando: el texto de la nota generada coincide palabra por palabra con el de la versión anterior; el build no avisa de capturas ausentes; el autor aprueba el resultado; y se completa el recorrido manual en 360 px y escritorio, en ambos temas, con mouse y teclado, y sin JavaScript.

## Piezas en la primera nota
| Parte de la nota | Pieza |
| :--- | :--- |
| Definición de SDD y patrones EARS | `Split` |
| Spec-first, spec-anchored y spec-as-source | `Columns` |
| Los 8 pasos del SDLC | `Steps` |
| Diagrama del ciclo | `Figure`, sin cambios |
| Inicio de «Aplicación práctica» y árbol de documentación | `Split` |
| Vistas de ventas y de administración | `CaptureStack` |
| Cita de la nota de trabajo | `QuoteSource` |
| Segundo y tercer párrafo de Conclusiones | `Columns` |

## Cobertura de requisitos
La T5 vuelve a verificar todos los requisitos con la nota real.

| RF | Tareas | RF | Tareas | RF | Tareas |
| :--- | :--- | :--- | :--- | :--- | :--- |
| RF-1 | T1, T2 | RF-7 | T2 | RF-13 | T3 |
| RF-2 | T2 | RF-8 | T1, T2 | RF-14 | T3 |
| RF-3 | T2 | RF-9 | T2 | RF-15 | T4 |
| RF-4 | T1, T2 | RF-10 | T2 | RF-22 | T2, T3 |
| RF-5 | T2 | RF-11 | T3 | RF-23 | T2 |
| RF-6 | T2 | RF-12 | T3 | | |
