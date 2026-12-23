# Spec 002 — Página de lectura «Recorrido»

## Contexto y objetivo
La página de lectura actual, con índice lateral y una columna larga, parece documentación y resulta monótona. Esta spec la convierte en un recorrido por secciones a todo el ancho, con ritmo visual y piezas que cambian la composición. Escribir una nota no debe ser más difícil: una nota sin piezas especiales también se ve bien.

La referencia visual es `conceptos-de-schema/concepto-a-recorrido.html`, aprobado por el autor. Si el prototipo y esta spec difieren, manda la spec. Las diferencias conocidas están en `plan.md`.

## Usuarios / actores
- **Lector dev:** recorre la nota, o salta a la sección que le interesa.
- **Reclutador:** se hace una idea rápida del trabajo y de las evidencias.
- **Autor:** escribe la nota en Markdown y elige qué partes destacar.

## Historias de usuario
- H1: Como lector quiero que cada sección se distinga de la anterior para no perderme en una columna larga.
- H2: Como lector quiero saber en qué sección estoy y cuánto me falta para decidir si sigo.
- H3: Como lector quiero ver las evidencias junto al texto que las explica para entenderlas sin ir y volver.
- H4: Como lector quiero ver todos los pasos de un proceso a la vez para entenderlo de un vistazo.
- H5: Como autor quiero que una nota escrita solo con Markdown se vea terminada para publicar sin componer cada parte.

## Relación con la spec 001
La 001 sigue vigente. Sus requisitos se citan aquí como «001/RF-n». Esta spec solo cambia lo siguiente:

| Requisito de la 001 | Cambio |
| :--- | :--- |
| 001/RF-8 | Se agregan piezas opcionales (RF-11 a RF-14). Las existentes se mantienen. |
| 001/RF-9 | El índice enlaza solo las secciones (`##`), no las subsecciones. |
| 001/RF-10 | El índice lateral pasa a ser una barra superior, visible también en móvil. |
| Lectura (no funcional) | Las líneas de 65 a 75 caracteres se mantienen en el texto de una columna. En textos repartidos en columnas o junto a una captura pueden ser más cortas. |

También reemplaza dos partes de `elements/web_estructure.md`, que no se modifica: el cuerpo de dos columnas con índice lateral y los tamaños de los títulos. Siguen vigentes sus tipografías, bordes finos, esquinas rectas, ausencia de sombras y paleta.

## Requisitos funcionales (criterios de aceptación en EARS)

### Apertura
- RF-1: CUANDO un visitante abre una nota, EL SISTEMA muestra el título en tamaño destacado. DONDE el título contenga dos puntos seguidos de un espacio, muestra lo que va después de los primeros como subtítulo, sin cambiar el texto.
- RF-2: EL SISTEMA muestra en la apertura, en este orden, el título, los datos de la nota (001/RF-5) y el resumen si existe. DONDE la nota tenga imagen de portada, la muestra a todo el ancho detrás del título y los datos, sin que dificulte leerlos en ningún tema.

### Barra de lectura
- RF-3: DONDE una nota tenga secciones (`##`), EL SISTEMA muestra una barra con un enlace a cada una, en el orden de la nota.
- RF-4: MIENTRAS el visitante recorre la nota, EL SISTEMA mantiene la barra visible arriba, señala la sección actual y muestra cuánto se avanzó en cada sección.
- RF-5: MIENTRAS la pantalla no tenga ancho para todos los nombres, EL SISTEMA muestra el nombre de la sección actual y mantiene un enlace para cada una de las demás.
- RF-6: CUANDO el visitante elige una sección en la barra, EL SISTEMA lo lleva a ella con el título a la vista, sin que la barra lo tape.
- RF-7: SI la nota no tiene secciones, ENTONCES EL SISTEMA no muestra la barra.

### Secciones
- RF-8: EL SISTEMA presenta cada sección como un bloque a todo el ancho, con separación clara de la anterior y el contenido centrado, sin que el autor tenga que indicarlo.
- RF-9: EL SISTEMA distingue dos secciones: en Contexto, el título va junto al texto en escritorio; Conclusiones usa el fondo invertido. En ambas, el primer párrafo es más grande.
- RF-10: DONDE una nota no use piezas opcionales, EL SISTEMA muestra su contenido en una columna centrada, sin huecos ni marcas de lo que falta.

