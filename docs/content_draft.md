Borrador contenido blog de aprendizaje

# Título: [Qué aprendí en una frase]
Fecha: YYYY-MM-DD | Tags: #tema1 #tema2 | Lectura: 4 min

## TL;DR
[Resumen de 2 líneas.]

## Contexto
[Por qué me metí en esto hoy.]

## Evidencias y notas
![Descripción breve de la captura](ruta-o-url.png)
*Pie de foto: qué demuestra esta captura.*

- **Idea 1:** ...
- **Idea 2:** ...

> "Cita textual breve y precisa." — Autor (Año)

## Conclusiones
- Lo que ahora tengo claro: ...
- Lo que todavía no me cierra: ...

## Bibliografía
1. Apellido, N. (Año). *Título*. Enlace/Editorial.



ESTRUCTURA

I. Introducción y conceptos clave de SDD (0:00:00-0:15:47)
Spec-Driven Development (SDD): Metodología para desarrollar software con inteligencia artificial escribiendo especificaciones antes de generar código.
Intención vs. implementación: La especificación define el qué y el por qué, mientras el código define el cómo.
Agnóstico a herramientas: Funciona con distintos agentes y editores (como Claude Code, Open Code, Cursor o GitHub Copilot) y evita depender de frameworks pasajeros.
Markdown: Formato de texto plano estructurado usado para redactar especificaciones y documentación del proyecto.
Vibe coding: Programar lanzando prompts sin estructura ni control claro, lo que dificulta mantener proyectos robustos y deterministas.
Recursos del curso: El repositorio hello-sdd reúne plantillas, prompts, ejemplos y el proyecto práctico de ejemplo.
II. Tipos de Spec-Driven Development (0:26:11-0:40:49)
Spec-first: Enfoque más cercano al desarrollo clásico donde el código sigue siendo la fuente de verdad principal y la especificación impulsa el proceso.
Spec-anchored: Mantiene una sincronización estrecha entre el código y la especificación a lo largo del desarrollo.
Spec-as-source: Separa más el desarrollo del código directo, priorizando las especificaciones como eje central.
Enfoque recomendado: Combinar principios de spec-first y spec-anchored para mantener el control técnico del código y la trazabilidad.
III. Flujo de trabajo y práctica con SDD (0:41:32-1:57:06)
Documentación base: Uso de AGENTS.md (y reglas de proyecto/constitución) para dar contexto operativo, convenciones, comandos y límites al agente.
Especificación y clarificación: Redactar spec.md (apoyándose en notación EARS para reducir ambigüedades) y resolver dudas o casos límite antes de planificar.
Planificación y tareas: Generar plan.md con la estructura técnica y dividir el trabajo en tasks.md con pasos pequeños y verificables.
Implementación, validación e iteración: Ejecutar tareas, correr pruebas, validar requisito por requisito y repetir el ciclo para nuevas funcionalidades o cambios.
Nivel avanzado: Apoyarse en skills, subagentes, MCPs y el criterio humano (human in the loop) en cada etapa.





# Título: SDD sobre TDD con Claude: diseñar y desplegar una web POS de inventario sin perder el control del codebase
**Fecha:** 2026-12-21 | **Tags:** #ia #sdd #tdd #claude #pos #deploy | **Lectura:** ~4 min | **Stack:** `Web App` · `Status: Draft`

## TL;DR
Investigué SDD y requisitos EARS para estructurar el trabajo con Claude sobre mi base TDD, sin asumir una jerarquía rígida de madurez. Lo apliqué al diseño, flujo de caja/stock y despliegue de una web app para kiosco, logrando specs verificables antes de codear.


## Contexto
Siempre prioricé la planificación antes de tirar líneas de código y **TDD** es mi red de seguridad habitual. Al sumar a **Claude** al flujo, seguía manejando esa misma dinámica intuitiva, pero tenía una noción algo vaga de **SDD (Spec-Driven Development)**. 

Para bajarlo a tierra, dediqué un bloque a leer documentación y ver material sobre cómo formalizar especificaciones —especialmente usando el patrón **EARS** (*Easy Approach to Requirements Syntax*)— y entender que no existe un "nivel óptimo" universal de SDD. Cada enfoque varía en costo de mantenimiento y fricción, por lo que **la elección correcta depende del tamaño, criticidad y ciclo de vida del codebase**, no de una escalera teórica de madurez.

