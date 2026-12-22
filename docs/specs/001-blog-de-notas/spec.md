# Spec 001 — Blog de notas

## Contexto y objetivo
Lo que aprendo al construir software queda disperso en borradores y capturas. Este blog lo reúne en un lugar público, con una estructura constante que facilita escribir la próxima nota y leer las anteriores. Sirve como memoria de aprendizaje y como muestra honesta de cómo trabajo. Empieza con una nota, "SDD sobre TDD con Claude", y debe admitir muchas más, de temas variados.

## Usuarios / actores
- **Lector dev:** llega por un enlace compartido o un buscador y quiere entender una experiencia concreta.
- **Reclutador:** quiere saber quién es el autor, qué hace y cómo razona.
- **Autor:** escribe, revisa y publica las notas. Es el único que publica.

## Historias de usuario
- H1: Como lector quiero ver las notas de la más nueva a la más antigua para elegir cuál leer.
- H2: Como lector quiero leer una nota con índice, evidencias y fuentes para seguir y contrastar lo que cuenta.
- H3: Como lector quiero elegir tema claro u oscuro para leer con comodidad.
- H4: Como reclutador quiero saber quién es el autor y llegar a sus perfiles para evaluarlo o contactarlo.
- H5: Como autor quiero guardar borradores sin publicarlos para trabajar una nota en varias sesiones.
- H6: Como autor quiero que se me avise de los errores de una nota para no publicarla incompleta.

## Requisitos funcionales (criterios de aceptación en EARS)

### Portada
- RF-1: CUANDO un visitante abre la portada, EL SISTEMA muestra quién es el autor, qué hace, una frase que presenta el blog y enlaces a sus perfiles profesionales.
- RF-2: CUANDO un visitante abre la portada, EL SISTEMA lista todas las notas publicadas, de la más nueva a la más antigua, con título, descripción, fecha, categoría, etiquetas y tiempo de lectura.
- RF-3: CUANDO el visitante elige una nota del listado, EL SISTEMA abre su página de lectura.
- RF-4: SI no hay notas publicadas, ENTONCES EL SISTEMA muestra un mensaje que lo indica en lugar del listado.

### Página de lectura
- RF-5: CUANDO un visitante abre una nota, EL SISTEMA muestra título, autor, fecha, tiempo de lectura, categoría, etiquetas y, si existe, la imagen de portada.
- RF-6: EL SISTEMA presenta las secciones que tenga la nota en este orden: resumen, Contexto, Evidencias y notas, Conclusiones y Bibliografía. El resumen aparece destacado y sin título.
- RF-7: DONDE una nota no incluya una sección o un elemento opcional, EL SISTEMA lo omite sin dejar títulos ni huecos vacíos.
- RF-8: EL SISTEMA admite en las notas subsecciones, listas, citas, código, capturas con pie de foto y comparativas de capturas (antes/después).
- RF-9: DONDE una nota tenga secciones con título, EL SISTEMA muestra un índice con enlaces a cada una.
- RF-10: MIENTRAS el visitante recorre la nota en escritorio, EL SISTEMA mantiene visible el índice y señala la sección actual.
- RF-11: CUANDO el visitante pulsa copiar en un bloque de código, EL SISTEMA copia su contenido completo y confirma la acción.
- RF-12: SI la copia falla, ENTONCES EL SISTEMA lo indica y el código sigue siendo seleccionable.
- RF-13: EL SISTEMA muestra al final de cada nota una tarjeta con el nombre, el rol y una presentación breve del autor.
- RF-14: CUANDO se comparte el enlace de una nota en un servicio con vista previa, EL SISTEMA ofrece su título, su descripción y una imagen; si la nota no tiene imagen propia, ofrece una general del blog.

### Navegación y tema
- RF-15: EL SISTEMA muestra en todas las páginas una cabecera con enlace a la portada y control de tema, y un pie con los perfiles del autor.
- RF-16: CUANDO un visitante entra sin haber elegido tema, EL SISTEMA usa el claro o el oscuro según la preferencia de su dispositivo; si no hay preferencia, usa el claro.
- RF-17: CUANDO el visitante cambia el tema, EL SISTEMA lo aplica de inmediato y lo recuerda en ese navegador.
- RF-18: SI no es posible recordar la elección, ENTONCES EL SISTEMA la mantiene en la página actual sin mostrar errores.
- RF-19: SI el visitante abre una dirección que no existe, ENTONCES EL SISTEMA muestra una página que lo indica y enlaza a la portada.

