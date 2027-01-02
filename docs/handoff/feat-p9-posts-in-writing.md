Next session: build-from-spec, on opus

## Said and not written
- El dueño respondió "sí a las tres, en cambios aparte" a las preguntas de `docs/handoff/main.md`: S1 de P8 (rama `fix/projects-order-by-status`), N10, N11, N13, N20 y N28 (rama `fix/small-screen-notes`) y el CV (hecho en `../CV`, rama `dev`, commit "CV sin el enlace caído").
- Lo demás de "Said and not written" de `docs/handoff/main.md` sigue vigente.

## Waiting for the owner
- S1 de la revisión de P9: permiso para reescribir la historia local de esta rama desde 6297baf y sacar de ella los dos nombres de la línea 10 de esa nota. Preguntado dos veces. Recomiendo sí: borrarlos en un commit nuevo los dejaría en la historia pública. Están solo en 6297baf y los commits que le siguen, en ninguna otra rama ni en GitHub.
- El enlace al original se ve "View on LinkedIn" y se anuncia "Post of ... on LinkedIn" (D16): quien maneja el navegador con la voz puede no acertar con él. Se le dijo, sin respuesta. Recomiendo dejarlo, o que el nombre empiece por el texto visible, que pide enmendar C4.
- N2: el título de bstack se cambia en GitHub.
- Subir `main` de este sitio y la rama `dev` de `../CV` (6 commits): los dos push son suyos.
- El enlace caído de Pronóstico Mundial sigue en `perfil/LINKEDIN.md` del CV (líneas 172 a 175) y en algunas postulaciones. Recomiendo quitarlo del primero, que es para pegar en el perfil.
- Las otras preguntas de `docs/handoff/main.md` que no son S1 de P8, las N ni el CV: siguen sin respuesta.

## Not verified
- B1 y B2: los probó el revisor en un clon; esta sesión leyó las dos líneas y no los repitió. Propongo `fixed` para los dos, cada uno por un constructor nuevo y con una prueba que falle antes.
- Sin prueba automática, lo tiene que ver el recorrido: párrafos, saltos de línea y columna de unos 80 caracteres (C1), rótulo "Type" y botón en negro (C3), texto al 200 % y la fila de arriba de la ficha cuando baja de línea (C7).
- Nadie oyó el filtro ni los enlaces con un lector de pantalla: solo se leyó el árbol de accesibilidad de Chrome.
- C8 se comparó con `main` local, no con el sitio público.
- Lo de "Not verified" de `docs/handoff/main.md` sigue igual, salvo el CV.

## Before touching
- No subir esta rama antes de resolver S1, y no escribir esos nombres en ningún archivo ni commit.
- Reescribir la historia cambia los commits que citan la revisión y la construcción: hacerlo antes de cerrar la revisión y mirar después `review.js --status` y `build.js --status`.
- `tests/integration/counters.test.ts` cambió aquí después de comprobar que git lo une con `fix/projects-order-by-status`: volver a mirarlo con `git merge-tree` y correr las pruebas de la unión. `ProjectDetailCard.astro` y `PageLayout.astro` los tocará `fix/small-screen-notes`.
- Las dos copias están en `../Site-worktrees/`, con `npm ci` hecho; cada una tiene su nota en `docs/handoff/`.
- Lo de "Before touching" de `docs/handoff/main.md` sigue vigente; `main` local lleva 3 commits sin subir.
