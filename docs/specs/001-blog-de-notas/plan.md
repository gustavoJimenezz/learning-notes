# Plan 001 — Blog de notas

Diseño técnico de `spec.md`. Revisado contra `docs/constitution.md`: **sin conflictos**.
Lo marcado como *(probado)* se comprobó en un proyecto desechable con Astro 7.5.3, fuera de este repositorio.

## 1. Módulos y responsabilidad

### Contenido y reglas
| Módulo | Responsabilidad | RF |
| :--- | :--- | :--- |
| `src/content/blog/*.mdx` | Notas. El nombre del archivo define la dirección. | RF-3, RF-6, RF-8 |
| `src/content.config.ts` | Declara la colección `blog` y conecta el esquema. | RF-20, RF-21 |
| `src/lib/post-schema.ts` | Esquema Zod estricto de los datos de una nota. | RF-20, RF-21 |
| `src/lib/posts.ts` | Excluye borradores y ordena por fecha descendente y luego por título. | RF-2, RF-23 |
| `src/lib/reading-time.ts` | Calcula los minutos de lectura a partir del texto. | RF-2, RF-5 |
| `src/lib/format-date.ts` | Fecha en español, siempre en UTC para que no se corra un día. | RF-2, RF-5 |
| `src/lib/sections.ts` | Comprueba el orden de las secciones conocidas de una nota. | RF-6 |
| `src/lib/hero-image.ts` | Busca la imagen de portada; si falta, avisa y devuelve vacío. | RF-5, RF-14, RF-22 |
| `src/plugins/check-captures.ts` | Plugin de Markdown: detiene el build si falta el texto alternativo; si falta el archivo, avisa y deja un texto en su lugar. | RF-21, RF-22 |
| `src/config/site.ts` | Datos del blog y del autor, perfiles y lista de categorías. | RF-1, RF-13, RF-15 |
| `src/config/app-domain.ts` | Lee y valida `APP_DOMAIN`, y construye con él la URL pública. | RF-14 |
| `astro.config.mjs` | Salida estática, `site` a partir de `APP_DOMAIN`, MDX, plugin, fuentes, temas de código y error ante direcciones duplicadas. | RF-14, RF-24 |

### Páginas
| Módulo | Responsabilidad | RF |
| :--- | :--- | :--- |
| `src/pages/index.astro` | Presentación del autor y listado, o mensaje si no hay notas. | RF-1, RF-2, RF-3, RF-4 |
| `src/pages/notas/[id].astro` | Genera una página por nota publicada. | RF-3, RF-5 a RF-9, RF-13, RF-23 |
| `src/pages/404.astro` | Dirección inexistente, con enlace a la portada. | RF-19 |

### Componentes (`src/components/`, `src/layouts/`)
| Módulo | Responsabilidad | RF |
| :--- | :--- | :--- |
| `BaseLayout` | Estructura común, metadatos para compartir y tema inicial sin parpadeo. | RF-14, RF-15, RF-16 |
| `SiteHeader`, `SiteFooter` | Enlace a la portada, control de tema y perfiles. | RF-15 |
| `ThemeToggle` | Cambia el tema y recuerda la elección. | RF-17, RF-18 |
| `AuthorIntro`, `AuthorCard` | Presentación en la portada y tarjeta al final de la nota. | RF-1, RF-13 |
| `PostCard`, `PostMeta` | Entrada del listado y datos de la nota. | RF-2, RF-3, RF-5 |
| `TableOfContents` | Índice fijo en escritorio, con la sección actual señalada. | RF-9, RF-10 |
| `Summary`, `Callout` | Resumen destacado, sin título, y avisos dentro del texto. | RF-6, RF-8 |
| `Figure`, `Comparison` | Captura con pie de foto y pareja antes/después con etiqueta de texto. | RF-8, RF-22 |
| `ScrollableTable` | Las tablas anchas se desplazan dentro de su bloque. | RF-8 |
| `CodeBlock` | Envuelve los bloques de código y añade el botón de copiar. | RF-8, RF-11, RF-12 |

## 2. Modelo de datos

