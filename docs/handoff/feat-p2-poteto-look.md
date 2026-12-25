Next session: code-review

## Said and not written

- nothing

## Waiting for the owner

- El año del pie (D29): se le ofreció que se actualice solo en cada publicación, porque 2027 llega en una semana; no ha respondido. Recomiendo hacerlo; C6 dice "© 2026" y habría que contárselo.
- Permiso para subir la rama: se le dijo que se le pedirá cuando pasen la revisión y el recorrido. No lo ha dado.
- Lo que ya esperaba en `docs/handoff/main.md` sigue sin respuesta. N2 ya se puede cerrar: C5 está en 9b80aa2.

## Not verified

- S1 y B1 están leídos, no corregidos: propongo `fixed` para los dos. B1 tiene una prueba que hoy falla: `open-menu-focus.spec.ts`, en la carpeta de la revisión, junto a `findings.json`. Solo la vio fallar quien la escribió.
- Nadie ha visto abrirse el perfil de LinkedIn: su dirección es la correcta, pero responde 999 a las consultas automáticas. Conviene que lo pulse el dueño.
- C2 a tamaño normal de ventana, con el pie ya puesto: solo se midió en ventanas bajas.
- Todo se vio solo en Chrome de este Mac: falta Safari, Firefox, Windows, un teléfono real y un lector de pantalla real.
- C3, C4 y C7 no tienen prueba automática que falle si se rompen (`spec.json` de la revisión): solo los sostiene el recorrido.
- Por cálculo, sin probar: en una ventana de menos de 265 px de alto, el foco en el último enlace del menú abierto podría mover la página.

## Before touching

- Node 24.24.0 se instaló con nvm en este Mac en esta sesión; el alias `default` quedó fijo en 22.17.0 (antes era `node`, la última). Los scripts de bstack que corren los checks también necesitan la 24 en el PATH.
- `docs/handoff/main.md` pide no usar `npm audit fix --force` y avisa que cada push a `main` publica: sigue valiendo.
- Corregir S1 o B1 cambia el código: después hay que pasar `check.js` y `build.js close` otra vez.
- Los 72 px de D18 viven en dos archivos (D23): el arreglo de B1 toca los dos.
