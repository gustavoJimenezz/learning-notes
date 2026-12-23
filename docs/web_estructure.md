# Bitácora de Aprendizaje — Guía de Contenido, Diseño y Reglas para IA

## 1. Dirección estética
- **Estilo:** Minimalismo editorial estructurado.
- **Bordes:** Finos de `1px solid` (`border`) en lugar de sombras difusas.
- **Esquinas:** Rectas (`rounded-none` / `0px`). Evitar `rounded-md`, `rounded-lg` o `rounded-full` salvo indicación explícita.
- **Contraste:** Monocromático de alto contraste (fondo blanco, superficies gris claro, tinta `#111418`).

---

## 2. Tipografía y Tokens (Tailwind CSS v4)

Cargar desde Google Fonts: `Source Serif 4` (sucesora de `source-serif-pro`), `Inter` y `JetBrains Mono`.

| Uso | Fuente | Clase Tailwind |
| :--- | :--- | :--- |
| Título principal (`h1`), cuerpo de lectura y citas (`blockquote`) | `Source Serif 4` | `font-serif` |
| UI, navegación, botones, metadatos, subtítulos (`h2`), footer | `Inter` | `font-sans` |
| Etiquetas (`tags`), `TL;DR`, código inline, bloques de código, referencias | `JetBrains Mono` | `font-mono` |

```css
/* src/styles/global.css (Tailwind v4) */
@import "tailwindcss";

@theme {
  --font-serif: "Source Serif 4", "source-serif-pro", Georgia, serif;
  --font-sans: "Inter", system-ui, -apple-system, sans-serif;
  --font-mono: "JetBrains Mono", monospace;

  --color-bg: #ffffff;
  --color-surface: #f7f7f7;
  --color-ink: #111418;
  --color-muted: #5f6670;
  --color-line: #e2e4e7;
}
```

---

## 3. Estructura de layout (Página de artículo)

1. **Header (`border-b border-line`):**
   - Full width, contenedor interno `max-w-[1120px] mx-auto px-6 py-4 flex items-center justify-between gap-6`.
   - Izquierda: marca/logo (cuadrado negro sólido `w-[18px] h-[18px] bg-ink` + nombre).
   - Centro: links de navegación (`Inicio`, `Notas`, `Bibliografía`, `Acerca`).
   - Derecha: buscador (`border border-line px-3 py-2 text-sm rounded-none`) y botón CTA sólido (`bg-ink text-white px-4 py-2 text-sm`).

2. **Hero del artículo (`mt-10`):**
   - Imagen destacada a ancho del contenedor: `w-full max-h-[440px] object-cover border border-line`.
   - Título `h1`: `font-serif text-[clamp(2rem,4vw,3.25rem)] leading-[1.15] tracking-tight mt-8 mb-5`.
   - Barra de metadatos (`flex flex-wrap justify-between items-center gap-4 pb-6 border-b border-line text-sm text-muted`):
     - Izquierda: Autor, fecha, tiempo de lectura.
     - Derecha: Tags con `font-mono text-[11px] uppercase border border-line px-2 py-1`.

3. **Cuerpo de 2 columnas (`grid grid-cols-1 lg:grid-cols-[220px_minmax(0,740px)] gap-16 my-12 items-start`):**
   - **Sidebar izquierdo (`lg:sticky lg:top-8 flex flex-col gap-8`):**
     - Bloque `Compartir`: botones `w-full text-left border border-line px-3 py-2 text-sm`.
     - Bloque `Contenido` (TOC): lista con `border-l border-line`; ítem activo con `border-l-2 border-ink -ml-px text-ink font-medium`.
   - **Columna principal (`article font-serif text-lg leading-relaxed`):**
     - **Caja `TL;DR`:** `bg-surface border border-ink p-6 mb-9 font-sans text-sm`. Título en `font-mono text-xs font-semibold uppercase mb-2`.
     - **Subtítulos `h2`:** `font-sans text-2xl font-bold mt-11 mb-4 tracking-tight`.
     - **Citas (`blockquote`):** `border-l-[3px] border-ink pl-5 my-8 font-serif text-xl font-semibold leading-snug`.
     - **Comparativa de capturas (`Bad / Good` o `Antes / Después`):** `grid grid-cols-1 md:grid-cols-2 gap-5 my-8 font-sans`. Imágenes con `border border-line`. Etiquetas en `font-mono text-[11px] font-semibold uppercase` (rojo para problema, verde para solución) + pie de foto en `text-xs text-muted`.
     - **Código inline:** `font-mono text-[0.85em] bg-surface border border-line px-1.5 py-0.5`.
     - **Bloque de código:** contenedor `border border-line my-7 font-mono text-sm` con cabecera `bg-surface border-b border-line px-3.5 py-2 flex justify-between text-xs text-muted` (nombre de archivo + botón `Copy`).
     - **Bibliografía:** lista ordenada (`<ol>`) en `font-sans text-sm text-muted pl-5 space-y-2`.
     - **Tarjeta de autor:** `border border-line p-6 flex gap-5 mt-12 font-sans`. Avatar `w-16 h-16 object-cover border border-line`. Rol en `font-mono text-[11px] uppercase text-muted`.

