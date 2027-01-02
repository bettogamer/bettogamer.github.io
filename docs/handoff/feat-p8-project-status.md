Next session: open-pr

## Said and not written
- Al dar por buena P7 el dueño dijo "sigue con P8": no contestó a la pregunta del orden de las tarjetas (S1, abajo), y no vale como permiso de push ni de fusión.
- No dijo en qué aparato miró P7; el veredicto del plan lo anota así.

## Waiting for the owner
- S1 de la revisión: que el estado ordene solo las tarjetas de `/projects`, lo que está en curso primero. Hoy el orden va a mano en `src/data/projects.ts:50` y es correcto. Preguntado dos veces. Recomiendo sí; cambia código ya recorrido, así que toca decidir si entra en este pull request o en un cambio aparte.
- N28: franja de unos 60 px bajo el pie cuando no queda ninguna tarjeta, a 1440x900; `/writing` ya la tenía. Recomiendo arreglarla en el cambio aparte de N10, N11, N13 y N20.
- Lo demás de `docs/handoff/main.md` sigue esperando (N2, el CV, los cinco commits de `../CV`); su línea del veredicto de P7 ya está contestada.

## Not verified
- Ningún lector de pantalla real anunció la cuenta: se vio que el texto cambia, no qué dice VoiceOver. Todo en Chrome de este Mac, sin teléfono real ni Safari ni Firefox.
- Ninguna prueba automática mira la entrada de `/projects` (C7), el texto al 200 % (C8) ni que la cuenta repetida se vuelva a anunciar (C5): solo el recorrido.
- Los textos de Barebone y Briefly siguen saliendo de leer sus planes: nadie abrió las dos en marcha.

## Before touching
- `main` local lleva 2 commits de documentación sin subir (00fa857 y 9072a3c): entran en el pull request de esta rama.
- `docs/learned/feat-p8-project-status.md` espera a pasar a las recetas cuando esto se fusione; `build-sitio` todavía cita `ProjectCard.astro`, que ya no existe.
- En el plan P8 sigue como `planned`: su estado se cambia con `phase.js`, no a mano.
- Las trampas del entorno (Node 24 con nvm, el hook `no-push`, cada push a `main` publica) están en `docs/handoff/main.md`.
