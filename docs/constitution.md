# Constitución: blog de notas técnicas

1. **Todo estático.** `astro build` genera solo archivos estáticos; sin SSR, base de datos ni servicios propios en runtime.
2. **Stack cerrado.** Astro, TypeScript `strict`, MDX y Tailwind CSS v4. Cambiar una pieza exige modificar antes esta constitución.
3. **Dependencias mínimas.** Cada dependencia nueva se justifica por escrito en el `plan.md` de su spec; si Astro o la plataforma web lo resuelven, no se agrega.
4. **Contenido validado.** Toda nota vive en Content Collections con esquema Zod; un frontmatter inválido rompe el build. Un solo sitio: los temas son categorías, no proyectos aparte.
5. **Calidad visible.** HTML semántico, mobile-first, imágenes con `alt` y JavaScript en el cliente solo donde haya interacción. Estilos con Tailwind y tokens en `global.css`.
6. **Nada se cierra en rojo.** `astro check`, tests y `astro build` pasan antes de dar una tarea por terminada. Lógica propia (filtros, fechas, esquemas) con tests; lo visual, con revisión manual en móvil y escritorio.
7. **Voz honesta.** Notas en primera persona, con evidencias, conclusiones y bibliografía. La IA no inventa experiencias, resultados, citas ni fuentes.
8. **Lo que no se hace.** Sin login, comentarios propios, CMS ni panel de administración; sin funcionalidades fuera de una spec aprobada.