### Piezas opcionales
- RF-11: DONDE el autor asocie un texto con una captura, EL SISTEMA los muestra uno al lado del otro en escritorio. La captura se desplaza con la página.
- RF-12: DONDE el autor agrupe elementos de una lista o párrafos en columnas, EL SISTEMA los muestra uno al lado del otro en escritorio.
- RF-13: DONDE el autor apile varias capturas, EL SISTEMA las muestra más anchas que el texto, una debajo de la otra. Cada captura conserva su pie.
- RF-14: EL SISTEMA muestra las citas en tamaño destacado y, DONDE el autor identifique la fuente, la muestra aparte y en tamaño menor.

### Pasos
- RF-15: DONDE el autor marque una lista numerada como pasos, EL SISTEMA los muestra todos a la vez en una cuadrícula fija y compacta, en orden y con el número de cada uno, sin desplazamiento propio.
- RF-16 a RF-21: retirados. Describían una fila horizontal que se movía con la rueda; el autor la reemplazó por la cuadrícula fija después de probarla en el sitio.

### Movimiento y resiliencia
- RF-22: DONDE el visitante prefiera menos movimiento, EL SISTEMA elimina las animaciones y los desplazamientos suaves, sin quitar contenido ni funciones.
- RF-23: SI el navegador no ejecuta JavaScript, ENTONCES EL SISTEMA muestra todo el contenido y la barra enlaza a las secciones.

## Requisitos no funcionales
- **Ancho:** contenido centrado de 1120 px como máximo, igual que la cabecera y el pie. Solo los fondos y las capturas apiladas lo superan.
- **Móvil:** una sola columna y sin desplazamiento horizontal de la página desde 360 px.
- **Accesibilidad:** contraste WCAG 2.2 AA en ambos temas, incluido el fondo invertido; uso completo con teclado y foco visible. La sección actual no se distingue solo por el color.
- **Estructura:** el orden de lectura del documento coincide con el orden visual, y los títulos conservan su jerarquía.
- **Mantenimiento:** sin dependencias nuevas.

## Casos límite
- Nota breve, sin secciones: apertura, texto centrado y tarjeta de autor, sin barra.
- Título sin dos puntos, o con dos puntos al final: se muestra entero, sin subtítulo vacío.
- Título con varios dos puntos: se divide solo en los primeros.
- Título muy largo o con palabras sin espacios: no rompe el diseño.
- Contenido antes de la primera sección, además del resumen: se muestra en la columna centrada.
- Muchas secciones o nombres largos: la barra sigue en una línea; si hace falta, se desplaza dentro de sí misma.
- Dos secciones con el mismo título: cada enlace lleva a la suya.
- Sección con un título no previsto: se presenta como una sección normal.
- Sección vacía o más corta que la pantalla: el progreso y la sección actual siguen siendo correctos.
- Cantidad de pasos que no completa la última fila: los que hay se alinean al inicio, sin celdas vacías.
- Captura ausente dentro de cualquier pieza: se ve su texto alternativo y su pie (001/RF-22), y el resto de la pieza sigue en su lugar.
- Captura más alta que la pantalla junto a un texto: se puede ver completa.
- Código o tabla dentro de una columna estrecha: se desplaza dentro de su bloque.
- Cambio de tamaño u orientación de la pantalla a mitad de lectura: la barra se ajusta.

## Fuera de alcance
- Cambios en la portada, la página 404, la cabecera y el pie.
- Conceptos B y C. La carpeta `conceptos-de-schema/` se conserva completa, por decisión del autor, y no forma parte del sitio publicado.
- Cambios en las palabras de la nota publicada. Solo se cambia cómo se presentan.
- Mostrar subsecciones en la barra.
- Capturas ampliables, diagramas interactivos y transiciones entre páginas.

## Criterios de finalización
- Todos los RF verificados: con test los que tengan lógica propia y con revisión manual los visuales.
- Las verificaciones obligatorias de `docs/constitution.md` pasan sin errores.
- "SDD sobre TDD con Claude" usa el diseño nuevo y conserva su texto palabra por palabra.
- La nota de prueba breve y una nota sin piezas opcionales se ven terminadas.
- La portada y la página 404 se ven igual que antes.
- Recorrido manual de la nota en móvil y escritorio, en ambos temas, con mouse, trackpad y teclado.

## Dudas abiertas
Ninguna bloquea esta versión. Las diferencias con el prototipo, en la sección 5 de `plan.md`, quedan aprobadas al aprobar esta spec.
