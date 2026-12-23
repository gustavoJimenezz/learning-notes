# Notas técnicas

Blog en primera persona donde documento lo que voy aprendiendo al construir software real: qué investigué, cómo lo apliqué en un proyecto concreto, qué evidencias y fricciones aparecieron y qué concluyo. No son tutoriales ni recetas, sino un registro honesto de cada experiencia.

## Stack

- **[Astro](https://astro.build):** genera un sitio totalmente estático, sin servidor de aplicación ni base de datos.
- **TypeScript** en modo estricto.
- **MDX** con Content Collections, validadas con Zod.
- **Tailwind CSS v4**, con tema claro y oscuro.
- **Vitest** para los tests y **Prettier** para el formato.

## Desarrollo

Requisitos: Node.js 22.23.4 o superior y npm.

```bash
npm install
npm run dev
```

El sitio queda en `http://localhost:4321` y se actualiza al guardar. En desarrollo también se ven los borradores. No hace falta configurar ninguna variable de entorno.

Astro permite un solo servidor de desarrollo por proyecto. Si avisa de que ya hay uno en marcha, detenlo con `npx astro dev stop`.

## Comandos

| Comando | Qué hace |
| :--- | :--- |
| `npm run dev` | Inicia el servidor de desarrollo. |
| `npm run check` | Comprueba los tipos. |
| `npm test` | Ejecuta los tests. |
| `npm run format` | Aplica el formato. |
| `npm run format:check` | Comprueba el formato sin modificar archivos. |
| `npm run build` | Genera el sitio en `dist/`. |
| `npm run preview` | Sirve en local el sitio ya generado. |

## Build y publicación

El build necesita el dominio público, sin `https://` ni ruta:

```bash
cp .env.example .env   # y define APP_DOMAIN con tu dominio
npm run build
```

Se publica el contenido de `dist/` en la raíz del dominio, con HTTPS. El servidor debe responder con `404.html` y código 404 cuando la dirección no existe. Cambiar el dominio exige un nuevo build.

## Escribir una nota

Crea un archivo `.mdx` en `src/content/blog/`. Su nombre define la dirección: `mi-nota.mdx` se publica en `/notas/mi-nota/`.

```mdx
---
title: Título de la nota
description: Una o dos frases que la resumen.
pubDate: 2026-12-22
category: Desarrollo con IA
tags: [ejemplo]
draft: true
---

<Summary>

Resumen destacado, sin título.

</Summary>

## Contexto

<Figure caption="Qué se ve en la captura.">

![Texto alternativo](../../assets/blog/mi-nota/captura.png)

</Figure>
```

- Las categorías válidas están en `src/config/site.ts`.
- Las imágenes van en `src/assets/blog/<nombre-de-la-nota>/` y siempre llevan texto alternativo.
- `Summary`, `Figure`, `Comparison` y `Callout` se usan sin importarlos.
- Cada `##` se presenta como una sección a todo el ancho y aparece en la barra superior.
- La portada es opcional: `heroImage` (ruta a la imagen) y `heroAlt` (texto alternativo). Va detrás del título y se invierte en el tema oscuro, así que conviene una ilustración de fondo claro con la izquierda despejada.
- Si el título lleva dos puntos, lo que va después se muestra como subtítulo.
- Quita `draft: true` para publicarla.

### Piezas opcionales

Cambian la composición de una parte de la nota. También se usan sin importarlas, con una línea en blanco antes y después de su contenido.

| Pieza | Qué muestra | Qué lleva dentro |
| :--- | :--- | :--- |
| `<Split>` | Texto y captura, uno al lado del otro | Texto y un solo `<Figure>` |
| `<Columns>` | Columnas | Una lista, o dos o tres párrafos |
| `<Steps>` | Pasos numerados en una cuadrícula | Una lista numerada |
| `<CaptureStack>` | Capturas anchas, una debajo de otra | Dos o más `<Figure>` |
| `<QuoteSource>` | La fuente, aparte de la cita | Texto corto, al final de una cita (`>`) |

Hay ejemplos de cada una en el [plan de la spec 002](docs/specs/002-pagina-de-lectura-recorrido/plan.md).

El build se detiene si falta un dato obligatorio o un texto alternativo, o si dos notas comparten dirección.

## Documentación

- [`docs/constitution.md`](docs/constitution.md): principios y límites del proyecto.
- [`docs/specs/`](docs/specs/): especificación, plan y tareas de cada funcionalidad.
- [`AGENTS.md`](AGENTS.md): convenciones de código y reglas para agentes de IA.
