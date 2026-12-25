Next session: write-spec, on fable

## Said and not written
- El dueño descartó crear una organización `betto-gomez`: se queda con `bettogamer.github.io` (D4 del plan).
- Pidió la segunda cuenta de GitHub fuera del historial: ningún documento, commit o pull request la nombra.
- Un "sí" no vale como permiso de push: el hook `no-push` pide que su mensaje diga "push", también para borrar una rama remota.
- `origin/feat/p2-poteto-look-windows` (termina en 2595b9f) no se fusiona ni se borra sin que lo pida.

## Waiting for the owner
- La spec de P5 se le mostró otra vez el 2026-12-25 y respondió solo el veredicto de P4 (pasa, ya en el plan): falta que diga si la aprueba. P4 se miró en Chrome de Mac a todos los tamaños, no en un teléfono.
- La spec de P5: dijo que los addons de WoW los hizo "for fun" y preguntó si van en el CV. Se le respondió que sí (ya están en `CV.md`) y que la spec no cambia; si quiere otro orden es D8, y quitar proyectos es cambiar el plan. Recomiendo aprobarla como está.
- `main` tiene commits sin subir: el push es suyo, y publica el sitio.
- N10, N11 y N13, y S1 de la revisión de P4 (las pestañas leen el nombre de `owner.ts`): aceptó un cambio aparte, que nadie ha abierto. Recomiendo uno solo para los cuatro.
- N2: el título de bstack se cambia en GitHub.
- `../CV`, rama `dev`: 3 commits sin subir (a216103 el último). El push es suyo.
- El enlace caído de Pronóstico Mundial sigue en `CV.md` y en los PDF de las postulaciones, y craft dice 16 componentes (son 29; D6 de P5): se le ofreció corregirlos y no respondió. Recomiendo sí.
- Sin respuesta, recomiendo dejar como está: la cuenta de X fuera del sitio (D10 del plan); Av Pág con el menú del teléfono abierto, que salta unos 94 px en una ventana de 500 px de alto.
- El arreglo de la letra agrandada de la rama de Windows (e3d4bfe): comprobar antes si los de P4 (D26 a D30) ya lo cubren.

## Not verified
- La dirección de CurseForge de craft (D10 de P5) sale de su README: CurseForge y npm responden 403 a un agente, también desde Chrome. De npm solo se vio el registro (taintlint 0.5.0).
- Ningún revisor de código leyó los arreglos de P4 posteriores a la revisión (de 7089f64 a 9db6df5, y 9e7ae9f).
- N13 se dedujo del código: nadie la vio en pantalla.
- Todo se vio en Chrome de este Mac: ni Safari, ni Firefox, ni Windows, ni un teléfono (tampoco la descarga del PDF), ni un lector de pantalla.
- `/cv` publicado se miró por HTTP (redirección, título, "CV" marcado, PDF idéntico), no en un navegador.
- La prueba C6 de `tests/contract/deploy.test.ts` no comprueba que `npm run check` incluya `test`; y que un check fallido frene la publicación no se ha visto en GitHub.
- `withastro/action` instala con `npm install`, no con `npm ci`: un `package-lock.json` desfasado no haría fallar el CI.

## Before touching
- `docs/specs/p5-pagina-de-proyectos.md` queda sin commit a propósito: es un borrador, y `write-spec` lo guarda al aprobarse (`spec.js approve`). Solo está en este Mac.
- Cada push a `main` publica el sitio, también si solo cambia documentación; tarda alrededor de un minuto.
- Node 24 no es el predeterminado: `. ~/.nvm/nvm.sh && nvm use 24` antes de cualquier script.
- Los PDF de `../CV/cv/` llevan el teléfono: no copiarlos aquí. El comando del publicado está en la receta `build-sitio`; si el CV cambia hay que generarlo otra vez.
- Buscar el teléfono en el historial con Python: `tr` se corta con "Illegal byte sequence" y el resultado parece limpio.
- En la máquina Windows la rama local `feat/p2-poteto-look` es `feat/p2-poteto-look-windows` en GitHub: no hacer pull ni push allí con el nombre viejo.
- Pages usa GitHub Actions como origen: no volver a `legacy`. En `gh` tiene que estar activa `bettogamer`.
- El correo anónimo de GitHub está en la configuración local de git de esta copia: en un clon nuevo, ponerlo antes del primer commit.
- No aplicar `npm audit fix --force`: baja Astro a la 5. No leer el HTML crudo de poteto.fyi: se mide con Playwright.
