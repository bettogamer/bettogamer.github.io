Next session: build-from-spec, on opus

## Said and not written

- Falta el paso 5 de `build-from-spec`, aunque `next.js` mande al 6: un builder escribe la única prueba de navegador del camino principal (`tests/browser/`, `@playwright/test` con `channel: 'chrome'`, script `test:browser`, y sumarla a `check:full`, que hoy solo llama a `check`). Después, `check.js` completo y `build.js close`.
- No hay recetas `review-sitio`, `prove-sitio` ni `pr-sitio`: cada skill escribe la suya desde su `recipe-template.md` antes de empezar.

## Waiting for the owner

- Crear el repositorio público `bettogamer.github.io`, subir y activar Pages: es lo primero que sale a internet. Recomiendo hacerlo con `gh` en la entrega, con su confirmación en ese momento.
- Si la ciudad, la zona horaria y la disponibilidad remota del CV entran en la portada: recomiendo sumarlas a P3; no lo ha respondido.

## Not verified

- El flujo `deploy.yml` nunca corrió en GitHub: ni una publicación, ni un check fallido, ni `npm run check` en Linux. Solo una prueba comprueba sus reglas.
- `withastro/action` instala con `npm install`, no con `npm ci`: un `package-lock.json` desfasado no haría fallar el CI. Nadie decidió si importa.
- C1 a C4 solo las miró el builder que las hizo, en Chrome para Windows sin ventana: falta el recorrido. Nadie vio abrirse un programa de correo, ni cargar LinkedIn y GitHub desde los enlaces, ni la página en Safari, Firefox o un teléfono.
- El foco del teclado se miró antes de poner los colores (C3); se espera naranja y nadie lo volvió a mirar.
- A 390 px el titular cabe en una línea con 1 px de margen: con otra fuente del sistema pasaría a dos líneas.
- La prueba de C5 no se vio fallar con `build.js` (consta como cubierta por C2); el builder dice que falló al meter a mano teléfonos y correos en `dist/`.

## Before touching

- El repositorio es solo local, sin remoto; `main` tampoco está subida, y un pull request necesita `main` en GitHub primero. Ese primer push de `main` no lleva `deploy.yml`, así que no publica nada.
- Pages (Settings > Pages > Source: "GitHub Actions") tiene que estar activo antes de la primera fusión; sin eso se espera que `deploy` falle.
- En `gh` hay más de una cuenta: tiene que estar activa `bettogamer`, y hoy lo está.
- La carpeta local se llama `Me`; el remoto tiene que llamarse exactamente `bettogamer.github.io`.
- No aplicar `npm audit fix --force`: baja Astro a la 5 (D12).
