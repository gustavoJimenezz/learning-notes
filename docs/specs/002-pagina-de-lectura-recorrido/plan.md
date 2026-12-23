# Plan 002 — Página de lectura «Recorrido»

Diseño técnico de `spec.md`. Revisado contra `docs/constitution.md`: **sin conflictos**.
Lo marcado como *(prototipo)* se comprobó en Chrome con `conceptos-de-schema/`, no dentro de Astro. Lo marcado como *(probado)* se comprobó con notas reales dentro de este proyecto.

## 1. Módulos y responsabilidad

### Nuevos
| Módulo | Responsabilidad | RF |
| :--- | :--- | :--- |
| `src/plugins/wrap-sections.ts` | Envuelve cada `##` y su contenido en `<section data-section="…">`. | RF-8, RF-9 |
| `src/lib/note-pieces.ts` | Separa la captura del texto en `Split` y marca los títulos de los elementos en `Columns` y `Steps`. | RF-11, RF-12, RF-15 |
| `src/lib/split-title.ts` | Separa título y subtítulo en los primeros dos puntos. | RF-1 |
| `src/lib/reading-progress.ts` | Calcula cuánto se leyó de cada sección, entre 0 y 1. | RF-4 |
| `src/components/ReadingBar.astro` | Barra superior con secciones y progreso. Reemplaza a `TableOfContents`. | RF-3 a RF-7, RF-23 |
| `src/components/Split.astro` | Texto y captura, uno al lado del otro. | RF-11 |
| `src/components/Columns.astro` | Lista o párrafos en columnas. | RF-12 |
| `src/components/CaptureStack.astro` | Capturas anchas, una debajo de otra. | RF-13 |
| `src/components/QuoteSource.astro` | Fuente de una cita. | RF-14 |
| `src/components/Steps.astro` | Lista numerada en una cuadrícula fija. | RF-15 |

### Modificados
| Módulo | Cambio | RF |
| :--- | :--- | :--- |
| `astro.config.mjs` | Registra `wrap-sections` en `hastPlugins`. | RF-8 |
| `src/layouts/BaseLayout.astro` | Opción `fullWidth` para el contenido principal. Por defecto, igual que hoy. | RF-8 |
| `src/pages/notas/[id].astro` | Apertura nueva, barra, componentes y contenido sin columna lateral. | RF-1 a RF-3, RF-7, RF-10 |
| `src/components/Summary.astro` | Aspecto de entrada, sin caja. | RF-2 |
| `src/styles/global.css` | Columnas de la nota, secciones, citas, tamaños y colores del fondo invertido. | RF-8 a RF-10, RF-14, RF-22 |
| `tests/build/reading-page.test.ts` | El índice pasa a tener solo secciones: 5 enlaces en la nota completa, no 7. | RF-3 |

### Eliminado
- `src/components/TableOfContents.astro`. Se conserva `src/lib/active-heading.ts`, que `ReadingBar` reutiliza.

Sin cambios: `Figure`, `Comparison`, `Callout`, `CodeBlock`, `ScrollableTable`, `AuthorCard`, `PostMeta`, el esquema de las notas y la comprobación de capturas.

## 2. Estructura de la página

```
cabecera del sitio
barra de lectura (fija arriba)          solo si hay secciones
article
  header: título, subtítulo y datos, con la portada detrás
  .note
    resumen
    section[data-section="contexto"]      h2 + contenido
    section[data-section="…"]             h2 + contenido
    section[data-section="conclusiones"]  fondo invertido
  tarjeta de autor
pie del sitio
```

- Cada bloque de la nota usa uno de tres anchos: **texto** (38 rem, por defecto), **contenido** (1120 px con sus márgenes, igual que la cabecera) y **completo**. Se fijan con `width` y márgenes automáticos, no con una cuadrícula, para que los márgenes verticales no se sumen. Se calculan sobre el contenedor y no con `100vw`, que incluye la barra de desplazamiento del navegador y desbordaría la página.
- `data-section` se obtiene del título sin tildes ni mayúsculas, con la misma normalización que `sections.ts`. Solo sirve para dar estilo: los enlaces usan el identificador del título, que Astro mantiene único.
- Los títulos usan `clamp()`. Medidas a 1440 px: nota 86 px, para que el título entre en una línea; sección 66 px y cita 42 px. Para las subsecciones se usan 36 px en `h3` y 28 px en `h4`; el prototipo las tenía al revés, con el `h4` más grande.

### Agrupar las secciones
Los tipos de Sätteri ofrecen lo necesario: el gancho `after(root, context)` y `setField(node, 'children', …)`. Astro ejecuta los plugins propios antes de calcular los identificadores de los títulos, así que los enlaces siguen funcionando *(probado)*.

La T1 comprobó con una nota `.mdx` real que:
1. las secciones quedan envueltas y el contenido previo a la primera queda fuera;
2. `headings` y los identificadores no cambian, también con títulos repetidos;
3. los componentes, las capturas optimizadas y el código resaltado siguen funcionando dentro de `<section>`.

