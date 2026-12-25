Next session: prove-it-works

## Said and not written

- nothing

## Waiting for the owner

- S1 de la revisión: que las pestañas de `/` y `/cv` lean el nombre de `owner.ts`. Recomiendo sí, las dos juntas en un cambio aparte.
- Letra al 200 % a 390 px: en la portada las tarjetas de "Contact" se salen por la derecha, y `/cv` mide 394 px. Recomiendo un arreglo aparte (`fix`); C7 deja la portada como en P3. Puede ser la causa de D25, nadie lo comprobó.
- El push: `feat/p4-cv-page` está solo en este Mac, y el hook pide que su mensaje diga "push". También `dev` del repositorio CV, 2 commits por delante; el de este cambio es b1fe319. El otro ya estaba y no es de P4.
- N2, y lo que sigue abierto en `docs/handoff/main.md`. De esa nota ya no vale "Subir `main`": está igual que `origin/main`.

## Not verified

- C1 a C7 y C9 los miró solo quien los construyó, en Chrome de este Mac. Ni Safari, ni Firefox, ni un teléfono, ni un lector de pantalla.
- La dirección del PDF se pidió por script (mismo archivo, `application/pdf`): nadie la abrió en otra pestaña, como dice C2.
- LinkedIn y GitHub en la cabecera del PDF no tienen prueba automática; se leyeron en el archivo.
- Que los PDF de las postulaciones salen idénticos con el interruptor sin usar: lo comprobó solo quien lo escribió.
- La redirección de GitHub Pages de `/cv` a `/cv/`, y "CV" marcado allí: solo se puede ver después de publicar.
- La prueba C6 de `tests/contract/deploy.test.ts` no comprueba que `npm run check` incluya `test`: si alguien lo quita, un PDF con teléfono se publicaría sin aviso.

## Before touching

- Los PDF de `../CV/cv/` llevan el teléfono: no copiarlos aquí. El comando de la variante está en la receta `build-sitio`, "The published PDF".
- El PDF publicado sale del `CV.typ` de b1fe319: si el CV cambia, hay que generarlo y copiarlo otra vez (D12).
- Node 24 no es el predeterminado: `. ~/.nvm/nvm.sh && nvm use 24` antes de cualquier script.
