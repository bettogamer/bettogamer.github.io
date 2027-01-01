Next session: open-pr

## Said and not written
- Nada que no esté escrito: pidió arreglar N24 y N25 (D30 y D32 de la spec) y dijo que N27 se queda como nota (`notes.js --all`). Lo que dijo antes sigue en `docs/handoff/main.md`.

## Waiting for the owner
- N2, N10, N11, N13 y N20: sus recomendaciones están en `docs/handoff/main.md`; esta sesión no se las preguntó. N13 empeora un poco con P7: el menú tiene una fila más.
- D15 dice que la cabecera cabe a 1024 px y 200 % con contadores de tres cifras; D28 calcula que no. Recomiendo dejarlo: hoy son de una cifra y C6 no lo pide.
- El push de la rama es suyo: todo está solo en este Mac, también los commits de `main` con el plan y la spec.

## Not verified
- Los arreglos af6f286 (la flecha) y b8202fe (el corte del correo) no pasaron por la revisión de código, que se cerró antes: los cubren el check y el recorrido. Nadie revisó el `set:html` de los enlaces de contacto del pie (D33).
- La prueba del único correo de `pages.test.ts` ve la dirección del pie solo por su `mailto:` desde b8202fe.
- A 320 px con el texto al 400 % la portada mide 523 px de ancho: lo vio el constructor de b8202fe y nadie buscó la causa. Está fuera del 200 % de la spec.
- Todo se recorrió en el Chrome de este Mac: ni un teléfono real, ni Safari o Firefox, ni un lector de pantalla, ni un programa de correo, ni una tarjeta en una red social real.
- C4: el flujo con `fetch-depth: 0` no ha corrido en GitHub; lo dirá el pull request, y la fecha publicada solo se compara tras el push a `main`.
- C6 a 1024 px y 200 % deja unos 5 px a cada lado de la navegación: con las letras de otro sistema puede no caber.
- La fecha entera al 200 % (5c3cdf0) no la fija ninguna prueba.
- `/writing` con publicaciones solo se leyó en el código (`src/pages/writing.astro:30`); ninguna captura muestra el menú del teléfono abierto al 200 %.

## Before touching
- `. ~/.nvm/nvm.sh && nvm use 24` antes de cualquier script.
- Cada commit que toque `src/` o `public/` mueve la fecha de la portada (C2) y deja la prueba sin valor: hay que recorrer de nuevo.
- Las trampas del recorrido y de la construcción están en `docs/learned/feat-p7-work-home.md`; pasan a las recetas cuando el cambio aterrice (`open-pr`).
- No queda ningún servidor ni agente en marcha, y nada se ha publicado.
