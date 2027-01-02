Next session: prove-it-works, on opus

## Said and not written
- El dueño respondió "sí a las tres, en cambios aparte": S1 de P8 (rama `fix/projects-order-by-status`), N10, N11, N13, N20 y N28 (rama `fix/small-screen-notes`) y el CV (hecho en `../CV`, rama `dev`).
- El dueño descartó crear una organización `betto-gomez`: se queda con `bettogamer.github.io`.
- Pidió la segunda cuenta de GitHub fuera del historial: ningún documento, commit o pull request la nombra.
- Un "sí" o "fusiona" no vale como permiso de push: el hook `no-push` lo bloquea. Con "sube el commit a main" pasó.
- `origin/feat/p2-poteto-look-windows` (termina en 2595b9f) no se fusiona ni se borra sin que lo pida.
- Los proyectos que no nombró en P8 son privados: no se nombran en el sitio sin que lo pida.
- Al dar por buena P8 no dijo en qué aparato la miró; el veredicto del plan lo anota así.

## Waiting for the owner
- El veredicto de P9, mirando el sitio público.
- N30: recomiendo arreglarlo junto con el mismo aviso de `/projects`, en un cambio aparte.
- Subir `main` de este sitio y la rama `dev` de `../CV` (6 commits): los dos push son suyos.
- El enlace caído de Pronóstico Mundial sigue en `perfil/LINKEDIN.md` del CV (líneas 172 a 175) y en algunas postulaciones; recomiendo quitarlo del primero. Craft dice 16 componentes y son 29: recomiendo corregirlo.
- N2: el título de bstack se cambia en GitHub.
- Sin respuesta, recomiendo dejar como está: la cuenta de X fuera del sitio; Av Pág con el menú del teléfono abierto, que salta unos 94 px en una ventana de 500 px de alto.
- El arreglo de la letra agrandada de la rama de Windows (e3d4bfe): comprobar antes si los de P4 (D26 a D30) ya lo cubren.

## Not verified
- P9: nadie oyó el filtro ni los enlaces con un lector de pantalla. Un post con Markdown (B2) se probó en la construcción, no en `npm run dev`.
- Git une `main` con las dos ramas `fix/` sin conflictos (2027-01-02, antes de tocar las recetas); nadie corrió las pruebas de la unión.
- P9: nadie leyó un post real. Las 30 a 65 líneas por ficha salen del máximo de LinkedIn (3.000 caracteres), no de textos del dueño.
- Los textos de Barebone y Briefly (C2 de P8) salen de leer sus planes: nadie abrió las dos en marcha.
- Ningún revisor leyó los arreglos de P4 posteriores a su revisión (de 7089f64 a 9db6df5, y 9e7ae9f), ni af6f286, b8202fe y el `set:html` del pie (D33) de P7.
- N13 se dedujo del código: nadie la vio en pantalla.
- Todo se vio en Chrome de este Mac: ni Safari, Firefox, Windows, un teléfono, un lector de pantalla ni un programa de correo.
- A 320 px con el texto al 400 % la portada mide 523 px de ancho; nadie buscó la causa.
- La prueba C6 de `tests/contract/deploy.test.ts` no comprueba que `npm run check` incluya `test`; que un check fallido frene la publicación no se ha visto, y `withastro/action` instala con `npm install`, no con `npm ci`.

## Before touching
- La historia de P9 se reescribió antes de subirla (S1 de su revisión): no recuperar ni subir los commits viejos.
- Las copias de las dos ramas `fix/` están en `../Site-worktrees/`, con `npm ci` hecho y su nota en `docs/handoff/`. `counters.test.ts` cambió en `main` y en `fix/projects-order-by-status`.
- Cada push a `main` publica el sitio, también si solo cambia documentación; tarda alrededor de un minuto.
- Node 24 no es el predeterminado: `. ~/.nvm/nvm.sh && nvm use 24` antes de cualquier script.
- Los PDF de `../CV/cv/` llevan el teléfono: no copiarlos aquí. Buscarlo en el historial con Python: `tr` se corta y el resultado parece limpio.
- En la máquina Windows la rama local `feat/p2-poteto-look` es `feat/p2-poteto-look-windows` en GitHub: no hacer pull ni push con el nombre viejo.
- Pages usa GitHub Actions como origen: no volver a `legacy`. En `gh` tiene que estar activa `bettogamer`.
- El correo anónimo de GitHub está en la configuración local de git de esta copia: en un clon nuevo, ponerlo antes del primer commit.
- No aplicar `npm audit fix --force`: baja Astro a la 5. No leer el HTML crudo de poteto.fyi: se mide con Playwright.