El objetivo de esta **prueba de concepto** fue aplicar esa teoría en un caso real de evolución de software: la **refactorización de un sistema de gestión comercial y punto de venta (POS)** "mi-comercio" que originalmente nació como aplicación de escritorio. Dado que el backend ya implementaba **arquitectura hexagonal** y contaba con *endpoints* probados y operativos, migrar la capa de infraestructura para exponerlo como servicio web resultó una decisión natural. Con el núcleo ya validado, decidí construir el nuevo *frontend* —interfaz de inventario, control de stock, módulo de caja (ventas y márgenes) y despliegue web— bajo **SDD + EARS**, usando specs claras como contrato previo antes de pasar al ciclo *Red-Green-Refactor* de TDD.



## Evidencias y notas

### Base teórica: el *core* de SDD y la notación EARS
**SDD (*Spec-Driven Development*)** es una metodología para desarrollar software asistido por IA partiendo de especificaciones estructuradas como fuente de verdad. En este caso, las articulé apoyándome en la notación **EARS** (*Easy Approach to Requirements Syntax*): una forma pragmática de organizar y redactar requisitos mediante plantillas estandarizadas que reducen la ambigüedad tanto para el equipo humano como para el modelo.

![Plantillas de notación EARS](ruta-o-url-ears.png)
*Pie de foto: patrones de sintaxis EARS utilizados para estructurar requisitos sin ambigüedades.*

Si bien hoy existen diversos frameworks que ya abstraen e integran este flujo para facilitar su adopción, el objetivo de esta nota es entender y aplicar los fundamentos puros de SDD.

#### Enfoques según el ciclo de vida de la especificación
No existe un único modo de aplicar SDD; la elección depende del nivel de mantenimiento que justifique el *codebase*:

- **Spec-first:** la especificación busca dar claridad inicial para guiar la generación de código. Tiene baja fricción, pero corre el riesgo de quedar desactualizada (*spec drift*) a medida que el software evoluciona.
- **Spec-anchored:** las especificaciones se mantienen vivas y evolucionan a la par del sistema cada vez que cambian o se agregan funcionalidades.
- **Spec-as-source:** prioriza la especificación como artefacto central y único punto de verdad a partir del cual se deriva el código (un enfoque similar al que promueve **Kiro**).

#### El nuevo SDLC nativo de IA
El ciclo de vida de desarrollo de software (**SDLC**) nativo de IA transforma los controles tradicionales en una ejecución iterativa y normativa. En lugar de un flujo lineal en cascada, el proceso opera como un **bucle continuo**:

1. **Setup:** preparación del entorno, reglas de proyecto y contexto base (`constitution.md` · `AGENTS.md`).
2. **Specify:** definición del *qué* y el *por qué* de la funcionalidad (`spec.md`).
3. **Clarify:** detección y resolución de ambigüedades, contradicciones y casos límite (`spec.md` actualizado).
4. **Plan:** diseño técnico y decisiones de arquitectura (`plan.md`).
5. **Tasks:** descomposición del plan en tareas atómicas y verificables (`tasks.md`).
6. **Implementación:** generación y modificación de código junto a sus pruebas (`src/` · `tests/`).
7. **Validación:** verificación objetiva del cumplimiento de requisitos y regresiones (`tests/` · resultados de validación).
8. **Iteración:** incorporación de nuevas specs, ajustes y tareas; se reinicia el ciclo (`spec.md` · `plan.md` · `tasks.md`).

![Diagrama del bucle SDLC nativo de IA](ruta-o-url-sdlc.png)
*Pie de foto: flujo iterativo desde el Setup hasta la Iteración con sus artefactos asociados.*

---

### Aplicación práctica: evidencias del proyecto
<!-- A continuación integramos tus capturas, ideas y notas de cómo lo bajaste al frontend web del POS -->

### Evidencias y notas

Arranqué con el template de `nschurmann/hola-ai` (el que compartió MoureDev), pero al llevarlo a un frontend SPA de punto de venta y gestión comercial (React 18, TypeScript `strict`, Vite y Zustand) hablando con FastAPI bajo `/api`, el copy-paste no alcanzó. El backend ya tenía arquitectura hexagonal y endpoints probados, así que el trabajo real fue atar los prompts a lo que sí dolía en producción: montos en `string` con `HALF_UP`, cookies `httpOnly`, atajos `F1-F12`, fronteras por `index.ts` y el contrato de `backend/docs/architecture/API-CONTRACT.md`.

Primero cerré `docs/constitution.md` para el frontend. Me interesaba que funcionara como un límite duro y no como decoración: stack cerrado, modo *spec-anchored*, nada de inventar endpoints fuera del contrato, `shared/` sin importar `features/`, cálculo decimal sin `parseFloat` y una regla de verificación explícita (`npm run typecheck` y `npm run build` en verde, más recorrido manual). De ahí bajé a `AGENTS.md` con los comandos desde `frontend/`, convenciones de archivos y `[NECESITA ACLARACIÓN]` donde todavía faltaba definir herramientas como ESLint o Prettier. Con esa base armé el circuito de specs (`docs/specs/NNN-*/`) —entrevista EARS, revisión QA contra contrato, `plan.md`, `tasks.md` en bloques chicos, implementación con freno por tarea, tabla de validación y cambio primero en la spec—.

