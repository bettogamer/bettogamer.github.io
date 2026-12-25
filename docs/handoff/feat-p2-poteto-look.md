Next session: prove-it-works

## Said and not written

- El dueño eligió `@bettogomezdev` como su usuario de X. No pidió ponerlo en el sitio: preguntarlo al definir P3. No dijo si ya la registró ni qué descripción de las propuestas usará.
- Lo que dejó dicho antes sigue en `docs/handoff/main.md`, incluida la regla de que solo se hace push si su mensaje dice "push".

## Waiting for the owner

- S1 de la revisión: si el nombre y "@bettogamer" pasan a `src/data/site.ts`, como el titular. Recomiendo que sí; no cambia nada a la vista.
- Las preguntas de `docs/handoff/main.md` sobre la ciudad y los botones (P3) y sobre el respaldo `.git/before-account-rewrite.bundle` siguen sin respuesta.

## Not verified

- El recorrido que viene es el tercero, tras dos FAIL (evidencia en `.git/bstack/proof/20261225-004718-c96e7a6d` y `20261225-005858-a78707b0`): si también falla, se para y se le cuenta al dueño, sin otra ronda de arreglos.
- Los arreglos 6e3cb35, 6c7fc91 y e3d4bfe no los ha leído ningún revisor: los cubren sus pruebas, el check y el recorrido. e3d4bfe tampoco lo ha recorrido nadie que no lo escribiera.
- Lo dejó sin arreglar el constructor de e3d4bfe: con letra de 32 px, el menú abierto y 500 px de alto, la tarjeta con el foco queda en parte tapada (no cabe); con letra de 24 px a 390 px el correo se parte en "icloud.c / om" (un `<wbr>` tras "@" quedaría mejor); con letra de 24 px o más, una ventana de 1440 px enseña la cabecera del teléfono.
- En una ventana de más de 1026 px de alto, a 1440 de ancho, quedaría fondo vacío bajo el pie: deducido de la altura, sin captura.
- La referencia deja 80 px más de aire sobre el pie y usa interlineado 1.65 en el cuerpo (aquí 1.5): el plan no los lista y se dejaron.
- El perfil real de LinkedIn no se vio: sin sesión muestra su pantalla de acceso. El enlace de correo solo se leyó.
- Solo se usó Chrome en Windows: ni Safari, ni Firefox, ni un teléfono, ni un lector de pantalla de verdad.
- Sin JavaScript el botón del menú no hace nada; el pie lleva los mismos enlaces.

## Before touching

- La rama está en GitHub desde el 2026-12-24, porque el dueño lo pidió; sin pull request y sin tocar `main`, así que el sitio público no cambió. Un push nuevo lo pide el dueño.
- Mientras un recorrido está abierto no se toca ningún archivo del repositorio, tampoco recetas ni docs: `record` rechaza el árbol cambiado.
- `design.json` del lector de diseño: cada respuesta necesita un `archivo:línea` o una imagen del recorrido; un `.txt` no cuenta y `record` lo rechaza (pasó dos veces).
- "Home" desde `/#contact` recarga la página en vez de solo subir: al medir, esperar a la carga.