### Publicación
- RF-20: EL SISTEMA exige en cada nota título, descripción, fecha, categoría y al menos una etiqueta.
- RF-21: SI a una nota le falta un dato obligatorio o tiene uno inválido, ENTONCES EL SISTEMA detiene la publicación completa e indica la nota y el dato que falla.
- RF-22: SI una captura no existe, ENTONCES EL SISTEMA avisa al autor indicando la nota y la captura, publica la nota y muestra en su lugar el texto alternativo y el pie de foto.
- RF-23: MIENTRAS una nota sea borrador, EL SISTEMA no la muestra en la portada ni permite abrirla en el sitio publicado.
- RF-24: SI dos notas comparten la misma dirección, ENTONCES EL SISTEMA detiene la publicación e indica cuáles son.

## Requisitos no funcionales
- **Idioma:** interfaz y contenido en español.
- **Apariencia:** minimalismo editorial, bordes finos, esquinas rectas y sin sombras, según `elements/web_estructure.md`. Tema claro monocromático de ese archivo; tema oscuro de la variante dark de `elements/color_palette.md`.
- **Lectura:** líneas de 65 a 75 caracteres en escritorio; una sola columna en móvil, sin desplazamiento horizontal de la página desde 360 px de ancho.
- **Accesibilidad:** contraste WCAG 2.2 AA en ambos temas, uso completo con teclado y texto alternativo en todas las imágenes. Ningún significado depende solo del color.
- **Resiliencia:** las notas se pueden leer sin JavaScript.
- **Publicación:** en el servidor y el dominio propios del autor. El dominio se puede cambiar sin modificar el contenido.
- **Privacidad:** sin cookies de seguimiento ni datos personales de visitantes.

## Casos límite
- Una sola nota publicada: la portada se ve completa, sin huecos.
- Dos notas con la misma fecha: el orden es siempre el mismo, alfabético por título.
- Título muy largo, muchas etiquetas o palabras sin espacios: no rompen el diseño.
- Código o tablas más anchos que la columna: se desplazan dentro de su bloque.
- Nota breve, sin secciones con título: se muestra sin índice.
- Dos secciones con el mismo título: cada enlace del índice lleva a la suya.
- Captura ausente dentro de una comparativa: la otra se sigue viendo.
- Imagen de portada ausente: la nota se publica sin ella y se avisa al autor.
- Captura sin texto alternativo: cuenta como dato incompleto y detiene la publicación.
- Nota con fecha futura: se publica de inmediato; para retenerla, el autor la deja como borrador.
- Borrador con datos incompletos: también detiene la publicación, con el mismo aviso.

## Fuera de alcance
- Buscador, filtros y páginas por categoría o etiqueta.
- Páginas Acerca y Bibliografía general, e índice de temas (MOC).
- Botones de compartir y botón destacado de la cabecera.
- Comentarios, login, CMS, panel de administración, newsletter, RSS y analítica.
- Versión en otros idiomas.

## Criterios de finalización
- Todos los RF verificados: con test los que tengan lógica propia y con revisión manual los visuales.
- Las verificaciones obligatorias de `docs/constitution.md` pasan sin errores.
- "SDD sobre TDD con Claude" se lee completa, con el contenido aprobado por el autor.
- Una nota de prueba breve, sin elementos opcionales, se ve sin huecos.
- Recorrido manual portada → nota → portada en móvil y escritorio, en ambos temas y solo con teclado.

## Dudas abiertas
- [NECESITA ACLARACIÓN] Nombre público del blog y frase de presentación.
- [NECESITA ACLARACIÓN] Rol, presentación, foto y perfiles del autor (nombre: Gustavo Jimenez Crespo).
- [NECESITA ACLARACIÓN] Categorías iniciales y cuál corresponde a la primera nota.
- [NECESITA ACLARACIÓN] Capturas de la primera nota: se publica sin ellas y se añadirán más adelante.
