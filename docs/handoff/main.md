Next session: nothing is under way

## Said and not written

- P1 está abierta y su spec aprobada (`docs/specs/p1-portada-minima.md`, commit `e03564a`): lo que sigue es construirla con `build-from-spec`, en opus, aunque `next.js` diga NONE porque falta `package.json`.
- El dueño descartó crear una organización `betto-gomez` para tener otra dirección: se queda con `bettogamer.github.io` (D4 del plan).

## Waiting for the owner

- Crear el repositorio público `bettogamer.github.io` y activar Pages (fuente: "GitHub Actions"): es lo primero que sale a internet; recomiendo hacerlo con `gh` al entregar P1, con su confirmación en ese momento.
- Si la ciudad, la zona horaria y la disponibilidad remota del CV entran en la portada: recomiendo sumarlas al contrato de P3; no lo ha respondido.

## Not verified

- Tailwind 4.3.5 dentro de Astro 7.5.3, Prettier con su plugin de Astro y el despliegue: nada de eso se instaló ni se ejecutó. Sí se midió `astro check` y `astro build` con Astro 7.5.3 y TypeScript 6.0.3, en Windows y con una página de prueba.
- El flujo de despliegue solo se leyó, por un subagente, en la guía de Astro para GitHub Pages: `actions/checkout@v7`, `withastro/action@v6`, `actions/deploy-pages@v5`, `site` puesto y sin `base`, con `package-lock.json` en el repositorio. Falta ver cómo hace que los checks frenen la publicación (C6).
- `npm install` de Astro, TypeScript 6 y `@astrojs/check` avisó de vulnerabilidades (`npm audit`); nadie miró cuáles.
- Si `build-from-spec` arranca sin un `package.json` con `check`: no se probó.
- Los colores de la sección Referencia del plan se sacaron del CSS de poteto.fyi con un script; nadie los comparó a ojo con la página.

## Before touching

- El repositorio es solo local (rama `main`, sin remoto): nada se publicó y `bettogamer.github.io` no existe en GitHub.
- La carpeta local se llama `Me`; el remoto tiene que llamarse exactamente `bettogamer.github.io` para servirse en la raíz.
- El correo anónimo de GitHub está puesto en la configuración local de git de esta copia: en otra máquina o en un clon nuevo hay que ponerlo antes del primer commit.
- Instalar `typescript` sin versión trae la 7 y `@astrojs/check` la rechaza: pedir `typescript@6`.
- `astro check` sin `@astrojs/check` instalado se queda preguntando y termina con código 0: no tomarlo por un check que pasó.
- En esta máquina hay Node v24.18.0 y npm 11.16.0; pnpm y bun no están instalados.
- Las copias de poteto.fyi eran temporales: volver a bajarlas con `curl` y reducirlas con un script, no leer el HTML crudo (89 KB la portada).