La alternativa, un componente `<Section>` escrito a mano, no hizo falta.

## 3. Contrato de la interfaz

### Escritura de una nota
Todo es opcional y se usa sin importar nada. Los títulos `##` quedan siempre fuera de las piezas.

```mdx
<Split>

Texto que explica la captura.

<Figure caption="Pie de la captura.">

![Texto alternativo](../../assets/blog/mi-nota/captura.png)

</Figure>
</Split>

<Columns>

- **Primera opción:** descripción.
- **Segunda opción:** descripción.

</Columns>

<Steps>

1. **Setup:** descripción.
2. **Specify:** descripción.

</Steps>

<CaptureStack>
<Figure caption="Primera pantalla.">

![Texto alternativo](../../assets/blog/mi-nota/pantalla-1.png)

</Figure>
<Figure caption="Segunda pantalla.">

![Texto alternativo](../../assets/blog/mi-nota/pantalla-2.png)

</Figure>
</CaptureStack>

> "Texto de la cita." <QuoteSource>— Autor (2026)</QuoteSource>
```

| Pieza | Contenido | Propiedades |
| :--- | :--- | :--- |
| `Split` | Texto y un solo `Figure`, en el orden en que se leen. | Ninguna |
| `Columns` | Una lista, o de dos a tres párrafos. | Ninguna |
| `Steps` | Una lista numerada. | Ninguna |
| `CaptureStack` | Dos o más `Figure`. | Ninguna |
| `QuoteSource` | Texto corto, al final de una cita. | Ninguna |

En `Columns` y `Steps`, si un elemento empieza con texto en negrita, ese texto se muestra como su título.

### Comportamiento en el navegador
| Elemento | Con JavaScript | Sin JavaScript |
| :--- | :--- | :--- |
| Barra | Señala la sección actual y el progreso. En pantallas angostas muestra solo el nombre actual. | Enlaces a todas las secciones; si no entran, la barra se desplaza. |
| `Split`, `Steps` y `CaptureStack` | Solo CSS. | Igual. |
| Aparición de títulos | CSS, solo si el navegador lo admite y no se pidió menos movimiento. | Igual. |

## 4. Decisiones técnicas

| # | Decisión | Por qué | Alternativa descartada |
| :--- | :--- | :--- | :--- |
| D1 | Agrupar secciones con un plugin propio | Funciona en toda nota sin que el autor escriba nada. | `<Section>` a mano: más trabajo y fácil de olvidar. Queda como respaldo. |
| D2 | Piezas opcionales como componentes | El autor decide qué destacar y el Markdown sigue siendo legible. | Detectar listas y capturas: resultados difíciles de prever. |
| D3 | Pasos en una cuadrícula fija: cuatro columnas en escritorio, dos en tableta y una en móvil | Se ven todos a la vez, sin JavaScript. Decisión del autor tras probar la fila en el sitio. | Fila horizontal que se mueve con la rueda: oculta la mitad de los pasos e interfiere con el scroll. |
| D5 | Barra solo con `##` | Automática y cabe en una línea. Decisión del autor. | Marcar subsecciones con nombre corto. |
| D6 | Dividir el título en los primeros dos puntos | No pide un dato nuevo ni cambia el texto. | Campo `subtitle` en el frontmatter. |
| D7 | Animaciones con CSS, según el desplazamiento | Sin JavaScript, y si falta soporte el contenido se ve igual. | Observadores en JavaScript o una librería. |
| D8 | Fondo invertido redefiniendo los tokens dentro de la sección | Los componentes se adaptan sin variantes. | Clases distintas para cada componente. |
| D9 | Dejar `conceptos-de-schema/` al alcance de Tailwind | Hoy no agrega nada al CSS del sitio *(comprobado)*. Si se edita, una palabra como `transform` en un script sí agregaría una clase. | Excluir la carpeta en `global.css`: hoy no hace falta. |
| D10 | Portada como fondo de la apertura, con un velo del color de fondo; en el tema oscuro se invierte | Una sola imagen sirve para los dos temas y el texto conserva el contraste. Pide ilustraciones de fondo claro: una foto se vería en negativo. | Dos imágenes por nota, o la portada debajo de los datos. |

**Fondo invertido:**
| Token | Tema claro | Tema oscuro |
| :--- | :--- | :--- |
| Fondo | `#111418` | `#111c2e` |
| Superficie | `#1d2228` | `#080e19` |
| Texto | `#ffffff` | `#f4f0e6` |
| Texto secundario | `#c3c8cf` | `#a9b3c2` |
| Bordes | `#3a4048` | `#24334a` |
| Énfasis | `#ffffff` | `#d6b56f` |
| Énfasis al pasar el puntero | `#c3c8cf` | `#b89652` |
| Etiqueta «Antes» | `#fda29b` | `#fda29b` |
| Etiqueta «Después» | `#75e0a7` | `#75e0a7` |

