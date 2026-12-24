Next session: nothing is under way

## Said and not written

- El dueño dijo "arranca P1" el 2026-12-24 y P1 no se abrió por el tamaño de la sesión: lo primero es abrirla (`phase.js open P1`) y escribir su spec.
- El contenido sale de `cv/CV.md` (273 líneas, en inglés) del repositorio privado `bettogamer/CV`, rama `dev`; se lee con `gh api repos/bettogamer/CV/contents/cv/CV.md -H "Accept: application/vnd.github.raw"` (D13 del plan).
- El dueño descartó crear una organización `betto-gomez` para tener otra dirección: se queda con `bettogamer.github.io` (D4).

## Waiting for the owner

- Crear el repositorio público `bettogamer.github.io` y activar Pages: es lo primero que sale a internet; recomiendo hacerlo con `gh` al entregar P1, con su confirmación en ese momento.
- Qué correo se publica en la portada: recomiendo el mismo del CV; lo responde en la spec de P1.

## Not verified

- Las versiones (Astro 7.5.3, Tailwind 4.3.5, TypeScript 7.1, Astro pide Node >= 22.23.4) vienen del informe de un subagente leído el 2026-12-24; nada se instaló ni se ejecutó aquí.
- El despliegue de Astro a GitHub Pages con la acción oficial `withastro/action` es de memoria: leer la guía de Astro para GitHub Pages antes de escribir el flujo.
- Si las ejecuciones de Actions de un repositorio público gastan la cuota gratuita de 2026 ("12 USD de cómputo al mes") no quedó comprobado.
- Si `astro check` funciona con TypeScript 7: está como incierto en P1 del plan.
- Los colores y medidas de la sección Referencia del plan se sacaron del CSS de poteto.fyi con un script; nadie los comparó a ojo con la página.

## Before touching

- El repositorio es solo local (rama `main`, sin remoto): nada se publicó y no existe `bettogamer.github.io` en GitHub.
- La carpeta local se llama `Me`; el remoto tiene que llamarse exactamente `bettogamer.github.io` para servirse en la raíz y no en `/Me/`.
- El repositorio va a ser público con todo su historial: ningún teléfono, ningún dato del repositorio CV fuera del currículum, tampoco en commits ni en notas.
- No hay `package.json` ni `.claude/bstack.json` todavía: P1 crea el proyecto y después hay que correr `/bstack:setup-project`.
- En esta máquina hay Node v24.18.0 y npm 11.16.0; pnpm y bun no están instalados.
- Las copias de poteto.fyi estaban en una carpeta temporal y pueden no existir: volver a bajarlas con `curl` y reducirlas con un script, no leer el HTML crudo (89 KB la portada).
