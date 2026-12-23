# AGENTS.md — learning-notes

## Proyecto
Blog de notas técnicas en primera persona: qué investigué, cómo lo apliqué en un proyecto real, qué evidencias y fricciones aparecieron y qué concluyo. Es un sitio estático (SSG) hecho con Astro, TypeScript `strict`, MDX en Content Collections validadas con Zod y Tailwind CSS v4. Un solo sitio para todos los temas, organizados por categoría.

## Comandos
Gestor de paquetes: `npm`.
- Ejecutar: `npx astro dev`
- Tests: `npx vitest run`
- Lint/formato: `npx prettier --check .` (corregir: `npx prettier --write .`)
- Tipos y build: `npx astro check && npx astro build`

## Estilo y convenciones
**Lenguaje**
- TypeScript estricto: `"extends": "astro/tsconfigs/strict"` en `tsconfig.json`.
- Código en inglés: identificadores, comentarios y mensajes del build. En español, el contenido y todo texto visible en la página. Las direcciones, en inglés.
- El sitio se publica bajo `/learning-notes` (`base` en `astro.config.mjs`). Los enlaces internos se construyen con `src/lib/paths.ts`.
- Dominio público en `APP_DOMAIN`, definida en `.env` (no se versiona) y documentada en `.env.example`. No lo escribas en el código.

**Nombres y ubicación**
- `kebab-case` para rutas, archivos `.mdx` y carpetas de assets: `src/content/blog/sdd-in-practice.mdx`.
- `PascalCase` para componentes: `PostCard.astro`, `ImageFigure.astro`.
- Imágenes de notas en `src/assets/blog/<slug>/`, con rutas relativas desde el `.mdx` para que Astro las optimice. Nunca en `public/`.

**Contenido**
- Esquemas Zod estrictos en `src/content.config.ts`.
- Frontmatter en `camelCase`: `title`, `description`, `pubDate`, `updatedDate`, `category`, `tags`, `draft`.
- Fechas con `z.coerce.date()`; borradores con `draft: z.boolean().default(false)`, excluidos de lo publicado.
- Cuerpo en Markdown estándar. Para notas destacadas y capturas con pie de foto, componentes reutilizables (`<Callout>`, `<Figure>`) en lugar de HTML crudo, sin anidarlos innecesariamente.

**Componentes Astro**
- Imports, queries a colecciones y transformación de datos solo en el bloque `---`.
- Props tipadas con `interface Props` y desestructuradas desde `Astro.props`.
- Sin directivas `client:*`, salvo interactividad real (filtros, botón de copiar código).
- Estilos con Tailwind; tokens en `global.css`. Paleta: tema claro monocromático de `elements/web_estructure.md`; tema oscuro de la variante dark de `elements/color_palette.md`.

## Reglas
- Lee docs/constitution.md y la spec activa (`docs/specs/NNN-<nombre>/`) antes de tocar código. Si algo contradice la constitución, detente y avisa.
- No agregues funcionalidades fuera de la spec aprobada; primero se cambia la spec.
- No agregues dependencias sin justificarlas en el `plan.md` de la spec.
- No agregues SSR, base de datos, login, comentarios propios, CMS ni panel de administración.
- No inventes experiencias, resultados, citas ni fuentes en las notas.
- No modifiques `elements/` sin preguntar: es material de referencia.
- Si falta un dato, márcalo como [NECESITA ACLARACIÓN]; no lo supongas.

## Al terminar cualquier tarea
- Ejecuta `npx astro check && npx astro build`: debe pasar sin errores.
- Ejecuta los tests: deben pasar. La lógica propia nueva lleva tests.
- Si hay cambios visuales, indica qué revisar a mano en móvil y escritorio.
- Resume qué cambió, qué verificaste y qué quedó pendiente.
