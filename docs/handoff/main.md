Next session: build-from-spec, on opus

## Said and not written
- El dueño descartó crear una organización `betto-gomez`: se queda con `bettogamer.github.io`.
- Pidió la segunda cuenta de GitHub fuera del historial: ningún documento, commit o pull request la nombra.
- Un "sí" o "fusiona" no vale como permiso de push: el hook `no-push` lo bloquea. Con "sube el commit a main" pasó.
- `origin/feat/p2-poteto-look-windows` (termina en 2595b9f) no se fusiona ni se borra sin que lo pida.
- P8: eligió los proyectos de una lista de todos sus repositorios y prefirió cerrar esa lista antes de hablar de filtros y portada. Los que no nombró son privados: no se nombran en el sitio sin que lo pida.

## Waiting for the owner
- Veredicto de P7: pedido tres veces, sin respuesta.
- N10, N11, N13, N20 y S1 de la revisión de P4: aceptó un cambio aparte, que nadie ha abierto. N13 empeora un poco con P7.
- N2: el título de bstack se cambia en GitHub.
- `../CV`, rama `dev`: 5 commits sin subir (275499b el último). El push es suyo.
- El enlace caído de Pronóstico Mundial sigue en `CV.md` y en los PDF de las postulaciones, y craft dice 16 componentes (son 29): se le ofreció corregirlos y no respondió. Recomiendo sí.
- Sin respuesta, recomiendo dejar como está: la cuenta de X fuera del sitio; Av Pág con el menú del teléfono abierto, que salta unos 94 px en una ventana de 500 px de alto; la cabecera a 1024 px y 200 % con contadores de tres cifras (D15 y D28 de P7).
- El arreglo de la letra agrandada de la rama de Windows (e3d4bfe): comprobar antes si los de P4 (D26 a D30) ya lo cubren.

## Not verified
- Los textos de Barebone y Briefly (C2 de P8) salen de leer sus planes: no se abrió ninguna de las dos en marcha.
- Que las dos filas de filtros y las cuatro tarjetas de la portada quepan (C8 de P8): se decidió sobre esquemas, nada se midió.
- Ningún revisor leyó los arreglos de P4 posteriores a su revisión (de 7089f64 a 9db6df5, y 9e7ae9f), ni af6f286, b8202fe y el `set:html` del pie (D33) de P7.
- N13 se dedujo del código: nadie la vio en pantalla.
- Todo se vio en Chrome de este Mac: ni Safari, Firefox, Windows, un teléfono, un lector de pantalla ni un programa de correo.
- Las páginas de npm que abren las tarjetas rechazan a un agente; si Atrás conserva el filtro en un Chrome normal (N17) tampoco se sabe.
- A 320 px con el texto al 400 % la portada mide 523 px de ancho; nadie buscó la causa.
- La prueba C6 de `tests/contract/deploy.test.ts` no comprueba que `npm run check` incluya `test`; que un check fallido frene la publicación no se ha visto, y `withastro/action` instala con `npm install`, no con `npm ci`.

## Before touching
- Cada push a `main` publica el sitio, también si solo cambia documentación; tarda alrededor de un minuto.
- Node 24 no es el predeterminado: `. ~/.nvm/nvm.sh && nvm use 24` antes de cualquier script.
- Los PDF de `../CV/cv/` llevan el teléfono: no copiarlos aquí. Buscarlo en el historial con Python: `tr` se corta y el resultado parece limpio.
- En la máquina Windows la rama local `feat/p2-poteto-look` es `feat/p2-poteto-look-windows` en GitHub: no hacer pull ni push con el nombre viejo.
- Pages usa GitHub Actions como origen: no volver a `legacy`. En `gh` tiene que estar activa `bettogamer`.
- El correo anónimo de GitHub está en la configuración local de git de esta copia: en un clon nuevo, ponerlo antes del primer commit.
- No aplicar `npm audit fix --force`: baja Astro a la 5. No leer el HTML crudo de poteto.fyi: se mide con Playwright.