4. **Footer (`bg-surface border-t border-line py-12 text-sm text-muted`):**
   - Grilla `grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr] gap-8`.
   - Títulos de columna: `text-ink text-xs uppercase tracking-wider font-semibold mb-3`.

---

## 4. Estructura recomendada de cada entrada de aprendizaje

| Bloque | Qué incluir | Regla práctica |
| :--- | :--- | :--- |
| **Encabezado (Meta)** | Título claro, fecha, tema/etiqueta, tiempo de lectura y estado (`Borrador` / `Revisado`). | Identificar rápido si es nota breve o cierre de tema. |
| **TL;DR o Tesis** | 2–3 líneas con el aprendizaje central. | Responder: *"Si solo leo esto, ¿qué me llevo?"*. |
| **Contexto y recorte** | Qué estabas estudiando o qué problema disparó la nota. | Evitar entradas sin anclaje. |
| **Evidencias (Capturas + Notas)** | Capturas anotadas o comparativas + notas en tus palabras. | Nunca pegar capturas mudas: agregar pie de foto. |
| **Citaciones clave** | Frases textuales cortas con `[Autor, Año]` o enlace. | Usar para contrastar, no para rellenar. |
| **Conclusiones y dudas** | Qué cambió en tu criterio y qué preguntas siguen abiertas. | Mantener el blog como memoria viva. |
| **Bibliografía** | Libros, papers, videos, docs o hilos con formato consistente. | Separar fuentes primarias de resúmenes. |

### Arquitectura del sitio
- **Inicio:** Feed cronológico corto + buscador/filtros por etiqueta.
- **Vista de lectura:** Columna angosta (`65–75` caracteres por línea) con índice `sticky`.
- **Índice de temas (MOC):** Página que agrupe entradas por eje cuando pases de 10–15 notas.

---

## 5. Plantilla Markdown para nuevas entradas

```markdown
---
title: "Qué aprendí en una frase"
date: "YYYY-MM-DD"
tags: ["tema1", "tema2"]
readingTime: "4 min"
status: "Revisado" # o "Borrador"
heroImage: "/images/portada.webp"
---

## TL;DR
Resumen de 2 o 3 líneas con la conclusión principal.

## Contexto
Por qué estudié esto hoy y qué pregunta buscaba responder.

## Evidencias y notas
![Descripción breve de la captura](/images/captura-1.png)
*Pie de foto: qué demuestra o qué observar en esta captura.*

- **Idea 1:** Desarrollo breve en tus palabras.
- **Idea 2:** Desarrollo breve en tus palabras.

> "Cita textual breve y precisa." — Autor (Año)

## Conclusiones
- **Lo que ahora tengo claro:** ...
- **Lo que todavía no me cierra:** ...

## Bibliografía
1. Apellido, N. (Año). *Título del recurso*. Editorial / Enlace.
```

---

## 6. Reglas estrictas para la IA
- Usar exclusivamente **Tailwind CSS** (no generar CSS inline ni archivos CSS extra salvo `@theme` en `global.css`).
- Respetar las **esquinas rectas (`rounded-none`)** y **bordes de `1px`**; no agregar sombras (`shadow-md`, `shadow-lg`, etc.).
- Mantener la **jerarquía tipográfica**: no usar `font-serif` en botones, menús o footer.
- Construir **mobile-first**: 1 columna en móvil, 2 columnas en `lg:`.
- Priorizar HTML semántico (`<header>`, `<main>`, `<aside>`, `<article>`, `<footer>`).