### Nota (frontmatter)
| Campo | Tipo | Obligatorio | Regla |
| :--- | :--- | :--- | :--- |
| `title`, `description` | texto | Sí | No vacíos. |
| `pubDate` | fecha | Sí | Un valor vacío se rechaza: convertirlo directamente daría 1970. |
| `category` | valor de una lista | Sí | Debe existir en `site.ts`. |
| `tags` | lista de textos | Sí | Al menos una, sin repetidas. |
| `updatedDate` | fecha | No | No anterior a `pubDate`. |
| `heroImage` | ruta en `src/assets/blog/<slug>/` | No | Si falta el archivo, avisa y no bloquea. |
| `heroAlt` | texto | Solo con `heroImage` | No vacío. |
| `draft` | booleano | No | Por defecto, `false`. |

Cualquier otro campo se rechaza, para detectar erratas. Las reglas también valen para los borradores.

**Datos derivados, no escritos a mano:** dirección (`id`, del nombre del archivo), tiempo de lectura e índice de títulos.

### Sitio y autor (`site.ts`)
- **Sitio:** nombre, frase de presentación, imagen general para compartir y categorías.
- **Autor:** nombre, rol, presentación, foto opcional y perfiles (etiqueta y URL).

### Configuración del entorno
| Variable | Regla |
| :--- | :--- |
| `APP_DOMAIN` | Dominio sin protocolo ni ruta, por ejemplo `notas.example.com`. La URL pública usa siempre `https`. |

- Se define en `.env`, que no se versiona; `.env.example` documenta la variable. Una variable ya definida en el entorno tiene prioridad.
- Se lee durante el build: cambiar el dominio exige volver a generar el sitio.
- Si falta o no es válida, el build se detiene con un mensaje claro. En desarrollo se usa la dirección local.

## 3. Contrato de la interfaz

### Direcciones
| Ruta | Contenido |
| :--- | :--- |
| `/` | Presentación del autor y listado. |
| `/notas/<id>/` | Página de lectura. |
| `/404.html` | Página de dirección inexistente. |

El sitio se publica en la raíz del dominio. El servidor propio solo entrega los archivos de `dist/` por HTTPS y debe responder con `404.html` y código 404 ante direcciones inexistentes.

### Escritura de una nota
- Secciones con títulos `##`, en el orden de RF-6 y solo las que hagan falta. Las subsecciones usan `###`.
- El resumen va al principio, dentro de `Summary` y sin título.
- Las capturas usan la imagen estándar de Markdown con ruta relativa, dentro de `Figure` si llevan pie. `Comparison` agrupa dos `Figure`.
- No se usan etiquetas `<img>` ni imports de imágenes: se saltarían la comprobación de capturas.

### Origen del contenido de la primera nota
- La única fuente es `elements/content_draft.md`, desde el título "SDD sobre TDD con Claude" hasta el final. La plantilla y el esquema del curso que lo preceden no se publican.
- Se conserva el texto del autor. Solo se adapta el formato: datos al frontmatter, resumen en `Summary`, capturas con su pie en `Figure` y enlaces sueltos en una sección Bibliografía.
- Se omiten los comentarios internos. Cualquier cambio de redacción se propone al autor antes de aplicarlo.
- El borrador original no se modifica.
- El texto del TL;DR se publica como resumen, sin el título "TL;DR", por decisión del autor.
- Las capturas y sus pies se omiten por ahora, por decisión del autor. Se pueden añadir después sin cambiar el resto de la nota.

### Comportamiento en el navegador
| Elemento | Con JavaScript | Sin JavaScript |
| :--- | :--- | :--- |
| Tema | Preferencia guardada; si no hay, la del dispositivo. | La del dispositivo; el botón no se muestra. |
| Copiar código | Copia y confirma, o avisa del fallo, con texto anunciado a lectores de pantalla. | El botón no se muestra; el código se puede seleccionar. |
| Índice | Señala la sección actual. | Los enlaces funcionan, sin señalar la sección. |

La preferencia se guarda en `localStorage` con la clave `theme` y los valores `light` o `dark`. Si el navegador lo impide, el cambio vale para la página actual.

