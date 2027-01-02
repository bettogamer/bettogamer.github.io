Next session: build-from-spec, on opus

## Said and not written
- El dueño respondió "sí a las tres, en cambios aparte" a las preguntas de `docs/handoff/main.md`: S1 de P8 (rama `fix/projects-order-by-status`), N10, N11, N13, N20 y N28 (rama `fix/small-screen-notes`) y el CV (hecho: commit "CV sin el enlace caído" en `../CV`, rama `dev`, con los dos PDF recompilados).
- Lo demás de "Said and not written" de `docs/handoff/main.md` sigue vigente.

## Waiting for the owner
- N2: el título de bstack se cambia en GitHub.
- Subir `main` de este sitio y la rama `dev` de `../CV` (6 commits): los dos push son suyos.
- El enlace caído de Pronóstico Mundial sigue en `perfil/LINKEDIN.md` del CV (líneas 172 a 175) y en dos archivos de `postulaciones/`: no se tocaron. Recomiendo quitarlo del primero, que es para pegar en el perfil.
- Las otras preguntas de `docs/handoff/main.md` que no son S1, las N ni el CV: siguen sin respuesta.

## Not verified
- C1 y C2 los vio solo el agente que los hizo. Midió el texto, la consola y los enlaces antes de estrechar la columna a `max-w-lg`, y no lo repitió; `npm run dev` no se probó con posts.
- El orden que queda: C6, C5, C10, C3 con C4, C9, y los recorridos de C7 y C8; después, la prueba de navegador.
- El enlace al original aún no tiene su nombre accesible "Post of ... on LinkedIn" (C4).
- Lo de "Not verified" de `docs/handoff/main.md` sigue igual, salvo el CV.

## Before touching
- `../CV/cv/CV.typ` ya no tiene la entrada `pronostico-link`: el enlace no sale en ningún PDF. El comando de la receta sigue valiendo y da el mismo PDF del sitio, comparado con `cmp`; la sección "The published PDF" aún la nombra.
- `tests/integration/counters.test.ts` chocará con `fix/projects-order-by-status`: aquí la copia temporal pasó a `tests/integration/site-copy.ts`, y allí hay una prueba nueva (F1) que usa la función vieja. `ProjectDetailCard.astro` y `PageLayout.astro` los tocará `fix/small-screen-notes`.
- Las dos copias están en `../Site-worktrees/`, con `npm ci` hecho; cada una tiene su nota en `docs/handoff/`.
- Lo de "Before touching" de `docs/handoff/main.md` sigue vigente; `main` local lleva 3 commits sin subir.
