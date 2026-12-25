Next session: prove-it-works

## Said and not written

- Ante cada fallo con la letra al 200 % que se le contó, el dueño pidió arreglarlo en esta rama y no en un cambio aparte.

## Waiting for the owner

- Dos hallazgos `design` del último recorrido, solo a 320 px con la letra al 200 %, aún sin ID; no se le han contado. "Experience", "Languages" y "Highlights" entran en el margen derecho, y las tarjetas de Highlights miden 5 px de más; "Development" y "QuantumDungeonTools" se parten sin guion. Recomiendo dejarlos para un cambio aparte: nada se corta y cada arreglo obliga a repetir el recorrido.
- S1 de la revisión: que las pestañas de `/` y `/cv` lean el nombre de `owner.ts`. Recomiendo sí, las dos juntas en un cambio aparte.
- El push: `feat/p4-cv-page` está solo en este Mac, y el hook pide que su mensaje diga "push". También `dev` del repositorio CV, 2 commits por delante; el de este cambio es b1fe319. El otro ya estaba y no es de P4.
- N2: la descripción o el título de bstack se cambia en GitHub. Y lo que sigue abierto en `docs/handoff/main.md`; de esa nota ya no vale "Subir `main`".

## Not verified

- El recorrido sobre 9db6df5 está entero (8 de 8, `.git/bstack/proof/20261225-044822-3ec8870f/report.json`) y `record` no lo acepta todavía: falta que `bstack:screen-reviewer` lea las pantallas y escriba `design.json` en esa carpeta.
- Los arreglos del 2026-12-25 (de 7089f64 a 9db6df5) son posteriores a la revisión: ningún revisor de código los leyó.
- La parte baja de `/cv` con la letra al 200 %: en el recorrido anterior se midió sin desbordes, pero las capturas salieron cortadas; no se comprobó si las del último la muestran.
- Todo se vio en Chrome de este Mac: ni Safari, ni Firefox, ni un teléfono, ni un lector de pantalla (tampoco cómo lee los guiones opcionales del título de `/cv`).
- La dirección del PDF se pidió por HTTP (mismo archivo): nadie la vio abierta en otra pestaña, como dice C2.
- LinkedIn y GitHub en la cabecera del PDF no tienen prueba automática; los leyó el recorrido.
- Que los PDF de las postulaciones salen idénticos con el interruptor sin usar: lo comprobó solo quien lo escribió.
- La redirección de GitHub Pages de `/cv` a `/cv/`, y "CV" marcado allí: solo se puede ver después de publicar.
- La prueba C6 de `tests/contract/deploy.test.ts` no comprueba que `npm run check` incluya `test`: si alguien lo quita, un PDF con teléfono se publicaría sin aviso.

## Before touching

- `record` pide el árbol exacto de 9db6df5, y esta nota ya lo cambia. Con `design.json` escrito y sin tocar nada más: `git checkout 9db6df5 -- docs/handoff/feat-p4-cv-page.md`, `proof.js record`, `git checkout HEAD -- docs/handoff/feat-p4-cv-page.md`. Otro cambio antes de eso obliga a repetir el recorrido.
- Falta en la receta `proof-sitio`: `CV.md` parte las frases en varias líneas, así que se compara juntando los espacios y quitando los guiones opcionales del título.
- La letra al 200 % se prueba con la preferencia real de Chrome: inyectar `html { font-size }` no mueve los cortes de ancho (`sm`, `lg`).
- Los PDF de `../CV/cv/` llevan el teléfono: no copiarlos aquí. El comando de la variante está en la receta `build-sitio`, "The published PDF".
- El PDF publicado sale del `CV.typ` de b1fe319: si el CV cambia, hay que generarlo y copiarlo otra vez (D12).
- Node 24 no es el predeterminado: `. ~/.nvm/nvm.sh && nvm use 24` antes de cualquier script.
