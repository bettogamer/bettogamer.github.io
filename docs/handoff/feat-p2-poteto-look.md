Next session: open-pr

## Said and not written

- nothing

## Waiting for the owner

- Permiso para subir la rama y abrir el pull request: se le dijo que se le pediría después del recorrido. No lo ha dado; hace falta que su mensaje diga "push" (`docs/handoff/main.md`).
- Con el menú del teléfono abierto, Av Pág se salta unos 94 px de texto en una ventana de 500 px de alto. Se le contó y recomendé dejarlo; no ha respondido.
- C6 sigue diciendo "© 2026" aunque D29 ya es suya: se le dijo que no se tocó por ser texto aprobado; no ha comentado.
- Lo que ya esperaba en `docs/handoff/main.md` sigue sin respuesta, menos N2: C5 la resuelve en 9b80aa2. Las notas de este Mac no la tienen, así que se cierra en la máquina donde se registró.

## Not verified

- Nadie ha visto abrirse el perfil de LinkedIn: responde 999 a las visitas automáticas y el recorrido contestó en su lugar. Conviene que lo pulse el dueño.
- Todo se vio solo en Chrome de este Mac: falta Safari, Firefox, Windows, un teléfono real y un lector de pantalla real.
- C4 y C7, y casi todo C3, no tienen prueba automática que falle si se rompen: los sostiene el recorrido.
- El salto de Av Pág no se midió en el código anterior; que ya existía sale de leer que el margen de `<html>` no cambió.
- El año 2027 solo lo vio quien lo programó, con el reloj adelantado; el recorrido no lo repitió.

## Before touching

- Node 24.24.0 está en nvm y el alias `default` es 22.17.0: los scripts de bstack que corren los checks también necesitan la 24 en el PATH.
- `docs/handoff/main.md` pide no usar `npm audit fix --force` y avisa que cada push a `main` publica: sigue valiendo.
- Los 72 px de D18 viven en `PageLayout.astro` y `SiteHeader.astro` (D23). El alto del menú (D33) se suma solo al contenido: sumarlo a `<html>` haría que la cabecera mueva la página en ventanas bajas.