### Mensajes al autor durante el build
| Situación | Resultado | RF |
| :--- | :--- | :--- |
| Dato ausente o inválido | Error con archivo y campo *(probado)* | RF-21 |
| Captura sin texto alternativo | Error con archivo y captura *(probado)* | RF-21 |
| Captura inexistente | Aviso con archivo y captura; se publica *(probado)* | RF-22 |
| Dos notas con la misma dirección | Error con ambos archivos *(probado)* | RF-24 |
| `APP_DOMAIN` ausente o inválida | Error que indica la variable | RF-14 |

## 4. Decisiones técnicas

| # | Decisión | Por qué | Alternativa descartada |
| :--- | :--- | :--- | :--- |
| D1 | Plugin propio para revisar capturas | Astro detiene el build si falta una imagen *(probado)*, y RF-22 pide publicar igual. | Comportamiento por defecto: incumple RF-22. |
| D2 | `heroImage` como texto, resuelto en `hero-image.ts` | El tipo de imagen nativo del esquema falla si falta el archivo. | Tipo `image()` de Astro. |
| D3 | `prerenderConflictBehavior: "error"` | Es la opción nativa que convierte el duplicado en error *(probado)*. | Comprobación propia: más código para lo mismo. |
| D4 | Sätteri, el procesador de Markdown de Astro 7 | Es el predeterminado y admite el plugin de D1 *(probado)*. | Plugins remark: exigen otro procesador y otra dependencia. |
| D5 | Tiempo de lectura calculado | No se desactualiza al editar la nota. | Campo `readingTime` escrito a mano. |
| D6 | Orden de secciones verificado en los tests | Las notas reales se revisan antes de publicar sin alterar el texto del autor. | Reordenar durante el build: cambios difíciles de prever. |
| D7 | Temas con variables CSS y un script mínimo en la cabecera | Evita el parpadeo y funciona sin JavaScript según el dispositivo. | Dos hojas de estilo o un framework de UI. |
| D8 | Scripts nativos para tema, copiar e índice | Son tres interacciones pequeñas; no hacen falta directivas `client:*`. | React, Vue o similar. |
| D9 | Fuentes con la API de Astro, servidas desde el propio sitio | El navegador del visitante no contacta con Google. | Enlace a Google Fonts. |
| D10 | Resaltado de código con Shiki, incluido en Astro, con tema claro y oscuro | Se genera en el build y no añade dependencias. | Resaltado en el navegador. |
| D11 | Categorías en una lista cerrada | Una errata no crea una categoría nueva. | Texto libre. |
| D12 | Una nota con fecha futura se publica de inmediato | Un sitio estático necesitaría builds programados; `draft` ya sirve para retenerla. | Ocultarla hasta su fecha. |
| D13 | `APP_DOMAIN` en `.env`, leída con la función nativa de Node | El dominio cambia sin tocar código ni añadir dependencias. | Dominio fijo en el código o paquete `dotenv`. |
| D14 | Código en inglés, incluidos comentarios y mensajes del build; contenido, textos de la interfaz y direcciones en español | Decisión del autor. | Comentarios en español. |

**Contraste:** los colores de texto de ambas paletas cumplen AA (mínimo calculado: 5,41:1). Los bordes de las paletas no llegan a 3:1 (1,27:1 en claro y 1,52:1 en oscuro). Sirven para separar, pero los controles deben distinguirse por su texto o por un borde con el color de texto secundario.

### Dependencias
| Paquete | Motivo |
| :--- | :--- |
| `astro`, `@astrojs/mdx`, `tailwindcss`, `typescript` | Stack fijado por la constitución. |
| `@tailwindcss/vite` | Conecta Tailwind v4 con Astro. |
| `@astrojs/check` | Necesario para `astro check`. Admite TypeScript 5 y 6, no 7: se fija **TypeScript 6**. |
| `@astrojs/markdown-satteri`, `satteri` | Registrar y escribir el plugin de D1. Astro ya los trae; se declaran por importarlos directamente. |
| `@types/node` | Tipos de Node que `astro check` exige para leer `.env` y los archivos de capturas. Solo desarrollo. |
| `vitest` | Tests. Reutiliza la configuración de Astro. Descartado `node:test`: no procesa archivos `.astro`. |
| `prettier`, `prettier-plugin-astro` | Formato único. Descartado ESLint por ahora: `astro check` y el modo estricto cubren lo esencial. |

