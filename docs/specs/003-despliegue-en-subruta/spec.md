# Spec 003 — Despliegue en una subruta

## Contexto y objetivo
El sitio se va a publicar en un servidor propio, dentro de la subruta `/learning-notes` de un dominio que puede alojar otras cosas. Las direcciones pasan a estar en inglés. La interfaz y las notas siguen en español.

## Usuarios / actores
- **Visitante:** abre la portada o el enlace de una nota.
- **Autor:** genera el sitio y lo copia en su servidor.

## Relación con las specs anteriores
La 001 y la 002 siguen vigentes y no se reescriben. Donde citen las rutas antiguas, manda esta spec:

| Parte anterior | Cambio |
| :--- | :--- |
| Plan 001, «Direcciones» | La portada pasa a `/learning-notes/` y las notas a `/learning-notes/notes/<id>/`. |
| Plan 001, publicación en la raíz del dominio | El sitio se publica en `/learning-notes/`. |
| Plan 001, D14 | Las direcciones pasan a inglés. El contenido y la interfaz siguen en español. |

## Requisitos funcionales (criterios de aceptación en EARS)
- RF-1: CUANDO un visitante abre `/learning-notes/`, EL SISTEMA muestra la portada.
- RF-2: CUANDO un visitante abre `/learning-notes/notes/<id>/`, EL SISTEMA muestra la nota correspondiente.
- RF-3: EL SISTEMA mantiene todos sus enlaces internos y recursos (estilos, scripts, fuentes e imágenes) dentro de `/learning-notes/`.
- RF-4: EL SISTEMA incluye el prefijo en la dirección canónica y en los datos para compartir.
- RF-5: EL SISTEMA usa las mismas rutas en desarrollo y en producción.
- RF-6: SI el visitante abre una dirección inexistente dentro de `/learning-notes/`, ENTONCES EL SISTEMA muestra la página 404 con un enlace a la portada del sitio.

## Requisitos no funcionales
- Sin dependencias nuevas.
- El texto de la nota publicada no cambia.

## Fuera de alcance
- Traducir la interfaz o las notas.
- Redirecciones desde las rutas antiguas: nunca se publicaron.
- Configurar el servidor, subir los archivos o automatizar el despliegue.

## Criterios de finalización
- Todos los RF verificados y las comprobaciones de `docs/constitution.md` en verde.
- La nota actual se publica en `/learning-notes/notes/sdd-in-practice/`.
