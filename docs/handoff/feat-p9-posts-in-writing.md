Next session: open-pr, on opus

## Said and not written
- El dueño respondió "sí a las tres, en cambios aparte" a las preguntas de `docs/handoff/main.md`: S1 de P8 (rama `fix/projects-order-by-status`), N10, N11, N13, N20 y N28 (rama `fix/small-screen-notes`) y el CV (hecho en `../CV`, rama `dev`, commit "CV sin el enlace caído").
- Lo demás de "Said and not written" de `docs/handoff/main.md` sigue vigente.

## Waiting for the owner
- Permiso para subir esta rama y abrir su pull request: publica también los 3 commits de `main` local que faltan en GitHub (970ea6d, 1f0bcb8, 12fc60b).
- N30: al elegir "Articles (0)" el lector de pantalla no anuncia "No articles yet."; `/projects` hace lo mismo. Recomiendo arreglar los dos juntos, en un cambio aparte.
- N2: el título de bstack se cambia en GitHub.
- Subir `main` de este sitio y la rama `dev` de `../CV` (6 commits): los dos push son suyos.
- El enlace caído de Pronóstico Mundial sigue en `perfil/LINKEDIN.md` del CV (líneas 172 a 175) y en algunas postulaciones. Recomiendo quitarlo del primero, que es para pegar en el perfil.
- Las otras preguntas de `docs/handoff/main.md` que no son S1 de P8, las N ni el CV: siguen sin respuesta.

## Not verified
- Sin prueba automática, lo tiene que ver el recorrido: párrafos, saltos de línea y columna de unos 80 caracteres (C1), rótulo "Type" y botón en negro (C3), texto al 200 % y la fila de arriba de la ficha cuando baja de línea (C7).
- Nadie oyó el filtro ni los enlaces con un lector de pantalla: solo se leyó el árbol de accesibilidad de Chrome.
- C8 se comparó con `main` local, no con el sitio público.
- Lo de "Not verified" de `docs/handoff/main.md` sigue igual, salvo el CV.

## Before touching
- `tests/integration/counters.test.ts` cambió aquí después de comprobar que git lo une con `fix/projects-order-by-status`: volver a mirarlo con `git merge-tree` y correr las pruebas de la unión. `ProjectDetailCard.astro` y `PageLayout.astro` los tocará `fix/small-screen-notes`.
- Las dos copias están en `../Site-worktrees/`, con `npm ci` hecho; cada una tiene su nota en `docs/handoff/`.
- Lo de "Before touching" de `docs/handoff/main.md` sigue vigente; `main` local lleva 3 commits sin subir.