Al probar la instalación, `npm audit` informó de 6 vulnerabilidades (4 moderadas y 2 altas) en dependencias indirectas. Hay que revisarlas al instalar, sin usar `--force` a ciegas.

## 5. Estrategia de tests

| Nivel | Qué comprueba | RF |
| :--- | :--- | :--- |
| Unitario (Vitest) | Esquema, orden y borradores, tiempo de lectura, fechas, orden de secciones, imagen de portada y `APP_DOMAIN`. | RF-2, RF-5, RF-6, RF-14, RF-20, RF-21, RF-22, RF-23 |
| Componentes (Vitest y Container API de Astro) | Listado vacío, elementos opcionales ausentes, índice, tarjeta de autor, metadatos, cabecera y pie. | RF-1, RF-4, RF-5, RF-7, RF-9, RF-13, RF-14, RF-15 |
| Lógica de navegador (Vitest con dobles) | Tema inicial, cambio, almacenamiento bloqueado y copia correcta o fallida. | RF-11, RF-12, RF-16, RF-17, RF-18 |
| Build con notas de prueba | Sitio válido, nota breve, borrador ausente, captura inexistente, dato inválido y dirección duplicada. | RF-3, RF-7, RF-8, RF-19, RF-21, RF-22, RF-23, RF-24 |
| Contenido real | Las notas de `src/content/blog/` respetan el orden de secciones. | RF-6 |
| Revisión manual | Móvil (360 px) y escritorio, ambos temas, teclado, sin JavaScript, índice fijo y vista previa al compartir. | RF-1, RF-6, RF-8, RF-10, RF-14, RF-16, RF-17 |

- Las notas de prueba viven en `tests/fixtures/`, fuera del contenido real, y usan el mismo esquema y plugin.
- La Container API es experimental *(probada con Vitest)*. Si cambia, esos casos pasan al nivel de build.
- Antes de cerrar cada tarea: `npx astro check`, `npx vitest run` y `npx astro build`, todos sin errores.

## 6. Cobertura de requisitos

| RF | Dónde se resuelve | Cómo se verifica |
| :--- | :--- | :--- |
| RF-1 | `index.astro`, `AuthorIntro`, `site.ts` | Componentes, manual |
| RF-2 | `posts.ts`, `PostCard`, `reading-time.ts`, `format-date.ts` | Unitario |
| RF-3 | `PostCard`, `notas/[id].astro` | Build |
| RF-4 | `index.astro` | Componentes |
| RF-5 | `notas/[id].astro`, `PostMeta`, `hero-image.ts` | Unitario, componentes |
| RF-6 | `sections.ts`, `Summary` | Unitario, contenido real, manual |
| RF-7 | `notas/[id].astro` | Componentes, build |
| RF-8 | `Figure`, `Comparison`, `Callout`, `CodeBlock` | Build, manual |
| RF-9 | `TableOfContents` | Componentes |
| RF-10 | `TableOfContents` | Manual |
| RF-11 | `CodeBlock` | Lógica de navegador |
| RF-12 | `CodeBlock` | Lógica de navegador |
| RF-13 | `AuthorCard`, `site.ts` | Componentes |
| RF-14 | `BaseLayout`, `hero-image.ts`, `app-domain.ts`, `astro.config.mjs` | Unitario, componentes, manual |
| RF-15 | `SiteHeader`, `SiteFooter` | Componentes |
| RF-16 | `BaseLayout` | Lógica de navegador, manual |
| RF-17 | `ThemeToggle` | Lógica de navegador, manual |
| RF-18 | `ThemeToggle` | Lógica de navegador |
| RF-19 | `404.astro` | Build |
| RF-20 | `post-schema.ts` | Unitario |
| RF-21 | `post-schema.ts`, `check-captures.ts` | Unitario, build |
| RF-22 | `check-captures.ts`, `hero-image.ts`, `Figure` | Unitario, build |
| RF-23 | `posts.ts`, `notas/[id].astro` | Unitario, build |
| RF-24 | `astro.config.mjs` | Build |

## 7. Pendiente de confirmar
- [NECESITA ACLARACIÓN] Nombre del blog, datos del autor, categorías y capturas definitivas. Hacen falta para publicar, no para empezar.
