Next session: code-review

## Said and not written
- Nada nuevo del dueño: solo pidió construir, en opus. Lo que dijo antes sigue en `docs/handoff/main.md`.

## Waiting for the owner
- N2, N10, N11, N13, N19 y N20, con lo demás que espera respuesta: está en `docs/handoff/main.md`, con la recomendación de cada uno; esta sesión no se lo preguntó.
- D15 dice que la cabecera cabe a 1024 px y 200 % con contadores de tres cifras; D28 calcula que no. Recomiendo dejarlo: hoy son de una cifra y C6 no lo pide.
- El push de la rama es suyo: todo está solo en este Mac, también los 4 commits de `main` con el plan y la spec.

## Not verified
- C2 y C5 no tuvieron constructor propio: el código salió con C3 (8a30874) y C7 (c9277ab). C5 lo cubre en parte `section-cards.spec.ts`; el toque con el dedo no lo ha probado nadie.
- C11: nadie comparó `/cv` y `/projects` con el sitio publicado, ni los datos para buscadores, las peticiones a otros sitios o las fuentes en las cuatro páginas. Solo se sabe que `cv.png` y `projects.png` no cambiaron en git.
- C1, C6, C8, C9 y C10 los recorrió solo quien los construyó, y casi todo en Chrome de este Mac.
- C4: el flujo con `fetch-depth: 0` no ha corrido en GitHub; lo dirá el pull request, y la fecha publicada solo se compara tras el push a `main`.
- C6 a 1024 px y 200 % deja unos 5 px a cada lado de la navegación: con las letras de otro sistema puede no caber.
- La fecha entera al 200 % (5c3cdf0) no la fija ninguna prueba.

## Before touching
- `. ~/.nvm/nvm.sh && nvm use 24` antes de cualquier script.
- Cada commit que toque `src/` o `public/` mueve la fecha de la portada: es lo que pide C2.
- Para comparar C11 con lo publicado, `git archive main` todavía construye: `main` no lleva la fecha. Desde 8a30874 ya no sirve; las demás trampas, en `docs/learned/feat-p7-work-home.md`.
- No queda ningún servidor ni agente en marcha, y nada se ha publicado.