Las etiquetas usan en ambos temas los colores del oscuro: los del claro no llegan a AA sobre este fondo (2,81:1 y 3,25:1). El texto secundario y el énfasis sí cumplen (mínimo calculado: 6,12:1). El código resaltado usa ahí su tema oscuro. Mínimo medido en toda la nota de prueba: 5,41:1 en claro y 6,84:1 en oscuro.

### Dependencias
Ninguna nueva. `satteri` y `@astrojs/markdown-satteri` ya están declaradas por `check-captures.ts`.

## 5. Diferencias con el prototipo
Al aprobar la spec se aprueban también estos cambios:

| Prototipo | Sitio | Motivo |
| :--- | :--- | :--- |
| La barra aparece debajo de la apertura | Arriba de todo desde el inicio | El índice se ve al entrar, también en notas con portada. |
| Resumen al lado de los datos | Resumen debajo de los datos | El resumen se escribe dentro de la nota; moverlo exige extraerlo del contenido. |
| «Base teórica» con fondo gris | Sin fondo propio | El fondo depende de la sección, no de una parte de ella. |
| «Aplicación práctica» en la barra y en tamaño de sección | Subsección normal, fuera de la barra | Es un `###`. |
| Pasos en una fila que se desplaza | Cuadrícula fija con todos a la vista | Decisión del autor. |
| Título de Contexto y todas las capturas, fijos al bajar | Se desplazan con la página | Decisión del autor. |
| Diagrama del ciclo sobre un bloque gris a todo el ancho | Captura con el ancho del texto, o en `Split` | Evita una pieza más para un solo caso. |

## 6. Estrategia de tests

| Nivel | Qué comprueba | RF |
| :--- | :--- | :--- |
| Unitario (Vitest) | `split-title`: sin dos puntos, al final, varios. `reading-progress`: antes, dentro, después, sección corta y fin de página. `note-pieces`: títulos de los elementos y separación de la captura. | RF-1, RF-4, RF-11, RF-12, RF-15 |
| Build con notas de prueba | Secciones agrupadas, contenido previo fuera, títulos repetidos, barra solo con `##`, nota breve sin barra, cada pieza y una captura ausente dentro de ellas. | RF-2, RF-3, RF-7, RF-8, RF-10 a RF-15 |
| Contenido real | La nota conserva sus palabras respecto a la versión anterior. | Criterio de finalización |
| Navegador | Teclado, enlaces de la barra, movimiento reducido, sin JavaScript y sin desplazamiento horizontal a 360, 768, 1024, 1440 y 1920 px. | RF-4 a RF-6, RF-15, RF-22, RF-23 |
| Revisión manual | Aspecto en ambos temas, con mouse y en un móvil real. | RF-1, RF-5, RF-8, RF-9, RF-11 a RF-15 |

- Las notas de prueba nuevas van en `tests/fixtures/valid/`. `pages.test.ts` cuenta las notas de la portada: se actualiza si se agrega un archivo, o se amplía `completa.mdx`.
- Las comprobaciones en navegador se hacen a mano o con un script temporal fuera del repositorio. No se agrega una herramienta de tests de navegador.
- Antes de cerrar cada tarea: `npx astro check`, `npx vitest run`, `npx prettier --check .` y `npx astro build`, todos sin errores.

## 7. Cobertura de requisitos

| RF | Dónde se resuelve | Cómo se verifica |
| :--- | :--- | :--- |
| RF-1 | `split-title.ts`, `notas/[id].astro` | Unitario, manual |
| RF-2 | `notas/[id].astro`, `Summary` | Build |
| RF-3 | `ReadingBar` | Build |
| RF-4 | `ReadingBar`, `reading-progress.ts`, `active-heading.ts` | Unitario, navegador |
| RF-5 | `ReadingBar` | Navegador, manual |
| RF-6 | `ReadingBar`, `global.css` | Navegador |
| RF-7 | `notas/[id].astro` | Build |
| RF-8 | `wrap-sections.ts`, `BaseLayout`, `global.css` | Build, manual |
| RF-9 | `wrap-sections.ts`, `global.css` | Manual |
| RF-10 | `notas/[id].astro`, `global.css` | Build |
| RF-11 | `Split` | Build, manual |
| RF-12 | `Columns` | Build, manual |
| RF-13 | `CaptureStack` | Build, manual |
| RF-14 | `QuoteSource`, `global.css` | Build, manual |
| RF-15 | `Steps` | Build, manual |
| RF-22 | `global.css` | Navegador |
| RF-23 | `ReadingBar` | Navegador |

## 8. Pendiente
- El autor aprobó la nota (T5). Las comprobaciones en móvil se hicieron con Chrome a 360 px, no en un dispositivo real.
- `APP_DOMAIN` no está definida en la copia de trabajo actual (falta `.env`), y sin ella `astro build` se detiene. Las comprobaciones se hicieron con un dominio de ejemplo; hay que definirla antes de publicar.