![Estructura completa de documentación y specs generada](ruta-o-url-estructura-docs.png)
*Pie de foto: árbol de documentación, plantillas y carpetas `docs/specs/NNN-*/` adaptadas al frontend.*

En la práctica, el bucle me sirvió más como guardia de alcance que como magia: cada vez que quise meter un extra (ajustes de caja, filtros rápidos de stock, vistas de márgenes) tuve que tocar la spec antes que el código. Para validar dividí el trabajo en dos planos: en backend seguí con `poetry run pytest`, mientras que en el frontend me apoyé en `tsc -b && vite build` y en una tabla RF contra pasos manuales para revisar foco de escáner, `Enter`/`Esc` en modales y errores `422`.

![Panel de ventas y panel de administración del POS](ruta-o-url-pos-ui.png)
*Pie de foto: vistas de caja/ventas y administración validando cálculo exacto, foco persistente y estados de error.*

Cuando el flujo ya estaba asentado, usé la misma lógica para planear el deploy. Reordené el repo para separar el proxy de desarrollo (Vite hacia `:8000`) del empaquetado final (FastAPI sirviendo `dist/`, migraciones con `alembic` y base en `docker compose`), y abrí specs para variables de entorno, CORS, cookies `httpOnly` y orden de arranque antes de tocar scripts.

> "Las especificaciones solo mantienen su valor operativo cuando el costo de ignorarlas es mayor que el de actualizarlas antes del código." — Nota de trabajo, SDD Frontend PoC (2026)

Si me quedo con dos aprendizajes de este tramo: primero, que la ganancia real de SDD está en los frenos mecánicos (`API-CONTRACT.md` y la constitución) y no en redactar más Markdown; segundo, que separar checks automáticos de una revisión manual por RF te ahorra confiar a ciegas en caja, redondeos y foco.


## Conclusiones

Dedicarse a escribir una buena especificación previa antes de codear con IA tiene un valor real, y no es casualidad que hoy sea una de las preguntas que más se repiten entre colegas: cómo estructurar un banco de memoria, cómo redactar un documento de diseño útil para un agente o cuánto detalle hace falta antes de arrancar. Sin embargo, después de bajarlo a tierra, tengo bastante claro que el término *Spec-Driven Development* todavía está verde y ya empezó a diluirse; escucho a mucha gente llamar «spec» a lo que en realidad es un *prompt* un poco más largo.

Lo que todavía no me cierra del todo son los enfoques más pesados que intentan replicar nuestros flujos tradicionales de forma demasiado literal y terminan escupiendo montañas de archivos. A veces siento que caemos en una especie de *Verschlimmbesserung* —esa palabra alemana para cuando empeorás algo intentando mejorarlo—. Si uno no tiene cuidado, SDD puede arrastrar tres problemas muy conocidos: una planificación excesiva al estilo cascada justo cuando menos entendés el problema (lo que empuja a la IA a rellenar vacíos con sobreingeniería), un desarrollo por capas horizontales que te deja sin nada usable hasta el final, y revisiones eternas de miles de líneas generadas que, si no las leés en serio, hacen que el código deje de ser tuyo.

Aun así, no voy a dejar de usarlo. En esta primera experiencia los resultados fueron buenos y el marco me sirvió para ordenar el trabajo sin perder el control del repositorio. Lo que sí quiero ajustar para las próximas iteraciones es cómo lo combino con prácticas más ágiles: menos burocracia por adelantado y más ciclos cortos guiados por pruebas. La dinámica que más me convence es tratar a la IA como el *driver* que escribe rápido en pasos chicos, mientras yo sigo en el rol de *navigator* decidiendo qué construir, qué descartar y cuándo refactorizar.

bibliografia
https://claude.com/resources/articles/the-ai-native-sdlc-playbook
https://medium.com/paramtech/ears-the-easy-approach-to-requirements-syntax-b09597aae31d
https://specscore.org/es/articles/ears-requirements/
https://arxiv.org/abs/2602.00180?utm_source=chatgpt.com
https://github.com/github/spec-kit/blob/main/docs/how-to/sdd.md?utm_source=chatgpt.com
https://www.ibm.com/think/topics/spec-driven-development?cm_sp=ibmdev-_-developer-tutorials-_-ibmcom&utm_source=chatgpt.com
https://www.jamasoftware.com/requirements-management-guide/writing-requirements/adopting-the-ears-notation-to-improve-requirements-engineering/
